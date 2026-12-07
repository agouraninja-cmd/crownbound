// ENT 303 — Funding & Financing a Venture. Professor Rafaela Zubiaurre, the Stall
// Workshop, the Launch Yard (Goldmark, the Business Campus).
// Where the money comes from and what each source costs: bootstrapping, debt and SBA-backed
// loans; angels and venture capital; valuation, pre- and post-money, dilution, SAFEs,
// liquidation preference, vesting and the term sheet; the deck and the ask.
// ENT 302 owns the model and unit economics; ENT 304 owns structure, taxes and launching.
// Numbers that tie out:
//   $10,000 at 6% → month 1 interest $50; $20,000 at 8% → $133.33; payment $405.53 × 60 = $24,331.80, interest $4,331.80;
//   SBA guarantee 85% of $100,000 default = $85,000, lender $15,000;
//   $40M fund, 10% at exit → $400M; $60M fund, 12% → $500M;
//   $500k on $2M pre → $2.5M post, 20%; founders 80% → after a 20% round 64%; $150k on $850k pre → 15%;
//   founder 60% → 48%; $100k on $5M post-money SAFE cap → 2%;
//   1x non-participating, $1M for 20%: sale at $3M → $1M back; sale at $10M → $2M converted;
//   burn $25k × 18 = $450k; $450k on $2.55M pre → $3M post, 15%.
// The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ent303-1',
    title: 'Bootstrapping, loans and the SBA',
    minutes: 14,
    goals: [
      'Say what bootstrapping is and what it costs a founder',
      'Tell debt from equity and work out what a loan really costs',
      'Explain what an SBA-backed loan is and who a lender asks to sign',
    ],
    steps: [
      {
        say: 'Welcome to ENT 303. You have a business model that works on paper. Now it needs money. Today: the cheapest money, and the kind you owe back.',
        board: {
          title: 'ENT 303 · Funding a venture',
          lines: [
            'Every dollar comes from somewhere, and each source has a price',
            'Debt: borrow it, repay it with interest, keep your ownership',
            'Equity: sell a share of the company, owe no repayment',
            'Today: bootstrapping, then loans',
          ],
        },
      },
      { say: 'Start with Sunniva. She sells hand-dyed scarves. She did not raise a penny. She bought yarn with her savings and put every sale back into more yarn.' },
      {
        say: 'That is bootstrapping: building a business from your own savings and your sales. No investors and no lender. It is how most small businesses begin.',
        board: {
          title: 'Bootstrapping',
          lines: [
            'Fund it from savings, a day job and early sales',
            'Win: you keep 100% of the company and every decision',
            'Cost: growth is slow, because you can only spend what you have',
            'Risk: it is your own money, and maybe your credit',
          ],
        },
      },
      { say: 'Bootstrapping is not free. Your time has a price, and so does the savings account you drain. Count both before you call it cheap.' },
      { say: 'Bootstrappers get good at one skill: getting customers to pay early. A deposit, a pre-order or a prepaid month is money you did not have to borrow.' },
      { say: 'Be careful with personal credit cards. Many founders use them as startup loans, and they are expensive: rates are often above 20% a year.' },
      {
        check: {
          ask: 'A founder funds her company from savings and early sales. Which is true?',
          replies: [
            'She owns all of it but may grow more slowly',
            'She owes investors a share of profits',
            'She cannot hire anyone',
            'She must repay a bank each month',
          ],
          right: 0,
          why: 'With no outside money she keeps full ownership and control. The cost is speed: growth is capped by her cash.',
        },
      },
      {
        say: 'Now, borrowing. A loan is debt. You get cash today and pay it back with interest. The lender gets no ownership, no matter how big you grow.',
        board: {
          title: 'Debt vs. equity',
          lines: [
            'Debt: repay principal + interest on a schedule, win or lose',
            'Debt: the lender never owns a piece of the company',
            'Equity: nothing to repay, but you give up ownership',
            'Cheap and certain, or expensive and flexible',
          ],
        },
      },
      {
        say: 'Interest is the price of the loan. A 6% yearly rate is 0.5% a month. On $10,000, month one costs $50. Ten thousand times 0.005.',
        board: {
          title: 'Interest in month one',
          lines: [
            'Monthly rate = yearly rate ÷ 12',
            '$10,000 at 6% a year → 6% ÷ 12 = 0.5% a month',
            'Month-1 interest = $10,000 × 0.005 = $50',
            'Each payment cuts the balance, so interest shrinks',
          ],
        },
      },
      {
        solve: {
          title: 'Month-one interest',
          prompt: 'You borrow $20,000 at 8% a year (APR). How much interest do you owe in the first month?',
          answer: 133.33,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$133.33', '133.33'],
          hints: [
            'Monthly rate = 8% ÷ 12.',
            '8% ÷ 12 is about 0.006667. Multiply by $20,000.',
            '20,000 × 0.08 ÷ 12 = 133.33.',
          ],
          solution: 'Monthly rate = 8% ÷ 12 = 0.6667%. Interest = $20,000 × 0.006667 = $133.33 in month 1.',
          after: 'Right. That is month one only. The balance falls each payment, so later months cost less interest.',
        },
      },
      { say: 'Why does the balance matter? Interest is charged on what you still owe. Pay it down and each month’s interest gets smaller.' },
      { say: 'A fixed monthly payment covers that interest plus some of the principal. For $20,000 at 8% over five years, the payment is $405.53.' },
      {
        solve: {
          title: 'The true cost of the loan',
          prompt: 'The payment is $405.53 a month for 60 months on a $20,000 loan. How much interest do you pay in total over the loan?',
          answer: 4331.8,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$4,331.80', '4331.80'],
          hints: [
            'First find everything you pay: payment × number of months.',
            '405.53 × 60 = 24,331.80. That includes the loan itself.',
            'Subtract the $20,000 you borrowed from 24,331.80.',
          ],
          solution: 'Total paid = $405.53 × 60 = $24,331.80. Subtract the $20,000 principal: interest = $4,331.80.',
          after: 'About $4,300 for the use of the money. Ask: does the money earn more than that?',
        },
      },
      {
        say: 'Banks like to lend to businesses with history, and a new one is a risk. So the Small Business Administration, the SBA, steps in. It guarantees.',
        board: {
          title: 'SBA-backed loans',
          lines: [
            'A bank lends; the SBA promises to repay part if you default',
            '7(a): the main program; up to $5 million, general purposes',
            'Guarantee: 85% of loans up to $150,000, 75% above that',
            'Microloans: up to $50,000, from nonprofit lenders',
            '504: long-term loans for buildings and big equipment',
          ],
        },
      },
      { say: 'Say a borrower defaults owing $100,000 on a 7(a) loan under $150,000. The SBA covers 85%: $85,000. The bank loses $15,000. That is why it can say yes.' },
      { say: 'The catch: lenders want a personal guarantee. If you own 20% or more of the business, you sign to repay out of your own pocket if the company cannot.' },
      {
        check: {
          ask: 'A bank approves a 7(a) loan to a new bakery. What does the SBA actually do?',
          replies: [
            'Gives the bakery the money directly',
            'Owns part of the bakery',
            'Guarantees the bank repays part of the loan if the bakery defaults',
            'Pays the interest each month',
          ],
          right: 2,
          why: 'The SBA backs a private lender’s loan. The bakery still repays the bank, and the owners usually sign personal guarantees.',
        },
      },
      {
        lab: {
          title: 'Bootstrapping at a market stall',
          at: 1,
          intro: 'Let’s walk over to the market stalls. Sunniva has her cashbox open. She has funded this stall entirely from her sales.',
          steps: [
            {
              do: 'Open the cashbox',
              see: 'Inside are $412 in bills and coins, and a notebook. She started with $150 of savings for yarn and has not added a dollar since.',
            },
            {
              do: 'Read her notebook',
              see: 'Each Saturday she writes sales, then yarn bought. This week: $260 in, $90 of yarn out. Most of the profit goes straight into next week’s yarn.',
            },
            {
              do: 'Ask what bootstrapping costs her',
              ask: 'A bulk yarn deal would let her make 3x the scarves, but needs $600 now. What does bootstrapping force her to do?',
              replies: [
                'Grow only as fast as her cash allows',
                'Give the supplier part of the company',
                'Stop selling',
              ],
              right: 0,
              why: 'She has $412. Without outside money she buys what she can afford, or waits. Slow growth is the price of keeping all of it.',
            },
            {
              do: 'Weigh a loan',
              ask: 'She could borrow $600 at 10% a year, repaid monthly over one year: about $33 of interest. If the extra scarves bring $200 of profit, is it worth it?',
              replies: [
                'Yes: $200 earned beats about $33 of interest',
                'No: any loan is a bad idea',
                'Only if she gives up ownership',
              ],
              right: 0,
              why: 'Debt is worth it when the money earns clearly more than it costs. A loan for demand she has already seen is far safer than a guess.',
            },
          ],
          record: 'In your own words: what would you bootstrap with, and what would you refuse to risk for your idea?',
          after: 'Bootstrap as far as the facts allow. Borrow when you know what the money will earn.',
        },
      },
      { pause: 'Questions on debt, interest or the SBA? Next time: money from investors, who want something very different.' },
      {
        note: {
          prompt: 'How much money would your idea really need to start, and how much could you fund yourself? Write both numbers and what covers the gap.',
          example: '$3,000 to start. I can cover $1,500 from savings; the rest from pre-orders.',
        },
      },
    ],
    recap: [
      'Bootstrapping means funding with savings and sales: you keep all ownership, but you grow only as fast as your cash.',
      'Debt is repaid with interest and costs you no ownership; equity costs ownership but needs no repayment.',
      'Monthly interest is the yearly rate divided by 12, times the balance; the total interest is payments minus what you borrowed.',
      'The SBA guarantees part of a bank’s loan, and lenders usually ask owners of 20% or more for a personal guarantee.',
    ],
    words: [
      { term: 'bootstrapping', means: 'Building a business from your own savings and sales, with no outside investors.' },
      { term: 'debt', means: 'Money borrowed that must be repaid with interest; the lender gets no ownership.' },
      { term: 'equity', means: 'Ownership in a company; selling equity raises money without a loan.' },
      { term: 'APR', means: 'Annual percentage rate: the yearly cost of a loan, as a percent of the balance.' },
      { term: 'principal', means: 'The amount actually borrowed, before interest.' },
      { term: 'SBA 7(a) loan', means: 'A bank loan partly guaranteed by the Small Business Administration; the SBA’s main program.' },
      { term: 'personal guarantee', means: 'A promise by an owner to repay a business loan from personal assets if the business cannot.' },
    ],
    homework: {
      deed: 'Price your startup costs and find one loan quote',
      how: 'List what your idea needs to launch with a dollar figure for each item. Total it. Then look up the SBA’s “Loans” page at sba.gov and one online loan calculator. Enter your total, a rate of 8% and 3 years, and write down the monthly payment and the total interest.',
      link: 'https://www.sba.gov/funding-programs/loans',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ent303-2',
    title: 'Angels, venture capital and what they want',
    minutes: 14,
    goals: [
      'Describe who angel investors and venture capitalists are',
      'Explain why a VC needs a very large outcome to say yes',
      'Judge whether a business is a fit for venture funding',
    ],
    steps: [
      {
        say: 'Last time we borrowed. Today you sell a share of the company. That is equity, and the people who buy it want something very different from a bank.',
        board: {
          title: 'Selling equity',
          lines: [
            'No monthly payment, and nothing to repay if you fail',
            'The investor owns part of the company, forever',
            'They only win if the company becomes worth much more',
            'So they back big bets, not steady small businesses',
          ],
        },
      },
      { say: 'The first outside money is often from an angel investor. An angel is a wealthy individual who invests their own money in young companies.' },
      {
        say: 'Angels often write checks of tens of thousands of dollars. They invest early, often because they know the field or the founder.',
        board: {
          title: 'Angel investors',
          lines: [
            'Individuals using their own money',
            'Often invest earliest, before the company has much traction',
            'Often have experience, contacts and advice to give',
            'Many join angel groups to share the work of checking deals',
          ],
        },
      },
      { say: 'In the U.S., selling shares is regulated. Most private raises go to accredited investors, a status the SEC defines.' },
      {
        say: 'One kind of accredited investor: someone who earned over $200,000 in each of the last two years, or $300,000 with a spouse. Net worth works too.',
        board: {
          title: 'An accredited investor (SEC)',
          lines: [
            'Income over $200,000 (or $300,000 jointly), two years running',
            'Or net worth over $1 million, not counting the primary home',
            'Other paths exist, such as certain securities licenses',
            'The rules protect people from risking money they cannot lose',
          ],
        },
      },
      {
        check: {
          ask: 'Your cousin earns $60,000 and has $20,000 saved. Is she likely an accredited investor?',
          replies: [
            'Yes, because she is family',
            'No, she does not meet the income or net worth tests',
            'Yes, because she wants to invest',
            'It depends on the startup’s idea',
          ],
          right: 1,
          why: 'Accredited status turns on income or net worth, not relationship or interest. There are other legal routes to raise from friends and family, so ask a lawyer.',
        },
      },
      {
        say: 'Next, venture capital. A VC firm invests mostly other people’s money, raised from limited partners: pensions, universities, wealthy families.',
        board: {
          title: 'How a VC fund works',
          lines: [
            'Limited partners (LPs) put money into the fund',
            'General partners (GPs) run it and pick companies',
            'Typical fees: ~2% a year to run it, ~20% of the profit',
            'A fund lives about ten years, then must pay LPs back',
          ],
        },
      },
      { say: 'The GPs promised the LPs a return. And most startups fail. So one or two winners have to pay for everything else.' },
      {
        say: 'Here is the math that drives VCs. A $40 million fund owns 10% of a company at exit. To return the whole fund, that company must sell for $400 million.',
        board: {
          title: 'The VC math',
          lines: [
            'Ownership at exit × exit value = money back',
            'Fund $40M, owns 10% → exit needed = $40M ÷ 0.10',
            'Exit needed = $400 million, just to return the fund',
            'Most investments fail; a few huge ones carry the fund',
          ],
        },
      },
      {
        solve: {
          title: 'The fund-returner',
          prompt: 'A VC firm has a $60 million fund. It owns 12% of one company at exit. How large, in millions of dollars, must the exit be for that one company to return the whole fund?',
          answer: 500,
          unit: 'million dollars',
          accept: ['$500 million', '500 million', '$500M', '500M'],
          hints: [
            'Money back = ownership × exit value. You want money back = $60 million.',
            '60 = 0.12 × exit. Divide both sides by 0.12.',
            '60 ÷ 0.12 = 500.',
          ],
          solution: 'Money back = ownership × exit. $60M = 0.12 × exit, so exit = $60M ÷ 0.12 = $500 million.',
          after: 'That is why VCs ask “could this be a half-billion-dollar company?” before anything else.',
        },
      },
      { say: 'This is not a judgment of your idea. It is the math of their business. A bakery can be a wonderful life and a bad VC investment.' },
      {
        say: 'So what do they look for? They are betting on a chance at a huge outcome. They check five things, and the first two come before the product.',
        board: {
          title: 'What investors want to see',
          lines: [
            'Team: can these people execute and keep learning?',
            'Market: big enough for a very large company',
            'Traction: proof customers want it (sales, users, growth)',
            'Why now: what has changed to make it possible',
            'A path to an exit: a sale or a public offering',
          ],
        },
      },
      { say: 'Investors also want a reason you, and not someone else, will win. A skill, a head start, a loyal first group of customers: say what it is.' },
      { say: 'Companies raise in stages with names: pre-seed, seed, then Series A, B, and so on. Each round is bigger and expects more proof than the last.' },
      {
        check: {
          ask: 'A founder runs a profitable landscaping company growing 15% a year in one town. Which is the best fit?',
          replies: [
            'A venture capital fund looking for a 100x',
            'Bootstrapping or a bank loan',
            'Selling 50% to an angel',
            'Waiting until it is a billion-dollar market',
          ],
          right: 1,
          why: 'Steady, profitable and local suits cash flow and debt. VCs need a market and growth that can reach very large outcomes; most good businesses do not.',
        },
      },
      {
        lab: {
          title: 'Which money fits which business?',
          at: 0,
          intro: 'Come to the demonstration table. I have four business cards laid out and three funding tags. Let’s match them.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: 'A neighborhood coffee cart earning $4,000 a month profit. Which funding fits best?',
              replies: ['Venture capital', 'Bootstrapping or a small loan', 'A seed round of $5 million'],
              right: 1,
              why: 'It earns steady cash and has a modest ceiling. A small loan or its own profit funds the next cart.',
            },
            {
              do: 'Pick up the second card',
              ask: 'A software company with 5,000 free users, growing 20% a month, in a market worth billions. Which fits?',
              replies: ['Bootstrapping only', 'Venture capital', 'A bank loan with a personal guarantee'],
              right: 1,
              why: 'Fast growth in a huge market is what VC funds. A bank would want steady cash flow, and the growth needs more cash than a loan gives.',
            },
            {
              do: 'Pick up the third card',
              see: 'A woodworking studio, three employees; the owner wants to keep it small and own it. The VC tag will not stay on this card: a fund would push her to grow huge or sell, and she wants neither.',
            },
            {
              do: 'Pick up the fourth card',
              ask: 'A first-time founder with an idea, no product and no sales, wants $20,000 to build a prototype. Who is likeliest to write that check?',
              replies: ['A large VC fund', 'An angel investor or friends and family', 'The SBA directly'],
              right: 1,
              why: 'Very early and small is angel territory. A big fund wants more traction, and the SBA does not invest; it backs loans that banks make.',
            },
          ],
          record: 'In your own words: which kind of money fits your idea, and what is the one reason it does not fit the others?',
          after: 'Match the money to the business. A mismatch is how founders end up forced into a game they did not choose.',
        },
      },
      { pause: 'Any questions about angels or VCs? Next, the numbers: what a company is worth, and what a share of it costs.' },
      {
        explain: {
          ask: 'Explain in your own words why a venture capitalist usually turns down a good but modest business.',
          look: ['fund', 'return', 'big', 'exit', 'most fail'],
          model: 'A VC fund must return many times its money, and most of its investments fail, so a few have to be huge. A good small business cannot become big enough for that math to work.',
        },
      },
    ],
    recap: [
      'Angels are wealthy individuals investing their own money, often very early; U.S. private raises usually go to accredited investors.',
      'A VC fund invests mostly other people’s money from limited partners and must return many times that money within about ten years.',
      'Since most investments fail, a VC needs a few giant outcomes, so it backs large markets and fast growth.',
      'Match the money to the business: steady and local fits loans or bootstrapping; fast and huge can fit venture capital.',
    ],
    words: [
      { term: 'angel investor', means: 'A wealthy individual who invests their own money in a young company.' },
      { term: 'venture capital', means: 'Money from a professional fund that invests in startups it thinks can become very large.' },
      { term: 'limited partner', means: 'An investor in a VC fund, such as a pension or university.' },
      { term: 'general partner', means: 'The firm’s managers who run the fund and pick investments.' },
      { term: 'accredited investor', means: 'A person the SEC defines by income or net worth as allowed to buy many private investments.' },
      { term: 'traction', means: 'Evidence that customers want the product: sales, users, growth.' },
      { term: 'exit', means: 'When investors cash out, usually by an acquisition or a public offering.' },
    ],
    homework: {
      deed: 'Check whether your idea fits venture funding',
      how: 'Write down: the size of your market in dollars, how fast you could grow, and what would count as a good exit. Then answer honestly: could this become a company worth hundreds of millions? Write which funding fits instead if the answer is no.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ent303-3',
    title: 'Valuation, equity and term sheets',
    minutes: 14,
    goals: [
      'Work out ownership from a pre-money valuation and an investment',
      'Calculate how a new round dilutes the founders',
      'Read the main terms in a term sheet and a SAFE',
    ],
    steps: [
      {
        say: 'Say an investor offers money. The two questions are: how much, and for what share? The link between them is the company’s valuation.',
        board: {
          title: 'Valuation, in one line',
          lines: [
            'A company is worth what someone will pay for it',
            'Early on there is little data, so it is negotiation',
            'Valuation sets the price of one percent of the company',
            'Higher valuation → you sell less ownership for the same cash',
          ],
        },
      },
      {
        say: 'Two words matter: pre-money and post-money. Pre-money is the value before the investor’s cash. Post-money is the value after it.',
        board: {
          title: 'Pre-money and post-money',
          lines: [
            'Post-money = pre-money + the new investment',
            'Investor’s share = investment ÷ post-money',
            '$500,000 into $2,000,000 pre → post = $2,500,000',
            'Share = 500,000 ÷ 2,500,000 = 20%',
          ],
        },
      },
      { say: 'A common mistake is dividing by the pre-money. Half a million over two million is 25%. That is wrong. The investor’s cash is already in the company.' },
      {
        solve: {
          title: 'What does the investor own?',
          prompt: 'An angel invests $150,000 in a company with a pre-money valuation of $850,000. What percent of the company does the angel own after the deal?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'First find post-money: pre-money plus the investment.',
            'Post-money = 850,000 + 150,000 = 1,000,000.',
            'Angel’s share = 150,000 ÷ 1,000,000.',
          ],
          solution: 'Post-money = $850,000 + $150,000 = $1,000,000. Share = $150,000 ÷ $1,000,000 = 15%.',
          after: 'Yes: 15%. Notice the founders now own the remaining 85% of a company with more cash in it.',
        },
      },
      {
        say: 'Now dilution. When new shares are created for a new investor, everyone else’s percent shrinks. Your shares are the same; the pie is bigger.',
        board: {
          title: 'Dilution',
          lines: [
            'Founders own 80% after the angel; a new round sells 20%',
            'Everyone existing keeps 80% of what they had',
            '80% × 0.80 = 64% for the founders; angel 20% × 0.80 = 16%',
            'New investor: 20%. Total: 64 + 16 + 20 = 100',
          ],
        },
      },
      { say: 'Dilution is fine if the pie grows more than your slice shrinks. 64% of a $10 million company beats 80% of a $2.5 million one.' },
      {
        solve: {
          title: 'Diluted founders',
          prompt: 'A founder owns 60% of her company. A new round sells 20% of the company to new investors. What percent does the founder own after the round?',
          answer: 48,
          unit: 'percent',
          accept: ['48%', '48 percent'],
          hints: [
            'Existing owners keep 80% of what they had.',
            'Multiply her 60% by 0.8.',
            '0.60 × 0.80 = 0.48.',
          ],
          solution: 'The new investors take 20%, so existing owners hold 80% of the company. 60% × 0.80 = 48%.',
          after: 'Right: 48%. Founders usually dilute with each round, which is why you should know what you are trading.',
        },
      },
      { say: 'Dilution works the same for everyone, you included. Each round, check your own percentage after the money lands, not just the cash.' },
      {
        check: {
          ask: 'A founder owns 50%. A round sells 10% to a new investor. What does the founder own after?',
          replies: ['40%', '45%', '49%', '50%'],
          right: 1,
          why: 'The founder keeps 90% of her old share: 50% × 0.9 = 45%. Subtracting 10 points (40%) is the common mistake.',
        },
      },
      {
        say: 'How do you set a valuation at all? Without sales: comparison and negotiation. With sales: what similar companies sold for, as a multiple of revenue.',
        board: {
          title: 'Rough ways to value a company',
          lines: [
            'Comparables: what similar companies raised or sold for',
            'Revenue multiple: revenue × typical multiple for the field',
            'Example: $400,000 revenue × 2 → about $800,000',
            'Multiples vary a lot by industry, growth and profit',
          ],
        },
      },
      {
        check: {
          ask: 'A company with $300,000 in revenue sees similar firms sell at 3 times revenue. What is that rough value?',
          replies: ['$100,000', '$300,000', '$900,000', '$3,000,000'],
          right: 2,
          why: 'Revenue multiple: $300,000 × 3 = $900,000. It is only a starting point for the real negotiation.',
        },
      },
      { say: 'Treat any formula as a starting point. The real number is what a willing buyer and a willing seller agree to.' },
      {
        say: 'Early investors often skip pricing the company. A SAFE, a simple agreement for future equity, is money that becomes shares at the next priced round.',
        board: {
          title: 'A SAFE',
          lines: [
            'Investor pays now; gets shares later, at the next round',
            'Valuation cap: the highest price the SAFE will convert at',
            'Post-money SAFE: ownership ≈ investment ÷ cap',
            '$100,000 on a $5,000,000 cap → about 2%',
          ],
        },
      },
      { say: 'Y Combinator introduced the SAFE. It is quick and cheap, but it still costs ownership later. Add up what you have promised before you raise again.' },
      {
        say: 'A priced round starts with a term sheet, an outline of the deal. Most of it is non-binding. Valuation is only one line in it.',
        board: {
          title: 'Terms in a term sheet',
          lines: [
            'A term sheet is a non-binding offer outline',
            'Amount, valuation, board seats, option pool',
            'Liquidation preference: who is paid first on a sale',
            'Founder vesting: usually 4 years with a 1-year cliff',
          ],
        },
      },
      { say: 'Vesting protects the company if a founder leaves. Four years with a one-year cliff: nothing the first year, then a quarter at once, then monthly.' },
      {
        lab: {
          title: 'Reading a cap table and a preference',
          at: 0,
          intro: 'Come to the demonstration table. A cap table is a ledger of who owns what. Let’s read one, then see how a liquidation preference works.',
          steps: [
            {
              do: 'Open the cap table',
              see: 'Three rows: Founder 70%, a co-founder 10%, an angel 20%. The angel paid $1,000,000 for 20% in preferred stock with a 1x preference.',
            },
            {
              do: 'Learn the preference',
              see: 'A 1x non-participating preference means: on a sale, the investor takes either their money back ($1,000,000) or their percent, whichever is more.',
            },
            {
              do: 'Sell the company for $3 million',
              ask: 'Which does the angel take: $1,000,000 back, or 20% of $3,000,000?',
              replies: ['$1,000,000 back', '$600,000 as a percent', 'Both'],
              right: 0,
              why: '20% of $3 million is $600,000, less than the $1 million preference. The angel takes $1,000,000, and $2,000,000 is left for everyone else.',
            },
            {
              do: 'Sell for $10 million',
              ask: 'Now what does the angel take?',
              replies: ['$1,000,000 back', '$2,000,000 as 20%', '$3,000,000'],
              right: 1,
              why: '20% of $10 million is $2,000,000, more than the $1 million preference. The angel converts to common and takes the larger amount.',
            },
          ],
          record: 'In your own words: why would a founder care about the liquidation preference even if the company does well?',
          after: 'The headline valuation is not the whole deal. The small print decides who gets paid first.',
        },
      },
      { say: 'One last habit: after every deal, update the cap table. A founder who cannot say who owns what is a founder an investor will worry about.' },
      { pause: 'Questions about valuation, dilution or a term sheet? Before you sign any, hire a lawyer who does startup financings.' },
      {
        note: {
          prompt: 'Imagine raising money. How much would you want, at what valuation, and what percent would you be willing to sell? Do the math.',
          example: 'I want $200,000. At $1,800,000 pre-money, post is $2,000,000, so I sell 10%.',
        },
      },
    ],
    recap: [
      'Post-money equals pre-money plus the investment, and the investor’s share is the investment divided by post-money.',
      'New shares dilute everyone: a founder keeps (1 − the new percent) of her old share, not minus the new percent.',
      'Valuation early on is negotiated; revenue multiples and comparables are starting points only.',
      'A SAFE converts to shares later; a term sheet’s liquidation preference and vesting matter as much as the valuation.',
    ],
    words: [
      { term: 'valuation', means: 'The agreed worth of a company, which sets the price of a share of it.' },
      { term: 'pre-money', means: 'A company’s valuation before a new investment is added.' },
      { term: 'post-money', means: 'The valuation after the investment: pre-money plus the new money.' },
      { term: 'dilution', means: 'The drop in existing owners’ percentage when new shares are issued.' },
      { term: 'SAFE', means: 'Simple agreement for future equity: money now that converts to shares at a later priced round.' },
      { term: 'liquidation preference', means: 'The right of an investor to be paid first, or a multiple of their money, on a sale.' },
      { term: 'vesting', means: 'Earning ownership over time, such as four years with a one-year cliff.' },
      { term: 'term sheet', means: 'A non-binding outline of the main terms of an investment.' },
    ],
    homework: {
      deed: 'Build your own mini cap table',
      how: 'In a spreadsheet list the founders and their percent, now. Then model a raise: pick an amount and a pre-money valuation, compute the investor’s share and the new founder percentages. Run it a second time for a later round that sells 20%. Notice what you keep.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ent303-4',
    title: 'Pitching: the deck and the ask',
    minutes: 14,
    goals: [
      'Lay out a short pitch deck in a logical order',
      'Work out how much to ask for and what it buys',
      'Write a clear ask with an amount, a timeline and a milestone',
    ],
    steps: [
      {
        say: 'A pitch is a short story that ends in a question. Alderic, our mentor, says it best: most pitches fail because the ask is missing or fuzzy.',
        board: {
          title: 'The pitch',
          lines: [
            'A short talk, often about ten minutes, with a short deck',
            'It tells a story: a problem, an answer, proof, a plan',
            'It ends with an ask: how much, and what it buys',
            'The goal: a next meeting, not a final yes',
          ],
        },
      },
      { say: 'Investors see many pitches. They decide fast whether they want more. Your first aim is not the check. It is a second conversation.' },
      {
        say: 'Here is a standard order for a deck. Each slide answers one question an investor is already asking.',
        board: {
          title: 'The deck, slide by slide',
          lines: [
            '1 Problem  2 Solution  3 Market  4 Product',
            '5 Traction: sales, users, a first-sale story',
            '6 Business model  7 Competition  8 Team',
            '9 Financials and plan  10 The ask',
          ],
        },
      },
      { say: 'Guy Kawasaki’s rule is a good guide: ten slides, twenty minutes, nothing under thirty-point type. Ours is ten minutes, so be briefer.' },
      { say: 'Lead with the problem, in a person’s terms: “Sunniva’s customers could not find warm scarves in colors they liked.” A face beats a statistic.' },
      { say: 'Traction is your strongest slide. Real sales beat a clever slide. Show numbers: customers, revenue, repeat buyers, growth since last month.' },
      {
        check: {
          ask: 'A founder has 40 paying customers but spends five minutes on a slide of her logo and mission. What should she fix?',
          replies: [
            'Add a slide of the mission statement',
            'Move traction up and cut slides that show no proof',
            'Remove the team slide',
            'Add more animation',
          ],
          right: 1,
          why: 'Forty paying customers is her best evidence. Investors want proof early; a logo slide does not prove demand.',
        },
      },
      {
        check: {
          ask: 'Which ask is built the right way?',
          replies: [
            'We need $1 million because that is what others raise',
            'We burn $20,000 a month and need 18 months: $360,000',
            'Whatever the investor will give',
            'Ten percent of the company, amount to be decided',
          ],
          right: 1,
          why: 'It starts from real spending and a stated runway. The others copy a number, leave it open, or give no reason.',
        },
      },
      {
        say: 'Now the ask. Do not pull a number from the air. Work backward: how many months must the money last, and what do you spend each month?',
        board: {
          title: 'How to size the ask',
          lines: [
            'Burn = money spent per month, beyond what comes in',
            'Ask = monthly burn × months of runway you want',
            'Common target: 18 to 24 months to hit the next milestone',
            '$25,000 a month × 18 months = $450,000',
          ],
        },
      },
      {
        solve: {
          title: 'Size the ask',
          prompt: 'Your company burns $25,000 a month. You want 18 months of runway, with no cushion. How much do you ask for?',
          answer: 450000,
          unit: 'dollars',
          accept: ['$450,000', '450000', '450k', '$450k'],
          hints: [
            'Ask = burn × months.',
            'Multiply 25,000 by 18.',
            '25,000 × 18 = 450,000.',
          ],
          solution: 'Ask = monthly burn × months of runway = $25,000 × 18 = $450,000.',
          after: 'That is the amount. Next, say what it buys and what share you give up.',
        },
      },
      { say: 'Say the ask in one breath. Amount, time and result: “We are raising $450,000 to last eighteen months and reach 2,000 paying customers.”' },
      {
        say: 'Tie the ask to the cap table. If you raise $450,000 at a $2.55 million pre-money, the post-money is $3 million, so you are selling 15%.',
        board: {
          title: 'The ask, in full',
          lines: [
            'Raise: $450,000  ·  Pre-money: $2,550,000',
            'Post-money = 2,550,000 + 450,000 = $3,000,000',
            'Sold = 450,000 ÷ 3,000,000 = 15%',
            'Milestone: 2,000 customers, ready for the next round',
          ],
        },
      },
      { say: 'Prepare for questions. Know your numbers: what you spend, what a customer costs, when cash runs out. When you don’t know, say how you will find out.' },
      { say: 'A pitch is also a rehearsal. The first time you say it aloud, you will find the slides that do not make sense. Do it before the investor does.' },
      { say: 'Be honest about risks. Investors respect a founder who names the biggest risk first and says how she will test it. Hiding it ends the conversation.' },
      {
        lab: {
          title: 'A pitch on the stage',
          at: 2,
          intro: 'Come up to the pitch stage. You will walk through a short pitch with Alderic in the front row. Let’s see what lands and what falls flat.',
          steps: [
            {
              do: 'Open with the problem',
              see: 'You say: “Students waste $40 a semester on bikes they can’t get repaired.” Alderic nods and writes it down. A concrete number holds his attention.',
            },
            {
              do: 'Show the traction slide',
              ask: 'You have 12 paying customers in six weeks. How do you say it?',
              replies: [
                '“We’re doing really well and growing fast.”',
                '“Twelve paying customers in six weeks, nine came back twice.”',
                '“We have lots of interest.”',
              ],
              right: 1,
              why: 'Specific numbers are proof. “Interest” and “doing well” are claims; paying customers who came back are evidence.',
            },
            {
              do: 'Make the ask',
              ask: 'Which closing line is the clearest?',
              replies: [
                '“We’re looking for some funding to grow.”',
                '“We’d like $450,000 for 18 months, to reach 2,000 customers.”',
                '“What would you invest?”',
              ],
              right: 1,
              why: 'It has an amount, a time and a result. The vague ones leave the investor to guess, and they usually do not.',
            },
            {
              do: 'Take a hard question',
              see: 'Alderic asks: “What if a big competitor copies you?” You answer calmly with your edge, your customers and your next step. He says: “That answer was straight. Good.”',
            },
          ],
          record: 'In your own words: what is the one number you would most want an investor to remember from your pitch?',
          after: 'Short, specific and honest. That is the whole craft.',
        },
      },
      { pause: 'Questions on the deck or the ask? Next you will write your own ask.' },
      {
        code: {
          title: 'Write the ask',
          kind: 'write',
          prompt: 'Write the closing “ask” of a pitch for a campus bike-repair company in three to five sentences. Give a dollar amount, how many months it lasts, and the milestone it reaches.',
          starter: 'We are raising',
          tests: [
            { name: 'States a dollar amount', uses: '\\$\\s?\\d' },
            { name: 'Gives the months as a number, like 18 months', uses: '\\d+\\s*(-\\s*)?months?', flags: 'i' },
            { name: 'Names a milestone or goal it reaches', uses: '\\b(reach|milestone|customers|revenue|launch|hire)', flags: 'i' },
            { name: 'Between three and five sentences', sentences: [3, 5] },
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'No vague “some funding”', lacks: 'some funding', flags: 'i' },
          ],
          hints: [
            'Start with the amount: “We are raising $150,000.”',
            'Then the time and what it buys: “That gives us 18 months to reach…”',
            'Close with the result, such as a number of customers or monthly revenue.',
          ],
          solution: 'We are raising $150,000. That gives us 18 months of runway to hire two more mechanics and reach 1,500 repairs a semester. We will use it for tools, a van and local marketing. Hitting that mark makes us ready to open a second campus.',
          review: 'The professor looks for a specific amount, a runway in months, a concrete milestone, and a plain statement of what the money is used for. Vagueness is the main flaw.',
          after: 'Clear and specific. That is an ask an investor can say yes or no to.',
        },
      },
      {
        note: {
          prompt: 'Write your own ask in one sentence: the amount, how many months it lasts, and the milestone it buys.',
          example: 'I am raising $150,000 for 18 months, to reach 1,500 repairs a semester.',
        },
      },
    ],
    recap: [
      'A pitch is a short story that ends in an ask; the goal is the next meeting.',
      'A usual deck runs problem, solution, market, product, traction, model, competition, team, financials, ask.',
      'Size the ask backward: monthly burn times the months of runway to the next milestone.',
      'Tie the ask to ownership, state it in one breath, and answer hard questions honestly.',
    ],
    words: [
      { term: 'pitch', means: 'A short talk and deck that tells investors why to back a company.' },
      { term: 'the ask', means: 'The amount you are raising, what it lasts and what it will achieve.' },
      { term: 'burn rate', means: 'The money a company spends each month beyond what comes in.' },
      { term: 'runway', means: 'How many months the company can operate before its cash runs out.' },
      { term: 'traction', means: 'Proof of demand: customers, revenue and growth.' },
      { term: 'milestone', means: 'A clear goal the funding is meant to reach before the next raise.' },
    ],
    homework: {
      deed: 'Draft a ten-slide deck and give it to one person',
      how: 'Open a slide tool or paper and make ten slides in the order from today. Put one sentence and one number on each. Calculate your ask from burn times months. Then give the pitch in ten minutes to one friend and ask: what was unclear, and what would you ask me?',
    },
  },

  // ═════════════════ UNIT 2 · PRACTICE ═════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ent303-5',
    title: 'Practice: reading a loan offer end to end',
    minutes: 14,
    goals: [
      'Work out a loan’s payment and its total interest with a spreadsheet formula',
      'Check whether a business can afford a loan with the debt service coverage ratio',
      'Turn a factor rate or a fee into a true cost before comparing offers',
    ],
    steps: [
      {
        say: 'Welcome to unit 2. Unit 1 named the ideas. Now we practice them on real offers until you can read one in five minutes. First: a loan, end to end.',
        board: {
          title: 'ENT 303 · Unit 2: Practice',
          lines: [
            '5 A loan offer, end to end',
            '6 A cap table across rounds',
            '7 SAFEs and notes when they convert',
            '8 Checking a plan before anyone sees it',
          ],
        },
      },
      { say: 'In lesson 1 you found month-one interest by hand. Real offers come as a payment, a term and fees. You need the whole cost, not just month one.' },
      {
        say: 'Here is the payment formula. You will rarely do it by hand: a spreadsheet’s PMT function does it. But know what goes in.',
        board: {
          title: 'The monthly payment',
          lines: [
            'Payment = P × r ÷ (1 − (1 + r)^−n)',
            'P = amount borrowed · r = monthly rate · n = months',
            'Spreadsheet: =PMT(9%/12, 60, -50000)',
            '$50,000 at 9% for 5 years → $1,037.92 a month',
          ],
        },
      },
      { say: 'Worked example. Lena runs a print shop and is offered $50,000 at 9% for five years. The monthly rate is 0.75%, there are 60 payments: $1,037.92.' },
      { say: 'Now you do the next step yourself. The total paid is the payment times the months. Take away what was borrowed, and the rest is interest.' },
      {
        solve: {
          title: 'Total interest on Lena’s loan',
          prompt: 'Lena pays $1,037.92 a month for 60 months on a $50,000 loan. How much interest does she pay in total?',
          answer: 12275.2,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$12,275.20', '12275.20'],
          hints: [
            'Total paid = payment × number of months.',
            '1,037.92 × 60 = 62,275.20.',
            'Subtract the $50,000 she borrowed.',
          ],
          solution: 'Total paid = $1,037.92 × 60 = $62,275.20. Interest = $62,275.20 − $50,000 = $12,275.20.',
          after: 'About $12,300 for five years of $50,000. Now the lender’s question: can she pay it?',
        },
      },
      {
        say: 'Lenders ask one number first: the debt service coverage ratio, DSCR. It compares the cash the business makes with the loan payments it owes.',
        board: {
          title: 'Debt service coverage ratio',
          lines: [
            'DSCR = yearly cash available ÷ yearly loan payments',
            'Below 1.0: the business cannot cover its payments',
            'Many lenders want about 1.25 or more',
            'Lena: $1,037.92 × 12 = $12,455 a year in payments',
          ],
        },
      },
      {
        solve: {
          title: 'Can Lena afford it?',
          prompt: 'Lena’s shop has $18,700 a year of cash available to pay debt. Her loan payments are $12,455 a year. What is her DSCR? Give two decimal places.',
          answer: 1.5,
          tolerance: 0.02,
          accept: ['1.50', '1.5x', '1.50x'],
          hints: [
            'DSCR = cash available ÷ loan payments.',
            'Divide 18,700 by 12,455.',
          ],
          solution: 'DSCR = $18,700 ÷ $12,455 = 1.50. She earns $1.50 of cash for every $1 she owes, above the usual 1.25 bar.',
          after: 'A 1.5 gives a lender comfort: her cash could fall by a third and she could still pay.',
        },
      },
      {
        check: {
          ask: 'A business has a DSCR of 0.9 on a proposed loan. What does that tell the lender?',
          replies: [
            'The loan is very safe',
            'The business does not make enough cash to cover the payments',
            'The interest rate is 9%',
            'The owner has 90% of the collateral',
          ],
          right: 1,
          why: 'Below 1.0 means less than $1 of cash for every $1 of payments. The lender will cut the amount, stretch the term or say no.',
        },
      },
      { say: 'Now the mistakes people really make. The first: comparing only the monthly payment. A longer term makes the payment small and the total cost big.' },
      {
        say: 'The second: reading a factor rate as an interest rate. A merchant cash advance quotes a factor, and it is far dearer than it looks.',
        board: {
          title: 'A factor rate is not an APR',
          lines: [
            'Merchant cash advance: $20,000 at a factor of 1.35',
            'You repay $20,000 × 1.35 = $27,000',
            'Often taken back from daily card sales within months',
            '$7,000 over 6 months is a very high yearly rate',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of a cash advance',
          prompt: 'A shop takes a $20,000 merchant cash advance at a factor rate of 1.35. How much does the advance cost, in dollars, beyond the $20,000?',
          answer: 7000,
          unit: 'dollars',
          accept: ['$7,000', '7000', '7k'],
          hints: [
            'Repaid = amount × factor rate.',
            '20,000 × 1.35 = 27,000.',
            'Cost = repaid − the amount received.',
          ],
          solution: 'Repaid = $20,000 × 1.35 = $27,000. Cost = $27,000 − $20,000 = $7,000.',
          after: 'Seven thousand dollars, paid back in months. Lena’s bank loan costs $12,275 over five full years on more than twice the money.',
        },
      },
      { say: 'Lenders also look at the term. Match it to what the money buys: a five-year loan for an oven, not for one month’s payroll.' },
      { say: 'The third mistake: forgetting fees. A 3% origination fee on $50,000 is $1,500 taken off the top. You get $48,500 and repay $50,000.' },
      {
        check: {
          ask: 'Which $10,000 offer costs less? A: a cash advance at a factor of 1.3. B: a one-year bank loan at 10% APR, paid monthly.',
          replies: [
            'A, because 1.3 is a small number',
            'B: its interest is about $550, against $3,000 for A',
            'They cost the same',
            'A, because there is no monthly payment',
          ],
          right: 1,
          why: 'A costs $10,000 × 0.3 = $3,000. B’s twelve payments of about $879 total about $10,550, so about $550 of interest.',
        },
      },
      {
        say: 'Check your own work every time. Three quick tests catch most errors in a loan sheet.',
        board: {
          title: 'Check your loan math',
          lines: [
            'Payment × months must be more than the amount borrowed',
            'Interest in month one = balance × APR ÷ 12',
            'Total cost = everything paid − cash actually received',
            'DSCR above 1.25 before you sign, with a cushion',
          ],
        },
      },
      { say: 'If any test fails, look for a monthly rate entered as a yearly one. That is the most common spreadsheet slip: 9 instead of 9%/12.' },
      { pause: 'Questions on payments, DSCR or factor rates? Next time we follow a cap table through two rounds of investment.' },
      {
        note: {
          prompt: 'Write the three numbers you would ask for on any loan offer before signing, and why each matters to you.',
          example: 'Total cost in dollars, because the payment hides it. APR, to compare offers. All fees, because they cut what I receive.',
        },
      },
    ],
    recap: [
      'A spreadsheet’s PMT function gives the payment; payment × months − amount borrowed gives the total interest.',
      'DSCR is yearly cash available ÷ yearly loan payments; lenders often want about 1.25 or more.',
      'A factor rate is not an APR: multiply it out to the dollars repaid and compare total costs.',
      'Fees cut the cash you receive, so the true cost is everything paid minus what actually reached you.',
    ],
    words: [
      { term: 'amortization', means: 'Paying off a loan with regular payments that cover interest and part of the principal.' },
      { term: 'PMT', means: 'The spreadsheet function that works out a loan’s fixed payment from the rate, term and amount.' },
      { term: 'DSCR', means: 'Debt service coverage ratio: yearly cash available to pay debt divided by yearly loan payments.' },
      { term: 'merchant cash advance', means: 'A lump sum repaid from a share of future card sales, priced with a factor rate.' },
      { term: 'factor rate', means: 'A multiplier, such as 1.35, that sets the total repaid on a cash advance; not an interest rate.' },
      { term: 'origination fee', means: 'A fee a lender charges to make a loan, often taken out of the amount you receive.' },
    ],
    homework: {
      deed: 'Compare two real loan offers in a spreadsheet',
      how: '1. Open a spreadsheet. 2. Make a row for each of two offers you can look up for free: your bank’s small-business loan page, a credit union, or the SBA microloan page. Use their posted or sample rates. 3. For each, enter amount, APR, months and fees, and use =PMT() for the payment. 4. Add total paid, total interest and fees. 5. Write one line: which you would choose and why. Do not apply for anything.',
      link: 'https://www.sba.gov/funding-programs/loans/microloans',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ent303-6',
    title: 'Practice: a cap table across rounds',
    minutes: 14,
    goals: [
      'Carry a cap table through a seed round and a Series A',
      'Show how an option pool placed in the pre-money dilutes only the founders',
      'Check a cap table so every column adds to 100%',
    ],
    steps: [
      {
        say: 'In lesson 3 you diluted a founder once. Real companies raise again and again. Today you carry one company through two rounds without losing a percent.',
        board: {
          title: 'A cap table across rounds',
          lines: [
            'One row per owner, one column per round',
            'Each round: existing owners × (1 − new share sold)',
            'Add the new investor’s row, then check the total is 100%',
            'Today: Kestrel Labs, from founding to Series A',
          ],
        },
      },
      { say: 'Kestrel Labs has two founders, Odile at 60% and Ravi at 40%. A seed investor buys 20% of the company. Watch each founder keep 80% of their old share.' },
      {
        say: 'Worked example, the seed round. Everyone already there is multiplied by 0.8. The seed investor’s row is 20%. Then add the column up.',
        board: {
          title: 'After the seed round (20% sold)',
          lines: [
            'Odile: 60% × 0.8 = 48%',
            'Ravi: 40% × 0.8 = 32%',
            'Seed investor: 20%',
            'Check: 48 + 32 + 20 = 100',
          ],
        },
      },
      { say: 'Now you do the Series A. It sells 25% of the company to a new fund. Every existing owner, the seed investor too, keeps three quarters of their share.' },
      {
        solve: {
          title: 'The seed investor after Series A',
          prompt: 'The seed investor owns 20%. A Series A sells 25% of the company to a new fund. What percent does the seed investor own after the Series A?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'Existing owners keep 1 − 0.25 = 0.75 of their share.',
            'Multiply 20% by 0.75.',
          ],
          solution: 'After the A, existing owners hold 75% of the company. 20% × 0.75 = 15%. Odile has 36%, Ravi 24%, the fund 25%: 36 + 24 + 15 + 25 = 100.',
          after: 'Right: 15%. Investors are diluted too, which is why some ask for the right to buy into the next round.',
        },
      },
      {
        say: 'Now a real trap: the option pool. Investors want shares set aside for future hires, and they want them counted in the pre-money.',
        board: {
          title: 'The option pool shuffle',
          lines: [
            'Offer: $2M at an $8M pre-money, post-money $10M',
            'Investor: $2M ÷ $10M = 20%',
            'Term: a 15% option pool, counted inside the pre-money',
            'Founders: 100% − 20% − 15% = 65%, not 80%',
          ],
        },
      },
      { say: 'The pool is real value: 15% of $10 million is $1.5 million. Inside the pre-money, only the founders pay for it. Their true pre-money is $6.5 million.' },
      {
        solve: {
          title: 'The founders after a pool',
          prompt: 'An investor puts in $3M at a $9M pre-money. The term sheet adds a 10% option pool, counted in the pre-money. What percent do the founders own after?',
          answer: 65,
          unit: 'percent',
          accept: ['65%', '65 percent'],
          hints: [
            'Post-money = 9 + 3 = $12M. The investor owns 3 ÷ 12.',
            'The investor owns 25%, and the pool is 10%.',
            'Founders = 100% − 25% − 10%.',
          ],
          solution: 'Post-money = $9M + $3M = $12M. Investor = $3M ÷ $12M = 25%. Pool = 10%. Founders = 100% − 25% − 10% = 65%.',
          after: 'Sixty-five, not seventy-five. Ask for a pool sized to a real hiring plan, not a round number.',
        },
      },
      {
        check: {
          ask: 'Why do investors usually want the new option pool counted in the pre-money?',
          replies: [
            'It makes the company worth more',
            'The pool then dilutes the founders, not the new investor',
            'The law requires it',
            'It gives employees more salary',
          ],
          right: 1,
          why: 'Shares created before the money lands come out of the existing owners. The new investor’s percent is untouched.',
        },
      },
      {
        lab: {
          title: 'Kestrel’s cap table, round by round',
          at: 0,
          intro: 'Come to the demonstration table. Kestrel’s cap table is laid out on cards, one per owner. We will move it through the Series A together.',
          steps: [
            {
              do: 'Lay out the cards after the seed',
              see: 'Four cards: Odile 48%, Ravi 32%, Seed investor 20%, and a blank card for the Series A fund. A note says the A sells 25% and adds a 10% pool inside the pre-money.',
            },
            {
              do: 'Place the new cards first',
              see: 'You set the fund’s card at 25% and a new pool card at 10%. That leaves 65% for the three old owners together, so each keeps 65 ÷ 100 of their share.',
            },
            {
              do: 'Work out Odile’s card',
              ask: 'Odile held 48%. Old owners now share 65% of the company. What is her new percent?',
              replies: ['31.2%', '36%', '48%', '23%'],
              right: 0,
              why: '48% × 0.65 = 31.2%. Ravi: 32% × 0.65 = 20.8%. Seed: 20% × 0.65 = 13%.',
            },
            {
              do: 'Add the column',
              ask: 'Odile 31.2, Ravi 20.8, seed 13, pool 10, fund 25. What is the total?',
              replies: ['100%', '95%', '110%'],
              right: 0,
              why: '31.2 + 20.8 + 13 + 10 + 25 = 100. A column that does not add to 100 means a slip somewhere.',
            },
          ],
          record: 'In your own words: who paid for the option pool in this round, and how could a founder push back?',
          after: 'Round by round, the same two moves: shrink the old rows, add the new ones, check the total.',
        },
      },
      { say: 'Common mistakes: subtracting points instead of multiplying, and forgetting the pool.' },
      { say: 'A third mistake is forgetting SAFEs that convert in the round. They take a share too, and next lesson adds them to the table.' },
      {
        say: 'Check your own cap table with three habits. A tidy one is something investors notice and respect.',
        board: {
          title: 'Check the cap table',
          lines: [
            'Every column adds to exactly 100%',
            'Each old row × (1 − sold − new pool) after a round',
            'Keep shares as well as percents: shares never shrink',
            'Save a dated copy of the table after every deal',
          ],
        },
      },
      { say: 'Founders can push back on the pool. Bring a hiring plan for the next 18 months and size the pool to the people on it.' },
      { say: 'Real cap tables count shares, not only percents. Percents change every round; a founder’s number of shares stays the same unless she sells.' },
      {
        check: {
          ask: 'A cap table’s column adds up to 104%. What is the most likely mistake?',
          replies: [
            'The company is worth 4% more',
            'An old row was not diluted, or the pool was counted twice',
            'A founder sold shares',
            'Nothing; rounding always adds 4%',
          ],
          right: 1,
          why: 'If the new rows are right, the extra must come from an owner left at their old percent, or a pool counted twice.',
        },
      },
      { say: 'Tools for this are everyday ones: a spreadsheet at the start, and later cap table software such as Carta or Pulley that your lawyer can read.' },
      { pause: 'Questions on rounds, pools or checking the columns? Ask now. Next we add SAFEs and notes to the table.' },
      {
        explain: {
          ask: 'Explain to a friend why a founder can own a smaller percent after a round and still be richer.',
          look: ['percent', 'value', 'pie', 'valuation', 'shares'],
          model: 'Her shares stay the same, but new money makes the company worth more. A smaller slice of a much bigger pie can be worth more than a big slice of a small one.',
        },
      },
    ],
    recap: [
      'After each round every existing owner keeps (1 − the share sold) of their old percent, investors included.',
      'An option pool counted in the pre-money dilutes only the existing owners, so founders pay for it.',
      'Every column of a cap table must add to 100%; keep share counts too, since shares never shrink.',
      'Save a dated copy after every deal; a spreadsheet is fine early, cap table software later.',
    ],
    words: [
      { term: 'cap table', means: 'The ledger of who owns what in a company, in shares and percents.' },
      { term: 'option pool', means: 'Shares set aside to give future employees as stock options.' },
      { term: 'option pool shuffle', means: 'Counting a new option pool in the pre-money so that only existing owners are diluted by it.' },
      { term: 'Series A', means: 'Usually the first large priced round from venture funds, after a seed round.' },
      { term: 'pro rata right', means: 'An investor’s right to buy enough of a later round to keep their percent.' },
    ],
    homework: {
      deed: 'Model three rounds in a cap table spreadsheet',
      how: '1. In a spreadsheet, list two made-up founders at 50% each. 2. Add a column for a seed round selling 20%, a Series A selling 25% with a 10% pool in the pre-money, and a Series B selling 15%. 3. Use formulas: each old row times (1 − sold − pool). 4. Add a total row and make sure every column shows 100%. 5. Write one line on what surprised you.',
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ent303-7',
    title: 'Practice: SAFEs and notes when they convert',
    minutes: 14,
    goals: [
      'Add up what several post-money SAFEs will own when they convert',
      'Choose between a valuation cap and a discount, as the investor will',
      'Work out what a convertible note converts with its interest',
    ],
    steps: [
      {
        say: 'In lesson 3 a SAFE was money now, shares later. Today we follow SAFEs and notes to the day they become shares. That is where founders get surprised.',
        board: {
          title: 'When early money converts',
          lines: [
            'SAFE: no interest, no due date; converts at a priced round',
            'Convertible note: a loan with interest and a maturity date',
            'Both usually carry a valuation cap, a discount, or both',
            'At conversion they become rows on the cap table',
          ],
        },
      },
      { say: 'Worked example. Mira raised $250,000 on a post-money SAFE with a $5 million cap. Roughly, her investor will own $250,000 ÷ $5,000,000, which is 5%.' },
      { say: 'Mira was busy, so she raised again: $500,000 on a SAFE with a $10 million cap. That is also about 5%. Founders often forget to add the two.' },
      {
        say: 'This habit is called adding up the stack. Every SAFE you sign is a slice you have already promised away.',
        board: {
          title: 'Add up the SAFE stack',
          lines: [
            'Post-money SAFE: ownership ≈ investment ÷ cap',
            '$250,000 ÷ $5,000,000 = 5%',
            '$500,000 ÷ $10,000,000 = 5%',
            'Promised before the round: 10% of the company',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the whole stack',
          prompt: 'A founder signs three post-money SAFEs: $100,000 at a $4M cap, $300,000 at a $6M cap and $200,000 at an $8M cap. About what total percent have the SAFEs been promised?',
          answer: 10,
          unit: 'percent',
          accept: ['10%', '10 percent'],
          hints: [
            'Work out each one: investment ÷ cap.',
            '100k ÷ 4M = 2.5%; 300k ÷ 6M = 5%; 200k ÷ 8M = 2.5%.',
            'Add the three.',
          ],
          solution: '$100,000 ÷ $4M = 2.5%. $300,000 ÷ $6M = 5%. $200,000 ÷ $8M = 2.5%. Total = 2.5 + 5 + 2.5 = 10%.',
          after: 'Ten percent, gone before the Series A even starts. Keep a running total in your cap table.',
        },
      },
      { say: 'Then the priced round dilutes the SAFE holders like everyone else. If the Series A sells 20%, a 10% stack becomes 8% after the round.' },
      {
        say: 'Now the discount. Many notes and some SAFEs give the early investor a lower share price than the new round pays. The investor takes the better deal.',
        board: {
          title: 'Cap or discount: the lower price wins',
          lines: [
            'Series A price: $2.00 a share',
            '20% discount → $2.00 × 0.80 = $1.60 a share',
            'If the cap gives $1.25 a share, the investor takes $1.25',
            'Shares = investment ÷ the lower price',
          ],
        },
      },
      {
        solve: {
          title: 'Shares at the discount',
          prompt: 'A SAFE of $100,000 has a 20% discount and no cap. The Series A price is $2.00 a share. How many shares does the SAFE holder get?',
          answer: 62500,
          unit: 'shares',
          accept: ['62,500'],
          hints: [
            'The discounted price is $2.00 × (1 − 0.20).',
            'That is $1.60 a share.',
            'Shares = $100,000 ÷ $1.60.',
          ],
          solution: 'Price = $2.00 × 0.80 = $1.60. Shares = $100,000 ÷ $1.60 = 62,500 shares.',
          after: 'Right. A new investor paying full price would get only 50,000 shares for the same money.',
        },
      },
      {
        check: {
          ask: 'The Series A price is $3.00. A SAFE’s discount gives $2.40 and its cap gives $1.80 a share. Which price does the SAFE convert at?',
          replies: ['$3.00', '$2.40', '$1.80', 'The average, $2.10'],
          right: 2,
          why: 'The investor gets whichever price is lower, so the most shares: here the cap’s $1.80.',
        },
      },
      {
        say: 'A convertible note is debt that turns into equity. It earns interest, and the interest converts too. It also has a maturity date, when it is due.',
        board: {
          title: 'A convertible note',
          lines: [
            '$100,000 at 6% simple interest',
            'Converts at a round 18 months later',
            'Interest = $100,000 × 6% × 1.5 years = $9,000',
            'Converts: $109,000, at the cap or discount price',
          ],
        },
      },
      {
        solve: {
          title: 'What the note converts',
          prompt: 'A $150,000 convertible note carries 8% simple interest a year. It converts at a priced round 2 years later. How much converts into shares, principal plus interest?',
          answer: 174000,
          unit: 'dollars',
          accept: ['$174,000', '174k'],
          hints: [
            'Simple interest = principal × rate × years.',
            '150,000 × 0.08 × 2 = 24,000.',
            'Add it to the $150,000.',
          ],
          solution: 'Interest = $150,000 × 0.08 × 2 = $24,000. It converts $150,000 + $24,000 = $174,000.',
          after: 'Yes. And if no round comes by the maturity date, the investor can ask for the money back.',
        },
      },
      { say: 'That is the real difference. A SAFE has no due date. A note is a loan: reach its maturity date with no round, and you must renegotiate or repay.' },
      { say: 'In practice most note holders agree to extend the date. But they do not have to, and that gives them a say at a hard moment.' },
      {
        check: {
          ask: 'Why might a founder prefer a SAFE to a convertible note?',
          replies: [
            'A SAFE always gives the founder more ownership',
            'A SAFE has no interest and no maturity date to repay',
            'SAFEs are only for banks',
            'A note never converts',
          ],
          right: 1,
          why: 'A SAFE is not debt: nothing accrues and nothing falls due. It still costs ownership when it converts.',
        },
      },
      { say: 'Mistakes to catch: forgetting interest on a note, using the higher price instead of the lower, and losing track of the stack across many small SAFEs.' },
      { say: 'Use the standard documents. Y Combinator publishes its post-money SAFE free online, and a startup lawyer can check what you are about to sign.' },
      { say: 'Check your work: shares from a discount must be more than a full-price buyer gets, and the stack must be on the cap table before the round.' },
      { pause: 'Questions on caps, discounts or notes? Next time we check a whole plan before an investor ever sees it.' },
      {
        note: {
          prompt: 'In two lines, write how you would keep track of every SAFE or note you sign, and when you would stop signing more.',
          example: 'A tab in my cap table with each SAFE and its percent. I stop once the stack passes 15%.',
        },
      },
    ],
    recap: [
      'A post-money SAFE owns about its investment ÷ its cap; add every SAFE to see the whole stack.',
      'With a cap and a discount, the investor converts at whichever gives the lower price per share.',
      'A convertible note is debt: its interest converts too, and it falls due at maturity if no round comes.',
      'Put every SAFE and note on the cap table before a priced round dilutes everyone.',
    ],
    words: [
      { term: 'valuation cap', means: 'The highest valuation at which a SAFE or note converts, setting a top price per share.' },
      { term: 'discount', means: 'A cut in the price per share that a SAFE or note holder pays compared with the new round.' },
      { term: 'convertible note', means: 'A short-term loan to a startup that converts into shares, interest included, at a later round.' },
      { term: 'maturity date', means: 'The day a convertible note falls due if it has not yet converted.' },
      { term: 'SAFE stack', means: 'All the SAFEs a company has signed, added up as the ownership they will take.' },
    ],
    homework: {
      deed: 'Read the YC post-money SAFE and log three SAFEs in a sheet',
      how: '1. Open Y Combinator’s free SAFE documents page and read the “post-money valuation cap” SAFE’s first two pages. 2. Write down, in your own words, what the cap and the discount do. 3. In a spreadsheet, list three made-up SAFEs with amounts and caps, and work out each one’s percent and the total. 4. Keep the sheet as a tab of your cap table from lesson 6.',
      link: 'https://www.ycombinator.com/documents',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ent303-8',
    title: 'Practice: checking a plan before anyone sees it',
    minutes: 14,
    goals: [
      'Work out net burn and runway with revenue coming in',
      'Catch the common errors in a funding plan: payroll taxes, timing and market size',
      'Rewrite a top-down market claim as a bottom-up estimate',
    ],
    steps: [
      {
        say: 'Today you are the checker. Before a plan goes to a lender or an investor, someone should try to break it. Better you than them.',
        board: {
          title: 'Break your own plan first',
          lines: [
            'Is the burn right, gross and net?',
            'Does the runway leave time to raise again?',
            'Are hidden costs in: taxes, fees, insurance?',
            'Is the market built from real customers?',
          ],
        },
      },
      { say: 'Here is Wren’s plan for a meal-planning app. She has $300,000 in the bank. She spends $40,000 a month and brings in $15,000 of revenue a month.' },
      {
        say: 'Two burns. Gross burn is all you spend. Net burn is what you spend beyond what comes in. Runway is cash divided by net burn.',
        board: {
          title: 'Gross burn, net burn, runway',
          lines: [
            'Gross burn: $40,000 a month spent',
            'Net burn: $40,000 − $15,000 = $25,000 a month',
            'Runway = cash ÷ net burn',
            'A common slip: dividing by gross burn instead',
          ],
        },
      },
      {
        solve: {
          title: 'Wren’s runway',
          prompt: 'Wren has $300,000 in cash. She spends $40,000 a month and brings in $15,000 a month. How many months of runway does she have?',
          answer: 12,
          unit: 'months',
          hints: [
            'Net burn = spending − revenue.',
            '40,000 − 15,000 = 25,000 a month.',
            'Runway = 300,000 ÷ 25,000.',
          ],
          solution: 'Net burn = $40,000 − $15,000 = $25,000. Runway = $300,000 ÷ $25,000 = 12 months.',
          after: 'Twelve months. Dividing by gross burn would have said 7.5 and scared her for nothing.',
        },
      },
      { say: 'Now timing. A raise often takes three to six months, sometimes more. Start while you still have plenty of runway, not when you are nearly out.' },
      {
        check: {
          ask: 'Wren has 12 months of runway. A raise usually takes her field about 6 months. When should she start talking to investors?',
          replies: [
            'In about 11 months, when cash is tight',
            'Soon, with at least 6 months still in hand plus a cushion',
            'Only once revenue covers all costs',
            'It does not matter when',
          ],
          right: 1,
          why: 'A raise that starts late is done from weakness. Starting with the raise’s length plus a cushion of runway keeps her choices open.',
        },
      },
      {
        say: 'Next, the hidden costs. The one first-time founders forget most is the employer’s share of payroll taxes in the U.S.',
        board: {
          title: 'Costs founders forget',
          lines: [
            'U.S. employer tax: 6.2% Social Security + 1.45% Medicare',
            'That is 7.65% on top of wages, plus unemployment taxes',
            'Payment processing fees, often around 3% of card sales',
            'Insurance, software, accounting and legal fees',
          ],
        },
      },
      {
        solve: {
          title: 'The payroll tax nobody budgeted',
          prompt: 'Wren hires three people at $4,000 a month each. The employer pays 7.65% in Social Security and Medicare on wages. How much extra is that each month?',
          answer: 918,
          unit: 'dollars',
          accept: ['$918', '918.00'],
          hints: [
            'Total wages = 3 × $4,000.',
            '12,000 × 0.0765.',
          ],
          solution: 'Wages = 3 × $4,000 = $12,000. Employer tax = $12,000 × 0.0765 = $918 a month.',
          after: 'Almost a thousand a month, and still before federal and state unemployment taxes. Check your state’s rules.',
        },
      },
      { say: 'Your own payroll provider or accountant will know your state’s extra taxes. Ask before you write the hiring line of the plan.' },
      { say: 'The third check is the market slide. The most common error is the top-down claim: “The market is $5 billion. We only need 1% of it.”' },
      {
        say: 'Investors do not trust 1% of a big number. They trust bottom-up: how many real customers you can reach, times what each pays in a year.',
        board: {
          title: 'Top-down vs. bottom-up',
          lines: [
            'Top-down: “1% of a $5 billion market” — nobody believes it',
            'Bottom-up: reachable customers × price × purchases a year',
            '20,000 households × $8 a month × 12 = $1.92 million a year',
            'Bottom-up shows you know who buys and how',
          ],
        },
      },
      {
        check: {
          ask: 'Which market claim would an investor trust most?',
          replies: [
            '“The food market is $1 trillion, and we need only a tiny slice.”',
            '“5,000 gyms in our region × $100 a month × 12 months.”',
            '“Everyone eats, so everyone is a customer.”',
            '“Analysts say the market is growing.”',
          ],
          right: 1,
          why: 'It is built from a countable group, a real price and a time. The others are too big to check or too vague to use.',
        },
      },
      { say: 'Two more checks. Revenue that doubles every month for two years is a hockey stick nobody believes.' },
      { say: 'Show the months of real sales you have, then a growth rate you can defend from them.' },
      { say: 'Make the numbers agree across slides. If the ask says 18 months of runway, net burn × 18, plus any cushion, should match the amount.' },
      { say: 'Last, read the plan aloud to someone outside the business. Wherever they frown, a number is missing or a word is doing too much work.' },
      { pause: 'Questions on burn, timing or the market? Next you rewrite a weak market claim yourself.' },
      {
        code: {
          title: 'Rewrite the market claim',
          kind: 'write',
          prompt: 'Rewrite this top-down claim as a bottom-up estimate in two to four sentences: who the customers are, how many you can reach, the price and the yearly total in dollars.',
          starter: 'The pet market is $150 billion. If we get just 1% of it, we will be huge.',
          tests: [
            { name: 'No “1%” claim left', lacks: '\\b1\\s?%|one percent', flags: 'i' },
            { name: 'Names who the customers are', uses: 'customers|owners|households|students|clinics|shops|families|buyers', flags: 'i' },
            { name: 'Gives a price in dollars', uses: '\\$\\s?\\d' },
            { name: 'Shows the multiplication', uses: '×|\\btimes\\b|\\bx\\b|multipl', flags: 'i' },
            { name: 'Gives a yearly total', uses: 'a year|per year|each year|yearly|annual', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'Start with a group you can count: “There are 12,000 dog owners in our city.”',
            'Then: how many you can reach, times the price, times purchases a year. Write the total.',
          ],
          solution: 'There are about 12,000 dog-owning households in our city, and we can reach 3,000 through two vets and the dog park. If each buys a $25 bag of our treats every month, that is 3,000 × $25 × 12. That comes to $900,000 a year in reachable revenue.',
          review: 'The professor looks for a countable customer group, a realistic share that can be reached, a real price and a yearly total built by multiplication, with no “1% of a huge market” left.',
          after: 'That is a market an investor can check. They may argue with a number, but now they can argue with a real one.',
        },
      },
      {
        explain: {
          ask: 'Explain why a founder should start raising money long before her cash runs low.',
          look: ['months', 'runway', 'time', 'negotiate', 'desperate'],
          model: 'Raising takes months. If she starts early she can say no to bad terms and take her time; if she waits until cash is nearly gone she must accept whatever is offered.',
        },
      },
    ],
    recap: [
      'Net burn is spending minus revenue, and runway is cash divided by net burn, not gross burn.',
      'Start raising with the raise’s length plus a cushion of runway still in hand; raises often take 3–6 months.',
      'Count hidden costs: in the U.S. the employer pays 7.65% Social Security and Medicare on wages, plus fees.',
      'Build the market bottom-up from reachable customers × price × purchases a year, and keep every slide’s numbers in agreement.',
    ],
    words: [
      { term: 'gross burn', means: 'Everything a company spends in a month.' },
      { term: 'net burn', means: 'What a company spends in a month beyond what it brings in.' },
      { term: 'bottom-up sizing', means: 'Estimating a market from countable customers, their price and how often they buy.' },
      { term: 'top-down sizing', means: 'Estimating a market as a share of a large published total; weak on its own.' },
      { term: 'payroll tax', means: 'Taxes on wages; in the U.S. the employer pays 7.65% for Social Security and Medicare.' },
    ],
    homework: {
      deed: 'Check one funding plan and write three fixes',
      how: '1. Take your own plan from unit 1, or find a sample pitch deck online, such as one from a public library of startup decks. 2. Work out its net burn and runway. 3. Check for payroll taxes, fees and the time a raise takes. 4. Rewrite its market claim bottom-up. 5. Write three fixes in a short list and keep it.',
    },
  },
  // ═════════════════ UNIT 3 · ON THE JOB ═════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ent303-9',
    title: 'On the job: a bakery applies for an SBA loan',
    minutes: 14,
    goals: [
      'Name what a lender judges, the five Cs of credit, and the documents it asks for',
      'Work out the owner’s injection and check the loan’s coverage',
      'Write a clear first email to a business banker',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is really done. Each lesson is a case. Today: Tomas, who runs a bakery and wants a loan to open a second shop.',
        board: {
          title: 'ENT 303 · Unit 3: On the job',
          lines: [
            '9 A bakery applies for an SBA loan',
            '10 A founder runs an investor pipeline',
            '11 The law and ethics of raising money',
            '12 Negotiating terms and updating investors',
          ],
        },
      },
      { say: 'Tomas has run Crumb & Kettle for four years. He is profitable. The second shop costs $170,000: an oven, the fit-out and three months of working cash.' },
      { say: 'He goes to a bank that makes SBA 7(a) loans. You learned what the guarantee does in lesson 1. Now see what the banker actually reads.' },
      {
        say: 'Bankers judge a borrower on five things, often called the five Cs of credit. Every document they ask for answers one of them.',
        board: {
          title: 'The five Cs of credit',
          lines: [
            'Character: credit history, record, references',
            'Capacity: cash flow to repay, the DSCR',
            'Capital: the owner’s own money in the business',
            'Collateral: what the lender can claim if it goes wrong',
            'Conditions: the purpose, the market, the economy',
          ],
        },
      },
      {
        check: {
          ask: 'The banker asks Tomas for three years of business tax returns and the last year’s profit and loss. Which C is she mostly checking?',
          replies: ['Character', 'Capacity', 'Collateral', 'Conditions'],
          right: 1,
          why: 'Returns and the P&L show the cash the business makes, which is its capacity to repay. The DSCR comes from them.',
        },
      },
      {
        say: 'Here is the real document list for a loan like this. Most banks ask for nearly the same set.',
        board: {
          title: 'The loan package',
          lines: [
            'Business plan with use of proceeds and projections',
            'Business and personal tax returns, often 3 years',
            'P&L, balance sheet and a debt schedule',
            'SBA Form 1919 and Form 413 (personal financial statement)',
            'Ownership, licenses, lease or quotes for the work',
          ],
        },
      },
      { say: '“Use of proceeds” means where every dollar goes. Tomas lists the oven quote, the builder’s quote and the working cash, with the quotes attached.' },
      { say: 'Capital matters too. Lenders expect owners to put their own money in, called an equity injection. It shows the owner shares the risk.' },
      {
        solve: {
          title: 'Tomas’s injection',
          prompt: 'The second shop costs $170,000. Tomas puts in $20,000 of his own money and asks for a $150,000 loan. What percent of the project is his injection? Give one decimal place.',
          answer: 11.8,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['11.8%', '11.76'],
          hints: [
            'Injection share = his money ÷ the whole project cost.',
            '20,000 ÷ 170,000.',
          ],
          solution: '$20,000 ÷ $170,000 = 0.1176, about 11.8% of the project.',
          after: 'About 12%. Lenders often look for 10% or more on an expansion like this; rules vary by lender and program.',
        },
      },
      { say: 'Now capacity. The bank quotes $150,000 at 10.5% for ten years: about $2,024 a month, or $24,288 a year. Tomas’s shops can spare $36,432 a year.' },
      {
        check: {
          ask: 'Tomas has $36,432 a year available and the loan costs $24,288 a year. What is his DSCR, and how will the banker read it?',
          replies: [
            '0.67: too weak to lend',
            '1.5: comfortably above the usual 1.25',
            '1.0: exactly break-even',
            '12,144: very strong',
          ],
          right: 1,
          why: '$36,432 ÷ $24,288 = 1.5. He makes $1.50 of cash for each $1 of payments, a comfortable cushion.',
        },
      },
      { say: 'Collateral: the bank takes a lien on the new oven and may ask for liens on other business assets.' },
      { say: 'And since Tomas owns more than 20% of the bakery, he signs a personal guarantee, as you saw in lesson 1.' },
      { say: 'Ethics on the job: every number must be true. Overstating income on a loan application is fraud. If a year was bad, say so and say why.' },
      {
        say: 'Free help exists, and it is good. Before he applied, Tomas met a mentor and an adviser at no cost.',
        board: {
          title: 'Free help in the U.S.',
          lines: [
            'SBA Lender Match: connects you with SBA lenders online',
            'Small Business Development Centers: free advising',
            'SCORE: free mentors, many retired business owners',
            'Your local bank or credit union’s business banker',
          ],
        },
      },
      { say: 'Last, the first message. A banker reads many emails. Tomas’s says who he is, what he needs, what it is for and that his numbers are ready.' },
      { pause: 'Questions on the five Cs, the package or the injection? Next you write Tomas’s first email.' },
      {
        code: {
          title: 'Email the business banker',
          kind: 'write',
          prompt: 'Write Tomas’s first email to a business banker: who he is, the loan amount, what it is for, one proof he can repay, and a request to meet. Four to eight sentences.',
          starter: 'Hi, I need a loan. Can you help?',
          tests: [
            { name: 'States the loan amount in dollars', uses: '\\$\\s?\\d' },
            { name: 'Says what the money is for', uses: 'oven|shop|location|fit-out|equipment|expan', flags: 'i' },
            { name: 'Gives one proof of repayment', uses: 'profit|revenue|sales|years|cash flow|coverage|DSCR', flags: 'i' },
            { name: 'Asks to meet or talk', uses: 'meet|call|talk|time to|appointment', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Open with who he is: “I own Crumb & Kettle, a bakery on Mill Street, open four years.”',
            'Then the amount and the use, one proof such as profit, and a request for a meeting with two times.',
          ],
          solution: 'Hello Ms. Farrow, I own Crumb & Kettle, a bakery on Mill Street that has been profitable for four years. I am opening a second shop and would like to apply for a $150,000 SBA 7(a) loan. The money will buy a deck oven, fit out the new space and give us three months of working cash. I am putting in $20,000 of my own. Our current shops produce about $36,000 a year in cash available for debt, which covers the payments about 1.5 times. My tax returns, P&L and quotes are ready. Could we meet next Tuesday or Thursday morning?',
          review: 'The professor looks for who he is, a specific amount, the use of proceeds, one honest proof of repayment and a clear request to meet, in a brief, polite email.',
          after: 'That is an email a banker answers. It is brief and specific, and it shows the package is ready.',
        },
      },
      {
        note: {
          prompt: 'If you applied for a loan for your own idea, which of the five Cs would be your weakest, and how could you strengthen it in six months?',
          example: 'Capacity: I have no sales yet. Six months of steady pre-orders would show I can repay.',
        },
      },
    ],
    recap: [
      'Lenders judge character, capacity, capital, collateral and conditions; every document answers one of the five Cs.',
      'A loan package holds a plan with use of proceeds, tax returns, financial statements, SBA forms and quotes.',
      'Owners put in their own money, an equity injection, and owners of 20% or more usually sign a personal guarantee.',
      'Every number must be true, and SBDCs, SCORE and Lender Match give free help in the U.S.',
    ],
    words: [
      { term: 'five Cs of credit', means: 'Character, capacity, capital, collateral and conditions: what a lender judges.' },
      { term: 'use of proceeds', means: 'A list of exactly where the borrowed or raised money will be spent.' },
      { term: 'equity injection', means: 'The owner’s own money put into a project that a loan helps pay for.' },
      { term: 'lien', means: 'A lender’s legal claim on an asset until a loan is repaid.' },
      { term: 'debt schedule', means: 'A list of all a business’s current debts, with balances, rates and payments.' },
      { term: 'SBDC', means: 'Small Business Development Center: a free advising office, often at a college.' },
    ],
    homework: {
      deed: 'Draft a loan package checklist and find your nearest free adviser',
      how: '1. Write the five Cs down the side of a page. 2. Next to each, list the documents you would need for a loan for your own idea, and mark which you already have. 3. Use the SBA’s “local assistance” finder to look up your nearest SBDC or SCORE chapter, and write down its name and how to book a free meeting. 4. Keep the page. Do not apply for a loan.',
      link: 'https://www.sba.gov/local-assistance/find',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ent303-10',
    title: 'On the job: running an investor pipeline',
    minutes: 14,
    goals: [
      'Plan how many investors to contact from a funnel’s rates',
      'Keep a pipeline sheet and a data room the way founders do',
      'Answer an investor’s due diligence requests with the right documents',
    ],
    steps: [
      {
        say: 'Today’s case is Imani. Her company makes scheduling software for clinics and has $20,000 a month of revenue. She is raising a $750,000 seed round.',
        board: {
          title: 'Imani’s raise',
          lines: [
            'Company: clinic scheduling software',
            'Traction: $20,000 a month, growing',
            'Ask: $750,000 seed for 18 months',
            'Job: find, meet and close the right investors',
          ],
        },
      },
      { say: 'A raise is a sales process. Imani treats investors like customers: a list, a funnel, a next step for each and a date to follow up.' },
      {
        say: 'The funnel shrinks fast. Founders who track it learn that most investors pass. That is normal and not personal.',
        board: {
          title: 'The investor funnel',
          lines: [
            'Contacted → first meeting → partner meeting → term sheet',
            'A warm introduction gets far more replies than a cold email',
            'Many founders contact 50 to 100 investors for one round',
            'Track every one: name, fit, stage, last touch, next step',
          ],
        },
      },
      {
        solve: {
          title: 'How many to contact?',
          prompt: 'In Imani’s field about 2.5% of investors contacted end up offering a term sheet. She wants two term sheets to choose between. How many investors should she plan to contact?',
          answer: 80,
          unit: 'investors',
          hints: [
            'Investors needed = term sheets wanted ÷ conversion rate.',
            '2 ÷ 0.025.',
          ],
          solution: 'Investors = 2 ÷ 0.025 = 80. She plans a list of 80 that fit her stage and field.',
          after: 'Eighty. That is why the list comes before the first email, and why it must be the right eighty.',
        },
      },
      { say: '“Right” means fit. A fund that invests only in Series B will not lead a seed round. A health-tech angel may. Read each investor’s past deals first.' },
      {
        check: {
          ask: 'Imani has 30 names but only 6 invest in seed-stage health software. What should she do first?',
          replies: [
            'Email all 30 the same deck at once',
            'Focus on the 6, ask for warm introductions, and keep growing the fitting list',
            'Wait until a fund contacts her',
            'Lower her valuation for everyone',
          ],
          right: 1,
          why: 'Fit and warm introductions raise every rate in the funnel. A mass email to poor fits wastes the list.',
        },
      },
      { say: 'Fit also means size. An angel writing $25,000 checks cannot lead $750,000. She needs a lead investor and then smaller checks to fill the round.' },
      { say: 'Her tool is an ordinary spreadsheet or a free CRM. One row per investor: fit, who can introduce her, stage in the funnel, last contact and next step.' },
      {
        say: 'A serious investor does due diligence: checking what you said. Founders keep a data room, a shared folder, ready before it is asked for.',
        board: {
          title: 'The data room',
          lines: [
            'Incorporation papers and the cap table',
            'Founder IP assignment and vesting agreements',
            'Financial statements, the model, bank statements',
            'Key customer contracts and a list of references',
            'The deck and a one-page summary',
          ],
        },
      },
      { say: 'One item trips up many founders: IP assignment. Code a founder wrote before signing it may still belong to her, not the company. Investors check.' },
      { say: 'Another is the 83(b) election. In the U.S., founders with vesting stock usually file it with the IRS within 30 days of getting the shares.' },
      {
        say: 'Miss that window and it cannot be fixed. A startup lawyer handles these papers; your job is to know they must exist.',
        board: {
          title: 'Papers investors check first',
          lines: [
            'Every founder has signed an IP assignment',
            'Founder stock vests, and 83(b) elections were filed in time',
            'The cap table matches the signed documents',
            'Revenue in the deck matches the bank statements',
          ],
        },
      },
      {
        lab: {
          title: 'Due diligence with Alderic',
          at: 2,
          intro: 'Come to the pitch stage. Alderic is playing an angel who liked Imani’s pitch. Now he wants to check it. You answer for her from her data room.',
          steps: [
            {
              do: 'Hear his first request',
              see: 'Alderic says: “You told me $20,000 a month. Show me.” You open the data room and hand him six months of bank statements and the billing report. The deposits match.',
            },
            {
              do: 'Answer a question on ownership',
              ask: 'He asks: “Who owns the code your co-founder wrote before you incorporated?” Which document answers him?',
              replies: [
                'The founders’ IP assignment agreements',
                'The pitch deck',
                'Last month’s P&L',
              ],
              right: 0,
              why: 'An IP assignment moves what the founders made into the company. Without it, an investor may be buying a company that does not own its product.',
            },
            {
              do: 'Offer references',
              ask: 'He wants to call two customers. Whom should Imani give him?',
              replies: [
                'Her friends who say nice things',
                'Two real clinic customers who agreed to be called',
                'No one, to protect her customers',
              ],
              right: 1,
              why: 'References must be real customers who said yes to a call. Investors will often find a third on their own, so honesty is the only safe choice.',
            },
            {
              do: 'Hear his verdict',
              see: 'Alderic closes the folder. “Organized, and everything matched what you said. That is rarer than you think. I’ll send a term sheet this week.”',
            },
          ],
          record: 'In your own words: what would your data room be missing today, and what would you create first?',
          after: 'Diligence rewards founders who keep their papers in order from the first day, not the week before a deal.',
        },
      },
      {
        check: {
          ask: 'An investor asks for bank statements to confirm revenue. What does that tell you about a pitch deck?',
          replies: [
            'Decks are never read',
            'Every number in the deck may be checked, so it must be true and provable',
            'Investors only trust the deck',
            'Revenue does not matter at seed',
          ],
          right: 1,
          why: 'Diligence checks claims against records. A number that cannot be proved costs trust and often the deal.',
        },
      },
      { say: 'Mistakes founders make: sending the full data room before any meeting, and missing follow-ups.' },
      { say: 'Another: treating a slow reply as a yes. A slow reply is usually a no. Ask kindly and directly for a decision and a date.' },
      { say: 'Close the loop. When investors pass, thank them and ask what would change their mind. Some come back in the next round.' },
      { pause: 'Questions on the funnel, fit or diligence? Next lesson is the law, which shapes whom you may ask.' },
      {
        note: {
          prompt: 'List the five columns you would put in your own investor pipeline sheet, and why each helps you.',
          example: 'Name, fit, who can introduce me, stage, next step and date. The date stops follow-ups slipping.',
        },
      },
    ],
    recap: [
      'A raise is a sales funnel: plan how many to contact from the rate that turns into term sheets.',
      'Contact investors who fit your stage and field, through warm introductions, and track each in a sheet.',
      'Keep a data room: incorporation, cap table, IP assignment, financials, contracts and references.',
      'Diligence checks every claim, so every number must be provable; in the U.S. file an 83(b) within 30 days.',
    ],
    words: [
      { term: 'pipeline', means: 'The list of investors being approached and the stage each one has reached.' },
      { term: 'warm introduction', means: 'An introduction to an investor by someone they know and trust.' },
      { term: 'due diligence', means: 'An investor’s checking of a company’s claims, papers and records before investing.' },
      { term: 'data room', means: 'A shared folder of the documents investors need for due diligence.' },
      { term: 'IP assignment', means: 'An agreement that moves what founders created into the company’s ownership.' },
      { term: '83(b) election', means: 'A U.S. tax filing, due within 30 days of receiving restricted stock, to be taxed on its value then.' },
    ],
    homework: {
      deed: 'Build an investor pipeline sheet with ten real names',
      how: '1. Make a spreadsheet with columns: name, firm, stage they invest in, field, who could introduce you, stage of contact, next step, date. 2. Research ten real angels or funds that invest in your idea’s field and stage, using their own websites. 3. Fill in fit honestly and mark the three best. 4. Do not contact anyone or offer anyone shares; this is practice.',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ent303-11',
    title: 'On the job: the law and ethics of raising money',
    minutes: 14,
    goals: [
      'Explain why selling shares is regulated and who counts as an accredited investor',
      'Tell apart the main U.S. ways to raise: Reg D, Reg CF and rewards crowdfunding',
      'Name the honest-dealing rules a founder must keep with every investor',
    ],
    steps: [
      {
        say: 'Today’s case is a mistake waiting to happen. Jonah posts on social media: “Invest $500 in my coffee cart and get 2% of the business!”',
        board: {
          title: 'Selling shares is regulated',
          lines: [
            'In the U.S., shares, SAFEs and notes are securities',
            'Every sale must be registered with the SEC or exempt',
            'Startups use exemptions, each with its own rules',
            'States have rules too: check your state',
          ],
        },
      },
      { say: 'Jonah means well. But shares, SAFEs and notes are securities. Offering them to the public with no exemption can break federal and state law.' },
      { say: 'Registering an offering, as a public company does, costs far too much for a startup. So nearly every startup raises under an exemption.' },
      {
        say: 'The most used is Regulation D. It has two main paths, and the difference is whether you may advertise.',
        board: {
          title: 'Regulation D (U.S.)',
          lines: [
            '506(b): no public advertising; accredited investors,',
            '   plus up to 35 sophisticated non-accredited ones',
            '506(c): you may advertise, but every buyer must be',
            '   accredited, and you must take steps to verify it',
            'File Form D with the SEC within 15 days of the first sale',
          ],
        },
      },
      {
        say: 'An accredited investor is someone the law presumes can bear the risk. The SEC sets the test.',
        board: {
          title: 'Accredited investor (individual)',
          lines: [
            'Income over $200,000 ($300,000 with a spouse)',
            '   in each of the last two years, expected again',
            'Or net worth over $1 million, not counting the home',
            'Or certain licensed finance professionals',
          ],
        },
      },
      {
        check: {
          ask: 'Jonah wants to post a public offer of shares on social media. Under Regulation D, which path allows that?',
          replies: [
            '506(b), with anyone who replies',
            '506(c), selling only to verified accredited investors',
            'No path; advertising is never allowed',
            'Any path, if he files nothing',
          ],
          right: 1,
          why: '506(c) allows general solicitation, but every buyer must be accredited and verified. 506(b) forbids public advertising.',
        },
      },
      {
        say: 'There is a way to sell shares to anyone: Regulation Crowdfunding, Reg CF. It runs through SEC-registered platforms.',
        board: {
          title: 'Regulation Crowdfunding (Reg CF)',
          lines: [
            'Raise up to $5 million in 12 months',
            'Only through an SEC-registered funding portal or broker',
            'File Form C with financial statements and risks',
            'Limits on how much non-accredited people may invest',
          ],
        },
      },
      { say: 'Rewards crowdfunding is different. On Kickstarter, backers pre-buy a product or get a reward. No shares are sold, so it is not a securities offering.' },
      { say: 'It is still a promise. You owe backers what you said you would deliver. And the platform and the card processor take their fees first.' },
      {
        solve: {
          title: 'What a campaign really leaves',
          prompt: 'Jonah raises $25,000 on a rewards campaign. Platform and payment fees take 8% in all. Making and shipping the rewards costs $9,000. How much is left for the cart?',
          answer: 14000,
          unit: 'dollars',
          accept: ['$14,000', '14k'],
          hints: [
            'Fees = 8% of $25,000.',
            '25,000 × 0.08 = 2,000, so he receives 23,000.',
            'Subtract the $9,000 for the rewards.',
          ],
          solution: 'Fees = $25,000 × 0.08 = $2,000. Received = $23,000. Left after rewards = $23,000 − $9,000 = $14,000.',
          after: 'Fourteen thousand of twenty-five. Founders who budget only the headline number cannot ship their rewards.',
        },
      },
      { say: 'Raising from friends and family is still a securities offering. Use proper documents, and the same rules apply.' },
      { say: 'Tell them plainly they could lose it all, and take only what they can afford to lose. You will see them at every holiday.' },
      {
        say: 'The law also forbids fraud in any raise, exempt or not. In plain terms, these are the rules of honest dealing.',
        board: {
          title: 'Honest dealing with investors',
          lines: [
            'Never overstate revenue, users or other investors',
            'Never promise a return or say it is “safe”',
            'Disclose the big risks you know about',
            'Use the money as you said; report on it',
          ],
        },
      },
      {
        check: {
          ask: 'A founder tells an investor “three funds are about to invest” when none has said yes. What is wrong?',
          replies: [
            'Nothing; it is normal pitching',
            'It is a false statement to an investor and can be securities fraud',
            'Only that it is impolite',
            'It is fine if the round closes',
          ],
          right: 1,
          why: 'Misstating facts to get an investment can be fraud under securities law. Say exactly where things stand.',
        },
      },
      { say: 'Here a lawyer is worth the fee. A startup lawyer picks the exemption, prepares the papers and files them. Many offer fixed-fee packages.' },
      { say: 'For Jonah, the fix is simple. Take down the post. Talk to a lawyer, or raise with a rewards campaign or a loan instead of selling shares to strangers.' },
      { pause: 'Questions on Reg D, crowdfunding or what you may say? The SEC’s small business pages explain all of this in plain words.' },
      {
        explain: {
          ask: 'Explain why a founder cannot simply post “buy shares in my startup” online and take money from anyone.',
          look: ['security', 'SEC', 'exemption', 'accredited', 'crowdfunding'],
          model: 'Shares are securities, so the sale must be registered or fit an exemption. Public advertising is allowed only under rules like 506(c), with verified accredited buyers, or Reg CF through a registered portal.',
        },
      },
    ],
    recap: [
      'In the U.S., shares, SAFEs and notes are securities: each sale must be registered or fit an exemption, and states have rules too.',
      'Reg D 506(b) forbids advertising; 506(c) allows it but only for verified accredited investors; file Form D within 15 days.',
      'Reg CF lets anyone invest up to limits, through a registered portal, up to $5 million in 12 months; rewards crowdfunding sells no shares.',
      'Never overstate, never promise returns, disclose risks, and hire a startup lawyer for the papers.',
    ],
    words: [
      { term: 'security', means: 'An investment such as shares, a SAFE or a note, whose sale is regulated.' },
      { term: 'accredited investor', means: 'In the U.S., a person who meets SEC income, net worth or license tests.' },
      { term: 'Regulation D', means: 'SEC exemptions, 506(b) and 506(c), that most startups use to sell securities privately.' },
      { term: 'general solicitation', means: 'Advertising an offering to the public, such as on social media.' },
      { term: 'Form D', means: 'A short notice filed with the SEC within 15 days of the first sale under Reg D.' },
      { term: 'Reg CF', means: 'Regulation Crowdfunding: selling securities to the public through an SEC-registered portal.' },
      { term: 'rewards crowdfunding', means: 'Raising money by pre-selling products or rewards, with no shares sold.' },
    ],
    homework: {
      deed: 'Read the SEC’s exempt offerings page and map your options',
      how: '1. Open the SEC’s small business page on exempt offerings. 2. Write a short table with three rows, Reg D 506(b), 506(c) and Reg CF, and three columns: who may invest, may you advertise, what you file. 3. Add a row for rewards crowdfunding. 4. Write which path, if any, would fit your idea and one question you would ask a lawyer. Do not offer anyone shares.',
      link: 'https://www.sec.gov/resources-small-businesses/exempt-offerings',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ent303-12',
    title: 'On the job: negotiating terms and updating investors',
    minutes: 14,
    goals: [
      'Work out what a participating preference takes on a sale',
      'Tell founder-friendly terms from harsh ones in a real term sheet',
      'Write a monthly investor update that keeps trust',
    ],
    steps: [
      {
        say: 'Imani has a term sheet from Alderic’s angel group. The valuation is good. Today we read the rest as her lawyer would, then keep investors informed.',
        board: {
          title: 'Imani’s term sheet',
          lines: [
            '$750,000 at a $4.25M pre-money: 15% sold',
            'Liquidation preference: 1x participating',
            'Anti-dilution: full ratchet',
            'Board: 1 founder, 1 investor; pro rata rights',
          ],
        },
      },
      { say: 'In lesson 3 you met a 1x non-participating preference: money back or the percent, whichever is more. Participating is harsher on founders.' },
      {
        say: 'Participating means the investor takes the money back AND their percent of what is left. Founders call it double dipping.',
        board: {
          title: 'Participating preferred',
          lines: [
            '$1M invested for 20%, 1x participating',
            'Sale at $10M: first $1M back to the investor',
            'Then 20% of the remaining $9M = $1.8M',
            'Investor takes $2.8M, not $2M',
          ],
        },
      },
      {
        solve: {
          title: 'Double dipping in numbers',
          prompt: 'An investor put in $750,000 for 15%, with a 1x participating preference. The company sells for $5,000,000. How much does the investor take in all?',
          answer: 1387500,
          unit: 'dollars',
          accept: ['$1,387,500'],
          hints: [
            'First the preference: $750,000 back.',
            'What is left: 5,000,000 − 750,000 = 4,250,000.',
            'Add 15% of the 4,250,000.',
          ],
          solution: 'Preference: $750,000. Remaining: $5,000,000 − $750,000 = $4,250,000. 15% of that = $637,500. Total = $750,000 + $637,500 = $1,387,500.',
          after: 'Non-participating, it would be the larger of $750,000 or 15% of $5M, so $750,000. That gap is real money.',
        },
      },
      { say: 'Most seed and Series A rounds today use 1x non-participating. When you see participating, it is fair to ask for the market standard.' },
      {
        say: 'Next, anti-dilution. It protects the investor if a later round is priced lower, a down round. How much it protects them varies a lot.',
        board: {
          title: 'Anti-dilution',
          lines: [
            'Down round: a later round at a lower share price',
            'Broad-based weighted average: a partial reset, common',
            'Full ratchet: price reset all the way down, harsh',
            'Founders usually ask for broad-based weighted average',
          ],
        },
      },
      {
        check: {
          ask: 'Imani’s term sheet has a full ratchet. Which counter is most usual to ask for?',
          replies: [
            'No preference of any kind',
            'Broad-based weighted average anti-dilution',
            'A higher interest rate',
            'Removing the cap table',
          ],
          right: 1,
          why: 'Broad-based weighted average is the common market term. It adjusts for a down round without handing the investor the whole loss.',
        },
      },
      { say: 'The rest: pro rata rights let the investor keep their percent in later rounds. That is common and usually fine to give.' },
      { say: 'Protective provisions give investors a veto on big moves, such as selling the company or raising more money. Check the list is short.' },
      { say: 'The board matters more than it looks. A board of one founder and one investor can deadlock. Many add an independent member both sides agree on.' },
      { say: 'Negotiate the two or three terms that matter. Be polite and specific: “We’d ask for 1x non-participating and broad-based weighted average.” Then stop.' },
      {
        check: {
          ask: 'Which approach to negotiating a term sheet is best?',
          replies: [
            'Push back on every line to show strength',
            'Pick the few terms that matter most, ask for market standard, and let your lawyer draft',
            'Sign at once before they change their mind',
            'Ignore everything but the valuation',
          ],
          right: 1,
          why: 'Fighting every line burns goodwill. Focus on preference, anti-dilution and control, and let a startup lawyer handle the wording.',
        },
      },
      {
        say: 'Once the money is in, the work becomes keeping trust. The habit is a short monthly update, good months and bad.',
        board: {
          title: 'A monthly investor update',
          lines: [
            'Numbers: revenue, customers, cash and runway',
            'Wins: one or two, with numbers',
            'Problems: the biggest one, plainly, and the plan',
            'Asks: an introduction, a hire, advice',
          ],
        },
      },
      { say: 'Investors forgive bad months. They do not forgive surprises. A founder who reports a missed target early often gets help instead of blame.' },
      { say: 'And the ask matters. Investors know people. “Can you introduce me to the operations head at a clinic chain?” is an update that earns its keep.' },
      { pause: 'Questions on preferences, anti-dilution or updates? Now you write Imani’s first update.' },
      {
        code: {
          title: 'Write the monthly update',
          kind: 'write',
          prompt: 'Write Imani’s first monthly investor update: her numbers (revenue, cash or runway), one win, one problem with her plan, and one ask. Five to ten sentences.',
          starter: 'Hi all, things are going great! More soon.',
          tests: [
            { name: 'Gives a number in dollars', uses: '\\$\\s?\\d' },
            { name: 'Mentions cash or runway', uses: 'cash|runway|months', flags: 'i' },
            { name: 'Names a problem or a miss', uses: 'problem|missed|behind|slower|challenge|issue|lost', flags: 'i' },
            { name: 'Makes an ask', uses: 'ask|introduc|could you|help|looking for', flags: 'i' },
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Between 70 and 180 words', words: [70, 180] },
          ],
          hints: [
            'Open with the numbers: revenue this month, cash in the bank and months of runway.',
            'Then one win, one honest problem with what you will do, and one specific ask.',
          ],
          solution: 'Hi all, here is our update for March. Revenue was $23,500, up from $20,000 in February, and we signed four new clinics. We have $690,000 in the bank, about 19 months of runway at today’s burn. Our win: the Lakeside clinic group moved all six sites onto our system. Our problem: hiring a second engineer is slower than planned, so a key feature slips by a month. We are widening the search and using a contractor for the gap. Our ask: could you introduce us to engineers who have built health software? Thank you for your help.',
          review: 'The professor looks for real numbers including cash or runway, a specific win, an honest problem with a plan, and a concrete ask, kept short.',
          after: 'Numbers, a win, an honest problem and a clear ask. Send that every month and your investors become your allies.',
        },
      },
      {
        note: {
          prompt: 'Which term would you fight hardest for in your own first term sheet, and which would you give up? Write why.',
          example: 'I would fight for 1x non-participating. I would accept pro rata rights, since they only let investors keep their share.',
        },
      },
    ],
    recap: [
      'A 1x participating preference takes the money back and its percent of the rest; 1x non-participating is the common standard.',
      'Broad-based weighted average anti-dilution is common; a full ratchet is harsh on founders.',
      'Negotiate the few terms that matter, ask for market standard, and let a startup lawyer draft.',
      'Send a short monthly update with numbers, a win, an honest problem and a clear ask.',
    ],
    words: [
      { term: 'participating preferred', means: 'Stock whose holder gets their money back first and then shares in what is left.' },
      { term: 'down round', means: 'A later round priced below the share price of the round before it.' },
      { term: 'anti-dilution', means: 'A term that adjusts an investor’s price if a later round is priced lower.' },
      { term: 'full ratchet', means: 'Anti-dilution that resets the investor’s price all the way to the new lower price.' },
      { term: 'protective provisions', means: 'Rights giving investors a veto over major company decisions.' },
      { term: 'investor update', means: 'A short regular report to investors on numbers, wins, problems and asks.' },
    ],
    homework: {
      deed: 'Mark up a sample term sheet and write one investor update',
      how: '1. Find a free sample seed term sheet online; the National Venture Capital Association publishes model documents. 2. Read it and highlight the preference, anti-dilution, board and pro rata terms. 3. Next to each write “standard” or “ask to change” and why. 4. Then write a one-page investor update for your own idea, with made-up but realistic numbers, and keep it.',
      link: 'https://nvca.org/model-legal-documents/',
    },
  },

  // ═════════════════ UNIT 4 · YOUR PROJECT ═════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ent303-13',
    title: 'Your project: plan a real funding plan',
    minutes: 13,
    goals: [
      'Choose a real venture of your own to fund, small enough to finish',
      'Lay out sources and uses and find the funding gap',
      'Pick the source that fits the gap and say why',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you build a real funding plan for a venture of your own, ending with a memo and a short recorded ask.',
        board: {
          title: 'ENT 303 · Your project: plan it',
          lines: [
            '13 Plan it · 14 Build the numbers',
            '15 Stress-test it and get feedback',
            '16 Finish the memo and record the ask',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The finished project is a one-page funding memo: what you need, what it is for, where it comes from, what it costs you, and the ask in one sentence.' },
      {
        say: 'First, choose the venture. Use your idea from ENT 301 or 302, or a real small one: a side business, a stall, a club event, gear for a service.',
        board: {
          title: 'A good project venture',
          lines: [
            'Real: something you might actually start',
            'Small: needs roughly $500 to $50,000',
            'Yours: you know its costs or can look them up',
            'Safe: nothing licensed, dangerous or regulated to start',
          ],
        },
      },
      { say: 'One firm rule: this project is a plan, not a raise. You will not take anyone’s money or offer anyone shares.' },
      { say: 'The law from lesson 11 still applies, and a real raise deserves a real lawyer. A plan, done well, is what gets you there.' },
      {
        check: {
          ask: 'Which is the best choice for this project?',
          replies: [
            'A national airline',
            'A weekend bike-repair stand that needs tools and a trailer',
            'Selling shares to classmates in real life',
            'A company you know nothing about',
          ],
          right: 1,
          why: 'It is real, small enough to price, and yours to plan. An airline is too big to finish, and selling real shares breaks the project’s one rule.',
        },
      },
      {
        say: 'The core of any funding plan is a table: sources and uses. Uses: where every dollar goes. Sources: where each comes from. They must be equal.',
        board: {
          title: 'Sources and uses',
          lines: [
            'Uses: tools, stock, fees, deposits, months of costs',
            'Sources: savings, pre-sales, a loan, a grant, investors',
            'Total sources must equal total uses',
            'The gap = uses − what you already have',
          ],
        },
      },
      { say: 'Worked example: Dana’s bike-repair stand. Uses: $4,000 of tools, a $3,500 trailer, $1,500 of parts and fees, $3,000 of working cash. Total: $12,000.' },
      { say: 'Her sources so far: $4,000 of savings and $3,000 of pre-paid tune-ups promised by a campus club. Now you find the gap.' },
      {
        solve: {
          title: 'Dana’s funding gap',
          prompt: 'Dana’s uses total $12,000. She has $4,000 of savings and $3,000 of pre-sales. How much more must she find?',
          answer: 5000,
          unit: 'dollars',
          accept: ['$5,000', '5k'],
          hints: [
            'Gap = uses − sources you already have.',
            '12,000 − 4,000 − 3,000.',
          ],
          solution: 'Sources so far = $4,000 + $3,000 = $7,000. Gap = $12,000 − $7,000 = $5,000.',
          after: 'Five thousand. Now the real question of this class: which money fits that gap?',
        },
      },
      {
        say: 'Match the source to the venture, as in unit 1. A small, steady business fits savings, sales and debt. Only a huge outcome fits venture capital.',
        board: {
          title: 'Which money fits the gap?',
          lines: [
            'Under $50,000, steady sales: savings, pre-sales, a microloan',
            'A product people pre-order: rewards crowdfunding',
            'A local or social mission: grants, contests',
            'A path to a very large company: angels, then VC',
          ],
        },
      },
      {
        check: {
          ask: 'Dana’s $5,000 gap is for a stand that will earn steady, modest profit. Which source fits best?',
          replies: [
            'A venture capital fund',
            'A microloan or more pre-sales',
            'A Series A round',
            'Selling 40% of the stand to an angel',
          ],
          right: 1,
          why: 'A small, steady business should keep its ownership. A microloan she can repay from profit, or more pre-sales, fills the gap without giving any away.',
        },
      },
      { say: 'Grants are real but rare and slow. If you list one, name the actual program and its deadline, and have a plan for if it says no.' },
      { say: 'Write down why you chose the source. That reason is the heart of the memo, and it is the first thing a mentor will ask about.' },
      { say: 'Also note what you do not know yet. A price you guessed, a cost you have not checked: mark it. Lesson 14 is where you replace guesses with quotes.' },
      { pause: 'Questions about choosing the venture or the table? Next you draft the start of your plan.' },
      {
        code: {
          title: 'Draft the plan’s core',
          kind: 'write',
          prompt: 'In 60 to 150 words, write the core of your funding plan: the venture, the total uses in dollars, what you have, the gap, and the source you chose with one reason.',
          starter: 'Venture:\nTotal uses:\nWhat I have:\nGap:\nSource and why:',
          tests: [
            { name: 'Names the venture', uses: 'venture|business|stand|shop|stall|service|event|company', flags: 'i' },
            { name: 'Gives dollar amounts', count: '\\$\\s?\\d', min: 2 },
            { name: 'Names the gap', uses: 'gap|short|need|more', flags: 'i' },
            { name: 'Gives a reason with because or so', uses: '\\bbecause\\b|\\bso\\b|\\bsince\\b', flags: 'i' },
            { name: 'Between 60 and 150 words', words: [60, 150] },
          ],
          hints: [
            'Fill each line in a full sentence: “My venture is a weekend bike-repair stand on campus.”',
            'Give the uses and what you have in dollars, then the gap, then “I chose … because …”.',
          ],
          solution: 'Venture: my business is a weekend bike-repair stand on campus. Total uses: $12,000 for tools, a trailer, parts, fees and working cash. What I have: $4,000 of savings and $3,000 of pre-paid tune-ups from the cycling club. Gap: I need $5,000 more. Source and why: I chose a microloan, because the stand will earn steady, modest profit that can repay it, and I want to keep full ownership.',
          review: 'The professor looks for a real venture, totals in dollars, a gap that follows from them, and a source matched to the venture with a clear reason.',
          after: 'That is the spine of your memo. Everything after this makes it true and tested.',
        },
      },
      {
        note: {
          prompt: 'List three costs in your plan you have only guessed so far, and where you could find a real price for each.',
          example: 'Trailer: a local dealer’s listing. Tools: a supplier’s catalog. Insurance: a quote from an agent.',
        },
      },
    ],
    recap: [
      'Pick a real, small venture you could actually start; the project is a plan, never a real raise.',
      'A sources and uses table lists where every dollar goes and comes from; the two totals must match.',
      'The gap is total uses minus what you already have.',
      'Match the source to the venture and write down why; mark every guessed number to check next.',
    ],
    words: [
      { term: 'sources and uses', means: 'A table of where a plan’s money will come from and where it will go; the totals match.' },
      { term: 'funding gap', means: 'The money still needed after what the founder already has.' },
      { term: 'funding memo', means: 'A one-page summary of how much a venture needs, for what, from where and at what cost.' },
      { term: 'microloan', means: 'A small business loan, in the U.S. up to $50,000 under the SBA program, often from a nonprofit lender.' },
    ],
    homework: {
      deed: 'Write the sources and uses table for your own venture',
      how: '1. Choose your venture: real, small, safe. 2. In a spreadsheet or on paper, list every use with a dollar figure, and total it. 3. List the sources you really have, and total them. 4. Work out the gap. 5. Write one paragraph: the source you would choose for the gap and why. 6. Mark every number you guessed. Keep the page for the next three lessons, and do not ask anyone for money.',
      link: 'https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ent303-14',
    title: 'Your project: build the numbers',
    minutes: 14,
    goals: [
      'Replace guessed costs with real quotes and prices',
      'Build a monthly budget with net burn and runway',
      'Work out the cost of the source you chose: a payment or a share given up',
    ],
    steps: [
      {
        say: 'Today you do the work. By the end your plan will run on real numbers in one spreadsheet, with three tabs.',
        board: {
          title: 'Your plan’s spreadsheet',
          lines: [
            'Tab 1: sources and uses, with a source for each price',
            'Tab 2: a monthly budget, revenue and costs, 12 months',
            'Tab 3: the cost of the money: a loan or a cap table',
            'One cell per number; every total a formula',
          ],
        },
      },
      { say: 'Start with the guesses you marked. For each, find one real price: a supplier’s page, a store listing, or a written quote. Note where it came from.' },
      { say: 'Quotes change plans. Dana guessed $3,500 for the trailer; the dealer listed $3,900, so she cut the parts order to hold the total. Better to know now.' },
      {
        say: 'Then the monthly budget. Revenue, then every cost, then the line that matters: net burn, or profit if revenue covers the costs.',
        board: {
          title: 'The monthly budget',
          lines: [
            'Revenue: customers × price × visits a month',
            'Costs: parts, rent or fees, insurance, phone, loan payment',
            'Net burn = costs − revenue (if costs are higher)',
            'Runway = cash ÷ net burn',
          ],
        },
      },
      { say: 'Worked example. Dana expects $1,750 a month in early revenue and $2,000 of costs, loan payment included. Her net burn is $250 a month.' },
      {
        solve: {
          title: 'Dana’s runway',
          prompt: 'After setup, Dana has the $3,000 of working cash from her plan. Her costs are $2,000 a month and her revenue $1,750 a month. How many months of runway does she have?',
          answer: 12,
          unit: 'months',
          hints: [
            'Net burn = costs − revenue.',
            '2,000 − 1,750 = 250.',
            'Runway = 3,000 ÷ 250.',
          ],
          solution: 'Net burn = $2,000 − $1,750 = $250. Runway = $3,000 ÷ $250 = 12 months.',
          after: 'Twelve months to grow revenue past costs. Your plan should say what has to be true by then.',
        },
      },
      {
        check: {
          ask: 'Your budget shows revenue higher than costs every month. What is your net burn?',
          replies: [
            'It equals your costs',
            'There is none; you are making a monthly profit',
            'It equals your revenue',
            'It cannot be worked out',
          ],
          right: 1,
          why: 'Net burn is only spending beyond revenue. If revenue covers costs, the business is profitable and the runway question changes.',
        },
      },
      {
        say: 'Now the cost of the money. If you chose debt, use PMT from lesson 5. If you chose equity, use the cap table math from lessons 3 and 6.',
        board: {
          title: 'What the money costs you',
          lines: [
            'Debt: =PMT(rate/12, months, -amount); total interest',
            'Example: $5,000 at 8% for 24 months → about $226 a month',
            'Equity: your share = 1 − investment ÷ post-money',
            'Put the payment into the monthly budget as a cost',
          ],
        },
      },
      {
        solve: {
          title: 'If it were equity instead',
          prompt: 'Suppose a founder took $5,000 for a share instead, at a $20,000 pre-money valuation. What percent would she give up?',
          answer: 20,
          unit: 'percent',
          accept: ['20%', '20 percent'],
          hints: [
            'Post-money = pre-money + investment.',
            '20,000 + 5,000 = 25,000.',
            'Share sold = 5,000 ÷ 25,000.',
          ],
          solution: 'Post-money = $20,000 + $5,000 = $25,000. Share = $5,000 ÷ $25,000 = 20%.',
          after: 'A fifth of her business, forever, for $5,000. The loan’s total interest is a few hundred dollars. That is why the source matters.',
        },
      },
      { say: 'For Dana, $5,000 at 8% for two years is about $226 a month, and about $430 of interest in all. That goes into her budget as a cost.' },
      { say: 'Use one free tool for real figures. The SBA has a startup cost worksheet, and any spreadsheet’s PMT gives you the payment. You need nothing paid.' },
      {
        check: {
          ask: 'A cost in your budget came from your own guess, not a quote. What should the spreadsheet show?',
          replies: [
            'Nothing; numbers are numbers',
            'A note that it is a guess, so you check it or test it first',
            'Delete that cost',
            'Double it without saying so',
          ],
          right: 1,
          why: 'Marking guesses keeps you honest and tells a reader which numbers to trust. Unmarked guesses are where plans break.',
        },
      },
      {
        say: 'Make every total a formula, never a typed number. Change a price and everything below it updates by itself. That is how you catch mistakes.',
        board: {
          title: 'Check the spreadsheet',
          lines: [
            'Every total is a formula, never typed',
            'Each price has a source: a link, a quote, a listing',
            'Guesses are marked in their own color',
            'Sources total = uses total; runway uses net burn',
          ],
        },
      },
      { say: 'Then test it: change one price by $100 and watch the totals move. If a total does not move, it was typed, not calculated.' },
      { say: 'Keep the three checks from unit 2: totals match, runway uses net burn, and the ask equals the gap plus a cushion you can explain.' },
      { say: 'And save a dated copy. Next lesson you will try to break it, and you will want the before and after side by side.' },
      { pause: 'Questions on the budget or the cost of the money? Ask now, then build it in real life tonight.' },
      {
        explain: {
          ask: 'Explain how your own venture would pay back the money you plan to raise, using your monthly budget.',
          look: ['revenue', 'costs', 'payment', 'months', 'profit'],
          model: 'The stand makes $1,750 a month now, about 25 repairs at $70, and costs $2,000 including the $226 loan payment. At about 30 repairs a month revenue passes costs.',
        },
      },
    ],
    recap: [
      'Replace each guessed cost with a real price or quote, and note its source.',
      'A monthly budget gives net burn (costs − revenue) and runway (cash ÷ net burn).',
      'Price the money: a loan’s payment goes into the budget; equity costs a share, worked from the post-money.',
      'Make every total a formula, mark any guess, and save a dated copy.',
    ],
    words: [
      { term: 'quote', means: 'A written price from a supplier for a specific item or job.' },
      { term: 'monthly budget', means: 'A plan of revenue and costs for each month, showing profit or burn.' },
      { term: 'break-even', means: 'The point where revenue equals costs, so there is no profit and no burn.' },
      { term: 'formula cell', means: 'A spreadsheet cell that calculates from other cells instead of holding a typed number.' },
    ],
    homework: {
      deed: 'Build your plan’s three-tab spreadsheet with real prices',
      how: '1. Tab 1: your sources and uses, replacing each guess with a real price from a listing, catalog or written quote, with its source noted. 2. Tab 2: a 12-month budget with revenue, costs, net burn and runway as formulas. 3. Tab 3: the cost of your chosen money, a PMT payment and total interest for a loan, or the share sold for equity. 4. Save a dated copy. Do not apply for anything or take any money.',
      link: 'https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ent303-15',
    title: 'Your project: stress-test it and get feedback',
    minutes: 14,
    goals: [
      'Stress-test the plan: costs up, sales down, and see what it does to runway',
      'Improve the plan with a cushion, a cut or a change of source',
      'Get honest feedback from one real person and use it',
    ],
    steps: [
      {
        say: 'Your plan runs on real numbers now. Today you try to break it on purpose, then you show it to someone who will tell you the truth.',
        board: {
          title: 'ENT 303 · Your project: check and improve',
          lines: [
            'Stress test: what if costs rise and sales fall?',
            'Improve: a cushion, a cut, or a different source',
            'Feedback: one real person, honest questions',
            'Keep a list of what you changed and why',
          ],
        },
      },
      { say: 'Lenders and investors run stress tests on every plan they see. If you have run them first, your answers are ready when they ask.' },
      {
        say: 'The usual test: costs 20% higher and revenue 30% lower than planned. Plans rarely miss in only one direction.',
        board: {
          title: 'A simple stress test',
          lines: [
            'Costs × 1.2  (things cost more than quoted)',
            'Revenue × 0.7  (customers come slower)',
            'New net burn = stressed costs − stressed revenue',
            'New runway = cash ÷ new net burn',
          ],
        },
      },
      { say: 'Worked start. Dana’s costs of $2,000 become $2,400. Her revenue of $1,750 becomes $1,225. Now you finish it.' },
      {
        solve: {
          title: 'Dana’s runway under stress',
          prompt: 'Under stress Dana’s costs are $2,400 a month and her revenue $1,225 a month. She has $3,000 of working cash. How many months of runway now? One decimal place.',
          answer: 2.6,
          tolerance: 0.1,
          unit: 'months',
          accept: ['2.55'],
          hints: [
            'New net burn = 2,400 − 1,225.',
            'That is 1,175 a month.',
            'Runway = 3,000 ÷ 1,175.',
          ],
          solution: 'Net burn = $2,400 − $1,225 = $1,175. Runway = $3,000 ÷ $1,175 = 2.6 months.',
          after: 'From twelve months to under three. A plan that only works when everything goes right is not yet a plan.',
        },
      },
      {
        check: {
          ask: 'Dana’s runway falls from twelve months to under three under stress. Which change improves the plan most honestly?',
          replies: [
            'Delete the stress test from the memo',
            'Add a cushion to the ask, cut one cost, and test pre-sales before borrowing',
            'Assume revenue will double',
            'Borrow ten times more just in case',
          ],
          right: 1,
          why: 'Real fixes change the plan: a cushion she can explain, a lower cost, or proof of demand. Hiding or inflating numbers fixes nothing.',
        },
      },
      {
        say: 'There are three ways to improve a weak plan. Use at least one, and write down which.',
        board: {
          title: 'Three ways to improve it',
          lines: [
            'Cushion: ask for the gap plus a few months of burn',
            'Cut: a used trailer, a cheaper space, fewer parts at first',
            'Prove: more pre-sales before you borrow a dollar',
            'Then re-run the stress test',
          ],
        },
      },
      { say: 'Dana buys a used trailer for $2,100 less, keeps that as working cash, and adds a $3,525 cushion to her ask. $8,625 ÷ $1,175 is about seven months.' },
      { say: 'Now the feedback. Numbers you checked alone still have blind spots. Show the plan to one person who knows business and will be honest.' },
      {
        say: 'Free and good options exist. Pick one, book it, and bring your one page and your spreadsheet.',
        board: {
          title: 'Who to ask for feedback',
          lines: [
            'A SCORE mentor or an SBDC adviser: free in the U.S.',
            'A small business owner in your field',
            'A professor or a friend who has run a business',
            'Ask: what is weakest, and what would you ask a founder?',
          ],
        },
      },
      {
        lab: {
          title: 'Alderic reviews a funding plan',
          at: 2,
          intro: 'Come to the pitch stage. Alderic is playing a SCORE mentor. You bring Dana’s plan. Listen for what he asks, not only what he says.',
          steps: [
            {
              do: 'Hand him the one-page plan',
              see: 'He reads in silence for a minute, then taps the trailer line. “Where did this price come from?” You show the dealer’s listing. He nods and moves on.',
            },
            {
              do: 'Hear his first real question',
              ask: 'He asks: “What happens if sales come in 30% slower?” What should you show him?',
              replies: [
                'The stress test: runway falls under three months, and the fixes you made',
                'A promise that sales will not be slow',
                'A bigger revenue forecast',
              ],
              right: 0,
              why: 'Showing the test and what you changed proves you have thought it through. Promises and bigger forecasts prove nothing.',
            },
            {
              do: 'Take a criticism',
              ask: 'He says: “Your insurance line is blank.” What is the best reply?',
              replies: [
                '“It’s not important.”',
                '“You’re right. I’ll get a quote this week and add it.”',
                '“Nobody insures a stand.”',
              ],
              right: 1,
              why: 'Feedback is a gift. Thank him, act on it and add the real number. Arguing loses the advice.',
            },
            {
              do: 'Ask your own last question',
              see: 'You ask what he would change first. He says: “Get five more pre-sales before you borrow. Then the loan is a decision, not a hope.”',
            },
          ],
          record: 'Write the three questions you will ask your own reviewer, and how you will record the answers.',
          after: 'Ask, listen, write it down, and change the plan. That is the whole method.',
        },
      },
      { say: 'Write down every piece of feedback, even what you disagree with. Then decide, item by item: change it, test it, or keep it and say why.' },
      { say: 'A common mistake is defending the plan instead of improving it. You are not there to win the meeting. You are there to find the weak line.' },
      {
        check: {
          ask: 'Your reviewer says your price looks too low for your costs. What should you do first?',
          replies: [
            'Ignore it; they do not know your customers',
            'Re-check the price against costs and rivals, and update the plan if they are right',
            'Lower the price further',
            'Find a different reviewer',
          ],
          right: 1,
          why: 'Check the claim against your numbers and the market. If the price cannot cover costs, the plan must change before you borrow.',
        },
      },
      { say: 'If two reviewers say the same thing, treat it as a fact until your numbers prove otherwise.' },
      { say: 'Keep a change log: date, what changed, why. In an interview, that log is the best proof you can take feedback and act on it.' },
      { pause: 'Questions on the stress test or the feedback meeting? Next lesson you finish the memo and record the ask.' },
      {
        note: {
          prompt: 'Name the person you will ask for feedback on your plan this week, and the two questions you most want them to answer.',
          example: 'A SCORE mentor. What is the weakest number? Would you lend to this plan, and if not, why not?',
        },
      },
    ],
    recap: [
      'Stress-test with costs up about 20% and revenue down about 30%, then recompute net burn and runway.',
      'Improve a weak plan with a cushion, a cut, or more proof of demand, and re-run the test.',
      'Get honest feedback from one real person, such as a free SCORE mentor or SBDC adviser in the U.S.',
      'Write down every piece of feedback and what you did about it in a change log.',
    ],
    words: [
      { term: 'stress test', means: 'Re-running a plan with worse numbers to see if it still works.' },
      { term: 'cushion', means: 'Extra money in a plan to cover costs that run over or sales that come slowly.' },
      { term: 'SCORE', means: 'A U.S. nonprofit of volunteer business mentors who give free advice.' },
      { term: 'change log', means: 'A dated list of what changed in a plan and why.' },
    ],
    homework: {
      deed: 'Stress-test your plan and get feedback from one real person',
      how: '1. Copy your spreadsheet. Raise every cost 20% and cut revenue 30%. Record the new net burn and runway. 2. Make at least one improvement: a cushion, a cut or more proof, and re-run it. 3. Book a free meeting with a SCORE mentor or SBDC adviser, or show it to a business owner or professor you know. 4. Write down their feedback and what you changed in a change log.',
      link: 'https://www.score.org/find-mentor',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ent303-16',
    title: 'Your project: finish the memo and record the ask',
    minutes: 14,
    goals: [
      'Finish a one-page funding memo that a lender or mentor can read in two minutes',
      'Record a short pitch that ends in a clear ask',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. Today your plan becomes something to show: a one-page memo, a recorded ask, and the words to describe it to an employer.',
        board: {
          title: 'ENT 303 · Your project: finish and show',
          lines: [
            'A one-page funding memo',
            'A recorded ask: two to three minutes',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the memo’s shape. Every part comes from work you have already done, so this is assembling, not starting over.',
        board: {
          title: 'The one-page funding memo',
          lines: [
            '1 The venture and the customer, in two sentences',
            '2 Sources and uses, with the gap',
            '3 The source chosen, and why it fits',
            '4 Budget, runway and the stress test',
            '5 The ask, in one sentence',
          ],
        },
      },
      { say: 'Size the final ask from the plan, as you did in lesson 4: the gap, plus a cushion you can explain in a sentence.' },
      {
        solve: {
          title: 'Dana’s final ask',
          prompt: 'Dana’s gap is $5,000. Her mentor suggests a cushion of three months of her stressed net burn, which is $1,175 a month. How much should her final ask be?',
          answer: 8525,
          unit: 'dollars',
          accept: ['$8,525'],
          hints: [
            'Cushion = 3 × the monthly net burn.',
            '3 × 1,175 = 3,525.',
            'Add it to the $5,000 gap.',
          ],
          solution: 'Cushion = 3 × $1,175 = $3,525. Ask = $5,000 + $3,525 = $8,525.',
          after: 'And every number in the memo must agree with it: the uses, the loan payment, the runway.',
        },
      },
      {
        check: {
          ask: 'Dana’s memo asks for $8,525, but her uses table still totals a $5,000 gap. What must she fix?',
          replies: [
            'Nothing; the reader will not notice',
            'Add the $3,525 cushion as a line in uses so the table matches the ask',
            'Lower the ask to $5,000 without saying why',
            'Remove the uses table',
          ],
          right: 1,
          why: 'Sources and uses must match the ask. A reader who finds two different totals stops trusting the rest.',
        },
      },
      { say: 'Then record the ask on your phone. Two to three minutes: the problem, the venture, the proof, the numbers and the ask.' },
      { say: 'Do one take, then one better take. Nobody’s first recording is their best, and nobody needs to see the first.' },
      { say: 'Play it back. Did you give an amount, a time and a milestone? Did you say what the money costs you?' },
      { say: 'If a listener could not repeat your ask back to you, say it plainer and record it again.' },
      { say: 'Remember the rule: record it, keep it, share it with a mentor if you like. You are not asking anyone for money. That keeps the project safe and legal.' },
      {
        say: 'Now the résumé. A good line names what you did, how and the result in numbers. Take the project seriously, because it is real work.',
        board: {
          title: 'On a résumé',
          lines: [
            'Built a funding plan for a bike-repair venture: $8,525',
            '   ask, sources and uses, 12-month budget, stress test',
            'Priced every cost from real quotes; mentor-reviewed',
            'Verb first, numbers in, no buzzwords',
          ],
        },
      },
      {
        say: 'In an interview, tell it as a short story. The situation, what you did, what you found, what you changed. The stress test is your best scene.',
        board: {
          title: 'In an interview',
          lines: [
            'Situation: a venture that needed $12,000',
            'Action: priced it, budgeted it, stress-tested it',
            'Result: under stress, runway fell below three months,',
            '   so I cut a cost and added a cushion: back to 7',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line about the project is strongest?',
          replies: [
            '“Passionate entrepreneur with great financial skills”',
            '“Built an $8,525 funding plan with a 12-month budget and stress test, mentor-reviewed”',
            '“Did a project in a class”',
            '“Raised money for a business” (when no money was raised)',
          ],
          right: 1,
          why: 'It says what was done, with numbers and proof. The first is a claim, the third is vague, and the last is untrue.',
        },
      },
      {
        say: 'What to learn next depends on the money you chose. Here is where to go.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENT 304: registering, taxes, insurance and first customers',
            'Accounting: reading statements a lender will ask for',
            'Venture Deals, by Brad Feld and Jason Mendelson',
            'The SBA and SEC small business pages, kept current',
          ],
        },
      },
      { say: 'And if you ever raise in real life, the next step is a lawyer for equity, a lender’s business banker for debt, and a free adviser for both.' },
      { say: 'You leave this class able to price money, read a term sheet and build a plan someone can trust. That is rarer than you think. Well done.' },
      { pause: 'Any last questions on the memo, the recording or what comes next? This is the place to ask.' },
      {
        code: {
          title: 'The memo’s opening and the ask',
          kind: 'write',
          prompt: 'Write the top and bottom of your memo in three to six sentences: the venture and its customer, the total you need and why that source, and the ask with an amount and a milestone.',
          starter: 'My business needs money.',
          tests: [
            { name: 'Names the customer', uses: 'customer|client|students|riders|owners|families|buyers', flags: 'i' },
            { name: 'Gives the amount in dollars', uses: '\\$\\s?\\d' },
            { name: 'Names the source', uses: 'loan|microloan|savings|pre-sale|presale|crowdfund|grant|investor|angel', flags: 'i' },
            { name: 'Gives a reason', uses: '\\bbecause\\b|\\bso\\b|\\bsince\\b', flags: 'i' },
            { name: 'Names a milestone', uses: 'reach|milestone|by month|within|months|customers', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Start with the venture and who it serves: “Spoke & Spanner repairs bikes for students on campus.”',
            'Then the amount and the source with “because,” and end with the ask and a milestone in months.',
          ],
          solution: 'Spoke & Spanner repairs bikes for students on a campus of 9,000 riders. The venture needs $12,000, and $7,000 is already covered by savings and pre-sales. I chose a microloan for the rest, because steady repair income can repay it and I keep full ownership. I am asking for $8,525, including a three-month cushion, to reach 30 repairs a month within six months.',
          review: 'The professor looks for a clear venture and customer, a total and what is covered, a source with a reason, and an ask with an amount and a milestone.',
          after: 'That is the memo’s spine. Finish the middle from your spreadsheet and it is done.',
        },
      },
      {
        note: {
          prompt: 'Write the résumé line you will use for this project, and one thing you would do differently if you planned it again.',
          example: 'Built an $8,525 funding plan with a stress-tested budget. Next time I would get quotes before the first draft.',
        },
      },
    ],
    recap: [
      'The memo is one page: venture, sources and uses, the source and why, budget with stress test, and the ask.',
      'Size the final ask as the gap plus a cushion you can explain, and make every table agree with it.',
      'Record a two-to-three-minute ask, play it back, and keep it; never ask anyone for real money in this project.',
      'Describe it on a résumé with a verb and numbers, tell it as a short story in an interview, and go on to ENT 304.',
    ],
    words: [
      { term: 'final ask', means: 'The amount requested in a funding plan: the gap plus a cushion.' },
      { term: 'résumé bullet', means: 'One line on a résumé naming what you did, how and the result.' },
      { term: 'portfolio', means: 'A collection of work samples, such as a memo and a recording, to show employers.' },
    ],
    homework: {
      deed: 'Finish your funding memo and record a three-minute ask',
      how: '1. Assemble the one-page memo from your work: venture, sources and uses, source and why, budget and stress test, the ask. 2. Check every number agrees with your spreadsheet. 3. Record your ask on your phone in two to three minutes and play it back. 4. Write your résumé line. 5. Save the memo, recording and spreadsheet in one folder as a portfolio piece. Do not send it to anyone asking for money.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You borrow $12,000 at 6% a year. About how much interest do you owe in the first month?',
    replies: ['$60', '$6', '$600', '$720'],
    right: 0,
    why: 'Monthly rate is 6% ÷ 12 = 0.5%. 0.005 × $12,000 = $60.',
  },
  {
    ask: 'A bank lends to a young business under a 7(a) loan and the borrower defaults. What does the SBA’s guarantee do?',
    replies: [
      'Cancels the debt',
      'Repays the borrower’s other loans',
      'Repays the lender part of the unpaid loan',
      'Makes the SBA a part-owner',
    ],
    right: 2,
    why: 'The SBA guarantees a share of the lender’s loss. The business still owes the debt, and owners often have signed a personal guarantee.',
  },
  {
    ask: 'Which funding choice leaves the founder with the most ownership?',
    replies: [
      'Selling shares to an angel',
      'A venture capital round',
      'Bootstrapping and a repaid loan',
      'A SAFE with a valuation cap',
    ],
    right: 2,
    why: 'Savings, sales and debt give up no ownership. Angels, VC and SAFEs all convert money into equity.',
  },
  {
    ask: 'A VC fund of $80 million owns 10% of a company at exit. What exit value would return the whole fund from that one company?',
    replies: ['$80 million', '$800 million', '$8 million', '$1.6 billion'],
    right: 1,
    why: 'Money back = ownership × exit. $80M ÷ 0.10 = $800 million.',
  },
  {
    ask: 'A founder runs a steady local plumbing company and wants to grow 10% a year. Which funding fits best?',
    replies: [
      'A venture capital fund',
      'A $10 million seed round',
      'A SAFE from an angel group',
      'A bank loan or reinvested profit',
    ],
    right: 3,
    why: 'Steady cash and modest growth suit loans and profit. VCs need a path to a very large outcome.',
  },
  {
    ask: 'An investor puts $400,000 into a company with a pre-money valuation of $1,600,000. What share does she own?',
    replies: ['25%', '20%', '40%', '16%'],
    right: 1,
    why: 'Post-money = $1,600,000 + $400,000 = $2,000,000. $400,000 ÷ $2,000,000 = 20%.',
  },
  {
    ask: 'A founder owns 70%. A new round sells 10% of the company to new investors. What does the founder own after?',
    replies: ['60%', '67%', '63%', '70%'],
    right: 2,
    why: 'The founder keeps 90% of her old share: 70% × 0.9 = 63%. Subtracting 10 points gives the wrong 60%.',
  },
  {
    ask: 'On a sale, an investor with $500,000 in 1x non-participating preferred owns 10%. The company sells for $2 million. What does the investor take?',
    replies: ['$500,000', '$200,000', '$700,000', '$2,000,000'],
    right: 0,
    why: '10% of $2 million is $200,000, less than the $500,000 preference, so the investor takes $500,000 back.',
  },
  {
    ask: 'Your company burns $18,000 a month and you want 24 months of runway. How much should the ask be, with no cushion?',
    replies: ['$216,000', '$324,000', '$648,000', '$432,000'],
    right: 3,
    why: 'Ask = burn × months = $18,000 × 24 = $432,000.',
  },
  {
    ask: 'Which closing line of a pitch is the clearest ask?',
    replies: [
      '“We’d love some funding.”',
      '“We’re raising for growth.”',
      '“Please let us know what you think.”',
      '“We’re raising $300,000 for 18 months to reach 1,000 customers.”',
    ],
    right: 3,
    why: 'It gives an amount, a time and a milestone. The others leave the investor guessing.',
  },
  {
    ask: 'A loan’s payment is $1,037.92 a month for 60 months on $50,000 borrowed. About how much interest is paid in total?',
    replies: ['$12,275', '$62,275', '$1,038', '$4,500'],
    right: 0,
    why: 'Total paid = $1,037.92 × 60 = $62,275. Less the $50,000 borrowed leaves about $12,275 of interest.',
  },
  {
    ask: 'A shop has $30,000 a year of cash available for debt and its loan payments are $24,000 a year. What is its DSCR?',
    replies: ['0.80', '1.25', '6,000', '2.50'],
    right: 1,
    why: 'DSCR = cash available ÷ payments = $30,000 ÷ $24,000 = 1.25, right at the level many lenders want.',
  },
  {
    ask: 'An investor puts $2M into a company at a $6M pre-money, with a new 15% option pool counted in the pre-money. What do the founders own after?',
    replies: ['75%', '85%', '65%', '60%'],
    right: 3,
    why: 'Post-money = $8M, so the investor owns 25%. The pool is 15%. Founders: 100% − 25% − 15% = 60%.',
  },
  {
    ask: 'A Series A prices shares at $2.50. A SAFE has a 20% discount and a cap that works out to $1.75 a share. At what price does it convert?',
    replies: ['$2.50', '$2.00', '$1.75', '$2.25'],
    right: 2,
    why: 'The discount gives $2.50 × 0.8 = $2.00; the cap gives $1.75. The holder takes the lower price, $1.75.',
  },
  {
    ask: 'A $200,000 convertible note carries 5% simple interest and converts one year later. How much converts into shares?',
    replies: ['$200,000', '$210,000', '$250,000', '$205,000'],
    right: 1,
    why: 'Interest = $200,000 × 5% × 1 = $10,000, and the interest converts too: $210,000.',
  },
  {
    ask: 'A startup has $240,000 in cash. It spends $50,000 a month and brings in $20,000 a month. How many months of runway does it have?',
    replies: ['8 months', '4.8 months', '12 months', '24 months'],
    right: 0,
    why: 'Net burn = $50,000 − $20,000 = $30,000. Runway = $240,000 ÷ $30,000 = 8 months. Dividing by gross burn gives the wrong 4.8.',
  },
  {
    ask: 'In the U.S., a founder wants to advertise a share offering on social media under Regulation D. What must be true?',
    replies: [
      'Anyone who replies may invest any amount',
      'Nothing; advertising needs no exemption',
      'Every buyer must be an accredited investor, verified, under Rule 506(c)',
      'Only family members may invest',
    ],
    right: 2,
    why: '506(c) allows general solicitation, but every purchaser must be accredited and the company must take reasonable steps to verify it.',
  },
  {
    ask: 'An investor holds $1M of 1x participating preferred for 25% of a company that sells for $9M. How much does the investor take?',
    replies: ['$2.25M', '$1M', '$2M', '$3M'],
    right: 3,
    why: 'First the $1M preference, then 25% of the remaining $8M, which is $2M. Total: $3M.',
  },
  {
    ask: 'A banker judging a loan by the five Cs of credit asks about “capacity.” What is she checking?',
    replies: [
      'The owner’s personal character references',
      'Whether the business makes enough cash to make the payments',
      'The value of the building as collateral',
      'The state of the wider economy',
    ],
    right: 1,
    why: 'Capacity is the ability to repay from cash flow, read from tax returns, the P&L and the DSCR.',
  },
  {
    ask: 'A plan has costs of $4,000 and revenue of $2,000 a month. Stress-tested with costs 20% higher and revenue 30% lower, what is the new net burn?',
    replies: ['$3,400', '$2,000', '$2,800', '$4,800'],
    right: 0,
    why: 'Costs: $4,000 × 1.2 = $4,800. Revenue: $2,000 × 0.7 = $1,400. Net burn = $4,800 − $1,400 = $3,400.',
  },
];
