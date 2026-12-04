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
];
