// FIN 302 — Corporate Finance. Professor Kwabena Asamoah, the Trading Floor, in the
// Goldmark Exchange. Four lessons and the final test; the shape is written at the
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
];
