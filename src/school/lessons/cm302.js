// CM 302 — Construction Project Management. Professor Remy Thibodeaux, the Site,
// in the Builders' Yard at Keystone. Sixteen lessons in four units and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'cm302-1',
    title: 'Preconstruction and buyout: setting the job up to win',
    minutes: 13,
    goals: [
      'List what happens between award and the first shovel',
      'Write a clear subcontract scope and level competing bids',
      'Track buyout against the budget',
    ],
    steps: [
      {
        say: `A job is won or lost before the first shovel. You have learned to estimate, schedule and read contracts. Now you run the job.`,
        board: {
          title: 'Preconstruction and Buyout',
          lines: [
            'What happens between award and mobilization',
            'Buying out the subcontracts',
            'Leveling bids and writing scopes',
            'Gaps, long-lead items and the kickoff',
          ],
        },
      },
      {
        say: `Here, preconstruction is the stretch between award and mobilization. You read the contract again, set the budget, buy the work and plan the site.`,
        board: {
          title: 'Between award and shovel',
          lines: [
            'Read the contract documents again, end to end',
            'Set the budget by cost code',
            'Buy out the subs and suppliers',
            'Order long-lead items',
            'Plan the site; hold the kickoff meeting',
          ],
        },
      },
      { say: `Budgets are kept by cost code, so each trade has its own number. Many follow CSI MasterFormat: 03 concrete, 06 wood, 09 finishes, 26 electrical.` },
      { say: `Buyout means awarding every subcontract and purchase order. The aim is to buy each trade at or under budget. The difference is savings, or a hole.` },
      {
        say: `You track it in a buyout log: what each trade was budgeted, what you committed, and the difference.`,
        board: {
          title: 'Buyout log',
          lines: [
            'Drywall: budget $120,000, committed $112,500, saved $7,500',
            'Electrical: budget $210,000, committed $226,000, over $16,000',
            'Savings pay for surprises. Overages must be found elsewhere',
          ],
        },
      },
      { say: `In estimating you learned to read a quote. Now you award one. Quotes come in different shapes, so level them to the same scope before comparing.` },
      {
        solve: {
          title: 'Level the electrical bids',
          prompt: 'Three electrical bids. A: $210,000, excludes light fixtures (worth $18,000). B: $224,000, includes everything. C: $205,000, excludes fixtures ($18,000) and the permit ($3,000). What is bid C after leveling it to the scope of B, in dollars?',
          answer: 226000,
          unit: 'dollars',
          accept: ['$226,000'],
          hints: [
            'Add back what C left out: the fixtures and the permit.',
            '205,000 + 18,000 + 3,000.',
          ],
          solution: 'C leveled = 205,000 + 18,000 + 3,000 = $226,000. A leveled = 210,000 + 18,000 = $228,000. B stays $224,000. After leveling, B is lowest, even though it looked highest on paper.',
          after: 'B wins by $2,000 and $4,000. The cheapest number on paper was the second most expensive in truth.',
        },
      },
      {
        say: `A subcontract needs a clear scope of work. Name what is in, name what is out, and name who does what is out.`,
        board: {
          title: 'A clear subcontract scope',
          lines: [
            'The drawings, specs and addenda it covers',
            'Inclusions: what is in, trade by trade',
            'Exclusions: what is out, and who does it',
            'Price, schedule, insurance, payment, retainage',
            'Flow-down: the sub accepts the prime contract’s terms',
          ],
        },
      },
      {
        check: {
          ask: `Which sentence is the clearest scope of work for a drywall subcontract?`,
          replies: [
            `Install drywall as needed.`,
            `Do the drywall for the building.`,
            `Supply and install 5/8-inch Type X board, Level 4 finish, per A-101 to A-105; no paint.`,
            `Drywall per the usual standard.`,
          ],
          right: 2,
          why: `A clear scope names the product, the finish level, the drawings that show where, and what is excluded. “As needed” and “usual standard” start arguments.`,
        },
      },
      { say: `Buy with care. The cheapest sub who fails costs more than a fair price. Check license, references, workload, and whether the sub can carry the job.` },
      {
        check: {
          ask: `A roofing budget is $90,000. After buyout, the roofer is committed at $96,000. What does that mean for the job?`,
          replies: [
            `Nothing. Overages fix themselves later.`,
            `A $6,000 hole to cover from savings elsewhere or contingency.`,
            `A $6,000 profit for the contractor.`,
            `The owner must pay the difference at once.`,
          ],
          right: 1,
          why: `Committed above budget is a shortfall. Buyout savings in other trades or contingency must cover it, or it comes out of profit.`,
        },
      },
      { say: `A flow-down clause passes the prime contract’s duties to the sub. If the owner needs notice in 14 days, the sub must tell you sooner.` },
      { say: `A gap is work nobody bought. An overlap is work bought twice. Gaps hurt more, because you find them on the job, at the price of an emergency.` },
      { say: `Order what takes longest first: windows, switchgear, elevators, custom millwork. Ask each supplier’s lead time at buyout, and log it.` },
      { say: `Before anyone starts, collect each sub’s insurance certificate and any bond. Then hold a kickoff and plan logistics: trailer, gates, laydown.` },
      {
        lab: {
          title: 'Find the gap before it finds you',
          at: 0,
          intro: `Come to the demonstration table. Renata has laid out three subcontract scopes for the same house: framing, drywall and finish carpentry.`,
          steps: [
            {
              do: 'Read the framing scope',
              see: 'It says, “Frame walls, floors and roof per sheets S-101 to S-104. Blocking not included.”',
            },
            {
              do: 'Read the finish carpentry scope',
              see: 'It says, “Install cabinets and trim. Wall blocking by others.” Renata taps the table: “Others.”',
            },
            {
              do: 'Name the gap',
              ask: 'Who is going to put the wood blocking behind the cabinets?',
              replies: [
                'Nobody has been assigned. That is a gap.',
                'The framer, automatically',
                'The drywall sub, automatically',
              ],
              right: 0,
              why: `Neither scope takes it, and one passes it to “others.” Each side assumes the other has it. This is a classic gap, and it appears as a change request at the worst moment.`,
            },
            {
              do: 'Close the gap',
              ask: 'What is the right fix, before award?',
              replies: [
                'Assign the blocking to one trade, in writing, in that trade’s scope',
                'Wait and see who asks for payment',
                'Tell both subs to work it out',
              ],
              right: 0,
              why: `Put it in exactly one scope, with a price. Waiting turns a small item into a dispute.`,
            },
          ],
          record: `In your own words: how would you find gaps between scopes on a real job?`,
          after: `Walk the scopes side by side. Wherever one says “by others,” find the others. That is how gaps get closed.`,
        },
      },
      {
        note: {
          prompt: `Write the five things every scope of work should state, in your own words.`,
          example: `The drawings it covers. What is in. What is out and who does it. The price and schedule. The insurance and payment terms.`,
        },
      },
      { pause: `Any questions? A job well bought is half built, so ask about buyout now.` },
    ],
    recap: [
      'Preconstruction runs from award to mobilization: re-read the contract, set the budget, buy out the work, order long-lead items, plan the site.',
      'Buyout is awarding every subcontract and purchase order. Compare each commitment with its budget to see savings or holes.',
      'Level competing bids to the same scope before comparing prices. The low number can leave out work you must then buy.',
      'A clear scope names the drawings, what is in, what is out and who does it. Gaps cost more than overlaps.',
    ],
    words: [
      { term: 'buyout', means: 'awarding all subcontracts and purchase orders for a job' },
      { term: 'cost code', means: 'a number that tags a cost to a trade or work item, often by CSI MasterFormat' },
      { term: 'bid leveling', means: 'adjusting bids to the same scope so they can be compared fairly' },
      { term: 'scope of work', means: 'the written description of what a subcontractor will and will not do' },
      { term: 'flow-down clause', means: 'a clause making a sub bound by the prime contract’s terms' },
      { term: 'long-lead item', means: 'something that takes a long time to make or deliver, like switchgear' },
    ],
    homework: {
      deed: 'Level three real quotes for something you want done',
      how: 'Get three real quotes for something small: a repair, a printing job, a move. Write what each one includes and leaves out. Add the missing items to each at a fair price, so they cover the same scope. Compare the leveled totals and choose.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'cm302-2',
    title: 'Paper that builds: submittals, RFIs and meetings',
    minutes: 13,
    goals: [
      'Move a submittal along its path and plan its timing',
      'Write a clear RFI that gets a useful answer',
      'Run a meeting with minutes, and track changes in a log',
    ],
    steps: [
      {
        say: `A building is bought on paper long before it is built. Nobody orders windows from a drawing. They order from shop drawings the architect has approved.`,
        board: {
          title: 'Paper That Builds',
          lines: [
            'Submittals: proof before purchase',
            'RFIs: questions in writing',
            'Meetings and minutes',
            'The change log',
          ],
        },
      },
      {
        say: `A submittal is what a sub or supplier sends to show what it will furnish. Four main kinds.`,
        board: {
          title: 'Submittals',
          lines: [
            'Shop drawings: how it will be made and fitted',
            'Product data: the manufacturer’s sheets',
            'Samples: color, texture, finish',
            'Mock-ups, certifications and test reports',
          ],
        },
      },
      {
        say: `The path is the same every time. Each stop is a place where it can sit on someone’s desk.`,
        board: {
          title: 'The submittal path',
          lines: [
            'Sub → general contractor: check and stamp',
            'General contractor → architect',
            'Architect reviews and returns it',
            'General contractor → sub, with a status',
          ],
        },
      },
      { say: `The architect marks it approved, approved as noted, revise and resubmit, or rejected. Wording varies by spec. On the last two, nothing is ordered.` },
      { say: `The review checks fit with the design intent. Your duties for quantities, dimensions, coordination and methods stay yours. A stamp does not move them.` },
      { say: `Keep a submittal log: spec section, who owes it, date needed on site, lead time, review time, status, and whose court the ball is in.` },
      {
        solve: {
          title: 'When must the submittal start?',
          prompt: 'Windows must be on site by June 1. Fabrication and delivery take 8 weeks after approval. Architect review takes 2 weeks. Plan for one resubmittal: 1 week to revise plus 2 weeks for the second review. Your own check before sending takes 1 week. How many weeks before June 1 must the package reach you?',
          answer: 14,
          unit: 'weeks',
          hints: [
            'Work backward from June 1. Start with the 8 weeks of fabrication and delivery.',
            'Add 2 weeks of review, 1 week of revision, 2 weeks of re-review and 1 week of your own check.',
          ],
          solution: 'Delivery 8 + first review 2 + revision 1 + second review 2 + your check 1 = 14 weeks. If you skip the resubmittal allowance and it comes back marked up, the windows are late.',
          after: 'Fourteen weeks before the day you need them. That is why the log starts on day one.',
        },
      },
      {
        check: {
          ask: `A window submittal comes back marked “revise and resubmit.” The sub says, “Release the order, we’ll fix it later.” What should you do?`,
          replies: [
            `Release the order. The review is only advice.`,
            `Release half the order, to save time.`,
            `Hold the order, have the sub revise and resubmit, and log the new date.`,
            `Order from another supplier without telling anyone.`,
          ],
          right: 2,
          why: `Revise and resubmit means the submittal does not yet match the design. Fabrication on it risks a wrong product you will pay to replace.`,
        },
      },
      { say: `The spec usually sets how long the architect has to review. Read that number, and count your own handling time as part of the clock.` },
      { say: `An RFI, a request for information, is a written question to the design team. Use it when the drawings are unclear, conflict, or are silent.` },
      {
        say: `A good RFI is easy to answer in one reply. It gives the reference, the question, your suggested answer and the date you need it.`,
        board: {
          title: 'RFI 014: Beam at gridline C',
          lines: [
            'Ref: S-201 detail 4 and A-301 section 2',
            'Plan shows W10 beam; section shows W12. Which governs?',
            'Proposed: W12, to match the section',
            'Needed by: Friday, to hold the steel order',
          ],
        },
      },
      {
        check: {
          ask: `Which RFI is the best?`,
          replies: [
            `Please clarify the structural drawings.`,
            `Beam at C is W10 on S-201, W12 on A-301. We propose W12. Please answer by Friday.`,
            `Why did you draw it this way?`,
            `We need to know what to do.`,
          ],
          right: 1,
          why: `It cites both sheets, states the conflict, offers an answer and gives a date. The others ask the architect to do the homework.`,
        },
      },
      { say: `An answer that adds cost or time is a change. Do not just build it. Give written notice within the contract’s deadline, and add it to your change log.` },
      { say: `Meetings: an owner-architect-contractor meeting weekly, plus coordination with the subs. Send an agenda before and minutes within a day or two.` },
      {
        say: `The change log is the list of every change in play. It tells you what is really owed, and what is still only a possibility.`,
        board: {
          title: 'The change log',
          lines: [
            'Number, description, source, who asked',
            'Cost and days beside each item',
            'Pending → priced → submitted → approved → executed',
            'Pending items are exposure, not revenue',
          ],
        },
      },
      {
        lab: {
          title: 'The conflict in the wall',
          at: 1,
          intro: `Come to the house frame. Renata is holding two sheets. The plan shows studs at 24 inches. The wall section beside it says 16.`,
          steps: [
            {
              do: 'Spot the conflict',
              see: 'Renata points to each sheet. “The crew starts this wall Monday. If they guess wrong, we tear it out. If they wait, we lose a day.”',
            },
            {
              do: 'Choose the first move',
              ask: 'What is the right first step?',
              replies: [
                'Frame at 24, since it is cheaper',
                'Write an RFI citing both sheets',
                'Frame at 16 and not mention it',
              ],
              right: 1,
              why: `Guessing is gambling with your own money. A clear RFI, with both references and a proposed answer, gets a fast reply.`,
            },
            {
              do: 'Read the answer',
              see: 'The architect answers: “Use 16 inches on center for the full wall.” That adds 6 studs and a half day of labor to the wall.',
            },
            {
              do: 'Decide the next step',
              ask: 'The answer adds cost. What now?',
              replies: [
                'Build it quietly and absorb the cost',
                'Give written notice of a possible change and add it to the log',
                'Ignore the answer',
              ],
              right: 1,
              why: `The answer changes the work. Notice in writing, inside the contract’s deadline, keeps your right to be paid and puts the item in the log.`,
            },
          ],
          record: `In your own words: why did the RFI go out before the crew picked up a nail?`,
          after: `A question asked early costs a few lines. The same question asked after the wall is up costs the wall.`,
        },
      },
      {
        note: {
          prompt: `Write an RFI for a conflict or gap you see in something real, with a reference, the question and a proposed answer.`,
          example: `Ref: floor plan and window schedule. The plan shows a 4-foot window at the sink; the schedule lists 3 feet. Proposed: 4 feet. Needed by next Tuesday.`,
        },
      },
      { pause: `Any questions? Submittals and RFIs are the paper that keeps the crew from building a guess.` },
    ],
    recap: [
      'A submittal goes sub to general contractor to architect and back. Hold the order on “revise and resubmit” or “rejected.”',
      'Plan submittal timing backward from the on-site date, allowing for review, lead time and one resubmittal.',
      'A good RFI cites the sheets, states the conflict, proposes an answer and gives a date. An answer that adds cost is a change.',
      'Send agendas, publish minutes quickly, and keep a change log that shows pending, priced and approved items.',
    ],
    words: [
      { term: 'submittal', means: 'shop drawings, product data or samples sent for approval before ordering' },
      { term: 'shop drawing', means: 'a detailed drawing showing how a product will be made and fitted' },
      { term: 'RFI', means: 'request for information: a written question to the design team' },
      { term: 'minutes', means: 'the written record of a meeting: decisions and action items' },
      { term: 'action item', means: 'a task from a meeting with a named owner and a due date' },
      { term: 'change log', means: 'the list of all changes pending or approved, with cost and time' },
    ],
    homework: {
      deed: 'Run a meeting with an agenda, minutes and action items',
      how: 'Hold a 15-minute meeting for a real group: a project team, a club or family. Send a three-item agenda ahead. At the meeting write down decisions and action items with an owner and a date. Send the minutes the same day and check that people did what they said.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'cm302-3',
    title: 'Cost control and earned value',
    minutes: 14,
    goals: [
      'Read a job cost report: budget, committed, spent and forecast',
      'Compute earned value measures: CV, SV, CPI and SPI',
      'Forecast the final cost from the work done so far',
    ],
    steps: [
      {
        say: `Cost control means knowing where the job will end up before you get there. The earlier you know, the more you can do about it.`,
        board: {
          title: 'Cost Control and Earned Value',
          lines: [
            'The job cost report',
            'Committed cost vs. cost to date',
            'Earned value: PV, EV, AC',
            'Forecasting the final cost',
          ],
        },
      },
      {
        say: `A job cost report has one row for each cost code. The columns say what you planned, what you promised, what you have paid and where it is heading.`,
        board: {
          title: 'One row of a cost report',
          lines: [
            'Concrete (Division 03)',
            'Revised budget $300,000',
            'Committed $288,000; spent to date $140,000',
            'Forecast final $292,000: under by $8,000',
          ],
        },
      },
      { say: `Revised budget is the original plus approved changes only. Committed is what you have promised in subcontracts and orders. Spent is what is billed.` },
      { say: `Committed cost shows the future bill early. A forecast is a monthly judgment: what is spent plus what remains to be paid. Spent alone is late news.` },
      { say: `But spending does not tell you progress. If you have spent half the budget, is the job half done? That is the question earned value answers.` },
      {
        say: `Earned value compares three numbers. All three are measured in dollars, so progress and cost can be compared directly.`,
        board: {
          title: 'The three numbers',
          lines: [
            'PV, planned value: work planned to date, at budget',
            'EV, earned value: work actually done, at budget',
            'AC, actual cost: what that work actually cost',
            'BAC: the whole job’s budget at completion',
          ],
        },
      },
      {
        say: `From the three come the measures. A negative variance, or an index below 1, always means trouble.`,
        board: {
          title: 'The measures',
          lines: [
            'CV = EV − AC    (negative: over budget)',
            'SV = EV − PV    (negative: behind schedule)',
            'CPI = EV ÷ AC   (below 1: over budget)',
            'SPI = EV ÷ PV   (below 1: behind schedule)',
            'EAC = BAC ÷ CPI (forecast final cost)',
          ],
        },
      },
      {
        say: `Here is a foundation. BAC is $200,000. By today it should be half done. It is actually 40 percent done. And $90,000 has been spent.`,
        board: {
          title: 'Foundation example',
          lines: [
            'PV = 50% × 200,000 = $100,000',
            'EV = 40% × 200,000 = $80,000;  AC = $90,000',
            'CV = 80,000 − 90,000 = −$10,000',
            'SV = 80,000 − 100,000 = −$20,000',
            'CPI = 0.89;  SPI = 0.80;  EAC = $225,000',
          ],
        },
      },
      { say: `The foundation is over budget and behind. If the cost efficiency continues, it will end at $225,000, which is $25,000 over its budget.` },
      {
        check: {
          ask: `EV is $60,000 and AC is $50,000. Which statement is true?`,
          replies: [
            `The work is over budget.`,
            `The work is under budget: CPI is 1.2.`,
            `The work is on budget: CPI is 1.0.`,
            `The work is behind schedule.`,
          ],
          right: 1,
          why: `CPI = 60,000 ÷ 50,000 = 1.2. Above 1 means the work done cost less than its budget. Schedule needs the planned value too, which was not given.`,
        },
      },
      {
        solve: {
          title: 'Find the cost performance index',
          prompt: 'A job has a BAC of $500,000. It is 40% complete, and $250,000 has been spent so far. What is the CPI? Give it to two decimal places.',
          answer: 0.8,
          tolerance: 0.01,
          hints: [
            'EV is the percent complete times the budget: 40% of $500,000.',
            'CPI = EV ÷ AC = 200,000 ÷ 250,000.',
          ],
          solution: 'EV = 0.40 × 500,000 = $200,000. AC = $250,000. CPI = 200,000 ÷ 250,000 = 0.80. Each dollar spent is earning only 80 cents of progress.',
          after: 'A CPI of 0.80. You are getting 80 cents of progress for every dollar spent.',
        },
      },
      {
        solve: {
          title: 'Forecast the final cost',
          prompt: 'For the same job, BAC is $500,000, the CPI is 0.80, and cost efficiency is expected to stay the same. What is the estimate at completion, EAC, in dollars?',
          answer: 625000,
          unit: 'dollars',
          accept: ['$625,000'],
          hints: [
            'EAC = BAC ÷ CPI.',
            '500,000 ÷ 0.80.',
          ],
          solution: 'EAC = BAC ÷ CPI = 500,000 ÷ 0.80 = $625,000. The job is heading $125,000 over budget. The time to act is now, not at 90 percent.',
          after: '$625,000. That is $125,000 over, found at the 40 percent mark, when there is still room to act.',
        },
      },
      { say: `EAC = BAC ÷ CPI assumes today’s efficiency continues. If a one-time problem caused the overrun, use AC + (BAC − EV): spent plus work left, at budget.` },
      { say: `EV is only as honest as percent complete. Measure physical progress: walls framed, feet of pipe laid. Not hours spent, and not dollars spent.` },
      { say: `Pending changes are not yet money. Keep them out of the revised budget until approved, but list them in your forecast as exposure.` },
      {
        check: {
          ask: `A crew has spent 50% of its budget and is only 35% complete. What does that tell you?`,
          replies: [
            `It is on budget; spending tracks progress.`,
            `It is under budget.`,
            `It is over budget: it has earned less than it has spent.`,
            `It is ahead of schedule.`,
          ],
          right: 2,
          why: `EV is 35% of budget and AC is 50%, so CPI is 0.70. Below 1 means the work is costing more than it should.`,
        },
      },
      {
        lab: {
          title: 'Count the walls',
          at: 1,
          intro: `Come to the house frame. Renata has a budget of $40,000 for the wall framing, 20 wall sections, and $27,000 spent. She wants a number, not a feeling.`,
          steps: [
            {
              do: 'Count the walls that are up',
              ask: 'Twelve of the twenty wall sections are framed and plumb. What is the percent complete?',
              replies: ['50%', '60%', '67%'],
              right: 1,
              why: `12 ÷ 20 = 0.60, or 60 percent. You measure what stands, not what was spent.`,
            },
            {
              do: 'Work out earned value',
              ask: 'The budget is $40,000. What is EV?',
              replies: ['$27,000', '$24,000', '$40,000'],
              right: 1,
              why: `EV = 60% × 40,000 = $24,000. That is the budgeted value of the work in place.`,
            },
            {
              do: 'Compare with the money spent',
              ask: '$27,000 was spent. What is CPI?',
              replies: ['Above 1, under budget', 'About 0.89, over budget', 'Exactly 1'],
              right: 1,
              why: `CPI = 24,000 ÷ 27,000 = 0.89. Below 1: each dollar buys 89 cents of walls.`,
            },
            {
              do: 'Forecast the finish',
              ask: 'At that efficiency the framing ends near $45,000. What should you do?',
              replies: [
                'Say nothing until it is done',
                'Report it now and find the cause while there is time',
                'Cut quality to catch up',
              ],
              right: 1,
              why: `A forecast is for acting. Tell the team now, find out why productivity is low, and fix it while 8 walls remain.`,
            },
          ],
          record: `In your own words: why does Renata count walls instead of asking how much was spent?`,
          after: `Count the work, price it at budget, and compare. That is earned value, no spreadsheet needed.`,
        },
      },
      {
        explain: {
          ask: `Explain why spending half the budget does not mean the job is half done, and how earned value fixes that.`,
          look: ['progress', 'budget', 'earned value', 'work', 'spent'],
          model: 'Money spent only tells me cost, not how much work is in place. Earned value measures the work actually done at its budgeted price, so I can compare it with what it cost and with what was planned.',
        },
      },
      { pause: `Any questions? Earned value is new to most people. Ask until the formulas feel like common sense.` },
    ],
    recap: [
      'A cost report compares revised budget, committed cost, cost to date and forecast. Committed cost shows the future bill early.',
      'Earned value uses PV, EV and AC. CV = EV − AC and SV = EV − PV. CPI = EV ÷ AC and SPI = EV ÷ PV. Below 1 is trouble.',
      'EAC = BAC ÷ CPI forecasts the final cost if efficiency continues. For a one-time overrun use AC + (BAC − EV).',
      'EV depends on measuring physical progress honestly: units installed, not hours or dollars spent.',
    ],
    words: [
      { term: 'committed cost', means: 'the amount promised through subcontracts and purchase orders' },
      { term: 'earned value (EV)', means: 'the budgeted value of the work actually completed' },
      { term: 'planned value (PV)', means: 'the budgeted value of the work scheduled to be done by now' },
      { term: 'actual cost (AC)', means: 'what the work completed has actually cost' },
      { term: 'CPI', means: 'cost performance index: EV ÷ AC; below 1 means over budget' },
      { term: 'SPI', means: 'schedule performance index: EV ÷ PV; below 1 means behind' },
      { term: 'EAC', means: 'estimate at completion: the forecast final cost' },
    ],
    homework: {
      deed: 'Compute earned value on a project you are doing',
      how: 'Pick a real project with a budget, such as a paper, a renovation or a garden. Write its total budget (money or hours). Estimate the percent actually done and what you have spent. Find EV, CPI and a forecast final cost with BAC ÷ CPI. Decide what you would change.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'cm302-4',
    title: 'Quality, the punch list and closeout',
    minutes: 14,
    goals: [
      'Tell quality assurance from quality control, and use inspections as hold points',
      'Run a punch list and tell substantial from final completion',
      'List the closeout package and work out final payment',
    ],
    steps: [
      {
        say: `Quality means building what the documents say. Not nicer, not cheaper. And you fix a defect while it is an hour’s work, not after it is covered.`,
        board: {
          title: 'Quality, Punch List and Closeout',
          lines: [
            'Quality assurance and quality control',
            'Inspections and tests',
            'Substantial completion and the punch list',
            'The closeout package and final payment',
          ],
        },
      },
      {
        say: `Two terms get confused. Quality assurance is the plan that keeps defects from happening. Quality control is the checking that finds them.`,
        board: {
          title: 'QA and QC',
          lines: [
            'QA: the plan that prevents defects',
            'QC: the inspections and tests that find them',
            'Inspect before covering: footings, rebar, rough-ins',
            'Rework costs the trade, the schedule and trust',
          ],
        },
      },
      { say: `Many owners require three phases of control. Preparatory: review specs before work. Initial: inspect the first piece. Follow-up: keep checking.` },
      { say: `The first piece done is the standard. A mock-up wall, a first-room finish. If it is accepted, every later one is compared with it.` },
      { say: `Others check your work too. The building department inspects footing, framing, rough-ins and final. Special inspectors check concrete and welds.` },
      {
        check: {
          ask: `Rebar is placed for a slab. The concrete trucks are arriving, but the required inspector is late. What is the right call?`,
          replies: [
            `Pour anyway, since the steel looks fine.`,
            `Hold the pour until the inspection is done and passed.`,
            `Pour half, and inspect the rest after.`,
            `Cover the rebar so it cannot be seen.`,
          ],
          right: 1,
          why: `An inspection is a hold point: you do not cover the work until it passes. Pouring on top makes any defect expensive to find and fix.`,
        },
      },
      { say: `When work does not match the documents, write a nonconformance report: what, a photo, why, the fix, who. Fix and re-inspect, or get acceptance.` },
      {
        lab: {
          title: 'The slump test',
          at: 2,
          intro: `Come to the materials bench. Amos has the slump cone out. This is a quick check on fresh concrete, run on the truck’s first load, before the pour.`,
          steps: [
            {
              do: 'Fill the cone in three layers',
              see: 'Amos fills it in three layers, rodding each layer 25 times with a steel rod. He strikes off the top flat.',
            },
            {
              do: 'Lift the cone straight up',
              see: 'He lifts it smoothly in about five seconds. The concrete sags and settles into a shorter mound.',
            },
            {
              do: 'Read the slump',
              ask: 'The spec says 4 inches, plus or minus 1. The mound sits 6 inches below the top of the cone. What do you do?',
              replies: [
                'Accept it; it is close',
                'Reject or hold the load; it is too wet',
                'Add more water to match',
              ],
              right: 1,
              why: `Six inches is outside the allowed 3 to 5. Too much water weakens concrete, so the load is held until the engineer or supplier says what to do.`,
            },
            {
              do: 'Cast the cylinders',
              ask: 'Cylinders from this load are broken in the lab to check strength. When is the main strength test usually run?',
              replies: ['The next day', 'At 28 days', 'After one year'],
              right: 1,
              why: `The standard check is at 28 days, with early breaks at 7 days to get a first look. Strength is specified at 28 days.`,
            },
          ],
          record: `In your own words: why is the slump test run before the pour and not after?`,
          after: `Cone, rod, lift, measure. A five-minute test that protects a whole slab.`,
        },
      },
      {
        say: `Substantial completion is when the owner can use the building for its intended purpose, even with small items left. The architect certifies it.`,
        board: {
          title: 'Substantial completion',
          lines: [
            'The owner can occupy or use it as intended',
            'The architect issues the certificate',
            'The warranty clock starts',
            'Utilities, insurance and security pass to the owner',
          ],
        },
      },
      {
        check: {
          ask: `A school is done, the owner can open it, and 40 small items remain: paint touch-ups, door hardware, loose trim. Is it substantially complete?`,
          replies: [
            `No. Everything must be done first.`,
            `Yes, if it can be used as intended and the architect certifies it.`,
            `No, until all 40 items are fixed.`,
            `Yes, but only if no punch list exists.`,
          ],
          right: 1,
          why: `Substantial completion means usable, not perfect. The small items go on a punch list and finish before final completion.`,
        },
      },
      {
        say: `The punch list is a list of small items. Each has a place, a trade and a date. You walk it yourself first, then with the owner and architect.`,
        board: {
          title: 'The punch list',
          lines: [
            'Item, location, trade, due date, status',
            'Pre-punch before the architect walks',
            'Walk room by room, with photos',
            'Finish small things fast: they are the owner’s last impression',
          ],
        },
      },
      { say: `Many owners hold back more than the open items are worth, such as 150 percent. The contract says. Finishing quickly gets that money back.` },
      {
        say: `At the end the owner gets the closeout package. Without it, you are not done, and final payment waits.`,
        board: {
          title: 'The closeout package',
          lines: [
            'O&M manuals: how to run and maintain it',
            'As-built (record) drawings',
            'Warranties and guarantees',
            'Attic stock, keys, training for the owner’s staff',
            'Final lien waivers; consent of surety',
          ],
        },
      },
      {
        solve: {
          title: 'Final payment',
          prompt: 'A job’s final contract sum is $2,000,000. The owner has paid $1,800,000 so far. Open punch items are worth $20,000, and the owner holds 150% of their value. What is the final payment owed once all else is complete, in dollars?',
          answer: 170000,
          unit: 'dollars',
          accept: ['$170,000'],
          hints: [
            'The holdback is 150% of $20,000.',
            'Final = contract sum − paid to date − holdback.',
          ],
          solution: 'Holdback = 1.5 × 20,000 = $30,000. Still owed = 2,000,000 − 1,800,000 = $200,000. Final payment now = 200,000 − 30,000 = $170,000. The $30,000 is released when the punch items are done.',
          after: '$170,000 now, $30,000 when the punch list is clear. Finishing a $20,000 list releases $30,000.',
        },
      },
      { say: `Final completion comes when the punch list and closeout are done. Then you send the final pay application with final waivers, and retainage goes out.` },
      { say: `Most contracts warrant workmanship for a year after substantial completion. A visit around month eleven catches problems while they are still yours.` },
      { say: `Last, hold a lessons-learned meeting. What worked, what did not, and who deserves thanks. A clean closeout is how you get hired again.` },
      {
        explain: {
          ask: `Explain the difference between substantial completion and final completion, and what each triggers.`,
          look: ['substantial', 'final', 'punch', 'warranty', 'payment'],
          model: 'Substantial completion is when the owner can use the building for its purpose, even with small items left. It starts the warranty and passes the building to the owner. Final completion comes when the punch list and closeout are done, which triggers final payment and the release of retainage.',
        },
      },
      { pause: `Any questions? Closeout is where a good job becomes a good reputation.` },
    ],
    recap: [
      'QA is the plan that prevents defects; QC is the inspection and testing that finds them. Inspections are hold points: no covering work until it passes.',
      'Three phases of control, preparatory, initial and follow-up, make the first piece of work the standard for all that follows.',
      'Substantial completion means usable as intended. The punch list finishes the small items, and final completion follows.',
      'The closeout package is O&M manuals, as-builts, warranties, spares, final waivers and the consent of surety. Then final payment is released.',
    ],
    words: [
      { term: 'quality assurance (QA)', means: 'the plan and process that prevent defects' },
      { term: 'quality control (QC)', means: 'the inspections and tests that find defects' },
      { term: 'hold point', means: 'a stage where work must be inspected before it can be covered' },
      { term: 'substantial completion', means: 'the stage when the owner can use the work as intended' },
      { term: 'punch list', means: 'a list of small items left to finish or fix near the end' },
      { term: 'as-built drawings', means: 'drawings marked to show the building as it was actually built' },
      { term: 'O&M manual', means: 'the manual on how to operate and maintain the building’s systems' },
    ],
    homework: {
      deed: 'Walk a real space and write a 15-item punch list',
      how: 'Choose a room or apartment you can walk, such as your own. Walk it slowly with a phone camera. Write at least 15 small items: a scuffed wall, a loose handle, a missing cover plate. For each note the place, the trade and a due date, and fix three of them.',
    },
  },

  // ═════════════════════════ Unit 2 · Practice ═════════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'cm302-5',
    title: 'Practice: a bid tab and a clean buyout',
    minutes: 13,
    goals: [
      'Level a real bid tab, adding what is missing and taking out what is doubled',
      'Total a buyout log and say what it means for the job',
      'Catch the buyout mistakes that cost the most',
    ],
    steps: [
      {
        say: `In lesson one you learned what buyout is. This unit is practice. Today you level bids the way a project manager does on a Tuesday morning.`,
        board: {
          title: 'Practice: The Bid Tab',
          lines: [
            'One worked example, together',
            'One you level yourself',
            'A buyout log on your own',
            'The mistakes that cost real money',
          ],
        },
      },
      {
        say: `A bid tab is a spreadsheet. Bidders go across the top. Down the side go the base bid, then every item of scope, so the gaps stand out.`,
        board: {
          title: 'The bid tab',
          lines: [
            'Columns: one bidder each',
            'Rows: base bid, then each scope item',
            'Mark each item: included, excluded, or unclear',
            'Add a fair price for every exclusion',
            'Take out anything already bought elsewhere',
          ],
        },
      },
      { say: `Read every bid for alternates and allowances too. An alternate is a priced option. An allowance is a placeholder sum the owner will settle later.` },
      { say: `Here is a plumbing package. Budget $160,000. Three bids came in. Watch for two things: work left out, and work already bought from someone else.` },
      {
        say: `A left out gas piping. C left out the permit and pipe insulation. B is complete, but it includes site water lines the sitework sub already owns.`,
        board: {
          title: 'Plumbing, leveled',
          lines: [
            'A: 148,000 + gas piping 9,500 = $157,500',
            'B: 161,000 − site water (overlap) 4,000 = $157,000',
            'C: 152,500 + permit 2,800 + insulation 5,200 = $160,500',
            'Low leveled bid: B, by $500 over A',
          ],
        },
      },
      { say: `B looked highest and is lowest. Notice the overlap. If you award B and never take out the site water, you pay for that pipe twice.` },
      {
        solve: {
          title: 'Level the mechanical bids',
          prompt: 'The HVAC budget is $340,000. Bid X: $318,000, excludes temperature controls (worth $24,000). Bid Y: $335,000, complete. Bid Z: $329,000, excludes test and balance (worth $7,500). What is the lowest bid after leveling, in dollars?',
          answer: 335000,
          unit: 'dollars',
          accept: ['$335,000'],
          hints: [
            'Level each bid: add the price of whatever it left out.',
            'X = 318,000 + 24,000. Y stays 335,000. Z = 329,000 + 7,500. Which is lowest?',
          ],
          solution: 'X = 318,000 + 24,000 = $342,000. Y = $335,000. Z = 329,000 + 7,500 = $336,500. Y is lowest at $335,000, and $5,000 under the $340,000 budget.',
          after: 'Y, at $335,000. X was the low number on paper and the highest in truth.',
        },
      },
      {
        say: `The mistakes that cost the most are not math errors. They are things nobody read.`,
        board: {
          title: 'Buyout mistakes',
          lines: [
            'Comparing bids before leveling them',
            'Missing an addendum the bidder never saw',
            'Forgetting alternates and allowances',
            'Awarding to a sub who cannot carry the job',
            'No written scope: the bid letter becomes the contract',
          ],
        },
      },
      {
        check: {
          ask: `A low bid does not acknowledge Addendum 2, which added twenty doors. What should you do before you award it?`,
          replies: [
            `Award it. The sub must build whatever the drawings show.`,
            `Ask the bidder in writing whether Addendum 2 is included, and level the bid if not.`,
            `Throw the bid out without asking.`,
            `Add the doors later as a change order to the owner.`,
          ],
          right: 1,
          why: `Ask, in writing, and level the bid to include the doors if they are missing. Award first and you start a dispute. The owner already paid for those doors in your price.`,
        },
      },
      { say: `Check the sub, not just the price. Is the license current? Can they bond the work? How much other work do they have? Call two references.` },
      { say: `Some contractors shop a low price to the other bidders to drive them down. That is bid shopping. It is unethical, and it burns your name with subs.` },
      { say: `On many public jobs you must list your subs with your bid and may not swap them without the owner’s OK. Check the rules in your state.` },
      {
        check: {
          ask: `A sub calls: “Tell me the low number and I’ll beat it.” What is the right answer?`,
          replies: [
            `Tell him, so the job saves money.`,
            `Tell him, but only on the phone.`,
            `Decline. Bid prices stay confidential, and every sub gets the same fair chance.`,
            `Give him a number a little below the real low bid.`,
          ],
          right: 2,
          why: `Sharing one sub’s price with another is bid shopping. Subs stop giving you their best number, and on public work it can break the law.`,
        },
      },
      { say: `Now one on your own: a buyout log. Five trades are bought. Add up what you saved and what you lost, and see where the job stands.` },
      {
        solve: {
          title: 'Total the buyout log',
          prompt: 'Budget vs. committed. Concrete: 300,000 vs 288,000. Framing: 180,000 vs 186,500. Roofing: 95,000 vs 91,200. Drywall: 120,000 vs 112,500. HVAC: 340,000 vs 335,000. What is the net buyout savings, in dollars? (Overages count against savings.)',
          answer: 21800,
          unit: 'dollars',
          accept: ['$21,800'],
          hints: [
            'For each trade, budget minus committed. Framing comes out negative.',
            '12,000 − 6,500 + 3,800 + 7,500 + 5,000.',
          ],
          solution: 'Concrete +12,000. Framing −6,500. Roofing +3,800. Drywall +7,500. HVAC +5,000. Net = 12,000 − 6,500 + 3,800 + 7,500 + 5,000 = $21,800 saved.',
          after: '$21,800 of savings. Most companies hold it as contingency until the job is done, not as profit on day one.',
        },
      },
      { say: `Check your own work. Add the column a second way: total budget minus total committed. If the two answers differ, one row is wrong.` },
      {
        note: {
          prompt: `Write your own five-line checklist for leveling a bid before you trust its number.`,
          example: `Did they see every addendum? What did they exclude? What did they include that someone else owns? Alternates and allowances? Can they carry the job?`,
        },
      },
      { pause: `Any questions on the bid tab? Leveling is where a project manager earns the fee on day one.` },
    ],
    recap: [
      'A bid tab puts bidders across the top and scope items down the side, so exclusions and overlaps stand out.',
      'Level by adding a fair price for what is left out and taking out what is already bought elsewhere.',
      'Total the buyout log two ways. Savings usually stay as contingency until the job is done.',
      'Bid prices stay confidential. Shopping one sub’s number to another is unethical, and on public jobs may be illegal.',
    ],
    words: [
      { term: 'bid tab', means: 'a spreadsheet comparing bidders item by item' },
      { term: 'exclusion', means: 'work a bidder states is not in the price' },
      { term: 'overlap', means: 'the same work bought from two parties' },
      { term: 'addendum', means: 'a change to the bid documents issued before bids are due' },
      { term: 'bid shopping', means: 'using one sub’s price to pressure others to bid lower' },
    ],
    homework: {
      deed: 'Build a real bid tab for three quotes and pick one',
      how: 'Pick something you really need: a phone plan, car insurance, a repair, a moving truck. Get three real quotes or price pages. In a spreadsheet, put the three across the top and list every feature or item down the side. Mark each one in, out or unclear. Add a fair price for what is missing. Compare the leveled totals, write two lines on which you would choose and why, and save the file.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'cm302-6',
    title: 'Practice: RFIs and submittals against the clock',
    minutes: 13,
    goals: [
      'Write an RFI that gets a fast, useful answer',
      'Find the float in a submittal and see when it is gone',
      'Spot an RFI answer that is really a change',
    ],
    steps: [
      {
        say: `In lesson two you learned the paths. Today you work them on a real problem, with the clock running.`,
        board: {
          title: 'Practice: RFIs and Submittals',
          lines: [
            'A bad RFI, made good',
            'Write one yourself',
            'Submittal float: how much time is left',
            'When an answer costs money',
          ],
        },
      },
      { say: `Here is the case. A two-story clinic. The framer finds that the duct on M-201 runs right through a beam shown on S-301. Work stops at that wall.` },
      {
        say: `The first RFI the foreman wrote says only, “What do we do about the beam?” Nobody can answer that quickly. Watch it get fixed.`,
        board: {
          title: 'A good RFI',
          lines: [
            'Cite the sheets and grid lines: M-201, S-301, at C-4',
            'State the conflict in one sentence',
            'Propose an answer: drop the duct below the beam',
            'Say the impact: work at C-4 is on hold',
            'Give a date: answer needed by Friday',
          ],
        },
      },
      { say: `Number every RFI, and send it through the log, not a text message. The log shows who has the ball and for how many days.` },
      { say: `A proposed answer is the key. The architect can say yes in a minute. A bare question makes them design it for you, and that takes a week.` },
      {
        code: {
          title: 'Write the RFI',
          kind: 'write',
          prompt: `Rewrite the foreman’s RFI in 50 to 130 words. Cite the sheets, state the conflict, propose an answer, say what is on hold, and give the date you need it.`,
          starter: `What do we do about the beam?`,
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Cites a sheet', uses: '[A-Z]-\\d{3}' },
            { name: 'Proposes an answer', uses: 'propose|suggest|recommend', flags: 'i' },
            { name: 'Says what is on hold', uses: 'hold|stopped|waiting|delay', flags: 'i' },
            { name: 'Gives a date needed', uses: 'by (monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\d)', flags: 'i' },
          ],
          hints: [
            `Open with the two sheets and the grid line where they clash.`,
            `Then say what you propose to do instead, and what work is waiting.`,
            `End with “Answer needed by Friday” or a date.`,
          ],
          solution: `RFI 014: Duct and beam conflict at grid C-4. Sheet M-201 shows the 24-by-12 supply duct running at 10 feet 6 inches. Sheet S-301 shows the W12 beam at the same height along grid C. The duct cannot pass. We propose to drop the duct below the beam to a bottom at 9 feet 4 inches, which still clears the 9-foot ceiling. Framing and duct work at C-4 are on hold until we hear back. Please confirm or give direction by Friday so the ceiling schedule holds.`,
          review: `Look for the sheets and grid line, one clear sentence of conflict, a proposed answer the designer can approve, what is on hold, and a date.`,
          after: `That RFI can be answered “Approved” in one word. That is the goal every time.`,
        },
      },
      { say: `Mistakes to catch: asking what the drawings already say, bundling five questions in one RFI, and using an RFI to ask for a price.` },
      {
        say: `Before you send any RFI, run it past three questions. If any answer is no, fix it first.`,
        board: {
          title: 'Before you hit send',
          lines: [
            'Did I search the drawings, specs and addenda first?',
            'Is it one question, with one proposed answer?',
            'Would a stranger understand it without a phone call?',
          ],
        },
      },
      { say: `Now submittals. Float is the time you have to spare between when it could arrive and when it is needed. Know it for every long-lead item.` },
      {
        say: `Worked example. Switchgear is needed on site in 24 weeks. Path: your check 1, review 2, fabrication 16, shipping 1. That is 20 weeks. Float is 4.`,
        board: {
          title: 'Submittal float',
          lines: [
            'Need date minus the whole path = float',
            'Path: check + review + fabrication + shipping',
            'A resubmittal eats float: revise + review again',
            'Float below zero: the item will be late',
          ],
        },
      },
      {
        solve: {
          title: 'How much float is left?',
          prompt: 'A storefront package reaches you 15 weeks before it is needed on site. Your check takes 1 week, architect review 2 weeks, fabrication 10 weeks and shipping 1 week. How many weeks of float are there?',
          answer: 1,
          unit: 'weeks',
          hints: [
            'Add the whole path: 1 + 2 + 10 + 1.',
            'Float = 15 − 14.',
          ],
          solution: 'Path = 1 + 2 + 10 + 1 = 14 weeks. Float = 15 − 14 = 1 week. A single resubmittal (a week to revise, two to review again) takes 3, and the storefront arrives 2 weeks late.',
          after: 'One week. One “revise and resubmit” and it is late. That item needs a phone call today, not an email next week.',
        },
      },
      {
        check: {
          ask: `The storefront comes back “revise and resubmit.” With 1 week of float, what is the best move?`,
          replies: [
            `Wait for the revised package to arrive on its own.`,
            `Call the sub and the architect, fix the comments together, and ask for a quick re-review.`,
            `Order the storefront anyway, as first submitted.`,
            `Tell the owner the building will be late.`,
          ],
          right: 1,
          why: `Pull the parties together and shorten the loop. Ordering an unapproved product risks paying twice, and waiting spends float you do not have.`,
        },
      },
      { say: `Float belongs to the job, not to the sub. Spend it on purpose, and tell your superintendent when an item is down to its last week.` },
      { say: `One more trap. Sometimes an RFI answer adds work. If the answer adds a steel lintel the drawings never showed, that answer is a change.` },
      {
        check: {
          ask: `An RFI answer adds a steel lintel not on the drawings. What should you do first?`,
          replies: [
            `Build it and say nothing. Good service wins jobs.`,
            `Refuse to build it.`,
            `Ask the architect to withdraw the answer.`,
            `Give written notice of a change within the contract’s deadline, and log it.`,
          ],
          right: 3,
          why: `Most contracts require written notice of a change within a set number of days. Miss it and you may lose the right to be paid for the lintel.`,
        },
      },
      { say: `Check your own logs every week. Sort RFIs and submittals by days open. Anything past its due date gets a phone call, not another email.` },
      {
        note: {
          prompt: `Write the five parts of a good RFI, and one line on what float means for a submittal.`,
          example: `Sheets and grid. The conflict. A proposed answer. What is on hold. The date needed. Float is the spare time between the path and the need date.`,
        },
      },
      { pause: `Questions on RFIs or float? On real jobs these two logs decide whether the schedule holds.` },
    ],
    recap: [
      'A good RFI cites the sheets, states the conflict, proposes an answer, says what is on hold and gives a date.',
      'Submittal float is the need date minus the whole path: your check, review, fabrication and shipping.',
      'A resubmittal eats float. With little float left, call people and shorten the loop.',
      'An RFI answer that adds work is a change: give written notice within the contract’s deadline.',
    ],
    words: [
      { term: 'grid line', means: 'a lettered or numbered reference line on the drawings that locates things' },
      { term: 'float', means: 'spare time before an item becomes late' },
      { term: 'need date', means: 'the day an item must be on site to keep the schedule' },
      { term: 'notice of change', means: 'the written notice a contract requires when work is added' },
    ],
    homework: {
      deed: 'Write a real request for information and send it',
      how: 'Find one real question you need answered by someone else: a landlord, a teacher, a utility, a shop. Write it like an RFI: the exact item or document, the problem in one sentence, the answer you propose, what is waiting on it, and the date you need a reply. Send it by email, save a copy, and note how long the answer took.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cm302-7',
    title: 'Practice: earned value on a monthly report',
    minutes: 14,
    goals: [
      'Work a full earned value check on a real month’s numbers',
      'Forecast the final cost and the efficiency needed to finish on budget',
      'Measure percent complete from work in place, not from money spent',
    ],
    steps: [
      {
        say: `You met PV, EV and AC in lesson three. Today we run them on a month-end report, the way you will every month on a real job.`,
        board: {
          title: 'Practice: Earned Value',
          lines: [
            'A month-six report, worked together',
            'Two new measures: VAC and TCPI',
            'One you work, then one on your own',
            'Where percent complete really comes from',
          ],
        },
      },
      {
        say: `The case: a $1.2 million office fit-out, month six. By plan it should be half done. Field counts say 45 percent is in place. Spent: $585,000.`,
        board: {
          title: 'Month six',
          lines: [
            'BAC $1,200,000',
            'PV = 50% × 1,200,000 = $600,000',
            'EV = 45% × 1,200,000 = $540,000',
            'AC = $585,000',
          ],
        },
      },
      {
        say: `Now the measures. Cost and schedule are both behind. The forecast puts the job $100,000 over at the end.`,
        board: {
          title: 'The measures',
          lines: [
            'CV = −$45,000;  SV = −$60,000',
            'CPI = 540 ÷ 585 = 0.92;  SPI = 540 ÷ 600 = 0.90',
            'EAC = 1,200,000 ÷ 0.923 = $1,300,000',
            'VAC = BAC − EAC = −$100,000',
            'ETC = EAC − AC = $715,000 still to spend',
          ],
        },
      },
      {
        say: `One more measure: TCPI, the to-complete performance index. It is the efficiency you need on the rest of the work to finish on budget.`,
        board: {
          title: 'TCPI',
          lines: [
            'TCPI = (BAC − EV) ÷ (BAC − AC)',
            'Work left ÷ money left',
            '(1,200,000 − 540,000) ÷ (1,200,000 − 585,000) = 1.07',
            'Above 1.10 is very hard to reach in practice',
          ],
        },
      },
      { say: `Read the numbers as a story. Behind on both counts, and the cost trend says the owner’s budget is in danger, or your profit is.` },
      { say: `So this job must run 7 percent better than budget from here on to come in on budget. It has been running 8 percent worse. Be honest about that.` },
      {
        solve: {
          title: 'Forecast the final cost',
          prompt: 'A job has a BAC of $800,000. PV is $400,000, EV is $360,000 and AC is $400,000. If the cost efficiency so far continues, what is the estimate at completion (EAC), to the nearest dollar?',
          answer: 888889,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$888,889'],
          hints: [
            'First CPI = EV ÷ AC = 360,000 ÷ 400,000.',
            'EAC = BAC ÷ CPI = 800,000 ÷ 0.9.',
          ],
          solution: 'CPI = 360,000 ÷ 400,000 = 0.90. EAC = 800,000 ÷ 0.90 = $888,889. The job is heading about $88,900 over its budget.',
          after: 'About $888,889. Eighty-nine thousand over, found in month six instead of at the end.',
        },
      },
      {
        check: {
          ask: `A drywall sub says, “We’re 60 percent done. We’ve billed 60 percent.” Your walk shows a third of the board hung. What is EV based on?`,
          replies: [
            `The billing: 60 percent.`,
            `The work in place: about 33 percent.`,
            `The average of the two.`,
            `Whatever the sub says next month.`,
          ],
          right: 1,
          why: `EV measures work actually done. Billing is money, not progress. Pay on what is in place, and earned value will tell the truth.`,
        },
      },
      {
        say: `Percent complete must come from the field. Three good ways, best first.`,
        board: {
          title: 'Measuring percent complete',
          lines: [
            'Units in place: 1,200 of 4,000 sheets hung = 30%',
            'Weighted steps: framed 20, hung 40, taped 30, done 10',
            'Milestones agreed in advance, never a guess',
            'Never: percent of budget spent',
          ],
        },
      },
      { say: `Weighted steps let you credit partial work fairly. A wall framed and hung, but not taped, earns 60 percent of its value.` },
      { say: `Common mistakes: using committed cost as AC, leaving approved changes out of BAC, and judging the job on one bad month. Watch the trend.` },
      { say: `The report goes up the line each month. Your boss wants the forecast, the reason, and what you are doing about it, in that order.` },
      { say: `Now one on your own. Work it, then check it a second way before you type the answer.` },
      {
        solve: {
          title: 'The efficiency needed to finish',
          prompt: 'A job has a BAC of $500,000. EV is $300,000 and AC is $330,000. What TCPI is needed to finish on budget? Give it to two decimal places.',
          answer: 1.18,
          tolerance: 0.01,
          hints: [
            'TCPI = (BAC − EV) ÷ (BAC − AC).',
            '(500,000 − 300,000) ÷ (500,000 − 330,000) = 200,000 ÷ 170,000.',
          ],
          solution: 'Work left = 500,000 − 300,000 = 200,000. Money left = 500,000 − 330,000 = 170,000. TCPI = 200,000 ÷ 170,000 = 1.18. The job would need to run 18% better than budget from here: not realistic. Re-forecast instead.',
          after: '1.18. When TCPI is that high, stop promising budget and give your boss an honest new forecast.',
        },
      },
      { say: `Check yourself: CPI below 1 must mean CV is negative. SPI below 1 must mean SV is negative. If the signs disagree, recheck your numbers.` },
      {
        check: {
          ask: `TCPI comes out at 1.18. What does that tell you?`,
          replies: [
            `The job is 18 percent ahead of schedule.`,
            `The job will make an 18 percent profit.`,
            `The rest of the work must cost 18 percent less than budgeted to finish on budget.`,
            `The job is exactly on budget.`,
          ],
          right: 2,
          why: `TCPI is work left divided by money left. At 1.18 the remaining work must be done 18 percent cheaper than planned. That rarely happens.`,
        },
      },
      {
        explain: {
          ask: `Explain why percent of budget spent is not the same as percent complete, and how you would measure progress instead.`,
          look: ['spent', 'work', 'in place', 'units', 'earned'],
          model: 'Money spent shows what the work cost, not how much is done. A job can spend half its budget and be only a third built. Measure progress from work in place, by units installed or agreed weighted steps, and that gives the earned value.',
        },
      },
      { pause: `Any questions? Earned value is only arithmetic. Honest field counts are what make it work.` },
    ],
    recap: [
      'Run PV, EV and AC every month: CV, SV, CPI, SPI, then EAC, ETC and VAC.',
      'TCPI = (BAC − EV) ÷ (BAC − AC) is the efficiency needed to finish on budget. Above about 1.10, re-forecast.',
      'Percent complete comes from work in place: units installed, weighted steps or agreed milestones, never money spent.',
      'Check signs: a CPI below 1 must go with a negative CV. Watch the trend, not one month.',
    ],
    words: [
      { term: 'ETC', means: 'estimate to complete: what is still to be spent, EAC minus AC' },
      { term: 'VAC', means: 'variance at completion: BAC minus EAC' },
      { term: 'TCPI', means: 'to-complete performance index: work left divided by money left' },
      { term: 'units in place', means: 'progress measured by counting installed quantities' },
      { term: 'weighted steps', means: 'progress credit given for each stage of a task, by agreed shares' },
    ],
    homework: {
      deed: 'Run earned value on one of your own goals for a week',
      how: 'Pick a goal with a count: pages of a book, workouts, hours of study, money saved. Set a budget (say, 7 hours) and a plan by day. After the week, write PV (planned to date), EV (actually done), and AC (what it really cost you, in hours or dollars). Work out CPI, SPI and a forecast, in a spreadsheet or on paper, and write one line on what you will change.',
      link: 'https://www.pmi.org/learning/library/earned-value-management-systems-analysis-8026',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'cm302-8',
    title: 'Practice: inspections and a real punch walk',
    minutes: 14,
    goals: [
      'Walk a wall before it is covered and find what must be fixed first',
      'Write a punch item anyone can find and close',
      'Plan how long a punch list will take to clear',
    ],
    steps: [
      {
        say: `In lesson four you learned QA, QC and closeout. Today you walk work with your own eyes. That is where quality is won or lost.`,
        board: {
          title: 'Practice: Inspections and Punch',
          lines: [
            'The cover inspection, at the frame',
            'Writing a punch item that gets closed',
            'How long the list will take',
            'Checking your own work',
          ],
        },
      },
      { say: `Before drywall goes up, the wall is open. Pipes, wires, blocking and fire blocking are all visible. Cover it, and every fix costs ten times more.` },
      {
        say: `So the walk before cover is a hold point. Here is what a good project manager looks for, wall by wall.`,
        board: {
          title: 'Before drywall: look for',
          lines: [
            'Steel plates where pipes or wires are near a stud face',
            'Blocking for cabinets, grab bars, handrails, TVs',
            'Fire blocking and sealed holes where the code asks',
            'Insulation in place; rough-in inspections signed off',
            'Photos of every wall, for the as-builts',
          ],
        },
      },
      {
        lab: {
          title: 'The walk before drywall',
          at: 1,
          intro: `Come to the house frame. Renata wants to hang board tomorrow. Walk the bathroom wall with her and tell her if she can.`,
          steps: [
            {
              do: 'Look at the bored holes in the studs',
              see: 'A water line runs through a hole drilled about half an inch from the face of a stud. There is no steel plate over it.',
            },
            {
              do: 'Decide what the pipe needs',
              ask: 'What must go on before drywall?',
              replies: [
                'A steel nail plate over the stud face at the pipe',
                'A strip of tape on the pipe',
                'Nothing. Drywall screws are short.',
              ],
              right: 0,
              why: `The codes call for a steel plate where a pipe or cable is within 1¼ inches of the stud face. A screw through that pipe is a leak inside a finished wall.`,
            },
            {
              do: 'Check behind the toilet',
              see: 'The plans show a grab bar beside the toilet. There is no blocking between the studs where it goes.',
            },
            {
              do: 'Give Renata your answer',
              ask: 'Can the board go up tomorrow?',
              replies: [
                'No. Plate the pipe, add the blocking, photograph it, then pass the inspection',
                'Yes. Fix the rest after the drywall',
                'Yes, if the drywall crew is careful',
              ],
              right: 0,
              why: `This is a hold point. Fix, photograph, and get the inspection signed. Opening a finished wall later costs far more than one day now.`,
            },
          ],
          record: `In your own words: what would you check on any wall before it is covered?`,
          after: `One day to fix it now. A week, a patch and an unhappy owner to fix it after paint. That is why the walk matters.`,
        },
      },
      { say: `Notice what happened. Two small misses, and the right call was to hold one crew a day. Saying no on time is part of the job.` },
      { say: `Inspectors from the city check code. You check the contract too: the right product, the right place, and what the specs ask for.` },
      { say: `Near the end comes the punch walk. Most lists fail for one reason: the items are vague. “Fix door” helps nobody find it, or know when it is done.` },
      {
        say: `A good punch item has five parts. Anyone on site can find it, fix it and prove it fixed.`,
        board: {
          title: 'A punch item that closes',
          lines: [
            'Where: room number and wall or item',
            'What: the defect, in plain words',
            'Who: the trade responsible',
            'When: the due date',
            'Proof: a photo, before and after',
          ],
        },
      },
      {
        check: {
          ask: `Which punch item is written best?`,
          replies: [
            `Fix paint.`,
            `Room 104, north wall: 6-inch scuff at the door handle. Painter. Due Friday. Photo 22.`,
            `Paint looks bad in some rooms.`,
            `Painter to touch up as needed.`,
          ],
          right: 1,
          why: `It says where, what, who, when and links a photo. The others start a hunt and an argument about when it is done.`,
        },
      },
      { say: `Punch lists have a habit. New items appear while old ones close. So plan the time by the net rate, not by how fast the crew works.` },
      {
        solve: {
          title: 'How long to clear the punch list?',
          prompt: 'A punch list has 120 open items. The crews close about 18 items a day, but the walks keep finding about 6 new items a day. At that rate, how many working days until the list is clear?',
          answer: 10,
          unit: 'days',
          hints: [
            'Each day the list shrinks by the items closed minus the items added.',
            '120 ÷ (18 − 6).',
          ],
          solution: 'Net rate = 18 − 6 = 12 items a day. 120 ÷ 12 = 10 working days. Counting only the 18 a day would promise 7 days, and you would miss it.',
          after: 'Ten days, not seven. Plan on the net rate and you keep your word to the owner.',
        },
      },
      {
        say: `So the punch list is a small schedule of its own. Track it every day.`,
        board: {
          title: 'Tracking the punch list',
          lines: [
            'Open, closed and added, counted daily',
            'Net rate = closed − added',
            'Days left = open items ÷ net rate',
            'Oldest items first: they block final payment',
          ],
        },
      },
      { say: `The biggest mistake on a punch walk is walking it alone. Walk with the architect and the owner, so the list is agreed once and not argued twice.` },
      {
        check: {
          ask: `On the final walk the owner adds “upgrade the lobby tile.” It was never in the drawings. How do you list it?`,
          replies: [
            `Add it to the punch list for the tile sub.`,
            `Refuse to discuss it.`,
            `Ignore it and hope it is forgotten.`,
            `Keep it off the punch list and price it as a possible change.`,
          ],
          right: 3,
          why: `Punch is work that does not meet the contract. New work is a change, priced and approved before it is done. Mixing the two delays final payment.`,
        },
      },
      { say: `Check your own work. Close an item only with a photo. Before you call the list done, walk it once more yourself, alone, with fresh eyes.` },
      { say: `And sort the list by trade before you send it. Each trade gets only its own items, with room numbers in order, so a crew can walk it once.` },
      {
        note: {
          prompt: `Write three punch items for a room you know, each with where, what, who, when and proof.`,
          example: `Bedroom 2, closet door: rubs at the top. Carpenter. Monday. Photo 4.`,
        },
      },
      { pause: `Questions on the walk or the punch list? The last ten percent of a job is where reputations are made.` },
    ],
    recap: [
      'The walk before cover is a hold point: plates over pipes and wires near the stud face, blocking, fire blocking, rough-in sign-offs, photos.',
      'A punch item names where, what, who, when, and has a photo. Vague items never close.',
      'Plan punch time by the net rate: items closed minus items added each day.',
      'New work found at the walk is a change, not punch. Price it separately.',
    ],
    words: [
      { term: 'cover inspection', means: 'the check of work inside a wall or floor before it is closed up' },
      { term: 'nail plate', means: 'a steel plate on a stud that guards a pipe or wire from screws and nails' },
      { term: 'blocking', means: 'wood fitted between studs to carry something hung on the wall' },
      { term: 'fire blocking', means: 'material that closes hidden spaces so fire and smoke cannot travel through them' },
      { term: 'net rate', means: 'items closed minus items added in the same time' },
    ],
    homework: {
      deed: 'Punch-walk one room of your home and close one item',
      how: 'Walk one room you live in as if handing it to an owner. Write at least ten punch items, each with where, what, who would fix it, a due date and a photo. Fix one small, safe item yourself (a loose cabinet knob, a scuff, a sticky drawer) and take an after photo. Anything electrical, gas or structural goes on the list for a licensed pro, not for you.',
    },
  },

  // ═════════════════════════ Unit 3 · On the Job ═════════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'cm302-9',
    title: 'On the job: running the weekly owner meeting',
    minutes: 13,
    goals: [
      'Run an owner-architect-contractor meeting from a written agenda',
      'Write minutes whose action items get done',
      'Send the minutes out the same day, accurate and fair',
    ],
    steps: [
      {
        say: `Now the work as it is really done. This unit is four cases from a real job. First case: Tuesday’s meeting with the owner and the architect.`,
        board: {
          title: 'On the Job: The OAC Meeting',
          lines: [
            'The case: a three-story medical office',
            'The agenda that keeps it to an hour',
            'Minutes and action items',
            'Sending them out, and keeping them honest',
          ],
        },
      },
      { say: `You are the project manager. Every Tuesday at nine the owner’s rep, the architect and your superintendent meet in the site trailer. You run it.` },
      { say: `This meeting is called the OAC: owner, architect, contractor. Most jobs hold one weekly or every other week. The contract often says how often.` },
      {
        say: `Send the agenda the day before. Same order every week, so people come ready.`,
        board: {
          title: 'A standing agenda',
          lines: [
            'Safety first: incidents, near misses, the week ahead',
            'Schedule: last week, the three-week look-ahead',
            'Open RFIs and submittals, oldest first',
            'Changes: pending and approved',
            'Owner items; next meeting date',
          ],
        },
      },
      { say: `Most teams run their logs in project software such as Procore or Autodesk Construction Cloud. Print or share the logs, sorted by days open.` },
      { say: `Today the owner’s rep, Dana, says the fire marshal wants a second exit sign at the stair. The architect says he will look into it.` },
      {
        say: `That last sentence is how jobs drift. An action item needs three things, or it will still be open next week.`,
        board: {
          title: 'An action item',
          lines: [
            'What: the task, in one line',
            'Who: one named person, not a company',
            'When: a date',
            'Example: Issue sketch for exit sign at Stair 2 — Ken L. — Fri',
          ],
        },
      },
      {
        check: {
          ask: `Which action item is most likely to get done?`,
          replies: [
            `Architect to look into exit signage.`,
            `Exit signs: TBD.`,
            `Ken Lee (architect) to issue a sketch for the Stair 2 exit sign by Friday 3/14.`,
            `Team to discuss exit signs next week.`,
          ],
          right: 2,
          why: `It names one person, the exact task and a date. Everyone will know next Tuesday whether it is done.`,
        },
      },
      {
        say: `Minutes are a record, not a story. Each item gets a number that never changes, so it can be tracked from week to week until it is closed.`,
        board: {
          title: 'Minutes that hold up',
          lines: [
            'Numbered items: 12.04 = meeting 12, item 4',
            'Decisions and actions, not every word said',
            'Facts only: no blame, no spin',
            'Out within 24 hours',
            'Correct in writing by the next meeting, or they stand',
          ],
        },
      },
      { say: `That last line matters. Many teams write: “These minutes stand as accurate unless corrected in writing before the next meeting.”` },
      { say: `Minutes can end up as evidence in a claim. Write them so you would be glad to read them aloud to a judge: fair to everyone, including you.` },
      {
        check: {
          ask: `The electrician was late again. Which line belongs in the minutes?`,
          replies: [
            `The electrician was useless again this week.`,
            `Electrical rough-in at Level 2 finished 3/12, five days after the 3/7 look-ahead date.`,
            `We all know who is holding up this job.`,
            `Leave it out to keep the peace.`,
          ],
          right: 1,
          why: `State the fact and the dates. It is fair, it cannot be argued, and it is the record you will need if the delay turns into a claim.`,
        },
      },
      { say: `Keep side issues out. Two people arguing a detail? Write an action item for them to meet after, and move on to the next item.` },
      { say: `Watch the cost of the meeting too. Eight people for ninety minutes is a lot of paid time. Start on time, keep to the agenda, end early.` },
      {
        solve: {
          title: 'What does the meeting cost?',
          prompt: 'Eight people attend the weekly meeting. It runs 1.5 hours. Their time costs an average of $85 an hour. What does one meeting cost, in dollars?',
          answer: 1020,
          unit: 'dollars',
          accept: ['$1,020'],
          hints: [
            'Person-hours first: 8 × 1.5.',
            '12 person-hours × $85.',
          ],
          solution: '8 × 1.5 = 12 person-hours. 12 × $85 = $1,020 a meeting. Over a 40-week job that is $40,800. Cutting it to an hour saves $13,600.',
          after: 'About a thousand dollars a meeting. A tight agenda is money.',
        },
      },
      {
        code: {
          title: 'Write the minutes’ action items',
          kind: 'write',
          prompt: `Write the action items from today’s meeting, three or more, one per paragraph. Each must name what, one person by name, and a date.`,
          starter: `Architect to look into exit signs.`,
          tests: [
            { name: 'Three or more items', paragraphs: [3, null] },
            { name: 'Between 30 and 120 words', words: [30, 120] },
            { name: 'Each item has a date', count: '\\b(by|due) (mon|tue|wed|thu|fri|\\d)', min: 3, flags: 'i' },
            { name: 'Uses item numbers', uses: '\\d+\\.\\d+' },
            { name: 'No vague “look into” or “TBD”', lacks: 'look into|tbd|as needed', flags: 'i' },
          ],
          hints: [
            `Number each item, like 12.04, and put each on its own paragraph.`,
            `Name one person for each, and end with “by Friday 3/14” or “due 3/18”.`,
            `Replace “look into” with what they will actually deliver.`,
          ],
          solution: `12.04 Ken Lee (architect) to issue a sketch for the second exit sign at Stair 2, by Friday 3/14.

12.05 Maria Ortiz (superintendent) to send the updated three-week look-ahead with the Level 2 electrical dates, by Thursday 3/13.

12.06 Sam Patel (project manager) to price the exit sign change and send it to Dana, due 3/18.`,
          review: `Look for one person named in each item, a concrete deliverable rather than “look into”, a date on each, and a number that can be tracked.`,
          after: `Next Tuesday, every one of those can be answered done or not done. That is a meeting that moves the job.`,
        },
      },
      {
        note: {
          prompt: `Write the five lines of your own standing agenda for a weekly job meeting.`,
          example: `Safety. Schedule and look-ahead. RFIs and submittals. Changes. Owner items and next date.`,
        },
      },
      { pause: `Questions about the meeting? You will run hundreds of them. Make each one short and useful.` },
    ],
    recap: [
      'The weekly OAC meeting runs from a standing agenda: safety, schedule, RFIs and submittals, changes, owner items.',
      'An action item names what, one person and a date. “Look into it” is not an action.',
      'Minutes are numbered, factual and out within 24 hours; corrections come in writing by the next meeting.',
      'Meetings cost real money. Start on time, keep to the agenda, end early.',
    ],
    words: [
      { term: 'OAC meeting', means: 'the regular meeting of the owner, architect and contractor' },
      { term: 'agenda', means: 'the list of topics for a meeting, sent before it' },
      { term: 'minutes', means: 'the written record of a meeting’s decisions and action items' },
      { term: 'action item', means: 'a task from a meeting with one owner and a due date' },
      { term: 'owner’s rep', means: 'the person who speaks for the owner on the project' },
    ],
    homework: {
      deed: 'Run a real short meeting with an agenda and send the minutes',
      how: 'Plan a 20-minute meeting about something real: a family trip, a club event, a group assignment. Send a five-line agenda a day ahead. Run it, keep to time, and write the minutes: decisions, then numbered action items with one person and a date each. Send them within 24 hours and keep a copy.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'cm302-10',
    title: 'On the job: the monthly cost report to your boss',
    minutes: 14,
    goals: [
      'Build a month-end forecast from cost to date and cost to complete',
      'Find the projected profit and the fade from the estimate',
      'Report bad news early, plainly and with a plan',
    ],
    steps: [
      {
        say: `Second case. It is the 28th. Your operations manager emails: “Need your month-end forecast on the clinic by Monday.” Here is how it is done.`,
        board: {
          title: 'On the Job: The Cost Report',
          lines: [
            'Where the numbers come from',
            'Cost to complete, line by line',
            'Projected profit and fade',
            'Telling your boss: the email',
          ],
        },
      },
      { say: `Cost to date comes from the company’s accounting system, such as Sage 300 CRE, Viewpoint Vista or a smaller one. It is invoices and payroll posted.` },
      { say: `Committed cost comes from your subcontracts and purchase orders. Your field counts give progress. You put them together, usually in a spreadsheet.` },
      {
        say: `For every cost code you forecast cost to complete: what it will still take to finish. Then the projected final cost is simple.`,
        board: {
          title: 'The forecast, line by line',
          lines: [
            'Cost to complete: what is still to be spent',
            'Projected final = cost to date + cost to complete',
            'Variance = revised budget − projected final',
            'Sum the lines; add your remaining contingency',
          ],
        },
      },
      { say: `Cost to complete is a judgment, not a formula. Use what is still owed on subcontracts, the crew-days left, and the earned value trend.` },
      {
        say: `Then the job’s profit. The difference from the estimated profit is called fade if it shrinks and gain if it grows.`,
        board: {
          title: 'Profit and fade',
          lines: [
            'Projected profit = contract − projected final cost',
            'Estimated profit: what the bid carried',
            'Fade = estimated profit − projected profit',
            'Report fade the month you see it',
          ],
        },
      },
      {
        solve: {
          title: 'The projected profit',
          prompt: 'The contract is $2,400,000. Cost to date is $1,500,000. Your line-by-line cost to complete totals $820,000. The bid carried an estimated profit of $144,000. What is the projected profit, in dollars?',
          answer: 80000,
          unit: 'dollars',
          accept: ['$80,000'],
          hints: [
            'Projected final cost = 1,500,000 + 820,000.',
            'Projected profit = 2,400,000 − 2,320,000.',
          ],
          solution: 'Projected final cost = 1,500,000 + 820,000 = $2,320,000. Projected profit = 2,400,000 − 2,320,000 = $80,000. Fade = 144,000 − 80,000 = $64,000.',
          after: '$80,000, which is a $64,000 fade from the bid. That is the line your boss reads first.',
        },
      },
      {
        check: {
          ask: `The job is fading. A coworker suggests moving $30,000 of concrete cost into the sitework code, which has room. What is that?`,
          replies: [
            `Smart budgeting.`,
            `Hiding the truth: the costs belong where they were spent, and the report must show it.`,
            `Required by most contracts.`,
            `Fine, if done before the month closes.`,
          ],
          right: 1,
          why: `Miscoding hides the problem and ruins the cost history the next estimate is built from. Report the real numbers and the plan to recover.`,
        },
      },
      { say: `Contingency is not a slush fund. Spend it only on real risks you planned for, log each use, and show what remains in every report.` },
      { say: `The worst habit in the trade is holding bad news until the job ends. A fade found in month four can be fought. In month twelve it is just a loss.` },
      { say: `Billing must be honest too. Bill the owner for work actually in place, no more. Billing ahead of the work is overbilling, and it misleads everyone.` },
      {
        say: `Your email to the boss has four parts. Short, numbers first, then the plan.`,
        board: {
          title: 'The forecast email',
          lines: [
            'The headline: projected profit and change',
            'Why: the two or three lines that moved',
            'The plan: what you are doing, and by when',
            'What you need: a decision or help, if any',
          ],
        },
      },
      {
        code: {
          title: 'Write the forecast email',
          kind: 'write',
          prompt: `Write the email to your operations manager in 60 to 150 words: the projected profit and the fade, why, what you will do about it, and what you need.`,
          starter: `Hi, the job is going okay.`,
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Gives the dollar figures', count: '\\$\\s?\\d', min: 2 },
            { name: 'Says why', uses: 'because|due to|caused|driven by', flags: 'i' },
            { name: 'States a plan', uses: 'plan|will|recover|next', flags: 'i' },
            { name: 'No vague “going okay”', lacks: 'going okay|fine for now', flags: 'i' },
          ],
          hints: [
            `Start with the headline: “Projected profit is $80,000, down $64,000 from the bid.”`,
            `Give the two causes in one or two sentences.`,
            `Close with what you will do by a date, and any decision you need.`,
          ],
          solution: `Hi Tom,

The clinic now projects a profit of $80,000, down $64,000 from the $144,000 we bid. The fade is mainly due to two lines. Concrete is $38,000 over because of the rock at the north footings, and drywall labor is $22,000 over on the curved walls.

Plan: I will submit the rock as a differing site condition this week, and I am meeting the drywall foreman Thursday to change the crew mix. I will send an updated forecast on the 15th.

I need your OK to spend $5,000 on a geotechnical letter to support the rock claim.

Sam`,
          review: `Look for the numbers first, the real causes, a plan with dates, and a clear ask. No softening, no blame.`,
          after: `Bad news, early and with a plan. Bosses trust the manager who writes that email.`,
        },
      },
      { say: `Keep a copy of every monthly forecast. When the job closes, compare them with the final. That is how your forecasting gets better.` },
      { say: `One more rule: a forecast is your best honest estimate, not a promise and not a hope. If you do not know a number yet, say so and give a range.` },
      {
        check: {
          ask: `When should a project manager tell the boss about a likely $60,000 fade?`,
          replies: [
            `At the end of the job, when it is certain.`,
            `Only if the boss asks.`,
            `After trying to fix it quietly for a few months.`,
            `In this month’s report, with the cause and a plan.`,
          ],
          right: 3,
          why: `Early news gives the company time to act: claim it, recover it, or plan for it. Late news only leaves a loss and a lost trust.`,
        },
      },
      {
        explain: {
          ask: `Explain how you would forecast the final cost of a job, and why you would report a fade the month you find it.`,
          look: ['cost to date', 'cost to complete', 'projected', 'fade', 'early'],
          model: 'For each cost code, add the cost to date from accounting and my honest cost to complete from subcontracts, crew-days left and the earned value trend. The sum is the projected final cost, and the contract less that is the projected profit. I report fade the month I find it because there is still time to recover it or plan for it.',
        },
      },
      { pause: `Questions about the cost report? It is the page that decides how your company sees you.` },
    ],
    recap: [
      'Projected final cost = cost to date (accounting) + cost to complete (your judgment), line by line.',
      'Projected profit = contract − projected final cost. Fade is the drop from the bid’s profit.',
      'Never miscode costs or bill ahead of the work. The report must tell the truth.',
      'Report bad news early, in four parts: headline numbers, why, the plan, what you need.',
    ],
    words: [
      { term: 'cost to date', means: 'what has been spent and posted so far' },
      { term: 'cost to complete', means: 'the forecast of what is still to be spent to finish' },
      { term: 'projected final cost', means: 'cost to date plus cost to complete' },
      { term: 'fade', means: 'a drop in projected profit from the estimate' },
      { term: 'overbilling', means: 'billing the owner for more work than is actually in place' },
    ],
    homework: {
      deed: 'Write a cost-to-complete forecast for a real cost in your life',
      how: 'Pick a real budget with a few lines: a month’s spending, a trip, a semester. In a spreadsheet, list each line with its budget, what you have spent so far and your honest cost to complete. Add up the projected final, compare it with the budget, and write a four-part note to yourself: the headline, why, your plan and what you need.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'cm302-11',
    title: 'On the job: pricing and presenting a change order',
    minutes: 14,
    goals: [
      'Price a change with the markups the contract allows',
      'Send a change order request the owner can approve quickly',
      'Know what to do when the price is not yet agreed',
    ],
    steps: [
      {
        say: `Third case. The clinic’s owner wants a wall moved and six more outlets in an exam suite. Dana asks, “What will it cost, and will it delay us?”`,
        board: {
          title: 'On the Job: A Change Order',
          lines: [
            'From request to signed change order',
            'Pricing with the contract’s markups',
            'Time: does it touch the critical path?',
            'The request the owner can sign',
          ],
        },
      },
      {
        say: `The path is the same on most jobs. The names vary by contract, so use your contract’s words.`,
        board: {
          title: 'The change path',
          lines: [
            'Request or new information arrives',
            'Potential change order (PCO): logged, numbered',
            'Price from the subs; your own cost; the markups',
            'Change order request sent to the owner',
            'Signed change order: only now is the contract changed',
          ],
        },
      },
      { say: `Log it the day it appears, even before it is priced. A change you forget to log is a change you do the work for and never get paid for.` },
      { say: `Get the sub’s price in writing, broken down: labor hours, materials, equipment. A lump sum with no detail is hard for an owner to accept.` },
      {
        say: `Then add your own cost and the markups. The contract sets them. Here: 5 percent on subcontract work, 10 percent on your own, then 1 percent bond.`,
        board: {
          title: 'Pricing the change',
          lines: [
            'Subcontract cost + its markup',
            'Your own cost (supervision, cleanup) + its markup',
            'Subtotal, then bond and insurance as the contract allows',
            'Time: days added, if the critical path moves',
          ],
        },
      },
      {
        solve: {
          title: 'Price the change order',
          prompt: 'The electrical and framing subs together quote $12,400. Your own added supervision and cleanup cost $1,500. The contract allows 5% markup on subcontract work and 10% on your own work, then 1% for the bond on the subtotal. What is the change order price, in dollars, to the cent?',
          answer: 14816.7,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$14,816.70'],
          hints: [
            'Subs: 12,400 × 1.05. Your own: 1,500 × 1.10.',
            '13,020 + 1,650 = 14,670. Then × 1.01.',
          ],
          solution: 'Subs: 12,400 × 1.05 = 13,020. Own work: 1,500 × 1.10 = 1,650. Subtotal = 14,670. Bond: 14,670 × 0.01 = 146.70. Price = $14,816.70.',
          after: '$14,816.70. Every number traces back to a quote or the contract. That is a price an owner can approve.',
        },
      },
      { say: `Now time. Check the schedule. If the wall delays drywall in a suite with float, ask for no days. If it moves the critical path, ask for them now.` },
      { say: `Most contracts say a change order with no time added means no time, forever. Ask for the days in the request, or you give them away.` },
      {
        check: {
          ask: `The owner signs a change order for $14,817 with “0 days.” Two weeks later you find the wall did delay the critical path. Usually, what now?`,
          replies: [
            `Ask for the days now; the owner must grant them.`,
            `You have likely given up those days: the signed change order settled time too.`,
            `Add the days quietly to the schedule.`,
            `Bill the owner for overtime instead.`,
          ],
          right: 1,
          why: `A signed change order usually settles both cost and time for that change. Check the schedule before you sign, not after.`,
        },
      },
      { say: `A mistake to catch: pricing the added work and forgetting what is taken out. Credit the owner for work deleted too, at a fair price.` },
      { say: `Sometimes the owner needs the work now and the price is not agreed. Under AIA contracts the owner can issue a construction change directive.` },
      { say: `With a directive you do the work and keep careful records: daily time and material tickets, signed by the owner’s rep each day. They become the price.` },
      {
        say: `The request itself is short. It should be possible to approve in five minutes.`,
        board: {
          title: 'The change order request',
          lines: [
            'What: the change, and who asked for it',
            'Price: the total, with the backup attached',
            'Time: days added, or none',
            'Deadline: approve by a date to hold the price and schedule',
          ],
        },
      },
      {
        code: {
          title: 'Write the change order request',
          kind: 'write',
          prompt: `Write the cover note to Dana, the owner’s rep, in 50 to 130 words. Say what changed and who asked, the price, the days, and the date you need approval by.`,
          starter: `Here is the price for the change. Let me know.`,
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the price', uses: '\\$\\s?\\d' },
            { name: 'Says the days', uses: '\\d+ (working |calendar )?days?|no (added )?days|zero days|0 days', flags: 'i' },
            { name: 'Asks for approval by a date', uses: '(approv|sign)[a-z]* .*by', flags: 'i' },
            { name: 'Says who requested it', uses: 'request|asked', flags: 'i' },
          ],
          hints: [
            `Open with the change and that the owner requested it, with its PCO number.`,
            `Give the total price, say the backup is attached, and the days.`,
            `End with “Please approve by …” and why that date matters.`,
          ],
          solution: `Dana,

Attached is Change Order Request 7 for PCO 012, the move of the wall in Exam Suite 3 and six added outlets, as you requested on 3/11. The price is $14,816.70, with the electrical and framing quotes and our markup sheet attached. The work does not touch the critical path, so we request no added days.

Please approve by Friday 3/21. After that the drywall in Suite 3 starts, and the price and the no-days answer would change.

Sam`,
          review: `Look for the change and who asked, a total price with backup, the days, and a clear approval date with the reason for it.`,
          after: `Clear, short and backed up. That request gets signed, not argued.`,
        },
      },
      { say: `Ethics, plainly: price changes fairly. Padding a change because the owner has no choice is how contractors lose repeat clients and land in disputes.` },
      {
        check: {
          ask: `The owner’s rep says on site, “Just do it, we’ll paper it later.” What do you do?`,
          replies: [
            `Start at once; a verbal is enough.`,
            `Refuse to speak to the owner’s rep again.`,
            `Get it in writing first: a signed change order, or a directive and daily T&M tickets.`,
            `Tell the sub to do it on their own account.`,
          ],
          right: 2,
          why: `Most contracts pay only for changes authorized in writing. A two-line email confirming the direction protects everyone, including the owner.`,
        },
      },
      {
        note: {
          prompt: `Write the steps from a change request to a signed change order, in your own words, with what you check at each.`,
          example: `Log it as a PCO. Get the sub’s detailed price. Add my cost and the contract’s markups. Check the schedule for days. Send the request with a deadline. Build only once it is signed or directed in writing.`,
        },
      },
      { pause: `Questions on changes? They are where most of a project manager’s money is won or lost.` },
    ],
    recap: [
      'Log every potential change the day it appears; the contract is changed only by a signed change order.',
      'Price it from detailed quotes plus the contract’s markups, bond and insurance. Trace every number.',
      'Ask for the days in the request. A change order signed with no days usually settles time for good.',
      'No work on a verbal: get a signed change order, or a written directive with daily signed T&M tickets.',
    ],
    words: [
      { term: 'PCO', means: 'potential change order: a possible change, logged before it is priced' },
      { term: 'change order', means: 'a signed change to the contract’s work, price or time' },
      { term: 'markup', means: 'the percentage added to cost for overhead and profit' },
      { term: 'construction change directive', means: 'an owner’s written order to do a change before the price is agreed' },
      { term: 'T&M ticket', means: 'a daily record of time and material used, signed by the owner’s rep' },
    ],
    homework: {
      deed: 'Price a real change with markups and write the request',
      how: 'Think of a real change to a plan: a trip that grew a day, an event that added guests. Write the extra costs line by line from real prices you look up online, add a 10% contingency as your “markup,” and work out the total and any time it adds. Write a five-line request to the person who would approve it, with the price, the days and a date to decide by. Send it or save it.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'cm302-12',
    title: 'On the job: the site, the superintendent and doing right',
    minutes: 14,
    goals: [
      'Work with the superintendent on a daily report and the site’s choices',
      'Reject material that does not meet the spec, and record why',
      'Handle gifts, pressure and safety the way the profession expects',
    ],
    steps: [
      {
        say: `Last case. The PM is in the office half the day, but the job is built in the field. Today you are on site when a concrete truck rolls in.`,
        board: {
          title: 'On the Job: The Site',
          lines: [
            'The PM and the superintendent',
            'The daily report',
            'A load of concrete at the bench',
            'Gifts, pressure and stop-work',
          ],
        },
      },
      {
        say: `The PM owns the contract, cost and paper. The superintendent owns the field: crews, sequence and safety each day. You win or lose together.`,
        board: {
          title: 'Who owns what',
          lines: [
            'PM: contract, budget, buyout, changes, owner',
            'Super: crews, daily sequence, site safety, quality',
            'Both: schedule, look-ahead, problems',
            'Talk every day, and back each other in public',
          ],
        },
      },
      { say: `The super writes a daily report each day: weather, crews and headcount, work done, deliveries, inspections, visitors, delays, and incidents.` },
      { say: `Daily reports are your memory and your evidence. In a delay claim a year from now, “rain, site closed” on the right date is worth a lot.` },
      {
        lab: {
          title: 'A load of concrete at the bench',
          at: 2,
          intro: `Come to the materials bench. Amos has a sample from the truck and the delivery ticket. The spec says 4-inch slump, plus or minus 1.`,
          steps: [
            {
              do: 'Read the delivery ticket',
              see: 'Batched at 9:05. It is now 10:50. The driver has written “water added on site: 12 gallons.”',
            },
            {
              do: 'Run the slump test',
              see: 'Amos fills the cone in three layers, rods each 25 times, and lifts it straight up. The concrete sags 7 inches.',
            },
            {
              do: 'Judge the slump',
              ask: 'Does the load meet the spec?',
              replies: [
                'No. 7 inches is past the 5-inch top of the range',
                'Yes. Wetter is easier to place',
                'Yes, if it is vibrated well',
              ],
              right: 0,
              why: `Four plus or minus one allows 3 to 5 inches. Extra water raises slump and lowers strength. That load is not what the engineer designed.`,
            },
            {
              do: 'Check the clock',
              ask: 'The ticket says batched 105 minutes ago. What does the common rule say?',
              replies: [
                'Too long: ASTM C94 asks for discharge within 90 minutes unless the buyer waives it',
                'Fine: concrete lasts all day',
                'Fine, as long as the drum keeps turning',
              ],
              right: 0,
              why: `ASTM C94 sets 90 minutes or 300 drum turns, unless the purchaser allows more. Too long and too wet: reject the load, and record why.`,
            },
            {
              do: 'Reject the load and record it',
              see: 'You sign the ticket “Rejected: slump 7 in., 105 min.,” take photos, tell the supplier and note it on the daily report.',
            },
          ],
          record: `In your own words: why reject a load when the crew is standing there ready to pour?`,
          after: `The crew loses an hour. A weak slab loses years, and maybe a lawsuit. Turning away bad material is the job.`,
        },
      },
      { say: `That was quality control done right: a test, a spec, a decision and a record. Never let a schedule talk you into covering bad work.` },
      { say: `Now ethics. A supplier offers you two tickets to the big game the week before you award his contract. What do you do?` },
      {
        say: `Most companies have a gift policy, and public owners have strict ones. When in doubt, use these rules.`,
        board: {
          title: 'Gifts and pressure',
          lines: [
            'Know your company’s policy, and the owner’s',
            'Nothing of value from anyone you are buying from',
            'Disclose any conflict: a friend’s or relative’s firm',
            'If you would hide it, refuse it',
          ],
        },
      },
      {
        check: {
          ask: `A drywall bidder offers you game tickets the week before you award drywall. What is right?`,
          replies: [
            `Accept, and award fairly anyway.`,
            `Accept, but tell nobody.`,
            `Accept, then give the work to someone else.`,
            `Decline politely, and follow your company’s policy on reporting it.`,
          ],
          right: 3,
          why: `A gift from a bidder during an award looks like a bribe even when it is not. Declining keeps the buyout fair and your name clean.`,
        },
      },
      { say: `The Construction Management Association of America has a code of ethics. Its heart is simple: honesty, fairness, and protecting the public.` },
      { say: `Safety is everyone’s job, the PM’s included. Anyone on a well-run site may stop work they believe is unsafe. You back that call every time.` },
      {
        say: `When you see something wrong in the field, the order is always the same.`,
        board: {
          title: 'When something is wrong',
          lines: [
            'Make it safe: stop the work if needed',
            'Tell the superintendent at once',
            'Record it: photo, time, what you saw',
            'Fix the cause, not just the symptom',
          ],
        },
      },
      {
        check: {
          ask: `You walk past a trench about six feet deep with no shoring and a worker in it. What first?`,
          replies: [
            `Get the worker out and stop the work, then tell the superintendent.`,
            `Email the superintendent tonight.`,
            `Take a photo and keep walking.`,
            `Mention it at next week’s OAC meeting.`,
          ],
          right: 0,
          why: `OSHA requires protection for trenches 5 feet deep or more unless in stable rock. A collapse kills in seconds. Make it safe first, then report.`,
        },
      },
      { say: `After any incident, near miss or rejected load, ask why it happened. Fix the cause, such as a supplier’s habit, so it does not happen again.` },
      { say: `Back each other in public, argue in private. A crew that sees the PM and super split will play one against the other.` },
      {
        explain: {
          ask: `Explain why you would reject a load of concrete that fails its slump and time limits, even with the crew waiting.`,
          look: ['spec', 'slump', 'water', 'strength', 'record'],
          model: 'The spec sets the slump range and the time limit so the concrete reaches the strength the engineer designed. Too much water and too much time lower that strength. Losing an hour is cheap next to a weak slab, so I would reject it, record the test and the ticket, and tell the supplier.',
        },
      },
      { pause: `Questions on the site? The best PMs walk it every day, even when the office is calling.` },
    ],
    recap: [
      'The PM owns contract, cost and paper; the superintendent owns the field. Talk daily, back each other in public.',
      'Daily reports record weather, crews, work, deliveries, inspections and delays. They are your evidence later.',
      'Test material against the spec and reject what fails, such as concrete too wet or too old, and record why.',
      'Decline gifts from those you buy from, disclose conflicts, and stop unsafe work first, then report it.',
    ],
    words: [
      { term: 'superintendent', means: 'the contractor’s leader in the field, in charge of crews and the daily work' },
      { term: 'daily report', means: 'the record of each day on site: weather, crews, work, deliveries, problems' },
      { term: 'slump test', means: 'a field test of fresh concrete’s consistency, measured by how far a cone of it sags' },
      { term: 'delivery ticket', means: 'the paper with each load showing the mix, batch time and any water added' },
      { term: 'conflict of interest', means: 'a personal stake that could sway a work decision' },
    ],
    homework: {
      deed: 'Keep a daily report on a real project for three days',
      how: 'Choose something being built or done near you that you can watch from a public place, or a project of your own at home. For three days, write a daily report: date, weather, who was working, what got done, deliveries, problems or delays, and one photo. Keep to facts. At the end, write two lines on what the record would prove if there were a dispute.',
      link: 'https://www.osha.gov/trenching-excavation',
    },
  },

  // ═════════════════════════ Unit 4 · Your Project ═════════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'cm302-13',
    title: 'Your project: plan it like a project manager',
    minutes: 14,
    goals: [
      'Choose a small real project and write its charter and scope',
      'Break it into tasks with a budget by cost code and a schedule',
      'Set the ground rules that keep it safe and legal',
    ],
    steps: [
      {
        say: `For these four lessons you run one real project, start to finish, as its project manager. You keep the binder. Today we plan it.`,
        board: {
          title: 'Your Project: The PM Binder',
          lines: [
            '13  Plan: charter, scope, budget, schedule',
            '14  Do: buy it, build it, log it',
            '15  Check and improve: earned value and punch',
            '16  Finish and show: closeout and your story',
          ],
        },
      },
      {
        say: `Pick something small you control, that takes one to three weekends and costs little or nothing. The tools of the trade work at any size.`,
        board: {
          title: 'Good first projects',
          lines: [
            'Paint a room, or refinish a piece of furniture',
            'Build raised garden beds with hand tools',
            'Reorganize a garage or closet with shelving',
            'A cleanup day for a park, with the city’s OK',
            'Any project for a club, with its leaders’ OK',
          ],
        },
      },
      {
        say: `Set the ground rules first. A project that gets someone hurt, or breaks a rule, has failed however it looks.`,
        board: {
          title: 'Ground rules',
          lines: [
            'No electrical, gas, plumbing, roof or structural work',
            'Those need a licensed pro, and often a permit',
            'Hand tools you know; power tools only if trained',
            'No heavy lifts alone; ask the owner if it is not yours',
            'Ventilate paint; read every label',
          ],
        },
      },
      { say: `First page: the charter. One paragraph: what the project is, why, who it is for, the budget, the finish date, and how you will know it is done.` },
      { say: `Then the scope: what is in and what is out, as you learned for a subcontract. “Paint walls and trim, not the ceiling, not the closet.”` },
      { say: `Next, break the work down into tasks. That is your work breakdown structure from scheduling class. Small enough to finish in a day or less.` },
      {
        say: `Give each task a cost code, as a real job does. Simple codes are fine. Price every line from real prices you look up today.`,
        board: {
          title: 'A budget by cost code',
          lines: [
            '01 General: drop cloths, tape, cleanup',
            '02 Prep: patching, sanding, primer',
            '03 Finish: paint, rollers, brushes',
            '04 Equipment: ladder rental or loan',
            'Contingency: 10 percent for surprises',
          ],
        },
      },
      {
        solve: {
          title: 'Set the budget at completion',
          prompt: 'Your priced lines total: general $35, prep $60, finish $145, equipment $40. You add 10% contingency on the total. What is your budget at completion (BAC), in dollars?',
          answer: 308,
          unit: 'dollars',
          accept: ['$308'],
          hints: [
            'Add the four lines first: 35 + 60 + 145 + 40.',
            '280 × 1.10.',
          ],
          solution: 'Lines: 35 + 60 + 145 + 40 = $280. Contingency: 280 × 0.10 = $28. BAC = $308.',
          after: '$308. That is the number every earned value measure will use for this project.',
        },
      },
      { say: `Now the schedule. List the tasks with what must come first, and draw a simple bar chart by day. Paint cannot start before the patches dry.` },
      { say: `Mark the waits as well: paint to buy on Friday, a friend free only Sunday. A task that waits on a person or a delivery is a real link.` },
      { say: `Find your critical path: the longest chain of tasks that must follow one another. Drying time is a real task. Leave it out and you are late.` },
      {
        check: {
          ask: `Which item belongs in the scope’s “out” list for a bedroom paint project?`,
          replies: [
            `Moving an outlet to a new spot on the wall.`,
            `Two coats on the walls.`,
            `Taping the trim.`,
            `Patching nail holes.`,
          ],
          right: 0,
          why: `Moving an outlet is electrical work: out of your scope, and a job for a licensed electrician. The rest is painting.`,
        },
      },
      { say: `Write it all in one file, a document or a spreadsheet. That file is your binder. Every lesson from here adds pages to it.` },
      { say: `Last, the risks. List three things that could go wrong, how likely each is, and what you would do. That is what contingency is for.` },
      {
        check: {
          ask: `Your plan has paint on Saturday and patching on Saturday too. The patch needs 24 hours to dry. What is wrong?`,
          replies: [
            `Nothing. Both are small tasks.`,
            `The paint can go on first.`,
            `Patching must finish a day before paint: drying time is a task on the critical path.`,
            `Skip the patching.`,
          ],
          right: 2,
          why: `A finish-to-start link with a 24-hour lag. Move the patching to Friday, or the paint to Sunday. Logic first, then dates.`,
        },
      },
      {
        code: {
          title: 'Write your project charter',
          kind: 'write',
          prompt: `Write your charter in 70 to 160 words: the project, why and for whom, what is in and out of scope, the budget, the finish date, and how you will know it is done.`,
          starter: `I am going to paint my room.`,
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'States a budget', uses: '\\$\\s?\\d' },
            { name: 'Says what is out of scope', uses: 'not include|exclude|out of scope|not the|will not|won’t', flags: 'i' },
            { name: 'Gives a finish date or day', uses: 'by (mon|tue|wed|thu|fri|sat|sun|\\d|the end)|finish', flags: 'i' },
            { name: 'Says how done is judged', uses: 'done when|complete when|finished when|success', flags: 'i' },
          ],
          hints: [
            `Open with the project and who it is for, and why.`,
            `Then what is in and what is out, and the budget with contingency.`,
            `End with the finish date and “It is done when …”.`,
          ],
          solution: `Project: repaint my bedroom walls and trim, for me and my roommate, because the walls are scuffed and patched badly. In scope: patch nail holes, prime the patches, two coats on the walls and one on the trim. Out of scope: the ceiling, the closet, and the outlet that needs moving, which is a job for a licensed electrician. Budget: $308, including $28 of contingency. Schedule: patch Friday evening, paint Saturday and Sunday, and finish by Sunday at 6 PM. It is done when the walls show no patches or roller marks in daylight, the trim lines are clean, and the room is put back.`,
          review: `Look for a clear purpose, a scope with real exclusions, a budget, a finish date, a test of done, and nothing that needs a licensed trade.`,
          after: `That page is a real charter. A hiring manager would recognize every line of it.`,
        },
      },
      {
        note: {
          prompt: `List your project’s tasks in order, with what must come before each, and mark the critical path.`,
          example: `Buy supplies, then move furniture, then patch, then dry 24 hours, then prime, then two coats, then trim, then put the room back. All on the critical path.`,
        },
      },
      { pause: `Questions about your project? Choose one small enough to finish. A finished small project beats an abandoned big one.` },
    ],
    recap: [
      'The project is small, yours, safe and legal: no electrical, gas, plumbing, roof or structural work.',
      'Page one is the charter: what, why, for whom, scope in and out, budget, finish date, and when it is done.',
      'Break it into tasks with cost codes, price every line, and add contingency for the BAC.',
      'Schedule by logic first, with drying and waiting as tasks, and find the critical path.',
    ],
    words: [
      { term: 'project charter', means: 'a one-page statement of a project’s purpose, scope, budget and finish' },
      { term: 'work breakdown structure', means: 'the project broken into tasks small enough to plan and track' },
      { term: 'contingency', means: 'money set aside in the budget for risks that may happen' },
      { term: 'definition of done', means: 'the plain test that says when the project is complete' },
    ],
    homework: {
      deed: 'Choose your project and write its charter, budget and schedule',
      how: '1. Choose a small project you control, safe and legal by the ground rules, and get the owner’s OK if it is not yours. 2. Write the charter, with scope in and out. 3. List the tasks, give each a cost code, and price each from real prices you look up. Add 10% contingency for the BAC. 4. Draw a bar chart by day, with what must come first. Save all of it as the first pages of your binder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'cm302-14',
    title: 'Your project: buy it, build it, log it',
    minutes: 14,
    goals: [
      'Buy out your materials from leveled quotes',
      'Keep a daily log and a change log while the work goes on',
      'Run an earned value check partway through',
    ],
    steps: [
      {
        say: `Today you do the work, and you run it as a project manager would. The paper is light, but it is real.`,
        board: {
          title: 'Your Project: Do It',
          lines: [
            'Buyout: leveled quotes for the big items',
            'A daily log each working day',
            'A change log for every change',
            'An earned value check at the halfway point',
          ],
        },
      },
      { say: `Start with buyout. For the biggest line, get two or three prices: two stores, or a rental and a borrow. Level them as you did in lesson five.` },
      { say: `Remember what a price leaves out: delivery, tax, a deposit, the second gallon. The cheapest number is often missing something.` },
      { say: `Keep a buyout log, small as it is: each cost code, its budget, what you committed, and the difference. Receipts go in the binder.` },
      {
        say: `Each working day, write a daily log. It takes three minutes and it is the record your final report is built from.`,
        board: {
          title: 'The daily log',
          lines: [
            'Date, weather, hours worked, who helped',
            'Work done today, in quantities: one wall, first coat',
            'Deliveries and purchases',
            'Problems, delays, and safety notes',
            'One photo',
          ],
        },
      },
      { say: `Things will change. A wall needs more patching. A color looks wrong. Log every change the day it happens, with its cost and time.` },
      {
        say: `Your change log has the same columns as a real one, just smaller.`,
        board: {
          title: 'The change log',
          lines: [
            'Number, date, what changed and why',
            'Cost added or saved',
            'Days added, if the finish moves',
            'Who approved it: you, or the owner',
            'Paid from contingency? Note what is left',
          ],
        },
      },
      {
        check: {
          ask: `Halfway through, you decide to paint the closet too. It was out of scope. What do you do first?`,
          replies: [
            `Just paint it. It is your project.`,
            `Log it as a change with its cost and time, and decide whether contingency can cover it.`,
            `Never change scope once work starts.`,
            `Paint it, and leave it out of the logs.`,
          ],
          right: 1,
          why: `Scope changes are fine when they are chosen on purpose. Log the cost and time, check contingency, then decide. Unlogged changes are how budgets vanish.`,
        },
      },
      { say: `Measure progress in quantities, as you learned. Four walls and the trim: give each a share of the work. Count what is done, not hours spent.` },
      {
        say: `At the halfway point, stop for ten minutes and run earned value on your own project.`,
        board: {
          title: 'Earned value, your project',
          lines: [
            'PV: what your schedule said should be done by now',
            'EV: what is done, times the BAC',
            'AC: what you have spent so far',
            'CPI, SPI and EAC, as in lessons 3 and 7',
          ],
        },
      },
      {
        solve: {
          title: 'Your project at the halfway point',
          prompt: 'Your BAC is $308. By Saturday night the plan had 60% done. Your count says 50% is done, and you have spent $190. If your cost efficiency holds, what is the estimate at completion, in dollars?',
          answer: 380,
          unit: 'dollars',
          accept: ['$380'],
          hints: [
            'EV = 50% × 308 = 154. CPI = EV ÷ AC = 154 ÷ 190.',
            'EAC = BAC ÷ CPI = 308 × 190 ÷ 154.',
          ],
          solution: 'EV = 0.50 × 308 = $154. CPI = 154 ÷ 190 = 0.81. EAC = 308 × 190 ÷ 154 = $380. PV = 0.60 × 308 = $184.80, so SPI = 0.83: you are also behind. Time to look at why.',
          after: '$380, about $72 over. Found at halfway, there is still time to do something about it.',
        },
      },
      { say: `A number like that is a question, not a verdict. Why? Maybe you bought a second gallon too soon. Maybe the prep took longer than planned.` },
      {
        check: {
          ask: `Your CPI is 0.81 at halfway. What is the best next step?`,
          replies: [
            `Stop the project.`,
            `Ignore it; the end will even out.`,
            `Find the cause, decide on a fix, and log the new forecast.`,
            `Spend faster to finish sooner.`,
          ],
          right: 2,
          why: `A PM finds the cause, acts on it, and writes down the new forecast. Return unopened items, cut a nice-to-have, or use contingency on purpose.`,
        },
      },
      { say: `Write the new forecast in the change log, and decide what to cut or where contingency goes. Then carry on. That is control, not panic.` },
      { say: `Keep safety in the log too. A ladder on a slick floor, fumes in a closed room: write it down, and fix it before the next task.` },
      {
        code: {
          title: 'Write a daily log entry',
          kind: 'write',
          prompt: `Write one daily log entry for a day on your project, in 50 to 120 words: date and hours, work done in quantities, purchases, problems or changes, and a safety note.`,
          starter: `Worked on the room today.`,
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Gives hours worked', uses: '\\d+(\\.\\d+)? ?(hours|hrs|h\\b)', flags: 'i' },
            { name: 'Work done in quantities', uses: '\\d+ (walls?|coats?|feet|beds?|shelves|boards?|bags?|gallons?|sheets?|holes|of \\d+)', flags: 'i' },
            { name: 'Mentions a problem or change', uses: 'problem|delay|change|issue|short', flags: 'i' },
            { name: 'Has a safety note', uses: 'safety|ladder|ventilat|gloves|glasses|mask|window', flags: 'i' },
          ],
          hints: [
            `Start with the date, the weather and the hours: “Sat 3/22, clear, 5 hours.”`,
            `Count the work: “2 walls, first coat.” Then purchases.`,
            `End with a problem or change, and one safety note.`,
          ],
          solution: `Sat 3/22, clear, 5 hours, me and Jordan. Work done: patched 14 holes on 4 walls, primed the patches, and rolled the first coat on 2 walls. Bought one more gallon of wall paint, $42, receipt in binder. Problem: the patch on the north wall needed a second pass, so painting that wall moves to Sunday; logged as change 2, no cost. Safety: kept both windows open for ventilation and moved the ladder off the drop cloth onto the bare floor.`,
          review: `Look for date and hours, work counted in quantities, purchases, a problem or change and its effect, and a real safety note.`,
          after: `That is a real daily log. Ten of them make the backbone of your final report.`,
        },
      },
      {
        note: {
          prompt: `Write the three biggest surprises so far on your project, and what each cost in money or time.`,
          example: `Patching took twice as long. A second gallon of paint, $42. Drying slowed in cold weather, half a day.`,
        },
      },
      { pause: `Questions about running the work? Keep the logs going even on bad days. Those are the days they matter most.` },
    ],
    recap: [
      'Buy out the big items from leveled quotes, and keep a small buyout log with receipts.',
      'Write a daily log each working day: hours, work in quantities, purchases, problems, safety, a photo.',
      'Log every change the day it happens, with cost, time, approval and what contingency remains.',
      'Run earned value at halfway; a low CPI is a question: find the cause, fix it, re-forecast.',
    ],
    words: [
      { term: 'daily log', means: 'a short record of each working day on a project' },
      { term: 'change log', means: 'the list of every change, with its cost, time and approval' },
      { term: 're-forecast', means: 'a new estimate of the final cost and date, made when the facts change' },
      { term: 'buyout log', means: 'a list of each budget line against what was actually committed' },
    ],
    homework: {
      deed: 'Do your project’s work and keep the daily, change and buyout logs',
      how: 'Do the work you planned, safely and by the ground rules. Get two or three prices for the biggest purchase and level them. Write a daily log each day you work, with one photo. Log every change with its cost and time. At the halfway point, run PV, EV, AC, CPI, SPI and EAC, and write one line on why. Keep receipts in the binder.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'cm302-15',
    title: 'Your project: check it, punch it, improve it',
    minutes: 14,
    goals: [
      'Measure the project’s final cost and time against the plan',
      'Punch-walk your own work and close every item',
      'Hold a lessons-learned review that changes what you do next',
    ],
    steps: [
      {
        say: `The work is nearly done. Now the part most people skip: checking it honestly and making it better. Owners remember this part.`,
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'The numbers: final cost and time vs. plan',
            'A punch walk of your own work',
            'Close every item, with a photo',
            'Lessons learned: keep, change, try',
          ],
        },
      },
      { say: `Start with the numbers. Add every receipt for actual cost. Count the days from start to finish. Set both beside your BAC and your schedule.` },
      {
        say: `Four lines tell the story of any finished project, a tower or a bedroom.`,
        board: {
          title: 'The final numbers',
          lines: [
            'Cost: budget, actual, variance, percent',
            'Time: planned days, actual days, variance',
            'Scope: what changed, from the change log',
            'Contingency: how much used, and on what',
          ],
        },
      },
      {
        solve: {
          title: 'How far over budget?',
          prompt: 'Your BAC was $308. Your receipts add up to $330. By what percent did the project overrun its budget? Give one decimal place.',
          answer: 7.1,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The overrun in dollars: 330 − 308.',
            'Percent = 22 ÷ 308 × 100.',
          ],
          solution: 'Overrun = 330 − 308 = $22. Percent = 22 ÷ 308 × 100 = 7.1%. The final CPI is 308 ÷ 330 = 0.93.',
          after: '7.1 percent over. Small, honest, and explained by the change log. That is a good result to show.',
        },
      },
      { say: `A variance is not a failure if you can explain it. Trace each dollar over to a line in your change log or your daily log.` },
      {
        lab: {
          title: 'Punch-walk a finished room',
          at: 0,
          intro: `Come to the demonstration table. Renata has photos of a room a student painted, and his scope. Walk it with her like an owner would.`,
          steps: [
            {
              do: 'Read the scope',
              see: 'Walls two coats, trim one coat, ceiling and closet out of scope. Done when no patches or roller marks show in daylight.',
            },
            {
              do: 'Look at the photo by the window',
              see: 'In the side light, two patches on the north wall show as dull squares. The rest of the wall is even.',
            },
            {
              do: 'Judge it',
              ask: 'Is this a punch item?',
              replies: [
                'Yes. It fails his own definition of done: patches show in daylight',
                'No. Nobody looks that closely',
                'No. The ceiling is out of scope',
              ],
              right: 0,
              why: `His own test says no patches in daylight. Patches primed with a different sheen often flash through. Spot-prime and recoat that wall.`,
            },
            {
              do: 'Look at the closet photo',
              see: 'The closet walls are the old color, with a crisp tape line at the door frame.',
            },
            {
              do: 'Judge the closet',
              ask: 'Is the unpainted closet a punch item?',
              replies: [
                'No. It was out of scope, and the edge is clean',
                'Yes. Every wall must be painted',
                'Yes, and a big one',
              ],
              right: 0,
              why: `Punch is work that misses the scope. The closet was excluded in writing. A clean edge is all the scope owed it.`,
            },
          ],
          record: `In your own words: how does a written definition of done make a punch walk easier?`,
          after: `The scope and the definition of done settle every argument before it starts. That is why you wrote them in lesson 13.`,
        },
      },
      { say: `Now walk your own project the same way. Use daylight and a flashlight held flat to the wall. Write every item in the five-part format.` },
      {
        say: `Run the walk in a fixed order, so nothing is missed.`,
        board: {
          title: 'Walking your own work',
          lines: [
            'Scope and definition of done in hand',
            'Side light: a flashlight held flat to the surface',
            'Top to bottom, left to right, one surface at a time',
            'Each item: where, what, who, when, photo',
          ],
        },
      },
      { say: `Ask someone else to walk it too: the owner if it is theirs, or a friend. Fresh eyes find what yours have learned to skip.` },
      {
        check: {
          ask: `Your friend points out a drip on the trim you did not see. What do you do?`,
          replies: [
            `Thank them, add it to the punch list, fix it, and photograph it fixed.`,
            `Explain why it does not matter.`,
            `Leave it; drips are normal.`,
            `Take the friend off the walk.`,
          ],
          right: 0,
          why: `Every item found is one the owner will not find. Thank the person, log it, close it, and keep the photo as proof.`,
        },
      },
      { say: `Close every item, then walk once more. Only when the list is empty and your definition of done is met do you call it finished.` },
      {
        say: `Then the lessons-learned review. Real teams hold it at closeout. Three questions, one page.`,
        board: {
          title: 'Lessons learned',
          lines: [
            'Keep: what worked and should be done again',
            'Change: what cost time or money, and why',
            'Try: one new thing for the next project',
            'Each with a fact from your logs, not a feeling',
          ],
        },
      },
      { say: `The most useful lessons are about estimates. Which line did you price low? By how much? That fact makes your next budget better.` },
      {
        check: {
          ask: `Which is the most useful lesson learned?`,
          replies: [
            `Painting is hard.`,
            `Next time, be more careful.`,
            `Things went fine overall.`,
            `Prep took 6 hours against 3 planned. Next time, budget twice the prep time.`,
          ],
          right: 3,
          why: `It is a fact from the log, with numbers, and it changes the next plan. The others feel true and teach nothing.`,
        },
      },
      { say: `Improve while you can. If one wall is weak, recoat it. If the change log is messy, clean it up. A binder is read long after the paint dries.` },
      { say: `And thank whoever helped. A real PM thanks the crew by name at closeout. People remember it, and they come back for the next job.` },
      {
        note: {
          prompt: `Write your lessons learned: two things to keep, two to change, and one to try, each with a fact from your logs.`,
          example: `Keep: the daily log. Keep: leveling quotes saved $18. Change: prep took 6 hours, not 3. Change: bought paint too early. Try: a mock-up patch first.`,
        },
      },
      { pause: `Questions about checking your work? The best project managers are hardest on their own work before anyone else is.` },
    ],
    recap: [
      'Compare final cost and time with the plan: variance in dollars, percent and days, explained from the logs.',
      'Punch-walk your own work against your scope and definition of done, with fresh eyes too, and close every item.',
      'Lessons learned: keep, change, try, each tied to a fact. Estimate lessons improve the next budget.',
      'Improve what you can before closeout, and thank the people who helped.',
    ],
    words: [
      { term: 'cost variance', means: 'the difference between the budget and the actual cost' },
      { term: 'lessons learned', means: 'a review at the end of a project of what to keep, change and try' },
      { term: 'flashing', means: 'patches showing through paint as dull or shiny spots' },
      { term: 'final CPI', means: 'the budget divided by the actual cost, once a project is done' },
    ],
    homework: {
      deed: 'Punch-walk your project, close every item and write lessons learned',
      how: 'Add up your receipts and days and write the four final numbers: cost, time, scope changes and contingency used. Walk your project in daylight with your scope in hand, then have one other person walk it. Write every punch item in five parts, close each one, and photograph it fixed. Write one page of lessons learned: keep, change, try, each with a fact.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'cm302-16',
    title: 'Your project: close it out and tell it well',
    minutes: 14,
    goals: [
      'Assemble a closeout package and a one-page project summary',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next on the road to running real jobs',
    ],
    steps: [
      {
        say: `Last lesson. You finish the project the way a real job finishes: a closeout package, a summary, and a story you can tell anyone.`,
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'The closeout package',
            'The one-page summary',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: `In lesson four the owner got O&M manuals, as-builts and warranties. Your project gets the same, scaled down.`,
        board: {
          title: 'Your closeout package',
          lines: [
            'Before and after photos',
            'Care notes: the paint brand, color code, sheen',
            'Warranties and receipts for anything bought',
            'Leftover material, labeled: your attic stock',
            'The logs, the change log and lessons learned',
          ],
        },
      },
      { say: `Care notes are the O&M manual of a small job. Whoever touches up that wall in three years needs the exact color code, not “a sort of blue.”` },
      { say: `Then the one-page summary. It is the page a busy person reads instead of the binder. Numbers first, then what you learned.` },
      {
        say: `Five parts, a short paragraph or a few lines each.`,
        board: {
          title: 'The one-page summary',
          lines: [
            'The project, the owner, the purpose',
            'Scope: in and out',
            'Results: budget vs. actual, plan vs. actual days',
            'Changes and how they were handled',
            'Lessons learned and what is next',
          ],
        },
      },
      {
        check: {
          ask: `Which résumé line best names this project?`,
          replies: [
            `Painted a room.`,
            `Hard worker who likes projects.`,
            `Ran a $308 renovation: charter, budget, schedule, change log; 7% over, one day late.`,
            `Responsible for various home tasks.`,
          ],
          right: 2,
          why: `It names what you managed, the real tools, and honest results in numbers. An interviewer can ask about every word of it.`,
        },
      },
      { say: `Do not hide the overrun. “Finished 7 percent over, and here is why” shows exactly the judgment a hiring manager wants in a project engineer.` },
      {
        say: `In an interview, tell it as a STAR story: situation, task, action, result. Two minutes, with one number in the result.`,
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: the room and why it needed doing',
            'Task: your job as the one in charge',
            'Action: what you planned, tracked and changed',
            'Result: the numbers, and the lesson',
          ],
        },
      },
      {
        code: {
          title: 'Write your project summary',
          kind: 'write',
          prompt: `Write your one-page summary in 100 to 220 words, in three or more paragraphs: the project and scope, the results in numbers, and the changes and lessons learned.`,
          starter: `The project went well.`,
          tests: [
            { name: 'Between 100 and 220 words', words: [100, 220] },
            { name: 'Three or more paragraphs', paragraphs: [3, null] },
            { name: 'Budget and actual in dollars', count: '\\$\\s?\\d', min: 2 },
            { name: 'Gives the time result', uses: '\\d+ (days?|weekends?|hours)', flags: 'i' },
            { name: 'Names a lesson learned', uses: 'lesson|next time|learned', flags: 'i' },
          ],
          hints: [
            `Paragraph one: what, for whom, and what was in and out of scope.`,
            `Paragraph two: budget and actual in dollars, planned and actual days.`,
            `Paragraph three: the changes, and one or two lessons with facts.`,
          ],
          solution: `I managed the repainting of my shared bedroom for my roommate and me. In scope: patching, priming, two coats on the walls and one on the trim. Out of scope: the ceiling, the closet, and an outlet left for a licensed electrician.

The budget was $308 with $28 of contingency. The actual cost was $330, a 7.1% overrun, for a final CPI of 0.93. The plan was 3 days; it took 4 days, because one wall needed a second patch.

There were three changes, all logged with cost and time; two were paid from contingency. Lessons learned: prep took 6 hours against 3 planned, so next time I will budget twice the prep. Leveling two paint quotes saved $18, and the daily log made this summary easy to write.`,
          review: `Look for a clear scope, honest numbers for cost and time, the changes and how they were paid, and lessons tied to facts.`,
          after: `That page, the photos and the logs are a portfolio piece. Bring it to an interview.`,
        },
      },
      { say: `Practice the story out loud three times. Time it. Cut anything that is not the situation, your actions or the numbers.` },
      { say: `Next steps. Ask for an internship as a project engineer or assistant PM. It is how most construction managers start: logs, RFIs and submittals.` },
      {
        say: `Credentials that help as you grow. Each has its own rules; check the current ones on the group’s own site.`,
        board: {
          title: 'What to learn next',
          lines: [
            'OSHA 30-Hour Construction card',
            'CAPM from PMI now; PMP after years leading projects',
            'AIC’s Associate Constructor exam, near graduation',
            'CMAA’s CCM, once you have managed real projects',
            'Project software: Procore, Primavera P6, Excel',
          ],
        },
      },
      {
        check: {
          ask: `You are graduating with no paid construction experience. What is the strongest next move?`,
          replies: [
            `Apply only for senior project manager jobs.`,
            `Wait until you hold the PMP.`,
            `Skip the internship; experience is not needed.`,
            `Apply for project engineer or intern roles, bring the binder, and get an OSHA 30 card.`,
          ],
          right: 3,
          why: `Entry roles teach the paper side of the job. Your binder proves you can already run it. The PMP needs years of experience first.`,
        },
      },
      { say: `Keep the binder habit. On your first job, keep a small log of your own: what you did, what you learned, what you would change. It becomes your career.` },
      { say: `You came in knowing how to estimate, schedule and read a contract. You leave knowing how to run the job. Go build something good.` },
      {
        note: {
          prompt: `Write your résumé line for this project, and your STAR story in four sentences.`,
          example: `Managed a $308 room renovation with charter, budget, schedule and change log; 7% over, one day late. S: the room was scuffed. T: run it as PM. A: planned, tracked EV, logged changes. R: $330, 4 days, a lesson on prep time.`,
        },
      },
      { pause: `Last questions? Ask anything about the job, the career or the binder. That is what I am here for.` },
    ],
    recap: [
      'Close out with photos, care notes, warranties, labeled leftovers and the logs: the small job’s O&M package.',
      'The one-page summary puts numbers first: scope, budget vs. actual, days, changes and lessons.',
      'Name it on a résumé with real tools and honest numbers, and tell it in an interview as a STAR story.',
      'Next: an internship as a project engineer, OSHA 30, CAPM, then PMP, AIC and CCM as experience grows.',
    ],
    words: [
      { term: 'closeout package', means: 'everything handed over at the end: photos, manuals, warranties, records' },
      { term: 'attic stock', means: 'leftover material kept for future repairs, labeled' },
      { term: 'project summary', means: 'a one-page report of a project’s scope, results and lessons' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action, result' },
      { term: 'project engineer', means: 'an entry role helping a PM with RFIs, submittals, logs and changes' },
    ],
    homework: {
      deed: 'Assemble your closeout package and one-page summary, and show it',
      how: 'Put the binder in order: charter, budget, schedule, buyout log, daily logs, change log, final numbers, punch list, lessons learned. Add before and after photos and care notes with the product names and color codes. Write the one-page summary and your résumé line. Show it to one person (a teacher, a mentor, a friend in the trade) and tell them your two-minute STAR story.',
      link: 'https://www.osha.gov/training/outreach',
    },
  },
];

