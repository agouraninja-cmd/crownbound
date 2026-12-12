// ENGR 301 — Engineering Economics, Ethics & Projects. Professor Naledi
// Dlamini, the Flow Lab, in the Forge Hall at Ironhold. Four lessons and the
// final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr301-1',
    title: 'Time value of money and comparing alternatives',
    minutes: 14,
    goals: [
      'Move a sum of money forward and back in time at an interest rate',
      'Compute the net present value of a project against a required return',
      'Choose between two alternatives on a fair basis',
    ],
    steps: [
      {
        say: 'Would you rather have $10,000 today or $10,000 in five years? Today, and the reason is the heart of engineering economics: money you hold can earn.',
        board: {
          title: 'The Time Value of Money',
          lines: [
            'A dollar today is worth more than a dollar later',
            'Future value, present value, and a series of payments',
            'Net present value (NPV) and the required return',
            'Comparing alternatives on the same footing',
          ],
        },
      },
      { say: 'Most real projects spend money now and earn it back over years.' },
      { say: 'To judge them, you must put every dollar on the same date. The tool for that is the interest rate.' },
      {
        say: 'Money invested at rate i for n years grows by a factor of (1 + i) each year. Copy the formulas, and the example.',
        board: {
          title: 'Future and present value',
          lines: [
            'F = P (1 + i)ⁿ          P = F / (1 + i)ⁿ',
            '$10,000 at 6% for 5 years: 1.06⁵ = 1.3382',
            'F = $13,382',
            'Going back: $10,000 in 5 years is worth',
            'P = 10,000 / 1.3382 = $7,473 today',
          ],
        },
      },
      { say: 'Going forward is compounding. Going back is discounting, and the rate you use is the discount rate. A higher rate makes future money worth less today.' },
      {
        check: {
          ask: 'You are promised $5,000 in three years. Your best alternative earns 5% a year. What is that promise worth today?',
          replies: ['$5,000', 'About $4,319', 'About $5,788', 'About $4,250'],
          right: 1,
          why: 'Discount it: 5,000 / 1.05³ = 5,000 / 1.1576 = $4,319. Compounding forward would give $5,788, and subtracting 15 percent is not how interest works.',
        },
      },
      { say: 'Interest rates are usually quoted per year, but compounding can happen monthly.' },
      { say: 'A rate of 12% compounded monthly is 1% a month. Over a year that is 1.01¹², or 12.68%.' },
      {
        solve: {
          title: 'Growing a savings balance',
          prompt: 'You put $5,000 into an account paying 8% a year, compounded yearly. How much is in it after 10 years? Use `F = P (1 + i)ⁿ`. Give dollars.',
          answer: 10795,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'F = 5,000 × 1.08¹⁰. Work out 1.08 to the tenth power first.',
            '1.08¹⁰ is about 2.1589. Multiply by 5,000.',
          ],
          solution: 'F = P (1 + i)ⁿ = 5,000 × 1.08¹⁰ = 5,000 × 2.1589 = $10,795. The money roughly doubled in about nine years, which the rule of 72 predicts (72 / 8 = 9).',
        },
      },
      {
        say: 'Projects usually pay a stream of equal amounts. The present value of A per year for n years is A times a factor. Here is the standard case.',
        board: {
          title: 'A steady stream of payments',
          lines: [
            'P = A × [1 − (1 + i)⁻ⁿ] / i',
            '$1,000 a year for 5 years at 6%',
            'Factor = (1 − 0.74726) / 0.06 = 4.2124',
            'P = $4,212 today',
          ],
        },
      },
      {
        say: 'Now the decision tool. Net present value is what comes in minus what goes out, both at today’s value. The discount rate is the required return, MARR.',
        board: {
          title: 'Net present value',
          lines: [
            'NPV = PV of benefits − PV of costs',
            'MARR: minimum attractive rate of return',
            'NPV above 0: it beats the MARR, so accept',
            'NPV below 0: it does not, so reject',
          ],
        },
      },
      {
        lab: {
          title: 'The two light bulbs',
          at: 0,
          intro: 'Come to the demonstration table. Priya has two bulbs of equal brightness, an old incandescent and an LED, each on a watt meter.',
          steps: [
            {
              do: 'Plug in the incandescent bulb and read the meter',
              see: 'The meter shows 60 W. It also feels hot to the touch after a minute: most of that power leaves as heat, not light.',
            },
            {
              do: 'Plug in the LED and read the meter',
              see: 'The meter shows 9 W, for about the same light. It stays barely warm.',
            },
            {
              do: 'Work out a year’s saving at 3 hours a day',
              ask: 'The difference is 51 W. At 3 h/day (1,095 h a year) and 16 cents per kWh, what is the yearly saving?',
              replies: ['About $0.90', 'About $8.94', 'About $89'],
              right: 1,
              why: '51 W × 1,095 h = 55.8 kWh. At $0.16 per kWh, that is $8.94 a year. Dividing by 10 or multiplying by 10 slips a decimal.',
            },
            {
              do: 'Find the simple payback if the LED costs $3 more',
              ask: 'The LED costs $3 more up front and saves $8.94 a year. How long to pay itself back?',
              replies: ['About 4 months', 'About 3 years', 'About 1 month'],
              right: 0,
              why: 'Payback = extra cost ÷ yearly saving = 3 / 8.94 = 0.34 year, about 4 months. After that the saving is pure gain.',
            },
          ],
          record: 'In your own words: why is the LED the better choice even though it costs more to buy?',
          after: 'A higher first cost with a much lower running cost: that trade is what engineering economics weighs, with the time value of money.',
        },
      },
      {
        say: 'Now a full comparison. Machine A costs $50,000 and saves $15,000 a year for 5 years. The company’s MARR is 10%. Is it worth buying?',
        board: {
          title: 'Example: Machine A at MARR = 10%',
          lines: [
            'Factor for 5 years at 10%: 3.7908',
            'PV of savings = 15,000 × 3.7908 = $56,862',
            'NPV = 56,862 − 50,000 = +$6,862',
            'Accept: it earns more than 10% a year',
          ],
        },
      },
      { say: 'Simple payback for A is 50,000 divided by 15,000, or 3.3 years.' },
      { say: 'It is easy to explain but it ignores the time value of money and what happens after payback.' },
      {
        check: {
          ask: 'Machine B costs $40,000, saves $12,000 a year for 5 years (NPV about +$5,490). A is +$6,862. Same life, MARR 10%. Which do you buy?',
          replies: ['B, because it costs less', 'B, because it pays back sooner', 'A, because it has the higher NPV', 'Neither'],
          right: 2,
          why: 'With the same life and the same MARR, pick the higher NPV: it adds the most value. Both pay back in about 3.3 years, so payback does not separate them, and the lower cost does not either.',
        },
      },
      {
        solve: {
          title: 'Is this machine worth it?',
          prompt: 'A machine costs $35,000 and saves $9,000 a year for 5 years. MARR is 10%, and the 10%, 5-year factor is 3.7908. What is the NPV in dollars? Type a loss as a negative number.',
          answer: -883,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'PV of savings = 9,000 × 3.7908.',
            'That is $34,117. Subtract the $35,000 cost, and the result is below zero.',
          ],
          solution: 'PV of savings = 9,000 × 3.7908 = $34,117. NPV = 34,117 − 35,000 = −$883. Negative, so the machine earns less than the 10% MARR. Payback is 3.9 years, which sounds fine, but it hides this.',
          after: 'Negative NPV: no. The savings are real, but they do not earn the 10% you could get elsewhere.',
        },
      },
      { say: 'If the lives differ, you cannot compare NPVs directly.' },
      { say: 'Convert each to an equivalent annual cost, or compare over a common period. And always ask what the numbers leave out.' },
      {
        note: {
          prompt: 'In your own words: what does NPV tell you, and why is it a better guide than simple payback?',
          example: 'NPV puts all the cash flows on one date at the required return. Positive means the project beats that return. Payback ignores the time value of money and anything after the payback date.',
        },
      },
      { pause: 'Questions? Compounding, the annuity factor and what MARR means are the usual stumbling points. Ask about any of them.' },
      { say: 'That is the toolkit: compound, discount, and compare by NPV. Next we put real costs into the cash flows: depreciation, running costs and taxes.' },
    ],
    recap: [
      'Money has a time value: F = P(1 + i)ⁿ moves it forward, and P = F / (1 + i)ⁿ moves it back.',
      'A stream of equal payments has a present value A × [1 − (1 + i)⁻ⁿ] / i.',
      'NPV is the present value of benefits minus costs, at the required return (MARR). Positive means accept.',
      'Compare alternatives on the same footing: the higher NPV wins over equal lives, and payback alone can mislead.',
    ],
    words: [
      { term: 'time value of money', means: 'the idea that a dollar today is worth more than a dollar later, because it can earn interest' },
      { term: 'present value', means: 'what a future sum is worth today at a given discount rate' },
      { term: 'future value', means: 'what a sum today will grow to by a later date at a given interest rate' },
      { term: 'MARR', means: 'minimum attractive rate of return: the least a project must earn to be worth doing' },
      { term: 'net present value', means: 'present value of benefits minus present value of costs' },
      { term: 'payback period', means: 'the time for savings to repay the first cost, ignoring interest' },
    ],
    homework: {
      deed: 'Compare two real purchases by their yearly cost',
      how: 'Pick a pair: an LED and an old bulb, a cheap and a durable pair of boots, or two appliances. Write the price, the yearly running cost and the life of each. Compute cost per year and the payback of the pricier one. State which you would buy and why.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr301-2',
    title: 'Costs, depreciation and taxes in decisions',
    minutes: 14,
    goals: [
      'Separate fixed, variable, sunk and opportunity costs, and find a break-even point',
      'Compute straight-line depreciation and a book value',
      'Find an after-tax cash flow, including the depreciation tax shield',
    ],
    steps: [
      {
        say: 'A project’s cash flow is not just revenue minus cost. Some costs must be ignored, and once taxes arrive, a dollar earned is not a dollar kept.',
        board: {
          title: 'Costs, Depreciation, Taxes',
          lines: [
            'Which costs belong in a decision',
            'Break-even: when revenue covers cost',
            'Depreciation: spreading a purchase over its life',
            'After-tax cash flow: what is really kept',
          ],
        },
      },
      {
        say: 'Start with the kinds of cost. Learn these names; managers use them every day.',
        board: {
          title: 'Kinds of cost',
          lines: [
            'Fixed: the same however much you make (rent, a machine)',
            'Variable: grows with each unit (material, power)',
            'Sunk: already spent, gone for good: ignore it',
            'Opportunity: the best use you gave up by choosing this',
          ],
        },
      },
      { say: 'The sunk cost rule trips up smart people. Money already spent cannot be recovered by any choice you make now, so it must not decide what you do next.' },
      {
        check: {
          ask: 'A prototype has cost $10,000 so far. Finishing it needs $8,000 more, and it would then earn $6,000. What does the clear thinking say?',
          replies: ['Finish it, so the $10,000 is not wasted', 'Stop: $8,000 more only returns $6,000', 'Finish it: $6,000 + $10,000 beats $8,000', 'Cannot decide without the $10,000'],
          right: 1,
          why: 'The $10,000 is gone either way. Looking forward, you pay $8,000 to get $6,000, a loss of $2,000. Feeling that the earlier money was wasted is the sunk cost fallacy.',
        },
      },
      {
        say: 'Fixed and variable costs give the break-even point: the units where revenue just covers cost. Each unit contributes price minus variable cost.',
        board: {
          title: 'Break-even',
          lines: [
            'Contribution per unit = price − variable cost',
            'Break-even units = fixed cost / contribution',
            'Fixed $60,000, price $50, variable cost $20',
            'Contribution = 30, so 60,000 / 30 = 2,000 units',
          ],
        },
      },
      {
        solve: {
          title: 'The break-even run',
          prompt: 'A product sells for $75. Each unit costs $45 in material and labor. The tooling costs $90,000 in fixed cost. How many units must be sold to break even?',
          answer: 3000,
          unit: 'units',
          hints: [
            'Contribution per unit = 75 − 45.',
            'Contribution is $30. Divide the $90,000 fixed cost by it.',
          ],
          solution: 'Contribution = 75 − 45 = $30 per unit. Break-even = 90,000 / 30 = 3,000 units. Every unit past that adds $30 of profit; below it the project loses money.',
          after: 'Three thousand units. Whether you can sell that many is exactly the question a manager will ask next.',
        },
      },
      { say: 'Now depreciation. A machine bought for $100,000 does not use up all its value on day one.' },
      { say: 'The accounts spread the cost over its useful life. That is depreciation.' },
      {
        say: 'The simplest method is straight line: equal amounts each year. Book value is what is left on the books after the deductions so far.',
        board: {
          title: 'Straight-line depreciation',
          lines: [
            'Annual depreciation = (cost − salvage) / life',
            'Book value = cost − depreciation so far',
            'Cost $12,000, salvage $2,000, life 5 years',
            'Depreciation = 10,000 / 5 = $2,000 a year',
            'After 2 years: book value = 12,000 − 4,000 = $8,000',
          ],
        },
      },
      { say: 'Be clear on what depreciation is. It is a bookkeeping deduction, not a cash payment.' },
      { say: 'The cash left once, on the day you bought the machine. Depreciation matters because the tax authority allows it as a deduction.' },
      {
        lab: {
          title: 'The tagged engine',
          at: 2,
          intro: 'Come to the heat engine. Kofi has hung an asset tag on it, as the university does with equipment: price, expected salvage and life.',
          steps: [
            {
              do: 'Read the asset tag',
              see: 'The tag reads: cost $18,000; expected salvage $3,000; life 5 years; straight-line depreciation. Bought two years ago.',
            },
            {
              do: 'Work out the yearly depreciation',
              ask: 'What is the yearly straight-line depreciation on this engine?',
              replies: ['$3,000', '$3,600', '$15,000'],
              right: 0,
              why: '(18,000 − 3,000) / 5 = $3,000. The $3,600 forgets the salvage value, and $15,000 is the whole depreciable amount.',
            },
            {
              do: 'Find today’s book value, two years in',
              ask: 'What is the engine’s book value after two years?',
              replies: ['$12,000', '$10,800', '$6,000'],
              right: 0,
              why: 'Cost minus two years of depreciation: 18,000 − 2 × 3,000 = $12,000. The $10,800 forgets the salvage, and $6,000 is only the depreciation so far. Book value is not what anyone would pay.',
            },
            {
              do: 'Imagine selling it today for $13,000',
              ask: 'Selling above book value gives $1,000 extra. How is that treated?',
              replies: ['It is a taxable gain', 'It is ignored', 'It lowers the next depreciation'],
              right: 0,
              why: 'The sale price above the book value is a gain, and a gain is taxed. Selling below book value would be a loss, which can reduce taxes.',
            },
          ],
          record: 'In your own words: what is the difference between depreciation and the cost of buying the engine?',
          after: 'The purchase is one cash flow on one day. Depreciation is a deduction spread over the years. Keep those two apart.',
        },
      },
      {
        say: 'In the U.S., tax depreciation often uses an accelerated schedule, MACRS, which front-loads the deductions. Copy the 5-year class.',
        board: {
          title: 'MACRS 5-year class (U.S. tax, half-year rule)',
          lines: [
            'Year 1: 20.00%    Year 2: 32.00%',
            'Year 3: 19.20%    Year 4: 11.52%',
            'Year 5: 11.52%    Year 6: 5.76%',
            'Total 100%: bigger deductions early, taxes saved sooner',
          ],
        },
      },
      {
        say: 'A tax is a share of taxable income. After-tax cash flow is the before-tax cash flow minus tax, and tax depends on depreciation. Follow the example.',
        board: {
          title: 'After-tax cash flow (25% tax rate)',
          lines: [
            'Revenue 60,000 − costs 20,000 = before-tax cash 40,000',
            'Depreciation (100,000 over 5 years) = 20,000',
            'Taxable income = 40,000 − 20,000 = 20,000',
            'Tax = 25% × 20,000 = 5,000',
            'After-tax cash flow = 40,000 − 5,000 = 35,000',
          ],
        },
      },
      { say: 'Notice the tax shield. The $20,000 of depreciation saved 25% of it, $5,000, in tax.' },
      { say: 'In the U.S. the federal corporate rate is 21 percent, and states add more. We use 25 percent to keep the arithmetic round.' },
      {
        check: {
          ask: 'A machine’s depreciation this year is $8,000 and the tax rate is 25%. How much tax does the depreciation save?',
          replies: ['$8,000', '$32,000', '$2,000', '$6,000'],
          right: 2,
          why: 'The tax shield is rate × depreciation = 0.25 × 8,000 = $2,000. Depreciation does not save its full amount, only the tax on it.',
        },
      },
      {
        solve: {
          title: 'Cash flow after tax',
          prompt: 'A machine earns $80,000 a year in revenue and costs $30,000 a year to run. It depreciates $20,000 a year, and the tax rate is 25%. What is the yearly after-tax cash flow in dollars?',
          answer: 42500,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Taxable income = 80,000 − 30,000 − 20,000 = 30,000. Tax = 25% of that.',
            'Tax is $7,500. Subtract it from the before-tax cash of $50,000, not from the taxable income.',
          ],
          solution: 'Before-tax cash = 80,000 − 30,000 = 50,000. Taxable income = 50,000 − 20,000 depreciation = 30,000. Tax = 0.25 × 30,000 = 7,500. After-tax cash flow = 50,000 − 7,500 = $42,500.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why depreciation raises a project’s after-tax cash flow even though no cash is paid for it.',
          look: ['deduction', 'taxable', 'tax', 'shield', 'cash'],
          model: 'Depreciation is deducted from income before tax is figured, so taxable income is lower and less tax is paid. No cash leaves for depreciation, so the tax saved stays as extra cash: the depreciation tax shield.',
        },
      },
      { pause: 'Questions? The order in the tax example is where most slips happen: tax is figured after depreciation, but it is paid out of the cash before it.' },
      { say: 'Costs, depreciation and tax decide how much a project really leaves you.' },
      { say: 'Next, the part of the job no spreadsheet can settle: what you owe the people it touches.' },
    ],
    recap: [
      'Fixed, variable, sunk and opportunity costs: ignore sunk costs and count what you give up. Break-even = fixed / contribution.',
      'Straight-line depreciation = (cost − salvage) / life. Book value is cost minus depreciation so far.',
      'Depreciation is a deduction, not a cash payment. MACRS is the U.S. tax schedule that front-loads it.',
      'After-tax cash flow = before-tax cash − tax, where tax = rate × (cash − depreciation). The shield is rate × depreciation.',
    ],
    words: [
      { term: 'sunk cost', means: 'money already spent that no future choice can recover, so it should not drive the decision' },
      { term: 'opportunity cost', means: 'the value of the best alternative you give up by choosing something else' },
      { term: 'break-even point', means: 'the sales volume at which revenue exactly covers all costs' },
      { term: 'depreciation', means: 'spreading an asset’s cost over its useful life as a yearly deduction' },
      { term: 'book value', means: 'an asset’s cost minus the depreciation taken so far' },
      { term: 'tax shield', means: 'the tax saved because depreciation is deductible: tax rate times depreciation' },
    ],
    homework: {
      deed: 'Compute the break-even for something someone could really sell',
      how: 'Pick a small business, such as selling baked goods or 3D-printed parts. Estimate fixed costs (tools, a table fee) and the price and variable cost per item. Compute break-even units, then ask whether that many sales is believable in a month.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr301-3',
    title: 'Ethics, codes and duty to the public',
    minutes: 14,
    goals: [
      'Name the first duty in the professional engineering codes',
      'Work through an ethics case in clear steps',
      'Describe a sound first move when a design may be unsafe',
    ],
    steps: [
      {
        say: 'Money can be computed. Some things cannot. If a bridge fails, there is no discount rate for the people hurt. That is why engineering has ethics.',
        board: {
          title: 'Ethics and the Public',
          lines: [
            'Licensing exists because the public must trust engineers',
            'Codes of ethics say what that trust requires',
            'Cases: two disasters, and how to reason about one',
            'What to do first when something looks unsafe',
          ],
        },
      },
      { say: 'Most professions have a code. Doctors have one, lawyers have one.' },
      { say: 'Engineers do too, and the public cannot check an engineer’s work, so the code is a promise.' },
      {
        say: 'In the U.S., the main code is that of the National Society of Professional Engineers. Its first canon outranks the rest.',
        board: {
          title: 'The first duty',
          lines: [
            'Hold paramount the safety, health and welfare of the public',
            'This outranks loyalty to an employer or client',
            'ASCE, ASME and IEEE put the same duty first',
            'Others: stay in your competence, be truthful, avoid deception',
          ],
        },
      },
      {
        solve: {
          title: 'The word that comes first',
          prompt: 'The NSPE code says engineers shall hold ______ the safety, health and welfare of the public. Type the one missing word.',
          answer: 'paramount',
          hints: [
            'It means above everything else, ahead of the other duties.',
            'It starts with “para” and ends in “mount”.',
          ],
          solution: 'The word is paramount: the safety, health and welfare of the public come before every other duty. Meeting a deadline or keeping a client happy never outranks it.',
          after: 'Paramount. When duties collide, that one wins.',
        },
      },
      { say: 'Why does it outrank loyalty to the employer?' },
      { say: 'Because the employer can fire you and the public cannot protect itself. The engineer is often the only one who knows.' },
      {
        check: {
          ask: 'Your manager says to certify a design you did not prepare or supervise, so the project can move on. What does the code say?',
          replies: ['Sign it: the manager is responsible', 'Sign only if the client agrees', 'Do not sign work not prepared under your direction', 'Sign and note your doubts in an email'],
          right: 2,
          why: 'A seal means “I took responsibility for this work”. Signing work not prepared under your direction is deceptive, and it breaks the code. A private email does not undo a false signature.',
        },
      },
      { say: 'Two cases. In 1981 a hotel walkway in Kansas City collapsed during a dance and 114 people died.' },
      { say: 'A change in how the rods were hung roughly doubled the load on a connection.' },
      { say: 'That change was never properly re-checked, and the engineers of record lost their licenses.' },
      { say: 'The lesson: a late change to a design is a design decision, and it needs a design review.' },
      {
        say: 'In January 1986, the shuttle Challenger broke apart after launch and seven crew died. Booster engineers had warned about cold and the seals.',
        board: {
          title: 'Challenger, 1986',
          lines: [
            'Cold weather forecast; engineers feared the booster seals',
            'They recommended not launching, then management reversed it',
            'The seal failed. Seven people died.',
            'Lesson: the data spoke, and the pressure to launch won',
          ],
        },
      },
      {
        lab: {
          title: 'The sticking valve',
          at: 0,
          intro: 'Come to the demonstration table. Priya has laid out a case: a relief valve, its test log and your manager’s note. You are the engineer.',
          steps: [
            {
              do: 'Read the test log',
              see: 'Of 20 valves tested at the rated pressure, 18 opened on time and 2 stuck. The note from Dana says: “Shipping Friday. Two in twenty is normal variation. Please sign off.”',
            },
            {
              do: 'Think about who is at risk',
              ask: 'These valves protect boilers from over-pressure. Who is exposed if a stuck valve fails?',
              replies: ['Only the company’s shareholders', 'The people who run or live near the boiler', 'Nobody, it is a spare part'],
              right: 1,
              why: 'A boiler with a stuck relief valve can rupture. The people nearby carry the risk, and they cannot inspect the valve themselves.',
            },
            {
              do: 'Check the code',
              ask: 'Which obligation comes first in the engineering codes?',
              replies: ['Loyalty to the employer', 'The safety, health and welfare of the public', 'Meeting the shipping date'],
              right: 1,
              why: 'The public’s safety is paramount. The employer’s needs and the schedule matter, but they sit below it.',
            },
            {
              do: 'Choose your first move',
              ask: 'Which is the soundest first step?',
              replies: ['Sign off and hope the 2 were flukes', 'Document the data, take it to your manager, propose more testing, and escalate if ignored', 'Post the log online tonight'],
              right: 1,
              why: 'Write down the facts, raise them through the proper channel and offer a fix. If danger remains and you are ignored, go higher, then outside. Check policy and state law.',
            },
          ],
          record: 'In your own words: what would you say to your manager, and what would you do if the answer were no?',
          after: 'Facts, the right person, a proposed fix, and a record. That sequence is how engineers do this in real life.',
        },
      },
      {
        check: {
          ask: 'Your firm’s client offers you a free vacation if you approve their supplier. What does a good engineer do?',
          replies: ['Accept it quietly', 'Accept it if the supplier is actually good', 'Decline it and tell your employer about the offer', 'Accept it, then pay for the hotel yourself'],
          right: 2,
          why: 'A gift tied to a decision is a conflict of interest, and even a fair choice would look bought. Decline it and report it, so your judgment stays clearly your own.',
        },
      },
      {
        say: 'Here is a method for any case. Copy it and try it on the next ethical question you meet.',
        board: {
          title: 'Working through a case',
          lines: [
            '1. Facts: what do we actually know?',
            '2. Who is affected, and how badly?',
            '3. Which codes and laws apply?',
            '4. What options exist, including a fix?',
            '5. Choose one you could explain to the public',
          ],
        },
      },
      { say: 'A useful test: could you explain your choice to the people it affects, or to a reporter, without flinching? If not, take a second look.' },
      {
        code: {
          title: 'The memo to your manager',
          kind: 'write',
          prompt: 'You are the engineer in the sticking valve case. Write a short, calm note to your manager, Dana. Say you cannot sign off yet, cite the test data, say why it matters for safety, and propose what to do next.',
          starter: 'Dana,\n\n',
          tests: [
            { name: 'Between 45 and 150 words', words: [45, 150] },
            { name: 'At least 3 sentences', sentences: [3, 15] },
            { name: 'Cites the test data', uses: '\\b(tests?|data|results?|log)\\b', flags: 'i' },
            { name: 'Names the safety concern', uses: 'safe', flags: 'i' },
            { name: 'Proposes a next step', uses: '\\b(propose|recommend|suggest|would like to)\\b', flags: 'i' },
            { name: 'No insults', lacks: '\\b(stupid|idiot|incompetent|moron)\\b', flags: 'i' },
          ],
          hints: [
            'Start with your position in one sentence: you cannot sign off yet.',
            'Give the number from the test (2 of 20 stuck), then say a stuck valve on a boiler is a safety risk.',
            'End with what you propose: more tests, finding the cause, and a time you can report back.',
          ],
          solution: 'Dana, I cannot sign off on shipping the relief valves yet. In our test, 2 of 20 valves stuck at the rated pressure, and a stuck valve on a boiler is a safety risk to the people who run it. I recommend we hold the shipment, test 100 more valves and find out why those two stuck. I can have a plan to you by noon tomorrow. If you disagree, I would like to take the test data to the chief engineer together.',
          review: 'The professor looks for a clear position, the specific data, the safety reason, a constructive proposal and a respectful tone.',
          after: 'Calm, specific and constructive. That is a memo a manager can say yes to.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the public’s safety outranks an engineer’s loyalty to an employer.',
          look: ['public', 'safety', 'trust', 'cannot', 'license'],
          model: 'The public cannot check an engineer’s work, so they trust the license and the code. If loyalty to an employer came first, that trust would fail. The engineer is often the only person who knows the danger, so safety must come first.',
        },
      },
      { pause: 'Questions? Cases like this have real gray areas, and it is fine to ask where the lines are. Ask now.' },
      { say: 'Ethics is not a separate subject. It is part of the design.' },
      { say: 'One last piece: how to plan a project so that the schedule, the money and the risks stay honest.' },
    ],
    recap: [
      'The first duty in the engineering codes is to hold paramount the safety, health and welfare of the public.',
      'A seal means you took responsibility. Never sign work that was not prepared under your direction.',
      'Work a case in steps: facts, who is affected, which codes, the options, and a choice you could explain publicly.',
      'When you see danger: document, tell the right person, propose a fix, escalate if ignored. Check company policy and your state’s laws.',
    ],
    words: [
      { term: 'code of ethics', means: 'a profession’s written rules for how its members must act' },
      { term: 'paramount', means: 'ranking above everything else, as the public’s safety does in engineering codes' },
      { term: 'professional engineer (PE)', means: 'a licensed engineer who may sign and seal designs; rules vary by state' },
      { term: 'conflict of interest', means: 'a personal or financial tie that could bend a professional’s judgment' },
      { term: 'whistleblowing', means: 'reporting a danger or wrongdoing after internal routes have failed' },
      { term: 'duty of care', means: 'the obligation to act as a careful professional would, to avoid harming others' },
    ],
    homework: {
      deed: 'Read a code of ethics and apply it to one case',
      how: 'Read the NSPE Code of Ethics (nspe.org, free) or your future field’s society code. Pick one real or invented dilemma, such as a deadline against a safety test, and write five lines: facts, who is affected, which canon applies, your options, your choice.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr301-4',
    title: 'Planning a project: scope, schedule and risk',
    minutes: 14,
    goals: [
      'Define scope and break a project into tasks',
      'Find the critical path and the float in a small schedule',
      'Put an expected cost on risks and choose a response',
    ],
    steps: [
      {
        say: 'Most projects do not fail on the engineering. They fail because nobody agreed what was being built, by when, or what could go wrong.',
        board: {
          title: 'Planning a Project',
          lines: [
            'Scope: exactly what will and will not be delivered',
            'Schedule: tasks, order and the critical path',
            'Risk: what could go wrong, how likely, how costly',
            'The triple constraint: scope, time, cost',
          ],
        },
      },
      { say: 'Scope comes first. It is a written statement of the deliverables and the limits.' },
      { say: 'Without it, “just one more feature” keeps arriving. That slow growth is called scope creep.' },
      {
        say: 'Break the scope into pieces small enough to estimate and assign. That list, arranged in levels, is the work breakdown structure, the WBS.',
        board: {
          title: 'A work breakdown structure',
          lines: [
            'Project: a rain-water tank for a school',
            '  1 Design: sizing, drawings, permit',
            '  2 Build: base, tank, piping',
            '  3 Test and hand over',
          ],
        },
      },
      { say: 'Each task needs an owner, a duration and an output you can point at. “Test the tank” is a task. “Make progress” is not.' },
      {
        say: 'Scope, schedule and cost pull against each other. Add features and time or money goes up. Squeeze the schedule and quality suffers.',
      },
      {
        check: {
          ask: 'Halfway through, the client asks for a bigger tank, and says the deadline and budget stay the same. What is the best response?',
          replies: ['Agree, and absorb the extra work', 'Show what the change costs in time and money, and agree on a revised scope', 'Refuse any changes', 'Agree and quietly cut testing'],
          right: 1,
          why: 'Changes are normal, but they have a price. Show the trade, then agree on a revised scope, schedule or budget. Absorbing it silently or cutting testing just moves the problem.',
        },
      },
      {
        say: 'Now the schedule. Each task has a duration and may depend on others. The longest chain of tasks sets the shortest project time: the critical path.',
        board: {
          title: 'Critical path and float',
          lines: [
            'Critical path: the longest chain from start to finish',
            'A delay on it delays the whole project, day for day',
            'Float: how late a task can run without delaying the end',
            'Tasks on the critical path have zero float',
          ],
        },
      },
      { say: 'Draw it as a network: boxes for tasks, arrows for “must finish before”. Add the durations along each route and the biggest total wins. Let’s try one.' },
      {
        lab: {
          title: 'The task cards',
          at: 0,
          intro: 'Come to the demonstration table. Priya has pinned five task cards on a board with string showing what must finish before what.',
          steps: [
            {
              do: 'Read the cards',
              see: 'A (3 days) comes first. B (4 days) and C (6 days) both follow A. D (2 days) needs both B and C. E (3 days) follows D.',
            },
            {
              do: 'Add up the upper path A, B, D, E',
              ask: 'How long is the chain A → B → D → E?',
              replies: ['10 days', '12 days', '18 days'],
              right: 1,
              why: '3 + 4 + 2 + 3 = 12 days. That is one way through, but D must wait for C as well.',
            },
            {
              do: 'Add up the lower path A, C, D, E',
              ask: 'How long is A → C → D → E, and so how long is the project?',
              replies: ['12 days', '14 days', '18 days'],
              right: 1,
              why: '3 + 6 + 2 + 3 = 14 days. D cannot start until both B and C are done, so the longer chain rules: the project takes 14 days. A, C, D and E are the critical path.',
            },
            {
              do: 'Find the float on task B',
              ask: 'B (4 days) runs beside C (6 days). How many days can B slip without delaying the project?',
              replies: ['0 days', '2 days', '6 days'],
              right: 1,
              why: 'B finishes at day 7 but D cannot start until C finishes at day 9. B has 9 − 7 = 2 days of float. A 3-day slip on B would delay the whole project by a day.',
            },
          ],
          record: 'In your own words: why does a delay on task B not matter at first, but a delay on C always does?',
          after: 'Watch the critical path. Everything else has slack, and the project’s time is the critical path’s time.',
        },
      },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'Design takes 4 days. Then Build (6 days) and Order parts (9 days) can run side by side. Test (3 days) needs both done. How many days is the shortest project?',
          answer: 16,
          unit: 'days',
          hints: [
            'Two chains run after Design: Build then Test, and Order then Test.',
            'Design + Order + Test = 4 + 9 + 3.',
          ],
          solution: 'Path 1: 4 + 6 + 3 = 13 days. Path 2: 4 + 9 + 3 = 16 days. The longer one is critical, so the project takes 16 days. Build has 3 days of float.',
          after: 'Sixteen. And ordering parts, not building, is the task to chase.',
        },
      },
      { say: 'Durations are guesses. A common technique asks for three: optimistic, most likely and pessimistic. A weighted average then gives a realistic estimate.' },
      {
        say: 'This is the PERT estimate. It weights the most likely value four times. Try it with 4, 6 and 14 days.',
        board: {
          title: 'Three-point estimate (PERT)',
          lines: [
            'Expected = (optimistic + 4 × likely + pessimistic) / 6',
            'Optimistic 4, likely 6, pessimistic 14 days',
            '= (4 + 24 + 14) / 6 = 42 / 6 = 7 days',
            'Longer than “likely”: the bad tail pulls it up',
          ],
        },
      },
      {
        check: {
          ask: 'A task is estimated at optimistic 2, most likely 5, pessimistic 8 days. What is the PERT expected duration?',
          replies: ['4 days', '5 days', '6 days', '7.5 days'],
          right: 1,
          why: '(2 + 4 × 5 + 8) / 6 = 30 / 6 = 5 days. The range is symmetric around 5, so the expected value equals the most likely one.',
        },
      },
      {
        say: 'Now risk: something that might happen and would cost you. Give each a probability and a cost, and multiply to get its expected cost.',
        board: {
          title: 'Risk register',
          lines: [
            'Risk: what could go wrong',
            'Expected cost = probability × impact',
            'Supplier late: 30% × $20,000 = $6,000',
            'Respond: avoid, reduce, transfer (insure) or accept',
            'Keep a contingency for the risks you accept',
          ],
        },
      },
      {
        solve: {
          title: 'The expected cost of two risks',
          prompt: 'Risk 1 has a 20% chance of costing $50,000. Risk 2 has a 10% chance of costing $30,000. What is the total expected cost of both, in dollars?',
          answer: 13000,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Expected cost of each is probability × impact, as a decimal.',
            '0.20 × 50,000 = 10,000 and 0.10 × 30,000 = 3,000. Add them.',
          ],
          solution: 'Risk 1: 0.20 × 50,000 = $10,000. Risk 2: 0.10 × 30,000 = $3,000. The total is $13,000, a reasonable size for a contingency reserve, though any single risk could hit far harder.',
          after: 'Thirteen thousand to set aside. It is an average; the bad day can still be worse.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the critical path, float and a risk’s expected cost, and how would each help you run a project?',
          example: 'The critical path is the longest chain, so it sets the finish date. Float is the slack on other tasks. A risk’s expected cost is probability times impact, which tells me how much contingency to hold.',
        },
      },
      { pause: 'Questions? Try building a small network from your own project, such as a group assignment, and ask me where it goes wrong.' },
      { say: 'Money, ethics and planning: that is what gets heard in the meeting. Engineers who can speak all three run the project. Take it with you.' },
    ],
    recap: [
      'Scope is a written list of what will and will not be delivered. A WBS breaks it into tasks. Scope creep is unpriced growth.',
      'The critical path is the longest chain of dependent tasks and sets the project’s shortest time. Float is slack elsewhere.',
      'A three-point estimate is (optimistic + 4 × likely + pessimistic) / 6.',
      'Expected cost of a risk is probability times impact. Respond by avoiding, reducing, transferring or accepting it.',
    ],
    words: [
      { term: 'scope', means: 'the written boundary of what a project will and will not deliver' },
      { term: 'work breakdown structure', means: 'a project split into levels of smaller tasks that can be estimated and assigned' },
      { term: 'critical path', means: 'the longest chain of dependent tasks, which sets the project’s minimum duration' },
      { term: 'float', means: 'the time a task can slip without delaying the project’s end' },
      { term: 'risk register', means: 'a list of what could go wrong, with likelihood, impact and a planned response' },
      { term: 'contingency', means: 'time or money held back for the risks you decide to accept' },
    ],
    homework: {
      deed: 'Plan a small real project with a critical path',
      how: 'Pick a project you really have, such as a paper, a party or fixing a bike. List 5 to 8 tasks with durations and what each depends on. Find the critical path and the float on the others. List two risks with a probability and a cost.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr301-5',
    title: 'Unequal lives: the equivalent annual cost',
    minutes: 14,
    goals: [
      'Turn a purchase into a cost per year with the capital recovery factor',
      'Compare two machines that last different numbers of years',
      'Check an equivalent annual cost against two quick bounds',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you NPV. This unit is practice, on messier cases. Today: two machines that last different lengths of time.',
        board: {
          title: 'ENGR 301 · Practice: Unequal Lives',
          lines: [
            'Two machines, two prices, two lives',
            'Totals over each life are not a fair comparison',
            'The fix: a cost per year, the EAC',
            'Then check the answer two quick ways',
          ],
        },
      },
      { say: 'The case: a bakery needs an air compressor. Machine A costs $9,000, lasts 5 years and costs $2,000 a year to run. The bakery’s MARR is 8%.' },
      { say: 'Machine B costs $14,000, lasts 10 years and costs $1,200 a year to run. Which is the better buy?' },
      { say: 'Do not add up each machine’s costs over its own life. B would cover ten years of baking and A only five, so the totals measure different things.' },
      {
        say: 'Turn each purchase into a yearly cost. The capital recovery factor says what yearly payment, at your MARR, pays back a dollar spent now over n years.',
        board: {
          title: 'Equivalent annual cost (EAC)',
          lines: [
            'EAC = P × CRF + yearly running cost',
            'CRF = i (1 + i)ⁿ / [(1 + i)ⁿ − 1]',
            '8%, 5 years: CRF = 0.2505',
            '8%, 10 years: CRF = 0.1490',
          ],
        },
      },
      {
        say: 'Now both machines. Follow each line, and notice that the purchase price becomes a yearly charge that includes the interest you give up.',
        board: {
          title: 'Compressor A against B at 8%',
          lines: [
            'A: 9,000 × 0.2505 = 2,254; plus 2,000 = $4,254 a year',
            'B: 14,000 × 0.1490 = 2,086; plus 1,200 = $3,286 a year',
            'B costs $968 a year less',
            'Buy B, though it costs $5,000 more today',
          ],
        },
      },
      {
        check: {
          ask: 'Machine C costs $10,000, lasts 5 years and costs $1,500 a year to run. MARR is 8% and the 5-year CRF is 0.2505. What is its EAC?',
          replies: ['About $4,005', 'About $3,500', 'About $2,505', 'About $17,500'],
          right: 0,
          why: '10,000 × 0.2505 = $2,505 for the purchase, plus $1,500 running = $4,005 a year. The $2,505 forgets the running cost, and $17,500 is a plain total.',
        },
      },
      { say: 'The EAC quietly assumes that when a machine wears out you buy the same one again at the same price.' },
      { say: 'That is the usual assumption. Say it out loud in your report, so nobody is surprised by it later.' },
      {
        say: 'Always check your own answer. The EAC must come out above two simple bounds, because interest only ever adds cost.',
        board: {
          title: 'Two quick bounds',
          lines: [
            'EAC is above running cost + price / life',
            'B: 1,200 + 14,000 / 10 = 2,600. Our EAC 3,286 is above it',
            'EAC is below running cost + the whole price',
            'If it breaks a bound, look for a slip in the factor',
          ],
        },
      },
      {
        solve: {
          title: 'Annual cost of a machine',
          prompt: 'A $20,000 machine lasts 8 years and costs $3,000 a year to run. MARR is 10% and the 8-year CRF is 0.18744. What is its EAC in dollars?',
          answer: 6749,
          tolerance: 5,
          unit: 'dollars a year',
          hints: [
            'EAC = P × CRF + running cost. Start with 20,000 × 0.18744.',
            'That is about $3,749. Now add the $3,000 a year it costs to run.',
          ],
          solution: '20,000 × 0.18744 = $3,749 a year to recover the purchase at 10%. Add $3,000 running cost: EAC = $6,749 a year. Check: above 3,000 + 20,000 / 8 = $5,500, as it should be.',
        },
      },
      {
        check: {
          ask: 'A teammate totals the costs: A is $9,000 + 5 × $2,000 = $19,000, B is $14,000 + 10 × $1,200 = $26,000. “So A.” What is wrong?',
          replies: ['Nothing; A costs less in total', 'The totals cover different spans of service', 'B should be divided by 2', 'The MARR should be added to each total'],
          right: 1,
          why: 'B serves ten years and A only five, so the totals are not like for like. Putting both on a yearly basis, with interest, is what makes them comparable.',
        },
      },
      { say: 'Offices make this mistake all the time. Totals are easy to add up, and a yearly cost takes one step more. Now see it at the wind tunnel.' },
      {
        lab: {
          title: 'Two motors on one fan',
          at: 1,
          intro: 'Come to the wind tunnel. Priya has fitted its fan with a standard motor and a premium motor on a switch, each on a watt meter.',
          steps: [
            {
              do: 'Run the standard motor',
              see: 'The meter reads 2.0 kW at the airflow the tests need. The motor hums and is warm to the touch.',
            },
            {
              do: 'Switch to the premium motor',
              see: 'Same airflow, and the meter reads 1.7 kW. The premium motor costs $450 more and, like the standard one, is rated for 10 years.',
            },
            {
              do: 'Find the yearly energy saving',
              ask: 'The tunnel runs 2,000 hours a year and power costs $0.15 per kWh. What does the premium motor save each year?',
              replies: ['$9', '$90', '$900'],
              right: 1,
              why: '0.3 kW × 2,000 h = 600 kWh. At $0.15 that is $90 a year. The other answers slip a decimal.',
            },
            {
              do: 'Turn the extra $450 into a yearly cost',
              ask: 'At 8% for 10 years the CRF is 0.1490. What does the extra $450 cost each year?',
              replies: ['About $67', 'About $45', 'About $135'],
              right: 0,
              why: '450 × 0.1490 = $67 a year. Dividing by the life, $45, ignores interest; $135 multiplies by the wrong number.',
            },
            {
              do: 'Decide',
              ask: 'The premium motor saves $90 a year and costs $67 a year. What do you do?',
              replies: ['Buy the standard one: it is cheaper today', 'Buy the premium one: it gains about $23 a year', 'Neither: $23 is too small to matter'],
              right: 1,
              why: 'Same life, so compare yearly: $90 saved against $67 of extra cost leaves $23 a year in the premium motor’s favor. A small gain is still a gain, if the numbers are sound.',
            },
          ],
          record: 'In your own words: why is a yearly cost fairer than adding up what each choice costs in total?',
          after: 'Both choices put on the same yearly footing. That is the whole trick of the EAC.',
        },
      },
      { say: 'One more rule. Need the service for a fixed time, such as a five-year contract? Then compare the options over those five years.' },
      {
        solve: {
          title: 'Two trucks, two lives',
          prompt: 'Truck 1 costs $30,000, lasts 6 years, runs $4,000 a year. Truck 2 costs $52,000, lasts 12 years, runs $2,500 a year. MARR 9%; CRFs: 6 yr 0.22292, 12 yr 0.13965. By how many dollars a year is the cheaper truck cheaper?',
          answer: 926,
          tolerance: 10,
          unit: 'dollars a year',
          hints: [
            'Find each EAC: price × CRF, plus running cost.',
            'Truck 1: 6,688 + 4,000 = 10,688. Truck 2: 7,262 + 2,500 = 9,762. Subtract.',
          ],
          solution: 'Truck 1: 30,000 × 0.22292 = 6,688; plus 4,000 = $10,688 a year. Truck 2: 52,000 × 0.13965 = 7,262; plus 2,500 = $9,762 a year. Truck 2 is cheaper by about $926 a year, despite the higher price.',
          after: 'A truck costing $22,000 more is cheaper by the year. Lives matter as much as prices.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does an equivalent annual cost mean, and when do you need one?',
          example: 'It turns a purchase into a cost per year at my required return, so two choices with different lives can be compared fairly. I need it whenever lives differ, and I state that I assume I would buy the same thing again.',
        },
      },
      { pause: 'Questions? The capital recovery factor is a formula you will mostly look up or let a spreadsheet find. Ask about any step you did not follow.' },
      { say: 'Next, a second way to judge a project, its rate of return, and how to test your numbers when you know they are not exact.' },
    ],
    recap: [
      'To compare options with different lives, convert each to an equivalent annual cost: EAC = P × CRF + yearly running cost.',
      'CRF = i(1 + i)ⁿ / [(1 + i)ⁿ − 1]; it turns a price today into a yearly charge at your MARR.',
      'Check the EAC: it must be above running cost plus price over life, and below running cost plus the whole price.',
      'The EAC assumes you would repeat the purchase. For a fixed need, compare over that period instead.',
    ],
    words: [
      { term: 'equivalent annual cost', means: 'a purchase and its running costs expressed as one yearly cost at the required return' },
      { term: 'capital recovery factor', means: 'the multiplier that turns a price today into an equal yearly charge over n years' },
      { term: 'study period', means: 'the fixed length of time you need a service, used to compare options over the same span' },
      { term: 'running cost', means: 'what an asset costs each year to operate, such as power, fuel and repairs' },
    ],
    homework: {
      deed: 'Compare two real choices with different lives by yearly cost',
      how: '1. Pick two things you might buy that last different times, such as boots, a bike lock or a phone case. 2. Write each price, life and yearly running or repair cost. 3. In a spreadsheet compute each CRF at 6% and each EAC. 4. Check it against the two bounds. 5. Write one sentence on which you would buy. Keep the sheet.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr301-6',
    title: 'Rate of return and “what if” tests',
    minutes: 14,
    goals: [
      'Find a project’s rate of return by trial and close in on it',
      'Choose between two projects with different sizes',
      'Test how far an estimate can be wrong before the answer flips',
    ],
    steps: [
      {
        say: 'Today is practice on a second yardstick, the rate of return, and on something every engineer needs: testing what happens when the numbers are wrong.',
        board: {
          title: 'ENGR 301 · Rate of Return and What-Ifs',
          lines: [
            'IRR: the return a project earns on its own',
            'Close in on it by trial',
            'IRR can mislead when you must choose between projects',
            'Sensitivity: change one number, watch the answer',
          ],
        },
      },
      { say: 'The case: a machine shop buys a $10,000 dust collector. It cuts rework and saves $3,000 a year for 5 years. The MARR is 10%.' },
      { say: 'Five payments of $3,000 look like $15,000 back on a $10,000 spend. But the dollars arrive late, so the true return is lower than it sounds.' },
      {
        say: 'The internal rate of return, IRR, is the discount rate that makes the NPV exactly zero. It is the project’s own yearly return.',
        board: {
          title: 'Internal rate of return',
          lines: [
            'IRR: the rate at which NPV = 0',
            'Accept if IRR is above the MARR',
            'There is no neat formula: try rates and close in',
            'NPV above 0 at a rate means the IRR is higher',
          ],
        },
      },
      {
        say: 'Try some rates. The 5-year factor shrinks as the rate rises, so the NPV falls. Look for the sign change.',
        board: {
          title: 'Closing in on the IRR',
          lines: [
            '12%: 3,000 × 3.6048 = 10,814; NPV = +814',
            '15%: 3,000 × 3.3522 = 10,057; NPV = +57',
            '16%: 3,000 × 3.2743 = 9,823; NPV = −177',
            'Zero is just past 15%: IRR ≈ 15.2%, above the 10% MARR',
          ],
        },
      },
      {
        check: {
          ask: 'A project’s NPV is +$400 at 10% and −$600 at 14%. Where does its IRR lie?',
          replies: ['Below 10%', 'Between 10% and 14%, nearer 10%', 'Between 10% and 14%, nearer 14%', 'Above 14%'],
          right: 1,
          why: 'The NPV crosses zero between the two rates. It is closer to zero at 10% (+400) than at 14% (−600), so the IRR is nearer 10%, about 11.6%.',
        },
      },
      { say: 'IRR is popular because a percentage is easy to say in a meeting. But it can mislead when you must pick between two projects of different size.' },
      {
        check: {
          ask: 'Project X costs $10,000, IRR 25%, NPV +$2,000. Project Y costs $50,000, IRR 18%, NPV +$9,000. MARR 10%; you can do only one. Which?',
          replies: ['X: it has the higher IRR', 'X: it costs less', 'Y: it adds the most value', 'Neither'],
          right: 2,
          why: 'Both beat the MARR, so choose by the value added: Y’s NPV is higher. A high rate on a small sum can add less than a decent rate on a big one.',
        },
      },
      { say: 'When you must choose, compare the NPVs at the MARR, or look at the extra investment: does the bigger project’s added money earn more than the MARR?' },
      {
        say: 'Now the what-if. Your savings are an estimate. Change one input at a time and see how far it can move before the answer flips.',
        board: {
          title: 'Sensitivity: dust collector at 10%',
          lines: [
            'Base: save $3,000 a year, NPV = +$1,372',
            'Savings 20% lower: $2,400, PV = 9,098, NPV = −$902',
            'Break-even saving = 10,000 / 3.7908 = $2,638',
            'The decision survives only a 12% shortfall in savings',
          ],
        },
      },
      { say: 'That break-even number is a gift to your manager. It turns “are you sure?” into “we lose only if savings fall below $2,638.”' },
      {
        solve: {
          title: 'NPV at 15%',
          prompt: 'An $8,000 plant upgrade saves $2,500 a year for 5 years. At a 15% rate the 5-year factor is 3.3522. What is the NPV at 15%, in dollars?',
          answer: 381,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'PV of savings = 2,500 × 3.3522.',
            'That is about $8,381. Subtract the $8,000 cost.',
          ],
          solution: 'PV = 2,500 × 3.3522 = $8,380.5. NPV = 8,380.5 − 8,000 = +$381. It is still positive at 15%, so the IRR is a little above 15%.',
        },
      },
      {
        solve: {
          title: 'How low can the saving go?',
          prompt: 'The same $8,000 upgrade, now judged at the 10% MARR with a 5-year factor of 3.7908. What is the smallest yearly saving that still gives an NPV of zero?',
          answer: 2110,
          tolerance: 3,
          unit: 'dollars a year',
          hints: [
            'At break-even, PV of savings equals the cost: saving × 3.7908 = 8,000.',
            'Saving = 8,000 / 3.7908.',
          ],
          solution: 'Saving × 3.7908 = 8,000, so saving = 8,000 / 3.7908 = $2,110 a year. The estimate of $2,500 can fall about 16% before the upgrade stops paying.',
          after: 'About $2,110. Your estimate of $2,500 leaves a margin, and now you know how big it is.',
        },
      },
      { say: 'Notice what you did. You did not argue about whether the estimate was right. You measured how much it matters.' },
      {
        check: {
          ask: 'You cut the estimated savings by 20% and the NPV is still positive. What does that tell you?',
          replies: ['The decision is robust to that error', 'The estimate was exactly right', 'The MARR is too low', 'The project has no risk'],
          right: 0,
          why: 'A decision that survives a pessimistic input is robust. It does not prove the estimate right and it does not remove risk, but it lets you act with more confidence.',
        },
      },
      { say: 'Which number to test first? The one you are least sure of and the one that moves the answer most. Usually that is the savings, the life or the rate.' },
      {
        explain: {
          ask: 'Explain in your own words why a project with the higher IRR is not always the better one to choose.',
          look: ['NPV', 'size', 'investment', 'extra', 'value'],
          model: 'IRR is a percentage and ignores how much money is invested. A small project can have a high rate but add less total value than a bigger one with a lower rate. When I must choose one, I compare the NPVs at the MARR or the return on the extra investment.',
        },
      },
      { pause: 'Questions? Spreadsheets find an IRR with one function. What matters is knowing what the answer means. Ask now.' },
      { say: 'Next, taxes again, on a real purchase, where the order of the arithmetic is what people get wrong.' },
    ],
    recap: [
      'The IRR is the rate that makes NPV zero. Find it by trial: positive NPV means try a higher rate. Accept if IRR beats the MARR.',
      'To choose between two projects, compare the NPVs at the MARR, not the IRRs: a high rate on a small sum can add less value.',
      'Sensitivity analysis changes one input at a time and finds the break-even value where the decision flips.',
      'Test first the numbers you are least sure of and those that move the answer most.',
    ],
    words: [
      { term: 'internal rate of return', means: 'the discount rate that makes a project’s NPV exactly zero' },
      { term: 'sensitivity analysis', means: 'changing one input at a time to see how much the result moves' },
      { term: 'break-even value', means: 'the value of an input at which the decision changes' },
      { term: 'robust', means: 'still the right choice even when the estimates turn out somewhat wrong' },
    ],
    homework: {
      deed: 'Find the break-even saving for a purchase you are considering',
      how: '1. Pick something you might buy to save money, such as an efficient bulb pack, a bike for commuting or a reusable water filter. 2. Estimate its cost, life and yearly saving. 3. In a spreadsheet find the NPV at 6%. 4. Find the saving that makes the NPV zero. 5. Write one sentence: how far off can you be?',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr301-7',
    title: 'After-tax analysis of a real purchase',
    minutes: 14,
    goals: [
      'Work an after-tax cash flow in the correct order',
      'Handle the tax effects of a MACRS year and of selling an asset',
      'Avoid the usual mistakes with depreciation and discount rates',
    ],
    steps: [
      {
        say: 'Today you do the tax arithmetic on a real purchase. The method is short. The danger is doing the steps in the wrong order.',
        board: {
          title: 'ENGR 301 · After-Tax Analysis',
          lines: [
            'Tax the profit, not the cash',
            'Depreciation is never a cash cost',
            'After-tax cash flows use the after-tax MARR',
            'Selling above book value creates a taxed gain',
          ],
        },
      },
      { say: 'The case: a print shop buys a $60,000 machine saving $25,000 a year before tax for 5 years. Tax is 25% and the after-tax MARR is 8%.' },
      { say: 'Before any arithmetic, list your inputs: price, life, yearly saving, salvage, tax rate and MARR. A missing input is the first sign of trouble.' },
      {
        say: 'Use straight line depreciation to zero salvage. Follow the order: depreciation, then taxable income, then tax, then cash.',
        board: {
          title: 'One year, in order',
          lines: [
            'Depreciation = 60,000 / 5 = 12,000',
            'Taxable income = 25,000 − 12,000 = 13,000',
            'Tax = 0.25 × 13,000 = 3,250',
            'After-tax cash flow = 25,000 − 3,250 = 21,750',
          ],
        },
      },
      { say: 'Now discount at the after-tax MARR. The 8%, 5-year factor is 3.9927. The present value is 21,750 × 3.9927 = $86,841, and the NPV is +$26,841.' },
      { say: 'Leave tax out and the same machine shows +$39,818. That would have overstated the gain by about $13,000. Tax is real money.' },
      {
        check: {
          ask: 'A machine saves $18,000 a year before tax and is depreciated $8,000 a year. The tax rate is 30%. How much tax is paid each year?',
          replies: ['$5,400', '$2,400', '$10,000', '$3,000'],
          right: 3,
          why: 'Taxable income = 18,000 − 8,000 = 10,000. Tax = 0.30 × 10,000 = $3,000. Taxing the full $18,000 gives $5,400, which ignores the deduction.',
        },
      },
      {
        say: 'Tax rules differ by country and year, and an accountant sets them. Your job is to ask for the rate and the schedule and to write down what you used.',
        board: {
          title: 'Three habits that save you',
          lines: [
            'Cash first, depreciation second: only cash is discounted',
            'Match the rate: after-tax cash, after-tax MARR',
            'Write the tax rate and schedule next to the answer',
            'Ask the accountant when the rule is not clear',
          ],
        },
      },
      {
        check: {
          ask: 'A project’s cash flows are after tax. Which discount rate goes with them?',
          replies: ['The tax rate', 'A loan’s interest rate', 'The company’s after-tax MARR', 'No rate; just add them up'],
          right: 2,
          why: 'Cash flows after tax are compared with what the company needs after tax, its after-tax MARR. Mixing a before-tax rate with after-tax flows distorts the answer.',
        },
      },
      { say: 'Tax depreciation in the U.S. usually follows MACRS. In the 5-year class the early years carry the biggest deductions, as you saw in unit one.' },
      {
        say: 'Here is the schedule again. A dollar of tax saved sooner is worth more, which is why companies like it.',
        board: {
          title: 'MACRS 5-year class, share of cost',
          lines: [
            'Year 1: 20.00%     Year 2: 32.00%',
            'Year 3: 19.20%     Year 4: 11.52%',
            'Year 5: 11.52%     Year 6: 5.76%',
            'Same total as straight line, but the shields come sooner',
          ],
        },
      },
      {
        solve: {
          title: 'A MACRS year',
          prompt: 'Equipment costing $50,000 is in the 5-year MACRS class. Year 2 depreciation is 32% of cost. The tax rate is 25%. What tax does year 2’s depreciation save, in dollars?',
          answer: 4000,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Year 2 depreciation = 0.32 × 50,000.',
            'That is $16,000. The shield is the tax rate times that.',
          ],
          solution: 'Depreciation = 0.32 × 50,000 = $16,000. Tax shield = 0.25 × 16,000 = $4,000. Faster depreciation brings the shields earlier, which raises the NPV a little.',
        },
      },
      {
        lab: {
          title: 'The tax worksheet',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a purchase worksheet half filled in, as a plant accountant would send it to you.',
          steps: [
            {
              do: 'Read the worksheet',
              see: 'A $24,000 machine, 3-year life, no salvage. Before-tax saving $9,000 a year. Tax rate 25%. After-tax MARR 8%. Straight line depreciation.',
            },
            {
              do: 'Find the taxable income',
              ask: 'Depreciation is $8,000 a year. What is the yearly taxable income?',
              replies: ['$9,000', '$1,000', '$8,000'],
              right: 1,
              why: 'Taxable income = 9,000 − 8,000 = $1,000. The saving is taxed only after the depreciation deduction.',
            },
            {
              do: 'Find the after-tax cash flow',
              ask: 'The tax is 25% of $1,000 = $250. What is the yearly after-tax cash flow?',
              replies: ['$8,750', '$9,000', '$750'],
              right: 0,
              why: 'Cash is 9,000 minus the $250 tax = $8,750. Subtracting the tax from taxable income, $750, mixes the two lines up.',
            },
            {
              do: 'Judge it',
              ask: 'The 3-year, 8% factor is 2.5771, so PV = $22,550. Payback is 2.7 years. What is the verdict?',
              replies: ['Accept: payback is under 3 years', 'Reject: NPV is about −$1,450', 'Accept: the saving is positive'],
              right: 1,
              why: 'PV of $22,550 is below the $24,000 cost, so NPV is about −$1,450. A payback under the life looks fine but ignores the 8% return the shop requires.',
            },
          ],
          record: 'In your own words: which line of the worksheet would you double-check first with the accountant, and why?',
          after: 'A neat payback and a negative NPV. A reason to run the full arithmetic every time.',
        },
      },
      { say: 'Notice what the lab showed. Payback said yes and the NPV said no. When they disagree, trust the NPV, because it counts the return you require.' },
      {
        check: {
          ask: 'You sell a machine for $15,000. Its book value is $10,000 and the tax rate is 25%. How much cash do you keep after tax?',
          replies: ['$15,000', '$13,750', '$11,250', '$10,000'],
          right: 1,
          why: 'The gain is 15,000 − 10,000 = $5,000, taxed at 25% = $1,250. You keep 15,000 − 1,250 = $13,750.',
        },
      },
      {
        solve: {
          title: 'After-tax NPV',
          prompt: 'A $40,000 machine saves $14,000 a year before tax for 4 years. Straight line to zero, tax rate 25%, after-tax MARR 10%, 4-year factor 3.1699. What is the after-tax NPV, in dollars?',
          answer: 1209,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            'Depreciation is 10,000 a year. Taxable income is 14,000 − 10,000 = 4,000, so tax is $1,000.',
            'After-tax cash is $13,000 a year. PV = 13,000 × 3.1699, then subtract 40,000.',
          ],
          solution: 'Depreciation = 10,000. Tax = 0.25 × (14,000 − 10,000) = 1,000. After-tax cash = 13,000. PV = 13,000 × 3.1699 = 41,209. NPV = 41,209 − 40,000 = +$1,209.',
          after: 'Barely positive. The kind of result where you would test the saving, as in the last lesson.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the steps of an after-tax analysis in order, and name one mistake each step helps you avoid.',
          example: 'Depreciation, taxable income, tax, then after-tax cash flow, then discount at the after-tax MARR. The order stops me from taxing the whole saving or from treating depreciation as cash.',
        },
      },
      { say: 'When a project sits this close to zero, the true tax rate or a small change in savings can flip it. That is why you test it, as in lesson six.' },
      { pause: 'Questions? Tax is where students lose points, so ask about any line you would not trust yourself to redo.' },
      { say: 'Next the schedule again, on a harder network, where float turns out to be shared and a rush job may buy less time than you hope.' },
    ],
    recap: [
      'After-tax cash flow: find depreciation, then taxable income, then tax, then cash = before-tax cash − tax.',
      'Depreciation is a deduction, never a cash cost; its value is the tax it saves: rate × depreciation.',
      'Use after-tax cash flows with the after-tax MARR. Record the tax rate and schedule you used.',
      'Selling above book value creates a taxed gain; the cash kept is the price minus the tax on the gain.',
    ],
    words: [
      { term: 'taxable income', means: 'the income that tax is figured on, after deductions such as depreciation' },
      { term: 'after-tax cash flow', means: 'the cash a project leaves after the tax on it is paid' },
      { term: 'MACRS', means: 'the depreciation schedules used for U.S. business taxes, with larger deductions in the early years' },
      { term: 'gain on sale', means: 'the selling price above book value, which is taxed' },
      { term: 'after-tax MARR', means: 'the return a company needs on its money once taxes are paid' },
    ],
    homework: {
      deed: 'Run an after-tax check on a small business idea on paper',
      how: '1. Think of a small side business that needs one purchase, such as a printer or a camera. 2. Write its cost, life, yearly saving or earnings and an assumed tax rate of 20%. 3. Fill in depreciation, taxable income, tax and after-tax cash. 4. Discount at 8%. 5. Write the NPV and whether it is robust. This is practice, not tax advice.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr301-8',
    title: 'Schedules under pressure: float and crashing',
    minutes: 14,
    goals: [
      'Run a forward and a backward pass on a seven-task network',
      'Find the float of each task and see that float is shared',
      'Judge how much time paying to rush a task really buys',
    ],
    steps: [
      {
        say: 'Today the network is bigger and the questions are harder. By the end you will know why the critical path moves when you rush a job.',
        board: {
          title: 'ENGR 301 · Schedules Under Pressure',
          lines: [
            'Forward pass: earliest start and finish',
            'Backward pass: latest start and finish',
            'Float = late start − early start',
            'Crashing: paying to shorten a task',
          ],
        },
      },
      { say: 'The case: a village pump station with seven tasks. Copy the network, with each task’s days and what it waits for.' },
      {
        say: 'Seven tasks, with their durations and predecessors.',
        board: {
          title: 'The pump station network',
          lines: [
            'A Survey 3 days: first',
            'B Design 6, after A      C Permit 10, after A',
            'D Order pump 12, after B',
            'E Foundation 5, after B and C',
            'F Install 4, after D and E       G Test 2, after F',
          ],
        },
      },
      { say: 'Forward pass: a task starts when the last of its predecessors finishes. Early finish is early start plus duration.' },
      {
        say: 'Follow the forward pass. The two tasks that wait for two others, E and F, start late; the project length falls out at the end.',
        board: {
          title: 'Forward pass',
          lines: [
            'A: 0 → 3     B: 3 → 9     C: 3 → 13',
            'D: 9 → 21',
            'E: waits for C, so 13 → 18',
            'F: waits for D, so 21 → 25     G: 25 → 27',
            'The project takes 27 days',
          ],
        },
      },
      { say: 'Backward pass: from the finish, work back to find how late each task may start without moving the end. Float is late start minus early start.' },
      {
        say: 'Follow the late times. Tasks with zero float are the critical path.',
        board: {
          title: 'Backward pass and float',
          lines: [
            'G, F, D, B, A: float 0. Critical path A-B-D-F-G',
            'F starts at 21, so E must finish by 21: late start 16',
            'E: float 16 − 13 = 3 days',
            'C must finish by 16: late start 6, float 3',
          ],
        },
      },
      {
        check: {
          ask: 'In the pump station network, how much float does task E (Foundation) have?',
          replies: ['0 days', '3 days', '5 days', '9 days'],
          right: 1,
          why: 'E starts at day 13 at the earliest and could start at day 16 without delaying F. The difference, 3 days, is its float.',
        },
      },
      { say: 'Notice that C and E sit in one chain and both show 3 days of float. It is the same 3 days. If C uses it all, E has none left.' },
      {
        check: {
          ask: 'The permit (task C) takes 5 days longer than planned. By how many days is the project late?',
          replies: ['No delay', '2 days', '5 days', '3 days'],
          right: 1,
          why: 'C now finishes at day 18, so E runs 18 → 23 and F starts at 23 instead of 21. Three of the five days were absorbed by float; two are lost.',
        },
      },
      { say: 'Now crashing: paying to shorten a task with overtime, a crew or a rush order. Only a critical task helps, until another path takes over.' },
      {
        say: 'Say the pump supplier can deliver in 9 days instead of 12 for a fee. See what the project gains.',
        board: {
          title: 'Crashing task D',
          lines: [
            'D: 12 days → 9 days',
            'A-B-D-F-G is now 3 + 6 + 9 + 4 + 2 = 24 days',
            'A-C-E-F-G is 3 + 10 + 5 + 4 + 2 = 24 days',
            'Two critical paths. Rush D further and gain nothing',
          ],
        },
      },
      {
        solve: {
          title: 'The rush job',
          prompt: 'The supplier offers delivery in 7 days instead of 12 (task D), for a fee. Using the pump station network, how many days does the whole project then take?',
          answer: 24,
          unit: 'days',
          hints: [
            'Path A-B-D-F-G becomes 3 + 6 + 7 + 4 + 2 = 22 days.',
            'Path A-C-E-F-G is still 24 days, and the longest path rules.',
          ],
          solution: 'With D at 7 days the top path is 22 days, but A-C-E-F-G is 3 + 10 + 5 + 4 + 2 = 24 days. The project takes 24 days. Cutting D from 9 to 7 days bought nothing.',
          after: 'Twenty-four. The extra fee for the last two days would have been wasted.',
        },
      },
      {
        lab: {
          title: 'The tunnel test plan',
          at: 1,
          intro: 'Come to the wind tunnel. Kofi has pinned a plan for a test campaign: build a wing model, calibrate the tunnel, run tests, write the report.',
          steps: [
            {
              do: 'Read the plan',
              see: 'Build model: 5 days. Calibrate tunnel: 3 days. Both can start at once. Run tests: 4 days, needing both. Write report: 3 days.',
            },
            {
              do: 'Find the project length',
              ask: 'What is the shortest time for the whole campaign?',
              replies: ['10 days', '12 days', '15 days'],
              right: 1,
              why: 'Building (5 days) is the longer of the two starting tasks. 5 + 4 + 3 = 12 days. Adding all four, 15, ignores that two tasks overlap.',
            },
            {
              do: 'Find the float of calibration',
              ask: 'How many days can the calibration slip without delaying the campaign?',
              replies: ['0 days', '2 days', '3 days'],
              right: 1,
              why: 'Calibration ends at day 3, but tests cannot start until day 5. It has 5 − 3 = 2 days of float.',
            },
            {
              do: 'Add a helper to the build',
              ask: 'A helper cuts the build from 5 days to 3. How many days does the campaign save?',
              replies: ['2 days', '3 days', '5 days'],
              right: 0,
              why: 'Both starting tasks now take 3 days, so tests start at day 3 instead of 5. The campaign saves 2 days: 10 instead of 12. More help gains nothing.',
            },
          ],
          record: 'In your own words: why did the helper save 2 days and not the 3 days of building time they took out?',
          after: 'The calibration became critical too. That is how a critical path moves.',
        },
      },
      {
        solve: {
          title: 'The latest start',
          prompt: 'In the pump station network, what is the latest day task C (Permit) can start without delaying the project? Count days from the start.',
          answer: 6,
          unit: 'days',
          hints: [
            'C must finish before E starts at day 16, and C takes 10 days.',
            'Latest start = 16 − 10.',
          ],
          solution: 'E must start by day 16 (it takes 5 days and F starts at 21). So C must finish by 16. With 10 days of work, the latest start is 16 − 10 = day 6. C could start at 3, giving 3 days of float.',
        },
      },
      { say: 'Real schedules are drawn as bars on a Gantt chart, in a spreadsheet or in a tool like Microsoft Project. The reasoning is what you just did.' },
      {
        note: {
          prompt: 'In your own words: how do the forward and backward passes give you float, and why does rushing a non-critical task do nothing?',
          example: 'The forward pass gives earliest starts and the project length; the backward pass gives latest starts. Float is the difference. A non-critical task already has slack, so shortening it cannot shorten the project.',
        },
      },
      { pause: 'Questions? The shared float of tasks in one chain is the idea that surprises people. Ask if it is still unclear.' },
      { say: 'Practice is done. In the next unit you do the work as people paid to do it: a client, a quote, a code of ethics and a status report.' },
    ],
    recap: [
      'Forward pass: a task starts when its last predecessor finishes. Backward pass works back from the end. Float = late start − early start.',
      'Tasks with zero float are the critical path. Float in one chain of tasks is shared, not owned by each task.',
      'Crashing helps only on the critical path, and only until another path becomes critical.',
      'Check a crash: recompute every path, because the longest one rules.',
    ],
    words: [
      { term: 'forward pass', means: 'working through a network from the start to find each task’s earliest start and finish' },
      { term: 'backward pass', means: 'working back from the end to find each task’s latest start and finish' },
      { term: 'crashing', means: 'paying extra to shorten a task, for example with overtime or a rush order' },
      { term: 'Gantt chart', means: 'a bar chart of tasks against time, used to show and track a schedule' },
    ],
    homework: {
      deed: 'Draw a task network for a real job and find its float',
      how: '1. Pick something you will really do, such as moving rooms, a group project or cooking a holiday dinner. 2. List at least 6 tasks with durations and what each waits for. 3. Do the forward pass and find the project length. 4. Do the backward pass and mark the float. 5. Photograph the page and note one task you could rush and one you should not.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr301-9',
    title: 'The job: repair or replace, in a spreadsheet',
    minutes: 14,
    goals: [
      'Gather the facts a client decision needs before computing anything',
      'Build the comparison in a spreadsheet with PMT and NPV',
      'Hand the result to a client as a short, clear recommendation',
    ],
    steps: [
      {
        say: 'Welcome to unit three. You now work as people paid to do this work do it. Today you have a client, a quote, a spreadsheet and a deadline.',
        board: {
          title: 'ENGR 301 · On the Job: Repair or Replace',
          lines: [
            'A client, a quote and a Friday deadline',
            'Facts first, then the spreadsheet',
            'PMT and NPV, the two functions you will use',
            'The result goes back as a short email',
          ],
        },
      },
      { say: 'The case: Rosa runs a small bakery. Her oven needs a $2,500 repair that should last 4 years. A new oven costs $12,000. She wants a recommendation.' },
      {
        say: 'Good engineers ask before they compute. Some of what you need is on paper, some only Rosa knows.',
        board: {
          title: 'Get the facts first',
          lines: [
            'The quote: price, what is included, warranty, delivery',
            'Her gas bills: the real rate and her real use',
            'Written assumptions: life of each option, hours of use',
            'Ask her: what return does spare money earn for you?',
            'Her answer: 10%, so that is the MARR',
          ],
        },
      },
      { say: 'A quote is a document and the bills are data. Writing your assumptions down lets Rosa check your work, and lets you check it again next year.' },
      {
        say: 'Now the sheet. One row per option, inputs in their own cells, and formulas that point to the cells instead of typed numbers.',
        board: {
          title: 'The spreadsheet layout',
          lines: [
            'Inputs: price, life, yearly gas, rate, each in a cell',
            'Yearly purchase charge: =PMT(rate, life, −price)',
            'Yearly cost = that charge + yearly gas',
            'Never type a number inside a formula: change the cell',
          ],
        },
      },
      { say: 'PMT is the capital recovery factor done for you. Give it the price as a negative number and it returns the yearly charge. Google Sheets has it too.' },
      { say: 'One trap: =NPV(rate, range) treats the first value as one year away. A cash flow at time zero goes outside the function, added on.' },
      { say: 'Click each cell and read its formula. A formula that points at the wrong row is among the most common spreadsheet errors, and it never warns you.' },
      {
        check: {
          ask: 'Cash at time 0 is in B1, and years 1 to 5 are in B2:B6. Which formula gives the NPV at 10%?',
          replies: ['=NPV(0.10, B1:B6)', '=NPV(0.10, B2:B6) + B1', '=NPV(0.10, B2:B6)', '=B1 + SUM(B2:B6)'],
          right: 1,
          why: 'NPV discounts every value in its range by at least one year, so time zero must sit outside it and be added. A plain sum ignores interest.',
        },
      },
      {
        lab: {
          title: 'Rosa’s oven in the sheet',
          at: 0,
          intro: 'Come to the demonstration table. Priya has Rosa’s dealer quote and a laptop with the sheet half built.',
          steps: [
            {
              do: 'Read the quote and her bills',
              see: 'New oven: $12,000 installed, 10-year life. Repair: $2,500, good for 4 more years. Her gas for the old oven is $3,200 a year; the dealer’s sheet puts the new one at $1,700.',
            },
            {
              do: 'Pick the formula for the new oven’s charge',
              ask: 'Which formula gives the yearly charge of the $12,000 purchase over 10 years at 10%?',
              replies: ['=PMT(0.10, 10, −12000)', '=12000 / 10', '=NPV(0.10, 12000)'],
              right: 0,
              why: 'PMT with a negative price returns the yearly charge including interest. Dividing by the life ignores interest, and NPV of one value just discounts it one year.',
            },
            {
              do: 'Read the new oven’s yearly cost',
              see: 'The cell shows $1,953. Adding the $1,700 of gas makes the new oven $3,653 a year.',
            },
            {
              do: 'Work the repair the same way',
              ask: 'The repair’s PMT is $789 a year. Adding $3,200 of gas, what is its yearly cost?',
              replies: ['$3,989', '$2,500', '$789'],
              right: 0,
              why: '789 + 3,200 = $3,989 a year. The $789 leaves out the gas, and $2,500 is the repair price, not a yearly cost.',
            },
            {
              do: 'Compare',
              ask: 'Which option is cheaper per year, and by about how much?',
              replies: ['The repair, by about $336', 'The new oven, by about $336', 'They are equal'],
              right: 1,
              why: '3,989 − 3,653 = $336 a year in the new oven’s favor. The repair is cheaper to start but costs more every year after.',
            },
          ],
          record: 'In your own words: which of Rosa’s numbers would you most want to double-check, and how?',
          after: 'The new oven wins, on stated assumptions. State them every time.',
        },
      },
      { say: 'Notice that the new oven wins by $336 a year only because of the gas figures and the lives. Those assumptions are part of your answer, not a footnote.' },
      {
        check: {
          ask: 'Rosa says gas prices may climb. What is the best way to handle it in your work?',
          replies: ['Nothing; the answer is final', 'Choose the repair to be safe', 'Raise both gas inputs together and see if the ranking holds', 'Delete the gas lines'],
          right: 2,
          why: 'Test it. Higher gas prices hurt the oven that burns more gas, so the new oven’s lead should grow. Showing that makes your advice stronger.',
        },
      },
      {
        solve: {
          title: 'A third option for Rosa',
          prompt: 'Rosa finds a used oven: $6,000, lasts 6 years, gas $2,400 a year. MARR is 10% and the 6-year CRF is 0.22961. What is its yearly cost in dollars?',
          answer: 3778,
          tolerance: 3,
          unit: 'dollars a year',
          hints: [
            'Yearly charge = 6,000 × 0.22961.',
            'That is about $1,378. Add the $2,400 of gas.',
          ],
          solution: '6,000 × 0.22961 = $1,378 a year for the purchase, plus $2,400 gas = $3,778 a year. That is $125 more than the new oven’s $3,653, so the used one does not win.',
        },
      },
      { say: 'Why look at the used oven at all? A client who sees only two choices wonders what you left out. Show the options you rejected, and why.' },
      {
        say: 'The result goes back to the client as a short email. The recommendation comes first, because a busy owner reads the top and acts on it.',
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: the decision, in a few words',
            'Line one: what to do',
            'Why: the yearly cost of each option',
            'Assumptions: lives, rate, gas, and where they came from',
            'Ask: what you need from her, and by when',
          ],
        },
      },
      {
        solve: {
          title: 'Where the repair would tie',
          prompt: 'The new oven costs $3,653 a year. The repair’s yearly purchase charge is $789. How low would the old oven’s yearly gas cost have to be for the repair to tie with the new one?',
          answer: 2864,
          tolerance: 3,
          unit: 'dollars a year',
          hints: [
            'At a tie, 789 + gas = 3,653.',
            'Gas = 3,653 − 789.',
          ],
          solution: 'At a tie, 789 + gas = 3,653, so gas = $2,864 a year. Her bills say $3,200, well above that, so the new oven stays ahead. This break-even figure goes in the email.',
          after: 'About $2,864. If a gas bill ever came in lower than that, she should ask you again.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what goes in a recommendation email to a client, and why does the recommendation come first?',
          example: 'The decision first, then the yearly cost of each option, the assumptions behind them, and what I need from her. A busy owner reads the top, and the rest lets her check me.',
        },
      },
      { pause: 'Questions? Spreadsheets look easy until a formula points at the wrong cell. Ask about anything you would want checked before you send it.' },
      { say: 'Next, a different kind of case. Not a number but a signature, and a client who wants you to sign something you cannot.' },
    ],
    recap: [
      'Get the facts first: the quote, the real bills, written assumptions, and the client’s own required return.',
      'In a sheet, keep inputs in cells. PMT gives the yearly charge of a purchase; NPV leaves time zero outside the function.',
      'State your assumptions and test the ones that could change the ranking, such as the price of fuel.',
      'Hand it over as a short email: the recommendation first, the numbers, the assumptions, and what you need.',
    ],
    words: [
      { term: 'quote', means: 'a supplier’s written price for specified goods or work' },
      { term: 'assumption', means: 'something you take as true to do the calculation, which you must write down' },
      { term: 'PMT', means: 'the spreadsheet function that returns the equal yearly or monthly payment for a sum over a period' },
      { term: 'handoff', means: 'the summary you give the person who will act on your analysis' },
    ],
    homework: {
      deed: 'Compare repair and replace for something real, and send the result',
      how: '1. Pick something you or a family member own that is wearing out: a bike, a phone, a laptop. 2. Find a repair quote and a replacement price, with each life. 3. Build a sheet with PMT at 6%. 4. Write a four-line email: the recommendation, the yearly costs, your assumptions, one question. 5. Send it to the owner or to yourself.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr301-10',
    title: 'The job: a client asks you to sign',
    minutes: 14,
    goals: [
      'Work a realistic ethics case with the five-step method',
      'Decline a request in a way that offers options',
      'Keep good records so that your decision can be explained',
    ],
    steps: [
      {
        say: 'In lesson three you met the codes. Today you meet a client. Ethics at work is rarely dramatic. It is a polite person asking you for a small favor.',
        board: {
          title: 'ENGR 301 · On the Job: The Request to Sign',
          lines: [
            'A client wants a number you cannot support',
            'The five-step method, used in practice',
            'Declining without burning the relationship',
            'Records: your protection and your client’s',
          ],
        },
      },
      { say: 'The case: you are a licensed engineer at a small structural firm. Mr. Park owns a restaurant and wants his rooftop patio certified for 60 guests.' },
      { say: 'Your check shows the beams carry 40 guests safely. Mr. Park says another engineer told him 60 was fine, and that more work for your firm may follow.' },
      {
        say: 'Use the five steps from unit one. Start with the facts, and be strict about what counts as one.',
        board: {
          title: 'Working the case, in order',
          lines: [
            '1. Facts: what do we actually know?',
            '2. Who is affected, and how badly?',
            '3. Which codes and laws apply?',
            '4. What options exist, including a fix?',
            '5. Choose one you could explain to the public',
          ],
        },
      },
      { say: 'Your calculation is a fact. What the other engineer said is a claim you have not seen. Mr. Park’s motive is a guess, so leave it out of your notes.' },
      {
        say: 'Next the rules. These parts of the NSPE code come up most often at work.',
        board: {
          title: 'Parts of the code you will use',
          lines: [
            'Public safety, health and welfare come first',
            'Work only in the areas where you are competent',
            'Speak truthfully and objectively',
            'Keep a client’s facts private unless law or the code requires',
            'Overruled where life is at risk: tell client and authority',
          ],
        },
      },
      { say: 'Your seal claims you did or directed the work and stand behind it. In the U.S. each state makes its own licensing rules, so check your board.' },
      {
        check: {
          ask: 'What is the best first reply to Mr. Park?',
          replies: [
            'I will sign if you take responsibility',
            'I cannot certify 60 on my numbers; I can certify 40 or design a stronger deck',
            'I will phone the city tonight',
            'I will certify 50 as a compromise',
          ],
          right: 1,
          why: 'State the fact, say what you can do and offer a way forward. Taking the matter outside before talking to him skips a step, and a compromise number is not a safe number.',
        },
      },
      { say: 'A compromise does not work on physics. If 40 is the limit, 50 is not halfway to safe. Offer options that change the structure, never the number.' },
      {
        lab: {
          title: 'The patio case file',
          at: 0,
          intro: 'Come to the demonstration table. Priya has laid the patio file out: your calculation, Mr. Park’s email and the permit drawings.',
          steps: [
            {
              do: 'Read Mr. Park’s email',
              see: 'It says: “My other engineer says 60 is fine. Please sign the letter today. There is more work coming your way if this goes smoothly.” Your calculation sheet says: beams safe to 40 guests.',
            },
            {
              do: 'Sort the facts',
              ask: 'Which of these is a fact, not a claim or a guess?',
              replies: ['The other engineer said 60 is fine', 'Your calculation shows the beams safe to 40 guests', 'Mr. Park is acting in bad faith'],
              right: 1,
              why: 'Your own calculation is evidence you can show. The other engineer’s view is a report you have not checked, and bad faith is a guess about a person’s mind.',
            },
            {
              do: 'Think about who is at risk',
              ask: 'If the sign says 60, who carries the risk of a failure?',
              replies: ['Mr. Park alone', 'The guests and staff on the patio', 'Only the firm'],
              right: 1,
              why: 'The people standing on the deck bear the harm, and they cannot inspect the beams. That is exactly the public the code puts first.',
            },
            {
              do: 'Read what your seal would say',
              ask: 'What would your seal on the 60-guest letter claim?',
              replies: ['That Mr. Park agrees', 'That you did or directed the work and stand behind it', 'That the permit has been paid'],
              right: 1,
              why: 'A seal is a promise of responsibility. Sealing a number you cannot support is a false statement, whoever else agrees with it.',
            },
            {
              do: 'Choose a reply',
              ask: 'Which reply would you be content to explain to anyone?',
              replies: ['Sign it: another engineer agrees', 'Decline 60; offer 40 now or a design that adds beams', 'Sign for 50 as a compromise'],
              right: 1,
              why: 'It states the fact, protects the public and still helps the client. The other two put a signature on something you do not believe.',
            },
          ],
          record: 'In your own words: what would you say aloud if Mr. Park pushed back and said he would find another firm?',
          after: 'Fact, risk, responsibility and an offer. That is a reply you can defend at any table.',
        },
      },
      { say: 'Notice that you wrote everything down. A dated note to file, with what was said and sent, is your best friend if the matter is ever questioned.' },
      {
        check: {
          ask: 'Mr. Park also asks you to approve the patio’s electrical wiring. You are a structural engineer. What do you do?',
          replies: [
            'Approve it if the contractor is experienced',
            'Review it quickly; wiring is simple',
            'Comment only on the structure and tell him to hire a qualified electrical engineer',
            'Approve it with a note saying “not checked”',
          ],
          right: 2,
          why: 'The code asks you to work only in areas of competence. Pointing him to the right professional is helpful, and signing for what you cannot judge is not.',
        },
      },
      { say: 'If he goes ahead anyway, your duty does not end. Tell your supervisor, then follow your firm’s policy and your state’s rules.' },
      {
        say: 'Now write the reply. Say what you can do, not only what you cannot, and put it in writing.',
        board: {
          title: 'A reply that keeps the relationship',
          lines: [
            'Thank him and show you understand what he wants',
            'State the fact: beams safe to 40 guests',
            'Offer options: post 40 now, or add beams for more',
            'Stay polite, and put it in writing',
          ],
        },
      },
      {
        code: {
          title: 'The reply to Mr. Park',
          kind: 'write',
          prompt: 'Write a short, polite letter to Mr. Park. Say you cannot certify 60 guests, give the 40-guest result and the safety reason, and offer at least one way forward.',
          starter: 'Dear Mr. Park,\n\n',
          tests: [
            { name: 'Between 55 and 160 words', words: [55, 160] },
            { name: 'At least 3 sentences', sentences: [3, 14] },
            { name: 'Gives the 40-guest result', uses: '\\b40\\b' },
            { name: 'Names the safety reason', uses: 'safe', flags: 'i' },
            { name: 'Offers a way forward', uses: '\\b(option|options|strengthen|reinforce|add|design|alternative)\\b', flags: 'i' },
            { name: 'Polite', uses: '\\b(thank|understand|appreciate)\\b', flags: 'i' },
            { name: 'No insults', lacks: '\\b(stupid|idiot|liar|greedy)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks and one sentence showing you understand he wants 60 guests.',
            'Give the fact: your calculation shows the beams safe for 40, so you cannot certify 60.',
            'Close with an option: certify 40 now, or design extra beams, and ask him to call you.',
          ],
          solution: 'Dear Mr. Park,\n\nThank you for sending the patio plans. I understand you want to seat 60 guests. My calculation shows the beams carry 40 guests safely, so I cannot certify a capacity of 60. I can certify 40 today, and I can design extra beams so the patio could carry more later. Please call me on Monday so we can choose an option together.',
          review: 'The professor looks for thanks, the specific 40-guest result, the safety reason, a real alternative and a respectful, written tone.',
          after: 'Clear, kind and firm. Clients often come back to an engineer who tells them no this way.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a good engineer offers an alternative when refusing to certify something.',
          look: ['alternative', 'options', 'client', 'safe', 'relationship'],
          model: 'Refusing alone leaves the client stuck. An alternative, such as certifying 40 or adding beams, keeps the work moving in a safe way and keeps the trust. The answer to the unsafe request is still no.',
        },
      },
      { pause: 'Questions? Real cases are murkier than this one, and it is fine to ask where the lines are. Ask now.' },
      { say: 'Next the work after the decision: keeping a project on track once it is under way, and what to do when the client changes the job.' },
    ],
    recap: [
      'Work a request with the five steps: facts, who is affected, the codes, the options, and a choice you could explain.',
      'A seal promises you did or directed the work. Never seal a number you cannot support, even if another engineer agrees.',
      'Refuse with options: state the fact, offer a safe way forward, and put it in writing.',
      'Keep dated notes to file. If a client goes ahead anyway, tell your supervisor and follow policy and your state’s rules.',
    ],
    words: [
      { term: 'seal', means: 'the stamp of a licensed engineer on a document, a promise of responsibility for the work' },
      { term: 'competence', means: 'the areas of work where your training and experience qualify you to judge' },
      { term: 'note to file', means: 'a dated written record of what was said, decided and sent' },
      { term: 'engineer of record', means: 'the licensed engineer who takes legal responsibility for a design' },
      { term: 'state licensing board', means: 'the state body that licenses engineers and sets rules for their work' },
    ],
    homework: {
      deed: 'Work a real ethics case with the five steps, then write the reply',
      how: '1. Read the NSPE Code of Ethics. 2. Search for an NSPE Board of Ethical Review case, or choose a news story about an engineering decision. 3. Write the five steps in five lines. 4. Draft a short, polite reply you would send. 5. Keep the page. This is practice; for a real dilemma, ask a licensed engineer.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr301-11',
    title: 'The job: tracking cost and schedule',
    minutes: 14,
    goals: [
      'Compute earned value, CPI and SPI for a project at a point in time',
      'Forecast the final cost if the trend continues',
      'Handle a client’s change with a signed change order and a plain status report',
    ],
    steps: [
      {
        say: 'A plan is a promise. Tracking tells you early whether you are keeping it. Today: earned value, change orders and the weekly status report.',
        board: {
          title: 'ENGR 301 · On the Job: Tracking a Project',
          lines: [
            'Earned value: are we ahead, on time, over budget?',
            'A forecast, not a guess',
            'Change orders: the client changes the job',
            'The status report that people actually read',
          ],
        },
      },
      { say: 'The case: the school’s rain-water tank from unit one. Budget $50,000, twelve weeks. It is the end of week 6 and the principal wants a report.' },
      {
        say: 'Three numbers describe a project at any date. Be careful with the middle one: it is the value of work done, not money spent.',
        board: {
          title: 'The three numbers',
          lines: [
            'PV, planned value: budget for the work planned by now',
            'EV, earned value: budget for the work actually done',
            'AC, actual cost: what has really been spent',
            'CV = EV − AC (cost)      SV = EV − PV (schedule)',
            'CPI = EV / AC             SPI = EV / PV',
          ],
        },
      },
      {
        say: 'The plan said 40% done by week 6. In fact 30% is done and $18,000 is spent. Work the numbers.',
        board: {
          title: 'Tank project, end of week 6',
          lines: [
            'PV = 40% × 50,000 = $20,000',
            'EV = 30% × 50,000 = $15,000',
            'AC = $18,000',
            'CPI = 15,000 / 18,000 = 0.83      SPI = 15,000 / 20,000 = 0.75',
          ],
        },
      },
      { say: 'An index of 1.0 means on plan. Below 1 means bad news: CPI under 1 is over budget for the work done, SPI under 1 is behind schedule.' },
      {
        check: {
          ask: 'A project has EV $12,000 and AC $15,000. What is its CPI, and what does it mean?',
          replies: ['0.80: it is over budget for the work done', '1.25: it is under budget', '0.80: it is behind schedule', '1.25: it is ahead'],
          right: 0,
          why: 'CPI = EV / AC = 12,000 / 15,000 = 0.80. Below 1 means each dollar spent earned only 80 cents of planned work. It says nothing about schedule; that is the SPI.',
        },
      },
      { say: 'SPI works the same way for time. Under 1, less work is done than planned by now, and the end date is at risk.' },
      {
        solve: {
          title: 'How far behind?',
          prompt: 'A project has a budget of $80,000. By week 8 the plan says 50% of the work should be done; in fact 45% is done. What is the SPI? Give a decimal.',
          answer: 0.9,
          tolerance: 0.01,
          hints: [
            'PV = 0.50 × 80,000 = 40,000 and EV = 0.45 × 80,000 = 36,000.',
            'SPI = EV / PV = 36,000 / 40,000.',
          ],
          solution: 'PV = 0.50 × 80,000 = $40,000. EV = 0.45 × 80,000 = $36,000. SPI = 36,000 / 40,000 = 0.90. The project has done 90 cents of work for every dollar planned.',
        },
      },
      { say: 'A forecast: if the project keeps spending at the same efficiency, the final cost is the budget divided by the CPI. Say “if the trend continues”.' },
      {
        check: {
          ask: 'The tank budget is $50,000 and the CPI is 0.83. If the trend continues, about what will it cost in the end?',
          replies: ['About $41,500', 'About $50,000', 'About $60,000', 'About $68,000'],
          right: 2,
          why: 'Forecast = budget / CPI = 50,000 / 0.83 ≈ $60,000: $10,000 over. Dividing the wrong way gives $41,500, which would be under budget.',
        },
      },
      { say: 'A forecast is a warning, not a verdict. It assumes nothing changes, and your job is to change something if you dislike the number.' },
      {
        lab: {
          title: 'The tunnel test tracker',
          at: 1,
          intro: 'Come to the wind tunnel. Kofi keeps a tracker for his wing test campaign: 40 runs budgeted at $400 each. He asks you to read it.',
          steps: [
            {
              do: 'Read the tracker',
              see: 'Today the plan called for 20 runs done. 15 are done. $7,500 has been spent so far. Budget per run: $400.',
            },
            {
              do: 'Find the earned value',
              ask: 'What is the earned value: the budget for the runs actually done?',
              replies: ['$6,000', '$7,500', '$8,000'],
              right: 0,
              why: '15 runs × $400 = $6,000. The $7,500 is what was spent, and $8,000 is what the plan called for by now.',
            },
            {
              do: 'Find the schedule index',
              ask: 'Planned value is 20 × $400 = $8,000. What is the SPI?',
              replies: ['0.80', '0.75', '1.33'],
              right: 1,
              why: 'SPI = EV / PV = 6,000 / 8,000 = 0.75. The campaign is at three quarters of the planned pace.',
            },
            {
              do: 'Find the cost index',
              ask: 'Spent $7,500 for $6,000 of work. What is the CPI?',
              replies: ['1.25', '0.75', '0.80'],
              right: 2,
              why: 'CPI = EV / AC = 6,000 / 7,500 = 0.80. Each dollar spent has bought 80 cents of work.',
            },
            {
              do: 'Say it to the professor',
              ask: 'What is the plain-language verdict?',
              replies: ['Ahead of schedule and under budget', 'Behind schedule and over budget', 'On time but over budget'],
              right: 1,
              why: 'Both indexes are below 1. The campaign is late and costs more per run than planned. The next step is finding out why.',
            },
          ],
          record: 'In your own words: what question would you ask Kofi first, now that you know the indexes?',
          after: 'The numbers tell you that something is wrong. Only a conversation tells you what.',
        },
      },
      {
        say: 'Now the change. Midway, the principal asks for a second tank. Handle it with a change order, a short form signed before any work begins.',
        board: {
          title: 'A change order',
          lines: [
            'What changes, in words and drawings',
            'What it adds to the cost and to the schedule',
            'Who approves it, and the signed date',
            'No work on the change until it is signed',
          ],
        },
      },
      {
        check: {
          ask: 'The principal asks for a second tank and work starts before anyone signs. What is the main risk to you?',
          replies: ['None; the client is friendly', 'You may not be paid or credited for the added work', 'The project finishes early', 'The CPI rises'],
          right: 1,
          why: 'Without a signed change order you cannot prove what was agreed. Friendly clients forget, and budgets change. Sign first, then build.',
        },
      },
      { say: 'Say it plainly to clients: the change is fine, here is its cost and what it adds to the time. Most clients respect that.' },
      {
        say: 'Last, the status report. Short, regular and honest, with a color for each of cost, schedule and risk.',
        board: {
          title: 'A weekly status report',
          lines: [
            'Green on track, amber at risk, red needs a decision',
            'Cost: CPI and the forecast. Schedule: SPI and next dates',
            'Top two risks and what is being done',
            'The one decision you need, and from whom',
          ],
        },
      },
      {
        solve: {
          title: 'The forecast',
          prompt: 'A project has a budget of $90,000, an earned value of $30,000 and an actual cost of $40,000. If the trend continues, what will it cost in total? Use budget / CPI.',
          answer: 120000,
          tolerance: 10,
          unit: 'dollars',
          hints: [
            'CPI = EV / AC = 30,000 / 40,000.',
            'CPI is 0.75. Forecast = 90,000 / 0.75.',
          ],
          solution: 'CPI = 30,000 / 40,000 = 0.75. Forecast = 90,000 / 0.75 = $120,000: $30,000 over budget unless something changes. This number, and the cause, go at the top of the report.',
          after: 'A third over, caught early. That is the point of tracking.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do CPI and SPI each tell you, and what do you do when one is below 1?',
          example: 'CPI says how much work each dollar bought, SPI how much of the planned work is done. Below 1 means over budget or behind. I find the cause, forecast the result and tell the client what I propose.',
        },
      },
      { pause: 'Questions? Earned value confuses people because value is not spending. Ask now about any of the three numbers.' },
      { say: 'You have tracked, forecast and reported. Last in this unit: deciding under risk, and writing it so a manager can say yes.' },
    ],
    recap: [
      'PV is the budget for planned work, EV for work done, AC the money spent. CPI = EV / AC and SPI = EV / PV; below 1 is bad news.',
      'If the trend continues, the final cost is the budget divided by the CPI.',
      'Changes need a change order signed before work starts: what changes, the cost, the time and who approved.',
      'A status report is short and regular: colors, the two indexes, the top risks and the decision you need.',
    ],
    words: [
      { term: 'earned value', means: 'the budgeted cost of the work actually completed so far' },
      { term: 'cost performance index', means: 'earned value divided by actual cost; below 1 means over budget' },
      { term: 'schedule performance index', means: 'earned value divided by planned value; below 1 means behind' },
      { term: 'change order', means: 'a signed form recording a change to the work, its cost and its time' },
      { term: 'status report', means: 'a short regular report on cost, schedule, risks and decisions needed' },
    ],
    homework: {
      deed: 'Track a small real project with planned and actual, and compute SPI',
      how: '1. Pick something you are doing over four weeks, such as a course or a fitness plan. 2. Measure the budget in hours and plan how much will be done each week. 3. At the end of week 2 write the percent done and hours spent. 4. Compute PV, EV, AC, SPI and CPI. 5. Write a three-line status report with a color.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr301-12',
    title: 'The job: risk, safety and the decision memo',
    minutes: 14,
    goals: [
      'Score a hazard and choose the strongest kind of fix',
      'Use a failure-mode score to rank problems, with its limits',
      'Write a one-page decision memo with the recommendation first',
    ],
    steps: [
      {
        say: 'Managers need yes or no, with reasons they can trust. Today you learn how safety engineers rank risks and how to write the decision down.',
        board: {
          title: 'ENGR 301 · On the Job: Risk and the Memo',
          lines: [
            'Scoring a hazard: likelihood times consequence',
            'The hierarchy of controls: strongest fix first',
            'FMEA: ranking ways things fail',
            'The decision memo',
          ],
        },
      },
      { say: 'The case: Ms. Okoye runs a food plant. Operators prop open a packaging line guard to clear jams. Replace it with an interlocked one for $18,000?' },
      {
        say: 'Start by scoring the hazard on two scales. Companies set their own lines, but the method is the same everywhere.',
        board: {
          title: 'A simple risk score',
          lines: [
            'Likelihood 1 (rare) to 5 (almost certain)',
            'Consequence 1 (minor) to 5 (fatal or permanent)',
            'Score = likelihood × consequence',
            'The top scores get fixed first',
          ],
        },
      },
      { say: 'Here a hand can reach the moving parts when the guard is propped open. Likelihood 3, consequence 5: a score of 15, high enough to act on.' },
      {
        say: 'Now the fix. Safety engineers rank the choices from strongest to weakest, and they start at the top.',
        board: {
          title: 'The hierarchy of controls',
          lines: [
            'Eliminate the hazard: no need to reach in',
            'Substitute something less dangerous',
            'Engineering controls: guards, interlocks, ventilation',
            'Administrative: training, signs, schedules',
            'Protective equipment: the last line of defense',
          ],
        },
      },
      {
        check: {
          ask: 'A manager suggests more training and a warning sign at the jam point. Where does that rank?',
          replies: ['Strongest: it removes the hazard', 'Administrative: weaker than an interlocked guard', 'Engineering: the same as an interlock', 'Protective equipment'],
          right: 1,
          why: 'Training and signs rely on people remembering, every shift. An interlock stops the machine whatever anyone remembers, which is why it ranks higher.',
        },
      },
      { say: 'Another tool is FMEA, failure modes and effects analysis. List the ways a part can fail and score each on three scales from 1 to 10.' },
      {
        say: 'Multiply the three scores for a risk priority number, the RPN, and look at the biggest first.',
        board: {
          title: 'FMEA scoring',
          lines: [
            'Severity S: how bad the effect is (10 worst)',
            'Occurrence O: how often it happens (10 very often)',
            'Detection D: how hard to catch first (10 undetectable)',
            'RPN = S × O × D, from 1 to 1,000',
          ],
        },
      },
      {
        solve: {
          title: 'Risk priority number',
          prompt: 'A failure of the conveyor drive has severity 9, occurrence 4 and detection 5. What is its RPN?',
          answer: 180,
          unit: 'RPN',
          hints: [
            'RPN = S × O × D.',
            '9 × 4 = 36, and then 36 × 5.',
          ],
          solution: 'RPN = 9 × 4 × 5 = 180. Compare it with the other failures on the list and work down from the largest, with one exception, which the next question is about.',
        },
      },
      { say: 'Remember what the number is for. It orders a long list of problems. It is not a measure of how safe the plant is.' },
      {
        check: {
          ask: 'A failure has severity 10, a risk of death, but an RPN of only 40 because it is rare and easy to detect. What is sound practice?',
          replies: [
            'Ignore it: 40 is a low number',
            'Lower its severity score',
            'Treat it as a priority anyway: a very severe failure deserves action whatever the RPN',
            'Wait until it happens twice',
          ],
          right: 2,
          why: 'Multiplying can hide a catastrophic outcome behind a low occurrence. Many teams set a rule that any very high severity gets attention regardless of its RPN.',
        },
      },
      {
        say: 'Money still has a place. Compare the guard’s yearly cost with the expected loss. The loss numbers here are assumed for the case, never real data.',
        board: {
          title: 'The cost side (numbers assumed)',
          lines: [
            'Interlocked guard: $18,000 once, 10-year life, 8%',
            'Yearly charge = 18,000 × 0.14903 = about $2,683',
            'Assumed risk: 5% a year × $400,000 = $20,000 a year',
            'Where the law requires a guard, the law decides',
          ],
        },
      },
      { say: 'That last line matters. U.S. safety rules require guarding where workers can be hurt. A dollar figure on injury is only a crude stand-in.' },
      {
        solve: {
          title: 'The break-even chance',
          prompt: 'The guard costs about $2,683 a year. The assumed loss from an accident is $400,000. At what yearly accident chance, in percent, does the expected loss equal the guard’s yearly cost?',
          answer: 0.67,
          tolerance: 0.02,
          unit: 'percent a year',
          hints: [
            'Set chance × 400,000 equal to 2,683.',
            'Chance = 2,683 / 400,000 = 0.0067. Turn it into a percent.',
          ],
          solution: 'Chance = 2,683 / 400,000 = 0.0067, which is 0.67% a year. The assumed chance was 5%, about seven times that. Even a very hopeful guess leaves the guard worth its cost.',
          after: 'Under one percent a year. The case for the guard is strong, even before the law.',
        },
      },
      {
        say: 'Now write it. Ms. Okoye reads the top of the memo and signs. Everything else lets her, or someone checking later, see that you thought it through.',
        board: {
          title: 'The decision memo, one page',
          lines: [
            'To, from, date, subject: the decision in a line',
            'Recommendation: the first sentence, in plain words',
            'Why: two or three numbers or facts, no more',
            'Risks, and what remains uncertain',
            'The decision needed, and by when',
          ],
        },
      },
      {
        code: {
          title: 'The memo to Ms. Okoye',
          kind: 'write',
          prompt: 'Write the memo body to Ms. Okoye. Open with your recommendation on the $18,000 interlocked guard, give the risk reason, the cost reason and one uncertainty, and ask for a decision.',
          starter: 'Ms. Okoye,\n\n',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'At least 4 sentences', sentences: [4, 14] },
            { name: 'States a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Names the guard and its cost', uses: '18,000' },
            { name: 'Mentions the risk or safety reason', uses: '\\b(risk|injur|safe)', flags: 'i' },
            { name: 'Admits an uncertainty', uses: '\\b(uncertain|estimate|assum)', flags: 'i' },
            { name: 'Asks for a decision', uses: '\\b(approve|approval|decide|decision|authorize)', flags: 'i' },
          ],
          hints: [
            'Sentence one: I recommend replacing the guard with an interlocked one for $18,000.',
            'Then why: operators prop the guard open, so injury is a real risk, and the guard costs about $2,700 a year.',
            'Finish with the uncertainty, the injury chance is an estimate, and the approval you need and by when.',
          ],
          solution: 'Ms. Okoye, I recommend that we replace the packaging line guard with an interlocked guard for $18,000. Operators now prop the guard open to clear jams, so an injury is a real risk, and training alone is a weaker fix than a guard that stops the machine. Over ten years the guard costs about $2,700 a year, far below the assumed yearly loss of $20,000. Safety rules also require guarding. The main uncertainty is the injury chance, which is an estimate. I need your approval by Friday so we can order the parts.',
          review: 'The professor looks for the recommendation first, a safety reason, a cost reason with numbers, an honest uncertainty and a clear request.',
          after: 'The recommendation came first, and the doubts came with it. A manager can trust that memo.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a decision memo put the recommendation first and still state its uncertainties?',
          example: 'The reader acts on the first line, so it must be the decision. The uncertainties keep me honest and let the reader judge how much weight my numbers can carry.',
        },
      },
      { pause: 'Questions? Scoring risk always involves judgment. Ask where a score or a rule seems arbitrary, and I will tell you who sets it.' },
      { say: 'That ends the job unit. Now the project of your own: one real decision, four sittings, something you will keep.' },
    ],
    recap: [
      'Score a hazard as likelihood × consequence. Fix the highest first, with the strongest control: eliminate, substitute, engineer, train, protect.',
      'FMEA ranks failures by RPN = severity × occurrence × detection; do not let a low RPN hide a very severe failure.',
      'Compare a fix’s yearly cost with the expected loss, but where the law requires a safeguard, the law decides.',
      'A decision memo opens with the recommendation, gives two or three reasons, states what is uncertain, and asks for the decision.',
    ],
    words: [
      { term: 'hierarchy of controls', means: 'the ranking of safety fixes from eliminating a hazard down to protective equipment' },
      { term: 'interlock', means: 'a device that stops a machine when its guard is opened' },
      { term: 'FMEA', means: 'failure modes and effects analysis, a method that ranks ways a system can fail' },
      { term: 'RPN', means: 'risk priority number: severity times occurrence times detection' },
      { term: 'expected loss', means: 'the chance of a loss times its size, a yearly average' },
    ],
    homework: {
      deed: 'Score five hazards in your own home and rank the fixes',
      how: '1. Walk through your kitchen or room and list five hazards, such as cords, clutter on stairs or an untested smoke alarm. 2. Score each for likelihood and consequence from 1 to 5. 3. For the top one, list one fix at each level of the hierarchy. 4. Do only a safe fix, such as moving a cord or pressing the alarm’s test button. Never touch gas or wiring.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr301-13',
    title: 'Your project: plan a replace-or-keep study',
    minutes: 14,
    goals: [
      'Turn a vague worry into a sharp, answerable decision question',
      'Write a scope statement and a data plan before collecting anything',
      'Estimate the sittings the project will take',
    ],
    steps: [
      {
        say: 'This unit is one project in four lessons. You will carry out a real decision study on a real choice in your life, and keep it.',
        board: {
          title: 'ENGR 301 · Your Project: Plan It',
          lines: [
            '13 Plan: the question, the options, the data, the scope',
            '14 Do: gather the data and build the sheet',
            '15 Check: test it and find the weak spots',
            '16 Finish: one page, show it, name it on a résumé',
          ],
        },
      },
      { say: 'The project: pick one thing you own that costs money to run, like an old appliance or a heater. Ask whether to replace it, repair it or keep it.' },
      { say: 'Our worked example is a 12-year-old refrigerator and a $700 new one. Yours will differ, but the steps are the same, and each homework is one.' },
      {
        say: 'Start with the question. A fuzzy worry cannot be answered. A sharp question names a decision, the options, a span of time and a measure.',
        board: {
          title: 'A sharp question',
          lines: [
            'Fuzzy: “Is a new fridge better?”',
            'Sharp: “Over 12 years, is a $700 fridge cheaper per year',
            '   than keeping mine?”',
            'Always include “keep what I have” as an option',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the sharpest question for a study?',
          replies: ['Should I be greener?', 'Is my laptop old?', 'Over 4 years, is replacing my laptop cheaper per year than repairing it?', 'What is the best fridge?'],
          right: 2,
          why: 'It names a decision, two options, a time span and a measure, cost per year. The others cannot be answered with numbers.',
        },
      },
      { say: 'Doing nothing is an option, and it is the baseline. Every other option has to beat it, or the honest advice is to keep what you have.' },
      {
        say: 'Next, the scope: a written fence around the study. Without it a project grows until it never finishes.',
        board: {
          title: 'A scope statement',
          lines: [
            'In: yearly cost from price, power use and electricity rate',
            'In: each option’s life, and a rate of return you state',
            'Out: hauling the old one away; the planet, except as a note',
            'Out: anyone else’s money or choice',
            'Done when: one sheet and one page, in four sittings',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs on the “out of scope” list for a study of your own refrigerator?',
          replies: ['The electricity price', 'Your friend’s refrigerator', 'The new one’s price', 'Each fridge’s life'],
          right: 1,
          why: 'The study is about your choice with your data. Adding someone else’s fridge doubles the work and starts to look like advice. Keep it for another project.',
        },
      },
      { say: 'Now the data plan. List each number you need, where it will come from and how sure you are of it. A number with no source goes on the guess list.' },
      {
        say: 'Here is the plan for the refrigerator. Notice that every row names a source you can reach from home.',
        board: {
          title: 'The data plan',
          lines: [
            'Price: a store or maker’s site, with today’s date',
            'Life: the warranty and a consumer guide, as a range',
            'Power use: a watt meter for 24 hours; a new one’s label',
            'Electric rate: your bill, dollars per kWh',
            'Rate of return: 5%, a value you choose and state',
          ],
        },
      },
      { say: 'The rate of return is a choice, not a fact. Pick a plausible value, such as 5%, write that you chose it, and test other values in lesson 15.' },
      { say: 'Two rules. Use your own data and your own choice. If you study a family member’s item, say it is a student study, not professional advice.' },
      { say: 'Next, time. Plan each sitting with the three-point estimate from unit one. Data gathering has the widest range, because shops and bills are slow.' },
      {
        solve: {
          title: 'How long will the data take?',
          prompt: 'Gathering the data is estimated at 20 minutes if all goes well, 40 most likely and 90 if a shop is slow. What is the three-point (PERT) expected time in minutes?',
          answer: 45,
          unit: 'minutes',
          hints: [
            'Expected = (optimistic + 4 × likely + pessimistic) / 6.',
            '(20 + 160 + 90) / 6.',
          ],
          solution: 'Expected = (20 + 4 × 40 + 90) / 6 = 270 / 6 = 45 minutes, more than the 40 most likely, because the slow case pulls it up. Plan the sitting for 45.',
        },
      },
      {
        lab: {
          title: 'Choosing the question',
          at: 0,
          intro: 'Come to the demonstration table. Priya has pinned three students’ project pitches to the board. You are the reviewer.',
          steps: [
            {
              do: 'Read the first pitch',
              see: 'Sam writes: “Is my old space heater costing me a lot?” Maya writes: “Over 3 years, is a $60 efficient heater cheaper per year than my $25 one?” Jo writes: “Should I rewire my kitchen myself to save money?”',
            },
            {
              do: 'Pick the sharpest question',
              ask: 'Which pitch is a sharp, answerable question?',
              replies: ['Sam’s', 'Maya’s', 'Jo’s'],
              right: 1,
              why: 'Maya names two options, a span and a measure. Sam’s has no options or measure, and Jo’s is not a study but a risky job.',
            },
            {
              do: 'Check Maya’s options',
              ask: 'Maya compares only the $60 and $25 heaters. What option is missing?',
              replies: ['A bigger heater', 'Doing nothing, with no heater', 'A free heater'],
              right: 1,
              why: 'Doing nothing is the baseline. Maybe she could wear a sweater and skip the heater. The study must say how each option compares with that.',
            },
            {
              do: 'Judge Jo’s pitch',
              ask: 'Why is Jo’s pitch not suitable as a home project?',
              replies: ['It is too cheap', 'Electrical work is dangerous and may be illegal for an untrained person', 'It has too many options'],
              right: 1,
              why: 'Unlicensed wiring risks fires and shocks, and local rules often require a licensed electrician. Choose a study that needs only measuring, reading and arithmetic.',
            },
          ],
          record: 'In your own words: what is your project’s sharp question, and what is its “do nothing” option?',
          after: 'A sharp question, a baseline and a safe task. That is a project you can finish.',
        },
      },
      {
        code: {
          title: 'Your scope statement',
          kind: 'write',
          prompt: 'Write the opening of your plan: the decision as a question, the options you will compare, what is in scope and what is out. Use your own project, or the refrigerator.',
          starter: '',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'At least 3 sentences', sentences: [3, 12] },
            { name: 'States a decision', uses: '\\b(decide|decision|whether|choose)\\b', flags: 'i' },
            { name: 'Names a number', uses: '\\d' },
            { name: 'Says what is left out', uses: '\\b(not include|will not|out of scope|leave out|exclude)\\b', flags: 'i' },
            { name: 'Mentions the option of keeping it', uses: '\\b(keep|keeping|do nothing|current)\\b', flags: 'i' },
          ],
          hints: [
            'Start with one sentence: I need to decide whether to replace or keep my item.',
            'Name the options, including keeping it, and the span and measure: yearly cost over 12 years.',
            'End with what you will not include, and when you will be done.',
          ],
          solution: 'I need to decide whether to replace my 12-year-old refrigerator or keep it. I will compare three options: keep it, buy a new efficient one at about $700, or buy a used one. I will compare yearly cost over 12 years at a 5% rate, using a watt meter, my electric bill and shop prices. I will not include hauling the old one away or its effect on the planet, except as a note. I will finish in four sittings and write one page.',
          review: 'The professor looks for a clear decision, the options including keeping what you have, a measure and a span, and an honest list of what is out.',
          after: 'Now you have a fence. Anything outside it is another project.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why must every study include “keep what I have” as an option?',
          example: 'Keeping it is the baseline every other option must beat. If a new one does not beat it, the honest advice is to keep what I have, and the study should be allowed to say so.',
        },
      },
      { pause: 'Questions? Choosing the project is the hardest part, because it must be small enough to finish. Ask me about yours.' },
      { say: 'Do the plan for homework. Next time you collect the data and build the sheet.' },
    ],
    recap: [
      'A sharp question names a decision, the options, a span of time and a measure. A vague worry cannot be answered.',
      'Always include “do nothing” as the baseline option. Every other option has to beat it.',
      'Write a scope statement of what is in and out, and a data plan with a source for every number.',
      'Estimate each sitting with the three-point formula, and choose a safe study: measuring, reading, arithmetic.',
    ],
    words: [
      { term: 'decision question', means: 'a sharp question naming the choice, the options, the time span and the measure' },
      { term: 'baseline', means: 'the option of changing nothing, which every other option is compared against' },
      { term: 'scope statement', means: 'a short written list of what the study includes and leaves out' },
      { term: 'data plan', means: 'a list of the numbers needed, where each will come from and how reliable it is' },
    ],
    homework: {
      deed: 'Write the one-page plan for your own replace-or-keep study',
      how: '1. Choose something you own that costs money to run or keep. 2. Write the sharp decision question. 3. List at least 3 options including keep. 4. Write the scope: in and out. 5. Make a data plan table: number, source, how sure. 6. Estimate three sittings with PERT. Save the page; it is part of your project.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr301-14',
    title: 'Your project: gather the data, build the sheet',
    minutes: 14,
    goals: [
      'Collect the numbers in your data plan with a source for each',
      'Convert a meter reading into yearly use without a unit slip',
      'Build the comparison sheet with PMT and a clean inputs block',
    ],
    steps: [
      {
        say: 'Plan done. Now the doing. Today is data and a sheet. Keep your plan beside you, and keep the refrigerator as the worked example.',
        board: {
          title: 'ENGR 301 · Your Project: Do It',
          lines: [
            'Measure, look up, read the bill',
            'A source and a date beside every number',
            'The unit trap: kW, kWh, cents and dollars',
            'The sheet: inputs, PMT, yearly cost',
          ],
        },
      },
      { say: 'First reread your plan. If a number you need has no source, find that out now, before you are halfway through.' },
      { say: 'Collect in this order: measure what you can, look up what you cannot, and read your bill last. The order saves trips back.' },
      {
        say: 'For the refrigerator, the sources are these. For your own item, swap in what fits: a fuel gauge, a repair quote, a battery test.',
        board: {
          title: 'Where each number comes from',
          lines: [
            'Old fridge power: a plug-in watt meter for 24 hours, in kWh',
            'New fridge: the EnergyGuide label, yearly kWh',
            'Price and life: store site, warranty, with the date',
            'Electric rate: your bill, dollars per kWh',
            'Write the source and date beside each number',
          ],
        },
      },
      { say: 'In the U.S., new refrigerators carry a yellow EnergyGuide label with the estimated yearly electricity use in kWh, so you can compare models.' },
      { say: 'Now the unit trap. A plug-in watt meter totals kilowatt-hours. A 24-hour reading times 365 is the year. Mixing kW with kWh is the commonest slip.' },
      {
        solve: {
          title: 'From a meter to a year',
          prompt: 'A plug-in watt meter on the old refrigerator reads 2.4 kWh after 24 hours. Assuming that day is typical, how many kWh does it use in a year?',
          answer: 876,
          unit: 'kWh',
          hints: [
            'Yearly use = the 24-hour reading × 365.',
            '2.4 × 365.',
          ],
          solution: '2.4 kWh × 365 days = 876 kWh a year. The assumption, “a typical day”, goes in your assumptions list and is tested in the next lesson.',
        },
      },
      {
        say: 'Build the sheet like the bakery’s. Inputs at the top in their own cells, and every formula pointing at them.',
        board: {
          title: 'The comparison sheet',
          lines: [
            'Inputs block: price, life, kWh a year, rate, MARR',
            'Energy cost = kWh × price per kWh',
            'Purchase charge: =PMT(rate, life, −price)',
            'Yearly cost = charge + energy cost, one column per option',
            'A check cell: the gap between options',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet says the old refrigerator’s energy cost is 876 × 16 = $14,016. What most likely went wrong?',
          replies: ['Nothing; old fridges are costly', 'It should be divided by 365', 'The price was typed in cents, 16, not dollars, 0.16', 'It should be in watts'],
          right: 2,
          why: 'A fridge costing $14,016 a year to run fails a common-sense check. 16 cents must be entered as 0.16. Always ask whether a number is believable.',
        },
      },
      {
        lab: {
          title: 'The label and the meter',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a new refrigerator’s label and a meter log from an old one, as you will have at home.',
          steps: [
            {
              do: 'Read the label and the log',
              see: 'New refrigerator: $700, 12-year life, label says 350 kWh a year. Old one: the meter read 2.4 kWh after a full day. Electricity costs $0.16 per kWh on the bill.',
            },
            {
              do: 'Find the old fridge’s yearly use',
              ask: 'What is the old refrigerator’s yearly use?',
              replies: ['876 kWh', '2.4 kWh', '8,760 kWh'],
              right: 0,
              why: '2.4 × 365 = 876 kWh. The raw 2.4 is only one day, and 8,760 is the hours in a year, which would only be right for a 1 kW load.',
            },
            {
              do: 'Find the yearly electricity saving',
              ask: 'Old costs 876 × 0.16 = $140 a year. New costs 350 × 0.16 = $56. What does the new one save?',
              replies: ['$84 a year', '$140 a year', '$56 a year'],
              right: 0,
              why: '140 − 56 = $84 a year. That is the energy side only. The purchase price has not been counted yet.',
            },
            {
              do: 'Find the purchase charge',
              ask: 'At 5% over 12 years the CRF is 0.1128. What does the $700 cost per year?',
              replies: ['About $79', 'About $58', 'About $700'],
              right: 0,
              why: '700 × 0.1128 = $79 a year. Dividing by 12 gives $58, which leaves out the interest on money tied up in the purchase.',
            },
            {
              do: 'Read the verdict so far',
              ask: 'The new one saves $84 a year and costs $79 a year to own. What do you say?',
              replies: ['It wins, by a thin margin of about $5 a year', 'Keep: the new one is far dearer', 'Buy it: $84 clearly beats nothing'],
              right: 0,
              why: 'It wins, but only by about $5 a year. A margin that thin deserves testing before anyone buys, which is the next lesson’s job.',
            },
          ],
          record: 'In your own words: what are your project’s inputs, and which one are you least sure of?',
          after: 'Five dollars a year. The kind of margin that makes you want to test the inputs.',
        },
      },
      { say: 'That is $79 a year to own the new refrigerator against $84 of electricity saved. Close. Remember that number, because next time you will push on it.' },
      {
        solve: {
          title: 'The purchase charge',
          prompt: 'A new refrigerator costs $700 and lasts 12 years. At a 5% return the 12-year CRF is 0.11283. What yearly charge covers the purchase, in dollars?',
          answer: 79,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'Yearly charge = price × CRF.',
            '700 × 0.11283.',
          ],
          solution: '700 × 0.11283 = $78.98, about $79 a year. This is what =PMT(0.05, 12, −700) shows in the sheet.',
        },
      },
      {
        say: 'Keep a log as you go. It makes the final report easy, and it keeps you honest about what happened.',
        board: {
          title: 'The project log',
          lines: [
            'One short note per sitting, with the date',
            'What you measured, and with what',
            'Anything odd: a hot day, a missing number',
            'Mistakes and fixes: they belong in the story',
          ],
        },
      },
      { say: 'Check one cell by hand with a calculator. If the sheet and your pencil disagree, one of them has a slip, and it is usually the sheet.' },
      { say: 'Color the input cells so you can find them later. Lock nothing, because next lesson you change them on purpose.' },
      {
        check: {
          ask: 'You cannot find how many more years the old refrigerator will last. What is the honest way to handle it?',
          replies: ['Leave it out', 'Write a range, such as 6 to 12 years, mark it “estimate”, and test both ends', 'Use the new one’s life', 'Pick the number that gives the answer you want'],
          right: 1,
          why: 'A missing number is not a reason to guess quietly. Show the range, label it an estimate and let the testing lesson show whether it matters.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you write the source and date beside every number in your sheet.',
          look: ['source', 'check', 'trust', 'later', 'honest'],
          model: 'A source lets me or a reader check the number later and see how far to trust it. A date shows when it was true, since prices change. It keeps the study honest and it makes mistakes easy to find.',
        },
      },
      { pause: 'Questions? Measuring something at home for the first time raises practical questions. Ask about the meter, the bill or the sheet.' },
      { say: 'Do the work for homework. In the next lesson you try to break it.' },
    ],
    recap: [
      'Collect in order: measure, look up, read the bill. Write the source and date beside every number.',
      'A watt meter reads kWh. Yearly use is the 24-hour reading times 365, assuming a typical day.',
      'Keep inputs in cells at the top. =PMT(rate, life, −price) gives the yearly purchase charge; add the yearly energy cost.',
      'If a number is missing, give a labeled range and test both ends. Check every result against common sense.',
    ],
    words: [
      { term: 'kilowatt-hour', means: 'the unit of electrical energy: one kilowatt used for one hour, what the bill charges for' },
      { term: 'watt meter', means: 'a plug-in device that measures the electricity an appliance uses' },
      { term: 'EnergyGuide label', means: 'the U.S. label on new appliances that shows estimated yearly energy use' },
      { term: 'inputs block', means: 'the cells at the top of a sheet that hold every assumption, so formulas can point to them' },
    ],
    homework: {
      deed: 'Collect your data and build the comparison sheet',
      how: '1. Measure what you can: use a plug-in watt meter for 24 hours on a plain appliance (check its rating first, never open the appliance), or use labels and manuals. 2. Read your bill for the rate. 3. Build the sheet with an inputs block and PMT. 4. Write a source and date beside every number. 5. Keep a log note. Save the sheet.',
      link: 'https://www.energy.gov/energysaver/energy-saver',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr301-15',
    title: 'Your project: test it and find the weak spots',
    minutes: 14,
    goals: [
      'Check the sheet against units, bounds and a second method',
      'Run what-if tests and find the break-even value of the biggest input',
      'List the risks and say what would change your answer',
    ],
    steps: [
      {
        say: 'Your sheet gives an answer. Today you try to break it. An answer that survives your best attacks is worth much more.',
        board: {
          title: 'ENGR 301 · Your Project: Check It',
          lines: [
            'Four checks: units, bounds, a second method, a reviewer',
            'What-ifs: one input at a time',
            'The break-even value of the weakest input',
            'Risks, and what would change the answer',
          ],
        },
      },
      {
        say: 'Start with the plain checks. Most errors in a sheet are caught here, before any clever testing.',
        board: {
          title: 'The four checks',
          lines: [
            'Units: kWh and kW, dollars and cents',
            'Bounds: the yearly cost must top running cost + price / life',
            'A second method: simple payback on the side',
            'A second pair of eyes: someone reads it cold',
          ],
        },
      },
      { say: 'Payback for the refrigerator is 700 divided by $84 a year, 8.3 years. That looks fine against a 12-year life. But the NPV says the margin is thin.' },
      { say: 'Order matters. Do the plain checks first. A clever test on a sheet with a unit error only gives you precise nonsense.' },
      {
        say: 'Now push on the inputs, one at a time, by a fair amount. Here is the refrigerator’s base case and four tests.',
        board: {
          title: 'What-if tests on the refrigerator',
          lines: [
            'Base: saves $84.16, costs $78.98 to own: gain about $5',
            'Electricity up 25% to $0.20: saves $105, gain about $26',
            'Rate of return 8%: charge $92.89, loses about $9 a year',
            'New fridge lasts 8 years: charge $108, loses about $24',
          ],
        },
      },
      {
        check: {
          ask: 'The new refrigerator gains only about $5 a year on a $700 purchase. How should you describe the result?',
          replies: ['A clear win', 'A clear loss', 'A close call that depends on the assumptions', 'Proof that the new one is cheaper'],
          right: 2,
          why: 'A $5 gain on a result that flips with the rate or the life is not a clear win. Say it is close and name what it depends on.',
        },
      },
      { say: 'Those four tests come from one habit: ask, for each number, how wrong it could be and whether the answer would change.' },
      { say: 'Which input first? Change each by a fair amount and see how far the answer moves. Test the one that moves it most, and the one you trust least.' },
      {
        lab: {
          title: 'Three what-ifs',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a sheet open with the refrigerator’s base case, and she lets you change one cell at a time.',
          steps: [
            {
              do: 'Read the base case',
              see: 'Savings on electricity: $84.16 a year. Yearly purchase charge: $78.98. The gain is about $5 a year in favor of the new refrigerator.',
            },
            {
              do: 'Raise the rate of return to 8%',
              ask: 'At 8% the 12-year charge becomes $92.89. What happens to the verdict?',
              replies: ['It still wins', 'It loses by about $9 a year', 'It ties exactly'],
              right: 1,
              why: '84.16 − 92.89 = −$8.73. A higher required return makes the purchase costlier per year, and the thin gain disappears.',
            },
            {
              do: 'Raise the electricity price to $0.20',
              ask: 'With a saving of 526 kWh a year at $0.20, savings are $105. What is the gain?',
              replies: ['About $26 a year', 'About $5 a year', 'A loss'],
              right: 0,
              why: '105.20 − 78.98 = about $26 a year. Dearer power makes the efficient fridge more valuable.',
            },
            {
              do: 'Shorten the new fridge’s life to 8 years',
              ask: 'At 5% over 8 years the charge is $108. What happens?',
              replies: ['It wins by $24', 'It loses by about $24 a year', 'No change'],
              right: 1,
              why: '84.16 − 108.31 = −$24. A shorter life spreads the price over fewer years, which raises the yearly charge a lot.',
            },
            {
              do: 'Read the three tests together',
              ask: 'What do the three tests say about the decision?',
              replies: ['Replace only if power stays dear and the new one lasts', 'Always replace', 'Always keep'],
              right: 0,
              why: 'The new fridge wins when power is dear and it lasts, and loses on a higher rate or a shorter life. That is a conditional answer, and an honest one.',
            },
          ],
          record: 'In your own words: which one input would you test first in your own project, and why?',
          after: 'Three tests and a pattern. Your answer now says when it holds, and not just that it holds.',
        },
      },
      { say: 'Notice that no test said the new fridge is bad. They said it is a close call. That is an honest answer, and a useful one.' },
      { say: 'Turn the pattern into a sentence: “Replace if electricity is 15 cents or more and the fridge lasts 12 years.” That is how professionals write.' },
      {
        solve: {
          title: 'The break-even price of electricity',
          prompt: 'The new refrigerator saves 526 kWh a year and costs about $79 a year to own. At what electricity price, in dollars per kWh, do the savings equal that charge?',
          answer: 0.15,
          tolerance: 0.005,
          unit: 'dollars per kWh',
          hints: [
            'Savings = 526 × price. Set that equal to 79.',
            'Price = 79 / 526.',
          ],
          solution: 'Price = 79 / 526 = 0.150, so $0.15 per kWh. Your bill says $0.16, just above it, which is why the gain is so small. If you pay less than 15 cents, keep the old one.',
          after: 'Fifteen cents. The whole decision hangs on a one-cent margin.',
        },
      },
      { say: 'A reviewer is the cheapest test there is. Pick someone who will tell you the truth, and ask them to find one thing wrong, not whether it is good.' },
      {
        check: {
          ask: 'A reviewer asks whether your 24-hour meter reading came from an unusual hot, busy day. What is the best response?',
          replies: ['It does not matter', 'Repeat the reading on another day and try a range of use', 'Use the lower reading', 'Remove the question from the report'],
          right: 1,
          why: 'A single day may not be typical. Another reading, and a high and low case, show how much it matters. A reviewer’s question is a free test.',
        },
      },
      {
        say: 'Last, the project’s own risks. List what could make your answer wrong, and what you would do about each.',
        board: {
          title: 'The project risk list',
          lines: [
            'Meter day not typical: repeat the reading',
            'Electricity price falls: the gain shrinks to zero',
            'Old fridge fails soon: the choice is forced',
            'For each: say what would change your answer',
          ],
        },
      },
      {
        solve: {
          title: 'Simple payback',
          prompt: 'The new refrigerator costs $700 and saves $84.16 a year in electricity. What is its simple payback in years, to one decimal?',
          answer: 8.3,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'Payback = cost / yearly saving.',
            '700 / 84.16.',
          ],
          solution: 'Payback = 700 / 84.16 = 8.3 years. That sounds fine against a 12-year life, but payback ignores the interest on the money. The NPV and EAC said the margin is only about $5 a year.',
        },
      },
      {
        check: {
          ask: 'A reviewer says your electricity price looks too high, and you think the reviewer is wrong. What should you do?',
          replies: ['Check it, fix what is right, and note why you kept the rest', 'Ignore the note', 'Argue until they agree', 'Delete that line from the report'],
          right: 0,
          why: 'Treat every note as a test. If the reviewer is right, fix it; if not, write why you kept your number, so the report shows you checked.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how will you test your own project’s answer, and what would change it?',
          example: 'I will check units, repeat my measurement, change the rate, the price and the life one at a time, find the break-even for the weakest input, and ask one person to read it. I will write what would flip the answer.',
        },
      },
      { pause: 'Questions? Choosing what to test is a judgment. Ask me which input of yours looks weakest.' },
      { say: 'Test your sheet for homework. Next you finish it, show it, and learn to say what you did.' },
    ],
    recap: [
      'Check units, bounds and a second method such as payback, and have a person read your work cold.',
      'Change one input at a time by a fair amount; test the one that moves the answer most and the one you trust least.',
      'Find the break-even value of the weakest input. If the result is close, say so and say what it depends on.',
      'List the project’s risks, and write a conditional answer: replace if X holds, otherwise keep.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that a result is believable before you trust it' },
      { term: 'what-if test', means: 'changing one input to see how much the answer moves' },
      { term: 'conditional recommendation', means: 'advice that says what must hold for the answer to stand' },
      { term: 'peer review', means: 'asking another person to read your work and look for errors' },
    ],
    homework: {
      deed: 'Test your sheet three ways and have one person review it',
      how: '1. Do the unit and bounds checks. 2. Change the rate, the price and the life one at a time; record each result in a small table. 3. Find the break-even value of the weakest input. 4. Write a one-sentence conditional answer. 5. Ask one person to read your sheet and note one thing they find. Keep the table and their note.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr301-16',
    title: 'Your project: finish, show, and put it to work',
    minutes: 14,
    goals: [
      'Put the study on one page with the recommendation first',
      'Turn the project into a résumé line and a 30-second story',
      'Choose a next step in engineering economics and projects',
    ],
    steps: [
      {
        say: 'You have a tested sheet and a conditional answer. Today you finish it, so that a stranger can read it in two minutes, and use it later.',
        board: {
          title: 'ENGR 301 · Your Project: Finish and Show',
          lines: [
            'One page, recommendation first',
            'One chart that shows the answer',
            'A résumé line and a 30-second story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A reader gives you a page. Put the answer at the top and the reasons below. Here is the layout.',
        board: {
          title: 'The one-page study',
          lines: [
            'Title, your name, the date',
            'Recommendation first, with its condition',
            'One chart: yearly cost of each option',
            'Assumptions and sources, a line each',
            'What would change the answer; what to do next',
          ],
        },
      },
      { say: 'One chart beats a page of numbers. Draw one bar per option for yearly cost, in dollars a year, with the axes labeled and the units shown.' },
      {
        check: {
          ask: 'Which chart best shows the answer to “which option costs least per year?”',
          replies: ['A pie of the new item’s price', 'Bars of each option’s yearly cost, in dollars a year', 'A line of the electric rate over time', 'A table of watt readings'],
          right: 1,
          why: 'Bars of the measure you are comparing, labeled with its unit, let a reader see the winner at a glance. The others show other quantities.',
        },
      },
      { say: 'Now the recommendation. It should say what to do, the margin and the condition. Honest and short. Write yours now.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'The new refrigerator saves $84.16 a year in electricity and costs $78.98 a year to own. What is the yearly gain from replacing, in dollars, to one decimal?',
          answer: 5.2,
          tolerance: 0.1,
          unit: 'dollars a year',
          hints: [
            'Gain = yearly saving − yearly cost of owning.',
            '84.16 − 78.98.',
          ],
          solution: '84.16 − 78.98 = $5.18, about $5.2 a year. That is the number for the top of your page, with the condition: it holds only at 15 cents per kWh or more and a full 12-year life.',
        },
      },
      {
        code: {
          title: 'Your recommendation paragraph',
          kind: 'write',
          prompt: 'Write the recommendation paragraph for your one-page study: what to do, the yearly numbers, the condition it depends on, and one assumption or uncertainty. Use your own project, or the refrigerator.',
          starter: 'Recommendation:\n\n',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'At least 3 sentences', sentences: [3, 10] },
            { name: 'States a recommendation', uses: '\\b(recommend|replace|keep)\\b', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\d' },
            { name: 'States a condition', uses: '\\b(if|unless|as long as|only when)\\b', flags: 'i' },
            { name: 'Admits an uncertainty', uses: '\\b(assum|estimate|uncertain|close)', flags: 'i' },
          ],
          hints: [
            'Open with the decision in one sentence, such as: I recommend replacing it.',
            'Give the numbers: it saves about $84 a year and costs about $79 a year to own.',
            'End with the condition and one assumption: if electricity stays at 15 cents or more and the new one lasts 12 years.',
          ],
          solution: 'Recommendation: replace the refrigerator, but only if electricity stays at 15 cents per kWh or more. The new one saves about $84 a year in electricity and costs about $79 a year to own, a gain of only $5, so this is a close call. The study assumes a typical day on the meter and a 12-year life; at a shorter life or an 8% return the old one wins.',
          review: 'The professor looks for a clear recommendation, the yearly numbers, the condition it depends on and an honest note of uncertainty.',
          after: 'Plain, specific and honest about the margin. That paragraph could go in front of anyone.',
        },
      },
      { say: 'Before sharing, remove private details: your address, account numbers, anything from the bill beyond the rate. Then save a PDF and keep the sheet.' },
      {
        say: 'On a résumé, a project is one line: an action, what you built or found, the tool, and the result with a number. Compare these.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Did a project about a refrigerator”',
            'Strong: “Built a Sheets model comparing yearly cost of',
            '   keep vs replace; found a break-even price of $0.15/kWh”',
            'Action, the tool, the result, a number',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé line for the project?',
          replies: [
            'Studied electricity use for a class',
            'Was good with spreadsheets and money',
            'Built a spreadsheet model of yearly cost for keep vs replace and tested three what-ifs',
            'Helped my family with a fridge',
          ],
          right: 2,
          why: 'It begins with an action, names the tool and the work, and says what was tested. The others are vague and show no evidence.',
        },
      },
      {
        say: 'In an interview, answer with a story in four parts: the situation, the task, what you did, the result. Keep it to 30 seconds.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: an old fridge and a $700 question',
            'Task: decide with evidence, not a feeling',
            'Action: measured, built a sheet, tested three what-ifs',
            'Result: replace only if power stays dear; kept the sheet',
            'Add what you would do differently',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong in the project?” Which answer is strongest?',
          replies: [
            'Nothing went wrong',
            'The meter was bad',
            'I do not remember',
            'I assumed a 12-year life; the answer flips at 8, so I list it as a condition',
          ],
          right: 3,
          why: 'It names a real weakness, shows how you found it and how you fixed the report. Employers like people who find their own errors.',
        },
      },
      { say: 'Where this leads. The U.S. Fundamentals of Engineering exam covers engineering economics, and credentials such as PMI’s CAPM and PMP exist.' },
      { say: 'Industrial and Systems Engineering and Engineering Management build on this class. A good next step is a bigger project with a team.' },
      { say: 'Keep the page honest about its limits. List what you did not test, so a reader knows where not to lean on it.' },
      { say: 'Say your story aloud once. Written, it is easy. Spoken, you find the sentence you cannot get out.' },
      {
        note: {
          prompt: 'In your own words: how would you describe this project to an employer in 30 seconds?',
          example: 'I compared keeping or replacing an old refrigerator. I measured its power, built a spreadsheet of yearly costs, found the break-even electricity price and tested three what-ifs. My answer was a conditional recommendation.',
        },
      },
      { pause: 'Questions? About the page, the résumé line, the interview story or what to learn next. Ask now.' },
      { say: 'Finish the page for homework and show it to someone. You now have a tool, a document and a story, and the habit of testing your own answer.' },
    ],
    recap: [
      'A one-page study opens with the recommendation and its condition, then one chart, the assumptions and sources, and what would change the answer.',
      'Show the measure you compare in the chart, labeled with units. Remove private details before sharing.',
      'A résumé line names the action, the tool, the result and a number. An interview story has situation, task, action and result.',
      'Next steps: a bigger project with a client, the FE exam’s economics topics, and project-management credentials.',
    ],
    words: [
      { term: 'one-page study', means: 'a short report with the recommendation first, a chart, assumptions and what would change the answer' },
      { term: 'résumé line', means: 'one sentence naming an action, the tool, the result and a number' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'Fundamentals of Engineering exam', means: 'the first exam on the U.S. path to engineering licensure, which includes engineering economics' },
    ],
    homework: {
      deed: 'Finish the one-page study, a résumé line and a 30-second story',
      how: '1. Make a bar chart of each option’s yearly cost. 2. Write the one-page study: recommendation first, chart, assumptions with sources, what would change the answer. 3. Remove private details and save a PDF. 4. Write one résumé line. 5. Tell the 30-second story aloud to a person or record it. Keep the PDF and the sheet.',
      link: 'https://ncees.org/engineering/fe/',
    },
  },
];

