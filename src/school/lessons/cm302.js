// CM 302 — Construction Project Management. Professor Remy Thibodeaux, the Site,
// in the Builders' Yard at Keystone. Four lessons and the final test; the shape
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
];
