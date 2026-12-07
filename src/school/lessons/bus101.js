// BUS 101 — Intro to Business. Professor Rafaela Zubiaurre, the Stall Workshop,
// the Launch Yard (Goldmark, the Business Campus).
// The first business class: how a business turns inputs into profit (revenue,
// cost of goods sold, operating expenses, the income statement, margins, break-even),
// who owns it (sole proprietorship, general partnership, LLC, corporation),
// what its functions do (marketing, operations, finance, HR) and a full day at a
// market stall. Recurring numbers:
//   Sunniva's scarf day: 14 × $20 = $280; yarn $8 each = $112; gross $168; fee $50; net $118.
//   The candle stall: $5 a candle, $12 price; stall fee $60, bags and sign $12; 30 sold of 40;
//   revenue 360, COGS 150, gross 210, expenses 72, net 138; cash change 88 (50 is unsold stock).
// ENT 301 and 302 go deeper on customers and models; ACCT 101 on the books.
// The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'bus101-1',
    title: 'How a business makes money',
    minutes: 13,
    goals: [
      'Explain how a business turns inputs into profit',
      'Read a simple income statement from revenue down to net income',
      'Find the break-even point for a product',
    ],
    steps: [
      {
        say: 'Welcome to the Stall Workshop and to BUS 101. I’m Professor Zubiaurre. I’ve started three businesses. Two failed, one still runs.',
        board: {
          title: 'BUS 101 · How a business makes money',
          lines: [
            'A business sells something for more than it costs',
            'The ladder: revenue, costs, profit',
            'Fixed costs and variable costs',
            'Break-even: the day the stall stops losing money',
          ],
        },
      },
      { say: 'A business is an organization that sells goods or services to customers for more than it costs to provide them. That gap is the whole game.' },
      {
        say: 'Every business, from a lemonade stand to a hospital, does the same three things in a row.',
        board: {
          title: 'Inputs, process, outputs',
          lines: [
            'Inputs: materials, labor, ideas, money, space',
            'Process: the work that turns inputs into something useful',
            'Outputs: goods or services a customer pays for',
            'Profit: what is left once the inputs are paid for',
          ],
        },
      },
      { say: 'Take Sunniva, over at the stalls. She buys yarn, spends hours knitting, and sells a scarf for $20. The yarn cost her $8. That’s the pattern.' },
      {
        say: 'Accountants write the pattern as a ladder, called the income statement. It reads from the top down, from sales to what’s left.',
        board: {
          title: 'The income statement, simplified',
          lines: [
            'Revenue: money from sales',
            '− Cost of goods sold (COGS) = Gross profit',
            '− Operating expenses (rent, ads, supplies, wages)',
            '= Net income, the profit (or loss) for the period',
            'Gross margin % = gross profit ÷ revenue',
          ],
        },
      },
      { say: 'Cost of goods sold is the direct cost of the exact items you sold: the yarn in the scarves that left the stall. Only the ones sold.' },
      { say: 'Yarn for scarves still on the table isn’t an expense yet. It’s inventory, something the business owns. It becomes COGS the day the scarf sells.' },
      { say: 'Operating expenses are the costs of running the business that don’t belong to one item: the booth fee, signs, insurance, a helper’s pay.' },
      {
        check: {
          ask: 'Sunniva buys yarn for 50 scarves at $8 each, $400 in all, but sells only 30 of them. What is her COGS?',
          replies: ['$400', '$240', '$160', '$0'],
          right: 1,
          why: 'COGS counts only the scarves sold: 30 × $8 = $240. The other 20 scarves’ yarn, $160, is still inventory, an asset waiting to be sold.',
        },
      },
      {
        say: 'Let me work one for you. A candle costs $5 to make and sells for $12. You sell 20, and the stall costs $60 for the day.',
        board: {
          title: 'Worked example: the candle stall',
          lines: [
            'Revenue: 20 × $12 = $240',
            'COGS: 20 × $5 = $100',
            'Gross profit: 240 − 100 = $140 (58% margin)',
            'Operating expenses: stall fee $60',
            'Net income: 140 − 60 = $80',
          ],
        },
      },
      { say: 'Now sort the costs. Variable costs rise with each unit sold: yarn, wax, packaging. Fixed costs stay put whether you sell one or a hundred.' },
      {
        lab: {
          title: 'Reading a day at the stall',
          at: 1,
          intro: 'Come over to the market stalls. Sunniva has her cashbox open and her receipts out. Let’s read her day like owners.',
          steps: [
            {
              do: 'Count the cashbox',
              see: 'Sunniva sold 14 scarves at $20 each. After she takes out the change she started with, the box holds $280. That is her revenue.',
            },
            {
              do: 'Read the yarn receipt',
              ask: 'Each scarf took $8 of yarn. What was her cost of goods sold for the 14 she sold?',
              replies: ['$112', '$280', '$8'],
              right: 0,
              why: '14 scarves × $8 of yarn = $112. COGS is the cost of the items that sold, not the price they sold for.',
            },
            {
              do: 'Find the gross profit',
              ask: 'Revenue is $280 and COGS is $112. What is her gross profit?',
              replies: ['$392', '$168', '$112'],
              right: 1,
              why: 'Gross profit = revenue − COGS = 280 − 112 = $168. That is what is left to pay for everything else.',
            },
            {
              do: 'Check the booth fee',
              see: 'The market charged her $50 for the day. It is a fixed cost: she would have paid it if she had sold one scarf, or forty.',
            },
            {
              do: 'Read the bottom line',
              ask: 'Net income is 168 − 50 = $118. Should she come back next Saturday?',
              replies: [
                'No: the fee took most of her profit',
                'Probably, but she should divide $118 by her hours to see what she is paid',
                'Yes: all $168 is hers to keep',
              ],
              right: 1,
              why: 'The statement is good news, but her own time is not in it. $118 for ten hours is under $12 an hour. Owners always ask what their time earned.',
            },
          ],
          record: 'In your own words: what is the difference between cost of goods sold and an operating expense?',
          after: 'That is a real, small income statement. Every company on earth builds the same ladder, just taller.',
        },
      },
      { say: 'Gross margin is gross profit divided by revenue. Sunniva’s is 168 ÷ 280 = 60%. Compare a grocery store, whose gross margin is often under 30%.' },
      {
        solve: {
          title: 'A coffee cart’s day',
          prompt: 'A coffee cart sells 120 cups at $4. Each cup costs $1.25 in coffee, milk and the cup itself. The cart rental is $90 for the day, and a permit share is $30. What is the cart’s net income for the day?',
          answer: 210,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Revenue first: cups sold times price. Then COGS: cups sold times cost per cup.',
            'Revenue is $480. COGS is $150. Gross profit is $330. The rental and permit are both operating expenses.',
          ],
          solution: 'Revenue: 120 × 4 = $480. COGS: 120 × 1.25 = $150. Gross profit: 480 − 150 = $330. Operating expenses: 90 + 30 = $120. Net income: 330 − 120 = $210.',
          after: 'Right. Revenue, then COGS, then operating expenses. Always in that order.',
        },
      },
      { pause: 'Questions so far about the ladder from revenue down to net income? Ask now. Next is the break-even point.' },
      {
        say: 'Break-even is how many units cover your fixed costs. Each sale leaves a little after its variable cost, and that little pays down the fixed cost.',
        board: {
          title: 'Break-even point',
          lines: [
            'Break-even units = fixed costs ÷ (price − variable cost)',
            'Scarf: price $20 − yarn $8 = $12 left per scarf',
            'Fixed cost: booth fee $50',
            '50 ÷ 12 = 4.17, so round UP: 5 scarves',
            'Sell the 5th scarf and the stall stops losing money',
          ],
        },
      },
      {
        check: {
          ask: 'A pretzel stand pays $90 for its spot. Each pretzel sells for $5 and costs $2 to make. How many pretzels to break even?',
          replies: ['18', '30', '45', '90'],
          right: 1,
          why: 'Each pretzel leaves $5 − $2 = $3. 90 ÷ 3 = 30 pretzels. At 29 the stand is still $3 short.',
        },
      },
      {
        note: {
          prompt: 'Pick any business you know, even a store you visit. Write its revenue, one variable cost and one fixed cost, in your own words.',
          example: 'A pizza shop. Revenue: pizzas sold. Variable cost: dough and cheese. Fixed cost: the monthly rent.',
        },
      },
      { say: 'Hold on to this ladder. Revenue minus COGS minus expenses is profit. Everything else in business is a way to move one of those numbers.' },
    ],
    recap: [
      'A business turns inputs into outputs customers pay for, and profit is what is left after the inputs are paid.',
      'The income statement runs: revenue − COGS = gross profit; minus operating expenses = net income.',
      'Variable costs rise with each unit; fixed costs stay the same whether you sell a little or a lot.',
      'Break-even units = fixed costs ÷ (price − variable cost per unit), rounded up.',
    ],
    words: [
      { term: 'revenue', means: 'The money a business earns from selling its goods or services, before any costs are taken out.' },
      { term: 'cost of goods sold', means: 'The direct cost of the items actually sold: materials and labor that went into them. Also called COGS.' },
      { term: 'gross profit', means: 'Revenue minus cost of goods sold.' },
      { term: 'operating expenses', means: 'The costs of running a business that are not part of making one item: rent, ads, insurance, wages for office staff.' },
      { term: 'net income', means: 'What is left after the costs are paid: the profit (or loss) for the period. Real statements also subtract interest and taxes.' },
      { term: 'fixed cost', means: 'A cost that stays the same however many units you sell, like a booth fee or rent.' },
      { term: 'variable cost', means: 'A cost that rises with each unit sold, like materials and packaging.' },
      { term: 'break-even', means: 'The sales volume at which total revenue equals total costs: no profit and no loss.' },
    ],
    homework: {
      deed: 'Work out the profit of one thing you could sell',
      how: 'Pick something small you could actually sell, such as baked goods, a repaired bike or tutoring. On paper write the price, the variable cost of making one, and any fixed cost (a table fee, a flyer). Compute the gross profit per item, then how many you must sell to break even. If the number feels too big, change the price and try again.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'bus101-2',
    title: 'Owners, partners and corporations',
    minutes: 13,
    goals: [
      'Compare sole proprietorships, partnerships, LLCs and corporations',
      'Say who is personally liable for a business’s debts in each',
      'Say how the profit of each is taxed, in outline',
    ],
    steps: [
      {
        say: 'Welcome back. Sunniva’s scarves are selling, so she needs to decide what kind of business she is. The law offers a menu.',
        board: {
          title: 'BUS 101 · Who owns the business?',
          lines: [
            'Sole proprietorship: one person, no separate entity',
            'General partnership: two or more people sharing',
            'LLC: limited liability company, formed with the state',
            'Corporation: a legal person of its own, owned by shareholders',
          ],
        },
      },
      { say: 'Two questions drive the choice. Who is on the hook if the business owes money? And how does the government tax its profit?' },
      {
        say: 'A sole proprietorship is just you, doing business. Nothing to file to start, though some towns want a license. The business and you are legally one.',
        board: {
          title: 'Sole proprietorship',
          lines: [
            'One owner; the easiest and cheapest to start',
            'No legal line between owner and business',
            'Owner is personally liable for every debt',
            'Profit is taxed on the owner’s own tax return',
          ],
        },
      },
      { say: 'Personal liability means a creditor can go after your own savings and car, not just the business’s money. That is the sole proprietor’s big risk.' },
      {
        say: 'A general partnership is two or more people running a business for profit together. It can form with a handshake, but a written agreement is wise.',
        board: {
          title: 'General partnership',
          lines: [
            'Two or more owners share profit as they agreed',
            'Each partner can bind the business, and is liable for it',
            'Profit passes through to the partners’ own returns',
            'The agreement says who puts in what, and who gets what',
          ],
        },
      },
      {
        check: {
          ask: 'Two friends run a bakery as a general partnership. One signs a $20,000 oven lease alone, and the bakery cannot pay. Who can the lender collect from?',
          replies: [
            'Only the partner who signed',
            'Either partner’s personal assets, as well as the bakery’s',
            'Only the bakery’s assets',
          ],
          right: 1,
          why: 'In a general partnership each partner can act for the business, and each is personally liable for its debts. That is why partners choose each other carefully.',
        },
      },
      { say: 'Now splitting profit. Say three partners put in $20,000, $20,000 and $10,000 and agree to split profit by what each put in. That’s $50,000 in all.' },
      {
        solve: {
          title: 'Splitting a partnership’s profit',
          prompt: 'Three partners put in $20,000, $20,000 and $10,000 and split profit in proportion to what each invested. The business earns $75,000 for the year. How much does the $10,000 partner receive?',
          answer: 15000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Find the partner’s share of the money invested: 10,000 out of the total.',
            'The total invested is $50,000, so the share is 1/5, or 20%. Take that share of $75,000.',
          ],
          solution: 'Total invested: 20,000 + 20,000 + 10,000 = $50,000. The third partner’s share: 10,000 ÷ 50,000 = 20%. 20% of $75,000 = $15,000.',
          after: 'Right. Partners can split any way they agree on. Put it in writing before there is anything to split.',
        },
      },
      {
        say: 'An LLC, a limited liability company, is formed by filing with your state. Owners are called members. It walls business debts off from your home.',
        board: {
          title: 'LLC',
          lines: [
            'Formed by filing with a state; fees vary by state',
            'Members are generally not personally liable for its debts',
            'By default taxed as a pass-through: profit on members’ returns',
            'The wall can fail: your own wrongdoing, personal guarantees',
          ],
        },
      },
      { say: 'Pass-through means the LLC itself pays no income tax. Its profit is reported on the owners’ returns, whether or not they took the cash out.' },
      {
        check: {
          ask: 'A one-person LLC, taxed by default, earns $50,000 profit in a year and the owner withdraws only $10,000. How is the profit taxed?',
          replies: [
            'Only the $10,000 withdrawn is taxed',
            'The LLC pays corporate tax on $50,000 first',
            'The full $50,000 is reported on the owner’s return',
          ],
          right: 2,
          why: 'Pass-through profit is taxed to the owner when earned, not when withdrawn. (There is also self-employment tax, which a tax course covers.)',
        },
      },
      {
        say: 'A corporation is its own legal person. Shareholders own it, a board oversees it, and officers run it. It can own property, sign contracts and be sued.',
        board: {
          title: 'Corporation',
          lines: [
            'A legal person separate from its owners',
            'Owned through shares of stock; easy to sell or issue',
            'C corporation pays its own income tax: 21% federal',
            'Dividends are taxed again to shareholders: double taxation',
            'S corporation: a tax choice that passes profit through',
          ],
        },
      },
      {
        solve: {
          title: 'Double taxation',
          prompt: 'A C corporation earns $100,000 before tax. It pays the 21% federal corporate income tax, then pays everything left to its shareholders as dividends. How many dollars are paid out, before shareholders pay tax on them?',
          answer: 79000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'First find the corporation’s tax: 21% of $100,000.',
            'The tax is $21,000. The dividends are what remains of the $100,000.',
          ],
          solution: 'Tax: 100,000 × 0.21 = $21,000. Left to pay out: 100,000 − 21,000 = $79,000. Shareholders then owe their own tax on that $79,000, so it is taxed twice.',
          after: 'That is double taxation. State taxes come on top, and S corporations avoid the first layer. A tax professional can model your case.',
        },
      },
      { say: 'Choosing is a trade-off. A sole proprietorship is simplest, an LLC protects your home, and a corporation is built to take in investors.' },
      { say: 'Whichever you pick, keep business money and personal money apart. Open a separate account. Mixing them can undo the protection an LLC gives you.' },
      { pause: 'Any questions about liability or taxes? Remember: I am teaching the outline. Rules differ by state, so check yours.' },
      { say: 'Corporations make it simple to sell pieces of the company, so startups that want outside investors usually become C corporations.' },
      {
        check: {
          ask: 'A founder plans to sell shares to outside investors in a year. Which structure do those investors usually expect?',
          replies: [
            'A sole proprietorship, for simplicity',
            'A general partnership, to share risk',
            'A C corporation, which can issue shares',
          ],
          right: 2,
          why: 'Investors buy shares, and a C corporation is built to issue them in clean classes. LLCs can raise money too, but venture investors usually ask for a C corporation.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a sole proprietor might form an LLC once the business starts to grow.',
          look: ['liability', 'personal', 'assets', 'separate', 'debts'],
          model: 'As a sole proprietor you are personally liable for the business’s debts, so a lawsuit could reach your savings. An LLC puts a legal wall between the business and your own assets, and it still passes profit through to your return.',
        },
      },
    ],
    recap: [
      'A sole proprietorship is the simplest, but the owner is personally liable and taxed on the profit.',
      'In a general partnership each partner can bind the business and is personally liable for its debts.',
      'An LLC is formed with the state, limits members’ liability and by default passes profit through.',
      'A corporation is a separate legal person; a C corporation pays its own tax and shareholders pay again on dividends.',
    ],
    words: [
      { term: 'sole proprietorship', means: 'A business owned by one person, with no legal difference between the owner and the business.' },
      { term: 'general partnership', means: 'A business owned by two or more people who share profits and are each liable for its debts.' },
      { term: 'LLC', means: 'Limited liability company: a business formed with a state that generally shields its members’ personal assets from its debts.' },
      { term: 'corporation', means: 'A business that is a legal person of its own, owned through shares of stock.' },
      { term: 'personal liability', means: 'Being responsible for a business’s debts out of your own savings and property.' },
      { term: 'pass-through taxation', means: 'The business pays no income tax itself; its profit is reported on the owners’ own tax returns.' },
      { term: 'double taxation', means: 'A C corporation’s profit is taxed once at the company and again when shareholders receive dividends.' },
      { term: 'shareholder', means: 'An owner of a corporation, through shares of its stock.' },
    ],
    homework: {
      deed: 'Look up how your state forms an LLC and what it costs',
      how: 'Search for your state’s secretary of state website and find the page on forming an LLC. Write down the filing fee, whether there is an annual report or fee, and what the form asks for. Then choose a small business you might start and write two sentences on which structure you would pick and why. You don’t have to file anything.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'bus101-3',
    title: 'The business functions and how they fit',
    minutes: 13,
    goals: [
      'Say what marketing, operations, finance and HR each do',
      'Match a business problem to the function that owns it',
      'Work out a customer acquisition cost and a turnover rate',
    ],
    steps: [
      {
        say: 'Welcome back. A business is people doing different jobs toward one result. Those jobs sort into functions, and today we meet four.',
        board: {
          title: 'BUS 101 · The business functions',
          lines: [
            'Marketing: finding customers and making the offer',
            'Operations: making and delivering the product',
            'Finance: money in, money out, money needed',
            'HR: hiring, training, paying and keeping people',
          ],
        },
      },
      {
        say: 'Marketing finds customers and shapes the offer. A classic checklist is the four Ps. Whatever the business, work through them.',
        board: {
          title: 'Marketing’s four Ps',
          lines: [
            'Product: what you sell and who it is for',
            'Price: what you charge, and what that says',
            'Place: where and how customers can buy it',
            'Promotion: how they hear about it',
          ],
        },
      },
      { say: 'Operations does the work. It buys materials, makes the product, delivers it and checks quality. A late or wrong order is an operations problem.' },
      { say: 'Finance tracks the money. It pays bills, collects what customers owe, plans budgets and decides how to fund growth. It keeps cash from running out.' },
      { say: 'Human resources, HR, is about people. It hires, trains, pays fairly, keeps the workplace safe and legal, and works to keep good people from leaving.' },
      { say: 'There are others: sales closes deals, customer service helps afterward, IT keeps systems running, legal handles contracts.' },
      {
        say: 'A tiny business has all of them in one person. Sunniva is her own marketer, operator, finance office and HR. Know which hat you’re wearing.',
        board: {
          title: 'How an order flows',
          lines: [
            'Marketing: a customer hears of the scarves',
            'Sales: the customer orders one',
            'Operations: the scarf is made and handed over',
            'Finance: the money is collected and recorded',
            'HR: the people doing all of it are hired and kept',
          ],
        },
      },
      {
        check: {
          ask: 'A restaurant runs out of a key ingredient in the middle of dinner service, again. Which function should fix this first?',
          replies: [
            'Marketing, by promoting dishes without it',
            'Operations, by fixing how supplies are ordered and stocked',
            'HR, by hiring more cooks',
          ],
          right: 1,
          why: 'Buying and stocking is operations: the ordering rhythm, the supplier, the storage. Marketing and hiring would not put the ingredient on the shelf.',
        },
      },
      { say: 'The functions pull against each other, and that’s healthy. Marketing wants thirty colors, operations wants three, finance wants cash saved.' },
      { say: 'Marketing is judged partly by one number: how much it costs to win a customer. Divide what you spent on marketing by the new customers it brought in.' },
      {
        say: 'Here is a worked case. A shop spends $300 on ads in a month and gets 25 new customers. 300 ÷ 25 = $12 to win each one.',
        board: {
          title: 'Two numbers to know',
          lines: [
            'CAC (cost to win a customer) = marketing spend ÷ new customers',
            'Example: $300 ÷ 25 customers = $12 each',
            'Turnover % = people who left ÷ average headcount × 100',
            'Example: 3 left ÷ 10 average staff = 30%',
          ],
        },
      },
      {
        solve: {
          title: 'Cost to win a customer',
          prompt: 'Sunniva’s scarf stall spends $600 on ads in a month and wins 40 new customers. What is the customer acquisition cost for one customer?',
          answer: 15,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'CAC is marketing spend divided by the number of new customers.',
            '$600 divided by 40.',
          ],
          solution: 'CAC = marketing spend ÷ new customers = 600 ÷ 40 = $15 per customer.',
          after: 'Good. Now the question is whether a customer is worth more than $15. That is where marketing meets finance.',
        },
      },
      {
        check: {
          ask: 'A shop spends $1,000 on ads and wins 20 customers. Each customer brings $40 of gross profit in all. Is the advertising paying?',
          replies: [
            'Yes, because it brought in 20 customers',
            'Yes, because $40 is more than $20',
            'No: each customer cost $50 and returns only $40',
          ],
          right: 2,
          why: 'CAC is 1,000 ÷ 20 = $50. A customer who returns $40 of gross profit loses the shop $10. Winning customers only counts when they are worth more than they cost.',
        },
      },
      {
        solve: {
          title: 'Keeping people',
          prompt: 'A bakery had an average of 40 employees this year, and 8 people left during it, whether they quit or were let go. What is its turnover rate, in percent?',
          answer: 20,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Turnover is the number who left divided by the average headcount.',
            '8 ÷ 40 is 0.2. Multiply by 100 for a percentage.',
          ],
          solution: 'Turnover = 8 ÷ 40 = 0.20, which is 20%. One in five jobs had to be filled again, and each one costs hiring and training time.',
          after: 'Right. High turnover is expensive. Replacing someone costs recruiting, training and lost know-how.',
        },
      },
      {
        lab: {
          title: 'Whose problem is it?',
          at: 2,
          intro: 'Come up to the pitch stage. Alderic is playing a founder with four problems. Send each to the right function.',
          steps: [
            {
              do: 'Hear problem one',
              ask: 'Customers say their scarves arrive a week after promised. Which function owns this?',
              replies: ['Marketing', 'Operations', 'Finance'],
              right: 1,
              why: 'Making and delivering on time is operations: the production schedule, the supplies and the shipping.',
            },
            {
              do: 'Hear problem two',
              ask: 'Nobody under thirty has ever heard of the stall. Which function owns this?',
              replies: ['HR', 'Operations', 'Marketing'],
              right: 2,
              why: 'Getting known by the people you want to sell to is promotion, and promotion is marketing’s job.',
            },
            {
              do: 'Hear problem three',
              ask: 'The bank balance is $400 and a $900 yarn bill is due Friday. Which function owns this?',
              replies: ['Finance', 'Marketing', 'HR'],
              right: 0,
              why: 'Cash timing is finance: collecting what is owed, delaying what can wait, or arranging a short loan.',
            },
            {
              do: 'Hear problem four',
              ask: 'Helpers say schedules feel unfair, and two of them may leave. Which function owns this?',
              replies: ['Finance', 'HR', 'Marketing', 'Operations'],
              right: 1,
              why: 'Fair schedules and keeping good people are HR matters. Operations then uses the schedule, but HR designs the rules.',
            },
            {
              do: 'Listen to Alderic’s lesson',
              see: 'Alderic says: “In a small business all four are one person. Know which hat you’re wearing, because each hat wants something different from the same hour.”',
            },
          ],
          record: 'In your own words: which function would you find hardest to do yourself, and why?',
          after: 'Sorting a problem into its function is the first step to fixing it. Do it every time.',
        },
      },
      { say: 'Each function has its own scoreboard. Marketing watches cost to win a customer, operations on-time delivery, finance cash, HR turnover.' },
      { say: 'When functions stop talking, the business suffers. Marketing promises a date operations can’t meet, and the customer is the one who feels it.' },
      { pause: 'Questions on the functions or the two numbers? Next lesson we run a stall for a whole day.' },
      {
        note: {
          prompt: 'Think of a store you like. Write one thing it does for each function: marketing, operations, finance and HR.',
          example: 'A bike shop. Marketing: group rides and a flyer. Operations: its repair bench. Finance: monthly rent. HR: training its mechanics.',
        },
      },
    ],
    recap: [
      'Marketing finds customers and shapes the offer (product, price, place, promotion).',
      'Operations makes and delivers; finance manages cash and funding; HR hires, trains and keeps people.',
      'Functions pull against each other, and the owner decides the trade-offs.',
      'CAC = marketing spend ÷ new customers; turnover % = people who left ÷ average headcount × 100.',
    ],
    words: [
      { term: 'marketing', means: 'The work of finding customers and shaping an offer they want: product, price, place and promotion.' },
      { term: 'operations', means: 'The work of making the product or service and delivering it, with quality, on time.' },
      { term: 'finance', means: 'The work of managing a business’s money: paying bills, collecting cash, budgeting and funding growth.' },
      { term: 'human resources', means: 'The function that hires, trains, pays and keeps people and keeps the workplace fair and legal. Also HR.' },
      { term: 'customer acquisition cost', means: 'Marketing spend divided by the new customers it won. Also CAC.' },
      { term: 'turnover', means: 'The share of employees who leave in a period: people who left ÷ average headcount.' },
      { term: 'four Ps', means: 'Product, price, place and promotion: a checklist for marketing.' },
    ],
    homework: {
      deed: 'Interview someone who works at a small business',
      how: 'Pick a local small business: a café, a salon, a shop. Ask the owner or an employee for ten minutes. Ask: What are the hardest parts of the job? Who handles marketing, who orders supplies, who handles money, who hires? Write down which function takes the most of their time and what they would change if they had more help.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'bus101-4',
    title: 'Running a market stall for a day',
    minutes: 14,
    goals: [
      'Plan stock and price for a day of sales',
      'Build the day’s income statement from real numbers',
      'Explain why a day’s profit differs from the change in cash',
    ],
    steps: [
      {
        say: 'Welcome back, last lesson of the course. Today you run a stall for a Saturday. Everything we’ve learned shows up in the numbers.',
        board: {
          title: 'BUS 101 · A day at the stall',
          lines: [
            'Plan: how much stock, at what price',
            'Run: sell, spend, adjust',
            'Close: count the cash and the leftover stock',
            'Read: profit, margin, and what to change',
          ],
        },
      },
      { say: 'You’re selling candles. You start with $300 cash as a float. A candle costs $5 to make, and the stall is $60 for the day.' },
      { say: 'The first decision is stock. Too few and you lose sales. Too many and your cash sits on the table as wax you haven’t sold.' },
      { say: 'The second decision is price. Too low and you give away profit. Too high and customers walk. Similar candles go for $10 to $14, so you pick $12.' },
      { say: 'Third, the unexpected: a customer wants what you lack, rain comes, a neighbor undercuts you. Owners adjust, then write down what happened.' },
      {
        say: 'Let me set up the numbers you’ll meet at the stall.',
        board: {
          title: 'The stall’s numbers',
          lines: [
            'Start with $300 cash',
            'Candles: $5 each to make, price $12',
            'Stall fee $60; bags and sign $12',
            'Stock: 40 candles bought for $200',
          ],
        },
      },
      {
        check: {
          ask: 'You buy 40 candles for $200 in the morning. Which one is true that morning, before a single sale?',
          replies: [
            'Your profit is −$200 already',
            'You have spent $200, but it is inventory, not yet an expense',
            'Your revenue is $200',
          ],
          right: 1,
          why: 'Stock you bought but have not sold is an asset, inventory. It becomes COGS one candle at a time as each sells. So no profit or loss yet.',
        },
      },
      {
        lab: {
          title: 'One Saturday at the stall',
          at: 1,
          intro: 'Come over to the stalls. Sunniva is helping you run this one. Make each call, then we read the day.',
          steps: [
            {
              do: 'Plan the stock',
              ask: 'Similar stalls sold 25 to 35 candles last Saturday. How many candles do you buy?',
              replies: ['20, the safe small batch', '40, covering the top of that range', '100, because bulk is cheaper'],
              right: 1,
              why: 'Forty covers the likely high end with a small cushion. Twenty would sell out and lose sales; a hundred ties up cash in wax you may not sell.',
            },
            {
              do: 'Set the price',
              ask: 'A candle costs $5 and you charge $12. What is the gross profit on each?',
              replies: ['$5', '$7', '$12'],
              right: 1,
              why: 'Price minus cost of goods: 12 − 5 = $7 each. That $7 must pay for the stall fee and the bags first, and then it is profit.',
            },
            {
              do: 'Pay the fees and open',
              see: 'You pay the $60 stall fee and spend $12 on bags and a chalk sign. Both are operating expenses. By noon you’ve sold 16 candles, and two people walk away because you take no cards.',
            },
            {
              do: 'Close at four and count',
              see: 'You sold 30 candles, and 10 are left. The cashbox holds $388: $300 float, plus $360 of sales, minus $200 for stock, $60 for the fee and $12 for bags.',
            },
            {
              do: 'Work out net income',
              ask: 'Revenue is $360. COGS counts only the 30 candles sold. Expenses are $72. What is net income?',
              replies: ['$88', '$138', '$160'],
              right: 1,
              why: 'Revenue 360 − COGS (30 × 5 = 150) = $210 gross profit. Minus $72 of expenses = $138 net income.',
            },
            {
              do: 'Compare cash to profit',
              ask: 'Cash rose $88 (300 to 388), yet net income is $138. Where is the $50 difference?',
              replies: [
                'In the 10 unsold candles, $5 each: stock you still hold',
                'Some of the profit was lost',
                'Profit always runs $50 above cash',
              ],
              right: 0,
              why: 'You spent $200 of cash on 40 candles but only 30 became COGS. The 10 left, $50 of stock, is cash turned into wax: it counts as profit later, when it sells.',
            },
          ],
          record: 'In your own words: why can a business be profitable and still be short of cash?',
          after: 'Profit and cash are different numbers. Owners watch both, and lots of healthy businesses fail on cash alone.',
        },
      },
      { say: 'That gap between profit and cash catches new owners all the time. Growing means buying stock before you’re paid, so cash goes out first.' },
      { say: 'Now let’s read the day’s statement as a whole. Net income of $138 on revenue of $360 is a 38% net margin. Good for a stall, before paying yourself.' },
      {
        say: 'Back at the desk, let me write it out the way a real owner would keep it.',
        board: {
          title: 'The candle stall, income statement',
          lines: [
            'Revenue: 30 × $12 = $360',
            'COGS: 30 × $5 = $150',
            'Gross profit: $210 (58% margin)',
            'Operating expenses: $60 + $12 = $72',
            'Net income: $138 (38% of revenue)',
          ],
        },
      },
      {
        solve: {
          title: 'Next Saturday’s plan',
          prompt: 'Next Saturday you buy 30 candles for $150 and raise the price to $14. Fees and bags are the same $72. You sell 25 candles. What is the day’s net income?',
          answer: 153,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Revenue is candles sold times the new price. COGS is only the candles sold, at $5 each.',
            'Revenue is $350. COGS is $125. Gross profit is $225. Take off the $72.',
          ],
          solution: 'Revenue: 25 × 14 = $350. COGS: 25 × 5 = $125. Gross profit: 350 − 125 = $225. Operating expenses: $72. Net income: 225 − 72 = $153.',
          after: 'A higher price sold fewer candles and still earned $15 more. That is how owners learn what the price should be.',
        },
      },
      {
        solve: {
          title: 'Next Saturday’s cash',
          prompt: 'Same Saturday: you paid $150 for 30 candles, $72 in fees and bags, and took in $350 from sales. By how much did the cashbox change from morning to night?',
          answer: 128,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Cash in minus cash out. The $150 stock purchase counts as cash out today.',
            '350 − 150 − 72.',
          ],
          solution: 'Cash in: $350. Cash out: 150 + 72 = $222. Change in cash: 350 − 222 = $128. Net income was $153, and the $25 gap is the 5 unsold candles (5 × $5).',
          after: 'Cash was $25 under profit, the five candles left. The two numbers tie out once you account for stock.',
        },
      },
      { say: 'One more number owners watch: their own pay. If $138 took ten hours, that is $13.80 an hour before tax. Is that enough? Only you can say.' },
      {
        say: 'Here is what to watch on any stall day. Copy it down; it works for a lemonade stand and for a factory.',
        board: {
          title: 'Four things to watch',
          lines: [
            'Price × units: revenue, and how it moves with price',
            'Cost per unit: your gross margin',
            'Fixed costs: what you owe before the first sale',
            'Cash on hand: whether you can pay tomorrow’s bills',
          ],
        },
      },
      { pause: 'Questions on the statement or on cash against profit? This is the heart of the course, so ask.' },
      {
        check: {
          ask: 'Two sales a day walk away because you take no cards. A reader costs $10 a day in fees; each lost sale would earn $7 gross profit. Best call?',
          replies: [
            'Skip it: the fee is larger than any one sale',
            'Get it: $14 of lost gross profit beats a $10 fee, if the lost sales hold up',
            'Get it, because every business should accept cards',
          ],
          right: 1,
          why: 'Compare what it costs with what it earns: $14 of gross profit against a $10 cost, a $4 gain, assuming the two lost sales are typical. Owners test that with a trial week.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how the candle stall shows the difference between profit and cash.',
          look: ['inventory', 'cash', 'profit', 'unsold', 'stock'],
          model: 'The stall bought 40 candles but sold only 30. Profit counts the cost of the 30 sold, but cash already paid for all 40. The unsold 10 are stock still on the table, so cash is lower than profit until they sell.',
        },
      },
      { say: 'Next come the ENT classes, where you test ideas before building. Now you can read any small business: how it earns, who owns it, who does what.' },
    ],
    recap: [
      'Stock bought but unsold is inventory, an asset; only the candles sold become cost of goods sold.',
      'A day’s income statement: revenue, minus COGS, minus operating expenses, equals net income.',
      'Profit and cash differ: unsold stock holds cash, and profit counts only what sold.',
      'Owners test prices and choices by working through the numbers, then try the change small.',
    ],
    words: [
      { term: 'inventory', means: 'Goods a business has bought or made but not yet sold. It is an asset until each item sells.' },
      { term: 'float', means: 'The small amount of cash a seller starts the day with, for making change.' },
      { term: 'net margin', means: 'Net income divided by revenue, as a percentage.' },
      { term: 'cash flow', means: 'The actual movement of money into and out of a business over a period.' },
      { term: 'income statement', means: 'The report of revenue, costs and net income for a period of time.' },
      { term: 'gross margin', means: 'Gross profit divided by revenue, as a percentage.' },
    ],
    homework: {
      deed: 'Sell something in real life and write its income statement',
      how: 'Sell something small this week: a few items on a marketplace app, baked goods to coworkers, an hour of a skill you have. Keep every receipt. Afterward write the statement: revenue, cost of goods (what you spent on the items sold), expenses, and net income. Then write what you would price differently next time.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'bus101-5',
    title: 'Reading a statement without fooling yourself',
    minutes: 12,
    goals: [
      'Read a full month’s income statement line by line',
      'Catch the mistakes that make a profit look wrong',
      'Check a statement against its margins and last month',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. In Unit 1 you learned the ladder from revenue to net income. Now you climb it on real, messy numbers.',
        board: {
          title: 'BUS 101 · Practice: reading statements',
          lines: [
            'Read a real month, line by line',
            'Hunt the four common mistakes',
            'Check it against margins and last month',
            'Then do two on your own',
          ],
        },
      },
      {
        say: 'A real month has more lines than one candle stall. Here is a small bakery’s March. Read it from the top before we talk.',
        board: {
          title: 'The bakery’s March',
          lines: [
            'Revenue: $8,000',
            'COGS (flour, butter, sugar used): $3,200',
            'Gross profit: $4,800 (60%)',
            'Expenses: rent 1,500 · wages 1,800 · utilities 300 · ads 200',
            'Net income: 4,800 − 3,800 = $1,000 (12.5%)',
          ],
        },
      },
      { say: 'Gross margin is 60%, net margin 12.5%. The gap between them is the cost of keeping the doors open. Rent and wages take most of it.' },
      { say: 'Notice what a reader learns in ten seconds: the bakery makes money on bread, loses most of it to people and space, and keeps a thin slice.' },
      {
        say: 'Mistake one: booking everything you bought as COGS. Only the cost of what you sold belongs there. Stock still on the shelf is inventory.',
        board: {
          title: 'Four mistakes to hunt',
          lines: [
            '1. Purchases booked as COGS, not what was sold',
            '2. Leaving out a real cost (insurance, a fee)',
            '3. Counting the owner’s withdrawal as an expense',
            '4. Mixing one-time items into the usual month',
          ],
        },
      },
      { say: 'Mistake two is the quiet one: a cost you forgot. A missing insurance bill makes profit look better, until the bill arrives.' },
      { say: 'Mistake three: a sole proprietor who takes $2,000 out for personal use. That is an owner’s draw. It is not an expense, and net income does not change.' },
      {
        check: {
          ask: 'A sole proprietor’s statement shows $4,000 net income. She moves $1,500 to her personal account to pay her rent. What happens to net income?',
          replies: ['It falls to $2,500', 'It stays $4,000', 'It rises to $5,500'],
          right: 1,
          why: 'The $1,500 is an owner’s draw, money she took out. It is not a cost of doing business, so net income stays $4,000. Her business cash is lower, though.',
        },
      },
      { say: 'Mistake four: one-time items. A $3,000 oven bought in March is not a usual March cost. Note it apart, or March looks far worse than a normal month.' },
      { say: 'None of these four needs advanced math. They need a habit: read each line and ask what it is, when it happened and whether it will happen again.' },
      {
        solve: {
          title: 'The food truck’s month',
          prompt: 'A food truck had revenue of $12,500 and COGS of $4,500. Expenses: wages $3,600, fuel $700, permits and insurance $900, ads $300. What is its net income?',
          answer: 2500,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Gross profit first: revenue minus COGS. Then add up all four expense lines.',
            'Gross profit is $8,000. Expenses total $5,500.',
          ],
          solution: 'Gross profit: 12,500 − 4,500 = $8,000. Expenses: 3,600 + 700 + 900 + 300 = $5,500. Net income: 8,000 − 5,500 = $2,500.',
          after: 'Right. And 2,500 ÷ 12,500 is a 20% net margin, strong for a food truck.',
        },
      },
      {
        say: 'Now a sanity check. Compare to last month and to the margins. If gross margin drops from 40% to 34%, something in cost per item changed.',
        board: {
          title: 'Three questions for any statement',
          lines: [
            'Does it add up? Redo the ladder with a calculator',
            'Do the margins match last month’s?',
            'Is anything missing, doubled or one-time?',
          ],
        },
      },
      {
        check: {
          ask: 'A café’s gross margin was 70% last month and is 62% this month. Sales are steady. Where do you look first?',
          replies: [
            'The rent, because it is the biggest bill',
            'The cost of goods: supplier prices, waste or free drinks',
            'The owner’s salary',
          ],
          right: 1,
          why: 'Gross margin only moves when revenue per item or COGS per item moves. With steady sales, look at ingredient prices, waste and giveaways. Rent sits below gross profit.',
        },
      },
      {
        lab: {
          title: 'Find the mistake in the draft',
          at: 0,
          intro: 'Come to the demonstration table. An owner left a draft statement for her bookkeeper. Let’s check it like one.',
          steps: [
            {
              do: 'Read the draft',
              see: 'Revenue $20,000. “Cost of goods” $9,000, which is everything she bought this month. Expenses $7,000. Her draft net income is $4,000.',
            },
            {
              do: 'Ask what is on the shelf',
              see: 'Her stock count shows $2,000 of what she bought is still unsold, sitting in the back room.',
            },
            {
              do: 'Correct the COGS',
              ask: 'What is the true cost of goods sold?',
              replies: ['$9,000', '$7,000', '$11,000'],
              right: 1,
              why: '9,000 bought, minus 2,000 still unsold, leaves 7,000 of goods that actually sold. That is COGS.',
            },
            {
              do: 'Find the true net income',
              ask: 'Revenue $20,000, COGS $7,000, expenses $7,000. What is net income?',
              replies: ['$4,000', '$6,000', '$13,000'],
              right: 1,
              why: '20,000 − 7,000 = 13,000 gross profit. Minus 7,000 expenses is $6,000. The draft hid $2,000 of profit by treating inventory as spent.',
            },
          ],
          record: 'In your own words: what is the quickest way to spot an inventory mistake in a statement?',
          after: 'That fix is a real bookkeeping task. Treating stock as a cost makes a business look worse than it is.',
        },
      },
      { say: 'Your turn, on your own. Same ladder, different shop. Take your time and write each line down before you type.' },
      { say: 'Real bookkeepers do exactly this: they redo the arithmetic from the receipts, because a statement is only as good as the numbers under it.' },
      {
        solve: {
          title: 'A bike shop’s month',
          prompt: 'A bike shop sold $30,000 of bikes and parts. The bikes and parts sold cost it $18,000. Rent, wages and utilities were $9,000. What is its net margin, in percent?',
          answer: 10,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Net income is revenue minus COGS minus expenses. Net margin is net income divided by revenue.',
            'Net income is 30,000 − 18,000 − 9,000 = 3,000. Divide by 30,000.',
          ],
          solution: 'Net income: 30,000 − 18,000 − 9,000 = $3,000. Net margin: 3,000 ÷ 30,000 = 0.10, so 10%.',
          after: 'Good. Ten cents of every sales dollar stays. Real small businesses often net between 5% and 15%.',
        },
      },
      { pause: 'Any questions about the four mistakes or the three questions? Ask now, before you try this on a real statement for homework.' },
      {
        note: {
          prompt: 'Write the three questions you will ask of any income statement, in your own words, and the one mistake you think you would miss most easily.',
          example: 'Does it add up? Do the margins match last month? Is anything missing or one-time? I might forget the one-time costs.',
        },
      },
    ],
    recap: [
      'Only the cost of items sold is COGS; unsold stock stays inventory until it sells.',
      'An owner’s draw is not an expense: it does not change net income, but it lowers cash.',
      'Hunt four mistakes: purchases as COGS, forgotten costs, draws as expenses, and one-time items mixed in.',
      'Sanity-check any statement: redo the ladder, compare the margins to last month, and look for what is missing.',
    ],
    words: [
      { term: 'owner’s draw', means: 'Money a sole proprietor or partner takes out of the business for personal use. It is not an expense.' },
      { term: 'one-time item', means: 'A cost or sale that will not repeat, like a big equipment purchase, noted separately from the usual month.' },
      { term: 'sanity check', means: 'A quick test that tells you whether a number is believable before you rely on it.' },
      { term: 'bookkeeper', means: 'A person who records a business’s sales, costs and payments so its statements are right.' },
    ],
    homework: {
      deed: 'Check a real income statement for the four mistakes',
      how: '1. Find a real income statement: a small business’s published numbers, a public company’s annual report (search a company’s “investor relations” page), or your own sales from lesson 4’s homework. 2. Redo the ladder on paper: revenue, COGS, gross profit, expenses, net income. 3. Compute gross margin and net margin. 4. Write one line each: is anything missing, one-time or mixed up? Keep the page.',
      link: 'https://www.sec.gov/search-filings',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'bus101-6',
    title: 'Pricing: what a price change really does',
    minutes: 13,
    goals: [
      'Find how many units a target profit needs',
      'Work out how many more sales a discount must win',
      'Judge whether a price rise can lose some customers and still pay',
    ],
    steps: [
      {
        say: 'Welcome back. Price is the lever owners touch most and understand least. Today we put numbers on what a price change really does.',
        board: {
          title: 'BUS 101 · Pricing with numbers',
          lines: [
            'Contribution margin: what each sale leaves',
            'Units needed for a target profit',
            'What a discount must win back',
            'What a price rise can afford to lose',
          ],
        },
      },
      {
        say: 'Start with one idea from Unit 1, given its working name. What each sale leaves after its own variable cost is the contribution margin.',
        board: {
          title: 'Contribution margin',
          lines: [
            'Contribution margin = price − variable cost per unit',
            'Candle: $12 − $5 = $7 each',
            'Break-even units = fixed costs ÷ margin',
            'Target units = (fixed + target profit) ÷ margin',
          ],
        },
      },
      { say: 'Say the candle stall wants $200 net profit. Fixed costs are $72. Add them: $272 must come from the $7 left on each candle.' },
      { say: '272 ÷ 7 is 38.86. You can’t sell 0.86 of a candle, so you round up to 39. At 38 you would still be $6 short of the goal.' },
      {
        solve: {
          title: 'Units for a profit goal',
          prompt: 'A scarf stall pays $50 for its booth. Each scarf sells for $20 and costs $8 in yarn. How many scarves must it sell to earn $150 net income?',
          answer: 17,
          tolerance: 0,
          unit: 'scarves',
          hints: [
            'Margin per scarf is price minus yarn. Add the fixed fee and the goal, then divide.',
            'Margin is $12. Fixed plus goal is $200. 200 ÷ 12 is 16.67, so round up.',
          ],
          solution: 'Margin: 20 − 8 = $12. Needed: (50 + 150) ÷ 12 = 16.67. Round up to 17 scarves.',
          after: 'Seventeen. Sixteen would leave her $8 short of the goal.',
        },
      },
      { say: 'Now discounts. A sale feels like a gift to customers, but it cuts your margin, and a smaller margin needs far more units to make the same money.' },
      {
        say: 'Take the candle at 20% off. $12 becomes $9.60, and the margin falls from $7 to $4.60. That is a drop of more than a third.',
        board: {
          title: 'What a 20% discount costs',
          lines: [
            'Old: 30 candles × $7 = $210 gross profit',
            'New margin: $9.60 − $5 = $4.60 each',
            'To match $210: 210 ÷ 4.60 = 45.65, so 46 candles',
            '46 is about half again as many as 30',
          ],
        },
      },
      {
        check: {
          ask: 'A $10 item costs $6 to make; you sell 100 a week. If you cut the price to $8, how many must you sell to earn the same gross profit?',
          replies: ['120', '150', '200', '250'],
          right: 2,
          why: 'Old margin is $4, so 100 × 4 = $400. The new margin is $8 − $6 = $2. 400 ÷ 2 = 200. The cut halves the margin, so you must double your sales.',
        },
      },
      { say: 'Raising price runs the other way. A higher margin means you can lose some customers and still make the same money. The question is how many.' },
      {
        say: 'Back to the scarf. At $20 she sold 14 and kept $168. At $24 the margin is $16, and 168 ÷ 16 is 10.5. Sell 11 and she is ahead.',
        board: {
          title: 'What a price rise can afford to lose',
          lines: [
            'Old: 14 scarves × $12 margin = $168',
            'New price $24: margin $16',
            '168 ÷ 16 = 10.5, so 11 scarves match it',
            'She can lose 3 of 14 buyers and still break even',
          ],
        },
      },
      {
        solve: {
          title: 'How many to keep the same profit',
          prompt: 'A candle sells for $12 and costs $5; you sell 30 a day. If you cut the price to $10, how many must you sell to earn the same gross profit as before?',
          answer: 42,
          tolerance: 0,
          unit: 'candles',
          hints: [
            'Old gross profit is 30 times the old margin. The new margin is the new price minus $5.',
            'Old: 30 × 7 = 210. New margin is $5. 210 ÷ 5.',
          ],
          solution: 'Old gross profit: 30 × (12 − 5) = $210. New margin: 10 − 5 = $5. Units needed: 210 ÷ 5 = 42 candles, 12 more than before.',
          after: 'A $2 cut means 40% more sales just to stand still. Discounts are expensive.',
        },
      },
      { say: 'Two ways to set a price. Cost-plus adds a markup to your cost. Market pricing looks at what customers pay for something like yours.' },
      { say: 'Most owners use both: cost sets the floor, since below it you lose money, and the market sets the ceiling, since above it customers walk.' },
      {
        check: {
          ask: 'An item sells for $20 and costs $12. The price rises to $24. How many of 100 buyers can leave and still match the old gross profit?',
          replies: ['About 33', 'About 20', 'About 8', 'About 50'],
          right: 0,
          why: 'Old: 100 × $8 = $800. New margin is $12, and 800 ÷ 12 is 66.7. So up to about 33 of 100 buyers can leave before profit falls below the old.',
        },
      },
      {
        lab: {
          title: 'Sunniva tests a higher price',
          at: 1,
          intro: 'Come over to the stalls. Sunniva wants to try $24 for the scarves this Saturday. Let’s watch the numbers.',
          steps: [
            {
              do: 'Post the new price',
              see: 'She marks the scarves $24. By lunch five have sold, and two people say it’s a lot for a scarf.',
            },
            {
              do: 'Find the new margin',
              ask: 'At $24 and $8 of yarn, what does each scarf leave?',
              replies: ['$16', '$12', '$24'],
              right: 0,
              why: 'Price minus variable cost: 24 − 8 = $16. A $4 higher price adds $4 to every sale, since the yarn cost has not moved.',
            },
            {
              do: 'Close the day',
              see: 'She sold 11 scarves at $24. Her yarn bill for the day is $88 and the booth fee is still $50.',
            },
            {
              do: 'Compare gross profit',
              ask: 'Eleven scarves at a $16 margin is $176. Last Saturday’s was $168. What else changed?',
              replies: [
                'She made and sold three fewer scarves for slightly more profit',
                'Nothing: the days are the same',
                'She lost money on the day',
              ],
              right: 0,
              why: 'Fourteen scarves became eleven, so she knitted less and kept more. A price test shows both the profit and the work.',
            },
          ],
          record: 'In your own words: why did a higher price work for Sunniva, and what might go wrong if she went to $40?',
          after: 'That is how real price tests go: small step, count the units, compare the profit.',
        },
      },
      { say: 'Pricing is also a message. A very low price can suggest poor quality, and a high one can suggest the best. Test, then decide on purpose.' },
      { say: 'A final warning. These numbers hold only if the costs stay fixed. A higher price can lower what customers think of you, so watch repeat sales.' },
      { pause: 'Questions about margins, discounts or how many units to match a profit? Ask now, because this arithmetic is used in every shop.' },
      {
        note: {
          prompt: 'Pick something you buy often. Guess what it costs the seller to make and what the margin is. What discount would the seller have to avoid?',
          example: 'A $5 coffee costs maybe $1.50 to make. A 20% discount leaves $2.50, so the shop would need 40% more coffees to match.',
        },
      },
    ],
    recap: [
      'Contribution margin is price minus variable cost; every unit past break-even adds that much profit.',
      'Target units = (fixed costs + target profit) ÷ margin, rounded up.',
      'A discount cuts the margin, so it must win a lot more sales to earn the same gross profit.',
      'A price rise can lose some buyers and still pay: divide the old gross profit by the new margin to find how many.',
    ],
    words: [
      { term: 'contribution margin', means: 'The price of one unit minus its variable cost: what each sale leaves to pay fixed costs and profit.' },
      { term: 'target profit', means: 'The profit you decide a day, month or year of selling should earn.' },
      { term: 'markup', means: 'The amount added to a cost to get a price. Cost-plus pricing sets price this way.' },
      { term: 'market pricing', means: 'Setting a price from what customers already pay for similar things.' },
      { term: 'discount', means: 'A cut from the usual price, which lowers the margin on every unit sold.' },
    ],
    homework: {
      deed: 'Price-check one product and compute a profit-goal table',
      how: '1. Pick a small product or service you could sell. 2. Write its price, variable cost per unit and any fixed cost. 3. Compute the contribution margin and the units needed for a $50 profit. 4. Compute the units needed to earn the same gross profit at a 10% discount. 5. Look up what three similar sellers charge and note whether your price sits above, near or below. Keep the page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'bus101-7',
    title: 'Cash in, cash out: a four-week forecast',
    minutes: 12,
    goals: [
      'Build a four-week cash forecast from known bills and sales',
      'Find the week when cash runs lowest',
      'Choose a fix when cash is short',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson 4 showed that profit and cash differ. Today you plan for it: a forecast that tells you when money will be short.',
        board: {
          title: 'BUS 101 · The cash forecast',
          lines: [
            'Profit is a result. Cash is what pays the bills',
            'A forecast: opening + cash in − cash out',
            'Timing is the whole problem',
            'Find the low week before it finds you',
          ],
        },
      },
      { say: 'Many businesses with a profit still fail, because they run out of cash. The bill is due Friday, and the customer’s money comes next month.' },
      { say: 'So the owner’s habit is to look forward. Not “did we make money?” but “will we have enough on each day a bill falls due?”' },
      {
        say: 'A cash forecast is a table. Each week: money you start with, plus money coming in, minus money going out, equals money you end with.',
        board: {
          title: 'Sunniva’s four weeks',
          lines: [
            'Wk 1: start 400 + in 300 − out 250 = 450',
            'Wk 2: start 450 + in 250 − out 180 = 520',
            'Wk 3: start 520 + in 100 − out 600 = 20',
            'Wk 4: start 20 + in 350 − out 200 = 170',
          ],
        },
      },
      { say: 'Look at week 3. A market-license renewal of $400 lands in the same week as yarn and the booth fee, and the sales that week are slow.' },
      { say: 'She ends the month fine, with $170. But cash falls to $20 in week 3. If a yarn bill came a day early, she could not pay it.' },
      {
        check: {
          ask: 'A shop shows a $5,000 profit this month yet cannot pay a $3,000 supplier bill today. What is the likeliest cause?',
          replies: [
            'The statement is wrong',
            'Cash is tied up in unpaid customer invoices or unsold stock',
            'Profit is never real money',
          ],
          right: 1,
          why: 'Profit counts a sale when it is made. Cash arrives when the customer pays, and stock bought with cash sits unsold. A forecast shows the timing gap.',
        },
      },
      {
        solve: {
          title: 'Two weeks of cash',
          prompt: 'A stall starts with $250. Week 1: $400 comes in and $300 goes out. Week 2: $150 comes in and $420 goes out. How much cash is left at the end of week 2?',
          answer: 80,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Do one week at a time: start plus in minus out gives the next week’s start.',
            'Week 1 ends at $350. Then 350 + 150 − 420.',
          ],
          solution: 'Week 1: 250 + 400 − 300 = $350. Week 2: 350 + 150 − 420 = $80.',
          after: 'Eighty dollars. Any surprise bill over $80 in week 3 would have put her short.',
        },
      },
      { say: 'Customers who pay later are the common trap. An invoice on “net 30” terms means the money arrives 30 days after you send it.' },
      { say: 'Suppliers do the same to you, which helps. If a supplier gives you 30 days to pay, you keep that cash a month. Timing cuts both ways.' },
      {
        say: 'Say you sell $900 of goods on Friday, on 30-day terms. You paid $500 for supplies at once and owe $200 in rent next week.',
        board: {
          title: 'Sold today, paid in 30 days',
          lines: [
            'Opening cash: $600',
            'Sale of $900 on net-30: no cash for a month',
            'Supplies paid now: −$500',
            'Rent due next week: −$200',
          ],
        },
      },
      {
        solve: {
          title: 'The cash gap',
          prompt: 'You start with $600 cash. You pay $500 for supplies and $200 rent next week. Your $900 invoice is not paid for 30 days. How many dollars short are you?',
          answer: 100,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add what you must pay, then compare it to the cash you hold.',
            '500 + 200 is $700, and you hold $600.',
          ],
          solution: 'Cash out: 500 + 200 = $700. Cash held: $600. Shortfall: 700 − 600 = $100, even though a $900 sale is on its way.',
          after: 'A hundred short, on a profitable week. That gap is why owners forecast.',
        },
      },
      { say: 'When the forecast shows a shortfall, you have levers. Ask for a deposit, invoice sooner, ask a supplier for more time, or trim a bill.' },
      {
        check: {
          ask: 'Your forecast shows you $300 short in week 3. Which is the best first fix?',
          replies: [
            'Ask the week-3 customer to pay a deposit when they order',
            'Hope sales are better',
            'Skip the forecast next month',
          ],
          right: 0,
          why: 'A deposit brings cash in sooner without borrowing. Hope is not a plan, and skipping the forecast hides the gap rather than closing it.',
        },
      },
      { say: 'Many advisers suggest keeping a cushion of about a month of fixed bills in the account, so one slow week or one early bill does not break you.' },
      {
        say: 'Here is the whole forecast habit in a short list. Copy it, because it works for a stall, a salon or a household.',
        board: {
          title: 'The forecast habit',
          lines: [
            'List every known bill by its due date',
            'List the money you expect, by the day it will arrive',
            'Compute the week-end cash, week by week',
            'Circle the lowest week and plan for it',
          ],
        },
      },
      { pause: 'Questions about the forecast table or the fixes? Ask now. For homework you will build one for a real month of your own.' },
      {
        explain: {
          ask: 'Explain in your own words why a business with a profit can still run out of cash, and one thing an owner can do about it.',
          look: ['cash', 'timing', 'invoice', 'inventory', 'deposit'],
          model: 'Profit counts a sale when it happens, but cash comes in when the customer pays, and stock bought up front ties cash up. A forecast shows the weeks when cash is low, and a deposit or a longer bill date can close the gap.',
        },
      },
    ],
    recap: [
      'Profit and cash are different: cash pays the bills, and timing decides when it is there.',
      'A forecast, week by week: opening cash plus cash in minus cash out equals closing cash.',
      'Look for the lowest week, since a bill landing early can break a business that is profitable.',
      'Fix a shortfall with deposits, faster invoicing, longer supplier terms or trimmed bills, and keep a cushion.',
    ],
    words: [
      { term: 'cash forecast', means: 'A week-by-week table of the cash a business expects to receive and pay, showing what is left each week.' },
      { term: 'invoice', means: 'A bill a business sends a customer for goods or services, with an amount and a due date.' },
      { term: 'net 30', means: 'Invoice terms meaning payment is due 30 days after the invoice date.' },
      { term: 'deposit', means: 'Money a customer pays in advance, before the goods or service are delivered.' },
      { term: 'cushion', means: 'A reserve of cash kept for bad weeks, such as a month of fixed bills.' },
    ],
    homework: {
      deed: 'Build a four-week cash forecast for your own money',
      how: '1. Open a spreadsheet or use paper. 2. Write your cash on hand today. 3. For each of the next four weeks list the money you expect in (pay, sales, gifts) and the money you must pay (rent, phone, food, one bigger bill). 4. Compute each week’s closing cash. 5. Circle the lowest week and write one thing you would do if it ran short. Keep the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'bus101-8',
    title: 'Is a customer worth winning?',
    minutes: 12,
    goals: [
      'Compare what a customer costs to win with what the customer returns',
      'Find how many orders pay back the cost of winning one',
      'Judge a marketing test from its numbers',
    ],
    steps: [
      {
        say: 'Welcome back, last lesson of Practice. In lesson 3 you met the cost to win a customer. Now the harder question: was the customer worth it?',
        board: {
          title: 'BUS 101 · Is the customer worth it?',
          lines: [
            'CAC: what it costs to win a customer',
            'Gross profit per order, and orders per customer',
            'Payback: orders to cover the CAC',
            'Test small before you spend big',
          ],
        },
      },
      { say: 'Winning a customer is only half the story. A customer who costs $50 to win and returns $40 loses money. One who returns $300 is a bargain.' },
      {
        say: 'Take a cleaning service. It spends $60 to win a customer. The first job earns $120 of revenue and $70 of gross profit.',
        board: {
          title: 'A cleaning service’s customer',
          lines: [
            'CAC: $60 to win one customer',
            'Gross profit on each job: $70',
            'An average customer books 5 jobs in all',
            'Lifetime gross profit: 5 × $70 = $350',
            'Return per $1 spent: 350 ÷ 60 = about $5.80',
          ],
        },
      },
      { say: 'The first job alone pays back the $60, since $70 is more. Every job after that is gain. Many businesses lose a little on the first order on purpose.' },
      { say: 'That is why gyms give a free month and apps give a free trial. They are betting that the customer will stay long enough to pay it back.' },
      { say: 'The numbers use gross profit, not revenue. Revenue ignores what it cost to do the job. Always compare cost to win with what is left after costs.' },
      {
        say: 'One more number is worth knowing: how long customers stay. If a quarter of them leave each year, the average life of a customer is short.',
        board: {
          title: 'What decides a customer’s value',
          lines: [
            'Gross profit on each order',
            'How many orders they place',
            'How long they stay before leaving',
            'How much it cost to win them',
          ],
        },
      },
      {
        check: {
          ask: 'Which change makes the average customer more valuable without raising your prices?',
          replies: [
            'Getting customers to order a second time more often',
            'Printing bigger flyers',
            'Counting clicks as customers',
            'Adding more fixed costs',
          ],
          right: 0,
          why: 'More orders per customer raises lifetime gross profit at the same price. Bigger flyers raise the cost to win, and clicks or fixed costs do not add value.',
        },
      },
      {
        check: {
          ask: 'A customer costs $80 to win and orders once, for $200 of revenue with $60 of gross profit. Did winning this customer pay?',
          replies: [
            'Yes, because $200 is more than $80',
            'No: $60 of gross profit is less than the $80 spent',
            'Yes, any sale pays',
          ],
          right: 1,
          why: 'Revenue is not the return. The customer left $60 of gross profit against $80 spent to win them, a $20 loss unless they order again.',
        },
      },
      {
        solve: {
          title: 'Net gain per customer',
          prompt: 'A shop spends $900 on ads and wins 15 customers. Each customer earns $40 of gross profit per order and orders 3 times. What is the net gain per customer?',
          answer: 60,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'CAC first: spend divided by customers. Then lifetime gross profit: profit per order times orders.',
            'CAC is $60. Lifetime gross profit is 3 × 40 = $120.',
          ],
          solution: 'CAC: 900 ÷ 15 = $60. Lifetime gross profit: 3 × 40 = $120. Net gain: 120 − 60 = $60 per customer.',
          after: 'Sixty dollars a customer. That ad money is working. Repeat orders are what made it pay.',
        },
      },
      { say: 'Payback is a second way to see it: how many orders does it take to earn back the cost of winning one? Divide CAC by profit per order.' },
      {
        solve: {
          title: 'Payback',
          prompt: 'A box service pays $75 to win each customer and earns $25 of gross profit per box. How many boxes must a customer buy to pay back the $75?',
          answer: 3,
          tolerance: 0,
          unit: 'boxes',
          hints: [
            'Divide the cost to win by the profit per order.',
            '75 ÷ 25.',
          ],
          solution: 'Payback = CAC ÷ profit per order = 75 ÷ 25 = 3 boxes.',
          after: 'Three boxes. If most customers stop at two, this business is losing money on every one it wins.',
        },
      },
      {
        say: 'Test small before spending big. Run the ad or flyer at a small scale, count real customers and see what they do, then scale what works.',
        board: {
          title: 'A small marketing test',
          lines: [
            'Spend a small, fixed amount on one channel',
            'Count the customers it brought, not the clicks',
            'Count how many came back a second time',
            'Compare: total gross profit vs the spend',
            'Scale it only if it paid',
          ],
        },
      },
      {
        lab: {
          title: 'Sunniva’s flyer test',
          at: 1,
          intro: 'Come over to the stalls. Sunniva tried 100 flyers around the market. Let’s read the numbers like owners.',
          steps: [
            {
              do: 'Read the spend',
              see: 'The flyers cost $60 to print. They brought four new customers, each of whom bought one scarf at $20. Each scarf leaves $12 of gross profit.',
            },
            {
              do: 'Work out the cost to win',
              ask: 'What is her cost to win a customer?',
              replies: ['$60', '$15', '$12'],
              right: 1,
              why: 'CAC is spend divided by new customers: 60 ÷ 4 = $15 each.',
            },
            {
              do: 'Check the first order',
              ask: 'Each first scarf leaves $12. Against a $15 CAC, how did the first orders do?',
              replies: ['Each lost $3', 'Each earned $12', 'Each broke even'],
              right: 0,
              why: 'A $12 return against $15 spent loses $3 per customer on the first order. Four customers lost $12 in all.',
            },
            {
              do: 'Count the repeat buyers',
              see: 'Two of the four came back a month later for a second scarf.',
            },
            {
              do: 'Judge the test',
              ask: 'Four first scarves and two more: six scarves at $12 is $72 against $60 spent. Was the test worth repeating?',
              replies: [
                'Yes, a small gain, and worth running again to confirm',
                'No: the first orders lost money',
                'Yes, because she sold six scarves',
              ],
              right: 0,
              why: 'Total gross profit $72 beats the $60 spend by $12, so it paid. With only four customers one test proves little, so she should run it again.',
            },
          ],
          record: 'In your own words: why did the flyers lose money on the first scarf and still pay in the end?',
          after: 'That is the logic of customer value: judge the whole relationship, then test again.',
        },
      },
      { say: 'Free trials and first-order discounts are all bets on payback. The owner who knows the payback number can make that bet with open eyes.' },
      { say: 'A warning on small samples. Four customers is a hint, not a proof. Repeat the test before you bet the stall on it.' },
      { say: 'Also beware of counting clicks, likes or visits as customers. A customer is someone who paid. Everything else is interest, and interest is not money.' },
      { pause: 'Questions about cost to win a customer, payback or testing small? Ask now. Unit 3 takes these tools onto the job.' },
      {
        note: {
          prompt: 'Think of a business that tries to win you, like an app, a gym or a store. Why might it be willing to lose money on your first purchase?',
          example: 'A gym gives a free month. It expects me to stay for a year, so the free month is its cost to win me.',
        },
      },
    ],
    recap: [
      'Compare the cost to win a customer with the gross profit the customer returns, not their revenue.',
      'Lifetime gross profit = profit per order × orders per customer; net gain subtracts the CAC.',
      'Payback in orders = cost to win a customer ÷ gross profit per order.',
      'Test marketing small, count real customers and repeat buyers, and scale only what paid.',
    ],
    words: [
      { term: 'lifetime gross profit', means: 'The total gross profit a customer brings over all the orders they place with a business.' },
      { term: 'payback', means: 'How many orders, or how much time, it takes for a customer to earn back what it cost to win them.' },
      { term: 'repeat customer', means: 'A customer who buys again after the first purchase.' },
      { term: 'channel', means: 'A way of reaching customers, such as flyers, a website, social media or a stall.' },
    ],
    homework: {
      deed: 'Work out what a customer is worth for a business you know',
      how: '1. Pick a business you buy from, or one you could start. 2. Estimate what one order earns after costs (gross profit). 3. Estimate how many orders an average customer places in a year. 4. Guess what the business spends to win a customer, or imagine a $20 flyer budget for your own idea (spend nothing yet). 5. Compute lifetime gross profit minus the cost to win, and the payback in orders. Write two sentences on whether winning the customer is worth it.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'bus101-9',
    title: 'The owner’s monthly numbers in a spreadsheet',
    minutes: 13,
    goals: [
      'Set up a monthly income statement in a spreadsheet with formulas',
      'Check the sheet against the bank statement and receipts',
      'Send the month’s numbers to a bookkeeper in a short message',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. From here each lesson is a real case, done with the tools people use at work. Today the tool is a spreadsheet.',
        board: {
          title: 'BUS 101 · On the job: the monthly numbers',
          lines: [
            'Case: Dana’s dog-walking and pet-sitting business',
            'Tool: Excel or Google Sheets',
            'Task: her month on one page',
            'Result: a short message to her bookkeeper',
          ],
        },
      },
      { say: 'Dana walks dogs and sits pets as a sole proprietor, with one part-time helper. At the end of each month she needs to know: did I make money?' },
      { say: 'Owners do this in a spreadsheet. Excel and Google Sheets work alike here: rows for items, a column for amounts, formulas for totals.' },
      {
        say: 'Set it up in the shape of the ladder. Revenue at the top, then direct costs, gross profit, expenses, and net income at the bottom.',
        board: {
          title: 'Dana’s March, in a sheet',
          lines: [
            'Walks 62 × $20 = 1,240 · Sitting 8 nights × $45 = 360',
            'Revenue: 1,600',
            'Direct costs: helper 320 + treats and supplies 80 = 400',
            'Gross profit: 1,200 (75%)',
            'Expenses 325 · Net income 875',
          ],
        },
      },
      { say: 'Direct costs are what it took to do the jobs: her helper’s pay and supplies. A service has no inventory, but it still has costs tied to each job.' },
      { say: 'Her expenses are the rest: fuel $150, insurance $60, a scheduling app $25 and ads $90. That adds to $325.' },
      {
        say: 'Never type a total. Make the sheet calculate it. Then if one number changes, every total follows, and you cannot forget to update one.',
        board: {
          title: 'Formulas worth knowing',
          lines: [
            'Total a column: =SUM(B2:B3)',
            'Subtract: =B4-B5 (revenue minus direct costs)',
            'A percent: =B6/B4 (gross profit ÷ revenue)',
            'Copy a formula down or across; the cells shift',
          ],
        },
      },
      {
        check: {
          ask: 'Dana types the revenue total by hand as 1,600. A client pays an extra $45 for a late-night sit, which she adds as a new row. What happens?',
          replies: [
            'The total updates by itself, since it is a formula',
            'The total stays 1,600, so her net income is wrong',
            'The sheet refuses the new row',
          ],
          right: 1,
          why: 'A typed total does not move when rows change. That is exactly why owners use =SUM. A formula keeps every total honest as the month changes.',
        },
      },
      {
        solve: {
          title: 'Dana’s net income',
          prompt: 'Dana’s March: revenue $1,600, direct costs $400 (helper and supplies), expenses $325 (fuel, insurance, app, ads). What is her net income for the month?',
          answer: 875,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Gross profit is revenue minus direct costs. Then take off the expenses.',
            '1,600 − 400 is 1,200. Then 1,200 − 325.',
          ],
          solution: 'Gross profit: 1,600 − 400 = $1,200. Net income: 1,200 − 325 = $875.',
          after: 'Yes, $875. A sheet with those three lines is a real small-business income statement.',
        },
      },
      { say: 'A sheet is only as good as what goes in it. Every number should trace to a receipt, an invoice or a bank line. If you cannot trace it, flag it.' },
      {
        say: 'Once a month, reconcile. That means comparing your sheet with the bank statement and checking that the two tell the same story.',
        board: {
          title: 'Reconcile in four steps',
          lines: [
            'Open the bank statement for the month',
            'Match every deposit to a sale in the sheet',
            'Match every withdrawal to an expense or a draw',
            'List what does not match, and chase each one',
          ],
        },
      },
      {
        check: {
          ask: 'Dana’s sheet shows $1,600 of revenue, but the bank shows $1,540 of deposits. A client paid $60 in cash that Dana kept. How does she handle it?',
          replies: [
            'Leave it out, since it is only $60',
            'Keep it in revenue and note that $60 was cash she kept, so the bank is $60 lower',
            'Delete the sale from the sheet',
          ],
          right: 1,
          why: 'Cash is income too. The sheet should show the full $1,600, with a note that explains the $60 gap to the bank. A gap you can explain is not a mistake.',
        },
      },
      { say: 'Do this on a schedule. The first week of each month is enough: close the last month, reconcile it, and only then look at the next.' },
      { say: 'Keep receipts. A photo of each one, in a folder named for the month, is enough for most owners. It also helps if the tax office ever asks.' },
      {
        say: 'The last step is telling someone: a partner, a bookkeeper or a lender. A good message is short and has the numbers up front.',
        board: {
          title: 'A good handoff message',
          lines: [
            'Open with the month and its two key numbers',
            'Name anything unusual or unfinished',
            'Say what you need, and by when',
            'Attach the sheet; keep the message short',
          ],
        },
      },
      {
        code: {
          title: 'Email the month to your bookkeeper',
          kind: 'write',
          prompt: 'Write a short email to Sam, Dana’s bookkeeper. Give March’s revenue ($1,600) and net income ($875), and ask Sam to check one thing against the bank statement.',
          starter: 'Hi Sam, numbers attached.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Gives the revenue, $1,600', uses: '1,600' },
            { name: 'Gives the net income, $875', uses: '875' },
            { name: 'Asks Sam to check against the bank or receipts', uses: 'bank statement|receipts', flags: 'i' },
            { name: 'Three to eight sentences', sentences: [3, 8] },
          ],
          hints: [
            'Open with the month and the two numbers. Then say what you want Sam to check.',
            'Try: Revenue was $1,600 and net income $875. Could you check the ads against the bank statement?',
          ],
          solution: 'Hi Sam,\n\nHere is Dana’s month. Revenue was $1,600 and net income was $875 after $400 of direct costs and $325 of expenses. The sheet is attached with every line. Could you check the $90 of ads against the bank statement, because I think one charge is missing? I have kept the receipts for the rest.\n\nThanks,\nDana',
          review: 'A good handoff gives the two key numbers first, names one specific thing to check, and is short enough to read in a minute.',
          after: 'That is a message a bookkeeper can act on at once. Numbers first, one clear ask.',
        },
      },
      {
        solve: {
          title: 'Three months, one average',
          prompt: 'Dana’s net income was $875 in March, $640 in April and $1,010 in May. What is her average monthly net income, to the nearest cent?',
          answer: 841.67,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Add the three months, then divide by three.',
            '875 + 640 + 1,010 is 2,525.',
          ],
          solution: 'Total: 875 + 640 + 1,010 = $2,525. Average: 2,525 ÷ 3 = $841.67.',
          after: 'About $842 a month. Averages smooth out a slow month, which is what you need to plan.',
        },
      },
      { pause: 'Questions on the sheet, the reconcile or the message? Ask now. Your homework is to build this sheet for something real.' },
      {
        note: {
          prompt: 'Write the four steps of a reconcile in your own words, and one reason a gap between the sheet and the bank might not be a mistake.',
          example: 'Open the bank statement, match deposits, match withdrawals, chase what is left. A gap could be cash I kept.',
        },
      },
    ],
    recap: [
      'A monthly sheet follows the ladder: revenue, direct costs, gross profit, expenses, net income.',
      'Let formulas like =SUM do the totals, so every total follows when a number changes.',
      'Reconcile each month: match the sheet to the bank statement and receipts, and chase every gap.',
      'Send numbers in a short message: the month and key numbers first, anything unusual, and one clear ask.',
    ],
    words: [
      { term: 'spreadsheet', means: 'A grid of rows and columns, in Excel or Google Sheets, that calculates with formulas.' },
      { term: 'formula', means: 'A rule in a spreadsheet cell that calculates from other cells, such as =SUM(B2:B3).' },
      { term: 'direct costs', means: 'The costs tied to doing the jobs or making the items sold, such as a helper’s pay and supplies.' },
      { term: 'reconcile', means: 'To compare your own records with the bank’s and explain every difference.' },
      { term: 'receipt', means: 'Proof of a payment, kept to back up an expense.' },
    ],
    homework: {
      deed: 'Build a one-month income statement sheet from your real money',
      how: '1. Open Google Sheets (free with a Google account) or Excel. 2. Choose a month and one real source of money: a side job, selling things, or your allowance and spending as a practice run. 3. List revenue, direct costs and expenses, with =SUM totals and a net income formula. 4. Check each number against a receipt or bank line and write a note on any gap. 5. Write a three-sentence message to a friend or partner giving the key numbers. Keep the sheet.',
      link: 'https://workspace.google.com/products/sheets/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'bus101-10',
    title: 'Starting legally: EIN, bank account and taxes',
    minutes: 13,
    goals: [
      'List the first paperwork steps for a one-person business in the U.S.',
      'Work out sales tax on a sale and what a business owes the state',
      'Estimate the self-employment tax on a year’s profit',
    ],
    steps: [
      {
        say: 'Welcome back. Today is paperwork, the part that scares new owners most. It is a short list, and each item has a reason.',
        board: {
          title: 'BUS 101 · Starting legally',
          lines: [
            'Case: Priya starts a bike repair side business',
            'Tools: IRS forms, a bank account, a seller’s permit',
            'Task: the first steps, in order',
            'This lesson is U.S. practice; check your state',
          ],
        },
      },
      { say: 'Priya fixes bikes for neighbors and wants to sell a few used parts. She is a sole proprietor, so there is no company to form. Where does she begin?' },
      { say: 'First, a plain check: does her city or county want a business license, and does her state want her to register a business name?' },
      { say: 'Some places also ask you to register a business name, called a DBA, short for doing business as. It is usually a small fee.' },
      { say: 'Rules vary a lot by place. Search your city or county website, or ask a Small Business Development Center. Many are free, and the SBA lists them.' },
      {
        say: 'Second, an EIN. That is an Employer Identification Number, like a Social Security number for a business. The IRS issues it free, and online.',
        board: {
          title: 'The first steps',
          lines: [
            '1. Check local license and name rules',
            '2. Get an EIN from the IRS (free at irs.gov)',
            '3. Open a separate business bank account',
            '4. If you sell goods: ask your state about sales tax',
            '5. Keep records and plan for taxes',
          ],
        },
      },
      { say: 'A sole proprietor can often use their own Social Security number instead. But an EIN keeps that number off invoices. Only the IRS site is free.' },
      { say: 'Beware of sites that charge you for an EIN. The IRS never charges one, and the application takes about ten minutes.' },
      {
        say: 'Third, a separate bank account. Your business money should never sit mixed with rent and groceries. A clean account makes your books honest.',
        board: {
          title: 'Why keep the money apart',
          lines: [
            'Every deposit is a sale, every payment is a cost',
            'Your sheet reconciles to one statement',
            'Taxes and lenders can see a clean record',
            'Mixing accounts can weaken an LLC’s protection',
          ],
        },
      },
      {
        check: {
          ask: 'Priya’s first customer pays her by transfer into the same account that holds her rent money. What is the main problem?',
          replies: [
            'Banks forbid this',
            'Her business and personal money mix, so her books are hard to trust',
            'Customers prefer a business account',
          ],
          right: 1,
          why: 'Nothing illegal, but every deposit has to be sorted later, and mistakes creep in. A separate account is the cheapest bookkeeping she can buy.',
        },
      },
      {
        say: 'Fourth, sales tax. In most states, a business that sells goods collects sales tax from customers and passes it to the state. It is the state’s money.',
        board: {
          title: 'Sales tax in short',
          lines: [
            'Many states ask you to register for a seller’s permit',
            'Add the tax rate to the price at checkout',
            'Report and pay the state on a schedule',
            'Which goods and services are taxed varies by state',
          ],
        },
      },
      {
        solve: {
          title: 'Sales tax on a sale',
          prompt: 'Priya sells a used wheel for $50 in a state with 6% sales tax. How much does the customer pay in total, in dollars?',
          answer: 53,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'The tax is the rate times the price.',
            '6% of $50 is $3.',
          ],
          solution: 'Tax: 0.06 × 50 = $3. Total charged: 50 + 3 = $53. The $3 is not Priya’s income; she sends it to the state.',
          after: 'Fifty-three. The $3 is held for the state and never counts as sales.',
        },
      },
      {
        solve: {
          title: 'What the business owes the state',
          prompt: 'In a month Priya’s taxable parts sales were $2,500 in a state with 7% sales tax. How much sales tax does she owe the state, in dollars?',
          answer: 175,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Rate times the taxable sales.',
            '0.07 × 2,500.',
          ],
          solution: 'Sales tax owed: 0.07 × 2,500 = $175, collected from customers and passed to the state.',
          after: 'One hundred seventy-five dollars, held for the state. Spending it is a common mistake.',
        },
      },
      {
        check: {
          ask: 'Priya collects $3 of sales tax on a $50 part. What is the right way to treat the $3?',
          replies: [
            'Count it as her income, since she collected it',
            'Hold it for the state, and do not count it as sales',
            'Split it with the customer',
          ],
          right: 1,
          why: 'Sales tax belongs to the state. Counting it as income overstates sales, and spending it leaves her owing money she does not have.',
        },
      },
      {
        say: 'Fifth, income tax. A sole proprietor reports business profit on her own return, on a form called Schedule C. No employer is withholding for her.',
      },
      {
        say: 'She also owes self-employment tax, which covers Social Security and Medicare. It is 15.3% of 92.35% of net earnings, up to a Social Security cap.',
        board: {
          title: 'Self-employment tax, in outline',
          lines: [
            'Net earnings × 92.35% = the base',
            'Base × 15.3% = self-employment tax',
            'Full 15.3% up to the Social Security cap; above it, 2.9%',
            'Often paid in quarterly estimates',
          ],
        },
      },
      {
        solve: {
          title: 'A rough self-employment tax',
          prompt: 'Priya’s net earnings for the year are $10,000, well below the Social Security cap. Using 92.35% and then 15.3%, what is her self-employment tax, to the nearest dollar?',
          answer: 1413,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Multiply the net earnings by 0.9235 first. Then multiply that by 0.153.',
            '10,000 × 0.9235 is 9,235.',
          ],
          solution: 'Base: 10,000 × 0.9235 = $9,235. Tax: 9,235 × 0.153 = $1,412.96, about $1,413. Income tax is figured separately.',
          after: 'About $1,413. That is why owners set money aside as they earn, rather than facing one big bill.',
        },
      },
      {
        lab: {
          title: 'Priya’s startup paperwork',
          at: 0,
          intro: 'Come to the demonstration table. Priya has spread her checklist out. Let’s check each step like an advisor would.',
          steps: [
            {
              do: 'Read her plan',
              see: 'Priya will repair bikes at her neighbors’ homes and sell a few used parts. She expects about $6,000 of profit in her first year.',
            },
            {
              do: 'Plan the money setup',
              ask: 'What should she do before her first customer pays?',
              replies: [
                'Open a separate account for the business',
                'Wait until she has made $5,000',
                'Ask customers to pay in cash only',
              ],
              right: 0,
              why: 'A clean account from day one keeps her records simple. Waiting makes the first months a tangle, and cash-only does not remove the need for records.',
            },
            {
              do: 'Check the parts sales',
              ask: 'She sells a $50 part in a state with 6% tax. What does the customer pay?',
              replies: ['$53', '$56', '$50.30'],
              right: 0,
              why: 'Tax is 6% of $50, which is $3. The customer pays $53 and Priya passes the $3 to the state.',
            },
            {
              do: 'Check the license',
              ask: 'She is unsure whether her town wants a license. What is the best way to find out?',
              replies: [
                'Check the city or county website, or ask a Small Business Development Center',
                'Wait and see if anyone complains',
                'Copy what a friend selling something else did',
              ],
              right: 0,
              why: 'Local rules differ, and the official source or a free advisor gives the real answer. Waiting risks a fine, and a friend’s case may differ.',
            },
          ],
          record: 'In your own words: which of these steps surprised you, and which would you do first?',
          after: 'None of these is hard, and none needs a lawyer for a one-person business. You just do them in order.',
        },
      },
      { pause: 'Questions on the first steps? I am teaching the outline, so check your own state, and for your own taxes ask a professional.' },
      {
        explain: {
          ask: 'Explain in your own words why Priya should collect sales tax separately from her own income, and why she needs a separate bank account.',
          look: ['state', 'tax', 'collect', 'separate', 'records'],
          model: 'Sales tax is the state’s money that she collects from customers, so it is not her income, and spending it causes a debt. A separate bank account keeps her sales, costs and taxes clean and easy to check.',
        },
      },
    ],
    recap: [
      'First steps for a one-person business: check local rules, get a free EIN, open a separate bank account.',
      'Sales tax is collected from customers for the state: price × rate, reported and paid on a schedule.',
      'A sole proprietor reports profit on her own return and owes self-employment tax of 15.3% of 92.35% of net earnings.',
      'Rules vary by state and city, so check the official source or a free advisor, and ask a professional about taxes.',
    ],
    words: [
      { term: 'EIN', means: 'Employer Identification Number: a nine-digit number the IRS gives a business, free of charge.' },
      { term: 'sales tax', means: 'A tax added to a sale, collected by the seller and sent to the state.' },
      { term: 'seller’s permit', means: 'A state registration, in many states, that lets a business collect sales tax.' },
      { term: 'self-employment tax', means: 'The Social Security and Medicare tax a self-employed person pays on net earnings: 15.3% of 92.35%.' },
      { term: 'Schedule C', means: 'The IRS form where a sole proprietor reports a business’s income and expenses.' },
      { term: 'estimated taxes', means: 'Payments made through the year, usually quarterly, by someone no employer withholds tax for.' },
    ],
    homework: {
      deed: 'Write a startup checklist for your own state and a business idea',
      how: '1. Pick a small business you might start. 2. Find your city or county page on business licenses, and note whether one is needed. 3. Find your state’s page on sales tax or a seller’s permit, and note whether your product is taxed. 4. Read the IRS page on getting an EIN and note what it asks for. 5. Write a one-page checklist with the date you would do each step. Do not file anything yet. Keep the page.',
      link: 'https://www.sba.gov/business-guide',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'bus101-11',
    title: 'Hiring help: employee or contractor?',
    minutes: 13,
    goals: [
      'Tell an employee from an independent contractor',
      'Name the forms and the extra costs that come with hiring',
      'Work out what a part-time helper really costs',
    ],
    steps: [
      {
        say: 'Welcome back. The first time you hire, you meet a question that trips many owners: is this person an employee or a contractor?',
        board: {
          title: 'BUS 101 · Hiring help',
          lines: [
            'Case: Maya’s bakery needs a weekend helper',
            'Employee or independent contractor?',
            'The forms: W-4, I-9, W-9, 1099',
            'What the helper really costs',
          ],
        },
      },
      { say: 'Maya runs a small bakery. Saturdays are too busy for one pair of hands, and she wants someone to help from 7 to 1.' },
      {
        say: 'An employee works for you, on your schedule, with your tools. A contractor runs her own business and does a job for you.',
        board: {
          title: 'Employee or contractor',
          lines: [
            'Employee: you set the hours, tools and how it is done',
            'Contractor: own tools, own methods, several clients',
            'Employer withholds taxes and pays a share',
            'Contractor handles her own taxes',
          ],
        },
      },
      { say: 'The rule is about control, not what you call the person. If you decide when, where and how they work, they are usually an employee.' },
      {
        check: {
          ask: 'A graphic designer builds Maya’s logo with her own laptop, works at her own pace and has other clients. How is she most likely classed?',
          replies: [
            'An employee, because Maya paid her',
            'An independent contractor',
            'Neither: she is a volunteer',
          ],
          right: 1,
          why: 'She sets her own hours, uses her own tools and serves other clients. Being paid does not make someone an employee. Control and independence decide it.',
        },
      },
      { say: 'The Saturday helper works Maya’s shift, uses her ovens and does it her way. That is an employee. Misclassifying a worker to save money is illegal.' },
      {
        say: 'Hiring an employee brings paperwork. The worker fills out a W-4 for tax withholding. You both complete an I-9 to confirm that she may work in the U.S.',
        board: {
          title: 'Forms, in short',
          lines: [
            'W-4: employee tells you how much tax to withhold',
            'I-9: confirms the employee may work in the U.S.',
            'W-9: a contractor gives you her tax details',
            '1099-NEC: reports what you paid a contractor',
          ],
        },
      },
      { say: 'For a contractor, you ask for a W-9. If you pay over an IRS threshold in the year, you report it on a Form 1099-NEC. Check the current threshold.' },
      {
        check: {
          ask: 'Maya hires a college student to work her counter every Saturday, on her schedule, with her equipment. What does she get her to complete?',
          replies: [
            'A W-9, since she is a contractor',
            'A W-4 and an I-9, since she is an employee',
            'Nothing, because the job is part-time',
          ],
          right: 1,
          why: 'Counter work on Maya’s schedule with her equipment is an employee job, and part-time workers are employees too. The W-4 and I-9 are required.',
        },
      },
      {
        say: 'Then the extra costs. An employee’s wage is not the whole bill. The employer also pays a share of Social Security and Medicare, 7.65% of wages.',
        board: {
          title: 'What an employee costs',
          lines: [
            'Wages: hours × hourly rate',
            'Employer payroll tax: 7.65% of wages (a start)',
            'Plus state taxes, and often workers’ comp insurance',
            'Pay at least the highest minimum wage that applies',
          ],
        },
      },
      {
        solve: {
          title: 'What a helper costs a week',
          prompt: 'Maya pays a helper $16 an hour for 20 hours a week. Add the employer’s 7.65% share of Social Security and Medicare. What is the weekly cost, to the nearest cent?',
          answer: 344.48,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Wages first: hours times rate. Then take 7.65% of the wages and add it.',
            'Wages are $320. 7.65% of 320 is $24.48.',
          ],
          solution: 'Wages: 20 × 16 = $320. Employer payroll tax: 0.0765 × 320 = $24.48. Total: 320 + 24.48 = $344.48 a week.',
          after: 'About $344. And state taxes and insurance can add more.',
        },
      },
      { say: 'Many owners watch labor cost as a share of sales. It tells you whether your team costs too much for what you earn.' },
      {
        solve: {
          title: 'Labor as a share of sales',
          prompt: 'Maya’s bakery had $8,000 of revenue in a month and paid $1,800 in wages. What share of revenue went to wages, in percent?',
          answer: 22.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the wages by the revenue and multiply by 100.',
            '1,800 ÷ 8,000.',
          ],
          solution: '1,800 ÷ 8,000 = 0.225, which is 22.5% of revenue.',
          after: '22.5 percent. Restaurants and bakeries often aim near a quarter to a third, so this is healthy.',
        },
      },
      { say: 'Before you hire, ask whether you need a person at all. A better schedule, a tool or a slower menu can save a wage, at least at first.' },
      { say: 'Be fair and clear. Put the pay, hours and duties in writing. Pay on time, and keep time records. Honest hiring protects the worker and you.' },
      { say: 'Laws differ by state, and some have extra rules on breaks, overtime and insurance. Ask your state labor office or an accountant before the first hire.' },
      { pause: 'Questions about the forms, the costs or how to tell the two kinds of worker apart? Ask now. Next we practice pitching.' },
      {
        explain: {
          ask: 'Explain in your own words how to tell an employee from a contractor, and why an owner should not just call a worker a contractor to save money.',
          look: ['control', 'hours', 'tools', 'illegal', 'taxes'],
          model: 'An employee works on the owner’s schedule, with her tools and methods. A contractor runs her own business with her own tools and clients. Calling an employee a contractor to avoid payroll taxes is illegal and can bring penalties.',
        },
      },
    ],
    recap: [
      'Control decides it: an employee works on your schedule and methods; a contractor runs her own business.',
      'Employees complete a W-4 and an I-9; contractors give a W-9, and you report their pay on a 1099-NEC.',
      'An employee costs more than the wage: add the employer’s 7.65% of Social Security and Medicare, plus state costs.',
      'Write down the pay and duties, follow the minimum wage and your state’s rules, and never misclassify to save money.',
    ],
    words: [
      { term: 'employee', means: 'A worker who works for you on your schedule, with your tools and under your direction.' },
      { term: 'independent contractor', means: 'A person who runs her own business and does a job for you, with her own tools and methods.' },
      { term: 'W-4', means: 'The form an employee fills out to tell the employer how much income tax to withhold.' },
      { term: 'I-9', means: 'The form that confirms an employee is allowed to work in the U.S.' },
      { term: 'W-9', means: 'The form a contractor gives a business with her name and tax number.' },
      { term: '1099-NEC', means: 'The form a business files to report what it paid a contractor over the IRS threshold.' },
      { term: 'payroll tax', means: 'Taxes tied to wages, with a share paid by the employer, such as Social Security and Medicare.' },
    ],
    homework: {
      deed: 'Write a job description for a helper and price it',
      how: '1. Imagine you run a small business you know or could start, and need a part-time helper. 2. Write a one-page job description: duties, days and hours, pay rate, and who the helper reports to. 3. Decide whether the helper is an employee or a contractor, with two reasons. 4. Compute weekly wages and add 7.65% for the employer’s payroll tax. 5. Look up the minimum wage for your state and city and check your rate is above it. Do not hire anyone. Keep the page.',
      link: 'https://www.dol.gov/agencies/whd',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'bus101-12',
    title: 'The pitch: one clear ask',
    minutes: 13,
    goals: [
      'Build a short pitch from the problem, the answer, why you and the ask',
      'Work out what a wholesale price leaves for you and for the shop',
      'Write a pitch email a busy owner can answer in one line',
    ],
    steps: [
      {
        say: 'Welcome back. Every business asks someone for something: a shop to stock its goods, a bank for a loan, a friend for a first order. That is a pitch.',
        board: {
          title: 'BUS 101 · The pitch',
          lines: [
            'Case: Sunniva asks a shop to stock her scarves',
            'The four parts: problem, answer, why you, ask',
            'The numbers behind it',
            'Result: a short email the owner can answer',
          ],
        },
      },
      { say: 'Sunniva has sold scarves at a Saturday market. Customers keep asking where else to buy them. She wants a gift shop in town to carry them.' },
      {
        say: 'A good pitch is short. Alderic, our mentor, uses it every week. It has four parts, and it fits on one page or in one minute.',
        board: {
          title: 'The four parts',
          lines: [
            'The problem: what the buyer or customer is missing',
            'The answer: what you offer, in plain words',
            'Why you: proof that you can deliver',
            'The ask: one specific thing, with a date',
          ],
        },
      },
      { say: 'The proof matters most. A fact beats an adjective. “I sold 14 in one day” works. “They sell like crazy” does not.' },
      { say: 'Know your reader, too. A shop owner thinks about shelf space and margin, a lender about repayment, a friend about whether it is fun.' },
      {
        check: {
          ask: 'Which line is the best “why you” for Sunniva’s pitch to the shop?',
          replies: [
            'My scarves are the most beautiful in town',
            'I sold 14 scarves in a single Saturday at the market',
            'I have been knitting a long time',
          ],
          right: 1,
          why: 'A number a shop owner can picture is proof. “Most beautiful” is an opinion, and “a long time” says nothing about whether customers buy.',
        },
      },
      {
        say: 'Now the numbers behind it. A shop usually buys at wholesale, which is about half the retail price. Then it marks the item back up to sell it.',
        board: {
          title: 'Retail and wholesale',
          lines: [
            'Retail: what the customer pays, $24 in the shop',
            'Wholesale: what the shop pays Sunniva, $12',
            'Her cost: $8 of yarn, so $4 left per scarf',
            'The shop keeps $12 per scarf: a 50% margin',
          ],
        },
      },
      {
        solve: {
          title: 'The shop’s margin',
          prompt: 'The shop buys a scarf at $12 wholesale and sells it for $24. What is the shop’s gross margin on that scarf, in percent?',
          answer: 50,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Gross profit is price minus what the shop paid. Margin is that divided by the price.',
            '24 − 12 is 12. Divide by 24.',
          ],
          solution: 'Gross profit: 24 − 12 = $12. Margin: 12 ÷ 24 = 0.50, so 50%.',
          after: 'Half. A 50% margin is the usual deal for a shop, and why wholesale is about half of retail.',
        },
      },
      { say: 'Some shops offer consignment instead: they display your goods and pay you only after an item sells. Ask which deal is on the table.' },
      { say: 'Wholesale pays her less per scarf than the stall does, so why would she do it? Because it costs her less time, fewer market fees and wider reach.' },
      {
        solve: {
          title: 'What wholesale leaves her',
          prompt: 'The shop orders 30 scarves at $12 each. Each takes $8 of yarn. What is Sunniva’s gross profit on the order, in dollars?',
          answer: 120,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Revenue minus the cost of the yarn.',
            '30 × 12 is 360. Yarn is 30 × 8.',
          ],
          solution: 'Revenue: 30 × 12 = $360. COGS: 30 × 8 = $240. Gross profit: 360 − 240 = $120.',
          after: 'A hundred twenty. At the stall, at $24, the same 30 scarves would leave $480, so the shop deal has to earn its place in her time.',
        },
      },
      { say: 'That is honest math. Sunniva gives up gross profit to gain a steady sale without standing in a market for ten hours. Know your own trade-off.' },
      {
        say: 'Before any pitch, know your walk-away number: the lowest price at which the deal still pays for your time and your costs.',
        board: {
          title: 'Know your numbers before you ask',
          lines: [
            'Your cost per unit, in full',
            'The lowest price that still pays you',
            'What the other side earns from the deal',
            'What you will say if they offer less',
          ],
        },
      },
      {
        check: {
          ask: 'A shop offers Sunniva $9 a scarf. Her yarn costs $8. Which is the best reply?',
          replies: [
            'Accept, since any sale is a profit',
            'Decline politely or counter, since $1 a scarf barely pays for her time',
            'Accept and make a hundred',
          ],
          right: 1,
          why: 'A $1 margin on a scarf that takes hours to knit pays almost nothing for her time. Knowing her walk-away number lets her counter instead of drifting into a bad deal.',
        },
      },
      {
        lab: {
          title: 'Pitch practice on the stage',
          at: 2,
          intro: 'Come up to the pitch stage. Alderic is the shop owner. Sunniva pitches, and we judge each part.',
          steps: [
            {
              do: 'Hear the opening',
              see: 'Sunniva says: “Customers at the Saturday market keep asking where else they can buy my scarves. I would like to supply yours.”',
            },
            {
              do: 'Name the part',
              ask: 'Which part of the pitch was that opening?',
              replies: ['The problem', 'The ask', 'Why you'],
              right: 0,
              why: 'It names what is missing: customers want somewhere else to buy. The problem makes the owner care before she hears the offer.',
            },
            {
              do: 'Hear her proof',
              see: 'Sunniva: “I sold 14 scarves in one Saturday, and each is hand-knit in wool.”',
            },
            {
              do: 'Hear the ask',
              ask: 'Sunniva ends: “Maybe we could talk sometime.” What is missing?',
              replies: [
                'A specific request with a date',
                'More adjectives',
                'The price of yarn',
              ],
              right: 0,
              why: '“Sometime” is easy to ignore. “May I bring three samples on Thursday?” is a small, specific ask that is easy to say yes to.',
            },
            {
              do: 'Hear Alderic’s reply',
              see: 'Alderic: “I would take thirty at twelve dollars. Bring three samples Thursday and we will see how they sit on the shelf.”',
            },
          ],
          record: 'In your own words: why is a small, dated ask more likely to get a yes than a large, open one?',
          after: 'That is a real small-business deal: a clear problem, proof, a number and a small next step.',
        },
      },
      { say: 'Ask for the next step, not the whole deal. A sample, a ten-minute call, a trial order. Each yes opens the next.' },
      { say: 'And be ready to hear no. A no usually means not now, or not this way. Ask what would change it, and write the answer down.' },
      {
        code: {
          title: 'Write the pitch email',
          kind: 'write',
          prompt: 'Write Sunniva’s pitch email to Ms. Okafor, who owns a gift shop. Cover the problem, the offer (30 scarves at $12), one piece of proof and a specific ask.',
          starter: 'Hi, buy my scarves.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the wholesale price, $12', uses: '\\$12' },
            { name: 'Names the quantity, 30', uses: '\\b30\\b' },
            { name: 'Ends with a clear ask', uses: 'may i|could i|would you|can we', flags: 'i' },
            { name: 'Four to ten sentences', sentences: [4, 10] },
          ],
          hints: [
            'Start with what customers are asking for, then what you can supply and at what price.',
            'Close with one small, dated question, such as bringing samples on Thursday.',
          ],
          solution: 'Hi Ms. Okafor,\n\nI knit wool scarves and sell them at the Saturday market. Customers keep asking where else they can buy them, so I would like to offer them in your shop.\n\nI can supply 30 scarves at $12 each, ready to sell at $24. Each one takes me about five hours to make, and I have sold 14 in a single day at the market. May I bring three samples on Thursday?\n\nThank you,\nSunniva',
          review: 'A good pitch has the problem first, a clear offer with numbers, one fact as proof, and a single small ask with a date.',
          after: 'Short, specific and easy to answer. An owner can reply to that in one line.',
        },
      },
      { pause: 'Questions on the four parts, the wholesale math or the email? Ask now. Unit 4 begins your own project.' },
      {
        note: {
          prompt: 'Think of something you could ask someone for. Write it as a pitch: the problem, your answer, why you and one specific ask.',
          example: 'Problem: my club has no jerseys. Answer: sell raffle tickets. Why me: I ran last year’s bake sale. Ask: may I use the gym lobby Friday?',
        },
      },
    ],
    recap: [
      'A pitch has four parts: the problem, the answer, why you (proof) and one specific ask.',
      'Prefer facts to adjectives: “I sold 14 in a day” beats “they sell like crazy”.',
      'Wholesale is about half of retail; the shop keeps the other half, so check what the order leaves you.',
      'Ask for a small next step with a date, such as samples or a short call, and write it so the reader can answer in one line.',
    ],
    words: [
      { term: 'pitch', means: 'A short case you make to a customer, buyer or lender, asking for one specific thing.' },
      { term: 'wholesale', means: 'Selling goods in quantity to a shop at a price below retail, so the shop can resell them.' },
      { term: 'retail', means: 'Selling goods to the final customer, at the full price.' },
      { term: 'proof', means: 'A fact or result, such as a number of sales, showing you can deliver.' },
      { term: 'the ask', means: 'The one specific thing a pitch requests: a trial, a meeting, an order or a loan.' },
    ],
    homework: {
      deed: 'Write a four-part pitch and read it to a real person',
      how: '1. Choose a real request: asking a shop to stock something, a club for a project, a friend for a first order, or a boss for a change. 2. Write the four parts: problem, answer, why you (with one fact) and a specific ask with a date. 3. If it involves selling, work out the price and what it leaves you. 4. Read the pitch aloud to a friend or family member and ask what was unclear. 5. Rewrite it once. Keep both versions.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'bus101-13',
    title: 'Your project: plan a test sale',
    minutes: 13,
    goals: [
      'Choose a small, safe idea you can really sell in one weekend',
      'Write a one-page plan with a price, costs and a break-even',
      'Set a profit goal before the sale begins',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. Over four lessons you will do one real thing: test a small business idea with a real sale, and keep what you learn.',
        board: {
          title: 'BUS 101 · Your project: a test sale',
          lines: [
            '13 Plan it: one page, with the numbers',
            '14 Do it: sell in real life and keep a log',
            '15 Check it: the statement, then one change',
            '16 Show it: a report, a pitch and a résumé line',
          ],
        },
      },
      { say: 'This takes about four sittings of homework, and each one leaves you something to keep: a plan, a log, a statement and a report.' },
      { say: 'The idea is the one that began this course: the fastest way to learn business is to sell something small. You will end with proof, not a theory.' },
      {
        say: 'Choose an idea that passes five tests. If it fails one, pick another. A good small idea is better than a big one you never start.',
        board: {
          title: 'Five tests for a first idea',
          lines: [
            'You can make or deliver it this week',
            'It costs you $40 or less to try',
            'You know five people who might buy it',
            'You can sell it in one weekend',
            'It is safe, legal and yours to sell',
          ],
        },
      },
      { say: 'Ideas that fit: hand-made goods, baked items where your state allows home baking, a skill such as tutoring, or things you own and no longer want.' },
      { say: 'Leave out anything regulated: alcohol, medicine, weapons, or anything you are not old enough or licensed to sell. Under 18? Tell a parent first.' },
      {
        check: {
          ask: 'Which of these is the best first idea for a one-weekend test?',
          replies: [
            'Selling homemade jam after checking your state’s home-food rules',
            'Opening a store with a $2,000 loan',
            'Selling a product you have not yet made, to strangers, with no limit on spending',
          ],
          right: 0,
          why: 'It is small, you can make it this week and rules are easy to check. A $2,000 loan puts real money at risk, and an open budget is not a test.',
        },
      },
      {
        say: 'Now the customer. Write down who will buy it, what problem it solves for them and why they would choose you. Name real people, not “everyone”.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Customer: who buys, and what they need',
            'Offer and price: what, and how much',
            'Costs: per unit, plus fixed costs',
            'Break-even and goal, in units and dollars',
            'Where, when and how people will hear',
          ],
        },
      },
      {
        say: 'Think about the buyer in three steps before you spend a dollar: who they are, what they need, and what they would pay today.',
        board: {
          title: 'Start from the buyer',
          lines: [
            'Who: a real person you could name',
            'Need: the problem your item solves',
            'Price: what similar things cost them today',
            'Alternative: what they would buy instead',
          ],
        },
      },
      { say: 'Price from the market, not only your cost. Look at three similar offers and write their prices. Set yours near them, and be ready to say why.' },
      { say: 'Then costs. Variable cost per unit is what each one takes to make. Fixed cost is paid whether you sell one or fifty, like a table fee or flyers.' },
      {
        solve: {
          title: 'Break-even for your plan',
          prompt: 'A plan: price $8, cost $3 per unit, and fixed costs of $20 (a table and flyers). How many units must you sell to break even?',
          answer: 4,
          tolerance: 0,
          unit: 'units',
          hints: [
            'Margin per unit is price minus cost. Divide the fixed costs by it.',
            'Margin is $5. 20 ÷ 5.',
          ],
          solution: 'Margin: 8 − 3 = $5. Break-even: 20 ÷ 5 = 4 units.',
          after: 'Four units. Everything after the fourth is profit.',
        },
      },
      { say: 'Now set the goal before the weekend. Decide what profit would make you call the test a success. If you decide afterwards, you will always say yes.' },
      {
        solve: {
          title: 'Units for a profit goal',
          prompt: 'Same plan: price $8, cost $3, fixed costs $20. How many units must you sell to earn a $30 profit?',
          answer: 10,
          tolerance: 0,
          unit: 'units',
          hints: [
            'Add the goal to the fixed costs, then divide by the margin.',
            '(20 + 30) ÷ 5.',
          ],
          solution: 'Target units: (20 + 30) ÷ 5 = 10 units.',
          after: 'Ten units. Now ask: can I find ten buyers in one weekend?',
        },
      },
      {
        check: {
          ask: 'Why write your profit goal down before the sale, not after?',
          replies: [
            'It makes the plan look more serious',
            'So the result is judged against a fair target, not a moving one',
            'Because the law requires it',
          ],
          right: 1,
          why: 'A goal set afterward tends to match whatever happened. A goal set before gives you an honest answer to the question: did it work?',
        },
      },
      { say: 'Write where and when: a spot, a day and the hours. And how people will hear: messages, flyers or a post. A product no one hears of does not sell.' },
      { pause: 'Questions about your idea, the five tests or the plan? Ask now. Your homework is this page, done in real life.' },
      {
        note: {
          prompt: 'Write your idea in one sentence, then one reason a stranger would buy it and one thing that could go wrong.',
          example: 'Idea: hand-poured soy candles. They would buy as a $8 gift. Risk: people may not pay $8 for a candle from a stranger.',
        },
      },
    ],
    recap: [
      'Choose a small, safe, legal idea you can make this week for $40 or less and sell in one weekend.',
      'The one-page plan: customer, offer and price, costs, break-even and goal, where and when.',
      'Break-even units = fixed costs ÷ margin; target units = (fixed + goal) ÷ margin, rounded up.',
      'Write your profit goal before the sale, so the result is judged against a fair target.',
    ],
    words: [
      { term: 'test sale', means: 'A small, real sale made to learn whether people will pay, before spending more.' },
      { term: 'one-page plan', means: 'A short plan stating the customer, the offer and price, the costs, the goal, and where and when.' },
      { term: 'goal', means: 'The result you decide beforehand will count as success, such as a profit in dollars.' },
      { term: 'comparable', means: 'A similar product or service whose price shows what the market will pay.' },
    ],
    homework: {
      deed: 'Write the one-page plan for your own test sale',
      how: '1. Choose your idea with the five tests and write it in one sentence. 2. Name your customer: five real people who might buy. 3. Look up three similar offers and note their prices, then set yours. 4. List the cost per unit and the fixed costs, and keep the total spend at $40 or less. 5. Compute break-even units and the units for a profit goal that you choose and write down. 6. Write where, when and how people will hear. Keep the page, because lessons 14 to 16 build on it.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'bus101-14',
    title: 'Your project: run it and keep a log',
    minutes: 13,
    goals: [
      'Sell in real life and record every sale and cost as it happens',
      'Handle cash, change and unsold stock honestly',
      'Collect what customers say, not only what they buy',
    ],
    steps: [
      {
        say: 'Welcome back. This is the lesson where you do it. The plan was the easy part. Today is about running a small sale and writing everything down.',
        board: {
          title: 'BUS 101 · Run it and keep a log',
          lines: [
            'The sales log: every sale, every cost',
            'Cash, change and unsold stock',
            'What customers say',
            'Stay safe, legal and honest',
          ],
        },
      },
      { say: 'This lesson is the one you do outside the game, with real customers. The class gives you the method; the sale is where you learn.' },
      { say: 'Most beginners skip the log. Then, on Monday, they cannot say what they sold or spent. The log is the whole point of a test.' },
      {
        say: 'Use a notebook or a phone sheet. One page for sales and one for costs. Fill it in the moment each thing happens, not at night from memory.',
        board: {
          title: 'The sales log',
          lines: [
            'Sales: time · item · quantity · price paid',
            'Costs: date · what · amount · cash or card',
            'Stock: how many you started with, and ended with',
            'Time: when you started, and when you stopped',
          ],
        },
      },
      { say: 'Record the price actually paid. If you gave a discount, write the lower price and a note why. A log of list prices tells you nothing.' },
      {
        check: {
          ask: 'A customer asks for $6 on an item priced $8, and you agree. What goes in the log?',
          replies: [
            '$8, the list price',
            '$6, the price actually paid, with a note about the discount',
            'Nothing, because it was a favor',
          ],
          right: 1,
          why: 'The log must match the cash in the box. Writing $6 and a note also tells you later how often people ask for a discount.',
        },
      },
      {
        check: {
          ask: 'You open with a $50 float and close with $410 in the box. Which number is the day’s sales, before other costs?',
          replies: [
            '$410',
            '$50',
            '$360',
          ],
          right: 2,
          why: 'The float is your own starting cash, not income. 410 − 50 = $360 of sales. Counting the float would overstate the day.',
        },
      },
      { say: 'Start with a cash float: a few small bills and coins for change. Count it before you open and again when you close. It is not income.' },
      { say: 'Be honest with customers. Say what is in the item and give the real price. Fix or refund anything that goes wrong; early customers become references.' },
      { say: 'Keep it safe. Sell in a public place or at a friend’s home, never alone in a place you do not know. Do not take more than you can carry safely.' },
      {
        say: 'Keep it legal. Check whether you need a permit for the place you sell, and whether your product has rules, as food often does. Ask first.',
        board: {
          title: 'Before the sale: a short check',
          lines: [
            'Is the place allowed to sell there?',
            'Does the product need a label or a permit?',
            'Do I owe sales tax in my state?',
            'Is a parent or guardian aware, if I am under 18?',
          ],
        },
      },
      {
        say: 'Ask three questions of every buyer, and of every person who says no: What made you stop? What would you pay? What would make it better?',
        board: {
          title: 'Three questions for customers',
          lines: [
            'What made you stop here?',
            'What would you pay for it?',
            'What would make it better for you?',
            'Write their words, not your guess of them',
          ],
        },
      },
      { say: 'Write down what you notice, too: when buyers came, which item they picked up first, and what made them put something back.' },
      { say: 'What people say and what people buy can differ. A friend says “I love it” and buys nothing. A stranger who pays is the truest answer you get.' },
      {
        lab: {
          title: 'A day with Sunniva’s notebook',
          at: 1,
          intro: 'Come over to the stalls. Sunniva is running a Saturday sale and keeping a log. Let’s check how she keeps it.',
          steps: [
            {
              do: 'Open the notebook',
              see: 'Her pages have four columns for sales and a short list of costs. At the top she wrote: float $40, 14 scarves, started 9:00.',
            },
            {
              do: 'Log a discount',
              ask: 'A buyer takes two scarves for $38 instead of $40. What does she write?',
              replies: [
                '2 scarves, $38, with a note: bought two',
                '2 scarves, $40',
                'She skips it, as it is less than the list price',
              ],
              right: 0,
              why: 'The log records the price actually paid, $38, and a note. That keeps the cashbox and the notebook in agreement.',
            },
            {
              do: 'Close and count',
              see: 'At 3:00 the box holds $388 in all, including her $40 float. She has 4 scarves left, and her notes say two buyers asked for green.',
            },
            {
              do: 'Work out the sales',
              ask: 'The box has $388 and the float was $40. What were the day’s sales, ignoring other costs?',
              replies: ['$388', '$348', '$40'],
              right: 1,
              why: 'The float is not income. 388 − 40 = $348 of sales. Counting the float as sales would overstate the day.',
            },
            {
              do: 'Read the notes',
              ask: 'Two buyers asked for green. What is the best use of that note?',
              replies: [
                'Ignore it, since only two people said it',
                'Make a few green ones next time and see whether they sell',
                'Switch the whole stall to green',
              ],
              right: 1,
              why: 'Two comments are a clue, not proof. A small green batch tests the clue cheaply without betting the stall on it.',
            },
          ],
          record: 'In your own words: why is the log more reliable than your memory of the day?',
          after: 'That is a good log. Every number in it can be checked against the cashbox.',
        },
      },
      {
        solve: {
          title: 'Add up the log',
          prompt: 'Your log shows 5 items sold at $8, 3 items sold at $8, and 2 items sold at $6 after a discount. What is the total revenue, in dollars?',
          answer: 76,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Multiply each line by its price, then add the lines.',
            '5 × 8 is 40, and 3 × 8 is 24.',
          ],
          solution: '5 × 8 = 40. 3 × 8 = 24. 2 × 6 = 12. Total: 40 + 24 + 12 = $76 from 10 items.',
          after: 'Seventy-six dollars from ten items. Keep that number, because lesson 15 uses it.',
        },
      },
      {
        solve: {
          title: 'What your time earned',
          prompt: 'A stall earned $54 of net income and took 6 hours, counting setup and packing. What did the owner earn per hour, in dollars?',
          answer: 9,
          tolerance: 0,
          unit: 'dollars per hour',
          hints: [
            'Divide the net income by the hours.',
            '54 ÷ 6.',
          ],
          solution: '54 ÷ 6 = $9 an hour, before any tax.',
          after: 'Nine dollars an hour. Always log your hours; they are a cost even if you do not pay yourself.',
        },
      },
      { pause: 'Questions about the log, safety or the customer questions? Ask now. Then go out and do it in real life.' },
      {
        explain: {
          ask: 'Explain in your own words why you record the price actually paid, and why a customer’s words are worth writing down.',
          look: ['actual', 'price', 'log', 'cash', 'customers'],
          model: 'The log has to match the cash, so I write the price actually paid, discounts included. What customers say tells me why they buy or walk away, and I can only learn that if I write their words down at the time.',
        },
      },
    ],
    recap: [
      'Keep a log the moment things happen: each sale at the price paid, each cost, stock start and end, and your hours.',
      'Count your cash float before and after; the float is not income.',
      'Sell safely and legally: check the place and any product rules first, and treat customers honestly.',
      'Ask three questions of buyers and non-buyers, and write their words down.',
    ],
    words: [
      { term: 'sales log', means: 'A running record of each sale as it happens: item, quantity and the price actually paid.' },
      { term: 'float', means: 'Starting cash kept for change. It is not income.' },
      { term: 'refund', means: 'Giving a customer’s money back when they return a purchase or are unhappy.' },
      { term: 'customer feedback', means: 'What buyers and non-buyers tell you about your product, price and how you sell it.' },
    ],
    homework: {
      deed: 'Run your test sale and keep a full log',
      how: '1. Re-read your plan and check the place and any rules, and tell a parent if you are under 18. 2. Make or gather what you will sell, spending no more than your limit. 3. Sell for a day or a weekend, publicly or among people you know. 4. Log every sale at the price paid, every cost, your starting and ending stock, and your hours. 5. Ask three customer questions of at least five people and write their words. 6. Count your cash and match it to the log. Keep the pages, because the next lesson needs them.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'bus101-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Turn your log into an income statement and a cash figure',
      'Compare the result with your goal and with your hourly pay',
      'Choose one change and predict what it does to the numbers',
    ],
    steps: [
      {
        say: 'Welcome back. You have a log, and the log has numbers. Now you do what owners do: turn it into a statement, judge it, and decide what to change.',
        board: {
          title: 'BUS 101 · Check it and improve it',
          lines: [
            'Log to income statement',
            'Profit against cash',
            'Result against your goal and your hours',
            'One change, with a prediction',
          ],
        },
      },
      { say: 'We will use our running example. The plan was price $8, cost $3 a unit, $20 fixed, and a $30 goal. The seller made 14 units and sold 10.' },
      {
        say: 'Revenue first, from the log: 10 units for $76 in all, since two went for $6. Then cost of goods, which counts only the units sold.',
        board: {
          title: 'The test sale, income statement',
          lines: [
            'Revenue: $76 from 10 units',
            'COGS: 10 sold × $3 = $30',
            'Gross profit: $46 (61%)',
            'Fixed costs (table, flyers): $20',
            'Net income: $26',
          ],
        },
      },
      {
        solve: {
          title: 'The net income',
          prompt: 'Revenue from the log was $76. The 10 units sold cost $3 each to make. Fixed costs were $20. What was the net income?',
          answer: 26,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'COGS is units sold times the cost per unit. Then subtract COGS and the fixed costs from revenue.',
            '76 − 30 − 20.',
          ],
          solution: 'COGS: 10 × 3 = $30. Gross profit: 76 − 30 = $46. Net income: 46 − 20 = $26.',
          after: 'Twenty-six dollars. The goal was $30, so the test fell short by $4.',
        },
      },
      { say: 'Compare with the goal. $26 against $30 is a miss, and that is useful. A miss tells you exactly what to look at.' },
      { say: 'Do not blame yourself or the idea yet. Ask only what the numbers say: was it the price, the cost, the reach or the number of buyers?' },
      {
        say: 'Now cash. The seller paid $42 to make 14 units and $20 in fixed costs, and took in $76. Four units are still unsold.',
        board: {
          title: 'Profit against cash',
          lines: [
            'Cash in: $76',
            'Cash out: $42 (14 units) + $20 = $62',
            'Cash change: +$14',
            'Net income $26 − cash $14 = $12 of unsold stock',
          ],
        },
      },
      {
        solve: {
          title: 'The change in cash',
          prompt: 'The sale took in $76 of cash. The seller had paid $42 to make 14 units and $20 in fixed costs. By how many dollars did the cash change?',
          answer: 14,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Cash in minus all the cash that went out, including the full cost of all 14 units.',
            '76 − 42 − 20.',
          ],
          solution: 'Cash out: 42 + 20 = $62. Change: 76 − 62 = +$14. Net income was $26, and the $12 gap is the 4 unsold units at $3.',
          after: 'Fourteen. The other $12 is wax, or yarn, or jam still on your shelf. It turns to profit when it sells.',
        },
      },
      {
        check: {
          ask: 'The test earned $26 of profit but only $14 more cash. Which explains the gap?',
          replies: [
            'Four unsold units: $12 of cost is stock still on hand',
            'The profit is not real',
            'Fixed costs were counted twice',
          ],
          right: 0,
          why: 'Cash paid for all 14 units, but profit counts the cost of only the 10 sold. The four left, at $3 each, are $12 of stock that will pay back when it sells.',
        },
      },
      { say: 'Now your own pay. Say the seller spent 5 hours on making, selling and cleanup. $26 over 5 hours is $5.20 an hour. Is that enough for you? Be honest.' },
      {
        check: {
          ask: 'Your test earned $26 for 5 hours of work. What does that suggest?',
          replies: [
            'The idea is worthless',
            'Your time earned about $5.20 an hour, so the idea needs a higher price or fewer hours',
            'You should stop all selling',
          ],
          right: 1,
          why: 'It is a first test, not a verdict. The number shows where to improve: charge more, make faster, or sell more per hour.',
        },
      },
      {
        say: 'Look for the one change that matters most. Read your customer notes, your sales by price and your unsold stock. Choose one thing, not five.',
        board: {
          title: 'One change at a time',
          lines: [
            'Price: too low, too high or about right?',
            'Cost: can you make it for less?',
            'Reach: did enough people see it?',
            'Offer: did buyers ask for something different?',
          ],
        },
      },
      { say: 'Write the change down with the date. A page of changes and results is how owners get better, one test at a time.' },
      { say: 'Change only one thing, so that if the numbers move you know why. If you change price, product and place at once, you learn nothing from the result.' },
      {
        say: 'Then predict before you try it. Say the notes suggest the price is low, and you raise it to $9. Work out how many you need to sell to match last time.',
      },
      {
        solve: {
          title: 'Predict the price change',
          prompt: 'The price rises to $9 and the cost stays $3, so each unit leaves $6. Fixed costs are $20. How many units must you sell to match the last net income of $26?',
          answer: 8,
          tolerance: 0,
          unit: 'units',
          hints: [
            'Add the net income you want to match to the fixed costs, then divide by the new margin.',
            '(20 + 26) ÷ 6 is 7.67, so round up.',
          ],
          solution: 'Target units: (20 + 26) ÷ 6 = 7.67. Round up to 8 units.',
          after: 'Eight. Last time ten sold, so the higher price can lose two buyers and still match.',
        },
      },
      { say: 'If the change works, keep it. If it does not, you have still bought something valuable: you know one more thing that does not work.' },
      { pause: 'Questions about the statement, the cash or your one change? Ask now. Then do the work on your own numbers.' },
      {
        note: {
          prompt: 'Write the one change you will make to your project, why, and what you predict will happen to the numbers.',
          example: 'Raise the price from $8 to $9, because buyers did not blink at $8. I predict I need 8 sales to match and expect 9.',
        },
      },
    ],
    recap: [
      'Turn the log into a statement: revenue at the prices paid, COGS on units sold only, fixed costs, net income.',
      'Cash and profit differ by the stock still on hand: cash paid for all of it, profit counts only what sold.',
      'Judge the result against your goal and your hourly pay, and treat a miss as information.',
      'Change one thing at a time, and predict its effect with the break-even math before you test it.',
    ],
    words: [
      { term: 'hourly pay', means: 'Your net income divided by the hours you worked: what your time earned.' },
      { term: 'unsold stock', means: 'Goods you paid to make that are still on hand. They are not yet a cost of goods sold.' },
      { term: 'prediction', means: 'A number you work out and write down before a test, so you can compare it with what happens.' },
      { term: 'iteration', means: 'Trying a small change, measuring the result, and trying again.' },
    ],
    homework: {
      deed: 'Write your test sale’s income statement and choose one change',
      how: '1. From your log, total revenue at the prices paid. 2. Count COGS on the units sold only, and list your fixed costs. 3. Compute gross profit, net income, net margin and the change in cash, and explain any gap. 4. Divide net income by your hours to find your hourly pay. 5. Compare with the goal you wrote in lesson 13. 6. Read your customer notes and choose one change, then compute how many units match your last profit with the change. Keep the page.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'bus101-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page results report and a short pitch for your project',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Welcome back, last lesson of the course. You planned a test, ran it and measured it. Today you turn it into something you can show to another person.',
        board: {
          title: 'BUS 101 · Finish it and show it',
          lines: [
            'A one-page results report',
            'A one-minute pitch of what you learned',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Real work that stays in your head helps no one. A page you can hand over, with numbers, shows a boss or a lender that you can finish things.' },
      {
        say: 'The report is one page. It is short on purpose. A reader should learn what you did and what happened in under a minute.',
        board: {
          title: 'The one-page report',
          lines: [
            'The idea, and who it was for',
            'The plan: price, costs, goal',
            'The result: revenue, net income, hourly pay',
            'What customers said',
            'What you will change, and why',
          ],
        },
      },
      { say: 'Lead with the result. “I sold 10 candles for $76 and earned $26 profit in five hours” beats a long story that ends with the number.' },
      { say: 'Be honest about a miss. “I aimed for $30 and earned $26” is a better line than hiding it. People trust a report that shows the miss.' },
      {
        check: {
          ask: 'Which is the best first line of a results report?',
          replies: [
            'I had a great idea and worked very hard',
            'I sold 10 candles for $76 and earned $26 profit against a $30 goal',
            'This was a learning experience',
          ],
          right: 1,
          why: 'It gives the result with numbers and the goal, so the reader knows what happened at once. The other lines say how you felt, not what you did.',
        },
      },
      {
        say: 'Next, the pitch. You already know the four parts from lesson 12. Use them on the project and keep it to one minute.',
        board: {
          title: 'A one-minute project pitch',
          lines: [
            'Problem: what you set out to learn',
            'Answer: what you did, in one breath',
            'Proof: your best number',
            'Ask: what you want next, such as advice or an order',
          ],
        },
      },
      { say: 'Say it aloud to a real person. Reading a page silently hides the clumsy parts. Ask them what they remember when you finish.' },
      { say: 'Now the résumé. A good line starts with a strong verb, gives a number and says what you did, not what you were “responsible for”.' },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for the test sale: 10 candles sold for $76 revenue and $26 profit. Start with a verb and use real numbers.',
          starter: 'Responsible for helping with sales.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Uses at least one real number', uses: '\\d' },
            { name: 'Avoids “responsible for” and “helped with”', lacks: 'responsible for|helped with', flags: 'i' },
            { name: 'Starts with a strong verb', uses: '^(Launched|Ran|Sold|Built|Tested|Planned|Created|Organized|Managed)', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
          ],
          hints: [
            'Begin with a verb like Launched or Ran, then say what you sold and the result in numbers.',
            'Try: Launched and ran a weekend test sale of candles, selling 10 units for $76 and earning $26 profit.',
          ],
          solution: 'Launched and ran a weekend test sale of handmade candles, selling 10 units for $76 in revenue and a $26 profit after costs, and planned one price change from customer notes.',
          review: 'A strong bullet starts with a verb, states what was done and gives numbers a reader can check.',
          after: 'That is a line an employer can picture and a number they can ask about.',
        },
      },
      { say: 'In an interview, tell the story in four beats: the situation, your task, what you did, and the result. Then say what you would do differently.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you took initiative.” How do you use your test sale?',
          replies: [
            'Say you are a hard worker and leave it there',
            'Tell the situation, what you did and the numbers, then what you would change',
            'Say you have no experience yet',
            'Describe only your idea, not the result',
          ],
          right: 1,
          why: 'A real project with numbers and a lesson answers the question better than a claim. Naming what you would change shows you can learn from results.',
        },
      },
      { say: 'Keep the evidence. Put the plan, the log, the statement and the report in one folder. That folder is the start of a portfolio.' },
      { say: 'And if someone asks to see more, you can. A portfolio is not a boast. It is simply proof that you did the thing.' },
      {
        say: 'Last, what next. You can now read a statement, price, forecast, pitch and run a small test. Each next class goes deeper into one of these.',
        board: {
          title: 'Where to go from here',
          lines: [
            'ACCT 101: keep proper books for a business',
            'ENT 301: find and validate an idea before you build',
            'ENT 302: business models and fast tests',
            'BUS 201 statistics; BUS 202 law and ethics',
          ],
        },
      },
      { pause: 'Questions about the report, the pitch, your résumé line or what to take next? This is your last chance to ask in this class.' },
      {
        explain: {
          ask: 'Explain in your own words what you learned from your test sale, and one thing you would change if you did it again.',
          look: ['sold', 'profit', 'price', 'customers', 'change'],
          model: 'I learned that profit and cash differ, that my time earned less than I hoped, and that customers told me what to change. Next time I would raise the price a little and make only what I expect to sell.',
        },
      },
    ],
    recap: [
      'A one-page report leads with the result and its numbers, then the plan, what customers said and what you will change.',
      'Pitch the project in the four parts, in one minute, aloud, to a real person.',
      'A résumé line starts with a verb and gives numbers: what you did and what happened.',
      'Tell an interview story in four beats, keep the evidence in a folder, and take the next class that deepens what you used.',
    ],
    words: [
      { term: 'results report', means: 'A one-page summary of what you did and what happened, led by the numbers.' },
      { term: 'portfolio', means: 'A folder of your real work, kept to show an employer or lender what you can do.' },
      { term: 'résumé bullet', means: 'One line on a résumé that starts with a verb and gives the result in numbers.' },
      { term: 'interview story', means: 'A short account of real work in four beats: situation, task, action and result.' },
    ],
    homework: {
      deed: 'Finish your project: report, pitch and résumé line',
      how: '1. Write your one-page results report with the five parts, leading with the result in numbers. 2. Write a one-minute pitch with the four parts and say it aloud to a real person, then ask what they remember. 3. Write one résumé bullet that starts with a verb and gives numbers. 4. Write a four-beat interview story and what you would change. 5. Put the plan, log, statement, report and bullet in one folder named for the project. 6. Pick the next class you will take. Keep the folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A florist sold $2,000 of bouquets. The flowers in those bouquets cost $700, and rent and ads cost $900. What is the net income?',
    replies: ['$400', '$1,300', '$1,100', '$2,000'],
    right: 0,
    why: 'Revenue 2,000 − COGS 700 = gross profit $1,300. Minus operating expenses 900 = $400 net income.',
  },
  {
    ask: 'A shop buys 100 mugs at $6 each and sells 60 by month end. How much is cost of goods sold for the month?',
    replies: ['$600', '$240', '$360', '$0'],
    right: 2,
    why: 'COGS counts only the mugs sold: 60 × $6 = $360. The other 40 mugs, $240, remain inventory.',
  },
  {
    ask: 'A stand pays $120 for its spot. Each item sells for $8 and costs $2 to make. How many items must it sell to break even?',
    replies: ['15', '60', '120', '20'],
    right: 3,
    why: 'Each item leaves $8 − $2 = $6. 120 ÷ 6 = 20 items to cover the fixed fee.',
  },
  {
    ask: 'Two friends open a business as a general partnership. The business can’t pay a $30,000 debt. What is true?',
    replies: [
      'The lender is limited to the business’s assets',
      'The lender can pursue each partner’s personal assets',
      'Only the partner who signed is liable',
      'The debt disappears because it is a partnership',
    ],
    right: 1,
    why: 'General partners are personally liable for the partnership’s debts, and each partner can bind it, so the lender can reach each partner’s own assets.',
  },
  {
    ask: 'Which structure is, by default, a legal person separate from its owners and pays its own federal income tax on profit?',
    replies: ['Sole proprietorship', 'General partnership', 'Single-member LLC', 'C corporation'],
    right: 3,
    why: 'A C corporation is its own taxpayer. Sole proprietorships, partnerships and default LLCs pass profit through to the owners’ returns.',
  },
  {
    ask: 'A C corporation earns $200,000 before tax, pays 21% federal corporate tax, and pays out the rest as dividends. How much is paid out?',
    replies: ['$158,000', '$179,000', '$42,000', '$200,000'],
    right: 0,
    why: 'Tax is 0.21 × 200,000 = $42,000. The remaining $158,000 is paid out, and shareholders are taxed on it again.',
  },
  {
    ask: 'A café keeps running out of milk by 10 a.m. Which function should own fixing it?',
    replies: ['Marketing', 'Finance', 'HR', 'Operations'],
    right: 3,
    why: 'Ordering, stocking and supplier timing are operations. The fix is a better ordering rhythm or a second supplier.',
  },
  {
    ask: 'A business spends $2,000 on ads in a month and wins 80 new customers. What is its customer acquisition cost?',
    replies: ['$40', '$25', '$160', '$80'],
    right: 1,
    why: 'CAC = marketing spend ÷ new customers = 2,000 ÷ 80 = $25 per customer.',
  },
  {
    ask: 'A stall starts with $300, spends $200 on stock and $70 on fees, and sells $320 of goods, with $40 of the stock unsold. Which is true?',
    replies: [
      'Profit equals the change in cash',
      'Cash rose $50, and profit is $90 higher than that gain',
      'Profit exceeds the change in cash by the $40 of unsold stock',
      'Profit is lower than cash by the amount of the fees',
    ],
    right: 2,
    why: 'Cash change: 320 − 200 − 70 = +$50. COGS is only the $160 of stock sold, so net income is 320 − 160 − 70 = $90. The $40 gap is the stock still held.',
  },
  {
    ask: 'Which of these is an operating expense rather than part of cost of goods sold?',
    replies: [
      'The market fee for a day’s booth',
      'The wax in candles that sold',
      'The yarn in scarves that sold',
      'Flour in loaves that sold',
    ],
    right: 0,
    why: 'The booth fee is a cost of running the business, not of making an item. The wax, yarn and flour that went into items sold are COGS.',
  },
  {
    ask: 'A shop’s draft statement counts $10,000 of everything it bought as COGS, but $3,000 of it is unsold. Revenue is $25,000 and expenses are $8,000. What is the true net income?',
    replies: ['$7,000', '$15,000', '$10,000', '$18,000'],
    right: 2,
    why: 'Only goods sold are COGS: 10,000 − 3,000 = 7,000. Gross profit is 25,000 − 7,000 = 18,000. Minus expenses of 8,000 is $10,000.',
  },
  {
    ask: 'An item sells for $10 and costs $4 to make. Fixed costs are $90. How many must be sold to earn $150 net profit?',
    replies: ['40', '25', '15', '60'],
    right: 0,
    why: 'The margin is $6. Fixed costs plus the goal are 90 + 150 = 240. 240 ÷ 6 = 40 units.',
  },
  {
    ask: 'An item sells for $15 and costs $9. The seller cuts the price 20%, to $12. To earn the same gross profit, how much must unit sales rise?',
    replies: ['20% more', '50% more', 'A little more', 'Twice as many'],
    right: 3,
    why: 'The margin falls from $6 to $3, so each sale earns half as much. Selling twice as many is the only way to earn the same gross profit.',
  },
  {
    ask: 'A stall starts with $200. Week 1: $500 in, $450 out. Week 2: $100 in, $380 out. What is the cash at the end of week 2?',
    replies: ['$30', '−$30', '$270', '$130'],
    right: 1,
    why: 'Week 1 ends at 200 + 500 − 450 = $250. Week 2: 250 + 100 − 380 = −$30. The owner would be $30 short by the end of week 2, so a fix is needed in week 2 or sooner.',
  },
  {
    ask: 'A shop spends $1,200 on ads and wins 30 customers. Each earns $18 gross profit per order and orders twice. What is the net gain per customer?',
    replies: ['+$36', '+$4', '−$4', '−$40'],
    right: 2,
    why: 'CAC is 1,200 ÷ 30 = $40. Lifetime gross profit is 2 × 18 = $36. Net: 36 − 40 = −$4, so each customer loses a little.',
  },
  {
    ask: 'A business pays $45 to win a customer and earns $15 gross profit per order. How many orders does it take to pay back the $45?',
    replies: ['3', '1', '5', '15'],
    right: 0,
    why: 'Payback is cost to win divided by gross profit per order: 45 ÷ 15 = 3 orders.',
  },
  {
    ask: 'A seller in a state with 5% sales tax rings up a $200 taxable sale. How much of what she collects belongs to the state?',
    replies: ['Nothing', '$200', '$5', '$10'],
    right: 3,
    why: 'Tax is 5% of $200, which is $10. The customer pays $210 and the $10 goes to the state. It is never the seller’s income.',
  },
  {
    ask: 'A worker follows a schedule the owner sets, uses the owner’s equipment and works for no other business. How is she most likely classed?',
    replies: [
      'An independent contractor',
      'An employee',
      'A business partner',
      'Neither of these',
    ],
    right: 1,
    why: 'The owner controls when, where and how she works, which marks an employee. Calling her a contractor to avoid payroll taxes would be illegal.',
  },
  {
    ask: 'Which closing line makes the best specific ask in a pitch to a shop owner?',
    replies: [
      'May I bring three samples to your shop on Thursday at 10?',
      'Maybe we can talk sometime',
      'I hope you will think about it',
      'Let me know if you are interested',
    ],
    right: 0,
    why: 'It is small, specific and dated, so the owner can say yes in one line. The others are open-ended and easy to ignore.',
  },
  {
    ask: 'Your test sale earned $26 against a $30 goal. What is the best next step?',
    replies: [
      'Call the project a failure and stop',
      'Change price, product and place all at once',
      'Choose one change, predict its effect on the numbers, then test again',
      'Move the goal down to $26 so you passed',
    ],
    right: 2,
    why: 'A miss is information. Changing one thing at a time, with a prediction, shows what caused any change. Moving the goal afterward hides the lesson.',
  },
];
