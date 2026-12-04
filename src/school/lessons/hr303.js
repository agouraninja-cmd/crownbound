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
];
