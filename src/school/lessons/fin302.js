// FIN 302 — Corporate Finance. Professor Kwabena Asamoah, the Trading Floor, in the
// Goldmark Exchange. Sixteen lessons in four units and the final test; the shape is written at the
// top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'fin302-1',
    title: 'Cost of capital and capital structure',
    minutes: 14,
    goals: [
      'Compute the after-tax cost of debt and the cost of equity',
      'Combine them into a weighted average cost of capital (WACC)',
      'Explain how debt trades tax savings against the risk of distress',
    ],
    steps: [
      {
        say: "Every company asks where the money comes from and where it should go. Today is the first half. Money has a price, and the company has to pay it.",
        board: {
          title: 'Cost of Capital',
          lines: [
            'Capital = the money a company raises: debt and equity',
            'Lenders and owners both expect a return',
            'Cost of capital = the return they require',
            'A project must earn at least that to add value',
          ],
        },
      },
      { say: "Two sources. Debt: borrowing from banks or bondholders. Equity: money from owners, including profit the company keeps. Each has a cost." },
      {
        say: "Debt is easier. The cost is the interest rate the company would pay today. But interest is tax deductible, so the government shares the cost.",
        board: {
          title: 'After-tax cost of debt',
          lines: [
            'rd(1 − T)',
            'rd = yield on the company\'s bonds, T = tax rate',
            'Yield 6%, tax rate 25%',
            '6% × (1 − 0.25) = 4.5%',
          ],
        },
      },
      { say: "The 25% is an illustration. The U.S. federal corporate rate is 21%, and states add their own. Use the rate on the company's next dollar of profit." },
      {
        say: "Equity has no stated rate, but owners still need a return. The CAPM gives it. A riskier stock needs a higher return.",
        board: {
          title: 'Cost of equity (CAPM)',
          lines: [
            're = rf + β × (market premium)',
            'rf 4%, β 1.2, market premium 5%',
            're = 4% + 1.2 × 5% = 10%',
            'Equity costs more than debt: owners are paid last',
          ],
        },
      },
      {
        check: {
          ask: "A firm can borrow at 8%. Its tax rate is 25%. What is its after-tax cost of debt?",
          replies: ["8.0%", "6.0%", "2.0%", "10.0%"],
          right: 1,
          why: "8% × (1 − 0.25) = 6%. Interest saves tax at 25 cents on the dollar, so the firm keeps three quarters of the cost.",
        },
      },
      {
        say: "Blend the two. WACC weights each cost by how much of the company's value it supplies. Use market values, not the book values on the balance sheet.",
        board: {
          title: 'WACC',
          lines: [
            'WACC = (E/V) × re + (D/V) × rd × (1 − T)',
            'E = equity value, D = debt value, V = E + D',
            'E/V 60%, re 10%;  D/V 40%, rd 6%, T 25%',
            'WACC = 0.60 × 10% + 0.40 × 4.5% = 7.8%',
          ],
        },
      },
      { say: "That 7.8% is the hurdle rate for a project like the company's usual business. NPV at 7.8% asks whether it earns more than its financing costs." },
      {
        check: {
          ask: "A company's stock is worth $300 million in the market. Its debt is worth $100 million. What weight on equity goes in WACC?",
          replies: ["25%", "33%", "75%", "100%"],
          right: 2,
          why: "V = 300 + 100 = 400. E/V = 300 ÷ 400 = 75%. The weights come from market values, which are what investors would pay today.",
        },
      },
      {
        say: "Capital structure is the mix of debt and equity. Modigliani and Miller asked if the mix matters. With no taxes and no distress, it does not.",
      },
      {
        say: "The world has taxes. Interest is deductible, so debt creates a tax shield. The shield on permanent debt is worth the tax rate times the debt.",
        board: {
          title: 'The tax shield of debt',
          lines: [
            'Debt $1,000 million at 6%: interest $60 million a year',
            'Tax saved at 25%: $15 million a year',
            'Value of the shield on permanent debt = T × D',
            '0.25 × 1,000 = $250 million',
          ],
        },
      },
      { say: "So why not borrow without limit? Too much debt risks distress: missed payments, nervous customers and suppliers, and forced sales at poor prices." },
      {
        say: "The trade-off theory says to balance them. Add debt while tax savings beat distress costs. Where they meet is the target mix.",
        board: {
          title: 'The trade-off',
          lines: [
            'More debt: bigger tax shield (good)',
            'More debt: higher chance of distress (bad)',
            'Target mix: where the extra shield equals the extra risk',
            'Stable, asset-heavy firms carry more debt than volatile ones',
          ],
        },
      },
      { say: "Debt makes equity riskier, since lenders are paid first. With βU the beta of the business alone, the levered beta is βU × [1 + (1 − T) × D/E]." },
      { say: "For βU of 1.0, D/E of 0.5 and a 25% tax rate, βL is 1.0 × (1 + 0.75 × 0.5) = 1.375. That is why the cost of equity climbs as debt rises." },
      { pause: "Any questions? Next is the same NPV from Principles of Finance, but with real risk in the cash flows." },
      {
        solve: {
          title: 'Computing a WACC',
          prompt: "A firm is 70% equity and 30% debt by market value. Its cost of equity is 11%, its pre-tax cost of debt is 7%, and its tax rate is 21%. What is its WACC, in percent?",
          answer: 9.36,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "After-tax cost of debt: 7% × (1 − 0.21).",
            "0.70 × 11% + 0.30 × 5.53% = 7.70% + 1.66%.",
          ],
          solution: "After-tax debt cost = 7% × 0.79 = 5.53%. WACC = 0.70 × 11% + 0.30 × 5.53% = 7.70% + 1.659% = 9.36%.",
          after: "9.36%. Any project it takes on at normal risk has to clear that.",
        },
      },
      {
        solve: {
          title: 'What the shield is worth',
          prompt: "A company permanently borrows $5,000,000. Its tax rate is 21%. Using the value of the shield, T × D, how much value does the interest deduction add, in dollars?",
          answer: 1050000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['1,050,000', '1.05 million'],
          hints: [
            "The shield is the tax rate times the debt.",
            "0.21 × 5,000,000.",
          ],
          solution: "Value of the tax shield = T × D = 0.21 × 5,000,000 = $1,050,000.",
          after: "$1.05 million, before counting the added risk of borrowing. That is why debt is not free.",
        },
      },
      {
        note: {
          prompt: "In your own words: why does a company not just borrow as much as it can to get the tax savings?",
          example: "Debt saves tax, but more debt means more chance of failing to pay. Distress costs real value, so there is a balance point between tax savings and risk.",
        },
      },
      { say: "Next, we use this cost of capital to judge projects when the cash flows are uncertain, which is every project." },
    ],
    recap: [
      "After-tax cost of debt = yield × (1 − tax rate). Cost of equity comes from the CAPM.",
      "WACC = (E/V) × re + (D/V) × rd × (1 − T), with market-value weights. It is the hurdle for a typical project.",
      "Debt's interest tax shield is worth about T × D on permanent debt.",
      "Distress costs limit how much debt is wise. The best mix balances shield and risk, and more debt raises equity's beta.",
    ],
    words: [
      { term: 'cost of capital', means: 'The return investors require for supplying a firm money' },
      { term: 'WACC', means: 'The average cost of a firm\'s debt and equity, weighted by value' },
      { term: 'tax shield', means: 'The tax saved because interest is deductible' },
      { term: 'capital structure', means: 'The mix of debt and equity a firm uses' },
      { term: 'financial distress', means: 'Trouble paying lenders, with real costs to the business' },
      { term: 'leverage', means: 'The use of borrowed money' },
    ],
    homework: {
      deed: 'Estimate the WACC of a real company from public numbers',
      how: "Pick a public company. On a free finance site, find its beta, market value of equity and its debt. Use a 4% risk-free rate and a 5% market premium for the cost of equity, its bond yield or interest paid for debt, and a 21% tax rate. Compute its WACC in a spreadsheet.",
      link: 'https://finance.yahoo.com',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'fin302-2',
    title: 'Capital budgeting under risk',
    minutes: 14,
    goals: [
      'Choose a discount rate that matches a project\'s own risk',
      'Run a sensitivity, break-even and scenario analysis',
      'Explain why flexibility, a real option, has value',
    ],
    steps: [
      {
        say: "In Principles of Finance, NPV gave a clean yes or no. But every cash flow was a forecast. Today: how wrong can we be and still be right to go ahead?",
        board: {
          title: 'Capital Budgeting Under Risk',
          lines: [
            'Cash flows are forecasts, and forecasts miss',
            'Match the discount rate to the project\'s risk',
            'Test how the answer changes: sensitivity, break-even, scenarios',
            'Flexibility has value: real options',
          ],
        },
      },
      { say: "First, which rate. WACC fits a project about as risky as the company. A riskier project needs a higher rate, and a safer one a lower rate." },
      {
        say: "A grocery chain has a WACC of 8%. It eyes a speculative app. At 8% it will approve bad projects, since the app is far riskier than groceries.",
        board: {
          title: 'Match the rate to the risk',
          lines: [
            'Replace a delivery truck: low risk, rate near 7%',
            'Open a store like the others: average, about 8% (WACC)',
            'Launch a new product line: higher risk, about 12%',
            'These rates are illustrations, set by comparing similar firms',
          ],
        },
      },
      { say: "Mind the traps. Count only incremental cash flow. Include sales lost elsewhere, called cannibalization, and working capital tied up in inventory." },
      {
        say: "Here is a base case we will test all lesson. Copy it.",
        board: {
          title: 'Base case',
          lines: [
            'Cost $1,000,000; $300,000 a year for 5 years; rate 10%',
            'Annuity factor = (1 − 1.10^−5) ÷ 0.10 = 3.7908',
            'PV of inflows = 300,000 × 3.7908 = $1,137,236',
            'NPV = +$137,236',
          ],
        },
      },
      { say: "Positive, so go? Not yet. What if cash flow is a little lower, or cost a little higher? That is sensitivity analysis: change one input at a time." },
      {
        lab: {
          title: 'The sensitivity bench',
          at: 0,
          intro: "Come to the demonstration table. I have three dials for the base case: cash flow, cost and discount rate. We turn one at a time.",
          steps: [
            { do: "Cut the yearly cash flow by 10%, to $270,000", see: "PV of inflows falls to $1,023,512. NPV drops to +$23,512, down $113,724 from the base." },
            { do: "Raise the cost by 10%, to $1,100,000", see: "The cash flows do not change, so the NPV falls by exactly the extra $100,000, to +$37,236." },
            { do: "Raise the discount rate from 10% to 12%", see: "The annuity factor falls to 3.6048. PV of inflows is $1,081,433. NPV is +$81,433, down about $55,800." },
            {
              do: "Compare the three",
              ask: "Which of the three changes hurt the NPV most?",
              replies: ["Cost up 10%", "Cash flow down 10%", "Rate up two points"],
              right: 1,
              why: "The cash-flow cut lost $113,724, the cost rise $100,000 and the rate rise about $55,800. Revenue forecasts are usually where a project is most fragile.",
            },
          ],
          record: "In your own words: which input would you want to check most carefully, and why?",
          after: "That ranking tells you where to spend your effort: on the input that moves the answer most.",
        },
      },
      {
        say: "A related idea: break-even. How low can the cash flow fall before the NPV is zero? Set NPV to zero and solve for the cash flow.",
        board: {
          title: 'Break-even cash flow',
          lines: [
            'NPV = 0:  Cost = CF × annuity factor',
            'CF = 1,000,000 ÷ 3.7908 = $263,797',
            'Base cash flow is $300,000, so it can fall about 12%',
            'A margin of safety: how wrong can we be?',
          ],
        },
      },
      {
        check: {
          ask: "Break-even cash flow is $263,797 and the forecast is $300,000. A manager calls the project a near-certain winner. Is that fair?",
          replies: ["Yes, NPV is positive", "No, a 12% miss erases the gain, and forecasts miss by more", "Yes, break-even is below the forecast", "No, break-even is meaningless"],
          right: 1,
          why: "A 12% shortfall is well within normal forecast error, so the margin of safety is thin. A positive NPV is not the same as a safe one.",
        },
      },
      {
        say: "Sensitivity changes one input. Scenarios change a story. Define a worst, base and best case, give each a probability and compute the expected NPV.",
        board: {
          title: 'Scenario analysis',
          lines: [
            'Worst (25%): CF $200,000  →  NPV −$241,843',
            'Base (50%): CF $300,000   →  NPV +$137,236',
            'Best (25%): CF $350,000   →  NPV +$326,775',
            'Expected NPV = +$89,851',
          ],
        },
      },
      { say: "Notice the expected NPV, $89,851, is below the base case because the downside is longer than the upside. Scenarios surface that skew." },
      { say: "Bigger firms run simulations. A computer draws thousands of random values for each uncertain input and maps the range of NPVs. Same idea, scaled up." },
      { say: "One more idea. NPV assumes you commit and stand still. Real managers adjust. They expand if it goes well, delay, or abandon if it fails." },
      { say: "Those choices are real options, and they have value. A project that lets you stop losses early is worth more than its plain NPV." },
      {
        check: {
          ask: "A project can be sold for scrap if it fails after year one. How does this affect a plain NPV?",
          replies: ["It has no effect on value", "It raises value, since it limits the downside", "It lowers value, since it adds cost", "It makes NPV meaningless"],
          right: 1,
          why: "An exit limits the loss in the bad scenarios while the good ones remain. That flexibility is worth something, so plain NPV understates it.",
        },
      },
      { pause: "Questions? Sensitivity and scenarios are the tools you will use to defend a project in front of a skeptical boss." },
      {
        solve: {
          title: 'Break-even for a new line',
          prompt: "A project costs $500,000 and pays the same cash flow each year for 5 years. The discount rate is 8%. What yearly cash flow gives an NPV of zero? The annuity factor is 3.9927.",
          answer: 125228,
          tolerance: 100,
          unit: 'dollars',
          accept: ['125,228'],
          hints: [
            "At break-even, cost = cash flow × annuity factor.",
            "Cash flow = 500,000 ÷ 3.9927.",
          ],
          solution: "Break-even CF = 500,000 ÷ 3.9927 = $125,228 a year. Any lower and the NPV is negative.",
          after: "$125,228. If you expect more than that, you have a margin of safety.",
        },
      },
      {
        solve: {
          title: 'Expected NPV',
          prompt: "A project has a 30% chance of an NPV of −$40,000, a 50% chance of +$60,000 and a 20% chance of +$150,000. What is the expected NPV, in dollars?",
          answer: 48000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['48,000'],
          hints: [
            "Multiply each NPV by its probability.",
            "0.30 × (−40,000) = −12,000, then 0.50 × 60,000 and 0.20 × 150,000.",
          ],
          solution: "−12,000 + 30,000 + 30,000 = $48,000.",
          after: "Positive on average, but a 30% chance of losing $40,000 is something to plan for.",
        },
      },
      {
        explain: {
          ask: "In your own words: why use a different discount rate for a risky project than the company's WACC?",
          look: ['risk', 'WACC', 'higher', 'project', 'return'],
          model: "WACC reflects the company's average risk. A riskier project must earn a higher required return, or the firm will accept projects whose returns do not pay for their risk.",
        },
      },
      { say: "Next: what a company does with the cash a project earns. Keep it, or hand it back? That is the payout question." },
    ],
    recap: [
      "Discount a project at a rate that matches its own risk, not automatically the company's WACC.",
      "Sensitivity analysis changes one input at a time and shows which one moves NPV most.",
      "Break-even finds the cash flow at which NPV is zero, and scenarios give an expected NPV from probabilities.",
      "Real options, such as expanding, delaying or abandoning, add value that plain NPV misses.",
    ],
    words: [
      { term: 'sensitivity analysis', means: 'Changing one input at a time to see its effect on NPV' },
      { term: 'scenario analysis', means: 'Testing worst, base and best cases with probabilities' },
      { term: 'break-even', means: 'The input level at which NPV is exactly zero' },
      { term: 'simulation', means: 'Thousands of random trials to map the range of outcomes' },
      { term: 'real option', means: 'The value of being free to expand, delay or abandon' },
      { term: 'cannibalization', means: 'New sales that take away sales of your existing products' },
    ],
    homework: {
      deed: 'Stress-test a small project in a spreadsheet',
      how: "Choose a small project: buying equipment for a side business, or a course that might raise your pay. Build its NPV in a spreadsheet. Then change cash flow, cost and rate one at a time, compute the break-even cash flow, and write a three-scenario expected NPV.",
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'fin302-3',
    title: 'Dividends, buybacks and payout choices',
    minutes: 14,
    goals: [
      'Explain how a dividend and a buyback each return cash to owners',
      'Say why payout is irrelevant in theory and not in practice',
      'Compute a payout ratio and the growth a firm can sustain',
    ],
    steps: [
      {
        say: "A company makes a profit. It can reinvest it, pay it to owners as a dividend, or buy back its own shares. Choosing among them is the payout decision.",
        board: {
          title: 'Dividends and Buybacks',
          lines: [
            'Profit: reinvest, or return it to owners',
            'Dividend: cash paid per share',
            'Buyback: the firm buys its own shares from owners',
            'Payout = dividends + buybacks',
          ],
        },
      },
      {
        say: "Dividends follow a calendar. The board declares one, then come the ex-dividend date, the record date and the payment. The ex-date matters to a buyer.",
        board: {
          title: 'The dividend calendar',
          lines: [
            'Declaration: the board announces the dividend',
            'Ex-dividend date: buy on or after it, and you do not get it',
            'Record date: who is on the books (U.S.: same day as ex-date)',
            'Payment date: the cash arrives',
          ],
        },
      },
      {
        say: "Here is the big idea from Modigliani and Miller. In a perfect world, how a firm pays out does not change its value. Take $10 a share.",
        board: {
          title: 'Payout does not create value (in theory)',
          lines: [
            'Equity $1,000m, 100m shares, $10 each',
            'Dividend $1: price falls to $9, you hold $1 cash',
            'Buyback $100m: 90m shares left, price still $10',
            '100 shares: $900 + $100 cash either way = $1,000',
          ],
        },
      },
      { say: "A dividend moves money from the company to your pocket. It is worth less by that amount, so the price falls by that dividend. You are no richer." },
      { say: "A buyback works the same way. The company spends $100 million, and it has $100 million less. It also has fewer shares, so each is still worth $10." },
      {
        lab: {
          title: 'Ex-dividend morning',
          at: 1,
          intro: "Come over to the price board. A stock closed at $50.00 and declared a $1.00 dividend. Odalys will show you what happens on the ex-dividend date.",
          steps: [
            { do: "Read yesterday's close", see: "The board shows $50.00 and a note: dividend $1.00 a share, ex-date today. Odalys: \"If you buy now, the dividend is not yours.\"" },
            {
              do: "Watch the open on the ex-date",
              ask: "With no other news, about where does the stock open?",
              replies: ["$51.00", "$50.00", "$49.00"],
              right: 2,
              why: "The $1 of cash left the company on the ex-date, so each share is worth about $1 less. Prices typically adjust by about the dividend.",
            },
            { do: "Tally a holder's wealth", see: "Before: one share, $50.00. After: one share worth $49.00 plus $1.00 in cash. Total $50.00. Before taxes, nothing has changed." },
            {
              do: "Add taxes to the picture",
              ask: "Why might a taxable investor prefer a buyback to a dividend?",
              replies: ["Buybacks are free of all taxes", "A dividend is taxed when received, while a buyback taxes only if you choose to sell", "Buybacks always raise the price"],
              right: 1,
              why: "A dividend is taxed the year you receive it. With a buyback you decide when to sell and so when to be taxed. In the U.S., buybacks also now carry a 1% excise tax on the company.",
            },
          ],
          record: "In your own words: why does the stock price fall on the ex-dividend date?",
          after: "A dividend is not free money. It is a transfer from the company's pocket to yours.",
        },
      },
      {
        say: "If payout does not matter, why do firms care? Because the real world is not perfect. Taxes, signals and incentives all push on the choice.",
        board: {
          title: 'Why payout matters in practice',
          lines: [
            'Taxes: dividends taxed when paid; gains when you sell',
            'Signaling: a cut dividend warns of trouble',
            'Flexibility: buybacks are easy to pause, dividends are not',
            'Discipline: cash paid out cannot be wasted on weak projects',
          ],
        },
      },
      { say: "Signaling is strong. Owners read a cut dividend as bad news. So managers raise dividends slowly, and only when sure they can keep them." },
      {
        say: "Buybacks raise earnings per share. But look closely: if the firm's cash was idle, earnings stay the same, and fewer shares just divide them more ways.",
        board: {
          title: 'Buybacks and EPS',
          lines: [
            'Earnings $100m. 100m shares: EPS $1.00, price $10, P/E 10',
            'Buy back 10m shares for $100m: 90m shares remain',
            'EPS = 100 ÷ 90 = $1.11. Price still $10, so P/E 9',
            'EPS rose. Owners are no richer.',
          ],
        },
      },
      {
        check: {
          ask: "A firm buys back 10% of its shares with cash that was earning nothing. Earnings are unchanged. What happens to EPS and to owners' wealth?",
          replies: ["EPS rises about 11%, owners' wealth is unchanged", "EPS and wealth both rise 11%", "EPS falls, wealth falls", "Nothing changes"],
          right: 0,
          why: "Same earnings spread over 10% fewer shares lifts EPS by 1 ÷ 0.9, about 11%. But the firm also gave away the cash, so the price per share stays put.",
        },
      },
      {
        say: "What can a firm pay out? What it does not need for growth. The more it retains, the faster it can grow: growth equals ROE times retention.",
        board: {
          title: 'Payout ratio and sustainable growth',
          lines: [
            'Payout ratio = dividends ÷ net income',
            'Retention ratio = 1 − payout ratio',
            'Sustainable growth g = ROE × retention',
            'EPS $4, dividend $1.20: payout 30%, retention 70%',
          ],
        },
      },
      { say: "If ROE is 12% and retention 70%, equity can grow 8.4% a year with no new stock and a steady debt ratio. Pay out more and it slows." },
      {
        check: {
          ask: "Which firm is most likely to pay no dividend at all?",
          replies: ["A mature utility with steady cash", "A young company with many high-return projects to fund", "A bank with a long history", "A large, slow-growth retailer"],
          right: 1,
          why: "A young firm can reinvest each dollar at a high return, which is worth more to owners than a payout. Mature firms with few projects return the cash.",
        },
      },
      { pause: "Questions? Next lesson is the biggest payout of all: a company spending its cash on buying another company." },
      {
        solve: {
          title: 'EPS after a buyback',
          prompt: "A firm earns $50 million with 25 million shares. It spends $200 million of idle cash to buy back 5 million shares. Assume the cash was earning nothing. What is EPS afterward, in dollars?",
          answer: 2.5,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            "Shares left = 25 million − 5 million.",
            "EPS = 50 ÷ 20.",
          ],
          solution: "Shares outstanding = 25 − 5 = 20 million. EPS = 50 ÷ 20 = $2.50, up from 50 ÷ 25 = $2.00.",
          after: "EPS up 25%. In practice the cash would have earned some interest, so the real gain is smaller.",
        },
      },
      {
        solve: {
          title: 'How fast can it grow?',
          prompt: "A firm has an ROE of 15% and pays out 40% of its earnings as dividends. Using g = ROE × retention, what is its sustainable growth rate, in percent?",
          answer: 9,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            "Retention = 1 − payout ratio.",
            "g = 15% × 0.60.",
          ],
          solution: "Retention = 1 − 0.40 = 0.60. g = 15% × 0.60 = 9% a year.",
          after: "9%. Raise the payout and that growth rate falls.",
        },
      },
      {
        note: {
          prompt: "In your own words: if payout is irrelevant in theory, name two real-world reasons a firm might prefer a buyback.",
          example: "Buybacks are flexible, so no one reads them as a promise. They also let owners choose when to be taxed, instead of being taxed on every dividend.",
        },
      },
      { say: "Odalys sees this every quarter on the board: a stock sheds its dividend on the ex-date, and nobody on the floor is surprised." },
      { say: "So the best rule is simple. Fund every project with a positive NPV, then return the rest. Cash held with nothing to do is just waiting to be wasted." },
    ],
    recap: [
      "A dividend pays cash per share. A buyback retires shares. Both return cash to owners.",
      "In a perfect market payout does not change value: the price falls by the dividend on the ex-date.",
      "Taxes, signaling, flexibility and discipline make payout matter in practice. Cutting a dividend is read as bad news.",
      "Sustainable growth = ROE × retention. Buybacks lift EPS without making owners richer on their own.",
    ],
    words: [
      { term: 'dividend', means: 'Cash a company pays to its owners per share' },
      { term: 'buyback (repurchase)', means: 'A company buying its own shares from owners' },
      { term: 'ex-dividend date', means: 'The first day a buyer no longer gets the dividend' },
      { term: 'payout ratio', means: 'Dividends divided by net income' },
      { term: 'retention ratio', means: 'The share of earnings the firm keeps: 1 − payout ratio' },
      { term: 'sustainable growth', means: 'ROE times retention: growth with no new stock and a steady debt ratio' },
    ],
    homework: {
      deed: 'Look up how three real companies pay out their cash',
      how: "Pick three public companies, for example one mature, one growing fast and one in between. From their annual reports or a finance site, find dividends paid and shares repurchased last year, and net income. Compute each payout ratio and write one line on why each chose its mix.",
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'fin302-4',
    title: 'Mergers, valuation and financial planning',
    minutes: 14,
    goals: [
      'Say when a merger adds value, using synergies and the premium',
      'Tell an EPS gain from real value creation',
      'Forecast a firm\'s outside funding need with the percent-of-sales method',
    ],
    steps: [
      {
        say: "Companies grow in two ways: from the inside, or by buying another company. Mergers are the biggest bets in corporate finance, so we apply NPV to them.",
        board: {
          title: 'Mergers and Planning',
          lines: [
            'A merger is a project: pay a price, receive cash flows',
            'It adds value only if synergies exceed the premium',
            'EPS going up is not value going up',
            'Then: plan the money needed for growth',
          ],
        },
      },
      { say: "Why merge? Synergies: savings from combining factories and offices, or extra revenue from selling to each other's customers." },
      { say: "A weak reason is diversification. Owners can diversify on their own by buying both stocks, with no premium. Empire-building is worse." },
      {
        say: "To buy, you pay the market price plus a premium to win the vote of the target's owners. Here is the whole test. Copy it.",
        board: {
          title: 'Does the deal add value?',
          lines: [
            'Premium = price paid − target\'s value on its own',
            'Gain to acquirer = synergies − premium',
            'Target: $500m alone; synergies worth $120m',
            'Pay a 30% premium ($650m): premium $150m',
          ],
        },
      },
      { say: "The buyer gets synergies of $120 million but pays $150 million extra. Its owners lose $30 million. The target's owners win the full $150 million." },
      {
        lab: {
          title: 'The deal board',
          at: 2,
          intro: "Come to the order desk. Winston handles a tender offer: an offer made to every owner of the target. The target trades at $25 with 20 million shares.",
          steps: [
            { do: "Read the target's standalone value", see: "20 million shares × $25 = $500 million. Winston: \"That is what it is worth without us.\"" },
            { do: "Post an offer at a 30% premium", see: "$32.50 a share, $650 million in total. The target's owners tender gladly: they gain $150 million." },
            {
              do: "Weigh the buyer's synergies of $120 million",
              ask: "The premium is $150 million. What happens to the buyer's owners?",
              replies: ["They gain $120 million", "They lose $30 million", "Nothing changes"],
              right: 1,
              why: "Gain = synergies − premium = 120 − 150 = −30. The buyer overpaid by $30 million, even if the synergies are real.",
            },
            {
              do: "Find the highest sensible premium",
              ask: "What is the most the buyer can pay in premium before it loses?",
              replies: ["$120 million, a 24% premium", "$150 million, a 30% premium", "$500 million, a 100% premium"],
              right: 0,
              why: "The premium cannot exceed the synergies. $120 million on a $500 million target is 24%, or $31.00 a share. Above that, the buyer pays away more than it gets.",
            },
          ],
          record: "In your own words: who usually gains most in a takeover, and why?",
          after: "Studies of takeovers have long shown that target owners gain, while buyers often break even or lose.",
        },
      },
      {
        say: "Firms often judge a stock deal by EPS. A buyer earns $100 million on 50 million shares, EPS $2.00, price $40. It buys a target earning $20 million.",
        board: {
          title: 'EPS accretion and dilution',
          lines: [
            'Buyer: EPS $2.00, price $40, P/E 20',
            'Pay $400m in stock (P/E 20): 10m new shares',
            'EPS = (100 + 20) ÷ (50 + 10) = $2.00, no change',
            'Pay $500m (P/E 25): 12.5m shares, EPS $1.92, dilutive',
          ],
        },
      },
      { say: "Pay a lower P/E than your own, and EPS goes up: accretive. Pay a higher one, and it falls: dilutive. At $320 million, EPS becomes about $2.07." },
      { say: "But accretive does not mean valuable. A buyer can raise EPS by overpaying for a bad business. Judge deals on synergies against premium." },
      {
        check: {
          ask: "A merger raises the buyer's EPS but the premium paid is bigger than the synergies. What is the right conclusion?",
          replies: ["It creates value, since EPS rose", "It destroys value for the buyer's owners, despite higher EPS", "It is neutral", "EPS and value always rise together"],
          right: 1,
          why: "Value comes from synergies minus premium, not from EPS. Paying a low P/E can raise EPS even when the price is too high.",
        },
      },
      {
        say: "Finally, planning. Growth needs new assets. The percent-of-sales method asks how much money comes from inside and how much must come from outside.",
        board: {
          title: 'External funding needed (EFN)',
          lines: [
            'Sales $1,000m → $1,200m (+20%). Assets 80% of sales: $800m',
            'Assets must grow $160m. Payables etc. grow $20m (of $100m)',
            'Net margin 5%: new profit $60m. Keep 60% = $36m',
            'EFN = 160 − 20 − 36 = $104m',
          ],
        },
      },
      { say: "EFN is the rise in assets, less liabilities that grow free with sales, less retained profit. What is left must be raised as debt or equity." },
      { say: "If EFN is too big, slow growth, keep more profit or use fewer assets. Planning is how a company finds out before the bank does." },
      {
        check: {
          ask: "A growing firm finds it needs $104 million of outside money. Which is NOT a way to shrink that need?",
          replies: ["Raise the dividend", "Slow the growth in sales", "Keep more of the profit", "Use fewer assets per dollar of sales"],
          right: 0,
          why: "Paying out more cash leaves less retained profit, so the outside need grows. The other three reduce it.",
        },
      },
      { pause: "Any questions? You have seen the whole cycle now: raise capital, choose projects, pay owners, grow by planning or by purchase." },
      {
        solve: {
          title: 'Combined EPS',
          prompt: "A buyer earns $80 million on 40 million shares ($30 a share). It buys a target earning $15 million by issuing $300 million of new stock at $30. What is the combined EPS afterward, in dollars?",
          answer: 1.9,
          tolerance: 0.005,
          unit: 'dollars',
          hints: [
            "New shares = $300 million ÷ $30.",
            "Combined earnings 95 million, shares 40 + 10 = 50 million.",
          ],
          solution: "New shares = 300 ÷ 30 = 10 million. Combined earnings = 80 + 15 = $95 million. Shares = 50 million. EPS = 95 ÷ 50 = $1.90, down from $2.00: dilutive.",
          after: "Dilutive: 1.90 against 2.00. The target's P/E was 20, above the buyer's 15.",
        },
      },
      {
        solve: {
          title: 'How much must be raised?',
          prompt: "Sales will grow from $500m to $550m. Assets are 80% of sales, so they grow $40m. Payables and accruals grow $5m. Net margin is 6% and half of profit is retained. What is the external funding needed, in millions?",
          answer: 18.5,
          tolerance: 0.05,
          unit: 'million dollars',
          hints: [
            "New profit = 6% × 550 = 33. Retained = half.",
            "EFN = 40 − 5 − 16.5.",
          ],
          solution: "New profit = 0.06 × 550 = $33m. Retained = 0.5 × 33 = $16.5m. EFN = 40 − 5 − 16.5 = $18.5 million.",
          after: "$18.5 million to raise. Better to know it now than after the growth has begun.",
        },
      },
      {
        explain: {
          ask: "In your own words: when does a merger create value for the buyer's owners, and why is EPS the wrong test?",
          look: ['synergies', 'premium', 'value', 'EPS', 'price'],
          model: "A merger creates value for the buyer's owners only if synergies exceed the premium paid. EPS can rise just because the buyer paid a lower P/E, even if the price was too high, so it does not measure value.",
        },
      },
      { say: "That is Corporate Finance. Every decision here is the same question: does it earn more than the money costs? Keep asking it." },
    ],
    recap: [
      "A merger adds value for the buyer only if synergies exceed the premium: gain = synergies − premium.",
      "Target owners usually gain. Buyers often break even or lose, because competition bids the premium up.",
      "EPS accretion or dilution depends on the P/E paid, and it is not a measure of value.",
      "The percent-of-sales method gives EFN = increase in assets − spontaneous liabilities − retained profit.",
    ],
    words: [
      { term: 'synergy', means: 'Extra value from two firms combined' },
      { term: 'takeover premium', means: 'What a buyer pays above the target\'s stand-alone value' },
      { term: 'accretive / dilutive', means: 'A deal that raises / lowers the buyer\'s EPS' },
      { term: 'tender offer', means: 'An offer to buy shares directly from a target\'s owners' },
      { term: 'external funding needed (EFN)', means: 'Money a growing firm must raise from outside' },
      { term: 'percent-of-sales method', means: 'Forecasting items as a fixed share of sales' },
    ],
    homework: {
      deed: 'Build a one-page growth plan for a business and find its EFN',
      how: "Take a real or imagined small business, such as a coffee cart or a lawn service. Write this year's sales, assets, payables and net margin. Assume sales grow 20%, assets and payables grow with sales, and half of profit is kept. Compute the external funding needed.",
    },
  },
  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'fin302-5',
    title: 'Practice: a WACC from real numbers',
    minutes: 13,
    goals: [
      'Find each WACC input in a company\'s filings and quotes',
      'Build a WACC with market-value weights, step by step',
      'Catch the four mistakes that make a WACC wrong',
    ],
    steps: [
      {
        say: "Unit two is practice. In unit one you met WACC on tidy numbers. Today you build one from the messy numbers a real company publishes.",
        board: {
          title: 'Practice: A WACC From Real Numbers',
          lines: [
            'Four inputs: E, D, the cost of debt, the cost of equity',
            'Each one has a place to find it',
            'A worked example, then one you do, then one alone',
            'Then the mistakes, and how to catch them',
          ],
        },
      },
      { say: "Four inputs: what the stock is worth, what the debt is worth, what lenders demand today, and what owners demand. Each has a home." },
      {
        say: "Start with equity. Its market value is the share price times the shares outstanding. That is the market capitalization, or market cap.",
        board: {
          title: 'Where the inputs come from',
          lines: [
            'E: share price × shares outstanding (market cap)',
            'D: bond prices, or book value for bank loans',
            'rd: the yield to maturity on its bonds today',
            're: CAPM, rf + β × market premium',
            'T: the marginal tax rate on the next dollar',
          ],
        },
      },
      { say: "Shares outstanding are on the cover of the 10-K and the latest 10-Q. Use the latest count, since buybacks shrink it every quarter." },
      { say: "Debt next. Bonds trade, so their price tells their market value. A bond quoted at 95 trades at 95% of its face value." },
      { say: "Bank loans do not trade. For them, book value is close enough. Most analysts do just that, and say so in a footnote." },
      {
        lab: {
          title: 'Reading the quotes',
          at: 1,
          intro: "Come to the price board. Odalys has posted a company's stock and one of its bonds. Read them as an analyst would.",
          steps: [
            { do: "Read the stock quote", see: "Bid $44.95, ask $45.05. Odalys: \"Use the middle, $45. With 200 million shares out, the market cap is $9 billion.\"" },
            { do: "Read the bond quote", see: "Coupon 5%, matures 2031, price 95.00, yield 6.20%. It pays 5% of face, but a buyer today earns 6.2% because it costs less than face." },
            {
              do: "Pick the cost of debt",
              ask: "Which number on the bond line is the pre-tax cost of debt?",
              replies: ["The 5% coupon", "The 6.20% yield", "The 95.00 price"],
              right: 1,
              why: "The coupon was fixed when the bond was sold. The yield is what lenders demand today, and that is what new borrowing would cost.",
            },
            {
              do: "Value the bonds",
              ask: "The company has $3,000 million face of these bonds. What are they worth in the market?",
              replies: ["$3,000 million", "$2,850 million", "$150 million"],
              right: 1,
              why: "95% of $3,000 million is $2,850 million. That is the D in the weights.",
            },
          ],
          record: "In your own words: why is the yield, not the coupon, the cost of debt?",
          after: "Those are the four numbers. Now we put them together.",
        },
      },
      {
        say: "Here is the worked example with those quotes. Copy it down.",
        board: {
          title: 'Worked example',
          lines: [
            'E = 200m × $45 = $9,000m.  D = $2,850m.  V = $11,850m',
            'rd after tax = 6.2% × (1 − 0.25) = 4.65%',
            're = 4.2% + 1.1 × 5% = 9.7%',
            'Weights: 75.95% equity, 24.05% debt',
            'WACC = 0.7595 × 9.7% + 0.2405 × 4.65% = 8.49%',
          ],
        },
      },
      { say: "Check that the weights add to one: 75.95% plus 24.05% is 100%. It sounds silly. It catches a typo in half the sheets I mark." },
      {
        say: "Now the mistakes. These are the ones I see every term, and the ones a manager will catch in your sheet before you do.",
        board: {
          title: 'Four common mistakes',
          lines: [
            'The coupon used for rd (use today\'s yield)',
            'Book equity used for E (use the market cap)',
            'Tax taken off equity (only interest is deductible)',
            'Percents and decimals mixed in one formula',
          ],
        },
      },
      { say: "Book equity is the worst one. This firm's book equity is $2,500 million. Use it and WACC falls to about 7.0%, and bad projects start to pass." },
      {
        check: {
          ask: "A colleague's sheet uses a bond's 4% coupon as the cost of debt. The bond trades well below face. What is wrong?",
          replies: ["Nothing: the coupon is the cost", "The cost of debt is understated: use the yield, which is above 4%", "The cost is overstated", "The coupon should be after tax"],
          right: 1,
          why: "A bond below face yields more than its coupon. Lenders want that higher yield today, so a coupon-based cost of debt is too low.",
        },
      },
      { say: "Three quick tests catch most errors. Is the cost of equity above the cost of debt? Is WACC between them? Do the weights add to 100%?" },
      {
        check: {
          ask: "Your sheet shows re 10%, after-tax rd 5% and a WACC of 11.2%. What does that tell you?",
          replies: ["The firm is very risky", "There is an error: a WACC must lie between its two costs", "The tax rate is high", "Nothing unusual"],
          right: 1,
          why: "WACC is a weighted average of the two costs, so it cannot be above the higher one. Look for a weight or a unit that is wrong.",
        },
      },
      { pause: "Any questions? Now you do one, and then one more on your own." },
      {
        solve: {
          title: 'You build one',
          prompt: "Equity: 50 million shares at $20. Debt: $500 million market value, yield 7%. Beta 1.3, risk-free rate 4%, market premium 5.5%, tax rate 21%. What is the WACC, in percent?",
          answer: 9.28,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "E = $1,000m, D = $500m, so the weights are two thirds and one third.",
            "re = 4% + 1.3 × 5.5% = 11.15%. rd after tax = 7% × 0.79 = 5.53%.",
          ],
          solution: "E = 50 × 20 = $1,000m; V = $1,500m. re = 4% + 1.3 × 5.5% = 11.15%. rd = 7% × 0.79 = 5.53%. WACC = (2/3)(11.15%) + (1/3)(5.53%) = 7.43% + 1.84% = 9.28%.",
          after: "9.28%, and it lies between 5.53% and 11.15%. It passes the tests.",
        },
      },
      {
        solve: {
          title: 'One more, on your own',
          prompt: "40 million shares trade at $15. Bonds with $420 million face trade at 95.24, yielding 8%. The cost of equity is 12% and the tax rate is 25%. What is the WACC, in percent?",
          answer: 9.6,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "E = $600m. D = 95.24% of $420m, about $400m.",
            "0.6 × 12% + 0.4 × 8% × 0.75.",
          ],
          solution: "E = 40 × 15 = $600m. D = 0.9524 × 420 = $400m. V = $1,000m. WACC = 0.6 × 12% + 0.4 × 6% = 7.2% + 2.4% = 9.6%.",
          after: "9.6%. Notice you priced the debt from its quote, not its face value.",
        },
      },
      {
        note: {
          prompt: "Write your own WACC checklist: where each input comes from, and the three tests you will run on the answer.",
          example: "E from price × shares. D from bond prices. rd = yield. re = CAPM. Tests: re > rd, WACC between them, weights add to 100%.",
        },
      },
      { say: "Next we build the cash flows that a WACC discounts. Bring a spreadsheet: it is the analyst's real tool." },
    ],
    recap: [
      "E is the market cap. D is the market value of the bonds, or the book value of loans that do not trade.",
      "The cost of debt is today's yield to maturity, after tax. Never the coupon.",
      "The four mistakes: coupon for yield, book equity for market cap, tax off equity, mixed units.",
      "Test every WACC: re above rd, WACC between them, weights adding to 100%.",
    ],
    words: [
      { term: 'market capitalization', means: 'Share price times shares outstanding: what the equity is worth today' },
      { term: 'yield to maturity', means: 'The return a buyer earns holding a bond to its end at today\'s price' },
      { term: 'coupon rate', means: 'The interest a bond pays as a percent of its face value, fixed at issue' },
      { term: 'face value', means: 'The amount a bond repays at maturity, also called par' },
      { term: '10-K', means: 'The annual report a U.S. public company files with the SEC' },
    ],
    homework: {
      deed: 'Look up a real bond, then check a WACC against the four mistakes',
      how: "1. On FINRA's free bond data page, search for a bond of the company you used in lesson 1. 2. Write down its coupon, price and yield, and note which is higher. 3. Redo that company's WACC with the yield as rd and the market cap as E. 4. Under it, list the four mistakes and tick each one you checked. 5. Run the three tests and write the results.",
      link: 'https://www.finra.org/finra-data/fixed-income',
    },
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'fin302-6',
    title: 'Practice: a project\'s free cash flow',
    minutes: 13,
    goals: [
      'Build a project\'s free cash flow year by year',
      'Handle working capital and an after-tax salvage value',
      'Decide which costs belong in the cash flows and which do not',
    ],
    steps: [
      {
        say: "Last time, the rate. Today, what it discounts: a project's free cash flow. Get the cash flows wrong and no rate can save the answer.",
        board: {
          title: 'Practice: A Project\'s Free Cash Flow',
          lines: [
            'FCF = EBIT × (1 − T) + depreciation − capex − ΔNWC',
            'Cash, not accounting profit',
            'Only cash that changes because of the project',
            'Financing costs live in the rate, not the cash flows',
          ],
        },
      },
      { say: "Why add depreciation back? It is a cost on the income statement, but no cash leaves. It does cut taxes, so it still matters." },
      {
        say: "Here is a worked example: a new packaging line. Copy it down.",
        board: {
          title: 'Worked example: years 1 to 5',
          lines: [
            'Sales $500k, cash costs $300k, depreciation $100k',
            'EBIT = 500 − 300 − 100 = $100k',
            'Tax at 25% = $25k, so EBIT × (1 − T) = $75k',
            'Add back depreciation: operating cash flow = $175k',
          ],
        },
      },
      { say: "Year 0 is the machine, $500,000, and $50,000 of extra inventory. That inventory is working capital: cash tied up while the line runs." },
      { say: "Working capital is easy to forget, because it is not on the invoice for the machine. But the cash is just as gone." },
      {
        say: "At the end, the working capital comes back and the machine is sold. A sale above book value is a taxable gain.",
        board: {
          title: 'Year 0 and the last year',
          lines: [
            'Year 0: −$500k machine, −$50k working capital',
            'Year 5: +$50k working capital recovered',
            'Machine sold for $60k; its book value is $0',
            'Tax on the gain: 25% × $60k = $15k, so keep $45k',
          ],
        },
      },
      { say: "So year 5's flow is 175 + 50 + 45 = $270,000. Lay all six years in a row and discount each at the project's rate." },
      {
        check: {
          ask: "The project will be paid for with a loan at 7%. Should the interest be subtracted from its cash flows?",
          replies: ["Yes, interest is a real cost", "No: the cost of financing is already in the discount rate", "Only in year 1", "Only if the loan is large"],
          right: 1,
          why: "WACC already charges for the money. Subtracting interest too would charge for it twice and make good projects look bad.",
        },
      },
      {
        say: "Now the traps. A cash flow belongs in the project only if it changes because you take the project.",
        board: {
          title: 'In or out?',
          lines: [
            'Sunk costs: OUT (spent either way)',
            'Interest: OUT (it is in the discount rate)',
            'Sales lost elsewhere: IN (cannibalization)',
            'A building you own and could rent: IN (opportunity cost)',
            'Overhead that does not change: OUT',
          ],
        },
      },
      { say: "The sunk cost trap is the most human. \"We spent $40,000 on the study, so we must go on.\" That $40,000 is gone whatever you decide." },
      { say: "Opportunity cost is the one people miss. If the line uses a warehouse you could rent out for $30,000 a year, that rent is a cost of the line." },
      {
        check: {
          ask: "A $40,000 market study is already paid for. The product would use an empty warehouse that could rent for $30,000 a year. What goes in?",
          replies: ["Both", "The $30,000 rent, not the $40,000 study", "The $40,000 study, not the rent", "Neither"],
          right: 1,
          why: "The study is sunk: it is spent either way. The lost rent is an opportunity cost that exists only if you take the project.",
        },
      },
      { say: "Check your own work. Does year 0 hold every outlay? Does the last year return the working capital? Is anything counted twice?" },
      { pause: "Any questions? Then build the operating cash flow yourself, and then the salvage." },
      {
        solve: {
          title: 'Operating cash flow',
          prompt: "A project brings sales of $800,000 a year with cash costs of $500,000. Depreciation is $120,000 a year. The tax rate is 21%. What is the yearly operating cash flow, EBIT × (1 − T) + depreciation, in dollars?",
          answer: 262200,
          tolerance: 1,
          unit: 'dollars',
          accept: ['262,200'],
          hints: [
            "EBIT = 800,000 − 500,000 − 120,000 = 180,000.",
            "180,000 × 0.79 = 142,200. Then add back the depreciation.",
          ],
          solution: "EBIT = 800,000 − 500,000 − 120,000 = $180,000. After tax: 180,000 × 0.79 = $142,200. Add depreciation: 142,200 + 120,000 = $262,200.",
          after: "$262,200 a year. Depreciation saved 21% of $120,000 in tax, which is why it shows up here.",
        },
      },
      {
        solve: {
          title: 'After-tax salvage',
          prompt: "At the end of a project the machine sells for $80,000. Its book value is $30,000. The tax rate is 25%. How much cash does the sale bring in after tax, in dollars?",
          answer: 67500,
          tolerance: 1,
          unit: 'dollars',
          accept: ['67,500'],
          hints: [
            "The gain over book value is 80,000 − 30,000 = 50,000.",
            "Tax on the gain is 25% of 50,000 = 12,500. Subtract it from the price.",
          ],
          solution: "Gain = 80,000 − 30,000 = $50,000. Tax = 0.25 × 50,000 = $12,500. After-tax cash = 80,000 − 12,500 = $67,500.",
          after: "$67,500. Only the gain is taxed, not the whole price.",
        },
      },
      {
        explain: {
          ask: "In your own words: why are interest payments and sunk costs both left out of a project's cash flows?",
          look: ['discount rate', 'twice', 'sunk', 'either way', 'decision'],
          model: "Interest is the cost of the money, and that cost is already in the discount rate, so subtracting it would count it twice. A sunk cost has been spent whatever we decide, so it cannot change the decision.",
        },
      },
      { say: "Next time: where a project's beta comes from when the project is nothing like the rest of the company." },
    ],
    recap: [
      "FCF = EBIT × (1 − T) + depreciation − capex − change in working capital.",
      "Working capital goes out at the start and comes back at the end. Only the gain on a sale above book value is taxed.",
      "Include cannibalization and opportunity costs. Leave out sunk costs, interest and overhead that does not change.",
    ],
    words: [
      { term: 'free cash flow', means: 'Cash a project or firm produces after taxes and investment' },
      { term: 'net working capital', means: 'Current assets such as inventory, less current liabilities such as payables' },
      { term: 'sunk cost', means: 'Money already spent that no decision can recover' },
      { term: 'opportunity cost', means: 'The value of the best thing given up to take a choice' },
      { term: 'cannibalization', means: 'Sales a new product takes from the firm\'s own products' },
      { term: 'salvage value', means: 'What an asset sells for at the end of a project' },
    ],
    homework: {
      deed: 'Lay out the cash flows of a small project you could really do',
      how: "1. Pick a small project you could really run, such as a summer of lawn care or a resale table. 2. In a spreadsheet, put year or month 0 to the end across the top. 3. Enter the upfront costs, the cash in, the cash costs and any money tied up in stock. 4. List anything already spent as a sunk cost and leave it out. 5. Add a row for the free cash flow and note one opportunity cost.",
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'fin302-7',
    title: 'Practice: beta, leverage and credit',
    minutes: 13,
    goals: [
      'Find a project\'s beta from comparable firms by unlevering and relevering',
      'Read interest coverage and debt-to-EBITDA as a lender does',
      'Explain the pecking order of funding',
    ],
    steps: [
      {
        say: "When a project is unlike the rest of the company, its WACC is the wrong rate. You need the beta of the new business, not your own.",
        board: {
          title: 'Practice: Beta, Leverage and Credit',
          lines: [
            'A project\'s risk, not the firm\'s, sets its rate',
            'Borrow a beta from firms in that business',
            'Strip out their debt, put in yours',
            'Then check that the debt is affordable',
          ],
        },
      },
      { say: "This is the pure-play method. Find public firms that do only the new thing. Their betas say what the market thinks that risk is." },
      { say: "But their betas include their own debt. A firm with heavy debt has a jumpier stock. So first remove their debt: unlever." },
      {
        say: "Unit one gave you the relevering formula. Unlevering runs it backward.",
        board: {
          title: 'Unlever, then relever',
          lines: [
            'βU = βL ÷ [1 + (1 − T) × D/E]',
            'βL = βU × [1 + (1 − T) × D/E]',
            'Unlever with each peer\'s own D/E',
            'Relever with your own D/E',
          ],
        },
      },
      {
        say: "A worked example. A packaged-food maker wants to open a chain of cafés. Its peer is a café chain.",
        board: {
          title: 'Worked example',
          lines: [
            'Peer: βL 1.4, D/E 0.6, T 25%',
            'βU = 1.4 ÷ (1 + 0.75 × 0.6) = 1.4 ÷ 1.45 = 0.966',
            'You: D/E 0.3.  βL = 0.966 × (1 + 0.75 × 0.3) = 1.18',
            're = 4% + 1.18 × 5% = 9.9%',
          ],
        },
      },
      { say: "With several peers, unlever each one and take the average or the median. One peer's beta is noisy. Five tell you far more." },
      {
        check: {
          ask: "Why do we unlever a peer's beta before using it?",
          replies: ["To remove the peer's own debt, which made its stock riskier", "To make the beta larger", "Because betas are always wrong", "To remove taxes"],
          right: 0,
          why: "A peer's stock beta mixes business risk with the risk its debt adds. Unlevering leaves the business risk, which we then relever at our own debt.",
        },
      },
      {
        solve: {
          title: 'Unlever a beta',
          prompt: "A peer's stock has a beta of 1.5. Its debt-to-equity ratio is 0.8 and its tax rate is 21%. What is its unlevered beta? Round to two decimals.",
          answer: 0.92,
          tolerance: 0.005,
          hints: [
            "βU = βL ÷ [1 + (1 − T) × D/E].",
            "1 + 0.79 × 0.8 = 1.632. Then 1.5 ÷ 1.632.",
          ],
          solution: "βU = 1.5 ÷ (1 + 0.79 × 0.8) = 1.5 ÷ 1.632 = 0.919, about 0.92.",
          after: "0.92. Its business is a little less risky than the market; its debt made the stock look riskier.",
        },
      },
      {
        say: "Next, credit. Lenders and rating agencies ask one question: can the company pay? Two ratios answer it quickly.",
        board: {
          title: 'Two credit ratios',
          lines: [
            'Interest coverage = EBIT ÷ interest expense',
            'Leverage = debt ÷ EBITDA',
            'Higher coverage is safer; lower leverage is safer',
            'BBB− (S&P) or Baa3 (Moody\'s) and up: investment grade',
          ],
        },
      },
      { say: "There is no single safe line. It depends on the industry. A water utility with steady bills can carry far more debt than a fashion brand." },
      { say: "Loans often carry covenants: promises such as keeping debt under a set multiple of EBITDA. Break one and the lender gains rights over you." },
      {
        check: {
          ask: "Company A has interest coverage of 12 times. Company B has 2 times. Everything else is alike. Which would a lender see as safer?",
          replies: ["A: its profit covers its interest many times over", "B: it already borrows less", "They are the same", "Coverage says nothing about risk"],
          right: 0,
          why: "Coverage of 12 means EBIT could fall by over 90% and still pay the interest. At 2, a bad year could mean a missed payment.",
        },
      },
      {
        solve: {
          title: 'Interest coverage',
          prompt: "A company has EBIT of $90 million and interest expense of $15 million. What is its interest coverage, in times?",
          answer: 6,
          unit: 'times',
          accept: ['6x', '6.0'],
          hints: [
            "Coverage = EBIT ÷ interest.",
            "90 ÷ 15.",
          ],
          solution: "Interest coverage = 90 ÷ 15 = 6 times.",
          after: "Six times. Comfortable for most businesses, though a lender will also look at how steady that EBIT is.",
        },
      },
      { say: "Last, the pecking order. Firms tend to use their own cash first, then debt, and new stock last." },
      { say: "Why last? Insiders know more than outsiders. Selling new shares can signal that insiders think they are overpriced, so the price often dips." },
      { pause: "Any questions? Then put the pure-play method in your own words." },
      {
        note: {
          prompt: "Write the steps of the pure-play method in your own words, from choosing peers to a cost of equity.",
          example: "Find firms in the new business. Unlever each beta with its own D/E. Average them. Relever at our D/E. Put that beta in the CAPM.",
        },
      },
      { say: "Next, the last practice lesson: valuing a whole company, the way analysts and buyers do." },
    ],
    recap: [
      "A project's rate comes from its own risk: borrow betas from pure-play peers.",
      "Unlever each peer with its own D/E, average, then relever at your own D/E.",
      "Lenders read coverage (EBIT ÷ interest) and leverage (debt ÷ EBITDA); covenants hold firms to limits.",
      "The pecking order: own cash first, then debt, then new stock, which can signal overpricing.",
    ],
    words: [
      { term: 'pure-play', means: 'A public firm in only one line of business, used as a comparable' },
      { term: 'unlevered beta', means: 'The beta of a business with its debt taken out' },
      { term: 'interest coverage', means: 'EBIT divided by interest expense' },
      { term: 'EBITDA', means: 'Earnings before interest, taxes, depreciation and amortization' },
      { term: 'covenant', means: 'A promise in a loan the borrower must keep' },
      { term: 'investment grade', means: 'A credit rating of BBB− or Baa3 and above' },
      { term: 'pecking order', means: 'The habit of funding with own cash, then debt, then new stock' },
    ],
    homework: {
      deed: 'Unlever three peer betas and find a business\'s beta',
      how: "1. Pick an industry, such as airlines or software. 2. On a free finance site, find three public firms in it and note each one's beta, total debt and market cap. 3. In a spreadsheet, compute each D/E and unlever each beta with a 21% tax rate. 4. Average the three unlevered betas. 5. Write one line on why they differ.",
      link: 'https://finance.yahoo.com',
    },
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'fin302-8',
    title: 'Practice: valuing a whole company',
    minutes: 14,
    goals: [
      'Value a company with a DCF: free cash flow, terminal value, enterprise value',
      'Walk from enterprise value to a value per share',
      'Test the answer with a range and a multiples cross-check',
    ],
    steps: [
      {
        say: "Today we put it all together. A company is worth the cash it will produce, discounted at what its money costs. That is a DCF.",
        board: {
          title: 'Practice: Valuing a Company (DCF)',
          lines: [
            'Forecast free cash flow for a few years',
            'Add a terminal value for all the years after',
            'Discount at WACC: that is enterprise value',
            'Less debt, plus cash: equity value',
            'Divide by shares: value per share',
          ],
        },
      },
      { say: "Enterprise value is the value of the whole business, owed to lenders and owners together. Owners get what is left after the debt." },
      { say: "Why free cash flow to the whole firm? Because WACC is the cost of the whole firm's money. Match the cash flow to the rate." },
      {
        say: "Nobody forecasts forever. After a few years we assume steady growth and use the growing perpetuity from Principles of Finance.",
        board: {
          title: 'Terminal value',
          lines: [
            'TV at year n = FCF(n + 1) ÷ (WACC − g)',
            'g = long-run growth, at or below the economy\'s',
            'g must be below WACC, or the formula breaks',
            'Discount TV back n years, like any cash flow',
          ],
        },
      },
      {
        say: "A worked example, in millions of dollars. Copy it down.",
        board: {
          title: 'Worked example ($m)',
          lines: [
            'FCF 100, 110, 120 in years 1–3, then +3% a year',
            'WACC 9%.  TV = 120 × 1.03 ÷ 0.06 = 2,060',
            'PV of FCF = 91.7 + 92.6 + 92.7 = 277.0',
            'PV of TV = 2,060 ÷ 1.09³ = 1,590.7.  EV = 1,867.7',
            'Equity = 1,867.7 − 400 debt + 100 cash = 1,567.7',
          ],
        },
      },
      { say: "With 50 million shares that is about $31.35 a share. Now see where the value sits: 85% of it is in the terminal value." },
      { say: "That is normal, and it is the danger. A small change in WACC or growth moves the terminal value a lot. So we test it." },
      {
        lab: {
          title: 'The model against the price board',
          at: 1,
          intro: "Come to the price board. The company we just valued trades at $34 a share. Let us see how far our answer moves.",
          steps: [
            { do: "Set WACC to 8%", see: "The terminal value grows and EV rises to $2,244.5 million. Value per share: $38.89." },
            { do: "Set WACC to 10%", see: "EV falls to $1,598.6 million. Value per share: $25.97." },
            {
              do: "Compare with the board",
              ask: "The stock trades at $34. What is the honest conclusion?",
              replies: ["The stock is surely cheap", "Values run from $26 to $39, so $34 sits inside the range", "The model is useless"],
              right: 1,
              why: "Two points of WACC move the value by about $13 a share. Report a range, and say which inputs matter most. Do not claim more precision than you have.",
            },
          ],
          record: "In your own words: why report a range instead of one number?",
          after: "Analysts who say \"$31.35, exactly\" are guessing with decimals. A range is the honest answer.",
        },
      },
      {
        check: {
          ask: "A colleague's DCF uses a terminal growth rate of 10% with a WACC of 9%. What is wrong?",
          replies: ["Nothing", "Growth must be below WACC; at 10% the formula gives a nonsense negative value", "The WACC is too high", "Terminal values are not needed"],
          right: 1,
          why: "WACC − g is negative, so the formula breaks. And no firm can grow faster than the whole economy forever.",
        },
      },
      {
        say: "These are the mistakes I see most, in class and at work.",
        board: {
          title: 'DCF mistakes to catch',
          lines: [
            'Terminal growth above the economy\'s long-run growth',
            'Forgetting to subtract debt or to add cash',
            'Discounting TV by n + 1 years instead of n',
            'Cash flows to owners discounted at WACC',
          ],
        },
      },
      { say: "Cross-check with a multiple. EV divided by EBITDA is common, because it ignores how the firm is financed." },
      { say: "To use it, take EV/EBITDA of similar firms and multiply by your firm's EBITDA. That gives a second, quick estimate of EV." },
      { say: "If your DCF says 15 times EBITDA and similar firms trade near 8 times, find out why before you trust either number." },
      {
        check: {
          ask: "Enterprise value is $1,000 million. Debt is $300 million and cash is $50 million. What is the equity worth?",
          replies: ["$1,300 million", "$750 million", "$650 million", "$1,050 million"],
          right: 1,
          why: "Equity = EV − debt + cash = 1,000 − 300 + 50 = $750 million. Lenders are paid first; spare cash belongs to owners.",
        },
      },
      { pause: "Any questions? Then one terminal value and one walk from EV to a share price." },
      {
        solve: {
          title: 'A terminal value',
          prompt: "Free cash flow in year 6 will be $50 million. WACC is 10% and long-run growth is 2%. What is the terminal value at the end of year 5, in millions?",
          answer: 625,
          unit: 'million dollars',
          hints: [
            "TV = FCF(6) ÷ (WACC − g).",
            "50 ÷ 0.08.",
          ],
          solution: "TV at year 5 = 50 ÷ (0.10 − 0.02) = 50 ÷ 0.08 = $625 million. To use it, discount it back five years.",
          after: "$625 million, as of year 5. Remember to discount it five years, not six.",
        },
      },
      {
        solve: {
          title: 'From EV to a share price',
          prompt: "A DCF gives an enterprise value of $2,000 million. The company has $500 million of debt, $150 million of cash and 50 million shares. What is the value per share, in dollars?",
          answer: 33,
          unit: 'dollars',
          accept: ['33.00'],
          hints: [
            "Equity = EV − debt + cash.",
            "2,000 − 500 + 150 = 1,650. Then divide by 50.",
          ],
          solution: "Equity = 2,000 − 500 + 150 = $1,650 million. Per share = 1,650 ÷ 50 = $33.00.",
          after: "$33 a share. Now you can value a company from end to end.",
        },
      },
      {
        note: {
          prompt: "Write the DCF in five steps in your own words, and one test you would run on the answer.",
          example: "Forecast FCF. Add a terminal value. Discount at WACC to get EV. Subtract debt, add cash. Divide by shares. Test: change WACC by a point and see the range.",
        },
      },
      { say: "That ends practice. Next unit is the job itself: the requests, sheets and memos you would handle at a real company." },
    ],
    recap: [
      "EV = PV of forecast FCF + PV of terminal value, all at WACC. TV = FCF(n + 1) ÷ (WACC − g).",
      "Equity = EV − debt + cash; divide by shares for a value per share.",
      "Most of the value is usually in the terminal value, so test WACC and g and report a range.",
      "Cross-check with EV/EBITDA against similar firms.",
    ],
    words: [
      { term: 'DCF', means: 'Discounted cash flow: valuing an asset by the present value of its cash' },
      { term: 'enterprise value', means: 'The value of the whole business, to lenders and owners together' },
      { term: 'terminal value', means: 'The value of all cash flows after the forecast years' },
      { term: 'EV/EBITDA', means: 'A multiple comparing enterprise value to operating profit before depreciation' },
      { term: 'sensitivity range', means: 'The values a model gives as its key inputs change' },
    ],
    homework: {
      deed: 'Build a three-year DCF in a spreadsheet and test two WACCs',
      how: "1. In a spreadsheet, type the worked example from class: FCF 100, 110, 120, growth 3%, WACC 9%, debt 400, cash 100, 50 million shares. 2. Build the formulas so you get $31.35 a share. 3. Change WACC to 8% and 10% and record each value. 4. Change growth to 2% and 4% at 9%. 5. Write one sentence on which input moved the value most.",
    },
  },
  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'fin302-9',
    title: 'On the job: the capital request',
    minutes: 14,
    goals: [
      'Turn a manager\'s capital request into an NPV and IRR model',
      'Avoid the spreadsheet NPV trap and test the key assumption',
      'Write a recommendation a CFO can read in a minute',
    ],
    steps: [
      {
        say: "Unit three is the job. Today you are the financial analyst at a packaging company. A plant manager wants a $2.4 million machine.",
        board: {
          title: 'On the Job: The Capital Request',
          lines: [
            'A request arrives on the company\'s form',
            'You build the model in a spreadsheet',
            'You test it, then write a memo to the CFO',
            'The committee decides; you are its eyes',
          ],
        },
      },
      { say: "Most firms have a form for this, often called a capital appropriation request, or an AFE: an authorization for expenditure." },
      {
        say: "Here is the request as it reached your desk.",
        board: {
          title: 'The request',
          lines: [
            'Automated line: $2,400,000 installed',
            'Saves labor and scrap: $650,000 a year after tax',
            'Life 5 years, no salvage; hurdle rate 9%',
            'Plant manager: "It pays back in under four years"',
          ],
        },
      },
      { say: "Payback is what plant managers like: 2.4 million over 650,000 is 3.7 years. Easy to grasp, but it ignores time value and later years." },
      { say: "So you build the NPV. In Excel or Google Sheets, put year 0 to year 5 across one row and the cash flows under them." },
      {
        say: "Here is the spreadsheet trap that catches new analysts every year.",
        board: {
          title: 'The NPV function trap',
          lines: [
            '=NPV(rate, values) treats the FIRST value as year 1',
            'Right: =NPV(9%, C2:G2) + B2, with B2 as year 0',
            'Wrong: =NPV(9%, B2:G2), one year too much discounting',
            '=IRR(B2:G2) does take year 0 in its range',
            'Flows on real dates: =XNPV and =XIRR',
          ],
        },
      },
      {
        lab: {
          title: 'Building the model',
          at: 0,
          intro: "Come to the demonstration table. The request is on a slate with a blank sheet beside it. Build it as you would at the office.",
          steps: [
            { do: "Enter the cash flows", see: "Row 2: −2,400,000 in year 0, then 650,000 five times. At 9% the five-year annuity factor is 3.8897." },
            { do: "Compute NPV the right way", see: "=NPV(9%, C2:G2) + B2 returns +$128,273. The line earns more than its money costs." },
            { do: "Compute the IRR", see: "=IRR(B2:G2) returns about 11.0%, two points above the 9% hurdle." },
            {
              do: "Cut the savings by 10%",
              ask: "At $585,000 a year the NPV falls to about −$124,600. What do you tell the committee?",
              replies: ["Approve: the base case is positive", "The answer rests on the savings estimate; verify it before approving", "Reject: any risk is too much"],
              right: 1,
              why: "A 10% miss on savings flips the decision. That makes the savings estimate the thing to check, so say so plainly.",
            },
          ],
          record: "In your own words: what single number decides this request, and how would you check it?",
          after: "That is the analyst's real job: not the formula, but finding the number the decision hangs on.",
        },
      },
      {
        check: {
          ask: "The plant manager says the machine pays back in 3.7 years, so it must be good. What is the best reply?",
          replies: ["Agreed: under four years is good", "Payback ignores time value and later cash; NPV at the hurdle rate decides", "Payback is always wrong", "Only IRR matters"],
          right: 1,
          why: "Payback is a quick sense of risk, not a value test. NPV discounts every year at the cost of capital, so it answers whether the line adds value.",
        },
      },
      {
        say: "Now the part no formula covers. Whoever asks for money wants a yes, and forecasts tend to drift upward.",
        board: {
          title: 'Honest numbers',
          lines: [
            'Ask where each estimate came from',
            'Test the input that moves NPV most',
            'Never tune inputs to reach a target answer',
            'Post-audit: compare the actuals a year later',
          ],
        },
      },
      { say: "A post-audit compares what the machine really saved with what the request promised. Firms that run them get more honest requests." },
      { say: "If someone asks you to nudge the savings until NPV turns positive, decline, and write the assumptions as they are. Your name is on the model." },
      { say: "Then you tell someone. The CFO reads dozens of these. Put the answer first, then the numbers, then the risk." },
      { say: "A good memo fits on one screen: the recommendation, NPV and IRR, the key assumption, the sensitivity, and what to check next." },
      {
        check: {
          ask: "What should the first sentence of your memo to the CFO be?",
          replies: ["The history of the plant", "Your recommendation, with its one condition", "A table of all six cash flows", "How hard the model was to build"],
          right: 1,
          why: "Busy readers decide from the first line. Lead with the answer; the numbers and the risk follow to support it.",
        },
      },
      {
        note: {
          prompt: "Write three questions you would ask the plant manager about the $650,000 of yearly savings.",
          example: "How was the labor saving measured? What scrap rate did you assume, and from which months? What happens to savings if volume drops?",
        },
      },
      { pause: "Any questions? Then fix a colleague's sheet, and write your memo's opening." },
      {
        solve: {
          title: 'Fix the NPV trap',
          prompt: "A colleague's sheet shows `=NPV(9%, B2:G2)` = $117,682 for this machine, with B2 holding year 0. The function discounted every flow one year too many. What is the correct NPV, in dollars?",
          answer: 128273,
          tolerance: 2,
          unit: 'dollars',
          accept: ['128,273'],
          hints: [
            "Every flow was divided by one extra 1.09.",
            "Multiply the wrong answer by 1.09.",
          ],
          solution: "The function treated year 0 as year 1, so every flow carries one extra factor of 1.09. Correct NPV = 117,682 × 1.09 = $128,273, the same as =NPV(9%, C2:G2) + B2.",
          after: "$128,273. A small error here, but on a large project it can flip a decision.",
        },
      },
      {
        code: {
          title: 'The memo\'s opening',
          kind: 'write',
          prompt: "Write the opening of your memo to the CFO on the $2.4 million line: your recommendation first, then the NPV and IRR, then the one risk to check.",
          starter: "I have looked at the request and there are a lot of numbers.",
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives a recommendation', uses: 'recommend|approve|reject', flags: 'i' },
            { name: 'Names the NPV', uses: 'NPV' },
            { name: 'Names the IRR', uses: 'IRR' },
            { name: 'Names a risk', uses: 'risk|depends|sensitiv', flags: 'i' },
          ],
          hints: [
            "Start with \"I recommend we approve…\" and the condition.",
            "Then: NPV about $128,000 at 9%, IRR about 11%, and the risk that a 10% miss on savings turns NPV negative.",
          ],
          solution: "I recommend we approve the $2.4 million automated line, subject to one check. At our 9% hurdle rate its NPV is about $128,000 and its IRR is about 11%. It pays back in 3.7 years. The main risk is the savings estimate: if savings come in 10% lower, the NPV turns negative. Before signing, operations should confirm the labor and scrap savings from last year's records.",
          review: "Look for the recommendation in the first sentence, the NPV and IRR stated correctly, and a specific, honest risk with a way to check it.",
          after: "Answer, numbers, risk, next step. That is a memo a CFO will thank you for.",
        },
      },
      { say: "Next: the treasurer's desk, where the job is making sure the cash never runs out." },
    ],
    recap: [
      "A capital request becomes a model: cash flows, NPV at the hurdle rate, IRR, payback, and a sensitivity.",
      "Spreadsheet NPV treats its first value as year 1: add year 0 outside it.",
      "Find the input the decision hangs on and verify it. Never tune inputs toward an answer; post-audits keep requests honest.",
      "The memo leads with the recommendation, then the numbers, the key risk and the next check.",
    ],
    words: [
      { term: 'capital appropriation request', means: 'A company\'s form asking to spend money on a long-lived asset' },
      { term: 'hurdle rate', means: 'The minimum return a project must earn to be approved' },
      { term: 'payback period', means: 'How long until a project\'s cash returns its cost, ignoring time value' },
      { term: 'post-audit', means: 'A review comparing a project\'s actual results with its forecast' },
      { term: 'XNPV', means: 'A spreadsheet NPV function for cash flows on specific dates' },
    ],
    homework: {
      deed: 'Model a real purchase decision in a spreadsheet and write a 5-line memo',
      how: "1. Pick a real purchase that saves money over time, such as an efficient appliance or a bus pass against driving. 2. Find its real price and estimate the yearly saving from your own bills. 3. In a spreadsheet, lay out year 0 to its life and compute NPV at 5% (=NPV plus year 0), IRR and payback. 4. Change the saving by 20% and record the new NPV. 5. Write a five-line memo: answer first, then numbers, risk and what to check.",
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'fin302-10',
    title: 'On the job: the treasurer\'s desk',
    minutes: 14,
    goals: [
      'Measure working capital with DSO, DIO, DPO and the cash conversion cycle',
      'Read a 13-week cash flow forecast and act on a shortfall early',
      'Name the controls that keep a company\'s cash safe',
    ],
    steps: [
      {
        say: "Today you sit at the treasurer's desk. Profit is an opinion; cash is a fact. A profitable firm can still run out of cash.",
        board: {
          title: 'On the Job: The Treasurer\'s Desk',
          lines: [
            'Make sure the cash never runs out',
            'Working capital: the cash conversion cycle',
            'The 13-week cash flow forecast',
            'The revolver and its covenants',
          ],
        },
      },
      { say: "The case: a building-supplies distributor. Sales are $73 million a year and growing fast. The CEO asks why the bank balance keeps falling." },
      {
        say: "First, measure how long cash is tied up. Three numbers, each in days.",
        board: {
          title: 'Cash conversion cycle',
          lines: [
            'DSO = receivables ÷ sales × 365',
            'DIO = inventory ÷ cost of goods sold × 365',
            'DPO = payables ÷ cost of goods sold × 365',
            'CCC = DSO + DIO − DPO',
          ],
        },
      },
      {
        say: "Here are the distributor's numbers from its balance sheet. Copy them down.",
        board: {
          title: 'The distributor',
          lines: [
            'Receivables $10m on sales $73m: DSO = 50 days',
            'Inventory $8m on COGS $58.4m: DIO = 50 days',
            'Payables $4.8m on COGS $58.4m: DPO = 30 days',
            'CCC = 50 + 50 − 30 = 70 days',
          ],
        },
      },
      { say: "Seventy days: from paying suppliers to collecting from customers, its cash is gone for ten weeks. Faster growth digs that hole deeper." },
      { say: "Each day of DSO is a day of sales: $73 million over 365 is $200,000. Collect ten days sooner and $2 million comes home." },
      {
        check: {
          ask: "Which change shortens the cash conversion cycle?",
          replies: ["Customers pay later", "Inventory sits longer on the shelves", "Collecting from customers sooner", "Paying suppliers sooner"],
          right: 2,
          why: "Collecting sooner cuts DSO. Slower customers and slower-moving stock lengthen the cycle, and paying suppliers sooner cuts DPO, which lengthens it too.",
        },
      },
      {
        say: "Treasurers plan cash week by week in a 13-week cash flow forecast. Every lender to a firm in trouble asks for one.",
        board: {
          title: 'The 13-week forecast',
          lines: [
            'Opening cash',
            '+ receipts: customers, other',
            '− payments: payroll, suppliers, rent, tax, interest',
            '= closing cash, compared with the minimum',
            'Short? Draw on the revolver, or act early',
          ],
        },
      },
      {
        lab: {
          title: 'The weekly forecast',
          at: 2,
          intro: "Come to the order desk. Winston keeps the distributor's 13-week forecast on his slate. The company holds at least $0.5 million.",
          steps: [
            { do: "Read weeks 1 to 3", see: "Cash opens at $1.2 million and drifts to $1.1 million by the end of week 3. Receipts and payments roughly match." },
            { do: "Read week 4", see: "Payroll and the quarterly tax fall together: payments $2.3 million against receipts $1.4 million. Cash closes at $0.2 million." },
            {
              do: "Decide",
              ask: "Week 4 closes $0.3 million under the minimum. What should the treasurer do?",
              replies: ["Nothing; cash stays positive", "Plan a $0.3 million revolver draw for week 4 now, or move a payment", "Stop paying suppliers that week"],
              right: 1,
              why: "Seen four weeks out, it is a routine draw or a rescheduled payment. Left until week 4, it is a scramble. Stopping supplier payments damages trust and may breach terms.",
            },
            { do: "Write it up", see: "Winston: \"Week 4 dips $300,000 below our minimum. I suggest a revolver draw on Monday of week 4, repaid in week 6.\" Two sentences, done." },
          ],
          record: "In your own words: why does a treasurer forecast by the week rather than the year?",
          after: "That is most of a treasurer's week: spot the gap early, and fix it quietly.",
        },
      },
      { say: "A revolver is a revolving credit line: borrow, repay and borrow again up to a limit. It carries covenants, such as a maximum debt to EBITDA." },
      { say: "Watch the covenants in your forecast. A breach found in week 9 is a crisis. Found today, it is a conversation with the bank." },
      {
        check: {
          ask: "Your forecast shows the debt-to-EBITDA covenant will likely be broken in about nine weeks. When should the bank hear about it?",
          replies: ["Only if it actually happens", "Now, with a plan, through the treasurer", "At the year-end audit", "Never: it might not happen"],
          right: 1,
          why: "Lenders deal far better with early warning and a plan. Hiding a likely breach destroys trust and can make the breach itself worse.",
        },
      },
      {
        say: "Good treasury has rules, and they protect you as well as the firm.",
        board: {
          title: 'Do it right',
          lines: [
            'Pay suppliers on the agreed terms',
            'Never move cash at quarter end to dress up the books',
            'Report a likely covenant breach early and plainly',
            'Separate duties: one person pays, another approves',
          ],
        },
      },
      { say: "Fake supplier emails asking to change bank details are a common fraud. Always confirm a new account by calling a number you already have." },
      { pause: "Any questions? Then two problems a treasury analyst does every month." },
      {
        solve: {
          title: 'A cash conversion cycle',
          prompt: "Sales are $36.5 million and cost of goods sold is $29.2 million. Receivables are $4 million, inventory $4 million and payables $2.4 million. What is the cash conversion cycle, in days?",
          answer: 60,
          unit: 'days',
          hints: [
            "DSO = 4 ÷ 36.5 × 365 = 40. DIO = 4 ÷ 29.2 × 365 = 50.",
            "DPO = 2.4 ÷ 29.2 × 365 = 30. CCC = 40 + 50 − 30.",
          ],
          solution: "DSO = 4 ÷ 36.5 × 365 = 40 days. DIO = 4 ÷ 29.2 × 365 = 50 days. DPO = 2.4 ÷ 29.2 × 365 = 30 days. CCC = 40 + 50 − 30 = 60 days.",
          after: "Sixty days. Now you know which of the three to work on.",
        },
      },
      {
        solve: {
          title: 'Cash freed by collecting sooner',
          prompt: "A company's sales are $54.75 million a year. It cuts DSO from 45 days to 35 days. How much cash does that free, in dollars?",
          answer: 1500000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['1,500,000', '1.5 million'],
          hints: [
            "One day of sales is 54.75 million ÷ 365.",
            "That is $150,000 a day, for 10 days.",
          ],
          solution: "One day of sales = 54,750,000 ÷ 365 = $150,000. Ten fewer days = 10 × 150,000 = $1,500,000 freed.",
          after: "$1.5 million, without borrowing a cent. That is why treasurers chase receivables.",
        },
      },
      {
        explain: {
          ask: "In your own words: how can a profitable company that is growing fast run short of cash?",
          look: ['receivables', 'inventory', 'working capital', 'before', 'growth'],
          model: "Growth means buying more inventory and waiting longer for more customers to pay, before any of that profit arrives as cash. The money tied up in working capital grows with sales, so cash can fall even while profits rise.",
        },
      },
      { say: "Next: when the firm needs real money, not a few weeks' cover. Raising debt or equity." },
    ],
    recap: [
      "CCC = DSO + DIO − DPO: the days cash is tied up. Each day of DSO is a day of sales.",
      "A 13-week forecast shows shortfalls early, while a revolver draw or a moved payment can fix them quietly.",
      "Tell lenders of a likely covenant breach early, with a plan.",
      "Controls: separate paying from approving, confirm new bank details by phone, never dress up quarter-end cash.",
    ],
    words: [
      { term: 'cash conversion cycle', means: 'Days from paying for stock to collecting from customers' },
      { term: 'DSO', means: 'Days sales outstanding: how long customers take to pay' },
      { term: 'DIO', means: 'Days inventory outstanding: how long stock sits before it sells' },
      { term: 'DPO', means: 'Days payables outstanding: how long the firm takes to pay suppliers' },
      { term: '13-week cash flow forecast', means: 'A week-by-week plan of cash in and out for a quarter' },
      { term: 'revolver', means: 'A revolving credit line a firm can draw, repay and draw again' },
      { term: 'separation of duties', means: 'A control in which no one person both approves and makes a payment' },
    ],
    homework: {
      deed: 'Build a 13-week cash forecast of your own money',
      how: "1. In a spreadsheet, put the next 13 weeks across the top. 2. Enter your opening cash. 3. Add rows for each money in (pay, allowance) and each money out (rent, phone, food, transport) in the week it falls. 4. Compute closing cash each week. 5. Set a minimum you want to keep and mark any week that falls below it, with one thing you would do now to fix it.",
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'fin302-11',
    title: 'On the job: raising debt or equity',
    minutes: 14,
    goals: [
      'Compare a debt plan and an equity plan by EPS, coverage and control',
      'Find the EBIT at which the two plans tie',
      'Follow the rules on inside information while a deal is planned',
    ],
    steps: [
      {
        say: "Today a mid-size manufacturer needs $50 million for a new plant. The CFO asks you: should we borrow it, or sell new shares?",
        board: {
          title: 'On the Job: Raising the Money',
          lines: [
            'Need: $50 million',
            'Debt: a bank term loan or a bond',
            'Equity: new shares sold to investors',
            'Compare EPS, risk and control',
          ],
        },
      },
      { say: "The firm has no debt today, 10 million shares at $50, and expects EBIT of $50 million next year. Its tax rate is 25%." },
      {
        say: "Plan A sells 1 million new shares at $50. Plan B borrows $50 million at 7%, which is $3.5 million of interest a year.",
        board: {
          title: 'EPS under each plan (EBIT $50m)',
          lines: [
            'A: 50 × 0.75 ÷ 11m shares = $3.41',
            'B: (50 − 3.5) × 0.75 ÷ 10m shares = $3.49',
            'Debt wins here, but the gap is small',
            'At low EBIT, equity wins',
          ],
        },
      },
      { say: "Where do the plans tie? Set their EPS equal and solve for EBIT. That is the EBIT-EPS indifference point." },
      {
        say: "Here it is worked out. Copy it.",
        board: {
          title: 'The indifference point',
          lines: [
            'EBIT × 0.75 ÷ 11 = (EBIT − 3.5) × 0.75 ÷ 10',
            '10 × EBIT = 11 × EBIT − 38.5',
            'EBIT = $38.5 million',
            'Above it, debt gives more EPS; below it, equity',
          ],
        },
      },
      { say: "Expected EBIT is $50 million, above $38.5 million. But how often might it fall below? That is a question of risk, not arithmetic." },
      {
        check: {
          ask: "Using these two plans, a recession cuts EBIT to $30 million. Which plan gives the higher EPS?",
          replies: ["Plan B, the debt", "Plan A, the new shares", "They tie", "Neither has any EPS"],
          right: 1,
          why: "$30 million is below the $38.5 million tie point, so equity gives more EPS. Debt magnifies EPS both up and down.",
        },
      },
      { say: "Coverage under the debt plan: 50 over 3.5 is about 14 times. Comfortable. With no debt today, this firm has room to borrow." },
      { say: "Control matters too. New shares dilute the owners' votes. A family firm may borrow to keep control, even when equity looks cheaper." },
      {
        say: "How it is done. A loan comes from a bank with a term sheet. A bond is sold to investors by investment banks and carries a credit rating.",
        board: {
          title: 'The documents',
          lines: [
            'Term sheet: rate, term, fees, covenants',
            'Credit rating: S&P, Moody\'s or Fitch',
            'A public sale of stock or bonds: SEC registration',
            'Underwriters: banks that sell the issue for a fee',
            'Fees: under 1% on investment-grade bonds; more on stock',
          ],
        },
      },
      {
        say: "While you work on it, you know something the market does not. That brings rules with it.",
        board: {
          title: 'The rules while you work on it',
          lines: [
            'A planned issue is material nonpublic information',
            'Trading on it, or tipping anyone, is insider trading',
            'Reg FD: news goes to all investors at once',
            'Ask legal before you say anything outside',
          ],
        },
      },
      { say: "Insider trading is a crime in the U.S. and most countries. Keep deal names out of chats, and never trade the stock in a blackout period." },
      {
        check: {
          ask: "Your friend asks if your company is about to sell new shares, since he holds its stock. What do you say?",
          replies: ["Tell him, since he is a friend", "Hint at it without saying it", "Say you cannot discuss company plans, and say nothing more", "Tell him to sell, but not why"],
          right: 2,
          why: "Tipping, even by a hint, is illegal. A plain refusal protects both of you. Public news reaches all investors at once under Reg FD.",
        },
      },
      { say: "Then the recommendation. Lead with your answer, show both plans' EPS and coverage, and name the EBIT at which the answer flips." },
      { pause: "Any questions? Then find a tie point and an EPS yourself." },
      {
        solve: {
          title: 'Find the tie point',
          prompt: "A firm has 20 million shares and no debt. It needs $100 million. Plan A issues 4 million shares. Plan B borrows at 6%, $6 million a year in interest. The tax rate is 21%. At what EBIT, in millions, do the two plans give the same EPS?",
          answer: 36,
          unit: 'million dollars',
          hints: [
            "EBIT × 0.79 ÷ 24 = (EBIT − 6) × 0.79 ÷ 20. The 0.79 cancels.",
            "20 × EBIT = 24 × EBIT − 144.",
          ],
          solution: "EBIT ÷ 24 = (EBIT − 6) ÷ 20, so 20 × EBIT = 24 × EBIT − 144, and 4 × EBIT = 144. EBIT = $36 million.",
          after: "$36 million. Above it, the debt plan gives more EPS.",
        },
      },
      {
        solve: {
          title: 'EPS under the debt plan',
          prompt: "Same firm, Plan B: 20 million shares, $6 million of interest, tax 21%. Expected EBIT is $50 million. What is EPS, in dollars? Round to the cent.",
          answer: 1.74,
          tolerance: 0.005,
          unit: 'dollars',
          hints: [
            "Net income = (EBIT − interest) × (1 − T).",
            "(50 − 6) × 0.79 = 34.76. Divide by 20 million shares.",
          ],
          solution: "Net income = (50 − 6) × 0.79 = $34.76 million. EPS = 34.76 ÷ 20 = $1.74. Plan A would give 50 × 0.79 ÷ 24 = $1.65.",
          after: "$1.74 against $1.65 for the shares. Now weigh it against the risk.",
        },
      },
      {
        note: {
          prompt: "List three things besides EPS that you would put in front of the CFO before choosing debt or equity.",
          example: "How steady EBIT is and how far it could fall. Coverage and the credit rating after borrowing. Whether the owners want to keep control.",
        },
      },
      { say: "Next: the board's question about money left over. Dividends, buybacks, or keep it?" },
    ],
    recap: [
      "Compare funding plans on EPS, coverage and risk, and on who keeps control.",
      "The EBIT-EPS tie point shows where debt starts to pay: above it debt lifts EPS, below it equity does.",
      "Loans come with term sheets and covenants; public issues need SEC registration, underwriters and often a rating.",
      "A planned deal is inside information: never trade on it or hint at it.",
    ],
    words: [
      { term: 'term sheet', means: 'A summary of a loan\'s or deal\'s main terms' },
      { term: 'underwriter', means: 'An investment bank that sells a new issue of stock or bonds' },
      { term: 'EBIT-EPS indifference point', means: 'The EBIT at which two financing plans give the same EPS' },
      { term: 'dilution', means: 'A fall in each owner\'s share of profit or votes when new shares are issued' },
      { term: 'material nonpublic information', means: 'Inside news that could move a stock price if known' },
      { term: 'Regulation FD', means: 'The SEC rule that a company share important news with all investors at once' },
    ],
    homework: {
      deed: 'Read a real company\'s debt note and summarize its borrowing',
      how: "1. On SEC EDGAR, open a public company's latest 10-K. 2. Find the note on debt (search \"long-term debt\"). 3. List each kind of borrowing, its rate and when it is due. 4. Search for \"covenant\" and write down one covenant and whether the company says it complies. 5. Compute its interest coverage from the income statement.",
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'fin302-12',
    title: 'On the job: advising the board on payout',
    minutes: 14,
    goals: [
      'Weigh a dividend, a buyback and keeping cash for a real surplus',
      'Know the U.S. rules and costs that come with each choice',
      'Write a balanced recommendation that names its conflicts',
    ],
    steps: [
      {
        say: "Your company has $300 million more cash than it needs. The board asks the CFO, and the CFO asks you: what do we do with it?",
        board: {
          title: 'On the Job: Advising the Board',
          lines: [
            'Option 1: raise the regular dividend',
            'Option 2: buy back shares',
            'Option 3: keep it, or pay down debt',
            'First test: does any project earn more than WACC?',
          ],
        },
      },
      { say: "Start with unit one's rule. Fund projects with a positive NPV first. Only cash with no good use should go back to the owners." },
      { say: "Paying down debt is another path. It cuts interest and risk, but also the tax shield. Check it against your target mix first." },
      {
        say: "If it goes to owners, the choice is between a dividend and a buyback.",
        board: {
          title: 'Dividend or buyback?',
          lines: [
            'Dividends: steady and expected; cuts are punished',
            'Buybacks: flexible; they can stop any quarter',
            'One-time cash suits a buyback or special dividend',
            'Lasting cash suits a higher regular dividend',
          ],
        },
      },
      { say: "Boards smooth dividends. They raise them only when sure they can keep them, because the market punishes a cut harshly." },
      {
        check: {
          ask: "The $300 million came from selling a division, so it will not recur. Which payout fits best?",
          replies: ["A permanent rise in the regular dividend", "A buyback or a one-time special dividend", "Borrow more to pay a bigger dividend", "Hold it as idle cash forever"],
          right: 1,
          why: "A raised regular dividend is a promise for every year. One-time cash fits a one-time payout, so no promise has to be broken later.",
        },
      },
      {
        say: "Then the rules. These are U.S. federal rules; other countries differ, and tax law changes, so check the current law.",
        board: {
          title: 'U.S. rules to know',
          lines: [
            'Public-company buybacks: a 1% federal excise tax',
            'SEC Rule 10b-18: a safe harbor for how buybacks trade',
            'Qualified dividends: federal tax of 0%, 15% or 20%',
            'Loan covenants may limit payouts',
          ],
        },
      },
      { say: "The excise tax is 1% of the value of shares bought back in a year, less the value of new shares issued that year. Count it as a cost." },
      { say: "At $60 a share, $300 million retires 5 million of 100 million shares. EPS rises, but at a fair price, value per share does not." },
      {
        say: "Last, the conflicts. Your advice has to be balanced, and that means naming them.",
        board: {
          title: 'Conflicts to name',
          lines: [
            'Bonuses tied to EPS can favor buybacks',
            'Buying above value hands wealth to sellers',
            'Never time a buyback on inside news',
            'Disclose the plan to investors',
          ],
        },
      },
      { say: "When pay is tied to EPS, a buyback can lift a bonus without lifting value. Say so in the memo. That honesty is why boards trust finance." },
      {
        check: {
          ask: "The stock trades well above what your DCF says it is worth. What does a buyback at this price do?",
          replies: ["Creates value for everyone", "Transfers value from the owners who stay to those who sell", "Has no effect at all", "Lowers the tax bill"],
          right: 1,
          why: "Paying more than a share is worth hands the extra to the sellers. The owners who stay are left holding less value per share.",
        },
      },
      { say: "The board memo is short: the recommendation, the reasons, the cost of each option, the risks, and what would change your mind." },
      { pause: "Any questions? Then the numbers, and then your recommendation." },
      {
        solve: {
          title: 'The excise tax',
          prompt: "A public U.S. company buys back $300 million of its stock this year. It also issues $20 million of new shares to employees. Using the 1% excise tax on the net amount, what is the tax, in dollars?",
          answer: 2800000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['2,800,000', '2.8 million'],
          hints: [
            "The base is buybacks less new shares issued.",
            "1% of (300 − 20) million.",
          ],
          solution: "Net buybacks = 300 − 20 = $280 million. Tax = 1% × 280,000,000 = $2,800,000.",
          after: "$2.8 million. Small next to the buyback, but real, and it belongs in the board memo.",
        },
      },
      {
        solve: {
          title: 'EPS after the buyback',
          prompt: "The company earns $475 million on 100 million shares. It spends $300 million buying back shares at $60. Assume earnings stay $475 million. What is the new EPS, in dollars?",
          answer: 5,
          unit: 'dollars',
          accept: ['5.00'],
          hints: [
            "Shares retired = 300 ÷ 60 = 5 million.",
            "475 ÷ 95.",
          ],
          solution: "Shares retired = 300,000,000 ÷ 60 = 5 million, leaving 95 million. EPS = 475 ÷ 95 = $5.00, up from $4.75.",
          after: "$5.00, up from $4.75. Remember: higher EPS, not necessarily higher value.",
        },
      },
      {
        code: {
          title: 'Your recommendation to the board',
          kind: 'write',
          prompt: "Write a short recommendation to the board on the $300 million: what to do, why, what it costs, and one risk.",
          starter: "We could do a lot of things with the cash.",
          tests: [
            { name: 'About 45 to 120 words', words: [45, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Names the payout', uses: 'buyback|repurchase|dividend', flags: 'i' },
            { name: 'Counts a cost', uses: '1%|excise|cost', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
          ],
          hints: [
            "Open with \"I recommend we…\" and the choice.",
            "Then why (one-time cash, no projects above WACC), the 1% excise tax, and the risk of buying above value.",
          ],
          solution: "I recommend we return the $300 million through a share buyback over the next year rather than a higher dividend. The cash is a one-time surplus, and we have no projects that earn more than our WACC. A buyback can be stopped if conditions change, while a dividend raise is a promise we would hate to break. The cost includes the 1% federal excise tax, about $3 million. The main risk is buying above fair value, so we should set a price limit and disclose the plan.",
          review: "Look for the recommendation first, a reason tied to NPV or the nature of the cash, a real cost, and an honest risk with a safeguard.",
          after: "Clear, balanced, and short. Boards remember the analyst who writes like that.",
        },
      },
      {
        explain: {
          ask: "In your own words: why do boards hate to cut a dividend, and how does that shape what they do with one-time cash?",
          look: ['signal', 'promise', 'cut', 'one-time', 'buyback'],
          model: "A dividend is read as a promise about future earnings, so a cut signals trouble and the price falls. Boards therefore raise dividends only for lasting cash, and return one-time cash by buybacks or special dividends.",
        },
      },
      { say: "That is the job: capital requests, cash, funding and payout. Next unit, you do a piece of it in real life, on a company of your choice." },
    ],
    recap: [
      "Fund positive-NPV projects first; return only cash with no good use.",
      "Lasting cash suits a higher dividend; one-time cash suits a buyback or a special dividend.",
      "In the U.S.: a 1% excise tax on net buybacks, Rule 10b-18's safe harbor, and qualified dividends taxed at 0%, 15% or 20%.",
      "Name the conflicts: EPS-linked pay, and buying above value. A board memo is short and balanced.",
    ],
    words: [
      { term: 'special dividend', means: 'A one-time payout, not expected to repeat' },
      { term: 'dividend smoothing', means: 'Changing dividends slowly so they need never be cut' },
      { term: 'excise tax on buybacks', means: 'A 1% U.S. federal tax on a public company\'s net share repurchases' },
      { term: 'Rule 10b-18', means: 'An SEC safe harbor setting how a company may trade in its own buybacks' },
      { term: 'qualified dividend', means: 'A dividend taxed in the U.S. at the lower long-term capital gains rates' },
    ],
    homework: {
      deed: 'Find what a real company paid out last year and write it up',
      how: "1. On SEC EDGAR, open a public company's latest 10-K. 2. In the cash flow statement, find dividends paid and shares repurchased, and the free cash flow (operating cash flow less capital spending). 3. Compute total payout as a share of free cash flow. 4. Write four sentences a board member could read: what it paid, how, whether it was covered by cash flow, and one question you would ask.",
      link: 'https://www.sec.gov/edgar/search/',
    },
  },
  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'fin302-13',
    title: 'Your project: plan a company review',
    minutes: 12,
    goals: [
      'Choose a real public company that suits a first corporate finance review',
      'Know where each number lives in its 10-K and free sources',
      'Lay out a workbook and three questions the review will answer',
    ],
    steps: [
      {
        say: "Unit four is yours. Over four lessons you carry out a corporate finance review of one real public company, from its own filings.",
        board: {
          title: 'Your Project: A Company Review',
          lines: [
            'One real public company, from its 10-K',
            'Lesson 13 plan, 14 build, 15 check, 16 show',
            'Its WACC, cash flow, value range and payout',
            'It ends in a one-page memo you keep',
            'Learning, not investment advice',
          ],
        },
      },
      { say: "Why this project? It is what analysts at banks, funds and companies do in their first year. You will have done it once, end to end." },
      {
        say: "Choose well. A good first company is simple to read.",
        board: {
          title: 'Choosing the company',
          lines: [
            'One main business you understand',
            'Listed in the U.S., so its 10-K is on EDGAR',
            'Positive, fairly steady free cash flow',
            'Not a bank or insurer: debt is their product',
            'Not in the middle of a big merger',
          ],
        },
      },
      { say: "Banks are a different animal. Deposits and loans are the business itself, so WACC and free cash flow do not work the same way there." },
      { say: "Your sources are free. SEC EDGAR has every 10-K. A quote site gives price, shares and beta. Treasury.gov gives today's ten-year yield." },
      {
        say: "Here is where each number lives in a 10-K. Copy it; you will use it next lesson.",
        board: {
          title: 'Where the numbers live in a 10-K',
          lines: [
            'Item 7, MD&A: management explains the year',
            'Item 8: the financial statements and notes',
            'Cash flow statement: capex, dividends, buybacks',
            'Debt note: borrowings, rates, maturities',
            'Income statement: EBIT, interest, tax',
          ],
        },
      },
      {
        check: {
          ask: "Which company is the poorest choice for a first review with WACC and free cash flow?",
          replies: ["A U.S. maker of snacks", "A large U.S. bank", "A U.S. home-improvement retailer", "A U.S. railroad"],
          right: 1,
          why: "A bank's borrowing is its raw material, not its financing, so WACC and free cash flow mislead there. The others fit the tools of this class.",
        },
      },
      { say: "Plan the workbook before you open the filing. Each tab has one job, and the numbers you type are kept apart from the calculations." },
      {
        say: "Five tabs. Name them now, before you type a number.",
        board: {
          title: 'The workbook',
          lines: [
            'Inputs: every number typed, with its source',
            'WACC: from lessons 1, 5 and 7',
            'FCF: three years of history',
            'DCF: your value range',
            'Payout: dividends and buybacks',
          ],
        },
      },
      { say: "Every input gets a source: the filing, the page, the date. When a number looks odd later, you can find where it came from in a minute." },
      { say: "Set your limits now. This is learning. Your memo describes; it tells no one to buy or sell, and you put no money on it." },
      { say: "Write down three questions. What does its money cost? What is it worth? Does it pay out more than it earns?" },
      {
        check: {
          ask: "Why keep typed inputs on their own tab, each with its source?",
          replies: ["It looks neater", "So every number can be checked and changed in one place", "Spreadsheets require it", "To hide the formulas"],
          right: 1,
          why: "Formulas then read from one place. A reviewer can trace any number to the filing, and an update next year changes only the Inputs tab.",
        },
      },
      {
        note: {
          prompt: "Write your company's name and two reasons it is a good first choice for this review.",
          example: "A snack maker. It has one main business I understand, and its free cash flow has been positive and steady for years.",
        },
      },
      { pause: "Any questions? Then write your plan, and do one quick number from a 10-K." },
      {
        code: {
          title: 'Your project\'s plan',
          kind: 'write',
          prompt: "In three to six sentences, name your company and why you chose it, name your sources, ask the questions your review will answer, and set its limits.",
          starter: "I am going to look at a company.",
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the 10-K as a source', uses: '10-K' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names the cost of capital', uses: 'WACC|cost of capital', flags: 'i' },
            { name: 'Sets its limits', uses: 'not investment advice|learning', flags: 'i' },
          ],
          hints: [
            "Start with the company and why: one business, steady cash flow.",
            "Then: \"My sources are its latest 10-K on EDGAR…\", your three questions with a question mark, and \"This is a learning project, not investment advice.\"",
          ],
          solution: "I will review a large U.S. snack maker, because it has one main business I understand and steady free cash flow. My sources are its latest 10-K on EDGAR, a free quote site and Treasury.gov. I want to answer three questions: what is its WACC, what is it worth, and does it pay out more than it earns? The workbook will have tabs for inputs, WACC, FCF, DCF and payout. This is a learning project, not investment advice.",
          review: "Look for a sensible company with a reason, named free sources, real questions tied to the class, and a clear statement of limits.",
          after: "A company, sources, questions and limits. That is a plan you can finish in three lessons.",
        },
      },
      {
        solve: {
          title: 'How much does it reinvest?',
          prompt: "Your company's 10-K shows revenue of $15 billion and capital expenditures of $1.2 billion. What percent of revenue went into capital spending?",
          answer: 8,
          unit: 'percent',
          accept: ['8.0'],
          hints: [
            "Capex ÷ revenue.",
            "1.2 ÷ 15.",
          ],
          solution: "1.2 ÷ 15 = 0.08, or 8% of revenue went into capital spending.",
          after: "Eight percent. Compare it with depreciation: if capex is far above it, the firm is growing its asset base.",
        },
      },
      { say: "Next lesson you open the filing and fill the workbook. Bring your company's name and its latest 10-K." },
    ],
    recap: [
      "Pick a U.S.-listed company with one business you understand and steady cash flow; skip banks, insurers and firms mid-merger.",
      "The 10-K holds it all: MD&A in Item 7, the statements and notes in Item 8.",
      "Plan five tabs and source every input. Set three questions and the limits: learning, not advice.",
    ],
    words: [
      { term: 'EDGAR', means: 'The SEC\'s free online database of company filings' },
      { term: 'MD&A', means: 'Management\'s discussion and analysis: Item 7 of the 10-K' },
      { term: '10-Q', means: 'The quarterly report a U.S. public company files with the SEC' },
      { term: 'capital expenditures', means: 'Spending on long-lived assets such as plants and equipment' },
      { term: 'workbook', means: 'A spreadsheet file with several tabs' },
    ],
    homework: {
      deed: 'Choose your company, find its 10-K and set up the five-tab workbook',
      how: "1. Choose a U.S.-listed company using today's checklist. 2. On SEC EDGAR, find its latest 10-K and save the link. 3. In Google Sheets or Excel, make five tabs: Inputs, WACC, FCF, DCF, Payout. 4. On Inputs, add the columns item, value, unit, source and date. 5. Paste your written plan at the top of the Inputs tab.",
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'fin302-14',
    title: 'Your project: gather the numbers and build',
    minutes: 14,
    goals: [
      'Fill an Inputs tab from a real 10-K and quote, each with its source',
      'Compute the company\'s WACC and three years of free cash flow',
      'Measure its payout against its free cash flow',
    ],
    steps: [
      {
        say: "Today you build. Open your company's latest 10-K and your workbook side by side. Inputs first, then the calculations.",
        board: {
          title: 'Your Project: Build the Model',
          lines: [
            'Inputs: market numbers, debt, income, cash flow',
            'WACC: cost of equity, cost of debt, weights',
            'FCF: three years',
            'Payout: dividends and buybacks against FCF',
          ],
        },
      },
      { say: "Start with the market numbers: price, shares outstanding and beta. Write the date beside the price. Prices change every second." },
      { say: "Debt: from the debt note, take total borrowings. Use bond prices if you can find them. If not, use book value, and say so." },
      { say: "Leases: since 2019, U.S. companies show most leases on the balance sheet. Many analysts count lease liabilities as debt. Choose, and be consistent." },
      { say: "From the income statement take EBIT, interest expense and income tax. Tax divided by pre-tax income is the rate it really paid." },
      {
        lab: {
          title: 'Your company on the price board',
          at: 1,
          intro: "Come to the price board. Odalys will post any company you name. Read it as you did in lesson 5.",
          steps: [
            { do: "Read the quote", see: "Odalys posts your company: price, shares outstanding and beta. \"Write today's date beside the price. Tomorrow it will be different.\"" },
            {
              do: "Compute the market cap",
              ask: "A company trades at $120 with 800 million shares. What is its market cap?",
              replies: ["$96 billion", "$9.6 billion", "$960 million"],
              right: 0,
              why: "120 × 800 million = $96,000 million, or $96 billion.",
            },
            {
              do: "Weigh it against the debt",
              ask: "Its debt is $24 billion. What is the debt weight in its WACC?",
              replies: ["20%", "25%", "80%"],
              right: 0,
              why: "24 ÷ (96 + 24) = 24 ÷ 120 = 20%. Debt over the total, not over equity.",
            },
          ],
          record: "Write your own company's market cap, its debt, and the debt weight.",
          after: "Those are your weights. Check the market cap against the quote site's own figure.",
        },
      },
      { say: "If your market cap and the quote site's differ by much, your share count is old. Take the latest from the 10-Q cover." },
      {
        say: "Now the WACC tab, the way you built it in lesson 5.",
        board: {
          title: 'The WACC tab',
          lines: [
            'rf: today\'s ten-year Treasury yield',
            'β from the quote site; market premium 5%',
            'rd: a bond yield, or interest ÷ average debt',
            'T: 21% federal, or the rate it really paid',
            'Weights from market cap and debt',
          ],
        },
      },
      { say: "Keep the units straight. The 10-K is in millions; the quote is in dollars a share. Write the unit at the top of every column." },
      {
        say: "Then free cash flow. Analysts use a quick version for a first look.",
        board: {
          title: 'Free cash flow, the quick way',
          lines: [
            'FCF = cash from operations − capital expenditures',
            'Both are on the cash flow statement',
            'Interest is still inside it: a first look',
            'Take three years to see the trend',
          ],
        },
      },
      {
        say: "Last, the payout. Add dividends paid and shares repurchased, both on the cash flow statement, and set them against FCF.",
        board: {
          title: 'Payout',
          lines: [
            'Payout = dividends paid + shares repurchased',
            'Payout ÷ FCF: is it covered?',
            'Over 100% for years: borrowing to pay owners',
          ],
        },
      },
      { say: "Above 100% for one year can be fine. Year after year, it means the company is borrowing or selling assets to pay its owners." },
      {
        check: {
          ask: "The 10-K's cover gives shares outstanding as of February. A buyback has run since. Where do you find a fresher count?",
          replies: ["The oldest 10-K", "The cover of the latest 10-Q", "A news headline", "Guess"],
          right: 1,
          why: "Each 10-Q's cover gives shares outstanding as of a recent date. Buybacks shrink the count every quarter, so use the latest.",
        },
      },
      {
        check: {
          ask: "Over three years a firm paid out 130% of its free cash flow. What should you look for next in the 10-K?",
          replies: ["Nothing: payout is always good", "Where the extra came from: new debt or asset sales", "Its logo", "Its stock's all-time high"],
          right: 1,
          why: "Paying more than it earns in cash means the money came from somewhere: usually borrowing. Check whether debt rose over those years.",
        },
      },
      { pause: "Any questions? Then two numbers you will compute for your own company." },
      {
        solve: {
          title: 'Free cash flow',
          prompt: "A cash flow statement shows cash from operations of $3,400 million and capital expenditures of $1,100 million. What is free cash flow, in millions?",
          answer: 2300,
          unit: 'million dollars',
          accept: ['2,300'],
          hints: [
            "FCF = cash from operations − capex.",
            "3,400 − 1,100.",
          ],
          solution: "FCF = 3,400 − 1,100 = $2,300 million.",
          after: "$2,300 million. Now do the same for each of your three years.",
        },
      },
      {
        solve: {
          title: 'Is the payout covered?',
          prompt: "That company paid $1,200 million in dividends and repurchased $1,560 million of shares. Its free cash flow was $2,300 million. What was total payout as a percent of FCF?",
          answer: 120,
          unit: 'percent',
          hints: [
            "Total payout = 1,200 + 1,560.",
            "2,760 ÷ 2,300.",
          ],
          solution: "Total payout = 1,200 + 1,560 = $2,760 million. 2,760 ÷ 2,300 = 1.20, or 120% of FCF.",
          after: "120%. One year is a question; three years is a pattern. Check the debt.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does every input in your workbook need a source and a date?",
          look: ['check', 'trace', 'filing', 'change', 'update'],
          model: "So anyone, including me later, can trace a number back to the filing and check it. Prices and share counts change, so the date says when the number was true, and next year I know what to update.",
        },
      },
      { say: "Finish the Inputs and the three calculation tabs at home. Next lesson we check every number and test the value." },
    ],
    recap: [
      "Market numbers come with a date; debt from the debt note; leases treated one way, consistently.",
      "WACC uses today's ten-year yield, the beta, a 5% premium, the cost of debt, the tax rate and market weights.",
      "Quick FCF = cash from operations − capex, over three years.",
      "Payout = dividends + buybacks. Above FCF year after year usually means borrowing.",
    ],
    words: [
      { term: 'shares outstanding', means: 'The shares a company has issued and not bought back' },
      { term: 'lease liability', means: 'What a company owes on its leases, shown on the balance sheet' },
      { term: 'effective tax rate', means: 'Income tax expense divided by pre-tax income' },
      { term: 'total payout', means: 'Dividends paid plus shares repurchased' },
      { term: 'cash from operations', means: 'Cash produced by the business, from the cash flow statement' },
    ],
    homework: {
      deed: 'Fill your workbook\'s inputs and compute WACC, FCF and payout',
      how: "1. On the Inputs tab, enter price (with date), shares, beta, total debt, cash, EBIT, interest, tax, and three years of cash from operations, capex, dividends and buybacks, each with its source. 2. On the WACC tab, compute the cost of equity, the cost of debt and the WACC. 3. On the FCF tab, compute three years of FCF. 4. On the Payout tab, compute payout as a percent of FCF each year.",
      link: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'fin302-15',
    title: 'Your project: check, test and improve',
    minutes: 13,
    goals: [
      'Run sanity checks on every input and result',
      'Build a sensitivity table and a reverse DCF',
      'Improve the weakest input and keep a fix log',
    ],
    steps: [
      {
        say: "Today you check. A model nobody has checked is a guess in a nice font. We test every number, then the value, then improve it.",
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'Sanity checks on every input',
            'A sensitivity table: WACC against growth',
            'A reverse DCF: what the price assumes',
            'Fix, log and improve',
          ],
        },
      },
      {
        say: "First the sanity checks. Run every one on your own workbook, now.",
        board: {
          title: 'Sanity checks',
          lines: [
            'Weights add to 100%; re above rd; WACC between',
            'WACC outside about 6–12% for a big U.S. firm: recheck',
            'Terminal growth no higher than long-run GDP growth',
            'Market cap matches the quote site',
            'Capex subtracted from cash flow, not added',
          ],
        },
      },
      { say: "Then the DCF tab. Forecast five years of FCF from your three years of history, add a terminal value, and discount at your WACC." },
      { say: "Now the sensitivity table. Rows are WACC, columns are terminal growth, and each cell is value per share. A spreadsheet builds it in minutes." },
      {
        say: "Here is the table for lesson 8's company, which traded at $34. Read it for its shape.",
        board: {
          title: 'Value a share: WACC across, g down',
          lines: [
            'g 2%:  WACC 8% $32.03 · 9% $26.54 · 10% $22.43',
            'g 3%:  WACC 8% $38.89 · 9% $31.35 · 10% $25.97',
            'g 4%:  WACC 8% $49.18 · 9% $38.09 · 10% $30.69',
          ],
        },
      },
      { say: "Across sensible cells the value runs from about $22 to $49. That is the honest answer. Report the middle and the range together." },
      {
        check: {
          ask: "Your model gives a WACC of 15% for a large, steady U.S. consumer company. What should you do?",
          replies: ["Report it: the math is the math", "Recheck the inputs: a beta, a weight or a unit is likely wrong", "Raise the growth rate to make up for it", "Delete the WACC tab"],
          right: 1,
          why: "Large, steady firms rarely have a WACC that high. It is a sign of an error, such as book equity, a percent typed as a whole number, or a stale beta.",
        },
      },
      {
        say: "Now turn the question around: the reverse DCF. Instead of arguing about your forecast, ask what the price already assumes.",
        board: {
          title: 'Reverse DCF (one stage)',
          lines: [
            'Start from the market\'s enterprise value',
            'EV = FCF next year ÷ (WACC − g)',
            'So g = WACC − FCF next year ÷ EV',
            'Then ask: is that growth believable?',
          ],
        },
      },
      { say: "If the price implies 4% growth forever and the firm grew 2% a year for a decade, the market is more hopeful than its history." },
      { say: "Then improve. Pick the weakest input, often beta or growth. Average three peers' unlevered betas, or check growth against ten years of sales." },
      { say: "Finally, a second pair of eyes. Ask a friend or classmate to trace three numbers back to the 10-K. Fix what they find." },
      {
        say: "Every fix goes in a log. It is short, and it is worth a great deal.",
        board: {
          title: 'The fix log',
          lines: [
            'Date, what was wrong, what you changed',
            'Old value, new value, effect on value a share',
            'Who found it',
          ],
        },
      },
      { say: "Interviewers love a fix log. It shows you check your own work, which is the first thing anyone wants from an analyst." },
      {
        check: {
          ask: "Your reverse DCF says the price implies 9% growth forever. The firm grew 3% a year for ten years. What is the fair reading?",
          replies: ["The stock is certainly a bargain", "The price assumes far faster growth than the firm has shown", "Growth rates do not matter", "The model proves the price is right"],
          right: 1,
          why: "Nine percent forever is well above the firm's record and above the economy's long-run growth. It does not prove anything, but it is a question worth asking.",
        },
      },
      { pause: "Any questions? Then two numbers: an implied growth and a terminal value's share." },
      {
        solve: {
          title: 'What growth does the price imply?',
          prompt: "A company's enterprise value is $50,000 million. Next year's free cash flow is $2,000 million and its WACC is 8%. Using g = WACC − FCF ÷ EV, what growth rate forever does the price imply, in percent?",
          answer: 4,
          unit: 'percent',
          accept: ['4.0'],
          hints: [
            "FCF ÷ EV = 2,000 ÷ 50,000.",
            "That is 4%. Then 8% − 4%.",
          ],
          solution: "FCF ÷ EV = 2,000 ÷ 50,000 = 0.04. g = 8% − 4% = 4% a year, forever.",
          after: "4% forever. Now ask whether the firm's history makes that believable.",
        },
      },
      {
        solve: {
          title: 'How much is the terminal value?',
          prompt: "In your DCF, the present value of the five forecast years is $900 million and the present value of the terminal value is $2,100 million. What share of the enterprise value is the terminal value, in percent?",
          answer: 70,
          unit: 'percent',
          hints: [
            "EV = 900 + 2,100.",
            "2,100 ÷ 3,000.",
          ],
          solution: "EV = 900 + 2,100 = $3,000 million. Terminal value share = 2,100 ÷ 3,000 = 70%.",
          after: "70%. Common, and the reason the growth and WACC cells deserve your closest look.",
        },
      },
      {
        note: {
          prompt: "Write the best fix you made to your model today: what was wrong, how you found it, and how much it moved the value.",
          example: "I had used last year's share count. The 10-Q showed 3% fewer shares after buybacks. Value per share rose from $41 to $42.",
        },
      },
      { say: "Next lesson you write the memo and show it. Bring your range, your reverse DCF and your best fix." },
    ],
    recap: [
      "Sanity checks: weights add to 100%, WACC between its costs and in a sensible range, growth below the economy's, market cap matching.",
      "A sensitivity table of WACC against growth gives the honest range of value.",
      "A reverse DCF asks what growth the price implies: g = WACC − FCF ÷ EV.",
      "Improve the weakest input, have someone trace numbers, and log every fix.",
    ],
    words: [
      { term: 'sanity check', means: 'A quick test of whether a number is plausible' },
      { term: 'sensitivity table', means: 'A grid of results as two inputs change' },
      { term: 'reverse DCF', means: 'Solving for the growth a market price implies' },
      { term: 'fix log', means: 'A record of every error found in a model and what was changed' },
    ],
    homework: {
      deed: 'Run the checks, build a sensitivity table and a reverse DCF',
      how: "1. Run every sanity check from today on your workbook and mark each pass or fix. 2. On the DCF tab, build a table of value per share for three WACCs and three growth rates. 3. Compute the growth the current price implies. 4. Ask one person to trace three numbers back to the 10-K. 5. Write each fix in a fix log tab: date, what was wrong, old and new value.",
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'fin302-16',
    title: 'Your project: write the memo and show it',
    minutes: 14,
    goals: [
      'Write a one-page memo that leads with what you found',
      'Name the project on a résumé and walk through a DCF in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: "Last lesson. You finish the project and show it: a one-page memo, a line for your résumé, and an answer ready for an interview.",
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'A one-page memo, written for a busy reader',
            'Shown to one real person',
            'A line for your résumé',
            'An answer ready for an interview',
          ],
        },
      },
      {
        say: "Here is the shape of the memo. One page, no more.",
        board: {
          title: 'The one-page memo',
          lines: [
            'Bottom line in two or three sentences',
            'Cost of capital: the WACC and how you got it',
            'Value: a range a share against the price',
            'Payout: covered by cash flow or not',
            'Risks, sources, and "not investment advice"',
          ],
        },
      },
      { say: "Open with what you found, not what you did. \"Its WACC is about 8%, and the price assumes 4% growth\" beats \"I built a model.\"" },
      { say: "Keep an analyst's tone, not a salesman's. Words like \"guaranteed\" and \"will surely\" do not belong. Say \"suggests\", \"about\", \"if\"." },
      {
        check: {
          ask: "Which is the best first sentence for your memo?",
          replies: ["I spent many hours on this spreadsheet.", "At a WACC near 8%, the shares look worth $36 to $48, against a price of $42.", "This stock is guaranteed to rise.", "Corporate finance is the study of money."],
          right: 1,
          why: "It leads with the finding, gives a range and the price, and claims nothing it cannot support. The others are about you, promise too much, or say nothing.",
        },
      },
      { say: "Show it to one real person: a professor, a mentor, a friend in finance. Ask one question: what would you have checked that I did not?" },
      {
        say: "Then put it on your résumé, in one line with a verb, the work, the tool and the result.",
        board: {
          title: 'On your résumé',
          lines: [
            'Built a DCF and WACC model of [company] from its 10-K',
            'Valued it at $X–$Y a share; tested WACC and growth',
            'Wrote a one-page memo with a reverse DCF',
            'Verb, the work, the tool, the result',
          ],
        },
      },
      {
        check: {
          ask: "Which résumé line describes this project best?",
          replies: ["Interested in finance", "Built a DCF and WACC model of a public company from its 10-K, with a one-page memo", "Expert in all of corporate finance", "Made money in stocks"],
          right: 1,
          why: "It says what you did, with what, and what came of it, and it claims no more than is true. An interviewer can ask you about every word.",
        },
      },
      { say: "In an interview you will hear: walk me through a DCF. You have done one. Answer in five steps, then name your company in a sentence." },
      {
        say: "Here is the answer, in the order interviewers expect.",
        board: {
          title: 'Walk me through a DCF',
          lines: [
            'Forecast free cash flow for five to ten years',
            'Terminal value: a growing perpetuity or a multiple',
            'Discount at WACC to get enterprise value',
            'Less net debt: equity value; divide by shares',
            'Test the key inputs and give a range',
          ],
        },
      },
      { say: "Many analysts also check the terminal value with an exit multiple: the last year's EBITDA times peers' EV/EBITDA. That is lesson 8's cross-check." },
      { say: "Update your model each year when the new 10-K arrives. Comparing your forecast with what happened is how you get better." },
      {
        say: "And what to learn next.",
        board: {
          title: 'Where to go from here',
          lines: [
            'FIN 303: the markets this money comes from',
            'FIN 304: these tools on your own savings',
            'Aswath Damodaran\'s free valuation lectures (NYU)',
            'The CFA Program, if you want the career',
            'One 10-K a month, read quickly',
          ],
        },
      },
      { say: "That is Corporate Finance. Keep asking whether each choice earns more than its money costs. It works for companies, and for you." },
      { pause: "Any questions? Then write your memo's bottom line, and one last number." },
      {
        code: {
          title: 'The memo\'s bottom line',
          kind: 'write',
          prompt: "Write the bottom line of your memo in two to five sentences: the WACC, the value range against the price, one risk, and that it is not investment advice.",
          starter: "I built a model of a company.",
          tests: [
            { name: 'About 35 to 100 words', words: [35, 100] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'States the WACC', uses: 'WACC' },
            { name: 'Gives a dollar range', uses: '\\$\\d+[^.]*(to|–|-)\\s*\\$\\d+' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
            { name: 'Says it is not advice', uses: 'not investment advice', flags: 'i' },
            { name: 'Promises nothing', lacks: 'guarantee|surely|certain to', flags: 'i' },
          ],
          hints: [
            "Lead with the WACC and the range: \"At a WACC near 8%, the shares look worth $36 to $48…\".",
            "Then the price, one risk, and \"This is a learning exercise, not investment advice.\"",
          ],
          solution: "At a WACC near 8%, my DCF suggests the shares are worth about $36 to $48, against a price of $42. The price implies about 4% growth forever, a little above the firm's record. The main risk is that payout has exceeded free cash flow for three years, funded by debt. This is a learning exercise, not investment advice.",
          review: "Look for the finding first, a range rather than one number, an honest risk tied to the analysis, careful words, and the disclaimer.",
          after: "That is a bottom line a manager would read twice. Put it at the top of your memo.",
        },
      },
      {
        solve: {
          title: 'Price against value',
          prompt: "Your base-case value is $31.35 a share and the stock trades at $34. By what percent is the price above your base value? Round to two decimals.",
          answer: 8.45,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            "(price − value) ÷ value.",
            "(34 − 31.35) ÷ 31.35.",
          ],
          solution: "(34 − 31.35) ÷ 31.35 = 2.65 ÷ 31.35 = 0.0845, or about 8.45% above the base value, well inside the range.",
          after: "About 8%, well inside the range. So you would say the price is within reason, not that it is wrong.",
        },
      },
      {
        explain: {
          ask: "Explain your project as you would in an interview, in three or four sentences: what you did, what you found, and what you would check next.",
          look: ['10-K', 'WACC', 'DCF', 'range', 'check'],
          model: "I reviewed a public snack maker from its 10-K. I estimated its WACC at about 8%, built a DCF and a sensitivity table, and found a value of $36 to $48 against a $42 price. A reverse DCF showed the price assumes about 4% growth. Next I would check how long it can keep paying out more than its free cash flow.",
        },
      },
    ],
    recap: [
      "The memo leads with what you found: WACC, a value range against the price, payout, risks and sources.",
      "Write like an analyst: ranges and careful words, never promises, and say it is not investment advice.",
      "On a résumé: verb, the work, the tool, the result. In an interview: the DCF in five steps, then your company.",
      "Next: FIN 303 and 304, Damodaran's free lectures, the CFA Program, and a 10-K a month.",
    ],
    words: [
      { term: 'bottom line', means: 'The main finding, stated first' },
      { term: 'exit multiple', means: 'A terminal value set as a multiple, such as EV/EBITDA, of the last year' },
      { term: 'net debt', means: 'Debt less cash' },
      { term: 'CFA Program', means: 'A three-level professional credential for investment analysts' },
    ],
    homework: {
      deed: 'Write the one-page memo, show it to one person, add the résumé line',
      how: "1. Write your one-page memo: bottom line, WACC, value range against the price, payout, risks, sources, and \"not investment advice\". 2. Save it as a PDF with your workbook. 3. Send it to one person you trust and ask what they would have checked. 4. Add one line about the project to your résumé or portfolio. 5. Practice \"walk me through a DCF\" out loud once, using your company.",
      link: 'https://pages.stern.nyu.edu/~adamodar/',
    },
  },
];

