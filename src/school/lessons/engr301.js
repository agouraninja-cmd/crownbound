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
];
