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
      { say: 'Tax basis is the starting value for figuring a gain on land you sell. A gift keeps the giver’s basis; an inheritance usually resets it. Ask a tax pro.' },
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agbu301-5',
    title: 'Partial budgets: should we make the change?',
    minutes: 12,
    goals: [
      'Sort the money in a proposed change into the four partial-budget boxes',
      'Work out the net change a decision would make to the farm’s income',
      'Spot the common mistakes that make a partial budget lie',
    ],
    steps: [
      {
        say: 'Welcome back to the Counting Loft. Unit 1 gave you budgets for whole enterprises. Now we use them on a monthly question: should we change something?',
        board: {
          title: 'Lesson 5: Partial Budgets',
          lines: [
            'A change is a question: is the farm better off?',
            'Four boxes: what is gained, what is lost',
            'Net change = benefits minus costs',
            'Mistakes that make a partial budget lie',
          ],
        },
      },
      { say: 'A partial budget looks only at what changes. Everything that stays the same is left out. That makes it quick, and hard to fool yourself with.' },
      {
        say: 'It has four boxes. Two are benefits and two are costs. Learn the four and you can budget almost any decision.',
        board: {
          title: 'The four boxes',
          lines: [
            'Added returns: new money coming in',
            'Reduced costs: money you no longer spend',
            'Added costs: new money going out',
            'Reduced returns: income you give up',
            'Net change = (first two) − (last two)',
          ],
        },
      },
      { say: 'Say a farm pays an elevator 25 cents a bushel to dry its corn. Buying a grain dryer is a change. Here is the partial budget, in made-up round numbers.' },
      {
        say: 'Copy this down. It has one benefit and three costs.',
        board: {
          title: 'Buy a grain dryer? (a year)',
          lines: [
            'Benefit: drying fees saved 40,000 bu × $0.25 = $10,000',
            'Cost: dryer ownership (wear and interest) $4,500',
            'Cost: fuel and power 40,000 × $0.12 = $4,800',
            'Cost: extra labor 120 hours × $20 = $2,400',
            'Net = $10,000 − $11,700 = −$1,700 a year',
          ],
        },
      },
      { say: 'Notice the dryer’s ownership cost is in. Unit 1 left fixed costs out of gross margin. A partial budget counts one when the change itself creates it.' },
      {
        check: {
          ask: 'A change lets a farm stop paying a custom hauler $3,000 a year. In a partial budget, what is that?',
          replies: ['An added return', 'A reduced cost', 'An added cost', 'A reduced return'],
          right: 1,
          why: 'Money you no longer spend is a reduced cost. It sits on the benefit side, because the farm keeps $3,000 it used to pay out.',
        },
      },
      { say: 'Before the dryer, the farm paid someone else to do all of this. Owning is a trade: you swap a fee for your own costs and your own work.' },
      { say: 'A negative answer is not always a no. A dryer might save a harvest rush. If you think so, put a number on it. If you can’t, call it a bet, not a fact.' },
      {
        say: 'Three habits keep a partial budget honest.',
        board: {
          title: 'Keep it honest',
          lines: [
            'Use your own yields, prices and costs, not a brochure’s',
            'Count your own time at what it is worth',
            'Include only what changes, and everything that changes',
            'Test a low price, as in Lesson 2',
          ],
        },
      },
      {
        solve: {
          title: 'Switch 60 acres to corn',
          prompt: 'A farm moves 60 acres from soybeans to corn. Corn returns $900 an acre with variable costs of $480. Soybeans return $630 with variable costs of $255. The corn needs $1,800 of extra machinery cost this year. What is the net change?',
          answer: 900,
          unit: 'dollars',
          hints: [
            'Per acre, corn’s gross margin is $420 and soybeans’ is $375. What is the gain on 60 acres?',
            '60 × ($420 − $375) = $2,700. Then take off the $1,800 of extra machinery cost.',
          ],
          solution: 'Added returns 60 × $900 = $54,000; reduced costs 60 × $255 = $15,300. Added costs 60 × $480 = $28,800 plus $1,800; reduced returns 60 × $630 = $37,800. Net = $69,300 − $68,400 = $900.',
          after: 'A $900 gain on 60 acres is thin. A small price drop erases it. That is worth knowing before you buy a corn planter attachment.',
        },
      },
      {
        check: {
          ask: 'A partial budget for adding hens includes the whole farm’s mortgage payment. What is wrong?',
          replies: [
            'Nothing, every cost should go in',
            'The mortgage does not change with the hens, so it does not belong',
            'Hens have no costs at all',
            'It should use revenue instead of costs',
          ],
          right: 1,
          why: 'The mortgage is due with or without hens. A partial budget holds only what the change changes. Putting in unchanged costs drowns a good idea.',
        },
      },
      { say: 'Be careful with your own labor in these. It is the cost people forget, because no check is written for it.' },
      { say: 'Now one on your own. A farm has an empty old barn and is thinking of 60 laying hens, with eggs sold direct to neighbors.' },
      {
        solve: {
          title: 'Add 60 laying hens',
          prompt: 'Sixty hens lay 1,100 dozen eggs a year, sold at $4.00 a dozen. Added costs: feed $1,700, cartons and supplies $300, replacement pullets $450, extra labor $1,000. Nothing else changes. What is the net change?',
          answer: 950,
          unit: 'dollars',
          hints: [
            'Added returns: 1,100 × $4.00. Added costs: add the four lines.',
            'Returns $4,400. Costs 1,700 + 300 + 450 + 1,000 = 3,450.',
          ],
          solution: 'Added returns: 1,100 × $4.00 = $4,400. Added costs: $1,700 + $300 + $450 + $1,000 = $3,450. Reduced costs and reduced returns: none. Net = $4,400 − $3,450 = $950 a year.',
          after: '$950 after paying for labor is thin for 60 hens and daily chores. A better price or fewer hours would change it, so test both.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Pick one change you could make, on a farm or in your own life. List its benefits and costs in the four boxes.',
          example: 'Buy a used hay baler. Reduced cost: no custom baling, $6,000. Added costs: payment and repairs $5,200, fuel $600, my time 40 hours.',
        },
      },
      { say: 'Next time we ask what happens when prices fall. A budget that works only in a good year isn’t finished.' },
    ],
    recap: [
      'A partial budget counts only what changes: added returns and reduced costs on one side, added costs and reduced returns on the other.',
      'Net change is benefits minus costs. Include a fixed cost only when the change creates it, and leave out what stays the same.',
      'Use your own numbers, count your own time, and test a low price. A thin gain can vanish in a poor year.',
    ],
    words: [
      { term: 'partial budget', means: 'a budget of only what a change adds or removes, to judge that one decision' },
      { term: 'added return', means: 'new income a change would bring in' },
      { term: 'reduced cost', means: 'a cost the farm would no longer pay if it made the change' },
      { term: 'added cost', means: 'a new cost a change would create' },
      { term: 'reduced return', means: 'income the farm gives up by making the change' },
      { term: 'net change', means: 'benefits minus costs: the change in the farm’s income' },
    ],
    homework: {
      deed: 'Write a partial budget for one real decision, and say yes or no',
      how: '1. Pick a real change, on a farm you know or in your own household (a bigger garden, a used tool, a small flock where it is legal).\n2. Make four boxes and fill each one with real numbers: ask a person or check a price.\n3. Add them up and write one sentence: do it, don’t, or find out more. Keep the page.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agbu301-6',
    title: 'When prices and yields move: sensitivity',
    minutes: 12,
    goals: [
      'Build a small table showing how gross margin changes with yield and price',
      'Find the price or yield a crop must reach to cover its costs',
      'Plan on a cautious case instead of the best one',
    ],
    steps: [
      {
        say: 'Last time a $900 gain turned out thin. Now we find out how thin. A budget is a guess, and the guess has two shaky numbers: yield and price.',
        board: {
          title: 'Lesson 6: When Numbers Move',
          lines: [
            'Yield and price are the shaky numbers',
            'A sensitivity table shows the range',
            'Break-even price and break-even yield',
            'Plan on the cautious case',
          ],
        },
      },
      { say: 'You met breakeven prices in AG 201. Here you use them inside a budget, to see how much room a plan really has.' },
      { say: 'Take corn: 200 bushels an acre at $4.50 returns $900. Variable costs are $480. Gross margin is $420. Now let the two shaky numbers move.' },
      {
        say: 'Here is a sensitivity table. Each box is yield times price, minus $480 of variable costs.',
        board: {
          title: 'Corn gross margin per acre',
          lines: [
            'Yield:       180      200      220',
            '$4.00 price:  240      320      400',
            '$4.50 price:  330      420      510',
            '$5.00 price:  420      520      620',
          ],
        },
      },
      { say: 'Read it like a map. Down the middle is your plan. The low corner is a bad year. Every farm should know what that corner looks like before planting.' },
      {
        check: {
          ask: 'Corn’s price falls 10% from $4.50 to about $4.05 on 200 bushels. Variable costs stay at $480. What happens to the gross margin?',
          replies: [
            'It falls 10%',
            'It falls by about 21%, from $420 to $330',
            'It does not change',
            'It falls only if yield falls too',
          ],
          right: 1,
          why: 'The return falls from $900 to $810, a $90 drop. But the costs did not fall, so the whole $90 comes out of the $420 margin: about 21%.',
        },
      },
      { say: 'Make the table for each crop you might grow. The crop with the highest middle number is not always the one with the best worst corner.' },
      { say: 'That is leverage. A small drop in price takes a big bite from the margin, because your costs are fixed in dollars, not in percent.' },
      {
        say: 'Two more numbers are worth carrying. Break-even price is total cost divided by yield. Break-even yield is total cost divided by price.',
        board: {
          title: 'Break-even, per acre',
          lines: [
            'Break-even price = total cost per acre ÷ expected yield',
            'Break-even yield = total cost per acre ÷ expected price',
            '$760 ÷ 200 bu = $3.80 a bushel',
            '$760 ÷ $4.50 = 169 bushels',
            'Use total cost for the farm, variable cost for one choice',
          ],
        },
      },
      { say: 'Do the same with yield. A good price does not help when the crop fails, and a big crop at a low price may pay little.' },
      { say: 'Which price do you use? The one you will actually be paid at your elevator or buyer, not the headline. Your local cash price lands in the bank.' },
      {
        solve: {
          title: 'A poor corn year',
          prompt: 'Corn yields 170 bushels an acre and sells for $3.90. Variable costs are $480 an acre. What is the gross margin per acre?',
          answer: 183,
          unit: 'dollars an acre',
          hints: [
            'Return = 170 × $3.90.',
            '170 × 3.90 = 663. Now subtract the $480.',
          ],
          solution: 'Return = 170 × $3.90 = $663. Gross margin = $663 − $480 = $183 an acre.',
          after: 'Plan margin was $420. A poor year brought $183. A farm planning on $420 to pay a loan would be short.',
        },
      },
      {
        solve: {
          title: 'Break-even price',
          prompt: 'Total cost for corn, variable plus fixed, is $760 an acre. The expected yield is 200 bushels. What price must the farm get to break even?',
          answer: 3.8,
          unit: 'dollars a bushel',
          hints: [
            'Break-even price is total cost divided by yield.',
            '$760 ÷ 200 bushels.',
          ],
          solution: 'Break-even price = $760 ÷ 200 = $3.80 a bushel. Any price above that makes money, any below loses it, at that yield.',
          after: 'Hold that $3.80. If the cash bid at harvest is $3.60, you know what you are facing.',
        },
      },
      {
        say: 'Now a cautious way to plan. Make three cases: expected, low and high. Then decide on the low one.',
        board: {
          title: 'Three cases',
          lines: [
            'Expected: the yield and price you honestly expect',
            'Low: a bad yield, a low price, or both',
            'High: good yield, good price',
            'Ask: can we still pay the bills in the low case?',
          ],
        },
      },
      {
        check: {
          ask: 'A plan pays the loan in the expected case but misses it by $15,000 in the low case. What is the best next move?',
          replies: [
            'Ignore the low case; it is unlikely',
            'Find a cushion: cash reserve, cheaper inputs, a price lock or insurance',
            'Raise the expected price until it works',
            'Borrow more next year to cover it',
          ],
          right: 1,
          why: 'The low case shows the risk. Close it with a reserve, lower costs or protection. Tuning the expected price to fit is how a plan becomes a wish.',
        },
      },
      {
        solve: {
          title: 'Break-even yield',
          prompt: 'Total cost is $760 an acre. The price offered at harvest is $4.20 a bushel. How many bushels an acre must the farm raise to break even? Round to a whole bushel.',
          answer: 181,
          tolerance: 1,
          unit: 'bushels an acre',
          hints: [
            'Break-even yield is total cost divided by price.',
            '$760 ÷ $4.20 is just under 181.',
          ],
          solution: 'Break-even yield = $760 ÷ $4.20 = 180.95, so 181 bushels an acre. Any yield above that makes money.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words why a farm should look at a low-case budget before it plants.',
          look: ['price', 'yield', 'costs', 'low', 'cushion'],
          model: 'Costs are set in dollars before planting, but yield and price are unknown. A small drop in either takes a large share of the margin. The low case shows whether the bills can still be paid, so you can build a cushion before the money is spent.',
        },
      },
      { say: 'Next time: cash. A farm can be profitable and still run out of money in July. We build a cash flow budget to see it coming.' },
    ],
    recap: [
      'Yield and price are the shaky numbers. A sensitivity table shows gross margin at low, expected and high values of each.',
      'Break-even price is total cost divided by yield. Break-even yield is total cost divided by price. Use the price you will actually be paid.',
      'Costs don’t fall when prices do, so a small price drop takes a large share of the margin. Plan on the low case, and build a cushion.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much a result changes when an assumption, like price or yield, moves' },
      { term: 'break-even price', means: 'the price at which income exactly equals cost' },
      { term: 'break-even yield', means: 'the yield at which income exactly equals cost' },
      { term: 'low case', means: 'a cautious version of the budget with poor yield or price' },
      { term: 'cushion', means: 'a reserve or protection that keeps the farm paying its bills in a bad year' },
    ],
    homework: {
      deed: 'Build a 3 × 3 sensitivity table for one crop or herd',
      how: '1. Take the budget you built in Lesson 2 or find one from your state’s extension service.\n2. In a spreadsheet or on paper, make a table: three yields across, three prices down, gross margin in each box.\n3. Circle the worst corner. Write one sentence on what you would do if the year came out there.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agbu301-7',
    title: 'The cash flow budget: money by season',
    minutes: 13,
    goals: [
      'Build a cash flow budget by season with opening and ending cash',
      'Find the low point and how much a farm must borrow to cover it',
      'Say why profit and cash are different things',
    ],
    steps: [
      {
        say: 'A farm can make a profit and still run out of money in July. That is not a riddle; it is timing. Today we build the tool that shows it coming.',
        board: {
          title: 'Lesson 7: Cash Flow',
          lines: [
            'Profit and cash are different',
            'Opening cash + receipts − payments = ending cash',
            'The low point sets the loan',
            'Timing moves the low point',
          ],
        },
      },
      { say: 'Profit is what the year earns overall. Cash is what is in the account on a date. Seed is paid in April, the corn in October. Months apart.' },
      { say: 'A cash flow budget lays out the year in periods, months or quarters. For each, you write what comes in, what goes out and what is left.' },
      {
        say: 'Here is one farm, by quarter. Copy it down. The rule is one line: opening plus receipts minus payments.',
        board: {
          title: 'A farm’s cash by quarter',
          lines: [
            'Q1: open 15,000 + in 4,000 − out 22,000 = −3,000',
            'Q2: −3,000 + 2,000 − 58,000 = −59,000',
            'Q3: −59,000 + 3,000 − 24,000 = −80,000',
            'Q4: −80,000 + 170,000 − 41,000 = 49,000',
            'Low point: −$80,000 at the end of Q3',
          ],
        },
      },
      { say: 'Write the plan before the year starts. Cash flow is a forecast. In July it is too late to find out you needed a loan in April.' },
      { say: 'A negative number means the account is that much short. Seed and labor are paid long before the harvest sale. Something must bridge the gap.' },
      { say: 'The usual bridge is an operating loan, paid off at harvest. Its size comes from the low point. How loans work is AGBU 303’s; here you size the need.' },
      {
        check: {
          ask: 'Which items belong in a cash flow budget but not in a profit calculation?',
          replies: [
            'Seed and fuel bought for the crop',
            'Loan principal payments, family living withdrawals and income tax paid',
            'Hired labor wages',
            'Feed for the herd',
          ],
          right: 1,
          why: 'Principal, family living and tax are real cash leaving the account, but they are not costs of producing. They must be in the cash plan, or the plan will miss the money that is gone.',
        },
      },
      {
        solve: {
          title: 'The low point',
          prompt: 'Using the table above, how much must the farm borrow at its low point to keep its account at zero?',
          answer: 80000,
          unit: 'dollars',
          hints: [
            'Look for the lowest ending cash in the four quarters.',
            'Q3 ends at −$80,000. That is the shortfall to bridge.',
          ],
          solution: 'The lowest ending cash is −$80,000 at the end of Q3. To hold the account at zero, the farm needs to borrow $80,000 by then, to be repaid from the Q4 sales.',
          after: 'In practice you add a cushion for a late sale or a repair. We will get to that in the loan lessons.',
        },
      },
      { say: 'Revise it as the year goes. Put actual numbers beside the plan each month. The gap between them is your early warning.' },
      {
        say: 'Make the plan month by month if you can. Quarters hide a bad month in the middle, and the bank pays no attention to averages.',
        board: {
          title: 'Keep the plan alive',
          lines: [
            'Write it before the year starts',
            'Month by month if you can, not by quarter',
            'Put actual beside plan every month',
            'The gap between them is your early warning',
          ],
        },
      },
      { say: 'Timing is a lever. If the harvest sale slips from December to January, the whole low point stretches. Come see it at the price board.' },
      {
        lab: {
          title: 'Sell now or store?',
          at: 1,
          intro: 'Come to the price board. The corn is in the bin, and the board shows two bids. Let’s see what each does to the cash flow.',
          steps: [
            {
              do: 'Read the board',
              see: 'Cash price at harvest, $4.20 a bushel. A bid for March delivery, $4.55. The farm has 20,000 bushels.',
            },
            {
              do: 'Add up the cost of waiting',
              see: 'Interest on $84,000 for five months at 8% is $2,800. Storage and shrink come to $1,200. The extra price is 35 cents × 20,000 = $7,000.',
            },
            {
              do: 'Find the net gain from waiting',
              ask: 'What is the net gain from holding the corn until March?',
              replies: ['$7,000', '$3,000', '$1,200'],
              right: 1,
              why: '$7,000 extra price, less $2,800 interest and $1,200 storage and shrink, leaves $3,000.',
            },
            {
              do: 'Check the cash flow',
              ask: 'What happens to ending cash in December if the corn is held?',
              replies: [
                'It is higher, since the price is higher',
                'It is $84,000 lower, since the grain is still in the bin',
                'Nothing changes',
              ],
              right: 1,
              why: 'The grain is worth money, but it is not cash until it is sold. December’s ending cash drops by the $84,000 and the loan stays open longer.',
            },
          ],
          record: 'In your own words: why can holding grain be a good price decision and a bad cash decision?',
          after: 'Pricing and cash are two questions. A good manager answers both before deciding.',
        },
      },
      {
        say: 'Here is the layout to copy for your own. Months or quarters across the top, receipts and payments in groups down the side.',
        board: {
          title: 'A cash flow sheet',
          lines: [
            'Receipts: crops, livestock, other income',
            'Payments: seed, feed, fuel, labor, rent, repairs',
            'Debt: interest and principal',
            'Family living and taxes',
            'Ending cash = opening + receipts − payments',
          ],
        },
      },
      {
        solve: {
          title: 'Another farm, your turn',
          prompt: 'Opening cash $10,000. Q1: receipts 6,000, payments 31,000. Q2: receipts 0, payments 45,000. Q3: receipts 4,000, payments 20,000. Q4: receipts 120,000, payments 33,000. What is the ending cash at the end of Q4?',
          answer: 11000,
          unit: 'dollars',
          hints: [
            'Carry the ending cash from each quarter into the next.',
            'Q1 −15,000; Q2 −60,000; Q3 −76,000. Then Q4: +120,000 − 33,000.',
          ],
          solution: 'Q1: 10,000 + 6,000 − 31,000 = −15,000. Q2: −15,000 − 45,000 = −60,000. Q3: −60,000 + 4,000 − 20,000 = −76,000. Q4: −76,000 + 120,000 − 33,000 = 11,000.',
          after: 'Cash positive at year end, but a low point of −$76,000 on the way. The loan covers the gap.',
        },
      },
      {
        check: {
          ask: 'A farm buys a $120,000 combine in October and shows a profit for the year. Its December cash is low. Why?',
          replies: [
            'It lost money on the crop',
            'The purchase took cash at once, but only a slice shows as cost against profit',
            'The bank made a mistake',
            'Cash and profit are always the same',
          ],
          right: 1,
          why: 'A big purchase hits cash today. Only a yearly slice of it, depreciation, counts against profit. A profitable farm can be short of cash after a purchase.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, why can a farm make a profit and still need an operating loan?',
          look: ['timing', 'cash', 'harvest', 'expenses'],
          model: 'Most costs are paid in spring and summer, but most income arrives at harvest. The account runs short in between even if the year ends well. A cash flow budget shows how short, and how long, so the farm can arrange the loan.',
        },
      },
      { say: 'Next time we turn to the books themselves, and how to catch the mistakes that creep into farm records.' },
    ],
    recap: [
      'A cash flow budget lays out opening cash plus receipts minus payments, period by period, to show the ending cash.',
      'The lowest ending cash sets the borrowing need. Principal, family living and tax belong in cash flow but not in profit.',
      'Timing matters: holding grain, buying equipment or a late sale all move cash. Profit and cash are different questions.',
    ],
    words: [
      { term: 'cash flow budget', means: 'a plan of money in and money out, period by period, with the cash left at each end' },
      { term: 'ending cash', means: 'opening cash plus receipts minus payments for a period' },
      { term: 'low point', means: 'the lowest ending cash of the year; it sets how much must be borrowed' },
      { term: 'operating loan', means: 'a short loan or credit line to pay the year’s costs, repaid from sales' },
      { term: 'depreciation', means: 'the yearly slice of an asset’s cost that counts against profit' },
    ],
    homework: {
      deed: 'Make a 12-month cash flow for your own money or a model farm',
      how: '1. In a spreadsheet or on paper, list twelve months across.\n2. For yourself or a model farm, fill in what comes in and what goes out each month, using real or sensible numbers.\n3. Compute opening, receipts, payments and ending cash for each month. Mark the lowest month and write one sentence on how you would cover it.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agbu301-8',
    title: 'Checking the books: catching the usual errors',
    minutes: 12,
    goals: [
      'Run three quick checks on farm records before trusting them',
      'Remove costs that do not belong in a cost-of-production figure',
      'Adjust cash income for a change in inventory',
    ],
    steps: [
      {
        say: 'Good records can still be wrong. Farm books go wrong in the same few ways. Learn the checks, and you catch most of the errors.',
        board: {
          title: 'Lesson 8: Checking the Books',
          lines: [
            'Reconcile the account to the bank',
            'Reasonableness: does the number make sense?',
            'Principal is not an expense',
            'Adjust income for inventory change',
          ],
        },
      },
      { say: 'Check one: match the books to the bank. Every month, the checkbook and the statement should agree after you account for what has not cleared yet.' },
      {
        say: 'Here is the pattern. A statement says one thing, the register another, and the gap has reasons.',
        board: {
          title: 'Reconcile the account',
          lines: [
            'Bank statement balance: $14,600',
            'Minus checks not yet cashed: −$2,300',
            'Plus deposit not yet credited: +$1,000',
            'Real balance: $13,300; it should match the register',
          ],
        },
      },
      {
        check: {
          ask: 'A statement shows $9,000. A $1,200 check has not cleared and a $500 deposit is in transit. What is the true balance?',
          replies: ['$8,300', '$9,700', '$10,700', '$7,300'],
          right: 0,
          why: 'Take off the check that has not cleared and add the deposit: 9,000 − 1,200 + 500 = $8,300. Adding the check instead of taking it off gives $10,700.',
        },
      },
      { say: 'Do it monthly, not yearly. A mistake found in the month it was made takes five minutes. Found in December, it takes an afternoon.' },
      { say: 'Check two is the reasonableness test. Before you trust a number, ask if it could be true. Compare it to something you can verify another way.' },
      {
        say: 'Three easy comparisons catch many errors.',
        board: {
          title: 'Does it make sense?',
          lines: [
            'Bushels hauled ÷ acres planted = yield. Is it near normal?',
            'Cost per acre vs. the extension budget. Far off? Why?',
            'Feed bought ÷ animals ÷ days. Is it near what they eat?',
            'A big gap means an error or a story. Find which.',
          ],
        },
      },
      { say: 'Say scale tickets add up to 21,600 bushels from 120 acres. That is 180 an acre. The books say 24,000. One is wrong, and it is worth finding which.' },
      {
        check: {
          ask: 'The books claim 24,000 bushels from 120 acres, but scale tickets total 21,600. What is the best first step?',
          replies: [
            'Use 24,000, since it is bigger',
            'Check the acres, the tickets and the bin before using either number',
            'Average the two',
            'Delete the scale tickets',
          ],
          right: 1,
          why: 'The gap is 2,400 bushels. It could be missing tickets, wrong acres, bin grain or shrink. Find the cause. Averaging two numbers where one is wrong makes a third wrong number.',
        },
      },
      { say: 'Check three: know what does not belong. The most common error in a cost figure is counting loan principal as an expense.' },
      {
        say: 'Interest is an expense. Principal is not. Paying principal moves money to the lender and reduces a debt. It does not cost you anything.',
        board: {
          title: 'Expense or not?',
          lines: [
            'Seed, fertilizer, fuel, labor, rent: expenses',
            'Interest on a loan: an expense',
            'Principal on a loan: NOT an expense (it repays debt)',
            'Family living: NOT a business expense',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per bushel, cleaned',
          prompt: 'The ledger’s corn expenses total $91,200, including a $12,000 loan principal payment. The crop was 24,000 bushels. What is the cost per bushel after you remove the principal?',
          answer: 3.3,
          unit: 'dollars a bushel',
          hints: [
            'First take the principal out of the expenses.',
            '$91,200 − $12,000 = $79,200. Divide by 24,000 bushels.',
          ],
          solution: '$91,200 − $12,000 = $79,200 of real expenses. $79,200 ÷ 24,000 bushels = $3.30 a bushel.',
          after: 'With the principal left in, it looked like $3.80. Half a dollar a bushel is the difference between a bad year and a fair one.',
        },
      },
      { say: 'Last check: inventory. Cash income counts only what was sold. Hold more grain at year end than at the start, and you earned more than you sold.' },
      {
        say: 'Add the change in inventory to cash income. If grain went up, it adds. If it went down, it subtracts.',
        board: {
          title: 'Net income adjusted for inventory',
          lines: [
            'Cash receipts − cash expenses',
            '+ (ending inventory − beginning inventory)',
            '= net income adjusted for inventory',
            'Example: 410,000 − 330,000 + (95,000 − 40,000) = 135,000',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust for inventory',
          prompt: 'Cash receipts $300,000. Cash expenses $250,000. Grain on hand was $20,000 at the start of the year and $50,000 at the end. What is net income adjusted for inventory?',
          answer: 80000,
          unit: 'dollars',
          hints: [
            'Cash income is receipts minus expenses. Then add the change in grain.',
            '$50,000 of cash income, plus ($50,000 − $20,000).',
          ],
          solution: 'Cash income = $300,000 − $250,000 = $50,000. Inventory rose by $50,000 − $20,000 = $30,000. Adjusted income = $50,000 + $30,000 = $80,000.',
          after: 'Without the adjustment this year looks $30,000 worse than it was. Holding grain is not losing money.',
        },
      },
      { say: 'When you find an error, fix it in the books, and write down what caused it. The same mistake tends to come back next month.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'List the three checks from today in your own words, and name one record of yours, or a farm’s, you would check first.',
          example: 'Reconcile to bank; reasonableness (yield per acre); leave out principal and adjust for inventory. I would check my fuel costs per acre first.',
        },
      },
      { say: 'Unit 3 is next. You will see how people paid to run farms do all this with real forms, real people and real deadlines.' },
    ],
    recap: [
      'Reconcile the books to the bank each month: statement, less uncashed checks, plus deposits in transit, equals the true balance.',
      'Test reasonableness: compare yields, costs per acre and feed use to something you can check. A big gap means an error or a story.',
      'Loan principal and family living are not business expenses. Adjust cash income for the change in inventory.',
    ],
    words: [
      { term: 'reconcile', means: 'match your records to the bank’s and explain every difference' },
      { term: 'reasonableness check', means: 'asking whether a number could be true by comparing it to something known' },
      { term: 'principal', means: 'the part of a loan payment that repays the amount borrowed' },
      { term: 'inventory', means: 'what the farm has on hand at a date: grain, animals, supplies' },
      { term: 'cost of production', means: 'the real cost to grow a unit, such as a bushel, with the right costs counted' },
    ],
    homework: {
      deed: 'Reconcile one month of your own bank account',
      how: '1. Download or collect last month’s bank statement for your own account.\n2. List every item in your own record (a register, an app or a notebook). Match each one to the statement.\n3. Write the statement balance, subtract uncleared checks, add deposits in transit, and compare to your own balance. Note any item you could not match.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agbu301-9',
    title: 'The loan request: a package a lender can say yes to',
    minutes: 13,
    goals: [
      'List the documents a lender expects with an operating loan request',
      'Size a credit line from a cash flow low point',
      'Write a short, honest cover email for a loan request',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. From here the cases are real work. Today: Dana, a young farmer, needs an operating loan, and she is meeting Nell, our loan officer.',
        board: {
          title: 'Lesson 9: The Loan Request',
          lines: [
            'What a lender wants to see, and why',
            'The package: what goes in the folder',
            'Sizing the request from the cash flow',
            'The cover email, and telling the truth',
          ],
        },
      },
      { say: 'A lender is not guessing about you. Nell is asked one question: will this be paid back? Everything in the folder answers that.' },
      {
        say: 'Lenders use five Cs to think about it. You will hear them at any bank, credit union or farm credit office.',
        board: {
          title: 'The five Cs of credit',
          lines: [
            'Character: do you pay what you owe, and tell the truth?',
            'Capacity: does the cash flow cover the payments?',
            'Capital: what do you own, and have you put in?',
            'Collateral: what backs the loan if things go wrong?',
            'Conditions: markets, weather, the loan’s purpose',
          ],
        },
      },
      { say: 'Capacity is the heart of it. That is why Lesson 7’s cash flow budget matters so much. It shows the lender you know when the money comes and goes.' },
      {
        say: 'Here is what Dana puts in the folder. Copy the list. You will use it all your working life.',
        board: {
          title: 'The loan package',
          lines: [
            'A one-page request: amount, purpose, repayment plan',
            'Cash flow budget for the year, with the low point',
            'Balance sheet (AGBU 303 builds one)',
            'Last three years of tax returns, farm schedules included',
            'Production history, insurance, list of what backs the loan',
          ],
        },
      },
      { say: 'Dana also brings her production history: yields by field for several years. It tells Nell how reliable her budget’s yields are.' },
      { say: 'Why three years of tax returns? One year is luck, good or bad. Three years show a pattern. Lenders do not like surprises, so do not hide one.' },
      {
        check: {
          ask: 'Dana’s request says only “I need money for the farm.” Which part of the package is missing most?',
          replies: [
            'A nicer folder',
            'The amount, the purpose and how she will repay it',
            'Her favorite crops',
            'A photo of her tractor',
          ],
          right: 1,
          why: 'A request has to say how much, for what, and how it comes back. Without those the lender has nothing to approve or refuse.',
        },
      },
      { say: 'Now the size. Dana’s cash flow low point, from Lesson 7’s method, is a shortfall of $76,000 in late summer. That is the least she needs.' },
      { say: 'Add a cushion. Prices slip, a repair comes up, a sale arrives late. Many borrowers ask for 10% above the low point. Ask what your lender expects.' },
      {
        solve: {
          title: 'Size Dana’s line',
          prompt: 'Dana’s cash flow shows a low point of −$76,000. She asks for a credit line with a 10% cushion above that. How large a line does she request?',
          answer: 83600,
          unit: 'dollars',
          hints: [
            'The cushion is 10% of $76,000.',
            '$76,000 × 0.10 = $7,600. Add it on.',
          ],
          solution: '10% of $76,000 is $7,600. The line is $76,000 + $7,600 = $83,600.',
          after: 'Asking for a number you can explain beats asking for a round one. Nell will ask why, and Dana now knows.',
        },
      },
      {
        lab: {
          title: 'Nell reads Dana’s folder',
          at: 0,
          intro: 'Come to the demonstration table. Dana’s folder is open. Nell reads it in a certain order, and you will do it with her.',
          steps: [
            {
              do: 'Read the request page',
              see: 'It asks for $83,600 as an operating line for seed, fertilizer, fuel and labor on 400 acres, to be repaid from the fall sale of the crop.',
            },
            {
              do: 'Open the cash flow',
              ask: 'What does Nell check first in the cash flow?',
              replies: [
                'Whether the fall receipts cover the line and the other payments',
                'The font',
                'The page count',
              ],
              right: 0,
              why: 'Repayment is the question. The sales at harvest have to be enough to clear the line and still cover the year’s other bills and family living.',
            },
            {
              do: 'Open the tax returns',
              see: 'Three years, each with a farm schedule. The second year shows a loss. A note from Dana explains a hail storm and the insurance payment that followed.',
            },
            {
              do: 'Judge the note',
              ask: 'Why does Nell trust the note?',
              replies: [
                'It hides the bad year',
                'It names the bad year, gives the cause and the proof',
                'It is very long',
              ],
              right: 1,
              why: 'Facing a bad year openly, with proof, shows character. A lender finds the bad year anyway. Being honest about it first is what earns trust.',
            },
          ],
          record: 'In your own words: what makes a lender trust a borrower’s folder?',
          after: 'Plain, complete and honest. That folder is what “bankable” means.',
        },
      },
      {
        say: 'One thing no one skips: the numbers you give a lender must be true. Made-up numbers can be fraud, and can end a farm’s credit for years.',
        board: {
          title: 'Honest numbers',
          lines: [
            'Use real figures from your own records',
            'Say what is an estimate, and how you made it',
            'Show the bad year, with the reason',
            'Never change a number to get a yes',
          ],
        },
      },
      { say: 'Now the cover email. It goes on top, in a few short paragraphs. The lender reads it first, and decides how she feels about everything underneath.' },
      {
        code: {
          title: 'Write Dana’s cover email',
          kind: 'write',
          prompt: 'Write a short email from Dana to her loan officer. Request an operating line of $83,600 for the crop year on 400 acres. Say what it pays for, how it will be repaid, and list what is attached.',
          starter: 'Hi, I need money for the farm. Can you give me a loan? Thanks.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Names the amount, $83,600', uses: '83,600' },
            { name: 'Says it is an operating line or loan', uses: 'operating' },
            { name: 'Says how it will be repaid', uses: 'repay|repaid|paid back|pay it back' },
            { name: 'Mentions the attached documents', uses: 'attach' },
            { name: 'No exclamation marks', lacks: '!' },
          ],
          hints: [
            'Open with the ask: the amount and that it is an operating line for this crop year.',
            'Then the purpose (seed, fertilizer, fuel, labor), the repayment plan (the fall sale), and what is attached.',
          ],
          solution: 'Hi Nell,\n\nI would like to request an operating line of $83,600 for this crop year on my 400 acres. It will pay for seed, fertilizer, fuel and labor.\n\nI plan to repay it from the fall sale of the crop. My cash flow budget shows the low point in late summer, and the request is that low point plus a 10% cushion.\n\nI have attached the cash flow budget, my last three years of tax returns, my balance sheet and my insurance summary. I would be glad to meet and go through any of it.\n\nThank you,\nDana',
          review: 'The email should state the amount, purpose and repayment source in the first lines, be polite and plain, and list the attachments without spin.',
          after: 'Short, clear and complete. A lender can say yes to that email, or ask a precise question.',
        },
      },
      {
        check: {
          ask: 'A farmer is turned down for an operating loan. Which is the best response?',
          replies: [
            'Apply to the same lender again tomorrow with the same folder',
            'Ask what was missing, fix the weak part, and apply again or elsewhere',
            'Raise the numbers in the budget',
            'Stop keeping records',
          ],
          right: 1,
          why: 'A “no” usually points to one of the five Cs. Ask which, fix it with real changes, and apply again. Changing numbers that are true would be a worse problem.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Which of the five Cs is the hardest for a new farmer to show? Say why, and what could help.',
          example: 'Capital, since a new farmer owns little. Showing savings, equipment owned and a steady record on a smaller loan could help.',
        },
      },
      { say: 'Next time the money turns into people: hiring a farm hand, with the forms and the safety that come with it.' },
    ],
    recap: [
      'A lender asks one thing: will it be paid back? The five Cs are character, capacity, capital, collateral and conditions.',
      'A loan package holds a request, a cash flow, a balance sheet, three years of tax returns and production, insurance and collateral.',
      'Size the request from the cash flow low point plus a cushion, write it up plainly, and give only true numbers.',
    ],
    words: [
      { term: 'five Cs of credit', means: 'character, capacity, capital, collateral and conditions: how a lender judges a borrower' },
      { term: 'capacity', means: 'the ability of the farm’s cash flow to cover the loan payments' },
      { term: 'collateral', means: 'property pledged to back a loan' },
      { term: 'credit line', means: 'a loan limit a farm can draw on and repay as needed' },
      { term: 'loan package', means: 'the set of documents sent with a loan request' },
    ],
    homework: {
      deed: 'Write a loan request email and a one-page package list',
      how: '1. Pick a real or model farm and an amount it might borrow, using a cash flow you built.\n2. Write a cover email: amount, purpose, how it will be repaid, what is attached.\n3. Make a one-page list of every document the package would hold, and mark which ones you already have. Save it.',
      link: 'https://www.fsa.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agbu301-10',
    title: 'Hiring help: forms, pay and safety',
    minutes: 13,
    goals: [
      'Name the paperwork a farm completes when it hires a worker',
      'Work out the real hourly cost of a hired hand',
      'Set up safety training and clear instructions for a new worker',
    ],
    steps: [
      {
        say: 'Today’s case: Eli farms 400 acres and is 220 hours short in May. We found that gap in Unit 1. Now he hires a part-time hand, and the paperwork starts.',
        board: {
          title: 'Lesson 10: Hiring Help',
          lines: [
            'A clear job and a fair pay',
            'The forms: I-9 and W-4',
            'The real cost of an hour',
            'Safety before the first day',
          ],
        },
      },
      { say: 'Start with the job on paper. Which tasks, which months, how many hours, who the worker answers to. A clear job saves arguments later.' },
      { say: 'Set the pay before you ask anyone to work. See what nearby farms pay, and check federal and state wage rules. They vary by state and farm size.' },
      {
        say: 'Two forms every employer in the U.S. knows. Learn both names now.',
        board: {
          title: 'The new-hire forms',
          lines: [
            'Form I-9: proves the worker may work in the U.S.',
            'Worker fills in Section 1 by the first day',
            'Employer checks documents, finishes it in 3 business days',
            'Form W-4: tells the employer how much tax to withhold',
            'Keep both on file; never skip them for a short job',
          ],
        },
      },
      { say: 'Farm payroll has its own rules. Whether a farm owes Social Security and Medicare tax depends on pay. The IRS farm employer guide is Publication 51.' },
      {
        check: {
          ask: 'Eli’s new hand starts Monday. By when must Eli complete his part of the I-9?',
          replies: [
            'Before the worker applies',
            'Within three business days of the first day of work',
            'At the end of the season',
            'Only if the worker asks',
          ],
          right: 1,
          why: 'The worker completes Section 1 by the first day. The employer reviews the documents and completes Section 2 within three business days of the start.',
        },
      },
      { say: 'Now the real cost of an hour. The wage is not the whole bill. Add the employer’s tax share and insurance. Say Eli pays $15 an hour for 400 hours.' },
      {
        say: 'Here is the build-up. The percentages are examples; your farm’s are its own.',
        board: {
          title: 'The real cost of a hired hand',
          lines: [
            'Wages: $15 × 400 hours = $6,000',
            'Employer Social Security and Medicare: 7.65% = $459',
            'Workers’ compensation (say 3% of wages) = $180',
            'Total = $6,639',
            'Cost per hour worked: $6,639 ÷ 400 = about $16.60',
          ],
        },
      },
      {
        solve: {
          title: 'The true cost of a worker',
          prompt: 'A farm pays $15 an hour for 400 hours. Add employer payroll tax of 7.65% of wages and workers’ compensation of 3% of wages. What is the total cost of the worker?',
          answer: 6639,
          unit: 'dollars',
          hints: [
            'Wages are $15 × 400. Then find 7.65% and 3% of the wages.',
            '$6,000 + $459 + $180.',
          ],
          solution: 'Wages = $15 × 400 = $6,000. Payroll tax = 0.0765 × $6,000 = $459. Workers’ comp = 0.03 × $6,000 = $180. Total = $6,000 + $459 + $180 = $6,639.',
          after: 'The $15 wage costs the farm about $16.60 an hour. Budget for the larger number.',
        },
      },
      { say: 'Workers’ compensation covers a worker hurt on the job. Rules differ by state, and some farms are exempt. Ask your state or a farm insurance agent.' },
      {
        say: 'Safety is not an extra. Farms are among the most dangerous workplaces, and a new hand is the most at risk on the first week.',
        board: {
          title: 'Safety before the first day',
          lines: [
            'Tractor rollover: seat belt and roll bar, slow on slopes',
            'Power take-off (PTO): shields on, loose clothes off',
            'Grain bins: lock out augers, never go in alone',
            'Chemicals: read the label and safety data sheet',
            'Show it, watch it done, then let them do it alone',
          ],
        },
      },
      { say: 'Young hands have limits. Federal rules bar hired workers under 16 from many hazardous farm jobs. Check with the Labor Department before hiring a teen.' },
      {
        check: {
          ask: 'A new hand has never driven a tractor. Which is the best first-week plan?',
          replies: [
            'Hand over the keys and the biggest tractor',
            'Show the job, watch him do it, correct as needed, then let him work alone',
            'Let him learn by trial and error',
            'Tell him to read the manual at home',
          ],
          right: 1,
          why: 'People learn machinery by seeing it done, doing it with a watcher and then alone. Rollover and power take-off accidents happen to people left to figure it out.',
        },
      },
      {
        solve: {
          title: 'Cost per hour, all in',
          prompt: 'Using $6,639 as the total cost of a worker for 400 hours, what is the all-in cost per hour worked? Give dollars and cents.',
          answer: 16.6,
          tolerance: 0.05,
          unit: 'dollars an hour',
          hints: [
            'Divide the total cost by the hours.',
            '$6,639 ÷ 400 is just under 16.60.',
          ],
          solution: '$6,639 ÷ 400 hours = $16.60 an hour, to the nearest cent.',
          after: 'That is the number to put in a budget, not the $15 on the pay slip.',
        },
      },
      { say: 'Keep a record of hours and pay for every worker, paid by check or deposit, with a pay slip. Cash with no record causes trouble for both of you.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the first three instructions you would give a new hand on his first morning, including one safety rule.',
          example: '1. Your job today is to help bale hay on the south field. 2. You ride with me until I say you can run the rake alone. 3. Seat belt on, and stay clear of the PTO.',
        },
      },
      { say: 'Next time we handle the year’s end: taxes and the handoff to a tax preparer. Keep the receipts you gathered in Unit 2.' },
    ],
    recap: [
      'Write the job down and set pay before you hire. Every U.S. employee needs an I-9 and a W-4 on file.',
      'The real cost of an hour is wages plus employer taxes and insurance. Budget the all-in figure, not the wage.',
      'Train for safety before the first day: show it, watch it, then let the worker do it alone. Keep a record of hours and pay.',
    ],
    words: [
      { term: 'Form I-9', means: 'the form that checks a new worker may legally work in the United States' },
      { term: 'Form W-4', means: 'the form a worker fills in to say how much tax to withhold' },
      { term: 'payroll tax', means: 'Social Security and Medicare tax, paid partly by the employer' },
      { term: 'workers’ compensation', means: 'insurance that pays for a worker’s injury on the job' },
      { term: 'PTO', means: 'power take-off: the spinning shaft that drives farm machinery' },
      { term: 'safety data sheet', means: 'a document that tells how to handle and treat exposure to a chemical' },
    ],
    homework: {
      deed: 'Write a one-page job description and safety plan for a farm hand',
      how: '1. Imagine hiring help for one season on a farm you know or a model farm.\n2. Write the job: tasks, months, hours a week, pay, and who the worker reports to.\n3. Look up the all-in cost of an hour and write it down.\n4. List five safety rules for the job, and the training you would give on day one. Keep the page.',
      link: 'https://www.irs.gov/publications/p51',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agbu301-11',
    title: 'The farm’s tax year and the handoff',
    minutes: 13,
    goals: [
      'Sort a pile of receipts into the farm’s tax categories',
      'Work out net farm profit and the self-employment tax on it',
      'Hand a complete set of records to a tax preparer',
    ],
    steps: [
      {
        say: 'Today’s case: Marta is gathering a year of records for her tax preparer. Taxes are not the goal of farming. But bad records make them costly.',
        board: {
          title: 'Lesson 11: The Tax Year',
          lines: [
            'Schedule F: the farm’s tax page',
            'Sorting receipts into categories',
            'Net profit and self-employment tax',
            'What to hand the preparer',
          ],
        },
      },
      { say: 'A farm run as a sole proprietorship reports on Schedule F, attached to the owner’s own tax return. Its name is Profit or Loss From Farming.' },
      { say: 'Most small farms use the cash method. Income counts when the money is received, and expenses when they are paid. So the dates in your records matter.' },
      {
        say: 'Here is the shape of the form, in plain words.',
        board: {
          title: 'Schedule F in plain words',
          lines: [
            'Income: sales of crops, livestock, products, programs',
            'Expenses: feed, seed, fuel, labor, rent, repairs, interest...',
            'Depreciation on machinery and buildings',
            'Gross income − expenses − depreciation = net farm profit',
            'The profit is taxed; a loss may reduce other income',
          ],
        },
      },
      { say: 'Depreciation spreads the cost of a long-lived asset, like a tractor, over its years of use. A preparer handles the rules. You keep the records.' },
      {
        check: {
          ask: 'Under the cash method, when is grain sold in December and paid for in January counted as income?',
          replies: [
            'In December, when it was sold',
            'In January, when the money was received',
            'Never',
            'When the preparer decides',
          ],
          right: 1,
          why: 'The cash method counts income when you receive it. That is why the date of every payment matters, and why unsold or unpaid grain does not count yet.',
        },
      },
      {
        lab: {
          title: 'Sort the shoebox',
          at: 0,
          intro: 'Come to the demonstration table. Marta’s pile of receipts is here. Sort each into a category, like a preparer would.',
          steps: [
            {
              do: 'Pick up a seed receipt',
              ask: 'Where does the receipt for seed corn go?',
              replies: ['Seeds and plants', 'Personal', 'Not deductible'],
              right: 0,
              why: 'Seed is a direct cost of producing the crop, and has its own line on the farm’s tax form.',
            },
            {
              do: 'Pick up the bank letter',
              ask: 'It shows a $12,000 payment: $9,000 principal and $3,000 interest. What is the $3,000?',
              replies: ['A farm expense: interest', 'Not counted', 'Family living'],
              right: 0,
              why: 'Interest on a farm loan is an expense. The $9,000 principal is not; it repays the debt. This matches Lesson 8.',
            },
            {
              do: 'Pick up a grocery receipt',
              ask: 'Where does the family’s grocery bill go?',
              replies: ['Supplies', 'Not a farm expense', 'Fuel'],
              right: 1,
              why: 'Family food is personal, and does not belong in the farm’s books. A receipt for something used by both needs the farm share worked out.',
            },
            {
              do: 'Pick up a check stub',
              see: 'It is a payment of $3,200 to a neighbor for custom baling. Marta writes “custom hire” on it and puts it with the expenses.',
            },
          ],
          record: 'In your own words: why is it worth sorting receipts as you go, not in March?',
          after: 'Sorted records took Marta an hour. The pile took her preparer a day, and a day costs money.',
        },
      },
      { say: 'Keep the sorting going all year. A receipt put in the right pile on the day costs ten seconds. In March it costs hours.' },
      { say: 'Now net profit. Gross income, less expenses, less depreciation. Marta’s year, in round numbers, is on the board.' },
      {
        say: 'Farm profit is also subject to self-employment tax, the farmer’s own Social Security and Medicare. It applies on top of income tax.',
        board: {
          title: 'Marta’s year (round numbers)',
          lines: [
            'Cash sales $380,000',
            'Cash expenses $295,000',
            'Depreciation $22,000',
            'Net farm profit = $380,000 − $295,000 − $22,000 = $63,000',
            'SE tax ≈ 15.3% of 92.35% of net profit',
          ],
        },
      },
      {
        solve: {
          title: 'Net farm profit',
          prompt: 'A farm had $410,000 of cash sales, $318,000 of cash expenses and $24,000 of depreciation. What is its net farm profit for tax?',
          answer: 68000,
          unit: 'dollars',
          hints: [
            'Subtract both expenses and depreciation from the sales.',
            '$410,000 − $318,000 = $92,000. Then take off $24,000.',
          ],
          solution: '$410,000 − $318,000 − $24,000 = $68,000 of net farm profit.',
          after: 'Marta’s own number was $63,000. Both are what the preparer starts with.',
        },
      },
      {
        solve: {
          title: 'Estimate the SE tax',
          prompt: 'Marta’s net farm profit is $63,000. Estimate her self-employment tax: 15.3% of 92.35% of the profit. Round to the nearest hundred dollars.',
          answer: 8900,
          tolerance: 50,
          unit: 'dollars',
          hints: [
            'First find 92.35% of $63,000.',
            '$63,000 × 0.9235 = $58,180. Now take 15.3% of that.',
          ],
          solution: '$63,000 × 0.9235 = $58,180.50. × 0.153 = about $8,900. The Social Security part stops at a yearly income ceiling, which this profit is well under. A preparer will figure the exact amount, but you should know to expect it.',
          after: 'Many farmers forget it, and it surprises them in April. Plan for it in the cash flow.',
        },
      },
      { say: 'Farmers with at least two-thirds of income from farming can skip quarterly estimates by filing and paying by March 1. Ask a preparer.' },
      {
        say: 'The handoff. A preparer’s time is bought by the hour. A clean folder is the cheapest way to cut the bill.',
        board: {
          title: 'The handoff folder',
          lines: [
            'Income: sales records, scale tickets, program payments',
            'Expenses sorted by category, with receipts',
            'Loan statements: interest and principal split',
            'Asset purchases and sales, with dates and prices',
            'Last year’s return, and a short note on changes',
          ],
        },
      },
      { say: 'One rule, always: keep one set of honest books. Hiding income or inventing costs is tax fraud, and lenders and tax offices compare your numbers.' },
      {
        check: {
          ask: 'Late in December a farmer is tempted to put personal truck repairs into the farm’s expenses to cut the profit. What is the right call?',
          replies: [
            'Do it; everyone does',
            'Leave out the personal part and book only the farm share',
            'Hide the receipt',
            'Wait until after the new year to decide',
          ],
          right: 1,
          why: 'Only costs of the business belong in the farm’s books. A truck used both ways gets its farm share and no more. Putting personal costs in is a false return.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write a short note to a tax preparer listing the five things in your folder and one change from last year.',
          example: 'Enclosed: sales, expenses by category, loan statements, asset purchases and last year’s return. Change: I bought a used planter in May for $18,000.',
        },
      },
      { say: 'Last in this unit: the annual review, where the year’s numbers are told to the people who depend on them.' },
    ],
    recap: [
      'Most small farms file Schedule F and use the cash method: income counts when received and expenses when paid, so dates matter.',
      'Net farm profit is gross income less expenses and depreciation. It is also taxed for self-employment, about 15.3% of 92.35% of the profit.',
      'Sort receipts as you go, keep personal and farm apart, and hand the preparer a complete folder. Keep one honest set of books.',
    ],
    words: [
      { term: 'Schedule F', means: 'the tax form that reports a sole proprietor’s farm income and expenses' },
      { term: 'cash method', means: 'counting income when received and expenses when paid' },
      { term: 'net farm profit', means: 'gross income minus expenses and depreciation' },
      { term: 'self-employment tax', means: 'the Social Security and Medicare tax paid by a self-employed person' },
      { term: 'tax preparer', means: 'a professional who prepares tax returns, often a CPA or enrolled agent' },
    ],
    homework: {
      deed: 'Sort one month of real receipts and write a preparer’s handoff list',
      how: '1. Gather a month of your own receipts and statements, or a farm’s with permission.\n2. Sort each into a category: income, farm expense by type, personal, or loan principal.\n3. Add up each category in a sheet.\n4. Write a one-page handoff note listing what you would give a preparer and what is still missing.',
      link: 'https://www.irs.gov/publications/p225',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agbu301-12',
    title: 'The annual review: telling the year’s story',
    minutes: 13,
    goals: [
      'Compare this year’s farm numbers with last year’s and with peers',
      'Pick the one or two changes the numbers point to',
      'Write a short, honest summary of the year for a family or lender',
    ],
    steps: [
      {
        say: 'Last case of the unit. The year is over, the books are sorted and the taxes are handed off. Now the farm asks: how did we do, and what do we change?',
        board: {
          title: 'Lesson 12: The Annual Review',
          lines: [
            'Compare to last year, and to others',
            'Find what moved, and why',
            'Choose one or two changes',
            'Tell it plainly to the people who rely on you',
          ],
        },
      },
      { say: 'A review is a meeting, once a year, with the people who share the farm’s risk. That may be a spouse, a parent, a partner, a lender or an advisor.' },
      { say: 'Without a review, a farm repeats its year over again, and wonders why it did not change. With one, one choice a year adds up fast.' },
      {
        say: 'Bring a few numbers, the same ones every year. Unit 1 gave you the main ones.',
        board: {
          title: 'The numbers to bring',
          lines: [
            'Gross margin by enterprise, per acre or head',
            'Operating expense ratio',
            'Return on assets',
            'Cost of production per unit (a bushel, a hundredweight)',
            'Ending cash and the loan balance',
          ],
        },
      },
      { say: 'A number alone says little. Put it beside last year’s, and beside peers’. Many state farm management programs publish averages for farms like yours.' },
      {
        check: {
          ask: 'A farm’s cost per bushel of corn is $3.60. What makes that number useful in a review?',
          replies: [
            'It stands alone as good or bad',
            'Comparing it to last year, to the expected price and to peers’ costs',
            'The bigger the number the better',
            'It has no use',
          ],
          right: 1,
          why: 'A cost means something against another figure: last year, the price, or the neighbors. The comparison shows whether the farm is slipping, even when the year ends in the black.',
        },
      },
      {
        solve: {
          title: 'Operating expense ratio',
          prompt: 'This year the farm took in $800,000 and had operating expenses of $616,000. What is the operating expense ratio, as a percent?',
          answer: 77,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Divide operating expenses by income.',
            '616,000 ÷ 800,000.',
          ],
          solution: '616,000 ÷ 800,000 = 0.77, so 77%.',
          after: 'Is 77% good or bad? Only the comparison tells you.',
        },
      },
      { say: 'Do not hide the weak numbers. A review that only lists wins is a pep talk. The weak numbers are where the money is.' },
      { say: 'Say last year it was 70%. Income rose and costs rose faster. Now the question is which costs rose, and whether you chose it.' },
      {
        solve: {
          title: 'What moved the ratio',
          prompt: 'Last year: income $700,000, operating expenses $490,000. This year income rose 3% and expenses rose 8%. What is this year’s operating expense ratio, as a percent, to one decimal?',
          answer: 73.4,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'New income = 700,000 × 1.03. New expenses = 490,000 × 1.08.',
            'Income 721,000 and expenses 529,200. Divide.',
          ],
          solution: 'Income: $700,000 × 1.03 = $721,000. Expenses: $490,000 × 1.08 = $529,200. Ratio = 529,200 ÷ 721,000 = 0.734, or 73.4%, up from 70%.',
          after: 'A little over three points worse, from costs growing faster than income. Time to ask which cost line grew.',
        },
      },
      {
        say: 'Find the cause. Look down the expense lines and see which grew most. Then ask three questions about it.',
        board: {
          title: 'Three questions about a change',
          lines: [
            'Did the price of the input rise, or did we use more?',
            'Did it bring more yield or income?',
            'Was it a choice, or did it just happen?',
          ],
        },
      },
      {
        say: 'Here is the order the meeting follows. It fits on one page, and it works for a family of two or a bank board of ten.',
        board: {
          title: 'How the review runs',
          lines: [
            '1. The numbers, this year beside last year',
            '2. What went well; what did not',
            '3. Why: find the cause of the biggest change',
            '4. One or two changes, with a date and an owner',
            '5. Set the date of next year’s review',
          ],
        },
      },
      { say: 'Then choose, not everything, but one or two things. A farm that tries to fix ten things fixes none. Write the changes down with a date and an owner.' },
      { say: 'Also look at what went well. A farm that never stops to say “this worked” will drop good habits along with the weak ones.' },
      {
        check: {
          ask: 'The review shows fertilizer cost per acre up 20% with no gain in yield. What is the best next step?',
          replies: [
            'Buy more fertilizer next year',
            'Investigate: soil tests, rates, prices and what the yield data show',
            'Fire the agronomist',
            'Ignore it; one year is nothing',
          ],
          right: 1,
          why: 'A cost that rose with no gain is the question to chase. Soil tests and rate checks show whether it is waste. One year is a signal, not proof, but it is worth a look.',
        },
      },
      { say: 'Last, tell it. Your family and lender do not need every number. They need the story: what happened, why, and what you will do.' },
      {
        code: {
          title: 'Write the year’s summary',
          kind: 'write',
          prompt: 'Write one short paragraph for a lender and family on a farm’s year: the operating expense ratio rose from 70% to 73%, cause was fertilizer costs up 20% with yield flat. Say the one change planned.',
          starter: 'The year was okay. Some things went up. We will try to do better.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Gives the numbers, 70% and 73%', uses: '70%[\\s\\S]*73%|73%[\\s\\S]*70%' },
            { name: 'Names the cause: fertilizer', uses: 'fertilizer' },
            { name: 'Says what will change', uses: 'will|plan|next year' },
            { name: 'No vague “do better” wording', lacks: 'do better|try harder' },
          ],
          hints: [
            'Start with what happened in numbers: from 70% to 73%.',
            'Then why (fertilizer up 20%, yield flat) and one specific change for next year, such as soil tests before buying.',
          ],
          solution: 'This year our operating expense ratio rose from 70% to 73%. Income grew a little, but costs grew faster. The main cause was fertilizer, which cost 20% more per acre while yields stayed flat. Next year we will take soil tests on every field before buying and apply only what the tests call for. We will compare fertilizer cost per acre again at midyear so we can catch a problem in time. Cash flow is still positive, and we expect to pay the operating line in full.',
          review: 'Look for the numbers, the cause, one specific change, and plain honest wording that a lender could trust.',
          after: 'Short, specific and honest. That paragraph builds trust that a long report can’t.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, why should a farm review its year the same way every year, with the same numbers?',
          look: ['compare', 'trend', 'same', 'change'],
          model: 'Using the same numbers each year lets you compare, so you can see a trend instead of a single result. A change in a ratio points to a cause, and the review turns it into one or two actions. Without a regular review, problems grow quietly.',
        },
      },
      { say: 'Unit 4 is yours. You will carry a real project from plan to finish, and the homework is that project, done in real life.' },
    ],
    recap: [
      'An annual review compares the same numbers each year, and against peers, so a trend shows instead of a single result.',
      'When a ratio moves, find which cost or income moved, ask whether it was a choice, and pick one or two changes with a date and an owner.',
      'Tell the story plainly: what happened, why, and what you will do. Short and honest builds trust with family and lender.',
    ],
    words: [
      { term: 'annual review', means: 'a yearly meeting where a farm looks at its results and decides what to change' },
      { term: 'benchmark', means: 'a standard figure, such as a peer average, used for comparison' },
      { term: 'trend', means: 'the direction a number moves over several years' },
      { term: 'operating expense ratio', means: 'operating expenses divided by gross income' },
      { term: 'action item', means: 'a specific change with an owner and a date' },
    ],
    homework: {
      deed: 'Write a one-page review of a year, with two numbers and one change',
      how: '1. Choose a farm you know or a model farm, or your own household’s year.\n2. Write two key numbers for this year and last year, and the change between them.\n3. Find the likely cause of the biggest change and write it in a sentence.\n4. Write one specific change with a date. Put it all on one page and show it to one real person.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agbu301-13',
    title: 'Your project: choose a farm and find real numbers',
    minutes: 13,
    goals: [
      'Choose a farm and enterprise that is small enough to plan well',
      'Find real numbers from extension budgets and from a person',
      'Write goals and a required-income figure for your farm plan',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you carry one project to the end: a written business plan for a real farm. Today is step one.',
        board: {
          title: 'Lesson 13: Plan the Project',
          lines: [
            'The project: a farm business plan, 3 pages + 1 summary',
            'Choose one farm and one or two enterprises',
            'Real numbers from real sources',
            'Goals and the income the farm must earn',
          ],
        },
      },
      { say: 'Here is the whole project. Lesson 13 you plan it. Lesson 14 you build the numbers. Lesson 15 you test it. Lesson 16 you finish it and show it.' },
      {
        say: 'The end product is something you can keep and show: a plan an advisor, a lender or an employer would recognize.',
        board: {
          title: 'What you will have in hand',
          lines: [
            'Page 1: goals, resources, the limiting resource',
            'Page 2: enterprise budgets and the whole-farm margin',
            'Page 3: monthly cash flow and a low-price test',
            'A one-page summary on top',
            'A spreadsheet behind it, with sources noted',
          ],
        },
      },
      { say: 'Choose the farm first. It can be your family’s, a neighbor’s who agrees to help, a school farm, or a model farm you build from extension numbers.' },
      { say: 'Be honest about the people. If you use a family’s farm, ask before you share their numbers, and keep private details out of anything you show.' },
      { say: 'Keep it small: one or two enterprises on modest acreage. A plan for ten is one you will never finish. A good small plan beats a poor large one.' },
      {
        check: {
          ask: 'Which project is the best size for four short sittings?',
          replies: [
            'A plan for a 5,000-acre operation with nine enterprises',
            'A plan for a 12-acre market farm with vegetables and hay',
            'A plan for the whole county’s agriculture',
            'A plan with no farm chosen yet',
          ],
          right: 1,
          why: 'Two enterprises on a small farm let you do every step with real numbers in a few hours. A huge or undefined project stalls at the first step.',
        },
      },
      {
        lab: {
          title: 'Scoping the project',
          at: 0,
          intro: 'Come to the demonstration table. Three students have brought project ideas. Nell and I will help you judge each one.',
          steps: [
            {
              do: 'Read the first idea',
              see: 'Maya wants to plan her grandmother’s 30-acre hay and beef farm. Her grandmother has agreed to talk, and has her records in a box.',
            },
            {
              do: 'Judge it',
              ask: 'What is the biggest strength of Maya’s idea?',
              replies: [
                'It is a famous farm',
                'A real farm, a person who will help, and records to use',
                'It has no costs',
              ],
              right: 1,
              why: 'Real numbers and a helpful person are what make a plan real. Maya can check each figure against her grandmother’s box.',
            },
            {
              do: 'Read the second idea',
              see: 'Jon wants to plan “a farm that makes a lot of money.” He has no farm, no crop and no numbers in mind.',
            },
            {
              do: 'Judge it',
              ask: 'What should Jon do first?',
              replies: [
                'Start building budgets',
                'Pick one place and one or two enterprises, and find where the numbers will come from',
                'Raise his target income',
              ],
              right: 1,
              why: 'Nothing can be budgeted until there is a specific farm and enterprise. Choosing and sourcing come before any arithmetic.',
            },
          ],
          record: 'In your own words: what makes a project small enough and real enough to finish?',
          after: 'Choose, source, then calculate. Do it in that order and the rest goes smoothly.',
        },
      },
      { say: 'Now find real numbers. The best sources are free. Your state’s extension service publishes enterprise budgets for crops and livestock in your area.' },
      {
        say: 'Three places to look, and one rule for all of them.',
        board: {
          title: 'Where real numbers come from',
          lines: [
            'State extension budgets: search “[state] enterprise budget”',
            'The farm’s own records, with the owner’s permission',
            'A short talk with a farmer, extension agent or loan officer',
            'USDA data for local yields and prices',
            'Rule: write down the source of every number',
          ],
        },
      },
      { say: 'When you talk to a person, be polite and brief. Ask permission, say what it is for, and ask only what you need. Many farmers like to explain.' },
      {
        say: 'Good questions are about the work: typical yield, what seed cost, which month runs short. Do not ask what a farm earns unless it is offered.',
        board: {
          title: 'Questions for a farmer',
          lines: [
            'What do you grow or raise, and how many acres or head?',
            'What are your typical yields and prices?',
            'Which costs surprised you? Which month is tightest?',
            'What would you do differently starting over?',
          ],
        },
      },
      { say: 'Stay safe. Visit a working farm only when invited, and follow the owner’s rules on machinery, animals and gates. Phone or email works for most things.' },
      {
        solve: {
          title: 'How much land does the goal need?',
          prompt: 'A farm plan needs the farm to net $60,000, and it has $30,000 of fixed costs. The main enterprise earns a gross margin of $300 an acre. How many acres does it need?',
          answer: 300,
          unit: 'acres',
          hints: [
            'The gross margin must cover the fixed costs and the net. Add those first.',
            '$60,000 + $30,000 = $90,000. Divide by $300 an acre.',
          ],
          solution: 'Gross margin needed = $60,000 net + $30,000 fixed = $90,000. $90,000 ÷ $300 an acre = 300 acres.',
          after: 'If the farm has 120 acres, the goal is out of reach with this enterprise. That is a useful finding on day one.',
        },
      },
      {
        check: {
          ask: 'A farm plan has no source written beside its yield number. What is the problem?',
          replies: [
            'None; numbers need no sources',
            'No one, including you later, can check or update the figure',
            'The number is too small',
            'It should be in color',
          ],
          right: 1,
          why: 'A number with no source can’t be checked, and next year you won’t know where it came from. Write down where every figure came from.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your project in two sentences: the farm, the one or two enterprises, and where your numbers will come from.',
          example: 'A plan for a 12-acre market farm: 4 acres of vegetables and 8 of hay. Numbers from my state’s extension budgets and a talk with a local grower.',
        },
      },
      { say: 'Homework is step one of the project, done in real life. Next time we build the numbers in a spreadsheet.' },
    ],
    recap: [
      'The project is a written farm business plan: three pages and a one-page summary, backed by a spreadsheet.',
      'Choose one real farm and one or two enterprises, small enough to finish. Choose and find sources before you calculate.',
      'Use extension budgets, the farm’s own records and a polite talk with a person. Write down the source of every number.',
    ],
    words: [
      { term: 'scope', means: 'how big a project is: what it includes and what it leaves out' },
      { term: 'extension service', means: 'the state university program that publishes farm budgets and advice for free' },
      { term: 'source', means: 'where a number came from, written down so it can be checked' },
      { term: 'model farm', means: 'a made-up but realistic farm built from published numbers' },
      { term: 'required income', means: 'the net the farm must earn to cover living, taxes and debt payments' },
    ],
    homework: {
      deed: 'Project step 1: choose the farm, set goals and find real numbers',
      how: '1. Choose your farm and one or two enterprises. Write two sentences on why.\n2. Find your state’s extension budget for each enterprise, and, if you can, ask one real person two or three questions. Write each number with its source.\n3. Write two SMART goals and compute the farm’s required income. Save it as page 1 of your plan.',
      link: 'https://farmdoc.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agbu301-14',
    title: 'Your project: build the numbers in a spreadsheet',
    minutes: 13,
    goals: [
      'Lay out a plan’s assumptions and budgets in a spreadsheet',
      'Roll enterprise budgets up to a whole-farm figure',
      'Compare the result with the required income and find the gap',
    ],
    steps: [
      {
        say: 'You have a farm, enterprises and sourced numbers. Now they go into a spreadsheet, Excel or Google Sheets, and the plan becomes a model.',
        board: {
          title: 'Lesson 14: Build the Numbers',
          lines: [
            'One sheet of assumptions',
            'A budget sheet for each enterprise',
            'A whole-farm roll-up',
            'The gap to the required income',
          ],
        },
      },
      { say: 'A spreadsheet is not magic. It is a ledger that does arithmetic for you. Its power is that you change one number and everything updates.' },
      {
        say: 'Start with an assumptions sheet. Every price, yield and cost goes in one place, with its source beside it.',
        board: {
          title: 'The assumptions sheet',
          lines: [
            'One row each: item, value, unit, source',
            'Vegetables: $4,200 return per acre (extension budget)',
            'Hay: 3.5 tons × $85 = about $300 per acre return',
            'Change a value here, and every sheet updates',
            'Never type the same number in two places',
          ],
        },
      },
      { say: 'Then a sheet per enterprise: return, variable costs, gross margin per acre, as in Lesson 2. The cells point at the assumptions, not typed numbers.' },
      { say: 'Keep the sheet plain. A reader should find any number in two clicks. Clever formulas are a way to hide mistakes, not to avoid them.' },
      { say: 'Use a few simple formulas. A sum adds a list. A product multiplies acres by margin. A difference gives the margin. That is nearly all you need.' },
      {
        check: {
          ask: 'Why should a price live in one assumptions cell instead of being typed into several formulas?',
          replies: [
            'It looks tidier',
            'Changing it once updates everything, and you can see what you assumed',
            'Spreadsheets forbid typing numbers',
            'It makes the answer larger',
          ],
          right: 1,
          why: 'One home for each assumption means no stale copies and a plan you can test by changing a single cell. Typed-in numbers hide the assumption and break when it changes.',
        },
      },
      {
        say: 'Here is a small model farm to follow. Twelve acres: four of vegetables and eight of hay.',
        board: {
          title: 'The model farm: gross margins',
          lines: [
            'Vegetables: 4 acres × $2,400 = $9,600',
            'Hay: 8 acres × $150 = $1,200',
            'Total gross margin = $10,800',
            'Fixed costs (insurance, fence, equipment) = $6,000',
            'Left for family and debt = $4,800',
          ],
        },
      },
      { say: 'Now check it against the goal, as in Lesson 1. If the farm needs to net $22,000 and the plan leaves $4,800, that gap is the finding. Say so plainly.' },
      {
        lab: {
          title: 'Which price goes in the sheet?',
          at: 1,
          intro: 'Come to the price board. The sheet needs a price for the crop, and the board shows three. Pick the right one.',
          steps: [
            {
              do: 'Read the board',
              see: 'Futures $4.80. The elevator’s cash bid today $4.35. A cash bid for delivery next fall $4.50. Your farm sells at the elevator.',
            },
            {
              do: 'Choose the price for the plan',
              ask: 'Which price belongs in the assumptions sheet?',
              replies: [
                'The futures price, since it is the highest',
                'The elevator’s cash bid for when you will sell, not the futures price',
                'Whichever makes the plan work',
              ],
              right: 1,
              why: 'The plan has to match what lands in your account: the local cash price. Futures are a reference, and picking the number that makes the plan work would be wishful.',
            },
            {
              do: 'Note the source',
              see: 'On the sheet, you write “Elevator cash bid, date, phone call.” Next fall you will know exactly where the number came from.',
            },
          ],
          record: 'In your own words: why is the cash price you will be paid the right one for a plan?',
          after: 'A plan built on the number you can actually bank is the only kind a lender will believe.',
        },
      },
      {
        solve: {
          title: 'Roll up the model farm',
          prompt: 'The model farm has 4 acres of vegetables with a gross margin of $2,400 an acre, and 8 acres of hay at $150 an acre. Fixed costs are $6,000. What is left after fixed costs?',
          answer: 4800,
          unit: 'dollars',
          hints: [
            'Add 4 × $2,400 and 8 × $150. Then subtract the fixed costs.',
            '$9,600 + $1,200 = $10,800, then subtract $6,000.',
          ],
          solution: 'Vegetables 4 × $2,400 = $9,600. Hay 8 × $150 = $1,200. Total $10,800. After $6,000 of fixed costs: $4,800.',
          after: 'That is the plan’s honest bottom line. The next question is whether it is enough.',
        },
      },
      {
        solve: {
          title: 'Close the gap',
          prompt: 'The farm must net $22,000 but the plan leaves $4,800. Vegetables earn $2,400 gross margin an acre. How many more acres of vegetables would close the gap? Give acres to one decimal.',
          answer: 7.2,
          tolerance: 0.1,
          unit: 'acres',
          hints: [
            'First find the gap: $22,000 − $4,800.',
            'The gap is $17,200. Divide by $2,400 an acre.',
          ],
          solution: 'Gap = $22,000 − $4,800 = $17,200. $17,200 ÷ $2,400 = 7.17, so about 7.2 more acres. A real plan would ask if the land and labor exist.',
          after: 'A 12-acre farm that needs 7 more acres has three honest choices: more land, a better margin, or other income.',
        },
      },
      {
        say: 'Gaps are normal. Plans exist to find them. Here are the ways to close one, in the order a manager tries them.',
        board: {
          title: 'Closing a gap',
          lines: [
            'Raise margin: better prices, yield or direct sales',
            'Cut costs that do not cut returns',
            'Add or change an enterprise (Lesson 5)',
            'Add other income, or lower the target',
            'Never fix a gap by inflating a number',
          ],
        },
      },
      { say: 'Check the vegetable costs include labor hours; vegetables need far more than hay.' },
      { say: 'Label every sheet. Name the tabs, put units beside numbers, and mark typed cells apart from calculated ones. You will thank yourself in a month.' },
      { say: 'Check your arithmetic two ways. Do one budget by hand and compare it with the sheet. A formula that points at the wrong cell is a quiet error.' },
      {
        check: {
          ask: 'A formula in your sheet gives a whole-farm margin that does not match your hand calculation. What is the best first step?',
          replies: [
            'Trust the sheet; it is a computer',
            'Trust the hand figure and delete the sheet',
            'Check which cells the formula points at and recompute the pieces',
            'Add a number so they match',
          ],
          right: 2,
          why: 'A formula pointing at the wrong cell is the usual cause. Check each piece against your hand work. Forcing a match hides the error instead of fixing it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, why build a plan in a spreadsheet instead of typing numbers into a document?',
          look: ['assumption', 'change', 'update', 'formula'],
          model: 'A spreadsheet keeps every assumption in one place and does the arithmetic, so changing one value updates the whole plan. That lets you test low cases and see the gap. A document of typed numbers goes out of date and hides where the numbers came from.',
        },
      },
      { say: 'Homework is the model itself. Next time we test it against a bad year, and ask a real person to read it.' },
    ],
    recap: [
      'Put every assumption in one place with its source. Budget sheets and the whole-farm roll-up point at it, so one change updates everything.',
      'The roll-up is acres times gross margin for each enterprise, added, less fixed costs. Compare it with the required income to find the gap.',
      'Use the cash price you will actually be paid. Close a gap with real changes, never by inflating a number. Check the sheet by hand.',
    ],
    words: [
      { term: 'assumption', means: 'a number you choose to base a plan on, such as a price or yield' },
      { term: 'spreadsheet', means: 'a grid of cells where formulas do arithmetic, as in Excel or Google Sheets' },
      { term: 'roll-up', means: 'adding the parts, such as enterprises, into a whole-farm figure' },
      { term: 'formula', means: 'a cell that calculates from other cells, such as a sum or product' },
      { term: 'gap', means: 'the difference between what the plan earns and what the farm requires' },
    ],
    homework: {
      deed: 'Project step 2: build the spreadsheet model of your plan',
      how: '1. Open a spreadsheet. Make an Assumptions tab with each number, its unit and its source.\n2. Make an enterprise budget tab for each enterprise: return, variable costs, gross margin per acre or head.\n3. Make a Whole Farm tab: margins times acres, minus fixed costs, compared with your required income. Write the gap in a cell.\n4. Check one budget by hand against the sheet. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agbu301-15',
    title: 'Your project: stress-test it and ask a real reader',
    minutes: 13,
    goals: [
      'Test your plan against a low-price case and find its weak point',
      'Write the risks in a plan and what you would do about them',
      'Get feedback from a real person and use it to improve the plan',
    ],
    steps: [
      {
        say: 'You have a model. Now try to break it. A plan that survives a bad year, and a stranger’s questions, is a plan someone can trust.',
        board: {
          title: 'Lesson 15: Test and Improve',
          lines: [
            'Run the low case on your model',
            'Name the risks and what you will do',
            'Ask a real person to read it',
            'Fix what they find',
          ],
        },
      },
      { say: 'Start with Lesson 6’s idea. Make a low case: a price 10% down, or a yield down 10%, or both. Change those cells and watch the bottom line.' },
      {
        say: 'Here is the model farm with vegetable prices down 10%.',
        board: {
          title: 'Low case: vegetable price −10%',
          lines: [
            'Return per acre: $4,200 → $3,780',
            'Variable costs unchanged at $1,800',
            'Gross margin: $2,400 → $1,980 an acre',
            '4 × $1,980 + hay $1,200 − fixed $6,000 = $3,120',
            'Left for family and debt: $4,800 → $3,120',
          ],
        },
      },
      { say: 'Change the cell, not the formula. If you edit formulas to get a better answer, you are no longer testing the plan, you are rewriting it.' },
      { say: 'A 10% price drop cut what is left by more than a third. That is leverage again. Fixed costs and variable costs do not fall with the price.' },
      {
        solve: {
          title: 'Run the low case',
          prompt: 'In the model, vegetables return $4,200 an acre with $1,800 of variable costs on 4 acres, and the price falls 10%. Hay gross margin is $1,200 for the farm and fixed costs are $6,000. What is left after fixed costs in the low case?',
          answer: 3120,
          unit: 'dollars',
          hints: [
            'New vegetable return = $4,200 × 0.90. Subtract $1,800 to get the margin per acre.',
            'The margin is $1,980 an acre, times 4 acres, plus $1,200 hay, less $6,000.',
          ],
          solution: 'Return = $4,200 × 0.90 = $3,780. Margin = $3,780 − $1,800 = $1,980 an acre. 4 × $1,980 = $7,920. Plus hay $1,200 = $9,120. Less fixed $6,000 = $3,120.',
          after: 'The plan survives, but thin. The next question is what you would do about it.',
        },
      },
      {
        check: {
          ask: 'The low case leaves the farm $1,000 short of its loan payment. What is the best response in the plan?',
          replies: [
            'Hide the low case and show only the expected one',
            'Say so, and name a fix: a cash reserve, a lower cost or a price lock',
            'Increase the expected price',
            'Cut out the family’s living costs completely',
          ],
          right: 1,
          why: 'A plan is more trustworthy when it shows its weak point and a response. Hiding it or inflating the price only moves the surprise to later.',
        },
      },
      {
        say: 'Now write the risks. A plan should name the few that could hurt, and say what you would do. Keep each to one or two lines.',
        board: {
          title: 'The risk list',
          lines: [
            'Price: sell some ahead, or sell direct at set prices',
            'Yield or weather: insurance, reserve, spread plantings',
            'Cost jump: shop around, buy early, watch use',
            'Labor or health: a back-up helper, a written routine',
            'Cash: the credit line, the cushion, monthly checks',
          ],
        },
      },
      {
        code: {
          title: 'Write the risk paragraph',
          kind: 'write',
          prompt: 'Write one short paragraph for the plan: a 10% fall in vegetable prices cuts the amount left after fixed costs from $4,800 to $3,120. Name the risk, the number and one thing the farm will do about it.',
          starter: 'Prices could go down and that would be bad for the farm.',
          tests: [
            { name: 'About 45 to 110 words', words: [45, 110] },
            { name: 'Gives both numbers, $4,800 and $3,120', uses: '4,800[\\s\\S]*3,120|3,120[\\s\\S]*4,800' },
            { name: 'Names price or a 10% fall', uses: '10%|price' },
            { name: 'Names a specific action', uses: 'reserve|insurance|contract|sell|reduce|lower|cut' },
            { name: 'No vague worry words', lacks: 'bad for the farm|hope|probably fine' },
          ],
          hints: [
            'Say what could happen, with the two numbers: from $4,800 to $3,120.',
            'Then one action: a cash reserve, selling part ahead at a set price, or cutting a cost.',
          ],
          solution: 'The biggest risk to this plan is the price of vegetables. If it falls 10%, the amount left after fixed costs drops from $4,800 to $3,120, which leaves little for family living and debt payments. To protect against this we will sell about a third of the crop ahead of time at a set price, and keep a cash reserve equal to two months of fixed costs. We will check prices and cash every month during the season.',
          review: 'The paragraph should state the risk, give both numbers, and say a specific action the farm would take.',
          after: 'A named risk with a number and an action. That is what a reader wants to see.',
        },
      },
      { say: 'Test one thing at a time first: price alone, then yield alone, then both. You learn which one the farm is most afraid of.' },
      { say: 'Now the step most people skip: ask a real reader. A farmer, an extension agent, a loan officer, a teacher. Ten of their minutes beat a week of yours.' },
      {
        say: 'Ask for something small and specific. People say yes to ten minutes.',
        board: {
          title: 'Ask a real reader',
          lines: [
            'Send the one-page summary, not the whole file',
            'Ask: “What number looks wrong?” and “What did I miss?”',
            'Give a date, and say thank you',
            'Listen first; do not argue; write it all down',
            'Change what is wrong; keep a note of what you kept',
          ],
        },
      },
      { say: 'Keep a change log: what the reader said, what you changed, and what you kept and why. It is a record of judgment, and it shows in an interview.' },
      { say: 'Do not take criticism as a defeat. A reader who finds a wrong yield saves you the embarrassment of a lender finding it later.' },
      {
        check: {
          ask: 'A reader says your hay yield looks high for your area. What do you do?',
          replies: [
            'Defend it; you did the work',
            'Thank them, check it against another source, and fix it if they are right',
            'Delete the hay',
            'Ask a different reader until one agrees',
          ],
          right: 1,
          why: 'A reader’s doubt is a free check. Look at a second source. If the yield is high, fix it. If it is right, note the source and keep it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Who could read your plan, and what two questions will you ask them? Write the names or roles and the questions.',
          example: 'My county extension agent, or the grower I interviewed. Which number looks wrong? What risk did I miss?',
        },
      },
      { say: 'Next and last: finish the plan, show it, and put it to work for your next step in life.' },
    ],
    recap: [
      'Run a low case on your model: a lower price or yield, changed in the assumptions. Fixed costs make a small drop bite hard.',
      'List the few risks that could hurt, with a number and a specific response for each. Show the weak point; do not hide it.',
      'Ask a real person to read the one-page summary, listen, check what they doubt, and fix what is wrong.',
    ],
    words: [
      { term: 'stress test', means: 'running a plan with bad numbers to see whether it survives' },
      { term: 'low case', means: 'the version of a plan with a poor price, yield or both' },
      { term: 'risk list', means: 'the few things that could hurt a plan and what you would do about each' },
      { term: 'reserve', means: 'cash set aside to cover a bad month or year' },
      { term: 'feedback', means: 'a reader’s comments on your work, used to improve it' },
    ],
    homework: {
      deed: 'Project step 3: run the low case, write the risks, get one reader',
      how: '1. In your spreadsheet, copy the Whole Farm tab. Cut your main price or yield by 10% and record what is left after fixed costs.\n2. Write a risk paragraph and a list of three risks with a response for each.\n3. Send your one-page summary to one real person (a farmer, extension agent, teacher or loan officer) and ask two questions.\n4. Note their answers and one change you made.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agbu301-16',
    title: 'Your project: finish it, show it, move on',
    minutes: 13,
    goals: [
      'Assemble the plan and a one-page summary a reader will open',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next to keep growing in farm management',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. You have a plan, a model, a low case and a reader’s comments. Now you finish it and decide what it is for.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Assemble: summary, three pages, spreadsheet',
            'Check it like a stranger would',
            'Say it: résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Assemble in this order: a one-page summary, then the three pages, then the spreadsheet. A busy reader may read only the first page. Make it good.' },
      {
        say: 'The summary answers five questions in under a page.',
        board: {
          title: 'The one-page summary',
          lines: [
            'What is the farm, and what does it produce?',
            'What does it aim for? (your SMART goals)',
            'What does the plan earn, and what must it earn?',
            'What is the biggest risk, and the response?',
            'What do you ask the reader to do next?',
          ],
        },
      },
      { say: 'Check it as a stranger would. Does every number have a source? Does it add up? Are the words plain? Read it aloud once; your ear catches errors.' },
      {
        check: {
          ask: 'Which opening line of a plan’s summary works best?',
          replies: [
            'This plan is about farming and it is very detailed.',
            'A 12-acre farm needs $22,000; this plan finds $4,800 and shows ways to close the gap.',
            'Farming is hard but rewarding.',
            'Here are a lot of numbers.',
          ],
          right: 1,
          why: 'It gives the farm, the need, the finding and the plan in a line. A reader knows at once what the page is and why to keep reading.',
        },
      },
      { say: 'Now name it for the world. Employers, schools and lenders scan for what you did, with a number. A plan is an accomplishment if you say it that way.' },
      {
        say: 'A strong résumé line starts with a verb, names what you made, and carries a number. Avoid “responsible for” and “helped with”.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Weak: Helped with a farm business plan.',
            'Strong verb first: Wrote, Built, Analyzed, Prepared',
            'Say what: a three-page business plan for a 12-acre farm',
            'Add a number: 12 acres, 2 budgets, a low case tested',
            'One line, one idea, true',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Rewrite this as one strong résumé line for the project. Start with a verb, say what you made, and give at least one number. Keep it honest. Use the model farm’s numbers or your own.',
          starter: 'Responsible for helping with a farm plan.',
          tests: [
            { name: 'One line of about 18 to 45 words', words: [18, 45] },
            { name: 'Starts with a strong action verb', uses: '^\\s*(Wrote|Built|Created|Designed|Developed|Analyzed|Prepared|Planned|Produced)', flags: 'i' },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Mentions budgets, cash flow or a plan', uses: 'budget|cash flow|plan' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|worked on' },
          ],
          hints: [
            'Begin with Wrote or Built, then say what: a business plan, budgets, a cash flow.',
            'Add a number from your plan, such as acres, enterprises or a tested figure like $3,120.',
          ],
          solution: 'Wrote a three-page business plan for a 12-acre market farm, building enterprise budgets, a monthly cash flow and a low-price test that cut the amount left after fixed costs from $4,800 to $3,120.',
          review: 'Check for a strong verb first, one clear thing made, at least one number, and nothing that overclaims.',
          after: 'One line, true and specific. In an interview you can talk about it for five minutes.',
        },
      },
      { say: 'Keep the project in a portfolio: summary, plan and spreadsheet in one folder, online or on paper. Remove private details, with the owner’s say-so.' },
      {
        say: 'In an interview, give a sixty-second version. Practice it out loud.',
        board: {
          title: 'The 60-second talk',
          lines: [
            'The problem: what the farm needed to earn',
            'What you did: budgets, cash flow, a low case',
            'What you found: the number and the weak spot',
            'What you changed after a reader’s comments',
            'What you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What was hard about your project?” Which answer is strongest?',
          replies: [
            'Nothing was hard',
            'Honest numbers: my first yield was too high until a reader checked it, so I fixed it',
            'Everything, and I almost quit',
            'I do not remember',
          ],
          right: 1,
          why: 'A real difficulty, how you found it and what you did shows judgment and honesty. “Nothing was hard” makes a reader doubt the work.',
        },
      },
      { say: 'Be honest. Say what was yours, what you got help with, and if the farm was a model. A project told straight is more impressive than one inflated.' },
      {
        say: 'And what next? Management skills grow from here, in a few directions.',
        board: {
          title: 'Where to go from here',
          lines: [
            'AGBU 302: markets and marketing plans',
            'AGBU 303: financial statements and credit',
            'AGBU 304: leases, structure and estates',
            'Local: a farm management association, 4-H, FFA, Extension',
            'Do a plan every year; the second is faster than the first',
          ],
        },
      },
      { say: 'The best next step is to keep using the plan. Update it each season with real numbers. Comparing plan to year becomes a habit that makes farms last.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your 60-second talk about the project in three or four sentences, and one thing you would do differently.',
          example: 'I planned a 12-acre farm that needed $22,000. The model found $4,800. My reader caught a high hay yield. Next time I would visit a farm first.',
        },
      },
      { say: 'That is AGBU 301. You can read a farm, budget it and plan it. Take that plan out into the world. Well done.' },
    ],
    recap: [
      'Assemble a one-page summary, the three-page plan and the spreadsheet. Check it as a stranger would, with sources, sums and plain words.',
      'Name the project with a strong verb, what you made and a number, in one true line. Keep it in a portfolio.',
      'Tell it in sixty seconds, honestly, including what was hard. Keep updating the plan each season with real numbers.',
    ],
    words: [
      { term: 'executive summary', means: 'a one-page opening that tells a plan’s main points' },
      { term: 'portfolio', means: 'a folder of your finished work to show others' },
      { term: 'action verb', means: 'a strong first word for a résumé line, such as wrote, built or analyzed' },
      { term: 'management association', means: 'a local group of farms that share records and compare results' },
    ],
    homework: {
      deed: 'Project step 4: finish the plan, write the summary and a résumé line',
      how: '1. Assemble your plan: a one-page summary on top, then three pages, then your spreadsheet.\n2. Check every number has a source and that the sums agree with the spreadsheet.\n3. Write one résumé line and a 60-second spoken version of the project. Practice it aloud once.\n4. Save everything in one folder, and show the summary to one person.',
      link: 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan',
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
  {
    ask: 'A change would save $12,000 in fees but add $7,000 of new costs and give up $3,500 of income. What is the net change?',
    replies: ['$5,000', '$8,500', '$1,500', '$22,500'],
    right: 2,
    why: 'Benefits $12,000 minus costs ($7,000 + $3,500 = $10,500) leaves $1,500. Leaving out the lost income gives $5,000, and adding the costs on gives a wrong $22,500.',
  },
  {
    ask: 'Total cost for a crop is $540 an acre and the expected yield is 150 bushels. What is the break-even price?',
    replies: ['$3.60 a bushel', '$0.28 a bushel', '$5.40 a bushel', '$390 a bushel'],
    right: 0,
    why: 'Break-even price is total cost divided by yield: $540 ÷ 150 = $3.60. Dividing the other way gives $0.28, which is not a price anyone could be paid.',
  },
  {
    ask: 'A farm starts spring with $8,000, takes in $2,000 and pays out $30,000. What is its ending cash?',
    replies: ['$20,000', '$40,000', '−$40,000', '−$20,000'],
    right: 3,
    why: '$8,000 + $2,000 − $30,000 = −$20,000. The account is $20,000 short, which an operating loan would cover until harvest.',
  },
  {
    ask: 'Which payment is NOT counted as an expense in a farm’s cost of production?',
    replies: [
      'Interest on the operating loan',
      'Principal payments on a loan',
      'Seed',
      'Hired labor',
    ],
    right: 1,
    why: 'Principal repays borrowed money; it is not a cost of producing the crop. Interest, seed and labor are real expenses, so leaving principal in makes costs look too high.',
  },
  {
    ask: 'The books show 30,000 bushels from 100 acres of corn, 300 an acre, where neighbors average 190. What is the best first step?',
    replies: [
      'Plan on 300 bushels from now on',
      'Delete the entry',
      'Check the acres, scale tickets and bin counts for an error',
      'Average it with 190',
    ],
    right: 2,
    why: 'A number that far from normal is either an error or a story. Check acres, tickets and bin counts first. Averaging a possibly wrong number with a right one makes a third wrong number.',
  },
  {
    ask: 'Cash receipts are $200,000 and cash expenses $170,000. Grain on hand fell from $40,000 to $25,000. What is net income adjusted for inventory?',
    replies: ['$15,000', '$30,000', '$45,000', '$0'],
    right: 0,
    why: 'Cash income is $30,000. Inventory fell by $15,000, so subtract it: $15,000. Adding the fall instead gives $45,000, which treats a drop in grain as a gain.',
  },
  {
    ask: 'Which two forms does a U.S. employer collect when it hires a new worker?',
    replies: [
      'Schedule F and a loan package',
      'A W-2 and a balance sheet',
      'Form 1099 and a cash flow',
      'Form I-9 and Form W-4',
    ],
    right: 3,
    why: 'The I-9 shows the worker may work in the U.S., and the W-4 says how much tax to withhold. Schedule F and a balance sheet belong to the farm, not to a hire.',
  },
  {
    ask: 'A worker is paid $2,000 in wages. Employer payroll tax is 7.65% of wages and workers’ compensation is 4% of wages. What is the total cost?',
    replies: ['$2,080', '$2,233', '$2,153', '$2,400'],
    right: 1,
    why: 'Wages $2,000 + payroll tax $153 + workers’ comp $80 = $2,233. Leaving out the comp gives $2,153, and counting only the comp gives $2,080.',
  },
  {
    ask: 'A farm’s cash flow low point is a shortfall of $50,000. It asks for a credit line with a 10% cushion. What size line does it request?',
    replies: ['$5,000', '$45,000', '$55,000', '$60,000'],
    right: 2,
    why: '10% of $50,000 is $5,000, so the line is $55,000. The cushion goes on top of the low point, not off it.',
  },
  {
    ask: 'In the farm business plan project, what should you do after building the budgets and the cash flow?',
    replies: [
      'Stress-test it with a low case and have a real person read it',
      'Hand it in untested, since the numbers are done',
      'Buy the equipment the plan lists',
      'Raise the expected price until the plan works',
    ],
    right: 0,
    why: 'Testing a low case and asking a real reader finds weak numbers before a lender does. Raising the price to fit makes the plan a wish.',
  },
];
