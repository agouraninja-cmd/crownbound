// HR 303 — Compensation & Benefits. Professor Mirembe Kasozi, the Talent Room
// in the Guild Hall (stations: the demonstration table, the interview table;
// Odette the recruiting assistant; the Hawthorne lamp, the pyramid of needs).
// Pay structures and job evaluation; pay for performance and incentives;
// health, retirement and other benefits; pay equity, transparency and total
// rewards. The wage-and-hour rules (FLSA) and discrimination law are HR 302's
// ground and are only pointed at here. American practice, as it is today.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hr303-1',
    title: 'Pay structures and job evaluation',
    minutes: 13,
    goals: [
      'Rate jobs by their value with a simple point-factor system',
      'Build a pay range with a minimum, midpoint and maximum',
      'Compute a compa-ratio and say what it tells you',
    ],
    steps: [
      {
        say: 'Welcome back to the Talent Room. Today we start HR 303 with the question every employee asks first: who decided what my job pays?',
        board: {
          title: 'HR 303 · Lesson 1: Pay Structures',
          lines: [
            'Two tests of pay: fair inside, competitive outside',
            'Job evaluation: rating the job, not the person',
            'Pay grades, ranges and the compa-ratio',
          ],
        },
      },
      { say: 'Pay is usually a firm’s biggest cost, and the thing workers worry about most. A good system has to answer two questions at once.' },
      {
        say: 'Here they are. Write both down.',
        board: {
          title: 'Two questions a pay system answers',
          lines: [
            'Internal equity: are jobs paid fairly against each other?',
            'External competitiveness: do we pay what the market pays?',
            'Then a third: how does this person’s pay differ?',
            '   (experience, skill, performance — Lesson 2)',
          ],
        },
      },
      { say: 'Job evaluation answers the first one. It rates the job, not the person who holds it. The job is worth what it asks of whoever does it.' },
      { say: 'The most common method is the point-factor system. You pick compensable factors, the things the firm will pay for, and score each job on each.' },
      { say: 'The usual four are skill, effort, responsibility and working conditions. You will meet those same four again in the Equal Pay Act, in Lesson 4.' },
      {
        lab: {
          title: 'Three jobs, scored by points',
          at: 0,
          intro: 'Come to the demonstration table. Odette has put three job cards out. We will score them together, factor by factor.',
          steps: [
            {
              do: 'Read the warehouse picker card',
              see: 'Skill 100, effort 150, responsibility 50, conditions 100. Total: 400 points. The job is physical, in a cold building, with little to decide.',
            },
            {
              do: 'Read the payroll clerk card',
              ask: 'Skill 200, effort 100, responsibility 150, conditions 20. What is the clerk’s total?',
              replies: ['420 points', '470 points', '570 points'],
              right: 1,
              why: '200 + 100 + 150 + 20 = 470. The clerk scores higher overall: the job asks more skill and responsibility, even though it is easier on the body.',
            },
            {
              do: 'Read the team lead card',
              see: 'Skill 250, effort 150, responsibility 250, conditions 30. Total: 680 points. This job decides things for other people.',
            },
            {
              do: 'Check the grade bands',
              ask: 'Grade A is 300–449 points, B is 450–599, C is 600–749. Which grade is the payroll clerk?',
              replies: ['Grade A', 'Grade B', 'Grade C'],
              right: 1,
              why: '470 falls in 450–599, so Grade B. The picker (400) is Grade A and the lead (680) is Grade C.',
            },
          ],
          record: 'In your own words: why does the picker’s hard work not make the job outrank the clerk’s?',
          after: 'The points are a way to argue about jobs openly, with the factors on the table. Nobody has to guess.',
        },
      },
      {
        check: {
          ask: 'Which of these is job evaluation?',
          replies: [
            'Rating how well Sam did his job this year',
            'Scoring the payroll clerk position on skill, effort and responsibility',
            'Deciding who gets the next promotion',
            'Counting how many people applied for a job',
          ],
          right: 1,
          why: 'Job evaluation rates the position itself. How well Sam did is a performance review, a different tool for a different question.',
        },
      },
      { say: 'Jobs of similar value are grouped into pay grades. Each grade gets a pay range, so people in the same grade are paid within the same band.' },
      {
        say: 'Every range has three numbers. Learn the formulas, because you will build them for real.',
        board: {
          title: 'A pay range',
          lines: [
            'Minimum · Midpoint · Maximum',
            'Midpoint = usually the market rate for the job',
            'Range spread = (max − min) ÷ min × 100',
            'Example: $40,000 to $60,000. Midpoint $50,000.',
            'Spread = 20,000 ÷ 40,000 = 50%',
          ],
        },
      },
      {
        check: {
          ask: 'A pay range runs from $40,000 to $60,000. What is its range spread?',
          replies: ['20%', '33%', '50%', '67%'],
          right: 2,
          why: 'Spread = (60,000 − 40,000) ÷ 40,000 = 0.50, or 50%. Divide by the minimum. Dividing by the maximum gives 33%, the usual slip.',
        },
      },
      { say: 'A wide spread gives room to grow in the job. Entry jobs often have narrow ranges; professional and management jobs have wider ones.' },
      {
        say: 'To see where one person sits in the range, we use the compa-ratio. It is the simplest number in pay.',
        board: {
          title: 'Compa-ratio',
          lines: [
            'Compa-ratio = pay ÷ midpoint',
            '1.00 = paid at the midpoint',
            'Below 1.00: under the midpoint; above: over it',
            'Example: pay $45,000, midpoint $50,000',
            '45,000 ÷ 50,000 = 0.90, or 90%',
          ],
        },
      },
      {
        solve: {
          title: 'Find the compa-ratio',
          prompt: 'A grade has a range of $48,000 to $72,000, so its midpoint is $60,000. An employee in the grade earns $54,000. What is her compa-ratio, as a percent?',
          answer: 90,
          unit: 'percent',
          accept: ['90%', '0.9', '0.90'],
          hints: [
            'Compa-ratio = pay ÷ midpoint.',
            'The midpoint is (48,000 + 72,000) ÷ 2 = 60,000.',
            '54,000 ÷ 60,000 = 0.90, which is 90%.',
          ],
          solution: 'Midpoint = (48,000 + 72,000) ÷ 2 = 60,000. Compa-ratio = 54,000 ÷ 60,000 = 0.90, or 90%. She is paid 10% below the midpoint.',
          after: 'Right. Now the question is why: she may be new, or she may be underpaid. The number only starts the question.',
        },
      },
      {
        check: {
          ask: 'Two employees have a compa-ratio of 0.82. One was hired last month. The other has been rated top performer for five years. What do you do?',
          replies: [
            'Nothing, since both are below the midpoint',
            'Accept the new hire’s; look hard at the five-year star’s',
            'Cut the star’s pay to match',
            'Raise both to the maximum',
          ],
          right: 1,
          why: 'A new person usually starts low in the range. A long-serving top performer at 0.82 is a pay problem and a flight risk. Same number, different story.',
        },
      },
      { say: 'Where does the midpoint come from? External data. Pay surveys and public sources, like the Bureau of Labor Statistics, show what others pay.' },
      { say: 'Then comes a policy choice. Pay above the market and you lead it, at it and you match it, below it and you lag. Each choice has a price.' },
      { say: 'One more term. A person paid above the maximum is red-circled. A person below the minimum is green-circled. Both get a plan to fix it.' },
      {
        explain: {
          ask: 'A coworker asks why the payroll clerk’s grade is higher than the picker’s. Explain it without naming anyone.',
          look: ['job', 'points', 'factors', 'skill', 'responsibility', 'market'],
          model: 'Each job is scored on the same factors, such as skill, effort, responsibility and conditions. The clerk’s job totals more points, so it sits in a higher grade. It rates the job, not the person.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A pay system must be fair inside (internal equity) and competitive outside (the market). Job evaluation rates the job, not the person.',
      'The point-factor method scores each job on skill, effort, responsibility and conditions; total points set the grade.',
      'A range has a minimum, midpoint and maximum. Spread = (max − min) ÷ min. Compa-ratio = pay ÷ midpoint, and it shows where a person sits.',
    ],
    words: [
      { term: 'job evaluation', means: 'rating jobs by their value to the firm, to decide how they rank' },
      { term: 'compensable factor', means: 'a feature of a job the firm is willing to pay for, such as skill' },
      { term: 'pay grade', means: 'a group of jobs of similar value that share one pay range' },
      { term: 'range spread', means: '(maximum − minimum) ÷ minimum, as a percent' },
      { term: 'midpoint', means: 'the middle of a pay range, usually set to the market rate' },
      { term: 'compa-ratio', means: 'a person’s pay divided by the range midpoint' },
      { term: 'red circle', means: 'a pay rate above the maximum of its range' },
      { term: 'internal equity', means: 'fair pay between the jobs inside one firm' },
    ],
    homework: {
      deed: 'Compare a real job’s posted pay with the national data',
      how: 'Pick a job. On the Bureau of Labor Statistics wage page, find its median pay and the 10th and 90th percentiles. Then find one real local posting for it. Write: where its posted range falls, and its compa-ratio if the midpoint is the BLS median.',
      link: 'https://www.bls.gov/oes/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hr303-2',
    title: 'Pay for performance and incentives',
    minutes: 13,
    goals: [
      'Tell a merit raise from a bonus and say what each costs over time',
      'Compare individual, group and company-wide incentive plans',
      'Spot how an incentive plan can backfire and design around it',
    ],
    steps: [
      {
        say: 'Last time we set pay by the job. Today we ask what happens when pay depends on results. It sounds simple. It rarely is.',
        board: {
          title: 'HR 303 · Lesson 2: Pay for Performance',
          lines: [
            'Merit raises and bonuses: not the same thing',
            'Individual, group and company-wide incentives',
            'Why a plan can backfire, and how to guard it',
          ],
        },
      },
      { say: 'A famous 1975 article by Steven Kerr was titled “On the Folly of Rewarding A, While Hoping for B.” People do what gets paid. Keep that in mind.' },
      { say: 'Pay for performance ties some pay to results. It comes in two forms: raises that stay, and payments that do not.' },
      {
        say: 'Compare them side by side.',
        board: {
          title: 'Merit raise vs. bonus',
          lines: [
            'Merit raise: a permanent increase to base pay',
            'Bonus: a one-time payment; base pay does not change',
            'A raise carries forward into every later year',
            'A bonus must be earned again each year',
            'Bonus costs flex with results; raises do not',
          ],
        },
      },
      { say: 'Many firms set merit raises with a merit matrix. It uses two things: the performance rating, and where the person sits in the pay range.' },
      {
        say: 'A small one. Notice that people lower in the range get a bit more, so they move toward the midpoint.',
        board: {
          title: 'A merit matrix',
          lines: [
            'Rating        Below midpoint    Above midpoint',
            'Exceeds           5%                4%',
            'Meets             3%                2%',
            'Below             0%                0%',
          ],
        },
      },
      {
        solve: {
          title: 'Raise or bonus?',
          prompt: 'An employee earns $60,000. Plan A gives a 4% merit raise. Plan B gives a one-time bonus of $2,400. Ignore any other raises. How much more does Plan A pay over three years than Plan B?',
          answer: 4800,
          unit: 'dollars',
          accept: ['$4,800'],
          hints: [
            '4% of $60,000 is the yearly extra from Plan A.',
            'That is $2,400 a year, for three years: $7,200.',
            'Plan B pays $2,400 once. $7,200 − $2,400 = $4,800.',
          ],
          solution: '4% × 60,000 = $2,400 a year. Over three years Plan A pays 3 × 2,400 = $7,200. Plan B pays $2,400 once. The difference is $7,200 − $2,400 = $4,800.',
          after: 'And that is before later raises build on it. This is why employers watch raises closely, and why workers value them.',
        },
      },
      { say: 'A raise costs more than it shows: it repeats every year and lifts anything priced off base pay. That is why firms use bonuses for swings.' },
      { say: 'Now incentives. They are classed by who is measured. Start with one person, then a team, then the whole company.' },
      {
        say: 'Three levels, with examples of each.',
        board: {
          title: 'Three levels of incentive',
          lines: [
            'Individual: commission, piece rate, sales bonus',
            'Group: team bonus; gainsharing (share the savings)',
            'Company: profit sharing, stock plans, ESOP',
            'Closer to your own work = stronger link to effort',
            'Wider = more teamwork, but weaker “line of sight”',
          ],
        },
      },
      { say: 'Piece rate pays per unit made. A commission pays a share of sales. If the worker is non-exempt, minimum wage and overtime still apply. That is HR 302.' },
      {
        check: {
          ask: 'A non-exempt worker is paid by the piece. One week her piece earnings, divided by her hours, fall below the minimum wage. What must the firm do?',
          replies: ['Nothing; piece rate replaces minimum wage', 'Pay her at least the minimum wage for her hours', 'Let her make it up next week', 'Cut her hours'],
          right: 1,
          why: 'Piece rate is a way to pay, not a way around the law. A non-exempt worker must get at least the minimum wage for every hour, plus overtime.',
        },
      },
      { say: 'Gainsharing pays a team part of the money it saves. Profit sharing pays when the firm does well. A stock plan gives workers a piece of ownership.' },
      {
        lab: {
          title: 'Three plans for a call center',
          at: 0,
          intro: 'Come to the demonstration table. Odette has drafted three incentive plans for her call center. Predict what each one will really do.',
          steps: [
            {
              do: 'Read Plan 1: pay per call handled',
              ask: 'Agents get $1 for each call they finish. What will most agents do?',
              replies: ['Keep calls short, even if the problem is unsolved', 'Spend longer on every customer', 'Nothing changes'],
              right: 0,
              why: 'People do what gets paid. Pay by volume and quality falls, since a quick call earns as much as a careful one. Callers phone back.',
            },
            {
              do: 'Read Plan 2: pay for the satisfaction score',
              see: 'Agents get a bonus when customers rate them 9 or 10. Within a week, some agents are asking customers to “please give me a 10” before the call ends.',
            },
            {
              do: 'Judge the fix',
              ask: 'What is the best fix to Plan 2?',
              replies: ['Measure several things: score, fixes on first call, quality checks', 'Drop the bonus entirely', 'Ban agents from speaking to customers'],
              right: 0,
              why: 'One measure gets gamed. A few measures together are harder to game, and they balance each other: speed against quality, score against fixes.',
            },
            {
              do: 'Read Plan 3: a bonus for the whole floor',
              ask: 'A bonus pays only if 400 agents together hit a target. What is the likely problem?',
              replies: ['No one can see how their own work moves the result', 'Agents will compete too hard', 'It costs too little'],
              right: 0,
              why: 'With 400 people, one agent’s effort is a drop in the bucket. Line of sight fades as the group grows, and some coast, counting on the rest.',
            },
          ],
          record: 'In your own words: what does the phrase “people do what gets paid” mean for plan design?',
          after: 'Good. Every plan has a way to be gamed. Your job is to find it before the employees do.',
        },
      },
      {
        say: 'Why does the call center make sense on paper and fail in practice? There is a theory that helps. It is Victor Vroom’s expectancy theory.',
        board: {
          title: 'Will the incentive work? Ask three questions',
          lines: [
            'Effort → performance: can I really hit the target?',
            'Performance → reward: will I really be paid?',
            'Reward → value: do I want what is offered?',
            'A “no” to any one weakens the whole plan',
          ],
        },
      },
      {
        check: {
          ask: 'A sales bonus is paid only if the whole region hits quota. Salespeople say the quota has been missed three years running. Which question is failing?',
          replies: ['Reward → value: they do not want money', 'Effort → performance: they doubt they can hit it', 'Performance → reward: the bonus is secret', 'None; the plan is fine'],
          right: 1,
          why: 'A target that seems out of reach kills effort. When people believe they cannot get there, they stop trying. Check whether the target is fair.',
        },
      },
      {
        solve: {
          title: 'A tiered commission',
          prompt: 'A rep earns 5% commission on the first $100,000 of sales in a quarter, and 8% on every dollar above that. She sells $160,000. What commission does she earn?',
          answer: 9800,
          unit: 'dollars',
          accept: ['$9,800'],
          hints: [
            'Split the sales: the first $100,000, and the part above it.',
            'The part above is 160,000 − 100,000 = 60,000, at 8%.',
            '5% of 100,000 is 5,000. 8% of 60,000 is 4,800. Add them.',
          ],
          solution: 'First $100,000 × 5% = $5,000. The next $60,000 × 8% = $4,800. Total = $5,000 + $4,800 = $9,800. The higher rate applies only to sales above the threshold.',
          after: 'Right. Tiers reward the stretch, but they can also push reps to delay sales into the next quarter. Watch for it.',
        },
      },
      { say: 'Real plans have failed this way. In 2016 it came out that employees of a large bank had opened accounts customers never asked for, under hard quotas.' },
      { say: 'Design rules: pay for what you want, keep a clear line of sight, use more than one measure, and explain the plan so people can predict their pay.' },
      {
        code: {
          title: 'Find the gaming risk',
          kind: 'write',
          prompt: 'A delivery company will pay drivers a bonus for the most packages delivered per day. In 3 to 5 sentences, name one way the plan could backfire, and one change that would fix it.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names a risk (rush, speed, safety, skip, quality, damage)', uses: '\\b(rush|rushing|hurry|hurrying|speed|speeding|safety|unsafe|dangerous|reckless|recklessly|skip|skipping|quality|damage|damaged|mistakes?|accidents?|cut corners|ignore|ignoring|late|exhausted|burnout)\\b', flags: 'i' },
            { name: 'Proposes a change (add, measure, also, instead, pay for)', uses: '\\b(add|adds|also|measure|measures|instead|combine|balance|pay for|pays for|include|includes|change|reward|require|requires|only if|penalty|penalize|deduct|limit|cap)\\b', flags: 'i' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Ask: what is the quickest way to deliver more packages? Is it good for customers or safety?',
            'A fix: pay for deliveries on time AND with no damage or safety incidents, not just a count.',
          ],
          solution: 'The plan pays only for the number of packages, so drivers may rush, speed or skip careful handling to raise the count. That could cause accidents and damaged goods. A better plan would pay for deliveries made on time with no damage and no safety incidents. The count would then be only one measure among several.',
          review: 'Looks for a specific risk tied to the incentive (rushing, safety, damage), and a fix that adds measures or balances them, not just a ban or a bigger bonus.',
          after: 'That is the habit to build: read every plan as an employee who wants to win it, then ask what they would do.',
        },
      },
      {
        explain: {
          ask: 'A new hire says, “I would rather have a bonus than a raise.” What would you tell her about the difference?',
          look: ['permanent', 'base', 'one-time', 'carries', 'again'],
          model: 'A raise is permanent and builds into every later year. A bonus is one time and has to be earned again. A bonus can be larger this year, but over several years a raise usually pays more.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A merit raise is permanent and compounds over the years. A bonus is paid once and flexes with results. Over time a raise usually costs and pays more.',
      'Incentives can reward one person, a team or the whole firm. The wider the group, the weaker the line of sight to your own effort.',
      'People do what gets paid. Test every plan with expectancy’s three questions, use more than one measure, and look for ways it could be gamed.',
    ],
    words: [
      { term: 'merit raise', means: 'a permanent increase to base pay for good performance' },
      { term: 'merit matrix', means: 'a table giving raise percentages by rating and by position in the range' },
      { term: 'bonus', means: 'a one-time payment on top of base pay' },
      { term: 'commission', means: 'pay that is a percentage of sales' },
      { term: 'piece rate', means: 'pay for each unit of work produced' },
      { term: 'gainsharing', means: 'sharing with a team the money it saves through better work' },
      { term: 'line of sight', means: 'how clearly a worker can see how their own work moves the result' },
      { term: 'expectancy theory', means: 'people work for pay if they expect effort to win a reward they value' },
    ],
    homework: {
      deed: 'Take apart one real incentive plan',
      how: 'Find a real example: your own job’s bonus or commission, a job posting that describes one, or a friend’s plan. Write down what it pays for, the three expectancy questions answered yes or no, and one way someone could game it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hr303-3',
    title: 'Health, retirement and other benefits',
    minutes: 14,
    goals: [
      'Say which benefits the law requires and which are the employer’s choice',
      'Work out what a health plan costs an employee for a given bill',
      'Explain a 401(k) match and vesting, and total an employee’s cost to the firm',
    ],
    steps: [
      {
        say: 'Benefits are the part of pay that never shows up in the paycheck. Today we cover health, retirement and the rest, and what they cost.',
        board: {
          title: 'HR 303 · Lesson 3: Benefits',
          lines: [
            'What the law requires vs. what firms choose',
            'Health plans: premium, deductible, coinsurance',
            'The 401(k): match and vesting',
            'What it all costs the employer',
          ],
        },
      },
      { say: 'Start with what is required. Some benefits are mandatory in the United States. The firm has no choice about them.' },
      {
        say: 'These are the main ones. All are real costs of having an employee.',
        board: {
          title: 'Required by law (federal)',
          lines: [
            'Social Security and Medicare (FICA): employer pays 7.65%',
            '   of pay; the employee pays 7.65% too (Social Security',
            '   stops at a yearly wage cap)',
            'Unemployment insurance: paid by the employer',
            'Workers’ compensation: set up by state rules',
          ],
        },
      },
      { say: 'Surprise: no federal law requires paid vacation, paid sick days or a retirement plan. Some states do require paid sick leave. Check yours.' },
      { say: 'Health insurance is the big one. Under the Affordable Care Act, a firm with 50 or more full-time-equivalent staff must offer it or may pay a penalty.' },
      { say: 'Full-time there means 30 or more hours a week. Plans must let a child stay on a parent’s plan to age 26. Smaller firms may offer coverage by choice.' },
      {
        say: 'Now the vocabulary of a health plan. You will use these words every open enrollment season.',
        board: {
          title: 'Five health-plan words',
          lines: [
            'Premium: the regular price to have the plan',
            'Deductible: what you pay first, before the plan pays',
            'Coinsurance: your share (say 20%) after the deductible',
            'Copay: a flat fee for a visit or prescription',
            'Out-of-pocket maximum: the most you pay in a year',
          ],
        },
      },
      {
        lab: {
          title: 'Odette’s new hire asks: what will this cost me?',
          at: 1,
          intro: 'Come to the interview table. A new hire is asking Odette what her health plan would really cost. Let us work it out from the sheet.',
          steps: [
            {
              do: 'Read the plan sheet',
              see: 'Premium: employee pays $120 a month. Deductible: $1,000. Coinsurance: 20% after the deductible. Out-of-pocket maximum: $4,000 a year.',
            },
            {
              do: 'Price a $6,000 hospital bill',
              ask: 'Besides the premium, what does the employee pay on a $6,000 bill?',
              replies: ['$1,000', '$2,000', '$1,200', '$6,000'],
              right: 1,
              why: 'She pays the $1,000 deductible first. The remaining $5,000 is split: she pays 20%, or $1,000. Total $2,000. The plan pays the other $4,000.',
            },
            {
              do: 'Price a $40,000 bill',
              ask: 'And on a $40,000 bill, what is her share?',
              replies: ['$8,800', '$4,000', '$1,000', '$12,000'],
              right: 1,
              why: 'The math says $1,000 + 20% of $39,000 = $8,800. But the out-of-pocket maximum caps her at $4,000. The plan pays everything after that.',
            },
            {
              do: 'Add the premium',
              ask: 'What is her worst-case year, premiums included?',
              replies: ['$4,000', '$5,440', '$1,440', '$8,800'],
              right: 1,
              why: 'The premium is $120 × 12 = $1,440 whether she uses care or not. $4,000 + $1,440 = $5,440. That is the real ceiling for the year.',
            },
          ],
          record: 'In your own words: why is the premium a different kind of cost from the deductible?',
          after: 'That is what employees need explained: not the plan’s name, but the number they could face in the worst year.',
        },
      },
      {
        check: {
          ask: 'An employee wants to put aside pre-tax money for medical costs that stays hers if she changes jobs and rolls over each year. Which account fits?',
          replies: [
            'A flexible spending account (FSA)',
            'A health savings account (HSA) with a high-deductible plan',
            'A copay',
            'A premium',
          ],
          right: 1,
          why: 'An HSA belongs to the employee, is portable and rolls over, but it needs a qualifying high-deductible plan. An FSA mostly follows a use-it-or-lose-it rule.',
        },
      },
      { say: 'Now retirement. Two kinds. A pension, called a defined benefit plan, promises a set payment later. They are now rare in private firms.' },
      {
        say: 'Most firms offer a 401(k), a defined contribution plan. The employee puts money in from each paycheck, and often the employer adds a match.',
        board: {
          title: 'The 401(k)',
          lines: [
            'Employee contributes from each paycheck',
            'Traditional: pre-tax now, taxed when withdrawn',
            'Roth: taxed now, withdrawals can be tax-free later',
            'Employer match: e.g. 50% of the first 6% of pay',
            'Free money: but only if you contribute enough to get it',
          ],
        },
      },
      {
        check: {
          ask: 'A plan matches 50% of the first 6% of pay. An employee earning $60,000 contributes 3% of pay. What does the employer add?',
          replies: ['$900', '$1,800', '$3,600', '$0'],
          right: 0,
          why: 'She contributes 3% of $60,000 = $1,800. The match is 50% of that: $900. Had she put in the full 6% ($3,600), the match would be $1,800.',
        },
      },
      {
        say: 'One more term, vesting. The employee’s own money is always hers. The employer’s match may have to be earned by staying a set time.',
        board: {
          title: 'Vesting of an employer match',
          lines: [
            'Cliff: 0% until a date, then 100% (3 years at most)',
            'Graded: a step each year (fully vested by year 6 at most)',
            'Graded example: 20% after year 2, then +20% a year',
            'Employee’s own contributions: always 100% vested',
          ],
        },
      },
      {
        check: {
          ask: 'A plan has a three-year cliff on its match. An employee leaves after two years with $4,000 of match in her account. How much can she keep?',
          replies: ['All $4,000', '$2,000', '$800', '$0'],
          right: 3,
          why: 'With a cliff she owns none of the match until the three-year date. At two years that is $0. She does keep her own contributions and their earnings.',
        },
      },
      { say: 'Other benefits: paid time off, life and disability insurance, tuition help, counseling, parental leave. Each costs money, so ask what staff value.' },
      {
        say: 'To see the whole cost of an employee, add up salary and the cost of each benefit. HR calls the extra a benefits load.',
        board: {
          title: 'What an employee really costs',
          lines: [
            'Salary                    $40,000',
            'Employer FICA 7.65%        $3,060',
            'Employer health share      $6,400',
            'Employer 401(k) match 3%   $1,200',
            'Total $50,660 (ignoring unemployment, workers’ comp)',
          ],
        },
      },
      {
        solve: {
          title: 'Total cost to the employer',
          prompt: 'An employee earns $50,000. The employer pays 7.65% of salary in FICA, $7,200 toward health insurance, and a 401(k) match of 3% of salary. What is the total yearly cost of the employee?',
          answer: 62525,
          unit: 'dollars',
          accept: ['$62,525'],
          hints: [
            'FICA is 7.65% of 50,000. The match is 3% of 50,000.',
            'FICA = $3,825. The match = $1,500. Health is $7,200.',
            'Add: 50,000 + 3,825 + 7,200 + 1,500.',
          ],
          solution: 'FICA: 0.0765 × 50,000 = $3,825. Match: 0.03 × 50,000 = $1,500. Health: $7,200. Total = 50,000 + 3,825 + 7,200 + 1,500 = $62,525, about 25% above salary.',
          after: 'Right. That 25% is the load. When a manager says “a $50,000 hire,” the budget needs about $62,500.',
        },
      },
      { say: 'To control costs, firms raise premium shares or offer higher deductibles. But cutting what people value can raise turnover, and that costs more.' },
      {
        note: {
          prompt: 'List the three benefits you would want most in a first job, and one you would give up for them.',
          example: 'Want: health coverage, a 401(k) match, flexible hours. Give up: free snacks.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The law requires FICA, unemployment insurance and workers’ comp, but not paid time off. Check your state for paid sick leave.',
      'Health costs: premium, deductible, then coinsurance up to the out-of-pocket maximum. A 401(k) match is pay; vesting decides when it is hers.',
      'The true cost of an employee is salary plus payroll taxes and benefits, often 20 to 30 percent more than salary.',
    ],
    words: [
      { term: 'premium', means: 'the regular price paid to have an insurance plan' },
      { term: 'deductible', means: 'what the patient pays first, each year, before the plan pays' },
      { term: 'coinsurance', means: 'the patient’s percentage share of a bill after the deductible' },
      { term: 'out-of-pocket maximum', means: 'the most a patient pays in a plan year' },
      { term: '401(k)', means: 'a workplace retirement account funded from paychecks' },
      { term: 'employer match', means: 'money the employer adds to an employee’s 401(k) contribution' },
      { term: 'vesting', means: 'the time an employee must stay before owning the employer’s match' },
      { term: 'benefits load', means: 'the cost of payroll taxes and benefits added to salary' },
    ],
    homework: {
      deed: 'Price a health plan for a made-up year',
      how: 'Find a real benefits guide from a company or a university (search “employee benefits guide”). Take one plan’s premium, deductible, coinsurance and out-of-pocket maximum. Work out the employee’s cost for a $2,000 bill and a $30,000 bill. Show your steps on paper.',
      link: 'https://www.healthcare.gov/glossary/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hr303-4',
    title: 'Pay equity, transparency and total rewards',
    minutes: 14,
    goals: [
      'Say when a pay difference between two people is explainable and when it is not',
      'Compute a raw pay gap and the cost of an equity adjustment',
      'Explain total rewards and why openness about pay helps',
    ],
    steps: [
      {
        say: 'Last lesson of the unit. We have built a pay structure. Now we test it: is it fair, can people understand it, and what is its full value?',
        board: {
          title: 'HR 303 · Lesson 4: Pay Equity',
          lines: [
            'The Equal Pay Act: what it requires',
            'Raw gap vs. adjusted gap; a pay equity check',
            'Pay transparency',
            'Total rewards: the whole package',
          ],
        },
      },
      { say: 'Two employees do the same job. One earns $6,000 more. Is that a problem? It depends on why. The law gives a framework for the why.' },
      { say: 'The Equal Pay Act of 1963 says a firm must pay men and women equally for substantially equal work in the same workplace.' },
      {
        say: 'The test is the four factors from Lesson 1, and there are four allowed reasons for a difference.',
        board: {
          title: 'Equal Pay Act: the test',
          lines: [
            'Equal work: equal skill, effort, responsibility,',
            '   under similar working conditions',
            'Allowed reasons for a pay difference:',
            '   seniority · merit · quantity or quality of output',
            '   · any factor other than sex',
          ],
        },
      },
      { say: 'Pay bias also falls under Title VII: race, color, religion, sex, origin. The Ledbetter Act (2009) restarts the clock with each unfair paycheck.' },
      { say: 'The EEOC process itself is HR 302’s ground. Today we are on the pay side: how do you tell if a difference is explainable?' },
      {
        lab: {
          title: 'Four pairs of paychecks',
          at: 1,
          intro: 'Come to the interview table. Odette has pulled four pairs of employees whose pay differs. For each, decide: explainable, or fix it?',
          steps: [
            {
              do: 'Open pair one',
              ask: 'Ana and Ben are accounts clerks. Ben earns $3,000 more. He has eight years here and she has two. Explainable?',
              replies: ['Yes, a seniority system is an allowed reason', 'No, men must never earn more', 'Only if Ben asked louder'],
              right: 0,
              why: 'Seniority is one of the allowed reasons, if it is applied the same way to everyone. A documented step by years served is fine.',
            },
            {
              do: 'Open pair two',
              ask: 'Carla and Dan started the same day, same job, same ratings. Dan got $6,000 more because he is the “head of household.” Explainable?',
              replies: ['Yes, he has more to support', 'No, it is not a job-related reason: correct it', 'Yes, he negotiated'],
              right: 1,
              why: '“Head of household” is not seniority, merit or output. It is a reason tied to sex, not to the work. HR should correct the pay and document how.',
            },
            {
              do: 'Open pair three',
              ask: 'Gina and Hal are sales reps. Hal earns more because his territory sold more. What should HR check first?',
              replies: ['Whether the territories were assigned fairly', 'Nothing; sales explains it', 'Whether Gina complained'],
              right: 0,
              why: 'Output can be a lawful reason. But if the best territories always go to one group, the difference traces back to how they were assigned. Check that.',
            },
            {
              do: 'Open pair four',
              see: 'Eve is a payroll clerk, Grade B, and Frank a warehouse lead, Grade C. Frank earns more. Different jobs, different grades: the equal-work test does not apply. Job evaluation shows why.',
            },
          ],
          record: 'In your own words: what do you ask when two people’s pay differs?',
          after: 'The questions to ask: same work? what is the reason? is it written down? is it applied the same way? Those four.',
        },
      },
      { say: 'Now numbers. A common headline is the pay gap. But there are two very different gaps, and mixing them up starts arguments.' },
      {
        say: 'The raw gap is simple. The adjusted gap is the one that points to a fix.',
        board: {
          title: 'Raw gap vs. adjusted gap',
          lines: [
            'Raw gap = (men’s median − women’s median) ÷ men’s median',
            'It compares everyone: all jobs, all levels',
            'Adjusted gap: compare people in the same job, grade,',
            '   experience and rating',
            'The raw gap shows patterns; the adjusted gap shows pay bias',
          ],
        },
      },
      {
        solve: {
          title: 'Find the raw pay gap',
          prompt: 'At a firm, the median annual pay for men is $60,000 and for women is $54,000. What is the raw pay gap, as a percent of men’s median?',
          answer: 10,
          unit: 'percent',
          accept: ['10%'],
          hints: [
            'Raw gap = (men’s median − women’s median) ÷ men’s median.',
            'The difference is 60,000 − 54,000 = 6,000.',
            '6,000 ÷ 60,000 = 0.10, or 10%.',
          ],
          solution: 'Difference = 60,000 − 54,000 = $6,000. Raw gap = 6,000 ÷ 60,000 = 0.10, or 10%. Women’s median is 90% of men’s. This is the raw gap, not yet adjusted for job or level.',
          after: 'Good. Now the real question is why: more men in higher-paid jobs, or unequal pay inside the same job? Those need different fixes.',
        },
      },
      {
        check: {
          ask: 'A firm’s raw pay gap is 10%. A manager says, “So we pay women 10% less for the same work.” Is that right?',
          replies: ['Yes, that is what the raw gap means', 'No; the raw gap mixes all jobs, so it cannot say that alone', 'Yes, if the median is used', 'No; a raw gap is never a concern'],
          right: 1,
          why: 'A raw gap can come from who holds which jobs. Only comparing like jobs, the adjusted gap, says whether pay for the same work differs. Still ask why.',
        },
      },
      { say: 'A pay equity analysis compares like with like. Group people by job and grade, compare pay or compa-ratios across groups, and probe unexplained gaps.' },
      { say: 'Many firms run it with their lawyers, so it may stay privileged. Then they fix what they find, often with a budget set aside for adjustments.' },
      {
        solve: {
          title: 'Cost of an equity adjustment',
          prompt: 'Four analysts do the same job with the same ratings as their peers, who earn $50,000. These four earn $46,000, $47,000, $48,000 and $49,000. What does it cost a year in salary to raise all four to $50,000?',
          answer: 10000,
          unit: 'dollars',
          accept: ['$10,000'],
          hints: [
            'Find each person’s gap to $50,000.',
            'The gaps are 4,000, 3,000, 2,000 and 1,000.',
            'Add the four gaps.',
          ],
          solution: 'Each gap: 50,000 − 46,000 = 4,000; then 3,000, 2,000 and 1,000. Total = 4,000 + 3,000 + 2,000 + 1,000 = $10,000 a year in salary (a bit more with payroll taxes).',
          after: 'Right. It is almost always cheaper to fix a gap than to defend one, and far better for the people involved.',
        },
      },
      {
        say: 'Now transparency. How open should a firm be about pay? The law and the trend both point one way.',
        board: {
          title: 'Pay transparency',
          lines: [
            'Most private-sector non-supervisors may discuss pay;',
            '   a ban on it is generally unlawful (the NLRA)',
            'Many states and cities require pay ranges in job posts',
            'Many also bar asking about pay history: check your state',
            'Posting a range means you must be able to defend it',
          ],
        },
      },
      { say: 'Secrecy does not stop people guessing; it makes them guess the worst. Openness works only if the structure from Lesson 1 can bear the light.' },
      {
        check: {
          ask: 'Your firm plans to post a pay range on every job ad, but nobody has checked whether current pay matches the ranges. What should HR do first?',
          replies: [
            'Post the ranges and fix problems later',
            'Check pay against the ranges and fix gaps before posting',
            'Skip posting in states that do not require it, always',
            'Tell employees not to discuss pay',
          ],
          right: 1,
          why: 'Once ranges are public, employees can compare them with their own pay. Review and correct first, so the posted ranges tell the truth.',
        },
      },
      {
        say: 'Last idea: total rewards. Pay is only one part of what a job gives a person. Employees count all of it.',
        board: {
          title: 'Total rewards',
          lines: [
            'Pay: base, incentives',
            'Benefits: health, retirement, time off',
            'Work-life: flexibility, schedule, leave',
            'Development: learning, a path, a good manager',
            'Recognition: being noticed, like the Hawthorne lamp',
          ],
        },
      },
      { say: 'A total rewards statement adds up what the firm spends on each person: salary, taxes, health, match. Many employees are surprised by the total.' },
      {
        explain: {
          ask: 'A candidate has two offers: one pays $5,000 more, the other has better benefits and a path to grow. How would you explain total rewards to her?',
          look: ['total', 'benefits', 'value', 'compare', 'growth'],
          model: 'Pay is one part. Add up the value of benefits like health cost and a 401(k) match, plus flexibility, learning and recognition. Compare the whole package, not only the salary.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The Equal Pay Act: equal pay for equal work, except for seniority, merit, output or a factor other than sex. Each reason must be real and recorded.',
      'Raw gap = (men’s median − women’s median) ÷ men’s median. Only an adjusted comparison of like jobs shows pay bias. Fix gaps with an adjustment budget.',
      'Most private-sector workers may discuss pay, and many states require posted ranges. Total rewards: pay, benefits, work-life, growth, recognition.',
    ],
    words: [
      { term: 'Equal Pay Act', means: '1963 U.S. law requiring equal pay for substantially equal work, regardless of sex' },
      { term: 'raw pay gap', means: 'the difference in median pay between two groups, across all jobs' },
      { term: 'adjusted pay gap', means: 'the difference in pay between groups after comparing like jobs and levels' },
      { term: 'pay equity analysis', means: 'a review that compares like people’s pay to find unexplained gaps' },
      { term: 'pay transparency', means: 'openness about pay ranges and how pay is set' },
      { term: 'total rewards', means: 'the whole package a job gives: pay, benefits, work-life, growth, recognition' },
      { term: 'seniority system', means: 'a set rule that ties pay to years of service' },
    ],
    homework: {
      deed: 'Write your own total rewards statement for a job offer',
      how: 'Use a real or imagined offer. List salary, the employer’s share of health, the 401(k) match, employer FICA (7.65%) and the value of time off. Add them. Then list three non-pay rewards. On one page, say which matter most to you.',
      link: 'https://www.eeoc.gov/equal-pay-andor-compensation-discrimination',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hr303-5',
    title: 'Building ranges from market data',
    minutes: 13,
    goals: [
      'Match jobs to market data by their duties, not their titles',
      'Age and blend survey figures to one common date',
      'Set midpoints that climb by a steady step from grade to grade',
    ],
    steps: [
      {
        say: 'Welcome to unit two: practice. In unit one you learned the pieces. Now you build them with messy, real numbers, the way an analyst does.',
        board: {
          title: 'HR 303 · Practice: Ranges from Market Data',
          lines: [
            'Match the job by its duties',
            'Age the data to your start date',
            'Blend two sources you trust',
            'Stack the grades with a steady step',
          ],
        },
      },
      { say: 'Every range starts with a midpoint, and every midpoint starts with market data. The first job is to find the right job in the data.' },
      {
        say: 'Match by duties, not by title. A “coordinator” at one firm is an “assistant” at another. Read the survey’s job description.',
        board: {
          title: 'Job matching',
          lines: [
            'Read the survey job’s duties, not its title',
            'A common rule: about 70% of the duties the same',
            'Match the level too: entry, experienced, senior',
            'Weak match? Use another job, or adjust and say why',
          ],
        },
      },
      { say: 'Sources: the free BLS Occupational Employment and Wage Statistics, and paid surveys from firms such as Mercer, WTW or Payscale.' },
      { say: 'Use data for your own place. Pay in San Francisco is not pay in Omaha. Pick your state or metro area, or adjust for the difference.' },
      { say: 'Data is old the day you get it. The BLS figures describe May of a past year. So you age them forward to the date your ranges start.' },
      {
        say: 'Here is the formula. It is simple interest, and it is what most analysts use.',
        board: {
          title: 'Aging market data',
          lines: [
            'Aged pay = pay × (1 + yearly rate × months ÷ 12)',
            'Yearly rate: how fast pay is moving, often 3–4%',
            'Example: $50,000, 3% a year, 18 months',
            '50,000 × (1 + 0.03 × 1.5) = $52,250',
          ],
        },
      },
      {
        solve: {
          title: 'Age a market rate',
          prompt: 'A survey shows a median of $62,000 for an accountant. The data is dated nine months before your new ranges start, and pay in the field is moving about 4% a year. What is the aged figure?',
          answer: 63860,
          unit: 'dollars',
          accept: ['$63,860'],
          hints: [
            'Nine months is 9 ÷ 12 = 0.75 of a year.',
            '4% × 0.75 = 3%. So multiply by 1.03.',
            '62,000 × 1.03 = 63,860.',
          ],
          solution: 'Months as a year: 9 ÷ 12 = 0.75. Rate: 0.04 × 0.75 = 0.03. Aged pay = 62,000 × 1.03 = $63,860.',
          after: 'Right. Skip this step and every range you build starts out behind the market.',
        },
      },
      { say: 'When two sources disagree, blend them. Weight each by how much you trust it: how good the match was, and how many firms it covers.' },
      {
        check: {
          ask: 'Survey A says $70,000 and you trust it more: weight 60%. Survey B says $80,000: weight 40%. What is the blended rate?',
          replies: ['$75,000', '$74,000', '$76,000', '$72,000'],
          right: 1,
          why: '0.6 × 70,000 + 0.4 × 80,000 = 42,000 + 32,000 = $74,000. A plain average, $75,000, ignores which survey you trust more.',
        },
      },
      {
        say: 'Now stack the grades. Each midpoint should sit a steady step above the one below it. That step is the midpoint progression.',
        board: {
          title: 'Midpoint progression',
          lines: [
            'Progression = (higher mid − lower mid) ÷ lower mid',
            'Often about 8–10% for hourly grades',
            'Often 12–15% or more for higher grades',
            'Too small: a promotion means little',
            'Too big: gaps nobody can climb',
          ],
        },
      },
      { say: 'Mistakes people really make: matching on title, mixing hourly and yearly figures, forgetting to age, and trusting a survey of three firms.' },
      {
        lab: {
          title: 'Smooth a grade structure',
          at: 0,
          intro: 'Come to the demonstration table. Odette has laid out four grade midpoints from blended, aged market data. Something is off.',
          steps: [
            {
              do: 'Read the market midpoints',
              see: 'Grade 1: $38,000. Grade 2: $42,000. Grade 3: $50,400. Grade 4: $55,000. Each is the market rate for that grade’s benchmark job.',
            },
            {
              do: 'Find grade 2 to grade 3',
              ask: 'What is the progression from $42,000 to $50,400?',
              replies: ['8%', '20%', '12%'],
              right: 1,
              why: '(50,400 − 42,000) ÷ 42,000 = 8,400 ÷ 42,000 = 0.20, or 20%. A big jump next to its neighbors.',
            },
            {
              do: 'Find grade 3 to grade 4',
              ask: 'And from $50,400 to $55,000?',
              replies: ['About 9%', 'About 20%', 'About 5%'],
              right: 0,
              why: '4,600 ÷ 50,400 is about 0.091, or 9%. Grade 1 to 2 is about 10.5%. So the step into grade 3 is the odd one out.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the fair fix?',
              replies: ['Recheck grade 3’s match, then smooth to a steady step', 'Leave it: market data is always right', 'Cut grade 3’s midpoint to $42,000'],
              right: 0,
              why: 'A jump that big often means a poor match or a thin survey. Check the match first, then set a steady step, and write down why you moved it.',
            },
          ],
          record: 'In your own words: why should the steps between grades be steady?',
          after: 'That is the real job: data first, then judgment, and both written down.',
        },
      },
      {
        check: {
          ask: 'Grade 4’s midpoint is $50,000 and grade 5’s is $57,500. What is the midpoint progression?',
          replies: ['7.5%', '13%', '15%', '12.5%'],
          right: 2,
          why: '(57,500 − 50,000) ÷ 50,000 = 0.15, or 15%. Always divide by the lower midpoint.',
        },
      },
      {
        say: 'Last, the ranges. Set each from its midpoint and a chosen spread. A 50% spread around $60,000 runs from $48,000 to $72,000.',
        board: {
          title: 'A range from its midpoint',
          lines: [
            'Minimum = midpoint ÷ (1 + spread ÷ 2)',
            'Maximum = minimum × (1 + spread)',
            'Midpoint $60,000, spread 50%:',
            '60,000 ÷ 1.25 = $48,000; × 1.5 = $72,000',
          ],
        },
      },
      { say: 'Check your own work three ways: every midpoint above the last, the steps steady, and a note on each match so someone else can follow it.' },
      {
        explain: {
          ask: 'A manager says, “Just use the title from the job board.” Explain why you match jobs by duties instead.',
          look: ['duties', 'title', 'level', 'market', 'match'],
          model: 'Titles mean different things at different firms, so the same title can be a very different job. Matching on duties and level compares like work, so the market rate fits the job we actually have.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Match jobs to market data by duties and level, not by title, and use data for your own area.',
      'Age data forward: pay × (1 + yearly rate × months ÷ 12). Blend two sources by how much you trust each.',
      'Midpoints should climb by a steady progression. A sudden jump usually means a bad match to recheck.',
    ],
    words: [
      { term: 'benchmark job', means: 'a job common enough to match well to market data' },
      { term: 'job matching', means: 'pairing your job with a survey job by its duties and level' },
      { term: 'aging', means: 'moving older pay data forward to a current date' },
      { term: 'blending', means: 'combining two or more market figures, weighted by trust' },
      { term: 'midpoint progression', means: 'the percent step from one grade’s midpoint to the next' },
      { term: 'OEWS', means: 'the BLS Occupational Employment and Wage Statistics, free wage data by job and area' },
    ],
    homework: {
      deed: 'Age a BLS wage to today and set a range around it',
      how: '1. Pick one job. 2. On the BLS OEWS pages, find its median for your state or metro area, and the date of the data (May of its year). 3. Age it to today at 3.5% a year. 4. Set a 40% range: minimum = midpoint ÷ 1.2, maximum = minimum × 1.4. 5. Write the four numbers and one line on how good the match is.',
      link: 'https://www.bls.gov/oes/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hr303-6',
    title: 'Running a merit cycle on a budget',
    minutes: 13,
    goals: [
      'Spread a merit budget across a team with a merit matrix',
      'Prorate raises and handle people at the top of their range',
      'Catch pay compression before it spreads',
    ],
    steps: [
      {
        say: 'Welcome back. Today you run a merit cycle, the yearly round of raises. Budgets are tight, and every percent has a name on it.',
        board: {
          title: 'HR 303 · Practice: The Merit Cycle',
          lines: [
            'The budget: a percent of payroll',
            'The matrix: rating × place in the range',
            'Proration, lump sums and compression',
            'Then a team of five, raise by raise',
          ],
        },
      },
      { say: 'In recent years most U.S. firms have set merit budgets of roughly 3 to 4% of base pay. That is the pot for the group, not each person’s raise.' },
      {
        say: 'The budget is the first number you check, and the last.',
        board: {
          title: 'The merit budget',
          lines: [
            'Budget = total base pay × budget %',
            'Example: payroll $600,000 × 3.5% = $21,000',
            'Some get more, some less; the total stays inside',
            'Promotions and equity fixes: often a separate pot',
          ],
        },
      },
      { say: 'Use the matrix from Lesson 2. Strong performers low in the range get the biggest raises, so pay moves toward the midpoint over time.' },
      { say: 'Most raises are a percent of base. A few firms give equal dollars instead, which lifts lower earners more. Either is a fair choice to discuss.' },
      {
        solve: {
          title: 'Cost a team’s raises',
          prompt: 'Matrix: exceeds, 5% below midpoint or 4% above; meets, 3% below or 2% above; below expectations, 0%. Ana, $50,000, exceeds, below mid. Ben, $60,000, meets, above. Cara, $45,000, meets, below. Dev, $55,000, exceeds, above. Eli, $52,000, below expectations. What do the raises cost in all?',
          answer: 7250,
          unit: 'dollars',
          accept: ['$7,250'],
          hints: [
            'Find each person’s percent from the matrix first.',
            'Ana 5%, Ben 2%, Cara 3%, Dev 4%, Eli 0%.',
            '2,500 + 1,200 + 1,350 + 2,200 + 0 = 7,250.',
          ],
          solution: 'Ana 5% of 50,000 = 2,500. Ben 2% of 60,000 = 1,200. Cara 3% of 45,000 = 1,350. Dev 4% of 55,000 = 2,200. Eli 0. Total = $7,250.',
          after: 'Their payroll is $262,000, so a 3% budget is $7,860. This plan comes in $610 under.',
        },
      },
      { say: 'Raises are often prorated. Someone hired halfway through the year gets half the raise, because only half a year was rated.' },
      {
        check: {
          ask: 'Lena joined on July 1. A full-year raise for her rating is 4% of $50,000. Prorated for half a year, what is her raise?',
          replies: ['$2,000', '$1,000', '$500', '$4,000'],
          right: 1,
          why: '4% × 50,000 = $2,000 for a full year. Half of that is $1,000. Proration pays for the time that was actually rated.',
        },
      },
      {
        say: 'A raise cannot push base pay past the range maximum. What is left over is usually paid once, as a lump sum.',
        board: {
          title: 'At the top of the range',
          lines: [
            'Base pay stops at the maximum',
            'The rest is a lump sum: paid once, not kept',
            'Example: max $66,000, pay $65,000, 4% raise',
            '4% = $2,600: $1,000 to base, $1,600 lump sum',
          ],
        },
      },
      { say: 'Now the trap that grows quietly: compression. When the market rises faster than raises, new hires start near or above people with years in the job.' },
      {
        say: 'Here is how to spot it before people do.',
        board: {
          title: 'Spotting compression',
          lines: [
            'Compare new hires with long-serving peers',
            'Same job, newer person paid more? Ask why.',
            'Watch leads paid little more than their teams',
            'The fix: equity adjustments from a separate pot',
          ],
        },
      },
      {
        lab: {
          title: 'Review the cycle before it goes out',
          at: 0,
          intro: 'Come to the demonstration table. The managers have sent in their raises. Nothing is announced until you have checked it.',
          steps: [
            {
              do: 'Total the proposed raises',
              see: 'Managers asked for $31,200 in raises against a budget of $28,000. Some requests will have to come down, or money must come from another pot.',
            },
            {
              do: 'Read Raj’s line',
              ask: 'Raj earns $78,000, his range maximum is $80,000, and his raise is 5%. How much goes into his base pay?',
              replies: ['$3,900', '$2,000', '$0'],
              right: 1,
              why: '5% is $3,900, but base can only rise to the $80,000 maximum: $2,000. The other $1,900 is paid once as a lump sum.',
            },
            {
              do: 'Read the analysts’ pay',
              ask: 'A new analyst starts at $68,000. Two analysts with four years and solid ratings earn $66,000. What is this?',
              replies: ['Compression', 'A red circle', 'A fair result'],
              right: 0,
              why: 'Newer people out-earning experienced peers in the same job is compression. It drives good people out. Plan an equity adjustment.',
            },
            {
              do: 'Read one manager’s sheet',
              ask: 'One manager gave all eight people exactly 3%, though their ratings run from top to low. What do you ask?',
              replies: ['Nothing: equal is fair', 'Why: the ratings differ, so the raises should too', 'To give everyone 5%'],
              right: 1,
              why: 'Spread evenly, a raise tells the best people their work did not count. Ask the manager to follow the ratings or explain the exceptions.',
            },
          ],
          record: 'In your own words: how would you explain compression to a manager?',
          after: 'Most cycle problems are caught in a review like this one, before anyone hears a number.',
        },
      },
      {
        check: {
          ask: 'Pay is $70,000, the range maximum is $71,000, and the raise is 3%. How much is paid as a lump sum?',
          replies: ['$2,100', '$1,000', '$1,100', '$0'],
          right: 2,
          why: '3% of 70,000 is $2,100. Only $1,000 fits under the maximum, so the other $1,100 is paid once as a lump sum.',
        },
      },
      { say: 'Check your own cycle: the total within budget, no one past the maximum, raises that follow ratings, and each exception written with its reason.' },
      { say: 'If the plan runs over budget, trim the raises with the weakest case first, and never touch a fix for an unfair gap to make room.' },
      { say: 'Then tell people. A raise letter gives the new pay, the date it starts, the rating behind it, and their place in the range if your firm shares that.' },
      {
        note: {
          prompt: 'Write the four checks you would run on a merit cycle before anyone is told a number.',
          example: 'Total within budget; nobody past the max; raises follow ratings; exceptions written down.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A merit budget is a percent of payroll for the whole group. The matrix spreads it by rating and place in the range.',
      'Prorate for part-year service. Above the maximum, pay the rest as a lump sum, not base pay.',
      'Compression is new hires paid near or above experienced peers. Find it and fix it from a separate pot.',
    ],
    words: [
      { term: 'merit cycle', means: 'the yearly round of performance-based raises' },
      { term: 'merit budget', means: 'the total pot for raises, set as a percent of payroll' },
      { term: 'proration', means: 'scaling a raise to the part of the year a person worked' },
      { term: 'lump sum', means: 'a one-time payment in place of a raise that would pass the range maximum' },
      { term: 'pay compression', means: 'little or no pay gap between new and experienced people, or between leads and teams' },
      { term: 'equity adjustment', means: 'a raise to fix an unfair pay position, apart from merit' },
    ],
    homework: {
      deed: 'Run a mock merit cycle for a team of six in a spreadsheet',
      how: '1. In a spreadsheet, make up six people: pay, range midpoint and maximum, and a rating. 2. Build the merit matrix from this lesson. 3. Compute each raise, the total, and a 3.5% budget. 4. Flag anyone past the maximum and pay the rest as a lump sum. 5. Write two lines on any compression you see.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hr303-7',
    title: 'Pricing benefits for the firm and the worker',
    minutes: 13,
    goals: [
      'Work out the employer’s and the employee’s share of a health plan',
      'Compare a PPO and an HDHP with an HSA for one person’s year',
      'Show what a 401(k) match and employer taxes add to a hire',
    ],
    steps: [
      {
        say: 'Welcome back. In Lesson 3 you met the benefits. Today you price them, for the firm and for the worker, with real-looking numbers.',
        board: {
          title: 'HR 303 · Practice: Pricing Benefits',
          lines: [
            'Premium share: who pays what each month',
            'PPO vs. HDHP with an HSA: one year side by side',
            'The 401(k) match and the cost of a hire',
          ],
        },
      },
      { say: 'KFF’s yearly survey finds a family health plan now costs more than $25,000 a year. Employers pay most of it; workers pay the rest from each check.' },
      {
        say: 'The split is simple arithmetic, and people get it wrong all the time.',
        board: {
          title: 'The premium split',
          lines: [
            'Total premium = employer share + employee share',
            'Example: $1,800 a month, employer pays 75%',
            'Employer $1,350; employee $450 a month',
            'Employee for the year: $450 × 12 = $5,400',
          ],
        },
      },
      { say: 'Employee premiums usually come out before tax, under a Section 125 cafeteria plan. That makes them cost the worker a little less.' },
      { say: 'Watch the coverage tiers. Adding a spouse or children can triple the worker’s share, so a good offer shows the cost for each tier.' },
      {
        check: {
          ask: 'Single coverage costs $700 a month. The employer pays 80%. What does the employee pay for the year?',
          replies: ['$1,680', '$560', '$6,720', '$140'],
          right: 0,
          why: '20% of $700 is $140 a month; × 12 = $1,680. The $6,720 is the employer’s share for the year.',
        },
      },
      { say: 'Now the choice workers face most. A PPO costs more each month but less when you get care. An HDHP costs less each month but more at first.' },
      {
        say: 'An HDHP usually comes with a health savings account. Know these four facts cold.',
        board: {
          title: 'An HSA, in brief',
          lines: [
            'Only with a qualified high-deductible plan (HDHP)',
            'Money in is pre-tax; growth and medical use untaxed',
            'The account is the worker’s and rolls over',
            'Employers often add money; the IRS sets the limit',
          ],
        },
      },
      {
        solve: {
          title: 'PPO or HDHP for Mia’s year',
          prompt: 'Mia expects $2,000 of medical bills next year. PPO: $150 a month, a $500 deductible, then 20% coinsurance. HDHP: $50 a month, a $3,000 deductible, and the employer puts $1,000 in her HSA. Count premiums plus what she pays for care, less the HSA money. How much less does the HDHP cost her for the year?',
          answer: 1000,
          unit: 'dollars',
          accept: ['$1,000'],
          hints: [
            'PPO: 12 × 150 premium, plus the $500 deductible, plus 20% of the other $1,500.',
            'PPO = 1,800 + 500 + 300 = 2,600. HDHP = 600 + 2,000 − 1,000.',
            '2,600 − 1,600 = 1,000.',
          ],
          solution: 'PPO: premiums 1,800 + deductible 500 + 20% × 1,500 = 300, total $2,600. HDHP: premiums 600 + all $2,000 of care (under the deductible) − 1,000 HSA = $1,600. The HDHP costs $1,000 less.',
          after: 'Right, for a quiet year. Now ask what a bad year does. That is where the out-of-pocket maximum decides it.',
        },
      },
      { say: 'Always compare two years: a quiet one and a bad one. If Mia needed surgery, each plan’s out-of-pocket maximum would decide which costs less.' },
      { say: 'Retirement next. The basic safe-harbor match is 100% of the first 3% of pay, plus 50% of the next 2%. In full, that is 4% of pay.' },
      {
        check: {
          ask: 'Ravi earns $60,000 and saves 3% in his 401(k). Under the basic safe-harbor match, what does the employer add?',
          replies: ['$1,800', '$2,400', '$900', '$3,000'],
          right: 0,
          why: '100% of the first 3% is $1,800. If he saved 5%, he would earn the full 4% match: $2,400. Telling people that is part of the job.',
        },
      },
      {
        say: 'Put it together and you know what a hire really costs.',
        board: {
          title: 'What one hire costs',
          lines: [
            'Salary',
            '+ employer FICA, 7.65% (Social Security, Medicare)',
            '+ the health share + the 401(k) match',
            '+ unemployment tax, workers’ comp, paid time off',
            'Benefits often add 30% or more on top of pay',
          ],
        },
      },
      {
        lab: {
          title: 'Price one hire',
          at: 0,
          intro: 'Come to the demonstration table. A manager wants to hire one coordinator and asks finance for the cost. Finance asks you.',
          steps: [
            {
              do: 'Read the offer card',
              see: 'Salary $50,000. The employer pays $500 a month toward health. Safe-harbor match; she plans to save 5%. Unemployment tax and workers’ comp: $600 a year.',
            },
            {
              do: 'Add employer FICA',
              ask: 'What is 7.65% of $50,000?',
              replies: ['$3,825', '$3,100', '$7,650'],
              right: 0,
              why: '0.0765 × 50,000 = $3,825: 6.2% for Social Security and 1.45% for Medicare. The worker pays the same again from her own pay.',
            },
            {
              do: 'Add health and the match',
              ask: 'Health is $500 × 12. Saving 5% earns the full 4% match. What do the two add?',
              replies: ['$8,500', '$6,000', '$8,000'],
              right: 2,
              why: '$500 × 12 = $6,000. 4% of $50,000 = $2,000. Together, $8,000.',
            },
            {
              do: 'Total it',
              ask: 'Salary + FICA + health + match + $600. What is the yearly cost?',
              replies: ['$62,425', '$58,425', '$60,000'],
              right: 0,
              why: '50,000 + 3,825 + 6,000 + 2,000 + 600 = $62,425: about 25% more than the salary, before paid time off is even counted.',
            },
          ],
          record: 'In your own words: why does a manager need more than the salary to plan a hire?',
          after: 'That is the number finance asks HR for. Now you can give it with confidence.',
        },
      },
      { say: 'Common mistakes: leaving out employer FICA, quoting a premium without its deductible, and comparing plans only for a healthy year.' },
      { say: 'Check by sense: the two shares must add up to the premium, and a hire must cost more than the salary, never less.' },
      {
        explain: {
          ask: 'A friend asks whether to pick the cheaper HDHP. Explain what she should compare before she decides.',
          look: ['premium', 'deductible', 'out-of-pocket', 'HSA', 'bad year'],
          model: 'Compare the whole year, not just the premium. Add premiums and what you would pay for your usual care, subtract any HSA money, and then check a bad year against each out-of-pocket maximum.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The premium is split between employer and employee. Show the worker’s cost for each coverage tier, by the month and the year.',
      'Compare a PPO and an HDHP over a whole year: premiums, care, HSA money, and a bad year against the out-of-pocket maximum.',
      'A hire costs salary plus 7.65% FICA, health, the match, unemployment tax, workers’ comp and time off.',
    ],
    words: [
      { term: 'premium', means: 'the monthly price of a health plan, split between employer and employee' },
      { term: 'coverage tier', means: 'who a plan covers: employee only, plus spouse, plus children, or family' },
      { term: 'HDHP', means: 'a high-deductible health plan, the kind that can be paired with an HSA' },
      { term: 'HSA', means: 'a health savings account: pre-tax, owned by the worker, rolls over' },
      { term: 'safe-harbor match', means: 'a 401(k) match formula set by law that simplifies testing; the basic one is 4% in full' },
      { term: 'FICA', means: 'Social Security and Medicare taxes; employers pay 7.65% of pay, up to the Social Security wage base' },
      { term: 'Section 125 plan', means: 'a cafeteria plan that lets employees pay some benefit costs before tax' },
    ],
    homework: {
      deed: 'Compare two real health plans for a quiet year and a bad year',
      how: '1. Find two plans’ Summary of Benefits and Coverage: your own, a family member’s (with their OK) or plans on HealthCare.gov. 2. In a table, list premium, deductible, coinsurance and out-of-pocket maximum. 3. Price a $2,000 year and a $30,000 year under each. 4. Write which plan wins each year, and why.',
      link: 'https://www.healthcare.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hr303-8',
    title: 'Checking pay for fairness, step by step',
    minutes: 14,
    goals: [
      'Group like jobs and compare pay within each group',
      'Test each reason for a pay difference, and flag what is left',
      'Write up a finding and its fix in plain words',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson 4 gave you the law and the gaps. Today you run a pay equity check yourself, the way a careful analyst does.',
        board: {
          title: 'HR 303 · Practice: A Pay Equity Check',
          lines: [
            'Group like work together',
            'Test each reason for a difference',
            'Fix what is left, and write it down',
          ],
        },
      },
      { say: 'Step one is grouping. Compare people doing substantially similar work, at the same level, in the same labor market. Never all staff at once.' },
      {
        say: 'Here is the whole method on one board.',
        board: {
          title: 'Five steps of a pay equity check',
          lines: [
            '1. Group similar jobs and levels',
            '2. List real factors: time in role, skill, location',
            '3. Compare pay within each group',
            '4. Explain each gap with a reason, or flag it',
            '5. Fix it, cost it, and record why',
          ],
        },
      },
      { say: 'Large firms use statistics, often a regression on pay. It asks: after level, tenure and location, does sex or race still predict pay?' },
      { say: 'Many firms run a formal study with their lawyers, under attorney-client privilege. Ask legal before you start one at work.' },
      { say: 'A small group needs no statistics. Line people up by pay, read the reasons, and ask: is each reason real, written down and used for everyone?' },
      {
        lab: {
          title: 'Five engineers, one table',
          at: 0,
          intro: 'Come to the demonstration table. Odette has one group for you: five people in the same job, the same city, the same level.',
          steps: [
            {
              do: 'Read the group',
              see: 'Five Engineer IIs. Tom $96,000, Lin $95,000, Kofi $94,000, Sara $88,000, Ana $87,000. All rated “meets” or better.',
            },
            {
              do: 'Look at time in the job',
              ask: 'Tom, Lin and Kofi have four to five years. Sara has five, Ana six. What does tenure explain about Sara’s and Ana’s pay?',
              replies: ['Their lower pay', 'Nothing: they have as many years or more', 'All of the gap'],
              right: 1,
              why: 'They have as much time in the job or more. Tenure would push their pay up, not down. Look for another reason.',
            },
            {
              do: 'Read the hiring notes',
              see: 'Sara and Ana were hired when offers were set from past salary. Both came from lower-paid jobs. No other reason is recorded for either.',
            },
            {
              do: 'Judge the reason',
              ask: 'Is past salary a safe reason for the gap today?',
              replies: ['Yes, always', 'No: many places ban it, and it can carry old bias forward', 'Only for engineers'],
              right: 1,
              why: 'Many states and cities ban asking pay history, and some courts reject it as a defense on its own. The gap needs a fix.',
            },
          ],
          record: 'In your own words: what makes a reason for a pay difference a good one?',
          after: 'That is pay equity work: no guessing about anyone, just testing each reason in turn.',
        },
      },
      {
        solve: {
          title: 'Cost the fix',
          prompt: 'You recommend raising Sara ($88,000) and Ana ($87,000) to $94,000, the pay of the lowest-paid peer with similar time and ratings. What is the yearly base-pay cost of the fix?',
          answer: 13000,
          unit: 'dollars',
          accept: ['$13,000'],
          hints: [
            'Find each raise: 94,000 minus her pay.',
            'Sara: 6,000. Ana: 7,000.',
            '6,000 + 7,000 = 13,000.',
          ],
          solution: 'Sara: 94,000 − 88,000 = 6,000. Ana: 94,000 − 87,000 = 7,000. Total base-pay cost: $13,000 a year (plus employer taxes on it).',
          after: 'Right. And it is a cost every year, since it is base pay. Budget it that way.',
        },
      },
      { say: 'Raise the lower pay. Never fix a gap by cutting the higher pay: the Equal Pay Act forbids lowering anyone’s wage to comply.' },
      {
        check: {
          ask: 'An audit finds a woman paid less than a man for equal work, with no lawful reason. Which fix is lawful?',
          replies: ['Cut the man’s pay to hers', 'Raise the woman’s pay', 'Move her to another job', 'Wait for next year’s raises'],
          right: 1,
          why: 'The Equal Pay Act says a gap may not be fixed by lowering the higher wage. Raise the lower one, and do not leave the gap standing.',
        },
      },
      {
        say: 'Reasons that hold up have three things in common. Reasons that do not are just as easy to spot.',
        board: {
          title: 'Reasons that hold up',
          lines: [
            'Real, job-related and written at the time',
            'Applied the same way to everyone',
            'Seniority or merit systems used consistently',
            'Not: past salary alone, “he asked”, “she’s fine”',
          ],
        },
      },
      { say: 'Mistakes to avoid: groups so big they hide gaps, groups so small that names leak, and reasons invented after the numbers are seen.' },
      {
        check: {
          ask: 'Which is a sign that a reason was made up after the fact?',
          replies: ['It is in the offer notes from hire day', 'It appears only in this year’s audit, for one person', 'It applies to everyone in the job', 'It follows a written seniority rule'],
          right: 1,
          why: 'A reason first written during the audit, for one person, looks like an excuse found to fit the number. Real reasons are recorded at the time and used for all.',
        },
      },
      { say: 'Guard privacy. Individual pay is confidential. Share names only with the people who must act, and keep the summary to groups and totals.' },
      {
        say: 'Then write it up. A short memo is enough if it says these four things.',
        board: {
          title: 'The equity memo',
          lines: [
            'The groups checked, and how',
            'Gaps found: explained and not explained',
            'The fix, its cost and its date',
            'How you will keep it fixed',
          ],
        },
      },
      {
        code: {
          title: 'Write the finding',
          kind: 'write',
          prompt: 'Write a 4 to 6 sentence summary of the engineer review for the HR director. Give the group, the gap, why it is not explained, the fix and its cost. Do not name the two engineers.',
          starter: 'Sara and Ana are obviously underpaid.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the group (Engineer II)', uses: '\\bEngineer\\b' },
            { name: 'Gives the cost', uses: '13,000' },
            { name: 'Makes a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Names no one', lacks: '\\b(Sara|Ana)\\b' },
            { name: 'No labels or guesses', lacks: '\\b(obviously|clearly|sexist|biased)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the group: five Engineer II roles in one city.',
            'Say “two engineers” instead of names, give the gap and the only recorded reason.',
            'End with the recommendation, the $13,000 cost and when you will check again.',
          ],
          solution: 'We reviewed pay for the five Engineer II roles in one city. Two engineers are paid $6,000 and $7,000 below the lowest-paid peer with similar time and ratings. Their tenure and ratings do not explain the gap. The only recorded reason is past salary at hire, which we should no longer rely on. We recommend raising both to $94,000 this quarter, a base-pay cost of $13,000. We will record the reasons and check the group again each year.',
          review: 'A good finding names the group, the size of the gap, why the reasons fail, the fix and its cost. No names, no labels, no guesses about intent.',
          after: 'Good. A director can say yes to that in a minute, and it protects everyone in it.',
        },
      },
      {
        note: {
          prompt: 'Write three reasons for a pay difference you would accept, and three you would not.',
        },
      },
      { say: 'Last, repeat it. Pay drifts every cycle, so many firms check every year, before the merit cycle, so fixes can ride along with raises.' },
      { pause: PAUSE },
    ],
    recap: [
      'Compare pay within groups of similar work, level and place, never across the whole firm at once.',
      'Every gap needs a real, job-related reason recorded at the time and applied to all. Past salary alone is not one.',
      'Fix gaps by raising the lower pay, cost it as base pay, keep names private, and check again each year.',
    ],
    words: [
      { term: 'pay equity check', means: 'a review that compares pay within like groups to find unexplained gaps' },
      { term: 'regression', means: 'a statistical method that shows how much each factor predicts pay' },
      { term: 'legitimate factor', means: 'a real, job-related reason for a pay difference, such as skill or tenure' },
      { term: 'pay history ban', means: 'a state or city law against asking applicants their past pay' },
      { term: 'attorney-client privilege', means: 'legal protection for advice between a lawyer and a client' },
    ],
    homework: {
      deed: 'Run a pay equity check on a made-up group of six',
      how: '1. In a spreadsheet, make up six people in one job: pay, sex, years, rating and a recorded reason for their pay. 2. Sort by pay and test each reason with this lesson’s board. 3. Flag any gap you cannot explain. 4. Cost the fix. 5. Write a four-sentence finding with no names.',
      link: 'https://www.eeoc.gov/equal-pay-andor-compensation-discrimination',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hr303-9',
    title: 'The offer above the range',
    minutes: 14,
    goals: [
      'Answer an off-range offer request with data, not a reflex',
      'Check an offer against current peers before it goes out',
      'Write a clear reply to a hiring manager with a plan and a cost',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Each lesson now starts with a real kind of request. Today: a hiring manager, and an offer.',
        board: {
          title: 'HR 303 · On the Job: The Offer Request',
          lines: [
            'Dana, an engineering manager, emails at 4 p.m.:',
            '“My top pick wants $92,000. Our range max is $88,000.',
            'Can we just do it? She takes another offer Friday.”',
          ],
        },
      },
      { say: 'Comp analysts get this email every week. The answer is rarely a plain yes or no. It is: here is what we can do, and what it costs.' },
      {
        say: 'Before you answer, pull four things. It takes ten minutes and saves a month of trouble.',
        board: {
          title: 'What you pull first',
          lines: [
            'The range: $68,000 · $78,000 · $88,000',
            'The team: the peers’ pay and compa-ratios',
            'The candidate: years, skills, the competing offer',
            'The policy: who may approve above the midpoint',
          ],
        },
      },
      { say: 'Many firms let a recruiter offer up to the midpoint, a manager approve somewhat above it, and a director or the comp team go beyond.' },
      {
        check: {
          ask: 'The range midpoint is $78,000. What compa-ratio would a $92,000 offer have?',
          replies: ['About 1.18', 'About 0.85', 'About 1.05', 'About 1.25'],
          right: 0,
          why: '92,000 ÷ 78,000 is about 1.18. A brand-new hire at 1.18, above the maximum, needs a strong and written reason.',
        },
      },
      { say: 'Ask about the competing offer politely: is it in writing, and what else comes with it? A higher base can hide a weaker bonus or benefits.' },
      { say: 'Now the peers. If the team’s strongest engineer earns $84,000, a new hire at $92,000 tells her she is worth less. Word gets around.' },
      {
        lab: {
          title: 'Read the offer file',
          at: 1,
          intro: 'Come to the interview table. Odette has the offer file open: the team, the candidate, and the competing offer.',
          steps: [
            {
              do: 'Read the peers’ pay',
              see: 'Five Engineer IIs: $74,000, $77,000, $79,000, $81,000 and $84,000. The engineer at $84,000 has six years and top ratings.',
            },
            {
              do: 'Read the candidate’s file',
              see: 'Seven years’ experience, a skill the team badly needs, and a written competing offer of $90,000 base.',
            },
            {
              do: 'Weigh the risk',
              ask: 'What does offering $92,000 risk most?',
              replies: ['Compression with the best current engineer', 'A certain lawsuit', 'Nothing at all'],
              right: 0,
              why: 'The new hire would pass the top performer by $8,000. That is compression, and a reason for your best person to start looking.',
            },
            {
              do: 'Pick a response',
              ask: 'Which offer is the strongest plan?',
              replies: ['$88,000 base, a $6,000 sign-on bonus, and a review of the $84,000 engineer’s pay', '$92,000, and hope nobody finds out', 'Turn the request down flat'],
              right: 0,
              why: 'A sign-on bonus meets the competing offer in year one without lifting base past the range, and the review deals with compression head on.',
            },
          ],
          record: 'In your own words: why is a sign-on bonus often used instead of a higher base?',
          after: 'You turned a yes-or-no into a plan. That is what managers remember about a good comp partner.',
        },
      },
      { say: 'Other levers besides base pay: a sign-on bonus, an earlier first pay review, extra time off, or a higher grade if the work truly fits it.' },
      { say: 'Never invent a higher grade just to fit a salary. Title inflation breaks the structure for everyone who comes after.' },
      {
        say: 'Then do the sums, every time, in the spreadsheet.',
        board: {
          title: 'The five-minute check',
          lines: [
            'The offer’s compa-ratio',
            'The gap to the highest-paid peer',
            'First-year cost: base + bonus + benefits',
            'Does it fit the approval rules?',
          ],
        },
      },
      {
        solve: {
          title: 'Two years, two offers',
          prompt: 'The competing offer is $90,000 base. Your plan is $88,000 base plus a one-time $6,000 sign-on bonus. With no raises in either, how much more cash does your plan pay over her first two years than the competing offer?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000'],
          hints: [
            'Year one: your plan pays 88,000 + 6,000. The other pays 90,000.',
            'Year two: your plan pays 88,000. The other pays 90,000.',
            '+4,000 in year one, −2,000 in year two: +2,000 in all.',
          ],
          solution: 'Year one: 94,000 − 90,000 = +4,000. Year two: 88,000 − 90,000 = −2,000. Over two years your plan pays $2,000 more.',
          after: 'Ahead in year one, behind in year two. Be honest with her about that, and about when raises come.',
        },
      },
      {
        say: 'Your reply to the manager should be short and easy to act on.',
        board: {
          title: 'A good reply to a manager',
          lines: [
            'Lead with the answer and the option',
            'Give only the numbers that matter',
            'Name the risk and the fix',
            'Say who must approve, and by when',
          ],
        },
      },
      {
        check: {
          ask: 'What should NOT go in your email to the hiring manager?',
          replies: ['The range and the proposed offer', 'Each peer’s name and exact salary', 'The compression risk, in general terms', 'Who must approve'],
          right: 1,
          why: 'Share the range and the risk. Individual salaries are confidential and need-to-know. Say “above your most experienced engineer”, not her pay.',
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write Dana a reply: 4 to 8 sentences. Offer the $88,000 base and $6,000 sign-on plan, name the compression risk without giving anyone’s pay, and say who approves and by when, before Friday.',
          starter: 'Dana, no.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Gives the base offer', uses: '88,000' },
            { name: 'Offers the sign-on bonus', uses: 'sign-on', flags: 'i' },
            { name: 'Meets the Friday deadline', uses: '\\bFriday\\b' },
            { name: 'Keeps the peer’s pay private', lacks: '84,000' },
          ],
          hints: [
            'Start with the yes you can give: the top of the range plus a one-time bonus.',
            'Then the risk: going higher would put her above the team’s most experienced engineer.',
            'End with the approver and a time before Friday, and an offer to talk.',
          ],
          solution: 'Hi Dana, we can make a strong offer today: $88,000 base, the top of the range, plus a one-time $6,000 sign-on bonus. That beats her competing offer in her first year. Going above the range would put her ahead of your most experienced engineer, so I also suggest we review that engineer’s pay this quarter. Your director needs to approve the sign-on bonus, so please send it by Thursday noon and we can make the offer before Friday. Happy to talk it through.',
          review: 'A good reply leads with the option, gives the offer numbers, names the risk without anyone’s salary, and sets the approval and the date.',
          after: 'Clear, fast and fair. Dana can forward that to her director as it stands.',
        },
      },
      { say: 'Ethics check: base the offer on the job and the person’s skills, never on what she earned before. Many states ban asking about pay history.' },
      { say: 'When the answer truly is no, say no to the number and yes to something else. Managers can live with a no that comes with a plan.' },
      {
        note: {
          prompt: 'Write the four things you pull before you answer any off-range offer request.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Answer an off-range request with a plan and its cost: the range, the peers, the candidate and the approval rules.',
      'A sign-on bonus can meet a competing offer without lifting base past the range; it fades after year one.',
      'Watch compression with current peers, keep their pay private, and never set an offer from past salary.',
    ],
    words: [
      { term: 'sign-on bonus', means: 'a one-time payment to win a candidate, kept out of base pay' },
      { term: 'approval matrix', means: 'a firm’s rules for who may approve which offers and raises' },
      { term: 'competing offer', means: 'another employer’s offer a candidate is weighing' },
      { term: 'title inflation', means: 'giving a higher title or grade than the work justifies' },
      { term: 'need-to-know', means: 'sharing private information only with people who must act on it' },
    ],
    homework: {
      deed: 'Price a real job ad and draft an offer plan for it',
      how: '1. Find a real posting that shows a pay range. 2. Note its minimum, midpoint and maximum. 3. Invent a candidate who asks for 10% above the maximum. 4. Write a five-sentence reply to the hiring manager with one other lever, its cost over two years, and who would approve it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hr303-10',
    title: 'Open enrollment at the help desk',
    minutes: 14,
    goals: [
      'Run an open enrollment people can follow',
      'Answer common benefits questions from the right document',
      'Apply the rules for life events, ACA affordability and COBRA',
    ],
    steps: [
      {
        say: 'Welcome back. It is October, and open enrollment starts Monday. For two weeks every worker picks next year’s benefits. You are the help desk.',
        board: {
          title: 'HR 303 · On the Job: Open Enrollment',
          lines: [
            'The window: usually two to four weeks each fall',
            'What changes: plans, premiums, contributions',
            'Your job: clear choices, right answers, on time',
          ],
        },
      },
      { say: 'Outside open enrollment, people may change their choices only after a qualifying life event: a birth, a marriage, a divorce, or lost coverage.' },
      { say: 'The plan sets the deadline to report one. Thirty days is common, and the law requires at least thirty days for most special enrollments.' },
      {
        say: 'Know your documents by name. Most answers are already written in one of them.',
        board: {
          title: 'The documents of the trade',
          lines: [
            'SBC: Summary of Benefits and Coverage, a set form',
            'SPD: Summary Plan Description, the plan’s rules',
            'The benefits guide: the firm’s own booklet',
            'The enrollment portal, where choices are saved',
          ],
        },
      },
      {
        check: {
          ask: 'A worker wants to compare two plans’ deductibles on a standard form, side by side. What do you send?',
          replies: ['The SBC for each plan', 'Her W-2', 'The Form 5500', 'Her offer letter'],
          right: 0,
          why: 'The Summary of Benefits and Coverage is a standard form required for health plans, made so plans can be compared line by line.',
        },
      },
      {
        say: 'Larger employers have rules of their own under the Affordable Care Act. Here they are in brief.',
        board: {
          title: 'The ACA employer rules, in brief',
          lines: [
            'Employers with 50+ full-time equivalent workers',
            'Offer coverage to 95% of full-timers (30+ hours)',
            'It must be affordable and give minimum value',
            'Affordable in 2026: self-only share ≤ 9.96% of pay',
          ],
        },
      },
      {
        solve: {
          title: 'Is the plan affordable?',
          prompt: 'Under the rate-of-pay safe harbor, an hourly worker’s monthly pay is counted as hourly rate × 130 hours. Jo earns $16 an hour. In 2026, coverage is affordable if the self-only share is at most 9.96% of that. What is the most Jo can be charged a month?',
          answer: 207.17,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$207.17'],
          hints: [
            'Monthly pay: 16 × 130.',
            '16 × 130 = 2,080.',
            '2,080 × 0.0996 = 207.17.',
          ],
          solution: 'Monthly pay = 16 × 130 = $2,080. Affordable limit = 2,080 × 0.0996 = $207.17 a month for self-only coverage.',
          after: 'Right. Price above that and a large employer risks a penalty if Jo buys subsidized coverage instead.',
        },
      },
      { say: 'The 9.96% is for 2026 plan years. The IRS resets it every year, so check the current figure before you price next year’s plan.' },
      { say: 'When someone leaves, COBRA lets them keep the group plan, usually for 18 months, at up to 102% of the full premium. It applies at 20+ employees.' },
      { say: 'COBRA has deadlines too. The administrator usually sends the notice, but HR must tell it about the exit on time, generally within 30 days.' },
      {
        check: {
          ask: 'Ali’s plan costs $800 a month in all; he paid $200 of it. After he leaves, what is the most COBRA can charge him a month?',
          replies: ['$200', '$816', '$800', '$1,000'],
          right: 1,
          why: 'COBRA may charge up to 102% of the full premium, not just his old share: 800 × 1.02 = $816. It often comes as a shock, so tell people early.',
        },
      },
      {
        say: 'Every question at the desk is answered the same way.',
        board: {
          title: 'Answering a benefits question',
          lines: [
            'Find the plan document that answers it',
            'Quote it; do not guess',
            'Explain the choice; do not make it for them',
            'Keep health details private',
          ],
        },
      },
      {
        lab: {
          title: 'The help desk',
          at: 1,
          intro: 'Come to the interview table. Odette is sending in three employees, one at a time. Answer each one.',
          steps: [
            {
              do: 'Hear Marco',
              ask: 'Marco married three weeks ago and wants to add his wife to his plan now. What do you tell him?',
              replies: ['Wait for open enrollment', 'Marriage is a life event: send the form and proof before the plan’s deadline', 'He can never add her'],
              right: 1,
              why: 'Marriage is a qualifying life event. He can add her now if he reports it within the plan’s window, often 30 days. Help him do it this week.',
            },
            {
              do: 'Hear Grace',
              ask: 'Grace asks, “Which plan should I pick? I have diabetes.” What do you do?',
              replies: ['Tell her the HDHP is best', 'Walk her through both plans’ costs for her usual care, and let her choose', 'Tell her manager about it'],
              right: 1,
              why: 'Lay the costs side by side, with a bad-year check, but the choice is hers. Her health information stays private, never shared with her manager.',
            },
            {
              do: 'Hear Tom',
              ask: 'Tom forgot to enroll and the window closed yesterday. Nothing else has changed. What do you say?',
              replies: ['The plan’s rules decide what carries over until next year or a life event', 'You can add him quietly', 'He can enroll any time'],
              right: 0,
              why: 'Bending the rules for one person can break the plan’s tax rules. Check the SPD, be kind, and be clear about what he can do.',
            },
          ],
          record: 'In your own words: where is the line between explaining a choice and making it for someone?',
          after: 'Patient, clear and private. That is what people remember about the benefits desk.',
        },
      },
      { say: 'Before the window opens: test the portal yourself, send one short email with the three changes that matter, and hold two drop-in sessions.' },
      { say: 'After it closes, check that payroll deductions match what people chose. A mistake found in January costs far less than one found in June.' },
      { say: 'Most premium deductions are pre-tax, so a mistake changes both the paycheck and the W-2. Fix it fast, together with payroll.' },
      {
        explain: {
          ask: 'A new hire asks what a qualifying life event is. Explain it in two or three sentences.',
          look: ['change', 'marriage', 'birth', 'coverage', 'deadline'],
          model: 'Normally you can change your benefits only at open enrollment. A big life change, like marriage, a birth or losing other coverage, lets you change them mid-year, if you tell HR before the plan’s deadline.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choices change only at open enrollment or after a qualifying life event reported on time, often within 30 days.',
      'Answer from the documents: the SBC to compare plans, the SPD for the rules. Explain choices; never make them or share health details.',
      'Large employers must offer affordable coverage (9.96% of pay in 2026). COBRA can charge up to 102% of the full premium.',
    ],
    words: [
      { term: 'open enrollment', means: 'the yearly window when workers choose next year’s benefits' },
      { term: 'qualifying life event', means: 'a change such as marriage or a birth that allows benefit changes mid-year' },
      { term: 'SBC', means: 'Summary of Benefits and Coverage: a standard form to compare health plans' },
      { term: 'SPD', means: 'Summary Plan Description: a plan’s rules in plain words, required by ERISA' },
      { term: 'ACA affordability', means: 'the test that a worker’s self-only premium is no more than a set share of pay' },
      { term: 'COBRA', means: 'a federal law letting people keep group health coverage for a time after leaving' },
    ],
    homework: {
      deed: 'Read a real SBC and write a one-page plan summary',
      how: '1. Find a real Summary of Benefits and Coverage: your own plan’s, a family member’s with their OK, or one from HealthCare.gov. 2. Write down its deductible, out-of-pocket maximum, and the cost of a primary care visit and a generic drug. 3. Write a half-page summary a new hire could follow, with no advice on which plan to pick.',
      link: 'https://www.healthcare.gov/glossary/summary-of-benefits-and-coverage/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hr303-11',
    title: 'Designing a sales commission plan',
    minutes: 14,
    goals: [
      'Build a sales plan from on-target earnings, pay mix and quota',
      'Set threshold, target and maximum points for any bonus plan',
      'Write plan rules for windfalls and clawbacks before the year starts',
    ],
    steps: [
      {
        say: 'Welcome back. Today’s request is from a sales director: “I need a commission plan for my new team by the first of the month.”',
        board: {
          title: 'HR 303 · On the Job: A Sales Plan',
          lines: [
            'Eight new account reps',
            'Market pay: about $90,000 total at target',
            'Goal: win new accounts without losing renewals',
          ],
        },
      },
      { say: 'Sales pay starts with on-target earnings, or OTE: what a rep earns at exactly 100% of quota. Then you split it into base and variable pay.' },
      {
        say: 'Learn these five words. Every sales plan in the country uses them.',
        board: {
          title: 'Sales pay words',
          lines: [
            'OTE: base + variable pay at 100% of quota',
            'Pay mix: e.g. 60/40, base/variable',
            'Quota: the sales goal for the period',
            'Accelerator: a higher rate past quota',
            'Cap: a ceiling on payout (many plans avoid one)',
          ],
        },
      },
      { say: 'Pay mix follows influence. The more a rep alone decides the sale, the more pay is variable. Support roles get more base.' },
      {
        solve: {
          title: 'Find the commission rate',
          prompt: 'The director wants on-target earnings of $90,000 with a 60/40 pay mix, and a yearly quota of $900,000 in new sales. If commission is one flat rate on every sale up to quota, what rate pays the full variable pay at exactly quota? Answer as a percent.',
          answer: 4,
          unit: 'percent',
          accept: ['0.04'],
          hints: [
            'Variable pay is 40% of $90,000.',
            'That is $36,000, earned on $900,000 of sales.',
            '36,000 ÷ 900,000 = 0.04, or 4%.',
          ],
          solution: 'Base = 60% × 90,000 = $54,000. Variable = 40% × 90,000 = $36,000. Rate = 36,000 ÷ 900,000 = 0.04, or 4%.',
          after: 'Right. That is the base rate. Now we decide what happens past quota.',
        },
      },
      { say: 'Past quota, an accelerator might pay 6% on the extra sales, so the best reps keep selling hard in the last month of the year.' },
      {
        check: {
          ask: 'The plan pays 4% up to the $900,000 quota and 6% above it. A rep sells $1,200,000. What is her variable pay?',
          replies: ['$48,000', '$54,000', '$72,000', '$36,000'],
          right: 1,
          why: '4% of 900,000 = $36,000, plus 6% of the 300,000 above quota = $18,000. Total $54,000, on top of her $54,000 base.',
        },
      },
      {
        say: 'Any bonus plan, sales or not, needs three points on its payout curve.',
        board: {
          title: 'Threshold, target, maximum',
          lines: [
            'Threshold: the least result that pays anything',
            'Target: 100% of goal pays the full target bonus',
            'Maximum: where the payout stops climbing',
            'Example: 80% of goal pays 50%; 120% pays 150%',
          ],
        },
      },
      { say: 'The same three points work for a team bonus, an operations plan or a company profit-sharing pool. Only the measures change.' },
      { say: 'Now remember the folly from Lesson 2. Pay reps only for new sales and renewals can slip. Add a renewal measure, or a gate on it.' },
      {
        lab: {
          title: 'Stress-test the plan',
          at: 0,
          intro: 'Come to the demonstration table. Before a plan goes out, run it through the years that break plans.',
          steps: [
            {
              do: 'Run a low year',
              ask: 'One draft pays nothing below 80% of quota. A rep reaches 70%. What variable pay does she earn?',
              replies: ['$0', '$25,200', '$18,000'],
              right: 0,
              why: 'Below the threshold, that draft pays nothing. It is a steep drop. Some plans pay a little from 50%. Decide on purpose and write it down.',
            },
            {
              do: 'Run a windfall',
              see: 'A rep lands a $2 million deal she did not find: a big customer simply called in. The plan has no rule for it. Her payout would pass her manager’s pay.',
            },
            {
              do: 'Choose a guard',
              ask: 'Which rule handles windfalls best?',
              replies: ['A written windfall clause: big deals reviewed and paid by a set rule', 'Change her pay after the deal closes', 'Cap every rep at quota'],
              right: 0,
              why: 'Write the rule before the year starts. Changing terms after a sale breaks trust and can break the law; a cap at quota kills the effort you want.',
            },
            {
              do: 'Check a refund',
              ask: 'A customer cancels in month two and gets a refund. What should the plan say?',
              replies: ['Nothing: the rep keeps it', 'A written clawback: commission recovered on refunds within a set period', 'HR decides case by case'],
              right: 1,
              why: 'A clawback in the signed plan makes it clear and fair. Check state law: some states limit what can be taken back from wages.',
            },
          ],
          record: 'In your own words: why must a plan’s rules be written before the year starts?',
          after: 'A plan that survives these years is ready for the director’s desk.',
        },
      },
      {
        say: 'Then the plan document. It is a contract in all but name, so write it plainly.',
        board: {
          title: 'The plan document',
          lines: [
            'Who is in it, and for which period',
            'How quota and payout work, with examples',
            'When it pays, and what happens on leaving',
            'Windfalls, clawbacks, disputes; signed by the rep',
          ],
        },
      },
      { say: 'Some states require it in writing. California, for one, requires a signed written commission agreement. Check your state’s rules.' },
      {
        check: {
          ask: 'Why do many sales plans avoid a hard cap on payout?',
          replies: ['Caps are illegal', 'A cap tells top reps to stop selling once they hit it', 'Caps cost too much to run', 'Reps ask for caps'],
          right: 1,
          why: 'Past the cap, more sales pay nothing, so top reps hold deals for next year. Most plans use a windfall clause instead of a cap.',
        },
      },
      { say: 'Model the cost for finance: run the plan for a weak, a normal and a great year across the whole team, and show all three totals.' },
      { say: 'Common mistakes: quotas set by hope, too many measures for anyone to follow, and rules changed in the middle of the year.' },
      {
        explain: {
          ask: 'Explain to a new rep, in two or three sentences, how her pay works below, at and above quota.',
          look: ['base', 'quota', 'commission', 'accelerator', 'threshold'],
          model: 'You get a base salary no matter what. Commission starts once you pass the threshold, pays your full target at quota, and pays a higher rate on every sale above quota.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'OTE is base plus variable pay at 100% of quota. Rate = variable pay ÷ quota; accelerators pay more past it.',
      'Every bonus plan needs a threshold, a target and a maximum, chosen on purpose and written down.',
      'Write windfall and clawback rules before the year starts, get the plan signed, and cost a weak, normal and great year.',
    ],
    words: [
      { term: 'OTE', means: 'on-target earnings: base plus variable pay at 100% of quota' },
      { term: 'pay mix', means: 'the split of target pay between base and variable, such as 60/40' },
      { term: 'quota', means: 'the sales goal a rep is measured against' },
      { term: 'accelerator', means: 'a higher commission rate paid on sales past quota' },
      { term: 'threshold', means: 'the least result at which a bonus plan begins to pay' },
      { term: 'windfall clause', means: 'a plan rule for unusually large deals the rep did little to win' },
      { term: 'clawback', means: 'a plan rule to recover pay already given, such as on a refund' },
    ],
    homework: {
      deed: 'Design a one-page bonus plan for a job you know',
      how: '1. Pick a job you have held or know well. 2. Choose one or two measures the person truly controls. 3. Set a target bonus, a threshold, a target and a maximum. 4. Price a weak, a normal and a great year. 5. Write one rule that stops the plan from being gamed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hr303-12',
    title: 'Answering “Why am I paid less?”',
    minutes: 14,
    goals: [
      'Prepare for a pay conversation with the facts from the file',
      'Answer an employee’s pay question honestly, with a next step',
      'Post a pay range that is lawful and in good faith',
    ],
    steps: [
      {
        say: 'Welcome back. A new job posting went up yesterday with its pay range. This morning Marcus, who has the same title, is at your door.',
        board: {
          title: 'HR 303 · On the Job: The Pay Question',
          lines: [
            'Posting: Analyst II, $70,000–$90,000',
            'Marcus: Analyst II, three years, earns $68,000',
            '“Why am I paid less than a stranger?”',
          ],
        },
      },
      { say: 'Posting laws are spreading. Colorado, California, New York, Washington, Illinois and others now require pay ranges in job ads. Check your state.' },
      { say: 'Abroad too: the EU’s pay transparency directive was due in member states’ law by June 2026. Openness about pay is the direction of travel.' },
      { say: 'And in most private workplaces, workers have a legal right to talk about pay with each other. Never punish it; that is HR 302 ground.' },
      {
        check: {
          ask: 'Marcus earns $68,000. The range for his job is now $70,000 to $90,000. Where is he?',
          replies: ['Green-circled: below the minimum', 'Red-circled: above the maximum', 'At the midpoint', 'Inside the range'],
          right: 0,
          why: 'Below the minimum is a green circle. It nearly always needs a plan to bring him up, and quickly.',
        },
      },
      { say: 'Before you meet, read his file: his ratings, his range and compa-ratio, his last raises, and when the range last moved.' },
      {
        say: 'Then hold the talk in four steps.',
        board: {
          title: 'A pay conversation, in four steps',
          lines: [
            '1. Thank him for asking, and listen first',
            '2. Explain how pay is set: range, market, his place',
            '3. Be honest about what you found',
            '4. Give a next step, and a date',
          ],
        },
      },
      {
        lab: {
          title: 'The conversation with Marcus',
          at: 1,
          intro: 'Come to the interview table. Odette will play Marcus. Take it one step at a time.',
          steps: [
            {
              do: 'Hear Marcus out',
              see: 'He likes the work but feels foolish. He found the posting on a job board and showed it to two coworkers. He asks if he is in trouble for that.',
            },
            {
              do: 'Answer his worry',
              ask: 'Is Marcus in trouble for sharing the posting and talking about pay?',
              replies: ['Yes: pay is secret', 'No: talking about pay is protected for most workers, and the ad is public', 'Only if he named coworkers'],
              right: 1,
              why: 'Under the National Labor Relations Act most private-sector employees may discuss pay. The posting is public anyway. Say so plainly.',
            },
            {
              do: 'Read what you found',
              see: 'The range rose 6% in March after a market review. Marcus’s raises did not keep up, and nobody moved him. His ratings are solid.',
            },
            {
              do: 'Give the next step',
              ask: 'Which reply is best?',
              replies: ['“We’ll look at it next year.”', '“You were missed when the range moved. I’ll recommend a raise and confirm by the 15th.”', '“Everyone feels underpaid.”'],
              right: 1,
              why: 'Honest, specific and dated. He was missed when the range moved. Fixing it is fair, and it keeps a good analyst.',
            },
          ],
          record: 'In your own words: what made the best reply work?',
          after: 'People do not expect HR to be perfect. They expect it to be honest and to follow through.',
        },
      },
      {
        solve: {
          title: 'Size the fix',
          prompt: 'The Analyst II range is $70,000 to $90,000, so the midpoint is $80,000. Marcus earns $68,000. The fix moves him to a compa-ratio of 0.90. By what percent does his pay rise? Round to two decimals.',
          answer: 5.88,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['5.88%'],
          hints: [
            'His new pay is 0.90 × the midpoint.',
            '0.90 × 80,000 = 72,000, a rise of 4,000.',
            '4,000 ÷ 68,000 = 0.0588.',
          ],
          solution: 'New pay = 0.90 × 80,000 = $72,000. Rise = 72,000 − 68,000 = 4,000. Percent = 4,000 ÷ 68,000 = 0.0588, or 5.88%.',
          after: 'Right. Divide by his old pay, not the new one, to get the size of the raise.',
        },
      },
      {
        say: 'Then the bigger question: if one person was missed when the range moved, who else was? Check the whole group before the week is out.',
        board: {
          title: 'When a range moves',
          lines: [
            'List everyone now below the new minimum',
            'Cost the moves: to the minimum, or to a target',
            'Fix in one cycle, or on a dated plan',
            'Tell each person what happens and when',
          ],
        },
      },
      { say: 'Post the range you would truly pay for the hire, in good faith. That is what most posting laws ask for.' },
      {
        check: {
          ask: 'A manager wants to post “$40,000–$140,000” for one job to avoid trouble. What is wrong with it?',
          replies: ['Nothing: it is legal everywhere', 'It tells applicants nothing, and many laws require a good-faith range', 'It is too narrow', 'Ranges should never be posted'],
          right: 1,
          why: 'Posting laws such as Colorado’s and New York’s ask for the range the employer honestly expects to pay. A huge range defeats the purpose.',
        },
      },
      { say: 'Never ask a candidate their past pay where it is banned. Ask what pay they expect, and share the range.' },
      {
        say: 'Behind every answer you give sits the firm’s pay philosophy. If yours has none written, write one.',
        board: {
          title: 'A pay philosophy, in four lines',
          lines: [
            'Whom we compare ourselves with: the market',
            'Where we aim: lead, match or lag',
            'What moves pay: market, skill, performance',
            'How open we are about ranges and process',
          ],
        },
      },
      {
        code: {
          title: 'Follow up in writing',
          kind: 'write',
          prompt: 'Write Marcus a short follow-up email, 4 to 7 sentences: thank him, say what you found, give the raise you are recommending ($72,000, above the $70,000 minimum) and the date you will confirm by.',
          starter: 'Marcus, please do not discuss pay with coworkers.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Thanks him', uses: '\\bthank', flags: 'i' },
            { name: 'Gives the new pay', uses: '72,000' },
            { name: 'Gives a date', uses: '\\b15(th)?\\b' },
            { name: 'Never tells him to keep quiet about pay', lacks: '(do not|don’t|don\'t) (discuss|talk|share)|confidential', flags: 'i' },
          ],
          hints: [
            'Open by thanking him for raising it.',
            'Then the finding: his ratings are solid, and his pay did not move with the range.',
            'Then the recommendation, $72,000, and that you will confirm by the 15th.',
          ],
          solution: 'Hi Marcus, thank you for raising your pay with me today. I reviewed your file: your ratings are solid, and your pay did not move when the Analyst II range rose in March. I am recommending an increase to $72,000, which puts you above the new minimum of $70,000. I will confirm the decision and the date it starts by the 15th. Please come to me with any other questions.',
          review: 'A good follow-up thanks him, states the finding, gives the specific recommendation and a date, and never asks him to keep pay secret.',
          after: 'Good. A written promise with a date is one you will keep.',
        },
      },
      { say: 'Then write it down: a short note in his file of what was said, what you found and what you promised.' },
      { say: 'Mistakes: defending a number you never checked, blaming “the market”, promising a raise you cannot approve, or telling people to hush.' },
      {
        explain: {
          ask: 'Explain your firm’s pay philosophy to a new hire in three sentences, using lead, match or lag.',
          look: ['market', 'lead', 'match', 'lag', 'range', 'performance'],
          model: 'We compare our pay with similar firms in our area and aim to match the market. Each job has a range, and where you sit in it depends on your skill and performance. We share ranges openly and review them every year.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Many states require pay ranges in job ads, posted in good faith. Most private-sector workers may discuss pay.',
      'Prepare from the file, listen first, be honest about what you find, and give a specific next step with a date.',
      'When a range moves, find everyone below the new minimum, cost the fix, and tell each person.',
    ],
    words: [
      { term: 'pay transparency law', means: 'a law requiring pay ranges in job postings or on request' },
      { term: 'good-faith range', means: 'the pay range an employer honestly expects to pay for a job' },
      { term: 'green circle', means: 'a pay rate below the minimum of its range' },
      { term: 'pay philosophy', means: 'a firm’s written stance on whom it compares with, where it aims, and what moves pay' },
      { term: 'NLRA', means: 'the National Labor Relations Act, which protects most private workers’ right to discuss pay' },
    ],
    homework: {
      deed: 'Write a four-line pay philosophy for a real or imagined employer',
      how: '1. Pick an employer you know or invent one. 2. Write four lines: whom it compares with, where it aims (lead, match or lag) and why, what moves pay, and how open it is. 3. Check your state’s pay posting rules on its labor department site and add one line on what they require.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hr303-13',
    title: 'Project: plan a pay structure for a small employer',
    minutes: 13,
    goals: [
      'Choose a small employer and four to six of its jobs for your project',
      'Set the market, the place, the start date and the pay policy',
      'Lay out the spreadsheet and write your project brief',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will build a real pay structure for a small employer, test it, and show it.',
        board: {
          title: 'HR 303 · Project: Your Pay Structure',
          lines: [
            'One small employer, four to six jobs, public data',
            '13 plan it · 14 gather data and build the ranges',
            '15 test it and fix it · 16 finish it and show it',
            'Each homework is that step, done for real',
          ],
        },
      },
      { say: 'Why this project? Building grades and ranges from market data is the core work of a compensation analyst. A finished one proves you can do it.' },
      {
        say: 'First choose the employer. Small is the rule: about five to thirty people, a handful of distinct jobs.',
        board: {
          title: 'Choosing the employer',
          lines: [
            'A kind of business you know: a café, a clinic, a shop',
            'A small nonprofit, a family firm (with the owner’s OK)',
            'Or an invented one, modeled on a real kind',
            'Somewhere in a real city, so the data is local',
          ],
        },
      },
      { say: 'Privacy comes first. Never use real coworkers’ pay or your employer’s private data. Public data and made-up people only.' },
      { say: 'If a real owner wants to share numbers, ask plainly, keep them private, and leave names out of anything you show later.' },
      {
        say: 'Next pick four to six jobs, from entry level to a manager. Each needs a short summary you can match on, as in lesson five.',
        board: {
          title: 'Each job, on one line or two',
          lines: [
            'The job’s purpose in one sentence',
            'Three to five main duties',
            'Its level: entry, experienced, lead or manager',
            'Borrow wording from O*NET OnLine; it is free',
          ],
        },
      },
      {
        check: {
          ask: 'Which set of jobs makes the best project for a small café?',
          replies: [
            'Barista, shift lead, cook, bookkeeper, manager',
            'Barista, barista II, barista III, senior barista',
            'Only the manager',
            'Every job at a national coffee chain',
          ],
          right: 0,
          why: 'Distinct jobs at different levels give you real grades to build. Four titles for one job, or one job alone, give you nothing to compare.',
        },
      },
      { say: 'Then the place and the date. Name the metro area, and the date your ranges would start. Both decide which data you use and how far you age it.' },
      {
        say: 'Now the pay policy. Decide it before you see the numbers, so the data cannot talk you into it.',
        board: {
          title: 'Your pay policy',
          lines: [
            'Market: who you compete with for people, and where',
            'Position: lead, match or lag the market median',
            'Spreads: about 40% entry, 50% skilled, 60% manager',
            'Midpoint progression: a steady step, often 10–15%',
          ],
        },
      },
      { say: 'Write down why. “We match the median because we hire locally and keep people with flexible hours” is a policy. “Seems fine” is not.' },
      {
        solve: {
          title: 'Sketch the grades before the data',
          prompt: 'You plan four grades. Grade 1’s midpoint will be about $36,000, and you want a steady 12% midpoint progression. What will grade 3’s midpoint be, to the nearest dollar?',
          answer: 45158,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$45,158', '45158.40'],
          hints: [
            'Grade 2 is 12% above grade 1, and grade 3 is 12% above grade 2.',
            '36,000 × 1.12 = 40,320. Then 40,320 × 1.12.',
          ],
          solution: 'Grade 2: 36,000 × 1.12 = $40,320. Grade 3: 40,320 × 1.12 = $45,158.40, about $45,158. The step compounds; it is not 36,000 + 2 × 4,320.',
          after: 'Right. Now you know roughly where each grade should land, and a number far off that line will stand out.',
        },
      },
      { say: 'This sketch is only a guide. In the next lesson the real data sets the midpoints, and you smooth them toward this line.' },
      {
        say: 'Set up one spreadsheet with a tab for each part. Google Sheets or Excel both work.',
        board: {
          title: 'Your workbook',
          lines: [
            'Jobs: summaries, levels, the match notes',
            'Market: source, figure, date, aged, blended',
            'Structure: grades, midpoints, minimums, maximums',
            'Roster: ten made-up people to test it with',
            'Notes: every choice and why you made it',
          ],
        },
      },
      { say: 'Plan the time too: four sittings of thirty to forty-five minutes, one for each lesson’s homework. Put them in your calendar now.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write the brief for your project in 4 to 6 sentences: the employer and its city, the jobs, your pay policy and why, and the date the ranges would start.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'States the market position', uses: '\\b(lead|match|lag)\\b', flags: 'i' },
            { name: 'Names the median or the market', uses: '\\b(median|market)\\b', flags: 'i' },
            { name: 'Gives a start date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|20\\d\\d)\\b', flags: 'i' },
            { name: 'Says why', uses: '\\b(because|so that|since)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who and where: “My project is a pay structure for a 12-person café in Columbus, Ohio.”',
            'Then list the jobs, give the policy with “because”, and close with “The ranges would start on January 1, 2027.”',
          ],
          solution: 'My project is a pay structure for an invented 12-person café in Columbus, Ohio. It has five jobs: barista, cook, shift lead, bookkeeper and café manager. The café will match the local market median, because it hires nearby and competes on flexible hours rather than top pay. I will use BLS data for the Columbus metro area and posted ranges from local job ads. The ranges would start on January 1, 2027.',
          review: 'Looks for a small, real-sized employer in a named place, four to six distinct jobs, a lead, match or lag policy with a reason, the data sources, and a start date.',
          after: 'Good. That brief is page one of your project. Every later choice should point back to it.',
        },
      },
      {
        check: {
          ask: 'You work at a small shop and know what two coworkers earn. Should their pay go in your project’s roster?',
          replies: [
            'Yes, real numbers are better',
            'No: use public data and made-up people, and keep their pay private',
            'Yes, if you change their names',
          ],
          right: 1,
          why: 'Their pay is theirs to share, not yours. A roster of made-up people tests the structure just as well and harms no one.',
        },
      },
      {
        note: {
          prompt: 'Write your employer, its city, and the four to six jobs you will price, each with its level.',
          example: 'Invented café, Columbus, Ohio. Barista (entry), cook (entry), shift lead (lead), bookkeeper (experienced), café manager (manager).',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Your project: a pay structure for one small employer, four to six jobs, built from public data.',
      'Use no real person’s pay. Public data and a roster of made-up people only.',
      'Decide the market, place, start date, lead-match-or-lag, spreads and progression before you see the numbers.',
      'Set up the workbook with a tab for each part, and write the brief.',
    ],
    words: [
      { term: 'project brief', means: 'a short statement of a project’s aim, scope, choices and dates' },
      { term: 'pay policy line', means: 'where a firm aims its pay against the market: lead, match or lag' },
      { term: 'O*NET', means: 'a free U.S. Department of Labor database of job duties and skills' },
      { term: 'roster', means: 'a list of employees with their jobs and pay; in your project, made-up people' },
    ],
    homework: {
      deed: 'Choose your employer and jobs, set up the workbook, and write the brief',
      how: '1. Choose a small employer (real kind, real city, or invented). 2. Pick four to six jobs and write each a purpose, three duties and a level, using O*NET. 3. Decide lead, match or lag, the spreads and the progression, and why. 4. Make the workbook with five tabs. 5. Write the brief in the Notes tab.',
      link: 'https://www.onetonline.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hr303-14',
    title: 'Project: gather the data and build the ranges',
    minutes: 14,
    goals: [
      'Find a local market figure for each job from two sources',
      'Age and blend each figure in the spreadsheet with formulas',
      'Turn the figures into grades with midpoints, minimums and maximums',
    ],
    steps: [
      {
        say: 'You have a brief and a workbook. Today you fill it with real data and build the ranges, using what you practiced in lesson five.',
        board: {
          title: 'HR 303 · Project: Data and Ranges',
          lines: [
            'Source one: BLS OEWS for your metro area',
            'Source two: posted ranges in local job ads',
            'Age, blend, then group the jobs into grades',
            'Every number with its source and its date',
          ],
        },
      },
      { say: 'Start with the BLS Occupational Employment and Wage Statistics. Find your metro area, then each job’s occupation code and median.' },
      { say: 'CareerOneStop, a free Department of Labor site, shows the same wages by place and is easier to search. Use whichever you find clearer.' },
      {
        say: 'Watch the units. OEWS gives an hourly and a yearly figure, and the yearly one assumes full-time work.',
        board: {
          title: 'Hourly and yearly',
          lines: [
            'Yearly = hourly × 2,080 (40 hours × 52 weeks)',
            '$20.00 an hour = $41,600 a year',
            'Never mix the two in one column',
            'Write the data’s date: OEWS figures are for May',
          ],
        },
      },
      {
        check: {
          ask: 'OEWS shows a cook at $17.50 an hour. What is that as a full-time yearly figure?',
          replies: ['$36,400', '$35,000', '$33,600', '$42,000'],
          right: 0,
          why: '17.50 × 2,080 = $36,400. Convert before you blend, so every figure in the column means the same thing.',
        },
      },
      { say: 'Your second source: job ads near you. Many states now require a pay range in the ad. Take the middle of each range, and note the ad’s date.' },
      { say: 'Three to five ads for one job is plenty. Drop any ad whose duties do not match, however good the pay looks.' },
      {
        say: 'Then put the work into formulas, so a change in one cell flows through. Here is one row of the Market tab.',
        board: {
          title: 'The Market tab, one row',
          code: 'B: OEWS median      42000\nC: months to start  19\nD: aged             =B2*(1+0.035*C2/12)\nE: job-ad middle    46000\nF: blended          =0.7*D2+0.3*E2',
        },
      },
      {
        solve: {
          title: 'Age and blend one job',
          prompt: 'The OEWS median for a bookkeeper in your metro area is $44,000, dated 18 months before your ranges start. Pay is moving 3.5% a year. Local job ads average $48,000 and are current. You trust OEWS more: weight 70% on the aged OEWS figure, 30% on the ads. What is the blended figure?',
          answer: 46817,
          tolerance: 3,
          unit: 'dollars',
          accept: ['$46,817', '46817.00'],
          hints: [
            'Age first: 18 months is 1.5 years, and 3.5% × 1.5 = 5.25%.',
            '44,000 × 1.0525 = 46,310. Then 0.7 × 46,310 + 0.3 × 48,000.',
          ],
          solution: 'Aged: 44,000 × (1 + 0.035 × 1.5) = 44,000 × 1.0525 = $46,310. Blended: 0.7 × 46,310 + 0.3 × 48,000 = 32,417 + 14,400 = $46,817.',
          after: 'Right. Do that for every job, and you have a market rate you can defend line by line.',
        },
      },
      {
        say: 'Now group the jobs into grades. Sort them by market rate. Jobs within a few percent of each other usually share a grade.',
        board: {
          title: 'From jobs to grades',
          lines: [
            'Sort the jobs by blended market rate',
            'Close rates (within about 10%) can share a grade',
            'Grade midpoint: near its jobs’ market rates',
            'Then smooth to your steady progression',
            'Apply your policy: match, or lead or lag by a set %',
          ],
        },
      },
      { say: 'Use your job evaluation from lesson one as a second opinion. If a job’s data and its worth inside the firm disagree, note it and decide.' },
      {
        say: 'Last, the ranges, from each midpoint and its spread.',
        board: {
          title: 'The Structure tab',
          code: 'B: midpoint   46000\nC: spread     0.5\nD: minimum    =B2/(1+C2/2)\nE: maximum    =D2*(1+C2)',
        },
      },
      {
        check: {
          ask: 'A grade’s midpoint is $46,000 and its spread is 50%. What is its minimum?',
          replies: ['$23,000', '$34,500', '$36,800', '$41,400'],
          right: 2,
          why: 'Minimum = 46,000 ÷ 1.25 = $36,800. The maximum is 36,800 × 1.5 = $55,200, and the midpoint sits halfway between.',
        },
      },
      { say: 'Mistakes to catch as you go: hourly in a yearly column, data from the wrong area, a job matched on its title, and a date left blank.' },
      { say: 'Any judgment you make, such as moving a midpoint to smooth a step, gets a line in the Notes tab: what you changed and why.' },
      {
        note: {
          prompt: 'Which job was hardest to match to market data, and what did you decide to do about it?',
          example: 'Café manager: OEWS has “food service managers,” but they often run bigger places. I weighted the local ads more and noted it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Take a local figure for each job from OEWS (or CareerOneStop) and from current job ads. Convert hourly to yearly at 2,080 hours.',
      'Age the older figure, blend the two by trust, and keep the source and date beside every number.',
      'Group close jobs into grades, smooth the midpoints to a steady step, and set each range from its midpoint and spread.',
      'Put it in formulas, and write every judgment in the Notes tab.',
    ],
    words: [
      { term: 'occupation code', means: 'the SOC number that identifies a job in BLS data' },
      { term: 'CareerOneStop', means: 'a free U.S. Department of Labor site with wages by job and place' },
      { term: 'annualize', means: 'turn an hourly rate into a yearly one, usually × 2,080 hours' },
      { term: 'salary structure', means: 'the full set of a firm’s grades and their ranges' },
    ],
    homework: {
      deed: 'Fill your Market and Structure tabs with real, aged data',
      how: '1. For each job, find the OEWS median for your metro area and its date. 2. Find three to five current local job ads with posted pay; take each midpoint. 3. In formulas: convert to yearly, age, and blend. 4. Group the jobs into grades, set midpoints with a steady step, and set minimums and maximums. 5. Note every judgment.',
      link: 'https://www.careeronestop.org/Toolkit/Wages/find-salary.aspx',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hr303-15',
    title: 'Project: test the structure and fix it',
    minutes: 14,
    goals: [
      'Test your grades for steady steps, sensible spreads and legal floors',
      'Place a made-up roster in the ranges and cost the fixes',
      'Run a quick fairness check and have someone else review your work',
    ],
    steps: [
      {
        say: 'Your ranges are built. Today you try to break them, the way a careful analyst does before anyone else sees the work.',
        board: {
          title: 'HR 303 · Project: Test and Fix',
          lines: [
            'Test the structure itself',
            'Test it against the law’s floors',
            'Test it with a roster of ten made-up people',
            'Have someone else check it, then fix and note',
          ],
        },
      },
      {
        say: 'Start with the structure. Four quick tests, each a column in the Structure tab.',
        board: {
          title: 'Testing the structure',
          lines: [
            'Each midpoint above the last, by a steady step',
            'Spreads wider as the grades rise',
            'Some overlap between neighbors, but not most of it',
            'Each midpoint within about 5% of its jobs’ market',
          ],
        },
      },
      { say: 'Why overlap matters: if two grades overlap almost fully, a promotion can bring no raise. If they do not overlap at all, the steps get steep.' },
      { say: 'Next, the legal floors. Every minimum must meet the minimum wage where the work is done. Many states and cities set it above the federal $7.25.' },
      {
        say: 'And for any job you plan to pay as salaried and exempt from overtime, there is a salary floor too.',
        board: {
          title: 'The floors to check',
          lines: [
            'Minimum wage: the highest of federal, state and city',
            'Federal exempt salary floor: $684 a week ($35,568)',
            'Some states set a higher exempt floor; check yours',
            'The duties test matters too: that is HR 302’s ground',
          ],
        },
      },
      { say: 'The federal figure stands after a court struck down the 2024 increase. Rules change, so check the Department of Labor’s current figure.' },
      {
        check: {
          ask: 'Your bookkeeper grade runs from $33,000 to $49,500, and you plan to pay the job as exempt. What is the problem?',
          replies: [
            'The spread is too wide',
            'The minimum is below the federal exempt salary floor',
            'Bookkeepers can never be paid a salary',
            'There is no problem',
          ],
          right: 1,
          why: '$33,000 is below $35,568 a year. Raise the minimum, or pay the job hourly with overtime. Check your state’s floor too; it may be higher.',
        },
      },
      { say: 'Now the roster. Invent ten people across your jobs, with pay spread the way real pay is: some new and low, some long-serving and high.' },
      {
        lab: {
          title: 'Run the roster through the ranges',
          at: 0,
          intro: 'Come to the demonstration table. Odette has put a made-up roster of ten into a structure like yours. Let us read it the way an analyst would.',
          steps: [
            {
              do: 'Read the shift lead grade',
              see: 'Range $36,800 to $55,200, midpoint $46,000. Three shift leads: Ana at $35,600, Ben at $47,400, Cy at $57,000.',
            },
            {
              do: 'Find the compa-ratios',
              ask: 'What is Ben’s compa-ratio?',
              replies: ['0.97', '1.03', '1.30'],
              right: 1,
              why: '47,400 ÷ 46,000 = 1.03. Ben is paid a little above the midpoint, about where a fully skilled person should sit.',
            },
            {
              do: 'Spot the people outside the range',
              ask: 'Who is outside the range?',
              replies: ['Only Ana', 'Ana, below; Cy, above', 'Nobody'],
              right: 1,
              why: 'Ana is $1,200 below the minimum: a green circle. Cy is $1,800 above the maximum: a red circle. Each needs its own plan.',
            },
            {
              do: 'Decide what to do for each',
              see: 'Ana: raise her to the minimum now, at a cost of $1,200. Cy: no pay cut; freeze his base and give future raises as lump sums until the range catches up.',
            },
          ],
          record: 'In your own words: why is a green circle fixed at once, but a red circle not cut?',
          after: 'That is how real firms handle both. Now do it for your own roster, and add up the cost.',
        },
      },
      {
        solve: {
          title: 'The cost of the fixes',
          prompt: 'In your roster of ten, three people are below their range minimums: one by $1,200, one by $850, and one by $2,450. Your total payroll is $420,000. What will it cost, as a percent of payroll, to bring all three to their minimums? Give the percent to two decimal places.',
          answer: 1.07,
          tolerance: 0.01,
          unit: 'percent',
          accept: ['1.07%'],
          hints: [
            'First add the three gaps.',
            '1,200 + 850 + 2,450 = 4,500. Then 4,500 ÷ 420,000 × 100.',
          ],
          solution: 'Total cost: 1,200 + 850 + 2,450 = $4,500. As a share of payroll: 4,500 ÷ 420,000 = 0.0107, or 1.07%.',
          after: 'Right. An owner hears “about one percent of payroll” far more easily than a list of names. Give both.',
        },
      },
      { say: 'Write each fix in the Roster tab: who, the new pay, the cost, and the reason. That list is what the owner will approve.' },
      { say: 'Then a quick fairness check, as in lesson eight. Give your made-up people a made-up group, and compare compa-ratios within each grade.' },
      { say: 'If one group sits lower in the same grade with no job-related reason, such as time in the job or skill, note it and cost the fix.' },
      {
        check: {
          ask: 'Within one grade, the average compa-ratio is 1.02 for one group and 0.93 for another, with the same time in the job. What do you do?',
          replies: [
            'Nothing: both are inside the range',
            'Lower the first group’s pay',
            'Find the cause, and if none is job-related, plan and cost raises for the lower group',
          ],
          right: 2,
          why: 'Inside the range is not the same as fair. A gap with no job-related reason is fixed by raising the lower pay, never by cutting the higher.',
        },
      },
      {
        say: 'Last, a second pair of eyes. Ask one person who works, or a classmate, to try to follow your numbers.',
        board: {
          title: 'The review',
          lines: [
            'Can they trace one job from source to range?',
            'Is every number dated and sourced?',
            'Ask: what looks odd to you?',
            'Fix what they find; note what you changed',
          ],
        },
      },
      { say: 'Do not argue with a reviewer’s confusion. If they could not follow it, the owner will not either. Clear it up in the Notes tab.' },
      {
        explain: {
          ask: 'Explain why you test a pay structure with a roster of people before you show it to anyone.',
          look: ['minimum', 'cost', 'outside', 'compa-ratio', 'fair'],
          model: 'Ranges look fine on their own. Placing people in them shows who falls below a minimum or above a maximum, what the fixes would cost, and whether any group is paid less for the same work. Better to find that before the owner does.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Test the structure: steady steps, wider spreads higher up, some overlap, midpoints near the market.',
      'Check the floors: the local minimum wage, and the exempt salary floor (federal $684 a week; check your state).',
      'Place a made-up roster: raise green circles to the minimum, freeze red circles, and cost the fixes as dollars and as a percent of payroll.',
      'Compare compa-ratios by group within each grade, then have someone else follow your numbers.',
    ],
    words: [
      { term: 'range overlap', means: 'how much of one grade’s range is shared with the next grade’s' },
      { term: 'red circle', means: 'a pay rate above the maximum of its range' },
      { term: 'exempt salary floor', means: 'the least an employee can be paid a week and still be exempt from overtime' },
      { term: 'cost to minimum', means: 'the total needed to bring everyone below their range minimum up to it' },
    ],
    homework: {
      deed: 'Test your structure with a made-up roster and fix what breaks',
      how: '1. In the Structure tab, add columns for progression and spread, and check each midpoint against its market rate. 2. Check every minimum against your local minimum wage and, for exempt jobs, the salary floor. 3. Add ten made-up people; find compa-ratios, green and red circles, and the cost to minimum. 4. Compare groups. 5. Have one person review it; fix and note.',
      link: 'https://www.dol.gov/agencies/whd/minimum-wage/state',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hr303-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page summary of your pay structure for an owner',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next in compensation and benefits',
    ],
    steps: [
      {
        say: 'Your last lesson. Today you turn a working spreadsheet into something an owner can read in five minutes, and something you can show.',
        board: {
          title: 'HR 303 · Project: Finish and Show',
          lines: [
            'A one-page summary for the owner',
            'The structure table, clean and dated',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Busy owners read the top of a page and the numbers. So the page starts with what you recommend and what it costs.' },
      {
        say: 'Here is the shape of the one page.',
        board: {
          title: 'The one-page summary',
          lines: [
            '1. The recommendation and its cost, in two sentences',
            '2. The policy: the market, and lead, match or lag',
            '3. The structure: a small table of grades and ranges',
            '4. The fixes: who moves, and the cost to minimum',
            '5. Risks and next steps, such as a yearly update',
          ],
        },
      },
      { say: 'Add one benefits line, using unit one. A small firm might weigh a SIMPLE IRA, where the employer usually matches up to 3% of pay.' },
      { say: 'Price it the same way you priced the fixes: what it costs a year, and as a percent of payroll. An idea without a cost is only a wish.' },
      {
        solve: {
          title: 'Price the benefits line',
          prompt: 'The café’s payroll is $420,000. You expect workers earning $300,000 of that pay to join a SIMPLE IRA and save enough to get the full 3% match. What would the match cost the café in a year?',
          answer: 9000,
          unit: 'dollars',
          accept: ['$9,000'],
          hints: [
            'The match is paid only on the pay of the people who join.',
            '3% of $300,000.',
          ],
          solution: 'Match = 0.03 × 300,000 = $9,000 a year. As a share of the whole payroll that is 9,000 ÷ 420,000, about 2.1%.',
          after: 'Right. Now the owner can weigh $9,000 a year against what turnover costs the café.',
        },
      },
      {
        code: {
          title: 'Write the top of your summary',
          kind: 'write',
          prompt: 'Write the opening paragraph of your one-page summary in 3 to 5 sentences: what you recommend, what it costs in dollars and as a percent of payroll, and what happens next.',
          starter: 'I looked at pay and I think it could maybe be better in some ways.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '45 to 120 words', words: [45, 120] },
            { name: 'Gives a dollar cost', uses: '\\$\\d' },
            { name: 'Gives a percent of payroll', uses: '\\d+(\\.\\d+)?\\s?%' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|propose|suggest)\\b', flags: 'i' },
            { name: 'Avoids hedging words', lacks: '\\b(maybe|kind of|sort of|I think)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the action: “I recommend that the café adopt a five-grade pay structure …”',
            'Then the cost (“$4,500, or 1.07% of payroll”) and a next step with a date.',
          ],
          solution: 'I recommend that the café adopt a five-grade pay structure that matches the Columbus market median, starting January 1, 2027. Bringing three people up to their new range minimums costs $4,500, or 1.07% of payroll. No one’s pay goes down; one person above his range keeps his pay and gets future raises as lump sums. I also propose a SIMPLE IRA with a 3% match, costing about $9,000 a year. With your approval, I will update the ranges each fall with new market data.',
          review: 'Looks for a clear recommendation first, the cost in dollars and as a percent of payroll, no pay cuts, and a concrete next step.',
          after: 'Good. That paragraph alone could win an owner’s yes. The rest of the page backs it up.',
        },
      },
      {
        say: 'Now name it on your résumé. One line: what you built, from what, and a number.',
        board: {
          title: 'On your résumé',
          lines: [
            'Built a five-grade salary structure for a 12-person',
            '  café from BLS wage data and local job postings;',
            '  costed range adjustments at 1.07% of payroll',
            'Say “invented” or “case study” if it was',
          ],
        },
      },
      { say: 'Be honest about what it was. “Case study” or “class project” is fine. Interviewers respect real work at a small scale far more than a stretch.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you worked with pay data.” What is the strongest answer?',
          replies: [
            '“I am very good with numbers and spreadsheets.”',
            'The project as a story: the task, what you did step by step, and the result in numbers',
            '“I took a class on compensation.”',
          ],
          right: 1,
          why: 'A story with the situation, task, action and result (the STAR shape) shows you can do the work. Claims and course names do not.',
        },
      },
      {
        say: 'Put the work where people can see it: a PDF of the one page and the workbook, with no real names, in a portfolio or a shared folder.',
        board: {
          title: 'Showing the work',
          lines: [
            'The one-page summary, as a PDF',
            'The workbook, with the Notes tab kept in',
            'Made-up people only; real numbers only if allowed',
            'A link on your résumé or LinkedIn profile',
          ],
        },
      },
      { say: 'Keep the workbook’s Notes tab. It shows your judgment, and judgment is what an employer is really hiring.' },
      { say: 'Then show it to one real person: an HR worker, a manager, a small business owner you know. Ask what they would question first.' },
      {
        say: 'What to learn next, if this work suits you.',
        board: {
          title: 'Next steps in compensation',
          lines: [
            'Spreadsheets: lookups, pivot tables, a simple regression',
            'HR 302: wage-and-hour and equal pay law in depth',
            'WorldatWork courses; the CCP certification',
            'SHRM-CP for HR as a whole',
            'Entry jobs: HR assistant, compensation analyst',
          ],
        },
      },
      { say: 'Pay is the largest cost of most firms and the biggest worry of most workers. You can now set it with data, test it, and explain it plainly.' },
      {
        check: {
          ask: 'Your summary for the owner should start with what?',
          replies: [
            'The history of job evaluation',
            'A list of every data source',
            'Your recommendation and what it costs',
          ],
          right: 2,
          why: 'An owner decides from the top of the page. Sources and method belong lower down and in the workbook, where anyone can check them.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for this project, and the one next skill you will learn.',
          example: 'Built a five-grade salary structure for a 12-person café case study from BLS data; costed fixes at 1.07% of payroll. Next: pivot tables.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The one page starts with the recommendation and its cost, then the policy, the structure, the fixes, and next steps.',
      'Price every idea, including a benefit, in dollars and as a percent of payroll.',
      'Name it honestly on your résumé with a number, and tell it in an interview as a STAR story.',
      'Next: stronger spreadsheet skills, pay law in HR 302, and WorldatWork or SHRM certification.',
    ],
    words: [
      { term: 'executive summary', means: 'the opening of a report that gives the recommendation and cost first' },
      { term: 'SIMPLE IRA', means: 'a retirement plan for small employers, usually with a match of up to 3% of pay' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a work story in an interview' },
      { term: 'CCP', means: 'Certified Compensation Professional, a certification from WorldatWork' },
      { term: 'portfolio', means: 'a collection of your finished work that others can see' },
    ],
    homework: {
      deed: 'Finish your one-page pay summary and show it to one real person',
      how: '1. Write the one page: recommendation and cost, policy, structure table, fixes, a priced benefits line, risks and next steps. 2. Save it and the workbook as files, with no real names. 3. Write your résumé line and a two-minute STAR story. 4. Send or show the page to one person who works, and write down their first question and your answer.',
      link: 'https://www.irs.gov/retirement-plans/plan-sponsor/simple-ira-plan',
    },
  },
];

export const EXAM = [
  {
    ask: 'A job evaluation scores the payroll clerk position on skill, effort, responsibility and working conditions. What is it measuring?',
    replies: ['How well the current clerk performs', 'The value of the job itself', 'What the clerk wants to earn', 'What competitors pay the clerk'],
    right: 1,
    why: 'Job evaluation rates the position, not the person. Performance is measured in reviews, and competitors’ pay comes from market data.',
  },
  {
    ask: 'A pay range runs from $36,000 to $54,000. What is its range spread?',
    replies: ['33%', '40%', '50%', '18%'],
    right: 2,
    why: 'Spread = (54,000 − 36,000) ÷ 36,000 = 0.50, or 50%. Divide by the minimum, not the maximum.',
  },
  {
    ask: 'A range has a midpoint of $50,000. An employee in it earns $55,000. What is her compa-ratio?',
    replies: ['0.91', '0.90', '1.05', '1.10'],
    right: 3,
    why: 'Compa-ratio = pay ÷ midpoint = 55,000 ÷ 50,000 = 1.10. She is paid 10% above the midpoint.',
  },
  {
    ask: 'An employee earns $70,000. Plan A: 3% merit raise. Plan B: a one-time $2,100 bonus. With no other raises, which pays more after three years?',
    replies: ['Plan A, by $4,200', 'Plan B, by $2,100', 'They pay the same', 'Plan A, by $2,100'],
    right: 0,
    why: '3% of 70,000 = $2,100 a year. Over three years Plan A pays $6,300; Plan B pays $2,100 once. The difference is $4,200.',
  },
  {
    ask: 'A call center pays agents only by the number of calls handled. What is the most likely result?',
    replies: ['Longer, more careful calls', 'Shorter calls, with more problems left unsolved', 'No change in behavior', 'Lower costs and happier customers'],
    right: 1,
    why: 'People do what gets paid. A pay-per-call plan rewards speed and nothing else, so quality tends to fall. Add other measures to balance it.',
  },
  {
    ask: 'A rep earns 5% on the first $100,000 of sales and 8% on sales above it. She sells $150,000. What is her commission?',
    replies: ['$9,000', '$8,000', '$12,000', '$7,500'],
    right: 0,
    why: '5% of 100,000 = $5,000; 8% of 50,000 = $4,000. Total $9,000. The higher rate applies only to the part above the threshold.',
  },
  {
    ask: 'A plan has a $1,000 deductible, 20% coinsurance and a $4,000 out-of-pocket maximum. What does the patient pay for a $11,000 bill?',
    replies: ['$3,000', '$4,000', '$2,200', '$1,000'],
    right: 0,
    why: '$1,000 deductible + 20% of the remaining $10,000 ($2,000) = $3,000. That is below the $4,000 cap, so the cap does not apply.',
  },
  {
    ask: 'A plan matches 100% of the first 4% of pay. An employee earning $50,000 contributes 2%. What does the employer add?',
    replies: ['$2,000', '$500', '$1,000', '$0'],
    right: 2,
    why: '2% of $50,000 is $1,000, and the match is 100% of it: $1,000. She would have gotten $2,000 by contributing the full 4%.',
  },
  {
    ask: 'A man and a woman do the same job at the same office, and their pay differs. Which of these is NOT an allowed reason under the Equal Pay Act?',
    replies: ['A seniority system', 'Merit', 'Quantity or quality of production', 'One of them is a “head of household”'],
    right: 3,
    why: 'The allowed reasons are seniority, merit, output, or a factor other than sex. “Head of household” is tied to sex, not the work.',
  },
  {
    ask: 'Median pay is $80,000 for one group and $72,000 for another. What is the raw gap, as a percent of the higher median?',
    replies: ['8%', '10%', '11%', '9%'],
    right: 1,
    why: 'The difference is 8,000. 8,000 ÷ 80,000 = 0.10, or 10%. Divide by the higher median, which is the base of the comparison.',
  },
  {
    ask: 'Survey data shows a median of $50,000, dated 12 months before your new ranges start. Pay in the field is moving 4% a year. What is the aged figure?',
    replies: ['$50,000', '$54,000', '$52,000', '$51,000'],
    right: 2,
    why: 'Aged pay = 50,000 × (1 + 0.04 × 12 ÷ 12) = 50,000 × 1.04 = $52,000. Without aging, the range starts out a year behind.',
  },
  {
    ask: 'You are matching your “office coordinator” to a salary survey. What should the match be based on?',
    replies: ['The job’s duties and level', 'The job’s title', 'What the person in the job earns now', 'What the manager thinks it is worth'],
    right: 0,
    why: 'Titles mean different things at different firms. Matching on duties and level compares like work, so the market rate fits your job.',
  },
  {
    ask: 'A team’s total base pay is $400,000 and the merit budget is 3%. How much is there to spend on merit raises for the whole team?',
    replies: ['$4,000', '$1,200', '$30,000', '$12,000'],
    right: 3,
    why: '3% × 400,000 = $12,000. That is the pot for the group; some get more and some less, but the total stays inside it.',
  },
  {
    ask: 'In 2026, coverage is affordable under the ACA if the self-only share is at most 9.96% of pay. A worker earns $3,000 a month. What is the most she can be charged a month?',
    replies: ['$300.00', '$298.80', '$279.00', '$398.40'],
    right: 1,
    why: '3,000 × 0.0996 = $298.80. The percent is reset by the IRS each year, so check the current one before pricing a plan.',
  },
  {
    ask: 'A worker leaves and elects COBRA. The full monthly premium for his coverage, employer and worker shares together, is $600. What is the most the plan can charge him?',
    replies: ['$600', '$660', '$612', '$300'],
    right: 2,
    why: 'COBRA can charge up to 102% of the full premium: 600 × 1.02 = $612. The extra 2% covers the cost of running it.',
  },
  {
    ask: 'In a state with a pay posting law, a job ad for a clerk lists a range of $40,000 to $140,000. What is wrong with it?',
    replies: ['The range is too narrow', 'Pay ranges may never be posted', 'Nothing; any range meets the law', 'It is not a good-faith range of what the employer expects to pay'],
    right: 3,
    why: 'Posting laws ask for the range the employer honestly expects to pay for the job. A huge range tells applicants nothing and invites trouble.',
  },
  {
    ask: 'A sales commission plan needs rules for windfall deals and for clawbacks on refunds. When should those rules be written?',
    replies: ['Before the plan year starts, in the plan the rep signs', 'After a big deal closes', 'Only when a rep complains', 'At the end of the year'],
    right: 0,
    why: 'Rules written in advance and signed are clear and fair. Changing terms after a sale breaks trust, and some states limit what can be taken back.',
  },
  {
    ask: 'Three employees are below their range minimums: by $1,000, $1,500 and $2,500. What is the cost to bring them all to the minimum?',
    replies: ['$2,500', '$5,000', '$1,667', '$3,000'],
    right: 1,
    why: '1,000 + 1,500 + 2,500 = $5,000. Cost the fix in dollars and as a percent of payroll, so the owner can weigh it.',
  },
  {
    ask: 'An employee is paid $3,000 above the maximum of her range: a red circle. What do most firms do?',
    replies: ['Cut her pay to the maximum at once', 'Move her to a higher grade without a new job', 'Ignore the range from now on', 'Hold her base and give future raises as lump sums'],
    right: 3,
    why: 'A pay cut costs trust and often the person. Holding base and paying lump sums lets the range catch up over time.',
  },
  {
    ask: 'You built a pay structure for an invented café as a class project. Which résumé line is best?',
    replies: ['Responsible for compensation tasks', 'Good with numbers and people', 'Built a five-grade salary structure for a café case study from BLS data; costed fixes at 1% of payroll', 'Expert in all areas of HR'],
    right: 2,
    why: 'A strong line says what you built, from what, and a number, and is honest about its scale. Vague claims show nothing.',
  },
];