export const EXAM = [
  {
    ask: "A company can borrow at 7% and its tax rate is 30%. What is its after-tax cost of debt?",
    replies: ["4.9%", "2.1%", "7.0%", "9.1%"],
    right: 0,
    why: "7% × (1 − 0.30) = 4.9%. Interest is deductible, so the firm keeps 70 cents of each dollar of cost.",
  },
  {
    ask: "The risk-free rate is 3%, the market premium is 6% and a firm's beta is 0.9. What is its CAPM cost of equity?",
    replies: ["5.4%", "8.4%", "9.0%", "6.0%"],
    right: 1,
    why: "3% + 0.9 × 6% = 3% + 5.4% = 8.4%.",
  },
  {
    ask: "A firm is 50% equity at a 12% cost and 50% debt at an 8% pre-tax cost. The tax rate is 25%. What is its WACC?",
    replies: ["10.0%", "7.0%", "9.0%", "11.0%"],
    right: 2,
    why: "0.50 × 12% + 0.50 × 8% × 0.75 = 6% + 3% = 9%. Debt enters after tax.",
  },
  {
    ask: "A firm will keep $2,000,000 of debt outstanding forever. Its tax rate is 25%. Using T × D, what is the value of the interest tax shield?",
    replies: ["$150,000", "$250,000", "$2,000,000", "$500,000"],
    right: 3,
    why: "0.25 × 2,000,000 = $500,000. It is real value, but it has to be weighed against the added risk of distress.",
  },
  {
    ask: "A firm with a WACC of 8% is looking at a project far riskier than its usual business. What discount rate is most sensible?",
    replies: ["The firm's 8% WACC", "A rate higher than 8%, reflecting the project's own risk", "A rate lower than 8%", "0%, because the cash flows are uncertain"],
    right: 1,
    why: "Required return follows the risk of the project, not the firm. Using 8% would approve projects that do not pay for their risk.",
  },
  {
    ask: "A project costs $100,000 and pays equal cash flows for 4 years. The rate is 10% and the annuity factor is 3.1699. What yearly cash flow gives an NPV of zero?",
    replies: ["$25,000", "$40,000", "$33,000", "$31,547"],
    right: 3,
    why: "Break-even CF = 100,000 ÷ 3.1699 = $31,547. The $25,000 answer ignores the time value of money.",
  },
  {
    ask: "A stock closes at $80 and pays a $2 dividend with the ex-date tomorrow. With no other news, where does it open?",
    replies: ["About $78", "About $82", "About $80", "About $76"],
    right: 0,
    why: "The $2 leaves the company on the ex-date, so the share is worth about $2 less. Holders get $2 in cash and are no richer.",
  },
  {
    ask: "A firm earns $60 million on 30 million shares. It repurchases 5 million shares with cash that earned nothing. Earnings stay $60 million. What is the new EPS?",
    replies: ["$2.00", "$3.00", "$2.40", "$1.67"],
    right: 2,
    why: "Shares are now 25 million. EPS = 60 ÷ 25 = $2.40, up from $2.00. The price per share does not rise just because EPS did.",
  },
  {
    ask: "A target is worth $200 million alone. Synergies are worth $30 million. A buyer pays $240 million. What is the gain or loss to the buyer's owners?",
    replies: ["+$30 million", "+$40 million", "−$40 million", "−$10 million"],
    right: 3,
    why: "The premium is 240 − 200 = $40 million. Gain = synergies − premium = 30 − 40 = −$10 million.",
  },
  {
    ask: "Sales will rise from $400m to $440m. Assets (50% of sales) grow $20m and payables grow $4m. Net margin is 5% and half of profit is kept. What is the external funding needed?",
    replies: ["$5 million", "$9 million", "$16 million", "$11 million"],
    right: 0,
    why: "New profit = 5% × 440 = $22m. Retained = $11m. EFN = 20 − 4 − 11 = $5 million.",
  },
  {
    ask: "A company's bond has a 5% coupon, trades at 92 and yields 6.4%. The tax rate is 25%. What after-tax cost of debt belongs in its WACC?",
    replies: ["3.75%", "5.0%", "4.8%", "6.4%"],
    right: 2,
    why: "Use today's yield, not the coupon: 6.4% × (1 − 0.25) = 4.8%. The coupon was fixed when the bond was sold.",
  },
  {
    ask: "Which of these belongs in a new project's cash flows?",
    replies: ["Rent the firm gives up on a warehouse the project would use", "A consulting study already paid for", "Interest on the loan that funds the project", "Head-office overhead that does not change"],
    right: 0,
    why: "Lost rent is an opportunity cost caused by the project. The study is sunk, interest is in the discount rate, and unchanged overhead is not incremental.",
  },
  {
    ask: "A project ties up $40,000 of extra inventory when it starts and releases it when it ends. How does that enter the cash flows?",
    replies: ["It is ignored, as it is not an expense", "As an expense in every year", "As a taxable gain at the end", "As an outflow in year 0 and an inflow in the final year"],
    right: 3,
    why: "Working capital is cash tied up, not spent for good. It goes out at the start and comes back at the end, and the time between costs value.",
  },
  {
    ask: "A comparable firm's stock beta is 1.2, its debt-to-equity ratio is 0.5 and its tax rate is 20%. What is its unlevered beta, to two decimals?",
    replies: ["1.20", "0.86", "0.60", "1.68"],
    right: 1,
    why: "βU = 1.2 ÷ (1 + 0.8 × 0.5) = 1.2 ÷ 1.4 = 0.86. Taking out the peer's debt leaves the risk of the business alone.",
  },
  {
    ask: "A DCF gives an enterprise value of $800 million. The firm has $250 million of debt, $50 million of cash and 25 million shares. What is the value per share?",
    replies: ["$32", "$22", "$24", "$40"],
    right: 2,
    why: "Equity = 800 − 250 + 50 = $600 million. Per share = 600 ÷ 25 = $24.",
  },
  {
    ask: "In a spreadsheet, year 0's outlay is in B2 and years 1–5 are in C2:G2. Which formula gives the project's NPV?",
    replies: ["=NPV(rate, B2:G2)", "=IRR(B2:G2)", "=NPV(rate, B2:G2) − B2", "=NPV(rate, C2:G2) + B2"],
    right: 3,
    why: "The NPV function treats its first value as year 1, so year 0 is added outside it, undiscounted.",
  },
  {
    ask: "A firm's DSO is 40 days, its DIO 60 days and its DPO 35 days. What is its cash conversion cycle?",
    replies: ["65 days", "135 days", "25 days", "100 days"],
    right: 0,
    why: "CCC = DSO + DIO − DPO = 40 + 60 − 35 = 65 days.",
  },
  {
    ask: "A debt-free firm with 8 million shares can issue 2 million new shares, or borrow with $4 million of yearly interest. At what EBIT do the two plans give the same EPS?",
    replies: ["$4 million", "$20 million", "$40 million", "$10 million"],
    right: 1,
    why: "EBIT ÷ 10 = (EBIT − 4) ÷ 8, so 8 × EBIT = 10 × EBIT − 40, and EBIT = $20 million. The tax rate cancels out.",
  },
  {
    ask: "A U.S. public company buys back $500 million of its stock in a year and issues $100 million of new shares to employees. What is the 1% federal excise tax?",
    replies: ["$5 million", "$1 million", "$4 million", "$6 million"],
    right: 2,
    why: "The tax is on net buybacks: 1% × (500 − 100) = $4 million.",
  },
  {
    ask: "A company's enterprise value is $40,000 million. Next year's free cash flow is $1,600 million and its WACC is 9%. What growth forever does the price imply?",
    replies: ["4%", "9%", "1.6%", "5%"],
    right: 3,
    why: "g = WACC − FCF ÷ EV = 9% − 1,600 ÷ 40,000 = 9% − 4% = 5%. Then ask whether the firm's record supports it.",
  },
];