export const EXAM = [
  {
    ask: 'You invest $2,000 at 5% a year, compounded yearly. How much will you have after 3 years?',
    replies: ['$2,300.00', '$2,315.25', '$2,331.00', '$2,157.63'],
    right: 1,
    why: 'F = 2,000 × 1.05³ = 2,000 × 1.157625 = $2,315.25. Simple interest would give $2,300, which ignores interest earned on interest.',
  },
  {
    ask: 'A buyer will pay you $15,000 in 4 years. Your discount rate is 8%. What is that worth today?',
    replies: ['$15,000', '$20,407', '$10,200', '$11,025'],
    right: 3,
    why: 'P = 15,000 / 1.08⁴ = 15,000 / 1.3605 = $11,025. Compounding forward instead of back gives $20,407.',
  },
  {
    ask: 'A $20,000 machine saves $6,000 a year for 4 years. MARR is 10%, and the 4-year factor is 3.1699. What should you do?',
    replies: [
      'Reject it: NPV is about −$980',
      'Accept it: it saves $24,000 in total',
      'Accept it: payback is under 4 years',
      'Accept it: NPV is about +$4,000',
    ],
    right: 0,
    why: 'PV of savings = 6,000 × 3.1699 = $19,019, which is below the $20,000 cost, so NPV ≈ −$981. Payback is 3.3 years, but that ignores the time value of money.',
  },
  {
    ask: 'A product sells for $60. Material and labor cost $42 a unit, and tooling is $72,000. How many units reach break-even?',
    replies: ['1,200 units', '1,714 units', '4,000 units', '7,000 units'],
    right: 2,
    why: 'Contribution = 60 − 42 = $18 per unit. Break-even = 72,000 / 18 = 4,000 units. Dividing by the price or by the variable cost skips the contribution.',
  },
  {
    ask: 'A $45,000 machine has a $5,000 salvage value and an 8-year life. It is depreciated straight line. What is its book value after 3 years?',
    replies: ['$25,000', '$30,000', '$40,000', '$27,000'],
    right: 1,
    why: 'Depreciation = (45,000 − 5,000) / 8 = $5,000 a year. After 3 years, 45,000 − 15,000 = $30,000.',
  },
  {
    ask: 'A company deducts $12,000 of depreciation this year and pays tax at 30%. How much tax does that deduction save?',
    replies: ['$12,000', '$8,400', '$40,000', '$3,600'],
    right: 3,
    why: 'The tax shield is the rate times the deduction: 0.30 × 12,000 = $3,600. A deduction saves only the tax on it, not the full amount.',
  },
  {
    ask: 'Which duty comes first in the engineering codes of ethics from NSPE and the major societies?',
    replies: [
      'Hold paramount the public’s safety, health and welfare',
      'Be loyal to the employer',
      'Protect the firm’s profit',
      'Meet every deadline',
    ],
    right: 0,
    why: 'The public’s safety, health and welfare come first, ahead of loyalty to an employer or a schedule.',
  },
  {
    ask: 'Test data suggests a design may be unsafe, and your manager says to ship anyway. What is the soundest first step?',
    replies: [
      'Ship it and keep quiet',
      'Leak the data to the press tonight',
      'Document the data, press your concern up the chain and propose a fix',
      'Wait to see if anything goes wrong',
    ],
    right: 2,
    why: 'Record the facts, raise them through the proper channel and offer a solution. Escalate higher, then outside, if the danger remains. Check your company’s policy and your state’s laws.',
  },
  {
    ask: 'Task X takes 4 days and task Y takes 6 days. They run in parallel, and task Z (2 days) needs both. How much float does X have?',
    replies: ['0 days', '2 days', '4 days', '6 days'],
    right: 1,
    why: 'Y is the critical path, and Z cannot start until day 6. X finishes at day 4, so it can slip 6 − 4 = 2 days without delaying the project.',
  },
  {
    ask: 'A risk has a 25% chance of costing $40,000. What is its expected cost?',
    replies: ['$4,000', '$40,000', '$16,000', '$10,000'],
    right: 3,
    why: 'Expected cost = probability × impact = 0.25 × 40,000 = $10,000. It is an average: the loss will really be $0 or $40,000.',
  },
  {
    ask: 'Machine P costs $20,000, lasts 10 years and costs $1,000 a year. Machine Q costs $12,000, lasts 5 years and costs $2,000 a year. MARR 10%; CRFs 0.16275 (10 yr) and 0.26380 (5 yr). Which costs less per year?',
    replies: ['Q: it has the lower price', 'P, at about $4,255 against Q’s $5,166', 'They tie', 'Q: it has the lower total cost'],
    right: 1,
    why: 'P: 20,000 × 0.16275 + 1,000 = $4,255. Q: 12,000 × 0.26380 + 2,000 = $5,166. Put on a yearly basis, the longer-lived machine is cheaper.',
  },
  {
    ask: 'A teammate gets an EAC of $2,800 for a $10,000 machine with a 5-year life and $1,000 a year running cost at 8%. What does the quick bound check say?',
    replies: ['It is plausible', 'It is too high', 'It is exactly right', 'It is too low: it must exceed 1,000 + 10,000 / 5 = $3,000'],
    right: 3,
    why: 'Interest only adds cost, so the EAC must exceed running cost plus price over life: $3,000. The true value is about $3,505.',
  },
  {
    ask: 'A project’s NPV is +$300 at 8% and −$200 at 12%. About where is its IRR?',
    replies: ['About 6%', 'About 8%', 'About 10%', 'About 14%'],
    right: 2,
    why: 'The NPV crosses zero between 8% and 12%. Interpolating, 8% + 4% × 300 / 500 ≈ 10.4%, so about 10%.',
  },
  {
    ask: 'A $5,000 purchase will save money each year for 5 years. At a 10% MARR the 5-year factor is 3.7908. What yearly saving is the break-even?',
    replies: ['$1,319', '$1,000', '$1,250', '$1,500'],
    right: 0,
    why: 'At break-even, saving × 3.7908 = 5,000, so saving = $1,319. Any saving below that gives a negative NPV.',
  },
  {
    ask: 'A machine saves $20,000 a year before tax and is depreciated $8,000 a year. The tax rate is 25%. What is the yearly after-tax cash flow?',
    replies: ['$12,000', '$17,000', '$15,000', '$18,000'],
    right: 1,
    why: 'Taxable income = 20,000 − 8,000 = 12,000, tax = $3,000, and cash = 20,000 − 3,000 = $17,000. Taxing the whole $20,000 gives $15,000, which ignores depreciation.',
  },
  {
    ask: 'Two paths to a project’s end take 20 days (critical) and 17 days. You pay to shorten the critical path by 6 days. How long does the project take?',
    replies: ['14 days', '20 days', '17 days', '23 days'],
    right: 2,
    why: 'The critical path falls to 14 days, but the other path still takes 17, so it now rules. The project takes 17 days, and the last 3 days of the rush bought nothing.',
  },
  {
    ask: 'A project’s earned value is $24,000, its actual cost $30,000 and its planned value $32,000. What are the CPI and SPI?',
    replies: ['CPI 0.80, SPI 0.75', 'CPI 1.25, SPI 1.33', 'CPI 0.75, SPI 0.80', 'CPI 0.80, SPI 1.33'],
    right: 0,
    why: 'CPI = EV / AC = 24,000 / 30,000 = 0.80. SPI = EV / PV = 24,000 / 32,000 = 0.75. Both are under 1: over budget and behind schedule.',
  },
  {
    ask: 'A client asks you to certify a design in a field outside your competence. What should you do?',
    replies: [
      'Certify it with a disclaimer',
      'Certify it if a colleague agrees out loud',
      'Ask a friend to certify it for you',
      'Decline that part and suggest a qualified engineer',
    ],
    right: 3,
    why: 'The codes tell engineers to work only within their competence. A seal is a promise of responsibility, and a disclaimer does not make it honest.',
  },
  {
    ask: 'In the hierarchy of controls, which fix ranks highest?',
    replies: ['A warning sign', 'Safety gloves', 'Removing the need to reach into the machine', 'A training session'],
    right: 2,
    why: 'Eliminating the hazard is the strongest control. Signs and training depend on people remembering, and equipment is the last line of defense.',
  },
  {
    ask: 'Your study finds the new item gains only $5 a year on a $700 purchase, and the result flips at an 8% return. How should the one page say it?',
    replies: [
      'A close call: replace only if energy stays dear and the life holds',
      'Replace: it clearly wins',
      'Keep: it clearly loses',
      'Leave the what-if results out',
    ],
    right: 0,
    why: 'An honest report states the thin margin and what the answer depends on. Hiding the what-ifs would hide the very facts a decision-maker needs.',
  },
];
