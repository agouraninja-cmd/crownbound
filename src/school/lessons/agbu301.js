// AGBU 301 — Farm & Ranch Management. Professor Walter Dunmore, in the Counting
// Loft of the Mill & Machine Shed (stations: the demonstration table, the
// price board; Nell the farm loan officer). Goals, resources and a farm
// business plan; enterprise budgets and gross margin; labor, records and
// whole-farm analysis; succession. Running a U.S. farm as a business. The
// numbers in worked examples are made-up round ones. Breakeven prices were
// AG 201’s; balance sheets and credit are AGBU 303’s; leases, entities and
// estate law are AGBU 304’s, so here they are only named. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agbu301-1',
    title: 'Goals, resources and a farm business plan',
    minutes: 13,
    goals: [
      'Write a goal that is specific and measurable, for the family and the farm',
      'Take stock of a farm’s land, labor, capital and management',
      'Work out how much a farm must earn, and outline a business plan',
    ],
    steps: [
      {
        say: 'Welcome back to the Counting Loft, and to AGBU 301. Today we stop studying markets and start running a farm. Everything begins with a plan.',
        board: {
          title: 'AGBU 301 · Lesson 1: The Farm Plan',
          lines: [
            'Goals that can be measured',
            'The four resources every farm has',
            'How much the farm must earn',
            'The parts of a farm business plan',
          ],
        },
      },
      { say: 'A farm is a family and a business at once. The cow doesn’t care, but the checkbook does. A plan has to hold both.' },
      { say: 'Start with goals. Ask the people who live and work on the farm what they want. You’ll often get three different answers at one table.' },
      {
        say: 'Vague goals do nothing. “Do better” can’t be checked. A useful goal passes five tests.',
        board: {
          title: 'A goal worth writing: SMART',
          lines: [
            'Specific: says what exactly',
            'Measurable: a number you can check',
            'Achievable: within reach of your resources',
            'Relevant: it serves what the family actually wants',
            'Time-bound: has a date',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the best-written goal for a farm business?',
          replies: [
            'Make more money',
            'Be the best farmer in the county',
            'Raise net farm income from $40,000 to $55,000 within three years',
            'Expand when the time is right',
          ],
          right: 2,
          why: 'It has a number, a starting point and a deadline, so you can tell whether you’ve hit it. The others can’t be checked, so they can’t guide a decision.',
        },
      },
      {
        say: 'Next, what you have to work with. Every farm has four resources.',
        board: {
          title: 'Four resources',
          lines: [
            'Land: acres, soil quality, water, buildings, fences',
            'Labor: the family’s hours, plus hired help',
            'Capital: machinery, livestock, cash and credit',
            'Management: the skill and time to decide well',
          ],
        },
      },
      { say: 'List what you actually have, not what you wish you had. Acres with no one to farm them are not a strength. Neither is a planter with no one to run it.' },
      { say: 'Most farms are held back by one resource. Find your limiting resource, because it decides what you can add. Often it is labor in spring or cash.' },
      {
        check: {
          ask: 'A farm has plenty of land, a good tractor and a bank that will lend. But one person can plant only 300 acres in the planting window. What limits it?',
          replies: ['Land', 'Labor and time', 'Capital', 'Management skill'],
          right: 1,
          why: 'Everything else is available. The one thing that runs out first is the operator’s hours inside the planting window, so labor is the limit, and any growth plan has to solve that first.',
        },
      },
      { say: 'Write the plan for the farm you have, not the farm in a magazine. A lender can tell the difference in about one page.' },
      {
        say: 'Now look around and look ahead. A tool lenders and consultants use for it is SWOT.',
        board: {
          title: 'SWOT for a farm',
          lines: [
            'Strengths: what the farm does well (inside)',
            'Weaknesses: where it falls short (inside)',
            'Opportunities: chances outside, such as a new buyer',
            'Threats: dangers outside, such as a new rule or a drought',
          ],
        },
      },
      {
        say: 'Then comes the plan itself. A written plan is a few clear pages. It’s the thing you hand a banker, a landlord or your own family.',
        board: {
          title: 'The farm business plan',
          lines: [
            '1. Mission and goals',
            '2. Resource inventory (and the limiting one)',
            '3. The enterprises chosen: what you will produce',
            '4. Financial projection: income, costs, cash',
            '5. Risks and how you’ll manage them; action steps',
          ],
        },
      },
      {
        say: 'Here is how the numbers start. How much must this farm earn? Not what you’d like. What the family and the bank require.',
        board: {
          title: 'The farm’s required income',
          lines: [
            'Family living                  $48,000',
            'Income and Social Security tax  $7,500',
            'Loan principal due this year   $20,000',
            'Minus off-farm income         −$12,000',
            'Farm must net in cash: $63,500',
          ],
        },
      },
      {
        solve: {
          title: 'What must the farm net?',
          prompt: 'A family needs $54,000 for living costs, $9,000 for taxes and $25,000 for loan principal this year. One spouse earns $18,000 off the farm. How much must the farm net in cash?',
          answer: 70000,
          unit: 'dollars',
          hints: [
            'Add the three outflows: living, taxes and principal.',
            '54,000 + 9,000 + 25,000 = 88,000. Then take off what the off-farm job covers.',
          ],
          solution: 'Needs: $54,000 + $9,000 + $25,000 = $88,000. The off-farm job covers $18,000 of it. The farm must net $88,000 − $18,000 = $70,000 in cash.',
          after: 'That $70,000 is the first number in your plan. Everything on the farm has to add up to it, or something has to change.',
        },
      },
      {
        lab: {
          title: 'Reading a plan like a lender',
          at: 0,
          intro: 'Come to the demonstration table. Nell has two plans here. She reads them for what is missing, and so will you.',
          steps: [
            {
              do: 'Open the first plan',
              see: 'It has a mission, five goals and a handsome list of dreams: 800 more acres, a new barn, a second operator. There is not one dollar figure in it.',
            },
            {
              do: 'Look for what is missing',
              ask: 'What would Nell ask for first?',
              replies: [
                'A projection of income, costs and cash',
                'More goals',
                'A prettier cover',
              ],
              right: 0,
              why: 'A plan with no numbers can’t be tested. The first thing a lender wants is whether the cash flow supports the goals.',
            },
            {
              do: 'Open the second plan',
              see: 'It lists 400 acres and one operator. It says: “Labor is our limit in May, so we will hire part-time help before adding any acres.”',
            },
            {
              do: 'Judge the second plan',
              ask: 'Why does Nell like that line?',
              replies: [
                'It uses fewer words',
                'It names the limiting resource and gives a plan for it',
                'It promises growth',
              ],
              right: 1,
              why: 'It looks at a real constraint and fixes the weak link before spending money elsewhere. That is what management means.',
            },
          ],
          record: 'In your own words: what makes a plan something a lender would trust?',
          after: 'Plans don’t need to be fancy. They need to be honest about the numbers and clear about what limits you.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one SMART goal for a farm you know, or a model farm, and name its limiting resource.',
          example: 'Raise the home flock from 200 to 400 hens and sell 100 dozen eggs a week within two years. Limit: my time in the mornings.',
        },
      },
      { say: 'Next time we get into the budgets: how to compare what each crop or herd earns, so the plan chooses wisely.' },
    ],
    recap: [
      'A good goal is specific, measurable, achievable, relevant and time-bound. A farm needs goals for the family and for the business.',
      'A farm’s resources are land, labor, capital and management. Find the limiting one first; it sets what you can add.',
      'A plan covers mission and goals, resources, enterprises, a financial projection and risks. Start the numbers with the cash the farm must net.',
    ],
    words: [
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'enterprise', means: 'a crop or livestock activity budgeted on its own, such as corn or a cow herd' },
      { term: 'limiting resource', means: 'the one resource that runs out first and sets what a farm can do' },
      { term: 'SWOT', means: 'strengths, weaknesses, opportunities and threats: a way to look at a business' },
      { term: 'business plan', means: 'a written plan of goals, resources, enterprises, finances and risks' },
      { term: 'off-farm income', means: 'money the family earns from work outside the farm business' },
    ],
    homework: {
      deed: 'Write a one-page farm plan with a required-income number',
      how: 'Pick a real or model farm. Write: two goals in SMART form, the four resources it has, its limiting resource, and its required income: living costs, taxes and loan principal minus off-farm income. One page, on paper or in a doc.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agbu301-2',
    title: 'Enterprise budgets and gross margin',
    minutes: 13,
    goals: [
      'Build an enterprise budget per acre or per head',
      'Calculate gross margin and say what it leaves out',
      'Choose between enterprises when land or labor is the limit',
    ],
    steps: [
      {
        say: 'Last time we found what the farm must earn. Now the question is how: which crop or herd to put on the land. That takes a budget for each.',
        board: {
          title: 'Lesson 2: Enterprise Budgets',
          lines: [
            'An enterprise and its budget',
            'Gross margin: returns minus variable costs',
            'Comparing enterprises fairly',
            'Choosing when something is scarce',
          ],
        },
      },
      { say: 'An enterprise is one crop or livestock activity you can account for on its own: corn, soybeans, 60 cows, a flock of hens. Each gets a budget.' },
      { say: 'The budget is written per unit: per acre for crops, per head for animals. That way you can scale it to any size and compare apples to apples.' },
      {
        say: 'Here is corn, per acre, with made-up round numbers. Copy it down. It is the pattern for every budget.',
        board: {
          title: 'Corn: enterprise budget per acre',
          lines: [
            'Return: 200 bu × $4.50 = $900',
            'Variable: seed 115, fertilizer 160, chemicals 55',
            'insurance 25, fuel and repairs 60, drying 35, interest 30',
            'Total variable costs = $480',
            'Gross margin = $900 − $480 = $420 an acre',
          ],
        },
      },
      {
        say: 'And soybeans on the same farm, built the same way.',
        board: {
          title: 'Soybeans: enterprise budget per acre',
          lines: [
            'Return: 60 bu × $10.50 = $630',
            'Variable: seed 70, fertilizer 35, chemicals 55',
            'insurance 20, fuel and repairs 45, hauling 10, interest 20',
            'Total variable costs = $255',
            'Gross margin = $630 − $255 = $375 an acre',
          ],
        },
      },
      { say: 'Notice what we left out: rent, machinery depreciation, and the barn. Those are fixed costs, and they belong to the whole farm.' },
      { say: 'Why leave them out? Because switching an acre from soybeans to corn doesn’t change them. So they can’t help you choose between the two.' },
      {
        check: {
          ask: 'An acre of oats returns $300 with variable costs of $180. An acre of hay returns $450 with variable costs of $310. Which has the higher gross margin?',
          replies: [
            'Oats, at $120 an acre',
            'Hay, at $140 an acre',
            'Hay, at $450 an acre',
            'They tie',
          ],
          right: 1,
          why: 'Oats: 300 − 180 = 120. Hay: 450 − 310 = 140. Don’t compare returns alone; the gross margin is what is left after the costs that depend on the choice.',
        },
      },
      {
        lab: {
          title: 'A cow-calf budget, per cow',
          at: 0,
          intro: 'Come to the demonstration table. Nell’s notes from a ranch are spread out here. Build the budget for one cow, as you did an acre.',
          steps: [
            {
              do: 'Count the calves',
              see: 'Of 100 cows exposed to the bull, 88 raised a calf to weaning. That is an 88% calf crop. Each cow earns only through the calves that make it.',
            },
            {
              do: 'Work out the return per cow',
              ask: 'A weaned calf averages 550 pounds and sells for $2.50 a pound. What is the return per cow exposed?',
              replies: ['$1,375', '$1,210', '$1,100'],
              right: 1,
              why: 'A calf brings 550 × $2.50 = $1,375, but only 88% of cows have one: 0.88 × $1,375 = $1,210 per cow.',
            },
            {
              do: 'Total the variable costs',
              see: 'Feed and hay $480, vet and breeding $70, marketing and hauling $45, interest $25, hired help $30. Total $650 per cow.',
            },
            {
              do: 'Find the gross margin',
              ask: 'Return $1,210 per cow, variable costs $650. What is the gross margin per cow?',
              replies: ['$560', '$650', '$1,860'],
              right: 0,
              why: '$1,210 − $650 = $560. Adding the two by mistake gives $1,860, which isn’t anything.',
            },
            {
              do: 'Check what is left out',
              ask: 'Which cost is NOT in that $560?',
              replies: [
                'Hay',
                'Vet bills',
                'Fence and pasture-land payments',
              ],
              right: 2,
              why: 'Fixed costs such as fence, land payments and equipment wear stay out of the gross margin. They come off later, at the whole-farm level.',
            },
          ],
          record: 'In your own words: why does an enterprise budget leave fixed costs out?',
          after: 'Per acre or per head, the pattern is the same: return, variable costs, gross margin.',
        },
      },
      { say: 'Use a price you would honestly expect, and test a low one too. A budget that only works at a high price is a wish, not a plan.' },
      {
        say: 'When something is scarce, count gross margin per unit of that scarce thing. If land limits you, look at gross margin per acre.',
        board: {
          title: 'What is the limit?',
          lines: [
            'A: gross margin $300 an acre, needs 2 labor hours',
            'B: gross margin $200 an acre, needs 0.8 labor hours',
            'Land limited → choose A ($300 beats $200 per acre)',
            'Labor limited: A = $300 ÷ 2 = $150 an hour',
            'B = $200 ÷ 0.8 = $250 an hour → choose B',
          ],
        },
      },
      { say: 'Same two enterprises, opposite answers. That’s why you ask what limits the farm before you pick a crop. Lesson 1 made that point; here is the proof.' },
      {
        solve: {
          title: 'Wheat gross margin',
          prompt: 'Wheat: 70 bushels an acre at $6.00. Variable costs per acre: seed 35, fertilizer 70, chemicals 30, fuel and repairs 40, interest 15. What is the gross margin per acre?',
          answer: 230,
          unit: 'dollars an acre',
          hints: [
            'Return = 70 × $6.00. Variable costs = add the five lines.',
            'Return $420. Variable costs 35 + 70 + 30 + 40 + 15 = 190.',
          ],
          solution: 'Return = 70 × $6.00 = $420. Variable costs = 35 + 70 + 30 + 40 + 15 = $190. Gross margin = $420 − $190 = $230 an acre.',
          after: 'Wheat’s $230 comes in under both corn and soybeans, until you add the labor and machine time it saves. Budgets show that.',
        },
      },
      {
        say: 'Now add up a whole farm. Gross margins from each enterprise add. Then subtract the fixed costs of the whole business.',
        board: {
          title: 'From enterprises to the farm',
          lines: [
            'Total gross margin = Σ (acres × gross margin per acre)',
            'Minus the farm’s fixed costs',
            '= what’s left for family living and debt payments',
            'Compare with the required income from Lesson 1',
          ],
        },
      },
      {
        solve: {
          title: 'Whole-farm gross margin',
          prompt: 'A farm has 300 acres of corn (gross margin $420) and 200 acres of soybeans (gross margin $375). The farm’s fixed costs are $160,000. What is left after fixed costs?',
          answer: 41000,
          unit: 'dollars',
          hints: [
            'Corn: 300 × $420. Soybeans: 200 × $375. Add them.',
            '126,000 + 75,000 = 201,000. Subtract the 160,000.',
          ],
          solution: 'Corn: 300 × $420 = $126,000. Soybeans: 200 × $375 = $75,000. Total gross margin $201,000. Minus fixed costs $160,000 leaves $41,000.',
          after: '$41,000 against a family that needs $63,500 from the farm is a problem. A plan finds it now, not in the fall.',
        },
      },
      {
        check: {
          ask: 'The farm above falls $22,500 short of what the family requires. Which move would a manager consider first?',
          replies: [
            'Ignore it, since prices might rise',
            'Look at each enterprise’s margin, fixed costs and off-farm options',
            'Borrow the difference every year',
            'Drop all budgets and plant what neighbors plant',
          ],
          right: 1,
          why: 'Budgets show where the gap can be closed: a better enterprise mix, lower fixed costs, more margin per acre or other income. Borrowing the shortfall each year only makes it bigger.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain gross margin in your own words, and why you compare enterprises with it instead of with revenue.',
          look: ['variable', 'revenue', 'fixed', 'margin'],
          model: 'Gross margin is an enterprise’s return minus its variable costs. Revenue alone hides what it costs to earn it. Fixed costs stay the same whichever enterprise you pick, so gross margin is the number that tells you which choice leaves more.',
        },
      },
      { say: 'Next time: the people and the paper. Labor, records, and how to judge a whole farm after the year is done.' },
    ],
    recap: [
      'An enterprise budget is per acre or per head: the return, then the variable costs. The difference is the gross margin.',
      'Gross margin leaves out fixed costs. That makes it the right number for comparing enterprises.',
      'If something is limiting, compare margin per unit of it: per acre if land limits, per hour if labor does. Add margins, then subtract fixed costs.',
    ],
    words: [
      { term: 'enterprise budget', means: 'the expected return and variable costs of one crop or animal, per acre or per head' },
      { term: 'gross margin', means: 'return minus variable costs: also called return over variable costs' },
      { term: 'variable costs', means: 'costs that depend on how much of the enterprise you run' },
      { term: 'fixed costs', means: 'costs of the farm as a whole that do not change with the choice of enterprise' },
      { term: 'calf crop', means: 'the share of cows that raise a calf to weaning' },
      { term: 'labor hour', means: 'one hour of work: the unit when labor is the limiting resource' },
    ],
    homework: {
      deed: 'Build one enterprise budget from a real extension budget',
      how: 'Find your state’s extension crop or livestock budgets (search “[state] enterprise budget”). Pick one crop or herd. Write the return and variable costs for one acre or one head, then calculate its gross margin. Note one cost the budget leaves out on purpose.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agbu301-3',
    title: 'Labor, records and whole-farm analysis',
    minutes: 13,
    goals: [
      'Match the hours a farm needs to the hours it has, season by season',
      'Keep records that answer real questions',
      'Read a farm’s year with net farm income, operating expense ratio and return on assets',
    ],
    steps: [
      {
        say: 'Budgets are forecasts. Today is the other half: running the work, keeping the records, and judging the year after it’s done.',
        board: {
          title: 'Lesson 3: Labor, Records, Analysis',
          lines: [
            'Labor: hours needed against hours available',
            'Records that answer questions',
            'Whole-farm measures: profit, expenses, return',
          ],
        },
      },
      { say: 'Farms don’t use labor evenly. Spring planting, harvest and calving are crushing. Winter can be quiet. A plan that averages the year hides the crunch.' },
      {
        say: 'So budget labor by season. Hours needed against hours you have.',
        board: {
          title: 'A labor budget, May only',
          lines: [
            'Hours needed to plant and spray: 540',
            'Operator: 200 hours available',
            'Son home from school: 120 hours',
            'Available 320 → shortfall of 220 hours',
          ],
        },
      },
      { say: 'Notice the shortfall appears in one month only. Hiring a full-time worker to cover a few weeks is expensive. There are cheaper answers.' },
      {
        check: {
          ask: 'A farm is 220 hours short in May and has plenty of labor the rest of the year. Which answer fits best?',
          replies: [
            'Hire a full-time worker all year',
            'Hire seasonal help or a custom operator for spring work',
            'Plant everything late',
            'Do nothing, since average hours look fine',
          ],
          right: 1,
          why: 'A short, sharp shortage calls for a short, sharp fix: seasonal hire, or paying a custom operator for a job. Planting late costs yield, and an annual average hides the problem.',
        },
      },
      { say: 'Count family labor honestly. If you work 2,500 hours and take no wage, that’s a real cost, which the analysis should charge to the farm.' },
      { say: 'Records only work if they are made the day things happen. A receipt left on a truck seat until December is a receipt lost.' },
      {
        say: 'Now records. Don’t keep them because someone makes you. Keep them to answer questions.',
        board: {
          title: 'Records worth keeping',
          lines: [
            'Income and expenses, by enterprise',
            'Inventories: grain, livestock, supplies on hand',
            'Machinery: hours used, repair costs',
            'Production: yields, calf crops, weights, rainfall',
            'Labor hours, hired and family',
          ],
        },
      },
      {
        lab: {
          title: 'The shoebox of receipts',
          at: 0,
          intro: 'Come to the demonstration table. Nell found a farm’s year in a shoebox. Let’s turn it into records that answer questions.',
          steps: [
            {
              do: 'Pick up the anhydrous receipt',
              ask: 'Anhydrous ammonia, all spread on 90 acres of corn. Which enterprise’s expense is it?',
              replies: ['Corn', 'Soybeans', 'Overhead for the whole farm'],
              right: 0,
              why: 'It was bought for the corn, so it goes on corn’s record. That is how you learn what corn really costs.',
            },
            {
              do: 'Pick up the diesel receipts',
              ask: 'Diesel burned by every crop. What is the best way to book it?',
              replies: [
                'All to corn, since it is easiest',
                'Split by acres or tractor hours, the same rule each year',
                'Leave it out',
              ],
              right: 1,
              why: 'Shared costs need a fair split you can repeat. A sensible rule applied the same way every year makes the years comparable.',
            },
            {
              do: 'Open the bin tally',
              see: 'On January 1 there are 24,000 bushels of unsold corn in the bin. The checkbook alone would show no income from them. Inventory records count it.',
            },
            {
              do: 'Read the planter’s repair log',
              ask: '$1,800 in repairs this year, 900 acres planted. What is the repair cost per acre?',
              replies: ['$2.00', '$0.50', '$16.20'],
              right: 0,
              why: '$1,800 ÷ 900 = $2.00 an acre. A cost per unit is something you can compare and budget with; a total bill is not.',
            },
          ],
          record: 'In your own words: what question would one record from the shoebox let you answer?',
          after: 'A receipt becomes a record when it is sorted so that it answers a question.',
        },
      },
      {
        say: 'Once the year closes, you can judge it. Whole-farm analysis asks: Are we profitable? Efficient? Is each asset earning its keep? Three numbers help.',
        board: {
          title: 'The year in three numbers',
          lines: [
            'Net farm income = revenue − all expenses',
            '(including interest and depreciation)',
            'Operating expense ratio = operating expenses ÷ revenue',
            '(leaves out interest and depreciation)',
            'Return on assets = (NFI + interest − unpaid labor) ÷ assets',
          ],
        },
      },
      {
        say: 'Here is a year on one farm, worked out. Follow the arithmetic.',
        board: {
          title: 'A year on one farm',
          lines: [
            'Revenue 720,000. Operating expenses 520,000',
            'Depreciation 60,000. Interest 40,000',
            'NFI = 720,000 − 520,000 − 60,000 − 40,000 = 100,000',
            'Operating expense ratio = 520 ÷ 720 = 72%',
            'ROA = (100,000 + 40,000 − 50,000) ÷ 2,000,000 = 4.5%',
          ],
        },
      },
      { say: 'In that last line, the 50,000 is a charge for the operator’s unpaid labor and management. Take it off, because a hired manager would be paid.' },
      {
        solve: {
          title: 'Operating expense ratio',
          prompt: 'A farm’s gross revenue is $720,000 and its operating expenses (not counting interest or depreciation) are $540,000. What is the operating expense ratio, as a percent?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Operating expense ratio = operating expenses ÷ gross revenue.',
            '540,000 ÷ 720,000 = 0.75. As a percent, that is 75.',
          ],
          solution: 'Ratio = $540,000 ÷ $720,000 = 0.75, or 75%. Of every dollar the farm took in, 75 cents went for operating expenses.',
          after: 'Watch this number year to year. If it creeps up, costs are growing faster than sales.',
        },
      },
      {
        solve: {
          title: 'Return on assets',
          prompt: 'A farm has net farm income of $90,000, interest expense of $30,000, and a $60,000 charge for the operator’s unpaid labor and management. Average assets are $1,200,000. What is its return on assets, as a percent?',
          answer: 5,
          unit: 'percent',
          hints: [
            'ROA = (NFI + interest − unpaid labor) ÷ average assets.',
            '90,000 + 30,000 − 60,000 = 60,000. Divide by 1,200,000.',
          ],
          solution: 'Return to assets = 90,000 + 30,000 − 60,000 = $60,000. ROA = 60,000 ÷ 1,200,000 = 0.05, or 5%.',
          after: 'Land is worth a lot, so a farm’s ROA is often only a few percent. The point is to compare it year to year, and with similar farms.',
        },
      },
      { say: 'Compare each number two ways: with your own past years, and with farms like yours. University farm business groups publish averages for that.' },
      {
        check: {
          ask: 'A farm’s operating expense ratio was 68% two years ago and is 76% this year. What does that most likely mean?',
          replies: [
            'Expenses are growing faster than revenue',
            'Revenue is growing faster than expenses',
            'The farm bought more land',
            'The farm’s debt is lower',
          ],
          right: 0,
          why: 'A higher ratio means more of each sales dollar goes to operating costs. Either costs rose, or revenue fell, or both. It’s a flag to find out which.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why keep records by enterprise instead of just one checkbook?',
          look: ['enterprise', 'compare', 'cost', 'decision'],
          model: 'One checkbook shows what came in and went out, but not which crop or herd earned it. Records by enterprise show each one’s real cost and margin, so you can compare them and decide what to grow more or less of.',
        },
      },
      { say: 'Next time the long view: when the farm has to outlast the person who runs it.' },
    ],
    recap: [
      'Budget labor by season: a short shortage calls for seasonal help or custom work, not a full-time hire. Count unpaid family labor as a real cost.',
      'Keep records that answer questions: income and expenses by enterprise, inventories, machinery, production and labor hours.',
      'Judge the year with net farm income, the operating expense ratio and return on assets, and compare them across years.',
    ],
    words: [
      { term: 'net farm income', means: 'revenue minus all expenses, including interest and depreciation' },
      { term: 'operating expense ratio', means: 'operating expenses divided by gross revenue' },
      { term: 'return on assets', means: 'what the farm’s assets earned, after charging for the operator’s own labor, as a share of the assets' },
      { term: 'inventory', means: 'what the farm has on hand at a date: grain, animals, supplies' },
      { term: 'custom work', means: 'a job such as planting or harvesting done for a fee by someone with the equipment' },
      { term: 'unpaid labor charge', means: 'a dollar value for the work the family does without a wage' },
    ],
    homework: {
      deed: 'Set up a simple record sheet and fill in one real month',
      how: 'Make a sheet (paper or spreadsheet) with columns for date, what, amount, and enterprise. Enter a month of real receipts from a farm, a garden or a small business. Then answer one question from the sheet: which category cost the most?',
      link: 'https://www.fsa.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agbu301-4',
    title: 'Succession and passing on the farm',
    minutes: 13,
    goals: [
      'Tell the three things that pass from one generation to the next',
      'Explain why “fair” and “equal” differ when only some heirs farm',
      'Outline the parts of a succession plan, including the retirement income of the older generation',
    ],
    steps: [
      {
        say: 'The last lesson is the hardest, and it isn’t arithmetic. A farm can last one generation or five. What decides it is the plan to pass it on.',
        board: {
          title: 'Lesson 4: Succession',
          lines: [
            'What passes: management, labor, ownership',
            'Fair is not always equal',
            'The retiring generation must still eat',
            'The parts of a succession plan',
          ],
        },
      },
      { say: 'The average U.S. farmer is in their late 50s. Many have no plan for who takes over. They put it off: it means talking about age, money and death.' },
      {
        say: 'Three different things pass from one generation to the next. People mix them up.',
        board: {
          title: 'Three things that pass',
          lines: [
            'Labor: who does the daily work',
            'Management: who makes the decisions',
            'Ownership: who holds the land and equipment',
            'They usually move at different speeds, over years',
          ],
        },
      },
      { say: 'The best transitions are gradual. A young person starts as a worker, then takes decisions, then a share of the business. Ownership often comes last.' },
      {
        say: 'Here is one way it can go. This is an illustration, not a rule.',
        board: {
          title: 'A ten-year path (example)',
          lines: [
            'Years 1–2: works for wages; learns the books',
            'Years 3–4: owns some animals or machinery',
            'Years 5–7: runs an enterprise; shares profits',
            'Years 8–10: makes most decisions; buys in',
            'After that: ownership passes by sale, gift or will',
          ],
        },
      },
      { say: 'Now the hard part: fairness. Say a farm family has three children, and only one wants to farm. What is fair?' },
      {
        say: 'Look at how the numbers fight you.',
        board: {
          title: 'Fair versus equal',
          lines: [
            'Estate: farm $2,400,000 + other assets $600,000',
            'Three children, one of them farms',
            'Equal is $1,000,000 each; other assets give each $300,000',
            'But the farm is one lump, and selling it ends the farm',
            'The farming child can’t pay each sibling $700,000 in cash',
          ],
        },
      },
      { say: 'Equal shares of a farm usually mean selling it. Many families choose fair instead: the farming child gets the farm on workable terms.' },
      {
        check: {
          ask: 'One of three children farms. The parents want the farm to continue. Which approach best fits that goal?',
          replies: [
            'Split the land into three equal parcels',
            'Leave it all to the farming child and say nothing to the others',
            'Pass it to the one who farms, with the others given other assets or payments, openly',
            'Sell it and divide the cash',
          ],
          right: 2,
          why: 'Three small parcels may be too small to farm. Silence breeds conflict. A plan talked through in the open, with other assets or payments for the others, can keep the farm whole and the family speaking.',
        },
      },
      { say: 'Now the other side. The older generation spent a lifetime in the business, and their retirement often is the farm. They can’t just give it away.' },
      {
        say: 'Start with their needs, in dollars, like the first lesson.',
        board: {
          title: 'Retirement income gap (example)',
          lines: [
            'Needs: $60,000 a year',
            'Social Security and savings: $30,000',
            'Gap: $30,000 a year',
            'Cash rent on farmland: $250 an acre',
            'Acres to rent out: 30,000 ÷ 250 = 120',
          ],
        },
      },
      {
        solve: {
          title: 'The retirement gap',
          prompt: 'A retiring couple needs $66,000 a year. Social Security and savings give them $36,000. They plan to cover the gap by renting land for $240 an acre. How many acres must they rent out?',
          answer: 125,
          unit: 'acres',
          hints: [
            'Gap = needs − other income = 66,000 − 36,000.',
            'The gap is $30,000. Divide by the rent per acre.',
          ],
          solution: 'Gap = $66,000 − $36,000 = $30,000 a year. Acres = $30,000 ÷ $240 = 125 acres of rented land.',
          after: 'That tells a family what part of the farm has to keep earning for the parents, before anyone talks about the next generation.',
        },
      },
      {
        say: 'Here is an outline a succession plan should cover. A lawyer, an accountant and a lender help with the details; the family does the thinking.',
        board: {
          title: 'A succession plan covers',
          lines: [
            '1. What each person wants (all of them, in writing)',
            '2. Who will manage, and when',
            '3. How ownership will pass: sale, gift, lease, will',
            '4. Retirement income for the older generation',
            '5. What if someone dies or is disabled early?',
          ],
        },
      },
      { say: 'Two tax points. The federal estate tax hits only very large estates; some states have their own, so check yours.' },
      { say: 'Tax basis is the starting value for figuring a gain when land is sold. A gift keeps the giver’s basis; an inheritance usually resets it. Ask an accountant.' },
      {
        lab: {
          title: 'A family’s succession file',
          at: 0,
          intro: 'Come to the demonstration table. Nell has a family’s file, with three people’s notes in it. Read it as a planner would.',
          steps: [
            {
              do: 'Read the family goals sheet',
              see: 'Dad: farm until 70, then step back. Daughter: run the dairy herd. Son: not farming, wants a fair share. Three people, three goals, none written down until now.',
            },
            {
              do: 'Find the missing piece',
              ask: 'Nobody has said what Dad will live on after he steps back. What is that?',
              replies: [
                'The retirement income gap',
                'The tax basis',
                'The calf crop',
              ],
              right: 0,
              why: 'The plan must say how the older generation is paid while the younger one earns. Otherwise Dad can’t afford to step back, and the transition stalls.',
            },
            {
              do: 'Open the emergency page',
              ask: 'If Dad died next month, what should the farm already have on paper?',
              replies: [
                'Nothing: the family will know',
                'A will and a plan others could follow',
                'A new tractor',
              ],
              right: 1,
              why: 'Early death or disability is the risk most families skip. A will and written instructions let the farm keep running while grief settles.',
            },
            {
              do: 'Decide who sits at the table',
              ask: 'Who should be in the room to work out the plan?',
              replies: [
                'Only the oldest child',
                'Only the lawyer',
                'The whole family, with a lawyer, an accountant and a lender nearby',
              ],
              right: 2,
              why: 'Everyone affected should be heard. A plan one person writes and others find out about is a recipe for a fight.',
            },
          ],
          record: 'In your own words: what is the first conversation your family or a farm family you know should have?',
          after: 'Succession is mostly conversation. The paperwork follows once everyone has said what they want.',
        },
      },
      {
        check: {
          ask: 'A daughter makes the daily decisions on her father’s farm, but he still owns everything. What has passed to her?',
          replies: [
            'Everything: she runs it',
            'Some management, but not ownership',
            'Ownership, but no management',
            'Nothing, since she doesn’t own it',
          ],
          right: 1,
          why: 'Management and ownership move separately. She has taken on decisions, but the land and equipment are still his. That’s fine as a stage, if a plan says what comes next.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is “fair” different from “equal” when only one child wants to farm?',
          look: ['farm', 'equal', 'fair', 'sell'],
          model: 'Splitting a farm into equal shares usually means selling it or cutting it into pieces too small to farm. A fair plan lets the farming child keep the farm on workable terms, and gives the others other assets, insurance or payments, agreed openly.',
        },
      },
      { say: 'That’s farm management: the goals, the budgets, the books and the handoff. Take it into AGBU 303, where we look at the money side in depth.' },
    ],
    recap: [
      'Labor, management and ownership pass separately, and usually over years. A gradual path works best.',
      'Fair is not always equal. Equal shares of one farm can force a sale; many families choose terms that keep it whole and treat others with other assets.',
      'A succession plan covers everyone’s goals, who manages and when, how ownership passes, the elders’ income, and what happens in an emergency.',
    ],
    words: [
      { term: 'succession', means: 'the planned handing of a farm’s work, management and ownership to the next generation' },
      { term: 'transition', means: 'the years over which the handoff happens' },
      { term: 'heir', means: 'a person who will receive property from another, now or at death' },
      { term: 'off-farm heir', means: 'an heir who does not work in the farm business' },
      { term: 'retirement income gap', means: 'what the older generation needs a year minus what they have from other sources' },
      { term: 'estate', means: 'everything a person owns at death' },
      { term: 'tax basis', means: 'the starting value used to figure the taxable gain when property is sold' },
    ],
    homework: {
      deed: 'Have a succession-planning talk, or write a model one',
      how: 'Ask a farm family you know (or a relative) whether they have talked about who takes over. Ask: what does each person want, and what will the older generation live on? Write what you heard. If no one will talk, write a one-page model plan for an imaginary family of four.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A family needs $60,000 for living, $10,000 for taxes and $30,000 for loan principal. Off-farm work brings in $20,000. What must the farm net in cash?',
    replies: ['$60,000', '$100,000', '$80,000', '$120,000'],
    right: 2,
    why: '60,000 + 10,000 + 30,000 = 100,000 in needs. Take off the $20,000 from the off-farm job: $80,000 from the farm.',
  },
  {
    ask: 'Which is the best-written farm goal?',
    replies: [
      'Make the farm better',
      'Add 200 head to the herd by the end of year three, and keep cost per head under $650',
      'Grow when the market is good',
      'Be profitable someday',
    ],
    right: 1,
    why: 'It is specific, measurable and has a deadline. A goal you can’t check can’t tell you whether you’re succeeding.',
  },
  {
    ask: 'Corn yields 180 bushels an acre at $5.00. Variable costs are $500 an acre. What is the gross margin per acre?',
    replies: ['$400', '$900', '$1,400', '$180'],
    right: 0,
    why: 'Return = 180 × $5 = $900. $900 − $500 = $400 an acre. $900 is just the return; $1,400 adds costs instead of taking them off.',
  },
  {
    ask: 'Which cost is left out of an enterprise’s gross margin?',
    replies: [
      'Seed',
      'Fuel and repairs for that crop',
      'Interest on the operating loan for that crop',
      'Depreciation on machinery the whole farm uses',
    ],
    right: 3,
    why: 'Gross margin counts costs that depend on the enterprise: seed, fuel, operating interest. Machinery depreciation belongs to the whole farm, and stays the same whichever enterprise you choose.',
  },
  {
    ask: 'Labor is the limit. A needs 4 hours an acre and earns $400 an acre; B needs 2 hours and earns $270 an acre. Which do you choose?',
    replies: [
      'A, since $400 is more than $270',
      'B, since $135 an hour beats $100 an hour',
      'Neither, since they differ',
      'A, since it takes more time',
    ],
    right: 1,
    why: 'When hours are scarce, compare per hour: A = $400 ÷ 4 = $100; B = $270 ÷ 2 = $135. B earns more for each scarce hour.',
  },
  {
    ask: 'A farm took in $600,000 and spent $450,000 on operating expenses (not counting interest or depreciation). What is its operating expense ratio?',
    replies: ['25%', '60%', '75%', '133%'],
    right: 2,
    why: '450,000 ÷ 600,000 = 0.75, or 75%. The 25% is what is left over, and 133% flips the fraction upside down.',
  },
  {
    ask: 'NFI is $60,000, interest is $20,000, and the unpaid labor charge is $30,000. Average assets are $1,000,000. What is the return on assets?',
    replies: ['5%', '6%', '8%', '11%'],
    right: 0,
    why: '(60,000 + 20,000 − 30,000) ÷ 1,000,000 = 50,000 ÷ 1,000,000 = 5%.',
  },
  {
    ask: 'A son runs the farm’s daily work and makes most decisions, but his father holds title to the land. What do we say about this transition?',
    replies: [
      'It is complete',
      'It has not begun',
      'Ownership has moved but management has not',
      'Labor and management have mostly moved; ownership has not',
    ],
    right: 3,
    why: 'Labor, management and ownership pass separately. That stage is common and fine, as long as the plan says how ownership will follow.',
  },
  {
    ask: 'Retiring owners need $50,000 a year. Social Security and savings supply $24,000. Cash rent is $260 an acre. How many acres must they rent out?',
    replies: ['50', '90', '100', '192'],
    right: 2,
    why: 'Gap = 50,000 − 24,000 = 26,000. 26,000 ÷ 260 = 100 acres.',
  },
  {
    ask: 'At year end a farm’s checkbook shows no income from 20,000 bushels of unsold corn in the bin. Which record catches it?',
    replies: [
      'The machinery repair log',
      'The inventory',
      'The labor record',
      'The weather record',
    ],
    right: 1,
    why: 'Inventories list what is on hand at a date: grain, animals, supplies. Without them a year’s income can look smaller than it was.',
  },
];
