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
      deed: 'Sell something for real and write its income statement',
      how: 'Sell something small this week: a few items on a marketplace app, baked goods to coworkers, an hour of a skill you have. Keep every receipt. Afterward write the statement: revenue, cost of goods (what you spent on the items sold), expenses, and net income. Then write what you would price differently next time.',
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
];