export const EXAM = [
  {
    ask: `On a construction job, what does buyout mean?`,
    replies: [
      `Paying the owner to end the contract early`,
      `Purchasing the building from the owner`,
      `Awarding all the subcontracts and purchase orders for the job`,
      `Paying off the last pay application`,
    ],
    right: 2,
    why: `Buyout is the stage of awarding every subcontract and purchase order, then comparing each with its budget.`,
  },
  {
    ask: `Bid X is $80,000 and excludes $9,000 of the required work. Bid Y is $86,000 and includes everything. After leveling, which is lower?`,
    replies: [
      `Y, at $86,000, against X’s $89,000`,
      `X, at $80,000`,
      `They are equal`,
      `It cannot be known`,
    ],
    right: 0,
    why: `Level X to the same scope: 80,000 + 9,000 = $89,000. Y at $86,000 is lower and complete. The cheapest number on paper left out work you would have to buy.`,
  },
  {
    ask: `A submittal is returned stamped “revise and resubmit.” What should happen to the order for that product?`,
    replies: [
      `It is released, since the architect only made comments`,
      `It is held until a revised submittal is approved`,
      `It is canceled`,
      `It is released at half quantity`,
    ],
    right: 1,
    why: `Revise and resubmit means the submittal does not yet match the design. Ordering on it risks paying for the wrong product.`,
  },
  {
    ask: `An architect’s answer to your RFI adds work and cost. What is the right next step?`,
    replies: [
      `Build it and absorb the cost`,
      `Ignore the answer and build as planned`,
      `Wait until the end of the job to mention it`,
      `Give written notice of a possible change within the contract’s deadline and log it`,
    ],
    right: 3,
    why: `An answer that changes the work is a change. Timely written notice protects your right to be paid, and the log tracks it.`,
  },
  {
    ask: `Doors must be on site September 1. Fabrication and delivery take 6 weeks after approval, review takes 2 weeks, and your own check takes 1 week. With no resubmittal, when must the package reach you?`,
    replies: [
      `6 weeks before September 1`,
      `8 weeks before September 1`,
      `9 weeks before September 1`,
      `3 weeks before September 1`,
    ],
    right: 2,
    why: `Work backward: 6 weeks of fabrication and delivery + 2 weeks of review + 1 week of your own check = 9 weeks. A resubmittal would add more.`,
  },
  {
    ask: `A task has EV of $90,000 and AC of $100,000. What is its CPI?`,
    replies: [
      `0.90`,
      `1.11`,
      `10,000`,
      `0.10`,
    ],
    right: 0,
    why: `CPI = EV ÷ AC = 90,000 ÷ 100,000 = 0.90. Below 1 means the work is over budget.`,
  },
  {
    ask: `A task has EV of $80,000 and PV of $100,000. Which statement is correct?`,
    replies: [
      `It is ahead of schedule and SPI is 1.25.`,
      `It is on schedule.`,
      `It is over budget by $20,000.`,
      `It is behind schedule and SPI is 0.80.`,
    ],
    right: 3,
    why: `SPI = EV ÷ PV = 80,000 ÷ 100,000 = 0.80, and SV is −$20,000. Less work is done than planned, so it is behind schedule. Cost needs AC.`,
  },
  {
    ask: `A job’s BAC is $300,000 and its CPI is 0.75. If the efficiency continues, what is the estimate at completion?`,
    replies: [
      `$225,000`,
      `$400,000`,
      `$375,000`,
      `$300,000`,
    ],
    right: 1,
    why: `EAC = BAC ÷ CPI = 300,000 ÷ 0.75 = $400,000. Multiplying by 0.75 instead gives $225,000, the common slip.`,
  },
  {
    ask: `A hospital wing can be used for patients, but a few doors need adjustment and some paint needs touching up. The architect certifies it. What stage is this?`,
    replies: [
      `Preconstruction`,
      `Final completion`,
      `Substantial completion`,
      `Buyout`,
    ],
    right: 2,
    why: `The owner can use the work as intended, so it is substantially complete. The small items go on a punch list for final completion.`,
  },
  {
    ask: `Which of these is quality control, not quality assurance?`,
    replies: [
      `A slump test on fresh concrete as the truck arrives`,
      `A written plan for how the crew will build the mock-up`,
      `A kickoff meeting to review the specifications`,
      `Training the crew before work begins`,
    ],
    right: 0,
    why: `QC is checking the work or material that exists, such as a slump test. The plan, the meeting and the training are QA: they prevent defects.`,
  },
  {
    ask: `Three plumbing bids: A $148,000 missing $9,500 of gas piping; B $161,000 complete but with $4,000 of work already bought from another sub. Which is lower once leveled?`,
    replies: [
      `A, at $148,000`,
      `B, at $157,000 against A’s $157,500`,
      `A, at $157,500 against B’s $161,000`,
      `They are exactly equal`,
    ],
    right: 1,
    why: `A leveled = 148,000 + 9,500 = $157,500. B leveled = 161,000 − 4,000 overlap = $157,000. B is $500 lower once both cover the same scope.`,
  },
  {
    ask: `A submittal reaches you 15 weeks before its need date. Your check 1 week, review 2, fabrication 10, shipping 1. It comes back “revise and resubmit,” costing 3 more weeks. Where does that leave it?`,
    replies: [
      `On time, with 1 week to spare`,
      `On time, exactly`,
      `4 weeks late`,
      `2 weeks late`,
    ],
    right: 3,
    why: `The path is 14 weeks, so float is 1 week. A resubmittal adds 3, making 17 weeks against 15: two weeks late. Low-float items need a call, not an email.`,
  },
  {
    ask: `A job has BAC $500,000, EV $300,000 and AC $330,000. What is the TCPI needed to finish on budget?`,
    replies: [
      `1.18: the rest must run 18 percent better than budget`,
      `0.91: the job is under budget`,
      `0.60: the job is 60 percent done`,
      `1.00: the job is on budget`,
    ],
    right: 0,
    why: `TCPI = (BAC − EV) ÷ (BAC − AC) = 200,000 ÷ 170,000 = 1.18. That is rarely achieved, so the honest move is a new forecast.`,
  },
  {
    ask: `A drywall sub has billed 60 percent of the contract, but your field count shows a third of the board hung. What percent complete do you use for earned value?`,
    replies: [
      `60 percent, from the billing`,
      `100 percent, since the sub is on site`,
      `About 33 percent, from the work in place`,
      `The average, about 47 percent`,
    ],
    right: 2,
    why: `Earned value measures work actually done, by units in place or agreed weighted steps. Billing and money spent are not progress.`,
  },
  {
    ask: `A punch list has 120 open items. Crews close 18 a day, but walks add 6 new items a day. How long until it is clear?`,
    replies: [
      `About 7 days`,
      `10 days`,
      `5 days`,
      `20 days`,
    ],
    right: 1,
    why: `Plan on the net rate: 18 − 6 = 12 items a day, and 120 ÷ 12 = 10 days. Counting only the 18 closed would promise 7 and miss it.`,
  },
  {
    ask: `Which line belongs in the minutes of an owner-architect-contractor meeting?`,
    replies: [
      `12.05 Maria Ortiz to send the updated three-week look-ahead by Thursday 3/13.`,
      `The architect will look into the exit signs at some point.`,
      `The electrician is holding up the whole job again.`,
      `Lots of good discussion about the schedule.`,
    ],
    right: 0,
    why: `A numbered action item with one named person, a clear task and a date. Minutes record decisions and actions as facts, without blame or vague promises.`,
  },
  {
    ask: `The contract is $2,400,000, cost to date $1,500,000 and cost to complete $820,000. The bid carried $144,000 of profit. What is the fade?`,
    replies: [
      `$80,000`,
      `$144,000`,
      `$820,000`,
      `$64,000`,
    ],
    right: 3,
    why: `Projected final cost = 1,500,000 + 820,000 = $2,320,000, so projected profit is $80,000. Fade = 144,000 − 80,000 = $64,000. Report it the month you find it.`,
  },
  {
    ask: `A sub quotes $12,400 and your own added cost is $1,500. The contract allows 5% markup on sub work, 10% on your own, then 1% bond. What is the change order price?`,
    replies: [
      `$13,900.00`,
      `$15,290.00`,
      `$14,816.70`,
      `$14,670.00`,
    ],
    right: 2,
    why: `12,400 × 1.05 = 13,020. 1,500 × 1.10 = 1,650. Subtotal 14,670, then × 1.01 for the bond = $14,816.70. $14,670 forgets the bond.`,
  },
  {
    ask: `A concrete load arrives 105 minutes after batching, with water added on site, and slumps 7 inches against a spec of 4 plus or minus 1. What should you do?`,
    replies: [
      `Reject it, mark the ticket with the reasons, photograph it and tell the supplier.`,
      `Pour it; the crew is waiting.`,
      `Pour it, and vibrate it longer.`,
      `Add cement on site to fix it.`,
    ],
    right: 0,
    why: `It is outside the 3-to-5-inch range and past ASTM C94’s usual 90 minutes. Too wet and too old means weaker concrete than designed. Reject it and record why.`,
  },
  {
    ask: `You managed a small real project that finished 7 percent over budget and a day late. How should it appear on your résumé?`,
    replies: [
      `Leave it off, because it went over.`,
      `Say it finished on budget; nobody will check.`,
      `Write only “Painted a room.”`,
      `Name what you managed and the tools, with honest numbers: 7% over, one day late, and why.`,
    ],
    right: 3,
    why: `Honest numbers, explained, show the judgment employers hire project managers for. An interviewer can ask about every word, and the binder backs it up.`,
  },
];
