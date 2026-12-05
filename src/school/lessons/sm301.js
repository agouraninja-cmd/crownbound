// SM 301 — Facility & Event Management. Professor Rosalind Vanderkellen, the
// Front Office in the Clubhouse (stations: the demonstration table, the planning
// board; the stadium model; Priscilla the marketing intern). Four lessons: how a
// venue runs (departments, safety, crowd flow and the arithmetic of a gate),
// planning an event from bid to teardown and working a timeline backward,
// a budget with tickets, vendors and a break-even, and the emergency plan for
// weather and crowds. U.S. practice; where rules differ by city or state it
// says so. Every number in a worked example is made up and says so. The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sm301-1',
    title: 'Venue operations: staff, safety and flow',
    minutes: 13,
    goals: [
      'Name the main departments of a venue and who is in charge on game day',
      'Find the bottleneck in a crowd’s path',
      'Work out how many entry lanes a crowd needs',
    ],
    steps: [
      {
        say: 'Welcome to SM 301. Sell the tickets, and the people come. Now somebody has to get twenty thousand of them in, seated, safe and out again.',
        board: {
          title: 'SM 301 · Lesson 1: Venue Operations',
          lines: [
            'Who does what on game day',
            'Safety first, then service, then show',
            'Flow: how a crowd moves, and where it jams',
          ],
        },
      },
      { say: 'From the outside a venue looks like a building. From the inside it is a small city that opens for four hours, then closes and cleans itself.' },
      {
        say: 'Here are the departments you will find in most arenas and stadiums. The names change; the jobs do not.',
        board: {
          title: 'Who runs the building',
          lines: [
            'Operations: the building, the staff, the schedule',
            'Security: bags, gates, crowd behavior, police liaison',
            'Guest services: ushers, information, lost children',
            'Facilities: power, water, heat, lights, repairs',
            'Medical and concessions, cleaning, tickets at the gate',
          ],
        },
      },
      { say: 'Each department has a leader, and on game day the leaders sit together in a command post, with radios. One voice decides when something goes wrong.' },
      { say: 'Why one place? Because a spill, a fight and a gate jam will all happen in the same ten minutes. Without a chain of command, everyone shouts at once.' },
      {
        check: {
          ask: 'A fan faints at gate B while a second gate backs up. Who decides where the next responders go?',
          replies: ['Whichever staff member sees it first', 'The command post, where the department leaders share radios', 'The fans in the line', 'The ticket office'],
          right: 1,
          why: 'One command post sees all the calls and sends help where it is needed most. A chain of command beats the loudest voice.',
        },
      },
      { say: 'Gates often open an hour or two early for a big game. Staff arrive first and walk the building for hazards: a leak, a blocked exit, a loose rail.' },
      {
        say: 'My order for a game day is safety, then service, then the show. If the building is not safe, nothing else you sell matters.',
        board: {
          title: 'Safety on a game day',
          lines: [
            'Exits and aisles clear and unlocked, always',
            'Bag and entry checks, handled the same for all',
            'Accessible routes and seating, as the U.S. ADA requires',
            'Trained medical staff and defibrillators on site',
            'Alcohol sales cut off on a posted schedule',
          ],
        },
      },
      { say: 'Staffing follows risk. Planners start from a ratio, say 1 guard per 100 fans, then add for a rivalry night with alcohol. (Made-up ratio.)' },
      {
        say: 'Now flow. A crowd moves like water in a pipe, and a pipe is only as fast as its narrowest part. That narrow part is the bottleneck.',
        board: {
          title: 'Throughput and the bottleneck',
          lines: [
            'Throughput = people per minute that can pass a point',
            'A gate, a stair or a concourse each has its own rate',
            'The slowest step sets the pace for everyone',
            'Fix the bottleneck; faster elsewhere does not help',
          ],
        },
      },
      { say: 'Fans entering is ingress; fans leaving is egress. Ingress is uneven: many arrive in the last hour. Plan for the rush, not the average.' },
      {
        lab: {
          title: 'Find the jam in the stadium model',
          at: 0,
          intro: 'Come to the demonstration table and the stadium model. We’ll run a crowd through it and watch where it stops.',
          steps: [
            {
              do: 'Count the entry lanes',
              see: 'The north gate has three scanning lanes. In this model each lane passes about 10 fans a minute (a made-up rate; your venue’s own count will differ).',
            },
            {
              do: 'Send the crowd through',
              ask: 'The north gate expects 2,400 fans in the last hour. How many can its three lanes scan in 60 minutes?',
              replies: ['1,800', '2,400', '3,600'],
              right: 0,
              why: '3 lanes × 10 fans a minute × 60 minutes = 1,800. That is 600 fewer than expected, so the line grows.',
            },
            {
              do: 'Watch the line grow',
              see: 'A tiny line forms and never shrinks. By the 30-minute mark about 300 figures stand outside, and the plaza is crowded to the street.',
            },
            {
              do: 'Pick the fix',
              ask: 'Which change helps most, with no new building?',
              replies: ['Open the gates earlier and add two more scanning lanes', 'Tell fans to arrive later', 'Close a different gate'],
              right: 0,
              why: 'More lanes raise the rate; earlier opening spreads arrivals over more time. Telling fans to come later pushes more people into the same crush.',
            },
          ],
          record: 'In your own words: why does the slowest step set the pace of the whole crowd?',
          after: 'Venue managers do this arithmetic before every big event, and it is the same arithmetic the model just ran.',
        },
      },
      {
        say: 'Here is the method. How many lanes does a crowd need? Divide the crowd by what one lane can scan in the time you have.',
        board: {
          title: 'Lanes needed (made-up numbers)',
          lines: [
            'Crowd arriving in the rush window: 4,500',
            'Window: 30 minutes. One lane scans 10 a minute',
            'One lane in 30 min: 10 × 30 = 300 fans',
            'Lanes needed = 4,500 ÷ 300 = 15 lanes',
          ],
        },
      },
      {
        solve: {
          title: 'Lanes for the rush',
          prompt: 'A venue expects 12,000 fans to arrive in the 60 minutes before the start. Each scanning lane handles 10 fans a minute (made-up rate). How many lanes does it need?',
          answer: 20,
          unit: 'lanes',
          hints: ['One lane scans 10 × 60 fans in an hour.', 'One lane handles 600 fans. Divide 12,000 by 600.'],
          solution: 'One lane in 60 minutes: 10 × 60 = 600 fans. Lanes needed = 12,000 ÷ 600 = 20 lanes. Plan a few spare lanes for a stuck scanner.',
          after: 'Twenty — plus two spare. Good managers always plan a spare.',
        },
      },
      {
        check: {
          ask: 'Gates and concourses pass 15,000 fans an hour, but one stair passes only 6,000. How many an hour can that stair’s section empty?',
          replies: ['15,000', '6,000', '21,000', '9,000'],
          right: 1,
          why: 'The stair is the bottleneck. Nothing past it can go faster than its rate, so the whole path moves at 6,000 an hour.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a crowded place you know. Where is the bottleneck, and what is one cheap way to widen it?',
          example: 'The stadium bathroom lines: open a second door and add signs for the less busy ones.',
        },
      },
      { say: 'Next: planning a whole event, from the first bid to the last truck leaving.' },
    ],
    recap: [
      'A venue runs on departments (operations, security, guest services, facilities, medical) led from one command post.',
      'Safety comes first, then service, then the show; staffing follows risk and the plan, not one fixed number.',
      'Throughput is people per minute, and the slowest step is the bottleneck. Lanes needed = crowd ÷ what one lane handles in the window.',
    ],
    words: [
      { term: 'command post', means: 'the one place where department leaders run an event by radio' },
      { term: 'chain of command', means: 'who reports to whom, and who makes the final call' },
      { term: 'throughput', means: 'how many people can pass a point in a minute' },
      { term: 'bottleneck', means: 'the slowest step, which sets the pace for the whole crowd' },
      { term: 'ingress', means: 'fans entering a venue' },
      { term: 'egress', means: 'fans leaving a venue' },
    ],
    homework: {
      deed: 'Time a crowd at a real place and find its bottleneck',
      how: 'Go to a busy place with a line: a gym, a dining hall, a game, a store. Use your phone’s stopwatch to count how many people pass the narrowest point in 3 minutes. Work out the rate per minute and write one fix. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sm301-2',
    title: 'Planning an event from bid to teardown',
    minutes: 13,
    goals: [
      'Put the stages of an event in order, from bid to review',
      'Plan a timeline backward from event day',
      'Say what a run of show is and why every task needs an owner',
    ],
    steps: [
      {
        say: 'Last time we ran a venue on game day. Today we plan the day itself, starting a year earlier, with a bid.',
        board: {
          title: 'SM 301 · Lesson 2: Bid to Teardown',
          lines: [
            'The six stages of an event',
            'Working a timeline backward',
            'The run of show',
          ],
        },
      },
      { say: 'An event is a project with a deadline nobody can move. The game starts when the game starts. That makes planning backward the whole skill.' },
      {
        say: 'Here are the stages. Every event, from a 5K to a national tournament, goes through them.',
        board: {
          title: 'An event’s six stages',
          lines: [
            '1. Bid: win the right to host',
            '2. Plan: budget, permits, contracts, staff',
            '3. Build: load-in, setup, rehearsal',
            '4. Event: the day itself, run from a script',
            '5. Teardown, then 6. Review: what to do better next time',
          ],
        },
      },
      { say: 'A bid is a promise. A city or a venue writes to a governing body or a league and promises dates, hotel rooms, a venue and money, to host a tournament.' },
      { say: 'Many college and national championships are awarded this way. Winning the bid is the first sale, and every promise in it must be kept.' },
      {
        check: {
          ask: 'A host city bids to hold a tournament and promises 2,000 hotel rooms. After winning, it has only 1,200 rooms reserved. What went wrong?',
          replies: ['Nothing; bids are only hopes', 'The bid’s promise was not turned into contracts during planning', 'The governing body made an error', 'The teardown was late'],
          right: 1,
          why: 'A bid is a promise, and planning turns promises into signed contracts. Rooms held only on paper leave a gap on event day.',
        },
      },
      { say: 'A site visit comes early. Walk the venue with your checklist: loading dock, power, exits, bathrooms, parking. Photos help when you plan at your desk.' },
      {
        say: 'Planning means permits, contracts and people. Much of it is slow, and some of it is outside your control, like a city’s review time.',
        board: {
          title: 'What an event usually needs',
          lines: [
            'Permits: city, fire marshal, street closures',
            'Food and alcohol licenses (the rules differ by state)',
            'Insurance certificates from every vendor',
            'Contracts: security, medical, tents, sound, fencing',
            'Staff and volunteers, scheduled and trained',
          ],
        },
      },
      {
        say: 'The planner’s trick is to start from event day and walk backward. Each task has a deadline set by the task that depends on it.',
        board: {
          title: 'Working backward (made-up numbers)',
          lines: [
            'Event day = day 0. Fences must arrive on day −7',
            'Fence order takes 10 days to deliver: order by day −17',
            'Order needs the permit: permit by day −17',
            'Permit takes 30 days to process: apply by day −47',
            'Add a 5-day buffer: apply by day −52',
          ],
        },
      },
      { say: 'The longest chain of dependent tasks sets the earliest you must start. Planners call it the critical path. A delay on it delays the event.' },
      {
        solve: {
          title: 'When to apply for the permit',
          prompt: 'A road race needs a street-closure permit. The city takes 45 days to approve it. After approval, fence rental needs 10 days to deliver, and the fence must be in place by race day. You also want a 5-day buffer. How many days before the event must you apply?',
          answer: 60,
          unit: 'days before',
          accept: ['60 days', '60 days before', 'day -60', '-60'],
          hints: ['Add up the chain: approval, then delivery, then the buffer.', '45 + 10 + 5 is the total number of days before the event.'],
          solution: 'The permit, then the fence delivery, then the buffer all come before event day: 45 + 10 + 5 = 60 days. Apply 60 days before the race.',
          after: 'Sixty days. And a planner would say sixty is the date to apply, not the date to remember to apply.',
        },
      },
      {
        lab: {
          title: 'Run of show on the planning board',
          at: 1,
          intro: 'Come over to the planning board. Priscilla pinned up the day of a charity 5K as a list of times. Let’s test whether the day works.',
          steps: [
            {
              do: 'Read the run of show',
              see: '5:30 AM crew arrives. 6:00 start line built. 7:00 volunteers briefed. 7:30 gates open. 8:00 race starts. 10:30 finish line closes. 12:00 teardown done.',
            },
            {
              do: 'Check the start line',
              ask: 'The start-line truck says it can only arrive at 7:20 AM. What does that do to the plan?',
              replies: ['Nothing; the line can be built before the gates open', 'Too little time before 7:30; get the truck there earlier', 'It means the race should start later'],
              right: 1,
              why: 'Gates open at 7:30, and a start line with timing mats and fencing often takes longer than 10 minutes. Every later task waits on it, so fix this delay first.',
            },
            {
              do: 'Find the owner',
              ask: 'The list says “someone checks the porta-potties”. What is missing?',
              replies: ['A name for who does it, and when', 'More portable toilets', 'A bigger budget'],
              right: 0,
              why: '“Someone” is nobody. Every task needs one named owner and a time, or it is the first thing to fall through on the day.',
            },
            {
              do: 'Add a backup',
              see: 'Priscilla adds a rain plan: if the race is called off, a 6:30 AM message to runners and a refund desk open for 90 minutes. A plan B written down in advance saves hours on the day.',
            },
          ],
          record: 'In your own words: what makes a run of show different from a to-do list?',
          after: 'A run of show has times, owners and a plan B. A to-do list has hopes.',
        },
      },
      {
        check: {
          ask: 'The fence delivery slips by a week. When does that put the event date at risk?',
          replies: ['Never; a week is too small to matter', 'Only if the fence is on the critical path and the slip is longer than the buffer', 'Always; any slip moves the event', 'Only if the weather turns bad'],
          right: 1,
          why: 'A slip only moves the event date if it sits on the longest chain and is longer than the spare time. Otherwise it just eats buffer. Know your critical path to know which slips are urgent.',
        },
      },
      { say: 'After the event come two stages people forget: teardown, then review. Teardown, called load-out, has its own schedule and its own safety rules.' },
      { say: 'The review is the sixth stage, where the next event is won. Write down what broke, why and who will fix it, within a week, while all remember.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend is planning a 5K for charity and says, “I’ll start on the permits when it gets closer.” What do you tell them?',
          look: ['backward', 'permit', 'days', 'buffer'],
          model: 'Work backward from race day. Find how long the permit, the fencing and the other tasks take, add a buffer, and apply before the earliest date. Permits are slow and the race date cannot move.',
        },
      },
      { say: 'Next: the money behind all of it, and the vendors who sell the burgers.' },
    ],
    recap: [
      'Events run in six stages: bid, plan, build, event, teardown and review. A bid’s promises must become signed contracts.',
      'Plan backward from event day. The longest chain of dependent tasks is the critical path, and a buffer protects it.',
      'A run of show gives every task a time, a named owner and a backup plan.',
    ],
    words: [
      { term: 'bid', means: 'a written offer to host an event, with promises of dates, space and money' },
      { term: 'load-in', means: 'bringing in and setting up equipment before an event' },
      { term: 'load-out', means: 'taking equipment and fencing away after an event' },
      { term: 'critical path', means: 'the longest chain of dependent tasks, which sets the start date' },
      { term: 'buffer', means: 'spare time added to protect a deadline' },
      { term: 'run of show', means: 'the minute-by-minute script of an event, with owners' },
    ],
    homework: {
      deed: 'Write a backward timeline for a real event you could run',
      how: 'Pick a small event: a club game, a charity walk, a watch party. Write its day 0, then list at least eight tasks with a deadline counted backward and a named owner for each. Mark the longest chain. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sm301-3',
    title: 'Budgets, ticketing and vendors',
    minutes: 13,
    goals: [
      'Build an event budget with revenue, expenses and a contingency',
      'Work out a break-even number of tickets',
      'Explain how vendors and ticket fees affect what a venue keeps',
    ],
    steps: [
      {
        say: 'You have a plan and a date. Now: can you afford it? Event management is mostly the math of knowing before the day whether you will lose money.',
        board: {
          title: 'SM 301 · Lesson 3: The Money',
          lines: [
            'Revenue, expenses and contingency',
            'Break-even',
            'Tickets, fees and vendors',
          ],
        },
      },
      { say: 'A budget has two sides. Money coming in is revenue. Money going out is expense. The gap between them is the surplus, or the loss.' },
      {
        say: 'Here are the usual lines for a tournament or a game. All the numbers on this board are made up.',
        board: {
          title: 'A budget’s lines (made-up numbers)',
          lines: [
            'Revenue: tickets, sponsors, concession share, parking',
            'Expenses: venue rental, staff and security, equipment',
            'Marketing, insurance, officials, awards',
            'Contingency: a cushion for surprises, 5–10% is common',
          ],
        },
      },
      { say: 'Contingency is not a slush fund. It is for the thing you did not see coming, like a generator rental or an extra security shift.' },
      { say: 'First, a rule of thumb: guess costs high and revenue low. Almost nobody has ever finished an event and said the bill was smaller than planned.' },
      {
        say: 'Costs come in two kinds, and the split drives the whole analysis. Some costs stay put. Others rise with each fan.',
        board: {
          title: 'Fixed and variable costs',
          lines: [
            'Fixed: rent, insurance, the stage. Same at 100 fans or 10,000',
            'Variable: programs, wristbands, per-fan fees',
            'Break-even tickets = fixed ÷ (price − variable per ticket)',
            'Example: $30,000 ÷ ($15 − $5) = 3,000 tickets',
          ],
        },
      },
      { say: 'Price minus variable cost is what each ticket adds toward the fixed costs. When enough tickets have chipped in, fixed costs are covered: break-even.' },
      {
        solve: {
          title: 'Break-even tickets',
          prompt: 'A tournament has $42,000 of fixed costs. Each ticket sells for $20 and costs $4 in variable costs (wristband, program, card fee). How many tickets must it sell to break even?',
          answer: 2625,
          unit: 'tickets',
          hints: ['Each ticket contributes price minus variable cost: $20 − $4.', '42,000 ÷ 16 is the number of tickets.'],
          solution: 'Each ticket contributes $20 − $4 = $16. Break-even = 42,000 ÷ 16 = 2,625 tickets. Sell more and the surplus grows by $16 each.',
          after: 'Now you know the number to watch. Everything above 2,625 is surplus.',
        },
      },
      {
        check: {
          ask: 'A budget shows exactly break-even, with no contingency, and rain cuts attendance. What is the likely outcome?',
          replies: ['A surplus, because costs fall too', 'A loss, because the fixed costs stay the same', 'Nothing changes', 'The vendors pay the difference'],
          right: 1,
          why: 'Fixed costs do not fall when fans stay home. With no cushion, any shortfall in revenue is a loss. That is what contingency and a safe break-even are for.',
        },
      },
      {
        lab: {
          title: 'Priscilla’s budget has a hole',
          at: 1,
          intro: 'Come to the planning board. Priscilla’s tournament budget is pinned up. It looks fine to her. See whether it stands up to a bad day.',
          steps: [
            {
              do: 'Read the revenue column',
              see: 'Tickets: 2,800 × $20 = $56,000. Sponsors: $10,000. Concession share: $6,000. Total revenue: $72,000.',
            },
            {
              do: 'Read the expense column',
              see: 'Venue $18,000. Security and staff $14,000. Equipment $12,000. Marketing $5,000. Insurance $3,000. Total expenses: $52,000. Surplus: $20,000.',
            },
            {
              do: 'Test a rainy day',
              ask: 'Rain holds tickets to 1,800, with the other revenue unchanged. What is the surplus?',
              replies: ['$20,000', '$10,000', '$0'],
              right: 2,
              why: '1,000 fewer tickets at $20 is $20,000 less revenue. The surplus of $20,000 disappears. The budget was one wet Saturday from break-even.',
            },
            {
              do: 'Spot what is missing',
              ask: 'Which line would protect against a rainy day or a surprise bill?',
              replies: ['A contingency of about 5–10% of expenses', 'Higher marketing', 'A bigger scoreboard'],
              right: 0,
              why: 'A contingency line holds money for surprises: 5–10% here is $2,600 to $5,200. It covers a small miss, not a washout, so also keep break-even low and think about rain insurance.',
            },
          ],
          record: 'In your own words: which number in a budget would you check first, and why?',
          after: 'A budget that only works on a sunny day is not a budget. It is a forecast with good weather.',
        },
      },
      {
        say: 'Now tickets and what you actually keep. Face value is the price on the ticket. Net is what reaches your account after fees and taxes.',
        board: {
          title: 'From face value to what you keep',
          lines: [
            'Face value: the price printed on the ticket',
            'Comps: free tickets, which bring in no revenue',
            'Ticketing fees and card fees come out of the sale',
            'Net revenue = sales − fees − taxes',
            'Count what you net, not what you sold',
          ],
        },
      },
      {
        say: 'Vendors are the other revenue line. A concessionaire is a company that runs your food stands. The venue usually takes a share of its sales.',
        board: {
          title: 'Working with vendors (made-up numbers)',
          lines: [
            'Concessionaire gross sales: $20,000',
            'Venue commission 30% of gross: 0.30 × 20,000 = $6,000',
            'The vendor needs: insurance, a license, a signed contract',
            'Check food handling rules with your local health office',
          ],
        },
      },
      { say: 'Self-running your own food keeps all the sales but also all the risk and the staffing. Many venues hire a concessionaire for exactly that reason.' },
      {
        check: {
          ask: 'A venue sells 1,000 tickets, but 100 are comps and the card fee takes 3% of the rest. At $20 face value, what is the net from sales?',
          replies: ['$20,000', '$18,000', '$17,460', '$19,400'],
          right: 2,
          why: '900 paid tickets × $20 = $18,000. The 3% fee is $540, so the net is $17,460. Comps bring in nothing, and fees come out of every sale.',
        },
      },
      { say: 'Settle with every vendor and sponsor after the event, in writing, within days. A budget is not finished until the last invoice is paid and filed.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make a tiny budget for an event you could run: three revenue lines, four expense lines and a contingency.',
          example: 'Ticket sales $600, snack table $200. Expenses: field $150, referees $200, shirts $150, snacks $80. Contingency $50.',
        },
      },
      { say: 'Next, the plan you hope never to use.' },
    ],
    recap: [
      'A budget lists revenue and expenses, and includes a contingency of about 5–10 percent for surprises.',
      'Break-even tickets = fixed costs ÷ (ticket price − variable cost per ticket); a safe plan aims well above it.',
      'Count net revenue after fees. A concessionaire pays the venue a commission, and every vendor needs a contract, insurance and permits.',
    ],
    words: [
      { term: 'revenue', means: 'money coming in from an event' },
      { term: 'contingency', means: 'money set aside in a budget for surprises' },
      { term: 'fixed cost', means: 'a cost that stays the same however many fans come' },
      { term: 'variable cost', means: 'a cost that rises with each fan or ticket' },
      { term: 'break-even', means: 'the point where revenue exactly covers costs' },
      { term: 'comp', means: 'a free ticket given away' },
      { term: 'concessionaire', means: 'a company that runs the food and drink stands, usually for a share' },
    ],
    homework: {
      deed: 'Build a break-even for a real or imagined event',
      how: 'Pick an event you could run: a club tournament, a camp, a fundraiser. Write its fixed costs, ticket price and variable cost per ticket, then work out the break-even number of tickets and add a 10 percent contingency. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sm301-4',
    title: 'Crisis plans: weather, crowds and emergencies',
    minutes: 14,
    goals: [
      'Name what an emergency action plan must contain',
      'Apply the lightning rules and the flash-to-bang count',
      'Write a calm, clear announcement for fans in an emergency',
    ],
    steps: [
      {
        say: 'The last lesson of SM 301 is the one I hope you never use. A crisis plan is written on a calm day so nobody decides from scratch on a bad one.',
        board: {
          title: 'SM 301 · Lesson 4: Crisis Plans',
          lines: [
            'What an emergency action plan holds',
            'Lightning and weather rules',
            'Crowds, medical and what to say to fans',
          ],
        },
      },
      { say: 'Panic comes from not knowing what to do. A written plan, practiced, replaces panic with steps. That is its only job, and it does it very well.' },
      {
        say: 'A venue’s emergency action plan, the EAP, answers these questions ahead of time.',
        board: {
          title: 'An emergency action plan holds',
          lines: [
            'Who has the authority to stop or evacuate the event',
            'Triggers: the exact conditions that start each action',
            'Routes, assembly areas and where shelter is',
            'Radios, the public address system and message scripts',
            'Practice: drills, and a review after every real event',
          ],
        },
      },
      { say: 'Number one is the one people forget: a named person with authority to stop the event, and a backup. Arguing over who may decide costs minutes.' },
      {
        say: 'Weather is the most common emergency, and lightning is the one that kills. Here are the rules most outdoor sport uses.',
        board: {
          title: 'Lightning rules',
          lines: [
            'Flash-to-bang: count seconds from flash to thunder',
            'Sound travels about a mile in 5 seconds',
            '30 seconds or less (about 6 miles): move indoors',
            'Wait 30 minutes after the last thunder or flash',
            'A new flash or bang restarts the 30 minutes',
          ],
        },
      },
      {
        lab: {
          title: 'Read the storm',
          at: 0,
          intro: 'Come to the demonstration table. The weather model shows a storm cell heading toward our stadium. You will make the calls an operations manager makes.',
          steps: [
            {
              do: 'Count the first flash',
              ask: 'You count 40 seconds from a flash to the thunder. What should operations do?',
              replies: ['Keep the game going and watch', 'Alert staff and get shelter ready, since 40 seconds is close to the 30-second line', 'Evacuate the whole stadium at once'],
              right: 1,
              why: '40 seconds is about 8 miles. Not yet at the rule, but the next flash may be. Get shelter ready, tell staff and keep watching.',
            },
            {
              do: 'Count the second flash',
              ask: 'The next count is 22 seconds. What now?',
              replies: ['The 30-second rule is met: stop play and send fans to shelter', 'Wait for one more flash to be sure', 'Move fans to the top rows for a better view'],
              right: 0,
              why: '22 seconds is under 30, so the storm is about 4 miles away. The rule is clear: stop and go to shelter. Do not wait for it to get closer.',
            },
            {
              do: 'Start the 30-minute clock',
              see: 'The last thunder is at 3:42 PM. The delay clock starts then, not when the rain stops. A flash at 3:50 PM would restart it.',
            },
            {
              do: 'Set the earliest restart',
              ask: 'There is no more lightning or thunder after 3:42 PM. When is the earliest play can restart?',
              replies: ['3:52 PM', '4:12 PM', '4:42 PM'],
              right: 1,
              why: 'Thirty minutes after 3:42 PM is 4:12 PM, if nothing more is seen or heard. Any new flash or thunder before then resets the clock.',
            },
          ],
          record: 'In your own words: why does the clock start at the last thunder, not when the rain stops?',
          after: 'A rule decided in advance lets a manager make a hard call without a debate. That is what a trigger is for.',
        },
      },
      { say: 'A written plan also names the cutoff for an outdoor event: some are called off for good if the storm will not clear before a set time.' },
      { say: 'Shelter for fans can be a concourse, a covered hall or a bus. Open-air bleachers are not shelter. Name the places in the plan.' },
      {
        check: {
          ask: 'During a lightning delay, some fans want to wait under the stadium’s metal roof over the open stands. What is the right call?',
          replies: ['Let them; a roof is shelter enough', 'Move them to enclosed concourses or covered halls named in the plan', 'Tell them to go to their cars immediately', 'Ignore it; the game will resume soon'],
          right: 1,
          why: 'A roof over open stands is not a safe place in lightning. Enclosed, substantial buildings are. The plan should name them before the day.',
        },
      },
      {
        say: 'Now crowds. Most crowd danger is not a fight. It is density: too many people moving into too little room, with something blocking the way.',
        board: {
          title: 'Crowd danger signs',
          lines: [
            'Pushing, surging, people unable to move freely',
            'A bottleneck at a gate, stair or closed exit',
            'Fans standing on seats or railings under strain',
            'Respond early: open more routes, split the crowd',
            'Report it by radio; do not wait for an injury',
          ],
        },
      },
      { say: 'At Hillsborough stadium in England in 1989, 97 fans died in a crush in an overfull standing area. Safety courses still study it.' },
      { say: 'A medical emergency has its own clock. When a heart stops, survival falls each minute, so defibrillators belong where staff reach any seat fast.' },
      { say: 'The plan also covers the other hard call: shelter in place or evacuate. Sometimes the safest move is to keep people put. The plan says when.' },
      {
        check: {
          ask: 'Fans start pushing at a packed gate and one railing bends. What is the best first move?',
          replies: ['Wait to see if it gets worse', 'Report it by radio, open another route and thin the crowd', 'Announce that the game is over', 'Ask the fans to be quiet'],
          right: 1,
          why: 'Act on the warning sign, not the injury. Opening a second route and thinning the crowd relieves the pressure before anyone is hurt.',
        },
      },
      {
        solve: {
          title: 'How long to empty the stadium',
          prompt: 'A stadium must be cleared of 15,000 fans. It has 10 exit gates, each passing 60 fans a minute (made-up rate). How many minutes does it take to empty?',
          answer: 25,
          unit: 'minutes',
          accept: ['25 minutes', '25 min'],
          hints: ['All the gates work at once. Find the fans per minute together.', '10 gates × 60 = 600 fans a minute. Divide 15,000 by 600.'],
          solution: 'Together the gates pass 10 × 60 = 600 fans a minute. Time = 15,000 ÷ 600 = 25 minutes, with every gate open and working.',
          after: 'And that is the best case. Close one gate and the time goes up. The plan has to say how long you have.',
        },
      },
      {
        code: {
          title: 'The announcement',
          kind: 'write',
          prompt: 'A storm is approaching during a game. Write the announcement for the public address system: calm, clear, at least three sentences, saying what to do and where to go.',
          starter: 'EVERYBODY LEAVE NOW!!! There is a big storm!!!',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says please', uses: 'please', flags: 'i' },
            { name: 'Names where to go (concourse, shelter or exit)', uses: 'concourse|shelter|exit|gate|inside', flags: 'i' },
            { name: 'Says what to do', uses: 'move|walk|\\bgo\\b|proceed|follow|stay', flags: 'i' },
            { name: 'No “panic” and no shouting', lacks: 'panic|!!', flags: 'i' },
          ],
          hints: [
            'Start with what is happening, in a calm voice: “Ladies and gentlemen, we have a weather delay.”',
            'Then say what to do and where: “Please walk to the nearest concourse” or “follow staff to shelter.”',
            'End with what happens next, so people are not left guessing: when you will update them.',
          ],
          solution: 'Ladies and gentlemen, we are pausing the game for a weather delay. Please walk calmly to the nearest concourse and follow the directions of our staff. Stay inside until we tell you it is safe. We will update you here as soon as we know more.',
          review: 'Look for calm, plain language; a clear instruction and a place to go; no panic words or alarm; and a promise of an update.',
          after: 'Calm voices keep crowds calm. Fans follow tone as much as words.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says emergency plans are just paperwork. Explain in your own words why they matter.',
          look: ['authority', 'trigger', 'practice', 'calm'],
          model: 'A plan decides the hard questions on a calm day: who can stop the event, what conditions trigger each action, where people go and what to say. Practice makes it automatic, so staff act in minutes instead of arguing.',
        },
      },
      { say: 'That is SM 301. Fans never see the work you do. If you do it well, they only see a great night. That is the job.' },
    ],
    recap: [
      'An emergency action plan names who may stop the event, the triggers, routes and shelters, radios and scripts, and how it is practiced.',
      'For lightning: 30 seconds or less from flash to thunder means shelter, and wait 30 minutes from the last flash or thunder.',
      'Crowd danger comes from density and blocked routes. Respond early, and speak to fans in a calm, clear, specific announcement.',
    ],
    words: [
      { term: 'emergency action plan', means: 'a written plan for what to do in a named emergency, and who does it' },
      { term: 'trigger', means: 'the exact condition that starts a planned action' },
      { term: 'flash-to-bang', means: 'the count of seconds from a lightning flash to its thunder' },
      { term: 'shelter in place', means: 'keeping people in a safe building instead of moving them' },
      { term: 'evacuation', means: 'moving people out of a danger area' },
      { term: 'drill', means: 'a practice run of part of a plan' },
    ],
    homework: {
      deed: 'Find the real emergency plan of a place you use',
      how: 'Choose a school gym, a stadium or a venue near you. Find its weather policy or emergency information online or by asking the staff. Write down who can stop an event, the lightning rule and where shelter is. About 20 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sm301-5',
    title: 'Sizing a crowd: lanes, rushes and the weak link',
    minutes: 13,
    goals: [
      'Work out how many lanes a rush needs at each step of a path',
      'Find the weakest step when several steps run in a row',
      'Check your own flow math for units, rounding and sense',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the ideas. Now we practice, on messier numbers, until you can do this without me.',
        board: {
          title: 'SM 301 · Lesson 5: Sizing a Crowd',
          lines: [
            'A rush with more than one step',
            'Round up, and write the unit',
            'Check your own work',
          ],
        },
      },
      { say: 'Flow math is simple, and that is why people get careless with it. A few small mistakes can leave a gate a hundred lanes short on paper.' },
      {
        say: 'Here are the four mistakes I see most. Keep this list. You will check your own work against it all unit.',
        board: {
          title: 'Four ways flow math goes wrong',
          lines: [
            'Using the day’s average, not the busy window',
            'Mixing a minute and an hour in one sum',
            'Rounding lanes down, not up',
            'Checking the gate and forgetting the next step',
          ],
        },
      },
      { say: 'Fans do not arrive evenly. Often most of a crowd comes in the last 30 to 45 minutes. Size the building for that window, not the whole afternoon.' },
      {
        say: 'Here is a worked case with two steps in a row. Every fan is scanned at a gate, then has a bag checked. All the numbers are made up.',
        board: {
          title: 'Worked case (made-up numbers)',
          lines: [
            '8,000 fans; 70% arrive in the last 45 minutes',
            '8,000 × 0.70 = 5,600 fans. 5,600 ÷ 45 = about 124.4 a minute',
            'Scanner lane: 12 a minute. 124.4 ÷ 12 = 10.4, so 11 lanes',
            'Bag-check lane: 8 a minute. 124.4 ÷ 8 = 15.6, so 16 lanes',
            'Bag check is the weak link: build for 16, not 11',
          ],
        },
      },
      { say: 'Two habits in that case. We rounded up, because 10.4 lanes means eleven real ones. And we ran the numbers for both steps, not just the gate.' },
      {
        check: {
          ask: 'Your math says a crowd needs 10.4 entry lanes. How many do you plan?',
          replies: ['10, because the .4 rounds down', '11, because you cannot build 0.4 of a lane', '5, so the staff share the work', '10.4 lanes, exactly'],
          right: 1,
          why: 'Lanes are whole things. Ten lanes would be a little too slow for the rush, so a line grows. Always round a lane count up.',
        },
      },
      { say: 'Every fan goes through both steps in turn, so the path moves only as fast as its slower step. Extra scanners past that rate are wasted money.' },
      {
        check: {
          ask: 'Scanners pass 150 fans a minute, then bag check passes 90, then a stair passes 120. How many a minute can the whole path pass?',
          replies: ['150', '120', '90', '360'],
          right: 2,
          why: 'The slowest step sets the pace, and that is the bag check at 90 a minute. Adding the rates, as in 360, is the classic mistake.',
        },
      },
      { say: 'Now you try one. Take your time, and write the unit on every number as you go.' },
      {
        solve: {
          title: 'Bag-check lanes for the rush',
          prompt: 'An arena holds 6,000 fans. 60% of them arrive in the last 30 minutes. One bag-check lane handles 9 fans a minute (made-up rate). How many bag-check lanes does the rush need?',
          answer: 14,
          unit: 'lanes',
          hints: ['Find the fans in the rush first: 60% of 6,000. Then fans a minute.', '3,600 fans in 30 minutes is 120 a minute. Divide by 9, then round up.'],
          solution: '6,000 × 0.60 = 3,600 fans. 3,600 ÷ 30 = 120 fans a minute. 120 ÷ 9 = 13.3, and lanes round up: 14 lanes.',
          after: 'Fourteen. Thirteen and a third would have left a line outside.',
        },
      },
      { say: 'Now check your own work, the way a careful manager does. Look at the unit first, then test the answer by running it backward.' },
      {
        say: 'Running it backward is the best check there is. If the answer is right, the lanes should just cover the crowd.',
        board: {
          title: 'Check your own flow math',
          lines: [
            'Does every number carry its unit (a minute, an hour)?',
            'Did you round lanes up?',
            'Run it back: lanes × rate × minutes ≥ crowd',
            '14 lanes × 9 × 30 = 3,780, which covers 3,600',
          ],
        },
      },
      { say: 'One more, and I will give you no setup. This one asks something managers worry about: how long is the line when the rush ends?' },
      {
        solve: {
          title: 'Fans still waiting',
          prompt: 'A gate has 9 lanes, and each passes 10 fans a minute. 3,000 fans arrive at an even pace over 30 minutes. How many fans are still waiting at the end of the 30 minutes?',
          answer: 300,
          unit: 'fans',
          hints: ['First find how many fans the nine lanes can pass in 30 minutes.', '9 × 10 × 30 = 2,700 pass through. Subtract that from 3,000.'],
          solution: 'Nine lanes at 10 a minute pass 90 a minute. In 30 minutes that is 2,700. 3,000 − 2,700 = 300 fans still waiting.',
          after: 'Three hundred in line, and the game has started. One more lane and they are all inside.',
        },
      },
      {
        check: {
          ask: 'A manager adds six scanner lanes, but the bag check is the slowest step. What happens to the line outside?',
          replies: ['It gets shorter, since scanning is faster', 'It disappears at once', 'It moves from the scanners to the bag check and stays as long', 'It splits in two'],
          right: 2,
          why: 'Fans still wait for the bag check, the slowest step. Spending on a step that is not the weak link just moves the line.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “I added up the scanner and bag-check rates to get the gate’s speed.” What do you tell them?',
          look: ['slowest', 'weak', 'one after', 'rate'],
          model: 'The steps happen one after another, so the path goes only as fast as its slowest step. Adding rates is wrong. Find the slowest step and size that one for the rush.',
        },
      },
      { say: 'Next: the same practice for timelines, where one late task can move the whole date.' },
    ],
    recap: [
      'Size entry for the busy window, not the average. Lanes needed = fans a minute ÷ what one lane handles, rounded up.',
      'When steps run in a row, the slowest sets the pace for the whole path. Never add the rates.',
      'Check your work: units on every number, lanes rounded up, then run it backward to see the lanes cover the crowd.',
    ],
    words: [
      { term: 'rush window', means: 'the short stretch before the start when most fans arrive' },
      { term: 'weak link', means: 'the slowest step in a path, which limits the whole path' },
      { term: 'rate', means: 'how many people pass in one unit of time, such as a minute' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and makes sense' },
    ],
    homework: {
      deed: 'Size the entry for a real place and check your math backward',
      how: '1. Pick a place with an entry, such as a gym, a cinema or a campus event. 2. Time how many people pass the entry in 3 minutes and write the rate a minute. 3. Choose a made-up crowd and a 30-minute rush window. 4. Work out the lanes needed, round up, and run the check backward. Keep the page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sm301-6',
    title: 'Timelines with real dependencies',
    minutes: 13,
    goals: [
      'Find the critical path when several chains of tasks run at once',
      'Work out the slack on a chain that is not critical',
      'Tell which late task moves the event and which does not',
    ],
    steps: [
      {
        say: 'In lesson two you walked one chain backward. A real event has several chains running at once, and they all meet at one date.',
        board: {
          title: 'SM 301 · Lesson 6: Real Timelines',
          lines: [
            'Several chains, one date',
            'Critical path and slack',
            'Which late task matters',
          ],
        },
      },
      {
        say: 'Here are the tasks for a fun run, with the days each takes. Some can start today. Others must wait for one before them. All made up.',
        board: {
          title: 'A fun run’s tasks (made-up days)',
          lines: [
            'Permit: 30 days, can start now',
            'Insurance certificate: 10 days, can start now',
            'Barricades: 12 days, after the permit',
            'Course map and marshal plan: 14 days, after the permit',
            'Vendor contracts: 21 days, after the insurance',
          ],
        },
      },
      { say: 'Setup day needs the barricades, the marshal plan and the vendor contracts all done. How early must planning begin?' },
      { say: 'The beginner adds every number: 30, 10, 12, 14 and 21 make 87. That treats tasks running side by side as if they ran one after another.' },
      {
        say: 'Instead, add up each chain, then take the longest. Tasks in parallel share the same days.',
        board: {
          title: 'Add each chain; take the longest',
          lines: [
            'Permit, then barricades: 30 + 12 = 42 days',
            'Permit, then marshal plan: 30 + 14 = 44 days',
            'Insurance, then vendors: 10 + 21 = 31 days',
            'Longest is 44 days: that is the critical path',
            'Slack: 44 − 42 = 2 days, and 44 − 31 = 13 days',
          ],
        },
      },
      { say: 'Slack is how late a chain can run before it moves the event. The critical path has none. Every day it slips, the event slips.' },
      {
        check: {
          ask: 'The vendor contracts slip 10 days, so that chain takes 41 days instead of 31. By how many days does setup move?',
          replies: ['10 days', '3 days', '0 days', '41 days'],
          right: 2,
          why: 'The chain now takes 41 days, still under the 44-day critical path. It only used up slack, so setup does not move at all.',
        },
      },
      {
        lab: {
          title: 'Which late task hurts?',
          at: 1,
          intro: 'Come to the planning board. Priscilla pinned the fun run’s three chains up. Let’s see what a late supplier does.',
          steps: [
            {
              do: 'Read the three chains',
              see: 'Priscilla wrote the chain totals at the end of each row: 42 days, 44 days and 31 days. She circled the 44.',
            },
            {
              do: 'Slip the barricades',
              ask: 'The barricade company says delivery takes 17 days, not 12. How many days later is setup?',
              replies: ['5 days', '3 days', '0 days'],
              right: 1,
              why: 'Permit plus barricades is now 30 + 17 = 47 days, which is 3 more than 44. The barricade chain takes over as the critical path.',
            },
            {
              do: 'Look at the new picture',
              see: 'Priscilla re-circles the barricade row at 47 days. The marshal-plan row now has 3 days of slack, and the vendor row has 16.',
            },
            {
              do: 'Choose who to call',
              ask: 'You can phone one supplier a day to check progress. Who gets the daily call?',
              replies: ['The barricade company, on the critical path now', 'The vendor contractor, with the most slack', 'No one; slack means no risk'],
              right: 0,
              why: 'Watch the critical path first, because a slip there moves the event. A chain with lots of slack can wait.',
            },
          ],
          record: 'In your own words: how do you decide which late task to worry about?',
          after: 'The critical path moves around. Check it again every time a date changes.',
        },
      },
      { say: 'A good planner also adds a buffer, as in lesson two, and asks each owner for a date, not a feeling. “Soon” is not a date.' },
      { say: 'Real plans have dozens of tasks, so planners keep them in a spreadsheet or a project tool. The method is the same one we just used by hand.' },
      { say: 'Now you try a fresh set of chains. Same rules: add each chain, then take the longest.' },
      {
        solve: {
          title: 'Earliest start for a 5K',
          prompt: 'A 5K has a permit that takes 28 days. After it, the toilet order takes 9 days. Separately, volunteer sign-up takes 21 days, then the volunteer briefing plan takes 5 days. Setup needs both chains. How many days before setup must planning begin?',
          answer: 37,
          unit: 'days',
          accept: ['37 days'],
          hints: ['Two chains: the permit then the toilets, and the sign-up then the briefing plan.', '28 + 9 is one chain and 21 + 5 is the other. Take the longer.'],
          solution: 'Permit chain: 28 + 9 = 37 days. Volunteer chain: 21 + 5 = 26 days. Take the longer one: 37 days before setup.',
          after: 'Thirty-seven days, and a few more for a buffer.',
        },
      },
      { say: 'Then ask the second question every planner asks: what has slack? That shows you where you can bend if something goes wrong.' },
      {
        solve: {
          title: 'Slack on the volunteer chain',
          prompt: 'In a 5K, the permit chain takes 37 days. The volunteer chain takes 26 days, and setup needs both. How many days can the volunteer chain slip before it delays setup?',
          answer: 11,
          unit: 'days',
          accept: ['11 days'],
          hints: ['Slack is the longest chain minus this chain.', '37 − 26 is the slack.'],
          solution: 'Slack = 37 − 26 = 11 days. The volunteer chain can run 11 days late and setup still holds.',
          after: 'Eleven days of slack. Nice to have, but you do not tell the volunteers that.',
        },
      },
      {
        say: 'Last, a way to check yourself. Put each chain on its own row, write its total at the end, and circle the biggest.',
        board: {
          title: 'Check your timeline',
          lines: [
            'One row for each chain, its total at the end',
            'Circle the longest: the critical path',
            'If two rows tie, both are critical',
            'Every task has an owner and a date, not “soon”',
          ],
        },
      },
      {
        check: {
          ask: 'Two chains both take 40 days. Which one is the critical path?',
          replies: ['Both of them', 'Whichever you listed first', 'Neither', 'The cheaper one'],
          right: 0,
          why: 'When chains tie, a slip on either one moves the event. Both are critical, and both need watching.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three tasks from an event you know, how long each takes, and which one must finish before another can start.',
          example: 'Book the field (7 days) before ordering shirts (10 days). Referee sign-up (14 days) can run beside both.',
        },
      },
      { say: 'Next: money, under stress, when the day does not go to plan.' },
    ],
    recap: [
      'Add up each chain of dependent tasks and take the longest: that is the critical path, never the sum of everything.',
      'Slack is the longest chain minus this chain: how late it can run before the event moves.',
      'Watch the critical path first, and check it again whenever a date changes, since a slip can make another chain critical.',
    ],
    words: [
      { term: 'dependency', means: 'a task that cannot start until another one is done' },
      { term: 'parallel', means: 'tasks that run at the same time and share the same days' },
      { term: 'slack', means: 'the days a chain can slip before it moves the event' },
      { term: 'milestone', means: 'a checkpoint date, such as permit approved' },
    ],
    homework: {
      deed: 'Map the chains for a real event and find its critical path',
      how: '1. Pick a small event you could plan. 2. List at least 8 tasks, how many days each takes and which must come first. 3. Write each chain on its own row with its total. 4. Circle the critical path and write the slack of each other chain. Put it in a spreadsheet or on paper. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sm301-7',
    title: 'Budgets under stress: three scenarios',
    minutes: 13,
    goals: [
      'Find break-even when sponsors pay part of the fixed costs',
      'Run a best, expected and worst case for one event',
      'Judge a margin of safety and decide what to do about it',
    ],
    steps: [
      {
        say: 'In lesson three you found break-even and met a budget with a hole in it. Now we push on a budget, the way a careful manager does before signing.',
        board: {
          title: 'SM 301 · Lesson 7: Budgets Under Stress',
          lines: [
            'Break-even with sponsor money',
            'Best, expected and worst case',
            'Margin of safety',
          ],
        },
      },
      { say: 'One change first. A sponsor pays a set amount however many tickets sell. That covers part of the fixed costs, so tickets have less to cover.' },
      {
        say: 'Watch the order: take the sponsor money off the fixed costs first, then divide. All the numbers are made up.',
        board: {
          title: 'Break-even with sponsors (made up)',
          lines: [
            'Fixed costs $30,000. Sponsors pay $8,000',
            'Left for tickets to cover: 30,000 − 8,000 = $22,000',
            'Ticket $18, variable cost $3: each adds $15',
            'Break-even = 22,000 ÷ 15 = 1,466.7, so 1,467 tickets',
          ],
        },
      },
      { say: 'Tickets come in whole numbers, so round up again. At 1,466 tickets you are a few dollars short.' },
      {
        check: {
          ask: 'A sponsor pays $5,000 flat toward an event’s fixed costs. What does that do to break-even tickets?',
          replies: ['Nothing; sponsors are a separate budget', 'It raises it', 'It lowers it, because less is left for tickets to cover', 'It makes the tickets free'],
          right: 2,
          why: 'Sponsor money covers part of the fixed costs, so fewer ticket sales are needed to cover the rest. Sponsors lower break-even.',
        },
      },
      { say: 'A budget with one number is a hope. A careful manager runs three: what happens if the day goes badly, as expected, and well.' },
      {
        say: 'Same event, three crowds. For each, tickets times what each adds, less the $22,000 tickets must cover.',
        board: {
          title: 'Three cases for the same event',
          lines: [
            'Worst, 1,200 tickets: 1,200 × 15 − 22,000 = −$4,000',
            'Expected, 2,000: 2,000 × 15 − 22,000 = +$8,000',
            'Best, 2,400: 2,400 × 15 − 22,000 = +$14,000',
            'Margin of safety: 2,000 − 1,467 = 533 tickets',
            'That is about 27% of the expected crowd',
          ],
        },
      },
      { say: 'The margin of safety is the cushion between what you expect and where you start losing. A thin cushion means a small miss is a loss.' },
      {
        check: {
          ask: 'Break-even is 1,467 tickets and you expect 1,600. How comfortable is that margin?',
          replies: ['Thin: a drop of about 8% erases the surplus', 'Comfortable: you expect more than break-even', 'Huge, since it is over 1,000', 'Cannot be judged without sponsors'],
          right: 0,
          why: 'The cushion is 133 tickets, only about 8% of 1,600. A rainy day or a rival event can take that much, so the plan is risky.',
        },
      },
      { say: 'Concessions have a stress test too. The per-cap is the average a fan spends: gross sales divided by fans. Plan it from past events, never from hope.' },
      {
        check: {
          ask: 'At a past event, 3,000 fans spent $48,000 at the food stands. What is the per-cap?',
          replies: ['$16', '$1.60', '$51', '$144,000'],
          right: 0,
          why: '$48,000 ÷ 3,000 fans = $16 a fan. Dividing the wrong way or adding the numbers gives answers that do not mean anything.',
        },
      },
      { say: 'Now you try a break-even with a sponsor. Take the sponsor money off first.' },
      {
        solve: {
          title: 'Break-even with a sponsor',
          prompt: 'A club tournament has $18,000 of fixed costs. A sponsor pays $4,000. Tickets sell for $12 with $2 of variable cost each. How many tickets must it sell to break even?',
          answer: 1400,
          unit: 'tickets',
          accept: ['1,400 tickets'],
          hints: ['Subtract the sponsor money from the fixed costs first.', '14,000 left to cover. Each ticket adds $12 − $2 = $10.'],
          solution: 'Costs left for tickets: 18,000 − 4,000 = $14,000. Each ticket adds 12 − 2 = $10. Break-even = 14,000 ÷ 10 = 1,400 tickets.',
          after: 'Fourteen hundred. Now push on it.',
        },
      },
      { say: 'Now the worst case, with no setup from me. Remember: the loss is what tickets bring in, less the costs they still had to cover.' },
      {
        solve: {
          title: 'The worst case',
          prompt: 'Same tournament: $14,000 left for tickets to cover, and each ticket adds $10. If only 1,000 tickets sell, how many dollars does the event lose?',
          answer: 4000,
          unit: 'dollars',
          accept: ['$4,000 loss', '-4000', '-$4,000'],
          hints: ['Find what 1,000 tickets add: 1,000 × $10.', '$10,000 comes in against $14,000 to cover. Find the gap.'],
          solution: '1,000 tickets × $10 = $10,000. The tickets had to cover $14,000. 14,000 − 10,000 = a $4,000 loss.',
          after: 'Four thousand. The question now is whether the club can take that, or must cut costs today.',
        },
      },
      {
        say: 'Before you trust any budget, run it past this list. Most bad budgets fail one line of it.',
        board: {
          title: 'Check your budget before you trust it',
          lines: [
            'Fees and comps taken out of ticket revenue',
            'Sponsor money counted once, not twice',
            'Break-even rounded up',
            'The worst case run, not only the best',
            'A contingency of 5–10% on the expense side',
          ],
        },
      },
      { say: 'A stress test predicts nothing. It gives you a decision. At 1,000 tickets you lose $4,000, so cut costs now, price higher or find another sponsor.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “My budget is fine; it breaks even at the crowd I expect.” What should they check next?',
          look: ['worst', 'margin', 'cushion', 'contingency'],
          model: 'Break-even at the expected crowd leaves no cushion. Run a worst case, measure the margin of safety, add a contingency and decide what to cut or raise if the crowd falls short.',
        },
      },
      { say: 'Next: the plan you hope never to use, and how you practice it.' },
    ],
    recap: [
      'Sponsor money covers part of the fixed costs. Take it off first, divide what is left by what each ticket adds, and round up.',
      'Run a worst, expected and best case. The margin of safety is expected tickets minus break-even.',
      'A stress test gives you a decision: cut costs, raise the price or find more revenue before a loss, not after.',
    ],
    words: [
      { term: 'scenario', means: 'one made-up version of how an event could turn out' },
      { term: 'margin of safety', means: 'how far expected sales are above break-even' },
      { term: 'per-cap', means: 'the average a fan spends: gross sales divided by fans' },
      { term: 'stress test', means: 'running a plan under bad conditions to see if it holds' },
    ],
    homework: {
      deed: 'Stress-test a budget with three scenarios in a spreadsheet',
      how: '1. In a spreadsheet, list an event’s fixed costs, a sponsor amount, a ticket price and a variable cost. 2. Work out break-even, rounded up. 3. Add three columns: worst, expected and best crowd, and the surplus or loss for each. 4. Write the margin of safety and one action if the worst case happens. Save the file. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sm301-8',
    title: 'Emergency practice: triggers, clear times, tabletops',
    minutes: 14,
    goals: [
      'Write a trigger that is clear enough to act on',
      'Work out how long it takes to clear a venue',
      'Run a tabletop drill and turn what it finds into fixes',
    ],
    steps: [
      {
        say: 'Lesson four gave you the parts of an emergency plan. Today you rehearse them. A plan nobody has practiced is a guess in a nice binder.',
        board: {
          title: 'SM 301 · Lesson 8: Emergency Practice',
          lines: [
            'Trigger, action, owner',
            'How long to clear a venue',
            'The tabletop drill',
          ],
        },
      },
      {
        say: 'A good plan fits on cards, one for each risk. Each card says what starts it, what to do, who does it and when to stand down.',
        board: {
          title: 'A trigger card',
          lines: [
            'Trigger: 30 seconds or less from flash to thunder',
            'Action: stop play, announce, move fans to named shelter',
            'Owner: the event manager; backup, the head of security',
            'Reset: 30 minutes after the last flash or thunder',
            'Short enough to read in a hurry',
          ],
        },
      },
      { say: 'Good cards have numbers and names. “If it looks bad, think about moving people” is not a trigger. Nobody can say when it has happened.' },
      {
        check: {
          ask: 'Which of these is a real trigger for stopping an outdoor game?',
          replies: ['If the weather seems scary', 'A flash-to-bang count of 30 seconds or less', 'When some fans complain', 'Whenever the manager feels like it'],
          right: 1,
          why: 'A real trigger is a condition anyone can measure. A count of 30 seconds or less is clear to everyone, so nobody argues about it.',
        },
      },
      { say: 'Now the arithmetic of leaving. How long does it take to clear a venue? Count the time to decide and announce, then the time to move people.' },
      {
        say: 'Same method as lanes. The exits work together, so add their rates, then divide the crowd. All made up.',
        board: {
          title: 'Clear time = decide + move',
          lines: [
            '12,000 fans. Eight exits, 50 fans a minute each',
            'Together: 8 × 50 = 400 fans a minute',
            'Moving: 12,000 ÷ 400 = 30 minutes',
            'Add 4 minutes to decide and announce: 34 minutes',
          ],
        },
      },
      { say: 'People forget the decision time. The clock starts at the first sign of trouble, not at the first step toward the exit.' },
      {
        solve: {
          title: 'Clear time for a full house',
          prompt: 'An arena must be cleared of 9,000 fans. It has 6 exits, each passing 75 fans a minute (made-up rate). It takes 3 minutes to decide and announce. How many minutes in all?',
          answer: 23,
          unit: 'minutes',
          accept: ['23 minutes', '23 min'],
          hints: ['Together the exits pass 6 × 75 fans a minute.', '9,000 ÷ 450 = 20 minutes of moving. Add the 3 minutes to decide.'],
          solution: 'Exits together: 6 × 75 = 450 a minute. Moving: 9,000 ÷ 450 = 20 minutes. Add 3 to decide: 23 minutes.',
          after: 'Twenty-three. Now break something, because the real day will.',
        },
      },
      { say: 'Same crowd, same plan, but one exit is blocked by a stuck door. Without my hint this time: how long now?' },
      {
        solve: {
          title: 'One exit blocked',
          prompt: 'Same arena: 9,000 fans, 3 minutes to decide and announce, 75 fans a minute at each exit. But one of the 6 exits is blocked. How many minutes in all?',
          answer: 27,
          unit: 'minutes',
          accept: ['27 minutes', '27 min'],
          hints: ['Only 5 exits work now. Find their rate together.', '5 × 75 = 375 a minute. 9,000 ÷ 375 = 24 minutes. Add the 3.'],
          solution: 'Five exits: 5 × 75 = 375 a minute. Moving: 9,000 ÷ 375 = 24 minutes. Add 3 to decide: 27 minutes.',
          after: 'Four minutes slower from one door. If that is too slow for the danger, add exits, start sooner or shelter in place.',
        },
      },
      { say: 'Numbers tell you how long a clear takes. They do not tell you whether people will know what to do. For that, you need a drill.' },
      { say: 'A tabletop drill is how teams practice with nobody at risk. People sit around a table, someone reads a problem, and everyone says what they would do.' },
      {
        lab: {
          title: 'A tabletop at halftime',
          at: 0,
          intro: 'Come to the demonstration table. I will read a problem and you play the event manager. Nobody is in danger. That is the point.',
          steps: [
            {
              do: 'Read the scenario',
              see: 'Halftime. The lights and the public address in the north concourse go out. About 3,000 fans are there, and the line at the food stands stops moving.',
            },
            {
              do: 'Make the first call',
              ask: 'What do you do first?',
              replies: ['Wait for the lights to come back', 'Radio the command post, send staff and start backup lighting', 'Announce an evacuation of the whole stadium'],
              right: 1,
              why: 'Get information and help moving before choosing a big action. A dark concourse is a crowding risk, but the whole building is not in danger.',
            },
            {
              do: 'Plan the message',
              ask: 'The PA is out. How do you reach those 3,000 fans?',
              replies: ['Staff with megaphones and the script in the plan', 'Let them work it out', 'Turn up the scoreboard sound'],
              right: 0,
              why: 'The plan names a backup way to speak to fans before it is needed. Staff with megaphones and a short script keep people calm and moving.',
            },
            {
              do: 'Run the debrief',
              see: 'Priscilla writes two gaps on the board: nobody owned the megaphones, and the backup lights had not been tested. Each gap gets a name and a date.',
            },
          ],
          record: 'In your own words: what did the tabletop find that a written plan alone would not?',
          after: 'Every tabletop ends with a list of fixes and owners. That list is the real product.',
        },
      },
      {
        say: 'Here is what to do after any drill. It is short on purpose, so people really do it.',
        board: {
          title: 'After a drill',
          lines: [
            'Write down every gap, however small',
            'Give each gap one owner and one date',
            'Fix it, then drill again',
            'Keep the notes: they show you practiced',
          ],
        },
      },
      {
        check: {
          ask: 'A tabletop shows the backup lights have never been tested. What is the best next step?',
          replies: ['Blame whoever bought them', 'Skip it; the main lights usually work', 'Give a named person a date to test them, then drill again', 'Cross it off the plan'],
          right: 2,
          why: 'The drill’s job is to find gaps, not people. A gap with an owner and a date gets fixed, and a second drill proves it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a place you use. Write one trigger and one action it needs, and put a number in the trigger.',
          example: 'Trigger: more than 50 people waiting at the gym door at opening. Action: open the second door.',
        },
      },
      { say: 'Notice nobody got blamed. The point of a drill is to find a gap in the plan, not a person to fault.' },
      { say: 'Unit two is done. In unit three you leave practice behind and work real cases, the way people paid to do this do them.' },
    ],
    recap: [
      'A trigger card has a measurable trigger, an action, a named owner and a reset rule. Vague triggers are never acted on.',
      'Clear time = time to decide and announce + crowd ÷ the exits’ combined rate. A blocked exit raises it, so test it.',
      'A tabletop drill finds the gaps with nobody at risk. Give each gap an owner and a date, fix it, and drill again.',
    ],
    words: [
      { term: 'tabletop drill', means: 'a talk-through of an emergency around a table, with nobody at risk' },
      { term: 'clear time', means: 'how long it takes to empty a venue, including time to decide' },
      { term: 'debrief', means: 'the talk after a drill or event about what worked and what did not' },
      { term: 'stand down', means: 'to end an emergency action when the trigger no longer holds' },
    ],
    homework: {
      deed: 'Run a 15-minute tabletop drill with a friend and list the gaps',
      how: '1. Pick a place you both know, such as a gym or a campus hall. 2. Write a one-line scenario, such as a power cut during a busy evening. 3. Ask your friend what they would do first, who they would tell and how they would reach everyone. 4. Write down every gap you notice, with an owner and a date for each. Keep the page. About 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sm301-9',
    title: 'On the job: the site visit and the facility report',
    minutes: 14,
    goals: [
      'Walk a venue with a checklist and notice what will go wrong',
      'Count parking and access needs from a crowd size',
      'Write a site-visit email that leads with the answer',
    ],
    steps: [
      {
        say: 'Welcome to unit three. From here on, each lesson is one real case, worked the way people paid to do this work do it.',
        board: {
          title: 'SM 301 · Lesson 9: The Site Visit',
          lines: [
            'A request from a client',
            'The walk-through checklist',
            'Reporting what you found',
          ],
        },
      },
      { say: 'Here is your case. A running club wants a 5K for about 800 people in a park called Riverside, which is made up. They ask: does it work?' },
      { say: 'A site visit is the first real task in event work. You are not judging the park. You are finding what will go wrong while it is still cheap to fix.' },
      {
        say: 'Pack light, and pack on purpose. People who skip this list end up walking the park twice.',
        board: {
          title: 'What to bring',
          lines: [
            'A map: printed, or a map app on your phone',
            'A checklist and a pen',
            'A phone for photos and a tape or measuring wheel',
            'Go at the same hour as the event, if you can',
            'The name of someone who can answer questions',
          ],
        },
      },
      { say: 'The hour matters. A quiet park at Tuesday noon tells you little about a crowded Saturday at 7 AM, when the lot and the toilets are all anyone sees.' },
      {
        say: 'Here is the walk-through checklist. Real planners keep one in a notes app and reuse it at every site.',
        board: {
          title: 'The walk-through checklist',
          lines: [
            'Getting in: parking, transit, drop-off, truck access',
            'Space: start, finish, queue room, the route itself',
            'Services: toilets, water, power, trash',
            'Access: step-free routes and accessible parking',
            'Safety: hazards, exits, where an ambulance can reach',
          ],
        },
      },
      { say: 'The ADA, the Americans with Disabilities Act, expects events to be open to people with disabilities. Ask what the venue has, and note what to add.' },
      { say: 'Check the ambulance route with your own eyes. Can a large vehicle reach the finish? Is the gate wide enough, and will it be unlocked on race day?' },
      {
        check: {
          ask: 'On your visit, the only gate wide enough for an ambulance is padlocked. What goes in your report?',
          replies: ['Nothing; the park will surely unlock it', 'The problem and a fix: ask the park office for a key and a named contact on race day', 'That the race should move to another town', 'Only a photo, with no comment'],
          right: 1,
          why: 'A good report names the problem and a fix with an owner. “Surely” is not a plan, and moving the race is an overreaction to a problem a phone call solves.',
        },
      },
      { say: 'Take a photo of everything you note, with a short caption. A photo makes a report easy to believe and easy to act on.' },
      { say: 'Count parking by cars, not people, because people share rides. Ask the venue for its real number of spaces. Do not guess it from the lot’s size.' },
      {
        solve: {
          title: 'Overflow parking',
          prompt: 'About 800 people, runners and volunteers together, will come. On average two people share a car (made-up average). The lot has 300 spaces. How many cars need parking somewhere else?',
          answer: 100,
          unit: 'cars',
          accept: ['100 cars'],
          hints: ['First turn people into cars: 800 ÷ 2.', '400 cars come, and the lot holds 300. Find the gap.'],
          solution: '800 people ÷ 2 per car = 400 cars. The lot holds 300. 400 − 300 = 100 cars need overflow parking.',
          after: 'A hundred cars is a field, a shuttle or a neighbor’s lot. Now it is a problem you can solve.',
        },
      },
      {
        check: {
          ask: 'Which finding is most useful in a site report?',
          replies: ['The toilets could be a problem.', 'The park has toilets.', 'Two toilet blocks sit by the playground, far from the start. Rent more near it.', 'The toilets look old.'],
          right: 2,
          why: 'A useful finding says what, where and what to do. The others report a feeling or a fact and leave the reader to work out why it matters.',
        },
      },
      { say: 'Your report is a short email. Lead with the answer, give three or four findings, and end with what you recommend and what you need.' },
      {
        say: 'Managers read the top of an email and decide. Put the answer there.',
        board: {
          title: 'Shape of a site-visit email',
          lines: [
            'A subject line that says what it is',
            'First line: does the site work? Yes, with fixes',
            'Findings: one fact each, with a number if you have one',
            'Recommend: what to do about each',
            'Ask: who to contact and by what date',
          ],
        },
      },
      {
        code: {
          title: 'The site-visit email',
          kind: 'write',
          prompt: 'Write the email to the running club: the verdict first, then three findings (parking, toilets, the ambulance route) and what you recommend. Five to eight sentences.',
          starter: 'Hi, the park is fine. Let me know if you need anything!',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Mentions parking or cars', uses: 'parking|cars', flags: 'i' },
            { name: 'Mentions the toilets', uses: 'toilet|restroom', flags: 'i' },
            { name: 'Mentions the ambulance or emergency route', uses: 'ambulance|emergency', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest', flags: 'i' },
            { name: 'No “fine” and no shouting', lacks: '\\bfine\\b|!', flags: 'i' },
          ],
          hints: [
            'Open with your verdict: “The park can host the 5K with a few fixes.”',
            'Give one finding for parking, one for toilets and one for the ambulance route, each with a number or a fact.',
            'Finish with what you recommend for each and the date you need a reply by.',
          ],
          solution: 'Hello Dana, I visited Riverside Park on Saturday at 7 AM, the hour of your race. The park can host the 5K with a few fixes. First, parking: the lot holds 300 cars, but about 400 will come, so we need overflow parking nearby. Second, the nearest toilets are two small blocks by the playground, and I recommend renting more toilets at the start line. Third, the gate on Mill Road is the only way an ambulance can reach the finish, and it was padlocked, so please ask the park office for a key and a named contact on race day. I attached photos of each point. Could you reply by Friday so I can start the permit forms?',
          review: 'Look for the verdict in the first two sentences, three concrete findings with numbers or facts, a recommendation for each, a plain tone and a date for a reply.',
          after: 'That email could go straight to a client. Verdict, facts, fixes, a date.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why does a site report list a recommended fix with each problem, instead of just the problems?',
          look: ['fix', 'decide', 'owner', 'problem'],
          model: 'A problem alone leaves the client to work out what to do. A fix with an owner and a date lets them decide quickly, so the problem is solved while it is still cheap.',
        },
      },
      { say: 'Next case: a food truck owner writes, and the paperwork begins.' },
    ],
    recap: [
      'Walk the site at the event’s hour with a checklist: access, space, services, accessibility and safety, and photograph what you note.',
      'Count parking in cars, not people, and take the real space count from the venue. Check the ambulance route yourself.',
      'A site email leads with the verdict, gives findings with numbers, recommends a fix for each, and asks for a reply by a date.',
    ],
    words: [
      { term: 'site visit', means: 'a walk through a venue before an event to find what will go wrong' },
      { term: 'ADA', means: 'the Americans with Disabilities Act, which expects events to be accessible' },
      { term: 'overflow parking', means: 'extra space for cars when the main lot is full' },
      { term: 'walk-through', means: 'a planned tour of a site with a checklist' },
      { term: 'finding', means: 'one fact from a visit, written so someone can act on it' },
    ],
    homework: {
      deed: 'Do a real site walk-through with a checklist, then write the email',
      how: '1. Pick a public place you could hold a small event: a park, a court or a plaza. 2. Visit at the hour you would hold it, with the checklist from this lesson, and take photos. Do not enter private areas. 3. Write down at least five findings, each with a fix. 4. Write a 5-sentence email to a friend, verdict first. Keep the photos and the email. About 40 minutes.',
      link: 'https://www.ada.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sm301-10',
    title: 'On the job: permits, insurance and vendor contracts',
    minutes: 14,
    goals: [
      'Tell a permit, an insurance certificate and a contract apart',
      'Name the clauses a vendor contract should hold',
      'Write a clear email that asks a vendor for what you need',
    ],
    steps: [
      {
        say: 'Your case starts with an email from a food truck owner: “I’d love to sell at your 5K. What do I need to do?” That is a routine day in event work.',
        board: {
          title: 'SM 301 · Lesson 10: Paper and Promises',
          lines: [
            'Permits, insurance and contracts',
            'What a vendor contract names',
            'Answering the vendor in writing',
          ],
        },
      },
      { say: 'Three kinds of paper matter here. Each protects someone different, and a missing one tends to show up at the worst moment.' },
      {
        say: 'Keep the three apart in your head. Mixing them up is the classic beginner’s mistake.',
        board: {
          title: 'Three kinds of paper',
          lines: [
            'Permits: the city says the event may happen here',
            'Health permit: the food may be sold (the county or city)',
            'Insurance: proof the vendor can pay if something goes wrong',
            'Contract: who does what, when, and for how much',
          ],
        },
      },
      { say: 'Rules differ by city and state. Ask the permit office what a food seller needs for your event. Never rely on a friend’s memory of another town.' },
      { say: 'Insurance arrives as a certificate of insurance, a COI: one page of proof from the vendor’s insurer, listing the policy, its limits and its dates.' },
      { say: 'Events usually ask to be named an additional insured. That gives the event cover under the vendor’s policy for claims from the vendor’s work.' },
      {
        check: {
          ask: 'A food vendor says they will send proof of insurance after the event. What do you do?',
          replies: ['Hold their spot until the certificate arrives, before load-in', 'Let them in; paperwork can wait', 'Charge them double the fee', 'Trust them; most vendors are honest'],
          right: 0,
          why: 'Insurance matters before something goes wrong, not after. Make the certificate a condition of the spot, due before load-in.',
        },
      },
      {
        say: 'Now the contract. A short one-page agreement is fine for a small vendor, as long as these things are in it.',
        board: {
          title: 'What a vendor contract names',
          lines: [
            'Who: the legal names of both sides',
            'What: the space, the hours, load-in and load-out times',
            'Money: a flat fee or a share of sales, and when it is due',
            'Rain or cancellation: who pays what',
            'Insurance and permits: due by a date, before load-in',
          ],
        },
      },
      { say: 'The weather clause matters most when things go wrong. If a storm cancels the race, does the vendor get the fee back? The contract should say.' },
      { say: 'I am not a lawyer, and you are not one yet. Have a lawyer or your organization’s legal contact read any contract before it is signed.' },
      { say: 'On money, vendors pay either a flat fee or a share of their sales. Which is better for you depends on how many fans come, so run both.' },
      {
        solve: {
          title: 'Flat fee or a share',
          prompt: 'A food truck offers either a flat $400 fee or 12% of its sales. Its sales turn out to be $3,800. How many more dollars does the event earn under the 12% share than the flat fee?',
          answer: 56,
          unit: 'dollars',
          accept: ['$56'],
          hints: ['Work out 12% of $3,800 first.', '0.12 × 3,800 = $456. Subtract the flat $400.'],
          solution: '12% of 3,800 = 0.12 × 3,800 = $456. The flat fee is $400. 456 − 400 = $56 more under the share.',
          after: 'Fifty-six dollars more, on a good day. Now see what a bad day does.',
        },
      },
      {
        check: {
          ask: 'The same truck offers $400 flat or 12% of sales. Rain holds its sales to $2,000. Which pays the event more?',
          replies: ['12% of sales, because it is a percentage', 'They pay exactly the same', 'The flat fee, $400 against $240', 'Neither pays anything'],
          right: 2,
          why: '12% of $2,000 is $240, less than the $400 flat fee. A share pays more on a good day and less on a bad one. A flat fee is steadier.',
        },
      },
      { say: 'Dates matter as much as money. Ask for the certificate at least a week early, so a missing one is a problem on paper, not at the gate.' },
      { say: 'Your answer to the food truck is a short email. Polite, specific, and with every date it needs.' },
      {
        say: 'Here is the shape of it. A vendor should finish reading and know exactly what to do next.',
        board: {
          title: 'A vendor email',
          lines: [
            'Thank them, and say yes to the idea',
            'List what you need: certificate, permit, signed contract',
            'Give dates and times: deadline, load-in, the spot',
            'Name the fee and when it is due',
            'Say who they can call with questions',
          ],
        },
      },
      {
        code: {
          title: 'The vendor email',
          kind: 'write',
          prompt: 'Write the reply to the food truck owner: thank them, ask for the insurance certificate and food permit by a date, give a load-in time, name the fee and say who to contact. Five to eight sentences.',
          starter: 'Sure, come on by. Bring your stuff.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Asks for insurance or a certificate', uses: 'insurance|certificate', flags: 'i' },
            { name: 'Asks for a permit', uses: 'permit', flags: 'i' },
            { name: 'Names a fee', uses: 'fee|\\$|percent|%', flags: 'i' },
            { name: 'Gives a time or a load-in', uses: 'load-in|arrive|\\d{1,2}(:\\d{2})? ?(AM|PM)', flags: 'i' },
            { name: 'No “stuff”', lacks: 'stuff|whatever', flags: 'i' },
          ],
          hints: [
            'Start by thanking them and saying you would be glad to have the truck.',
            'List what you need and a deadline: the certificate of insurance and the food permit, by a date.',
            'Give the space, the load-in time, the fee and when it is due, and who to call.',
          ],
          solution: 'Hello Marco, thank you for asking about our 5K on April 12. We would be glad to have your truck. To confirm your spot, please send a certificate of insurance that names the club as an additional insured, and a copy of your food permit for our county, by March 29. Your space is beside the finish line, and you may arrive for load-in at 6:00 AM. The fee is a flat $400, due when you sign the contract, which I will send this week. If a storm cancels the race, the contract explains what happens to your fee. Please call me at the club office with any questions.',
          review: 'Look for a polite opening, the documents asked for with a deadline, a load-in time, a named fee and its due date, and a way to reach you.',
          after: 'A vendor can act on that email without writing back. That is the goal.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three questions you would ask before signing any vendor contract.',
          example: 'What happens to my fee if the event is cancelled? When is the certificate due? Who do I call on the day?',
        },
      },
      { say: 'Next case: game day itself, and the staff who make it run.' },
    ],
    recap: [
      'A permit says the event may happen, insurance proves a vendor can pay if something goes wrong, and a contract says who does what for how much.',
      'A vendor contract names who, what, the money, the weather or cancellation rule, and the due dates for insurance and permits. Ask a lawyer to read it.',
      'A vendor email thanks, lists what is needed with dates, names the fee and says who to call, so the vendor can act at once.',
    ],
    words: [
      { term: 'permit', means: 'official permission to hold an event or sell something' },
      { term: 'certificate of insurance', means: 'a one-page proof from an insurer that a policy exists (a COI)' },
      { term: 'additional insured', means: 'a party covered under another’s policy for claims from that party’s work' },
      { term: 'load-in', means: 'the time a vendor arrives to set up' },
      { term: 'commission', means: 'a share of a vendor’s sales paid to the event' },
      { term: 'weather clause', means: 'the part of a contract saying who pays if weather cancels the event' },
    ],
    homework: {
      deed: 'Find your city’s event permit rules and write a vendor checklist',
      how: '1. Search for your city or county’s “special event permit” page and your county health office’s page for temporary food sellers. 2. Write down what each asks for, how long it takes and what it costs. 3. Turn that into a one-page vendor checklist with a due date for each item. Keep the page and the links. Do not contact anyone yet. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sm301-11',
    title: 'On the job: game-day staffing and the incident log',
    minutes: 14,
    goals: [
      'Build a staffing count from ratios, then adjust it for risk',
      'Say what is on a shift briefing and how to speak on a radio',
      'Write an incident entry in facts, with times and actions',
    ],
    steps: [
      {
        say: 'You are assistant event manager for a two-day volleyball tournament in a campus gym for 2,400. Your boss says: “Send me the staffing plan tonight.”',
        board: {
          title: 'SM 301 · Lesson 11: Game Day',
          lines: [
            'The staffing grid',
            'Briefing and radio',
            'The incident log',
          ],
        },
      },
      {
        say: 'A staffing plan is a grid in a spreadsheet, Excel or Google Sheets. Roles run down the side, shifts across the top, and every cell has a name.',
        board: {
          title: 'A staffing grid',
          lines: [
            'Roles: gate, security, ushers, first aid, cleanup',
            'Shifts: setup, doors open, play, teardown',
            'A count for each role and shift, then a name',
            'A supervisor named for each area',
            'A phone number or radio channel for each',
          ],
        },
      },
      { say: 'Start from ratios, but treat them as a first guess. Your venue, insurer or league may set minimums, so ask. Every ratio here is made up.' },
      {
        solve: {
          title: 'How many staff?',
          prompt: 'The gym holds 2,400 fans. Your plan is 1 security guard for every 120 fans and 1 usher for every 200 fans (made-up ratios). How many guards and ushers in total?',
          answer: 32,
          unit: 'staff',
          accept: ['32 staff'],
          hints: ['Work out the guards and the ushers separately.', '2,400 ÷ 120 = 20 guards. 2,400 ÷ 200 = 12 ushers.'],
          solution: 'Guards: 2,400 ÷ 120 = 20. Ushers: 2,400 ÷ 200 = 12. Total: 20 + 12 = 32 staff.',
          after: 'Thirty-two as a starting number. Now ask what changes it.',
        },
      },
      { say: 'Then adjust for risk. A rivalry match, a sold-out final or a late start adds staff. A quiet practice day needs fewer. Write down why you changed it.' },
      {
        check: {
          ask: 'Which situation most clearly calls for adding security staff?',
          replies: ['A cooler evening', 'A larger scoreboard', 'A free practice session', 'A sold-out final with a rival crowd and a late start'],
          right: 3,
          why: 'Risk rises with crowd size, rivalry and late hours. Staffing follows risk, so the sold-out rivalry final needs the most guards.',
        },
      },
      { say: 'A grid also shows gaps. If three cells read “TBD” the night before, you have a problem to fix now, not at the door.' },
      { say: 'Staff cost money, and it is often the biggest line after the venue. This is where the plan meets the budget you built in lesson seven.' },
      {
        solve: {
          title: 'The cost of a shift',
          prompt: 'The 32 staff each work a 5-hour shift and are paid $16 an hour (made-up wage). What does that shift cost in wages?',
          answer: 2560,
          unit: 'dollars',
          accept: ['$2,560'],
          hints: ['Total hours first: 32 staff × 5 hours.', '160 hours at $16 an hour.'],
          solution: '32 staff × 5 hours = 160 hours. 160 hours × $16 = $2,560 in wages for one shift.',
          after: 'And that is one shift, before payroll costs. Always check what your organization adds.',
        },
      },
      {
        say: 'Before doors open, hold a short briefing. Ten minutes, standing up, the same time every day. People forget a long speech and remember a short one.',
        board: {
          title: 'A 10-minute shift briefing',
          lines: [
            'Who is in charge, and the radio channel',
            'Today’s schedule and the time doors open',
            'What is different today: a VIP, a closed exit, weather',
            'Three rules: exits clear, help first, report everything',
            'Questions, then everyone to their post',
          ],
        },
      },
      { say: 'On the radio, keep it short. Say who you call, who you are, where you are, then the problem. Everyone hears every call, so no stories.' },
      {
        check: {
          ask: 'Which is the best radio call for a fan who has fallen by the stairs at Gate B?',
          replies: ['Hello? Somebody? There is a problem!', 'Command, Gate B. Fan down by the stairs, need first aid.', 'It is bad over here, come fast', 'Gate B to everyone, big emergency, can anyone hear me?'],
          right: 1,
          why: 'It names who you call, where you are, what happened and what you need, in one breath. The others leave the listener guessing.',
        },
      },
      { say: 'Now the incident. At 7:42 PM, a fan shouts at a ticket taker at Gate B and refuses to show his ticket. Staff calm it down. Afterward, you write it up.' },
      { say: 'An incident log is a record anyone could read months later, such as an insurer or a court. It says who, what, when and where, and what was done.' },
      {
        say: 'The test of a good entry: could a stranger read it and know exactly what happened? Leave out guesses and insults.',
        board: {
          title: 'A good incident entry',
          lines: [
            'The time and place, exactly',
            'What happened, in plain facts',
            'What each person did, and when',
            'Who was told, and when',
            'Facts only: no guesses, name-calling or opinions',
          ],
        },
      },
      {
        code: {
          title: 'The incident entry',
          kind: 'write',
          prompt: 'Write the log entry for the Gate B incident: the time and place, what happened, what you did and who you told. Facts only. Three to six sentences.',
          starter: 'A guy was being a jerk at the gate and we dealt with him.',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Gives a time, like 7:42', uses: '\\d{1,2}:\\d{2}' },
            { name: 'Names the place (gate, entrance, concourse…)', uses: 'gate|entrance|concourse|section|door', flags: 'i' },
            { name: 'Says who was told or what was done', uses: 'report|told|radio|notified|asked', flags: 'i' },
            { name: 'No name-calling or guessing', lacks: 'jerk|drunk|idiot|crazy|rude|obviously|probably', flags: 'i' },
          ],
          hints: [
            'Begin with the time and place: “At 7:42 PM at the Gate B entrance…”',
            'Say what the fan did and what you did, in plain facts and without opinions.',
            'End with who you told, by what means, and when.',
          ],
          solution: 'At 7:42 PM at the Gate B entrance, a fan in a blue jacket shouted at a ticket taker and refused to show his ticket. I asked him calmly to step aside, and he left through the gate at 7:50 PM. Nobody was hurt and nothing was damaged. I reported it by radio to the shift supervisor at 7:52 PM and wrote this entry at 8:10 PM.',
          review: 'Look for exact times and place, plain facts without opinion words, what the writer did, and who was told and when.',
          after: 'That entry would stand up months later. It says what happened and nothing else.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three rules you would put on a briefing card for staff at an event you know.',
          example: 'Keep exits clear. Help first, paperwork second. Radio every incident.',
        },
      },
      { say: 'Last case next: the event is over, and your boss asks how you did.' },
    ],
    recap: [
      'A staffing grid has roles, shifts, a count and a name in every cell. Start from ratios, then adjust for risk and cost.',
      'A shift briefing is ten minutes: who is in charge, the schedule, what is different, the rules. On the radio say who, where and what, briefly.',
      'An incident entry gives exact time and place, plain facts, what was done and who was told. No guesses or opinions.',
    ],
    words: [
      { term: 'staffing grid', means: 'a spreadsheet of roles and shifts with a name in every cell' },
      { term: 'ratio', means: 'a starting number of staff for each number of fans' },
      { term: 'briefing', means: 'a short talk before a shift telling staff what to do today' },
      { term: 'incident log', means: 'a written record of what happened, when and what was done' },
      { term: 'supervisor', means: 'the person in charge of one area or shift' },
    ],
    homework: {
      deed: 'Build a staffing grid and write one practice incident entry',
      how: '1. In a spreadsheet, make a grid for an event you could run: roles down the side, shifts across the top. Fill the counts from made-up ratios, and write a name or “TBD” in each cell. 2. Name a supervisor and a radio channel for each area. 3. Write one 4-sentence incident entry for a small event you saw or imagined, with times, facts only. Save both. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sm301-12',
    title: 'On the job: settlement and the post-event report',
    minutes: 14,
    goals: [
      'Build a settlement with budget, actual and variance columns',
      'Count net ticket revenue after comps and fees',
      'Write a one-paragraph report that leads with the result',
    ],
    steps: [
      {
        say: 'The tournament ended at 6 PM on Sunday. On Monday your boss asks one question: how did we do? You answer with a settlement and a short report.',
        board: {
          title: 'SM 301 · Lesson 12: After the Event',
          lines: [
            'The settlement sheet',
            'Net revenue and variance',
            'The one-page report',
          ],
        },
      },
      { say: 'Settlement is the final accounting after an event: what came in, what went out, who still owes you and who you still owe.' },
      { say: 'Do it within days, while the receipts are fresh. Sponsors, your board and the next venue will all ask what the last event really made or cost.' },
      {
        say: 'You build it in a spreadsheet. Each line of the budget gets a row, and the sheet does the subtraction for you.',
        board: {
          title: 'The settlement sheet',
          lines: [
            'Revenue: tickets less comps, minus fees and refunds',
            'Sponsors and vendors: what they owe, what is paid',
            'Expenses: the bills, as invoiced',
            'A budget column and an actual column, side by side',
            'Variance: actual minus budget, in dollars and percent',
          ],
        },
      },
      { say: 'Variance is the gap between plan and what happened. On a cost, over budget is bad. On revenue, over budget is good. Say which way you mean.' },
      {
        solve: {
          title: 'Variance on a cost line',
          prompt: 'Security was budgeted at $14,000 and the final bill was $15,750 (made-up numbers). By what percent was the line over budget?',
          answer: 12.5,
          unit: 'percent',
          accept: ['12.5%'],
          hints: ['First find the dollar gap: actual minus budget.', 'The gap is $1,750. Divide it by the budget, $14,000.'],
          solution: 'Gap = 15,750 − 14,000 = $1,750. Percent = 1,750 ÷ 14,000 = 0.125, so the line was 12.5% over budget.',
          after: 'Twelve and a half percent over. Your report will say why.',
        },
      },
      {
        check: {
          ask: 'A revenue line was budgeted at $56,000, and the actual was $52,000. What is the variance?',
          replies: ['+$4,000, which is good news', '−$4,000, about 7% below budget', '−$4,000, about 4% below budget', '$0; the budget is the budget'],
          right: 1,
          why: 'Actual minus budget is −$4,000. 4,000 ÷ 56,000 is about 7.1%, taken against the budget. Below budget on revenue is bad.',
        },
      },
      {
        say: 'Count revenue the way the bank sees it. Comps bring in nothing, and card fees come out of every paid sale.',
        board: {
          title: 'Net ticket revenue',
          lines: [
            'Paid tickets = people scanned − comps',
            'Sales = paid tickets × the price',
            'Fee = the card fee percent × sales',
            'Net = sales − fee',
          ],
        },
      },
      {
        solve: {
          title: 'Net ticket revenue',
          prompt: '2,300 people were scanned in. 200 of the tickets were comps. The rest were $20 each, and the card fee was 3% of paid sales. What was the net ticket revenue?',
          answer: 40740,
          unit: 'dollars',
          accept: ['$40,740'],
          hints: ['Paid tickets first: 2,300 − 200.', '2,100 × $20 = $42,000. Then take 3% off for the card fee.'],
          solution: 'Paid tickets: 2,300 − 200 = 2,100. Sales: 2,100 × 20 = $42,000. Fee: 3% of 42,000 = $1,260. Net = 42,000 − 1,260 = $40,740.',
          after: 'Forty thousand seven hundred forty. That is the number the bank will show.',
        },
      },
      { say: 'Check your sheet against real documents: the ticketing report, bank deposits and vendor invoices. A number with no document behind it is a guess.' },
      { say: 'Keep a copy of every document in one folder, named by date. A year from now, someone will ask for the proof.' },
      { say: 'If the numbers do not match, find out why before you report. A few dollars is rounding. Hundreds is a missed refund or a lost invoice.' },
      { say: 'Then tell someone who has not seen the sheet. A good report is one page. It leads with the result, then gives two or three numbers and the next step.' },
      {
        say: 'Here is the order. People in a hurry will read only the first line, so make it count.',
        board: {
          title: 'The one-page report',
          lines: [
            'First line: the result, a surplus or loss in dollars',
            'Two or three numbers that explain it',
            'One thing that went well',
            'One thing to fix, with an owner and a date',
            'Next step: what you recommend for next year',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best first line for the report to your boss?',
          replies: ['We had a great crowd this weekend and a lot of fun.', 'Thank you all for your hard work on a long weekend.', 'The tournament ended with a $1,840 surplus, a little under plan.', 'Attached is a spreadsheet with many tabs.'],
          right: 2,
          why: 'The first line should answer the boss’s question: did we make or lose money, and how much? Thanks and feelings can come later.',
        },
      },
      {
        code: {
          title: 'The post-event report',
          kind: 'write',
          prompt: 'Write the one-paragraph report to your boss. Lead with the result in dollars, give two numbers, one thing that went well, one fix and your recommendation. Five to eight sentences.',
          starter: 'It went okay. We had some problems.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Says surplus or loss', uses: 'surplus|loss', flags: 'i' },
            { name: 'Uses dollar amounts', count: '\\$\\d', min: 2 },
            { name: 'Says what went well', uses: 'went well|worked well|strong', flags: 'i' },
            { name: 'Recommends something for next time', uses: 'next year|next time|recommend', flags: 'i' },
            { name: 'No “okay”', lacks: '\\bokay\\b|kinda|stuff', flags: 'i' },
          ],
          hints: [
            'Start with the result: “The tournament finished with a surplus of …”',
            'Add two numbers that explain it, such as net ticket revenue and one cost that ran over.',
            'End with one thing that went well and what you recommend for next time.',
          ],
          solution: 'The tournament finished with a surplus of $1,840, a little under the $2,000 we planned. Net ticket revenue was $40,740, because 200 of the 2,300 tickets scanned were comps. Security cost $15,750, which is 12.5% over budget after we added a shift for the final. The check-in system worked well, and the lines at the doors never passed ten minutes. Next time, I recommend capping comps at 100 and putting the extra security shift in the original budget. I will update the sheet and send the final invoices by Friday.',
          review: 'Look for the result in dollars in the first sentence, two supporting numbers, one clear positive, one fix with a recommendation, and a plain professional tone.',
          after: 'A boss could forward that. The result, the reasons and the fix, in a paragraph.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of an event you went to. What is the one fix you would make first, and why?',
          example: 'The food line was an hour long. I would add two stands at the busiest hour.',
        },
      },
      { say: 'That is unit three. In unit four the work is yours: one real project, from plan to portfolio.' },
    ],
    recap: [
      'A settlement sheet has a budget column, an actual column and a variance column, checked against the bank, ticketing and invoices.',
      'Net ticket revenue is paid tickets times price, less card fees. Comps bring in nothing. Variance percent is the gap divided by the budget.',
      'A report leads with the result in dollars, adds two or three numbers, one good thing, one fix with an owner and a recommendation.',
    ],
    words: [
      { term: 'settlement', means: 'the final accounting of what came in and went out after an event' },
      { term: 'variance', means: 'actual minus budget, for any line of a budget' },
      { term: 'net revenue', means: 'revenue left after comps, fees and refunds' },
      { term: 'invoice', means: 'a bill from a vendor for work done' },
      { term: 'post-event report', means: 'a short report after an event on the result and what to change' },
    ],
    homework: {
      deed: 'Make a settlement sheet for a made-up event and write the report',
      how: '1. In a spreadsheet, list at least five budget lines with a budget, an actual and a variance column (dollars and percent). 2. Make up realistic actuals, with one line over budget. 3. Add net ticket revenue after comps and a 3% card fee. 4. Write a 5-sentence report that leads with the result. Save both. About 40 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sm301-13',
    title: 'Your project: choose the event and write the brief',
    minutes: 13,
    goals: [
      'Choose an event small enough to plan well',
      'Scope it with six questions, including who must say yes',
      'Write a one-paragraph brief a stranger could picture',
    ],
    steps: [
      {
        say: 'For the last four lessons the work is yours. You will plan one real event from start to finish, and you will keep it.',
        board: {
          title: 'SM 301 · Lesson 13: Your Project, Plan It',
          lines: [
            'One real event plan, in four steps',
            'Choose it and scope it',
            'The one-page brief',
          ],
        },
      },
      {
        say: 'The project is an event plan packet. Each lesson makes one part of it, and each part uses what you learned in units one to three.',
        board: {
          title: 'Your project: the event plan packet',
          lines: [
            '1. A one-page brief (today)',
            '2. A site sheet from a real visit',
            '3. A budget with three scenarios',
            '4. A backward timeline and a run of show',
            '5. An emergency card, tested in a tabletop',
          ],
        },
      },
      { say: 'Pick an event you could really run: a 3-on-3 tournament, a fun run, a field day, a watch party. Small beats grand: a small plan done well wins.' },
      { say: 'You may run it for real, but you do not have to. The packet is the project. Never spend money you cannot lose, or promise what you have not checked.' },
      {
        say: 'Choose a headcount first. Thirty to sixty people is a good size. That one number drives almost everything else in the plan.',
        board: {
          title: 'One number drives the plan',
          lines: [
            'Toilets, parking and staff all scale with it',
            'Budget: the entry fee times the players',
            'Court time: games × minutes each',
            'Pick between 30 and 60 for a first project',
          ],
        },
      },
      {
        say: 'Then scope it with six questions. If you cannot answer one, that is your first task.',
        board: {
          title: 'Scope it with six questions',
          lines: [
            'What is it, in about six words?',
            'Who comes, and how many?',
            'Where: a real place you can visit? When: what date?',
            'Why: what would make it a success?',
            'Who must say yes?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best measure of success for a 40-person tournament?',
          replies: ['Everyone has fun', 'It goes well', 'Every team plays four games, no injury beyond first aid, costs within $50', 'Lots of people like it online'],
          right: 2,
          why: 'A good measure can be counted afterward. “Fun” and “goes well” cannot be checked, so they cannot tell you whether you succeeded.',
        },
      },
      { say: 'Who must say yes? The park office, a school, a league. Write them down now. A late yes is the most common way a good plan dies.' },
      { say: 'Ask early, and write down who said yes and when. A yes in an email is worth more than a yes you remember from a hallway.' },
      {
        check: {
          ask: 'Which makes the best first project?',
          replies: ['A 3,000-person music festival', 'A 3-on-3 tournament for 40 at a park court you can visit', 'A concert with famous bands', 'An event that needs a bank loan'],
          right: 1,
          why: 'A small event at a real place you can visit lets you finish every part of the plan. Large or loan-funded events hide problems you cannot test yet.',
        },
      },
      { say: 'The place must be real because a plan for an imaginary park hides every problem a visit would show. Pick a place you can walk to.' },
      { say: 'Tournaments have a hidden number: how long they run. Work it out before you write the brief, because it sets your booking and your rain plan.' },
      {
        solve: {
          title: 'How long does the tournament run?',
          prompt: '12 teams each play 4 games, and every game has two teams. Games last 15 minutes, back to back, on 2 courts at the same time. How many minutes do all the games take?',
          answer: 180,
          unit: 'minutes',
          accept: ['180 minutes', '3 hours'],
          hints: ['First count the games: 12 teams × 4 games, shared two to a game.', '24 games on 2 courts is 12 rounds. 12 rounds × 15 minutes.'],
          solution: 'Games: 12 × 4 ÷ 2 = 24. With 2 courts, 24 ÷ 2 = 12 rounds. 12 × 15 = 180 minutes, or 3 hours.',
          after: 'Three hours of play, and your booking needs setup and awards on top.',
        },
      },
      { say: 'Now the brief. It is one paragraph that a stranger could read and picture your event: what, who, when, where, how and why.' },
      {
        code: {
          title: 'The event brief',
          kind: 'write',
          prompt: 'Write the brief for your project event: what it is, how many people, the date and place, how it runs, your measure of success and who must say yes. Four to eight sentences.',
          starter: 'A fun event for friends. Maybe sometime soon.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Gives numbers (people, teams, minutes)', count: '\\d', min: 3 },
            { name: 'Gives a day or a month', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December' },
            { name: 'Names a place', uses: 'park|court|field|gym|hall|school|center|track|plaza', flags: 'i' },
            { name: 'Says what success is', uses: 'goal|success|aim', flags: 'i' },
            { name: 'No “maybe”', lacks: 'maybe|stuff|whatever', flags: 'i' },
          ],
          hints: [
            'Say what the event is and how many people in your first sentence.',
            'Give a date, a start and end time and the real place.',
            'End with how you will know it worked, and who must say yes.',
          ],
          solution: 'I will plan a 3-on-3 basketball tournament for 36 players on 12 teams. It will take place on Saturday, May 8, from 9 AM to 1 PM at the public courts at Maple Park. Two courts will run at once, and each team will play four games of 15 minutes. The goal is that every team plays all four games, nobody needs more than first aid, and we finish within $50 of the budget. I need a yes from the parks office for the courts, and I will ask my coach to be my adviser.',
          review: 'Look for what, how many, when, where and how it runs in the first sentences, a success measure that can be counted, and the person whose yes is needed.',
          after: 'Anyone could read that and see the day. Keep it on page one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your event in one line, with the headcount, the place you will visit and who must say yes.',
          example: 'A 40-person 3-on-3 tournament at the Maple Park courts. The parks office must say yes.',
        },
      },
      { say: 'Next lesson you build the working pieces: the budget, the timeline and the run of show.' },
    ],
    recap: [
      'Choose a small event at a real place you can visit, with 30 to 60 people. Small and finished beats big and half done.',
      'Scope it with six questions: what, who, where, when, why and who must say yes. A success measure must be countable.',
      'A brief is one paragraph with what, how many, when, where, how it runs, how you will know it worked and who must approve it.',
    ],
    words: [
      { term: 'brief', means: 'a one-paragraph description of an event that a stranger could picture' },
      { term: 'scope', means: 'what an event or project includes, and what it does not' },
      { term: 'headcount', means: 'the number of people expected' },
      { term: 'stakeholder', means: 'a person or office whose approval or help the event needs' },
    ],
    homework: {
      deed: 'Choose your project event, visit the site, write the brief',
      how: '1. Pick your event (a 3-on-3, a fun run, a field day or a watch party for 30–60 people) and a real public place for it. 2. Visit the place at the hour you would hold it, with the lesson 9 checklist, and take photos. Do not enter private areas. 3. Answer the six scoping questions. 4. Write your 4–8 sentence brief, with a countable success measure. Save it as page one of your packet. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sm301-14',
    title: 'Your project: build the budget, timeline and run of show',
    minutes: 14,
    goals: [
      'Work an entry fee out from your costs and break-even',
      'Build a backward timeline with an owner for every task',
      'Write a run of show that fits the clock',
    ],
    steps: [
      {
        say: 'Your brief says what and where. Today you build the three working pieces: the budget, the timeline and the run of show. Each feeds the next.',
        board: {
          title: 'SM 301 · Lesson 14: Your Project, Build It',
          lines: [
            'The budget and the entry fee',
            'The timeline, backward',
            'The run of show',
          ],
        },
      },
      { say: 'Ask for the total price with tax and delivery. A price that grows at checkout can break a budget that looked fine.' },
      { say: 'Write down where each number came from: a phone call, a website, a friend’s quote. A number with no source is a guess.' },
      { say: 'Start with costs. Look up real prices: court rental, awards, a first-aid kit, printing. Ask or check a website. A guess is only a place to start.' },
      {
        say: 'Here is the budget in order. You did every step before, in lessons three and seven. Now it is yours.',
        board: {
          title: 'Your budget, step by step',
          lines: [
            'Fixed costs: space, supplies, awards, first-aid kit',
            'Costs per person: shirts, water, snacks, medals',
            'Revenue: entry fees, and a sponsor if you have one',
            'Break-even, rounded up, then a 10% contingency',
          ],
        },
      },
      { say: 'Price follows cost. Choose the number of players you are sure of, then work backward to the fee. Do not start from what sounds nice.' },
      {
        solve: {
          title: 'The entry fee',
          prompt: 'Your fixed costs are $540 and each player costs $3 in variable costs (made-up numbers). You want to break even with 36 players. What entry fee, per player, does that need?',
          answer: 18,
          unit: 'dollars',
          accept: ['$18'],
          hints: ['Fixed costs are shared by 36 players: 540 ÷ 36.', '540 ÷ 36 = $15. Add the $3 each player costs.'],
          solution: 'Each player’s share of the fixed costs: 540 ÷ 36 = $15. Add the $3 variable cost: 15 + 3 = $18 per player.',
          after: 'Eighteen dollars breaks even at 36. Now round with care.',
        },
      },
      {
        check: {
          ask: 'Your break-even fee works out to $17.20. What do you charge?',
          replies: ['$17, since it is close', '$18 or $20: round up so you still break even', '$10, to be popular', '$17.20 exactly'],
          right: 1,
          why: 'Round a fee up, as you round lanes up. At $17 every player leaves you 20 cents short, and the shortfall adds up.',
        },
      },
      { say: 'Here the money lives on paper. If you run it for real, handle others’ money only through your school or club, with an adult’s approval.' },
      {
        say: 'Now the timeline. Day 0 is the event. Make a table of every task, then add up each chain as in lesson six.',
        board: {
          title: 'Your timeline table',
          lines: [
            'Task: what exactly is being done',
            'Days: how long it takes, from a real source',
            'Owner: one named person',
            'After: what must finish first',
            'Chain total in days, with the longest circled',
          ],
        },
      },
      {
        solve: {
          title: 'Your earliest start',
          prompt: 'Booking the courts takes 21 days. Ordering awards takes 10 days after the booking. Team sign-up takes 14 days (it can start now), then team lists take 3 days. Setup needs both. How many days before the event must planning begin?',
          answer: 31,
          unit: 'days',
          accept: ['31 days'],
          hints: ['Two chains: booking then awards, and sign-up then team lists.', '21 + 10 is one chain, 14 + 3 the other. Take the longer.'],
          solution: 'Booking chain: 21 + 10 = 31 days. Sign-up chain: 14 + 3 = 17 days. The longer is 31 days before the event, plus a buffer.',
          after: 'Thirty-one days and a buffer. Your own numbers will differ, but the method is the same.',
        },
      },
      {
        check: {
          ask: 'Your booking chain takes 31 days and your sign-up chain 17. Sign-up slips by 10 days. What happens to the date?',
          replies: ['The event moves 10 days', 'The event moves 6 days', 'The event moves 27 days', 'Nothing moves: 27 days is still under 31'],
          right: 3,
          why: 'Sign-up now takes 17 + 10 = 27 days, still shorter than the 31-day critical path. It only used up slack.',
        },
      },
      { say: 'Every task needs an owner. On a one-person project you own most of them, so name the others: the parks office, a friend with a car, your coach.' },
      { say: 'Last piece: the run of show. The event, minute by minute, with who does each thing. It must fit on one page, so anyone could run the day from it.' },
      {
        say: 'A run of show for a 9 AM tournament, courts booked 8 AM to 1 PM. One line has a mistake. You will find it at the planning board.',
        board: {
          title: 'A run of show (made-up times)',
          lines: [
            '7:30 setup: courts and check-in table. Owner: you',
            '8:15 helpers briefed. First-aid kit checked',
            '8:45 check-in opens. 9:00 round 1 begins',
            '12:00 last round ends. 12:15 awards',
            '12:45 cleanup. 1:00 courts left as found',
          ],
        },
      },
      {
        lab: {
          title: 'Test your run of show on the board',
          at: 1,
          intro: 'Come to the planning board. Priscilla has pinned a run of show up beside a stopwatch. Let’s see whether the day really works.',
          steps: [
            {
              do: 'Read the schedule',
              see: 'Round 1 starts at 9:00. Twelve rounds of 15 minutes run back to back, then awards. The courts are booked from 8 AM to 1 PM.',
            },
            {
              do: 'Check the setup',
              ask: 'Setup is planned for 7:30 AM. What is wrong?',
              replies: ['Nothing; setup can start before the booking', 'The courts are not booked until 8, so setup cannot start at 7:30', 'The games start too early'],
              right: 1,
              why: 'You cannot set up on a court before your booking begins. Either book from 7:30 or start setup at 8, and recheck the rest.',
            },
            {
              do: 'Check the clock',
              ask: 'Twelve rounds of 15 minutes from 9:00 end at what time?',
              replies: ['11:45', '12:00', '12:15'],
              right: 1,
              why: '12 × 15 = 180 minutes, three hours. Nine o’clock plus three hours is noon. Awards at 12:15 leave time to move teams.',
            },
            {
              do: 'Add a plan B',
              see: 'Priscilla adds a line: if it rains by 8:15, the organizer texts every team, and the day moves to the backup Saturday. A plan B written down in advance saves the whole morning.',
            },
          ],
          record: 'In your own words: what did the stopwatch test find that reading the list did not?',
          after: 'Timing a plan aloud finds the gaps a list hides.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your three biggest costs and your three riskiest tasks, with an owner for each task.',
          example: 'Costs: court rental, awards, first-aid kit. Risky: the park permit (parks office), team sign-up (me), awards order (me).',
        },
      },
      { say: 'Next time you try to break all three pieces, on paper, with a friend.' },
    ],
    recap: [
      'Price from cost: fixed costs ÷ the players you are sure of, plus the cost per player, rounded up. Add a 10% contingency.',
      'Build the timeline backward: every task has an owner and a duration, and the longest chain, plus a buffer, sets the start.',
      'A run of show gives each time an owner and fits one page. Check that the times add up, and write a plan B.',
    ],
    words: [
      { term: 'entry fee', means: 'the price each player pays to take part' },
      { term: 'owner', means: 'the one named person responsible for a task' },
      { term: 'plan B', means: 'a written backup plan for when the first plan cannot happen' },
      { term: 'booking', means: 'a reservation of a venue for set days and hours' },
    ],
    homework: {
      deed: 'Build the budget, timeline and run of show for your event',
      how: '1. In a spreadsheet, list your fixed costs and per-player costs using real prices: ask or look up at least three (court, awards, first-aid kit). Do not buy anything. 2. Work out the entry fee for your break-even headcount, rounded up, and a 10% contingency. 3. Write a backward timeline with at least 8 tasks, owners and the longest chain. 4. Write a one-page run of show and check that its times add up. Save all three. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sm301-15',
    title: 'Your project: stress-test and improve it',
    minutes: 14,
    goals: [
      'Test your budget against a worst case and choose a fix',
      'Run a tabletop drill on your plan with a friend',
      'Write an emergency card with a trigger, an action and an owner',
    ],
    steps: [
      {
        say: 'A plan that has never been tested is a draft. Today you try to break yours, on paper and with a friend, while breaking it still costs nothing.',
        board: {
          title: 'SM 301 · Lesson 15: Your Project, Test It',
          lines: [
            'Money: the worst case',
            'Time: owners, dates and slack',
            'Safety: a tabletop and a card',
          ],
        },
      },
      {
        say: 'Three tests, each one you have already done on someone else’s plan. Now you do them on your own.',
        board: {
          title: 'Three tests for your packet',
          lines: [
            'Money: best, expected and worst; find the margin',
            'Time: add up each chain; check slack and the buffer',
            'Safety: a tabletop with a friend and a scenario card',
            'Write every gap, with an owner and a date',
            'Fix it, then test the fix',
          ],
        },
      },
      { say: 'Money first. Take your expected crowd and cut it by a third. Does the event still break even? If not, what do you cut, raise or find?' },
      {
        solve: {
          title: 'The worst case',
          prompt: 'Your tournament has $540 of fixed costs. Each player pays $18 and costs $3, so each adds $15. If a third of the 36 expected players drop out and only 24 play, how many dollars does the event lose?',
          answer: 180,
          unit: 'dollars',
          accept: ['$180', '-180'],
          hints: ['What do 24 players add toward the fixed costs: 24 × $15?', '24 × 15 = $360 comes in toward $540 of costs. Find the gap.'],
          solution: '24 players × $15 = $360. The fixed costs are $540. 540 − 360 = a $180 loss.',
          after: 'A $180 loss on paper. Better to meet it now than at the courts.',
        },
      },
      { say: 'Check the arithmetic as you did in unit two: the unit on every number, then a sanity test. Fewer players should mean less money, never more.' },
      {
        say: 'Fixes should be small and specific, each with a number. Here are three, for a $180 gap. Combine them until the gap is covered.',
        board: {
          title: 'Pick fixes, with numbers',
          lines: [
            'The gap: $180 at 24 players',
            'Raise the fee by $2: 24 × 2 = +$48',
            'Cut the awards: +$60',
            'A small local sponsor: +$150',
            'Fee and sponsor together: +$198, which covers it',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair of fixes covers a $180 gap: fee +$48, cutting awards +$60, a sponsor +$150?',
          replies: ['Fee and awards: $108', 'Fee and sponsor: $198', 'Awards alone: $60', 'Fee alone: $48'],
          right: 1,
          why: '48 + 150 = $198, which is more than $180. The others fall short, so the event would still lose money.',
        },
      },
      {
        check: {
          ask: 'Your worst case shows a $180 loss. What is the right response?',
          replies: ['Ignore it; the weather will be good', 'Pick a fix now: raise the fee, cut a cost or find a small sponsor', 'Cancel the whole idea', 'Hope more friends come'],
          right: 1,
          why: 'A stress test exists to make a decision before the day. Each fix is small and cheap now, and a loss is hard to repair later.',
        },
      },
      { say: 'Then test the fix. Run the worst case again with the new numbers. If it still loses money, fix again.' },
      { say: 'Time next. Put the buffer back in and check each task has an owner and a date. Which slips most easily? Usually one that someone else controls.' },
      { say: 'Now safety. A tabletop needs only a friend and twenty minutes. You read a scenario aloud, they say what they would do, and you write down every gap.' },
      {
        say: 'Here is a scenario card for an outdoor event. Write your own for your own place, with real details.',
        board: {
          title: 'A scenario card',
          lines: [
            'It is 9:40. Thunder is heard from the west',
            'Two games are on and 60 people are at the courts',
            'Where do people go, and who says so?',
            'How do you tell everyone? When does play restart?',
            'Write down every “I don’t know”',
          ],
        },
      },
      {
        lab: {
          title: 'A tabletop on your packet',
          at: 0,
          intro: 'Come to the demonstration table. I will play your friend and read the card. You write down what the answers show.',
          steps: [
            {
              do: 'Read the card aloud',
              see: 'You read the thunder card. Your friend says: “I would wait and see if it gets worse. Maybe someone calls it off.”',
            },
            {
              do: 'Name the gap',
              ask: 'What gap does that answer show?',
              replies: ['No named decision-maker and no trigger', 'The friend does not like sport', 'The courts are too small'],
              right: 0,
              why: '“Maybe someone” means no one is in charge, and “if it gets worse” means no trigger. Both gaps go in the plan with an owner.',
            },
            {
              do: 'Write a usable trigger',
              ask: 'Which trigger could go on your card?',
              replies: ['If it looks stormy, maybe stop', 'Thunder 30 seconds or less after a flash: stop play and go to the lobby', 'Stop whenever people complain'],
              right: 1,
              why: 'A real trigger is a count anyone can make, with an action attached. The others depend on a feeling.',
            },
            {
              do: 'Log the second gap',
              see: 'Your friend asks, “Where is the lobby from here?” You do not know. You add the shelter, its distance and a map to the packet.',
            },
          ],
          record: 'In your own words: what did your friend’s answers show that you could not see yourself?',
          after: 'A plan always looks clear to the person who wrote it. A friend finds what you cannot see.',
        },
      },
      { say: 'Weather is only one card. Make a short set: a medical emergency, a lost child, a fight, a power failure. Each one gets the same four parts.' },
      {
        code: {
          title: 'The weather card',
          kind: 'write',
          prompt: 'Write the weather card for your packet: the trigger with a number, the action, who decides, where people go and when play restarts. Four to eight sentences.',
          starter: 'If it looks stormy, maybe stop and see what happens.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Has the 30-second or 30-minute number', uses: '30' },
            { name: 'Names where people go', uses: 'shelter|inside|lobby|building|hall', flags: 'i' },
            { name: 'Says who decides', uses: 'decide|decision|in charge|authority|organizer', flags: 'i' },
            { name: 'Says when play restarts', uses: 'restart|resume', flags: 'i' },
            { name: 'No vague “maybe” or “if it looks”', lacks: 'maybe|probably|if it looks', flags: 'i' },
          ],
          hints: [
            'Open with the trigger as a count: seconds from flash to thunder.',
            'Say who makes the call, who is the backup, and where people go.',
            'Finish with how you tell everyone and when play can restart.',
          ],
          solution: 'If I hear thunder 30 seconds or less after a flash, I will stop play at once. I, as the organizer, make this decision, and my friend Sam is the backup if I cannot be reached. Players and visitors will walk to the community center lobby, which is enclosed and a short walk from the courts. I will tell everyone with a whistle and a spoken message at each court. We will wait 30 minutes after the last thunder or flash before play restarts, and any new thunder restarts the 30 minutes. If play cannot resume by 11:30, the day is cancelled and I will text every team.',
          review: 'Look for a measurable trigger, a named decision-maker with a backup, a named shelter, a way to tell people and a restart rule.',
          after: 'That card could be handed to a stranger. That is what the packet needs.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why is a twenty-minute tabletop with a friend worth doing before an event?',
          look: ['gap', 'owner', 'cheap', 'plan'],
          model: 'A friend finds gaps you cannot see in your own plan, such as no named decision-maker. Fixing them on paper costs nothing, while finding them on the day can cost safety.',
        },
      },
      { say: 'Keep a change list: what you changed, why, and when. It is the best material you will have for an interview.' },
      { say: 'One lesson left: finish the packet, and show it to the world.' },
    ],
    recap: [
      'Cut your expected crowd by a third and re-run the budget. A loss on paper is a decision: raise the fee, cut a cost or find a sponsor.',
      'Check every task has an owner and a date, and watch the ones someone else controls, since they slip most.',
      'A tabletop with a friend finds gaps you cannot see. Write each emergency card with a trigger, an action, an owner and a restart rule.',
    ],
    words: [
      { term: 'worst case', means: 'the version of an event in which turnout or weather goes badly' },
      { term: 'gap', means: 'something a plan does not yet cover' },
      { term: 'scenario card', means: 'a short written emergency for a tabletop drill' },
      { term: 'backup', means: 'the person who decides when the first person cannot be reached' },
    ],
    homework: {
      deed: 'Stress-test your packet and fix what you find',
      how: '1. Re-run your budget with one third fewer players and write the result and one fix. 2. Write a thunder scenario card for your place, and run a 20-minute tabletop with a friend, writing down every gap. 3. Fix at least three things in your packet. 4. Write your weather card, with a trigger, an owner, a shelter and a restart rule. Save your notes with the packet. About 45 minutes.',
      link: 'https://www.weather.gov/safety/lightning',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sm301-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Assemble the packet into one clean, consistent PDF',
      'Write résumé bullets that start with a verb and carry numbers',
      'Tell the project in a 60-second interview story',
    ],
    steps: [
      {
        say: 'You have the pieces. Finishing is its own skill: it is the difference between a folder of drafts and a packet someone can pick up and use.',
        board: {
          title: 'SM 301 · Lesson 16: Your Project, Show It',
          lines: [
            'Assemble the packet',
            'Name it on a résumé',
            'Tell it in an interview',
          ],
        },
      },
      {
        say: 'Put the pieces in this order, and save them as one PDF with a clear name, like “Maple-Park-3on3-Event-Plan”.',
        board: {
          title: 'Assemble the packet',
          lines: [
            'Cover: event name, date, place, your name',
            'Page 1: the brief. Then the site sheet',
            'Then the budget, the timeline and the run of show',
            'Then the emergency cards',
            'Last page: what you learned and would change',
          ],
        },
      },
      { say: 'Read it as a stranger would. Could someone run your event from the packet alone, if you were sick that day? That is the standard in this work.' },
      { say: 'Check that the numbers match across pages: the same date, the same headcount, the same fee. A packet that disagrees with itself loses trust at once.' },
      {
        check: {
          ask: 'Your brief says 36 players, but your budget uses 40. What do you do?',
          replies: ['Leave it; the difference is small', 'Delete the budget page', 'Decide the true number, then fix every page to match', 'Change only the brief'],
          right: 2,
          why: 'One headcount drives the whole plan. A mismatch means one page is wrong, and a reader will not know which. Decide, then update every page.',
        },
      },
      { say: 'Now name it so an employer can see it. A résumé bullet starts with a strong verb, says what you made and carries a number.' },
      {
        say: 'Here are the rules, with an example you can check against your packet.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: planned, built, designed, wrote',
            'Say what you made: a plan, a budget, a safety plan',
            'Add a number: players, dollars, days, rounds',
            'Skip “helped with” and “responsible for”',
            'One line each. Two or three bullets are enough',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé bullet?',
          replies: ['Responsible for helping with an event plan', 'Event planning, budgets and safety', 'Interested in sport events and good at planning', 'Planned a 36-player tournament with a $540 budget tested against three crowd sizes'],
          right: 3,
          why: 'It starts with a verb, says what was made and carries numbers anyone can check in your packet. The others are vague or only describe a wish.',
        },
      },
      {
        code: {
          title: 'Your résumé bullets',
          kind: 'write',
          prompt: 'Write two or three résumé bullets for your event plan project, one sentence each. Start each with a verb and include a number.',
          starter: 'Responsible for helping with an event.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Two to four bullets (sentences)', sentences: [2, 4] },
            { name: 'Uses a strong verb', uses: 'planned|built|designed|organized|created|wrote|developed', flags: 'i' },
            { name: 'Carries numbers', count: '\\d', min: 3 },
            { name: 'No “responsible for” or “helped”', lacks: 'responsible for|helped', flags: 'i' },
          ],
          hints: [
            'Start each bullet with a past-tense verb: Planned, Built, Wrote.',
            'Put a number in each one: players, dollars, rounds, minutes.',
            'Say what you made, such as a budget, a schedule or a weather plan.',
          ],
          solution: 'Planned a 36-player 3-on-3 tournament, with a $540 budget tested against three scenarios. Built a 12-round schedule and a run of show that fits a 5-hour court booking. Wrote a weather plan with a 30-minute restart rule and tested it in a tabletop drill with a friend.',
          review: 'Look for a verb to start each bullet, what was made, numbers that appear in the packet, and no weak phrases like “responsible for”.',
          after: 'Three lines an employer can check against the packet. That is the point.',
        },
      },
      { say: 'Then say it aloud. In an interview someone asks, “Tell me about a project.” Use four parts and keep it to about a minute.' },
      {
        say: 'Practice this out loud once or twice on your phone. It is hard to hear your own rambling until you play it back.',
        board: {
          title: 'Your 60-second story',
          lines: [
            'The situation: one sentence with a number in it',
            'What you did: the three pieces you built',
            'A hard moment: what the test or tabletop found',
            'The result: what changed, and what you learned',
          ],
        },
      },
      { say: 'Choose the hard moment honestly. The best one is a gap you found and fixed, like a missing decision-maker. People hire those who find mistakes.' },
      { say: 'Where does it go? Under Projects on a résumé, as a PDF in a portfolio, and on a professional profile. Remove your address and phone number first.' },
      { say: 'What next? Volunteer to staff a real event, such as a school game, a charity run or a rec league. One shift teaches more than a month of reading.' },
      { say: 'FEMA offers free online courses on incident command, IS-100 and IS-700, which event teams use. Ask your campus athletics office about game-day jobs.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In two sentences, tell an interviewer about your event plan project, including one thing you changed after testing it.',
          look: ['planned', 'budget', 'tested', 'changed'],
          model: 'I planned a 36-player tournament, with a budget, a schedule and a weather plan. When I tested the plan with a friend, I found nobody was named to stop play, so I added a trigger, an owner and a backup.',
        },
      },
      { say: 'That is SM 301. You can size a crowd, plan backward, stress a budget and write the plan nobody hopes to use. Now go run something real.' },
    ],
    recap: [
      'Assemble the packet in order as one PDF, read it as a stranger would, and make the numbers match on every page.',
      'A résumé bullet starts with a strong verb, says what you made and carries a number you can show in the packet.',
      'Tell the project in 60 seconds: the situation, what you did, a hard moment you found and fixed, and the result. Then do a real event.',
    ],
    words: [
      { term: 'packet', means: 'the finished set of plan pages for an event, saved as one document' },
      { term: 'portfolio', means: 'a collection of your work that shows employers what you can do' },
      { term: 'résumé bullet', means: 'one line on a résumé starting with a verb and carrying a number' },
      { term: 'incident command', means: 'the standard system emergency teams use to organize who does what' },
    ],
    homework: {
      deed: 'Finish your packet as one PDF and write three résumé bullets',
      how: '1. Assemble your packet in order, with a cover and a last page of what you learned and would change. Check the date, headcount and fee match on every page, then save one PDF with a clear name. 2. Write three résumé bullets that start with a verb and carry numbers. 3. Record a 60-second spoken story on your phone and listen back. 4. Show the PDF to one person and ask what was unclear. Remove personal details first. About 45 minutes.',
      link: 'https://training.fema.gov/is/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Three gates feed a stair that passes only 1,200 fans an hour. The gates could pass 3,000 an hour. How many fans an hour can reach the seats through that route?',
    replies: ['3,000', '1,200', '4,200', '1,800'],
    right: 1,
    why: 'The stair is the bottleneck. A route can pass no more than its slowest step, so 1,200 an hour is the limit.',
  },
  {
    ask: 'A venue expects 9,000 fans in the last 45 minutes. Each entry lane scans 10 fans a minute. How many lanes does it need?',
    replies: ['10', '15', '20', '45'],
    right: 2,
    why: 'One lane scans 10 × 45 = 450 fans in the window. 9,000 ÷ 450 = 20 lanes, and a careful planner adds a spare or two.',
  },
  {
    ask: 'On game day a medical call, a fight and a gate jam all arrive at once. What keeps the response organized?',
    replies: ['One command post where department leaders share radios and decide', 'Each employee decides alone', 'Fans are asked to wait', 'The ticket office takes over'],
    right: 0,
    why: 'A command post sees every call and sends help where it is most needed. A chain of command beats everyone shouting at once.',
  },
  {
    ask: 'An event planner works backward from a race day. Permits take 30 days, fence delivery takes 7 days after the permit, and she wants a 3-day buffer. When must she apply?',
    replies: ['33 days before', '37 days before', '30 days before', '40 days before'],
    right: 3,
    why: 'Add the chain and the buffer: 30 + 7 + 3 = 40 days before the race. The longest dependent chain sets the start date.',
  },
  {
    ask: 'A run of show lists “someone will check the first-aid station at 9 AM.” What does it need to be a useful plan?',
    replies: ['A named person for the task, with the time', 'A bigger first-aid station', 'A longer list', 'Nothing; it is fine'],
    right: 0,
    why: '“Someone” means no one. Each task needs one named owner and a time, so it can be checked and does not fall through the cracks.',
  },
  {
    ask: 'A tournament has fixed costs of $24,000. Each ticket sells for $16 with $4 variable cost. What is the break-even number of tickets?',
    replies: ['1,500', '1,200', '2,000', '2,400'],
    right: 2,
    why: 'Each ticket contributes $16 − $4 = $12. Break-even = 24,000 ÷ 12 = 2,000 tickets.',
  },
  {
    ask: 'A concessionaire sells $50,000 of food and drink. The venue’s contract says 30% of gross sales. What does the venue receive?',
    replies: ['$5,000', '$10,000', '$35,000', '$15,000'],
    right: 3,
    why: '0.30 × $50,000 = $15,000. The commission is a share of gross sales, so the venue earns it without running a stand.',
  },
  {
    ask: 'A budget has exactly zero surplus, no contingency, and ticket sales fall 10% short. What is most likely?',
    replies: ['A surplus', 'A loss, because fixed costs do not shrink', 'No change', 'The vendors cover the gap'],
    right: 1,
    why: 'Fixed costs stay put while revenue falls. With no cushion, the shortfall is a loss, which is why planners add a contingency of about 5 to 10 percent.',
  },
  {
    ask: 'You count 18 seconds between a flash and its thunder at an outdoor game. What does the 30-second rule say?',
    replies: ['Stop and move to shelter', 'Keep playing', 'Wait for two more flashes', 'Move fans to the top rows'],
    right: 0,
    why: '18 seconds is under 30, so the lightning is about 4 miles away, inside the 6-mile line. Stop play and move people to shelter right away.',
  },
  {
    ask: 'Lightning stops at 6:10 PM after a delay. Under the 30-minute rule, what is the earliest play may resume, if nothing more is seen or heard?',
    replies: ['6:25 PM', '6:50 PM', '6:40 PM', '7:10 PM'],
    right: 2,
    why: 'Thirty minutes after the last flash or thunder at 6:10 PM is 6:40 PM. Any new lightning or thunder before then restarts the 30 minutes.',
  },
  {
    ask: 'Bag-check lanes pass 8 fans a minute each. 4,800 fans arrive over the last 40 minutes. How many bag-check lanes does the rush need?',
    replies: ['12', '14', '15', '16'],
    right: 2,
    why: '4,800 ÷ 40 = 120 fans a minute. 120 ÷ 8 = 15 lanes, exactly. Always round up if it does not divide evenly.',
  },
  {
    ask: 'Setup needs two chains done: a permit (20 days) then fencing (10 days), and volunteer sign-up (25 days). How many days before setup must planning begin?',
    replies: ['30 days', '55 days', '25 days', '45 days'],
    right: 0,
    why: 'Take each chain, then the longest: 20 + 10 = 30 days against 25. Adding everything, as in 55, treats parallel work as if it were in a row.',
  },
  {
    ask: 'Fixed costs are $12,000. A sponsor pays $3,000. Each ticket sells for $15 and has $3 of variable cost. How many tickets to break even?',
    replies: ['1,000', '800', '1,250', '750'],
    right: 3,
    why: 'Costs left for tickets: 12,000 − 3,000 = $9,000. Each ticket adds $12. 9,000 ÷ 12 = 750 tickets.',
  },
  {
    ask: 'Break-even is 800 tickets and you expect 1,000. Attendance then falls 30%. What happens to the budget?',
    replies: ['A surplus, since 700 is most of 1,000', 'A loss, because 700 is below break-even', 'It breaks even exactly', 'Nothing can be said without costs'],
    right: 1,
    why: 'A 30% drop leaves 700 tickets, below the 800 needed. The margin of safety was 200 tickets, only 20% of the crowd, so the drop erased it.',
  },
  {
    ask: 'An arena must be cleared of 6,000 fans. Eight exits each pass 50 fans a minute, and it takes 2 minutes to decide and announce. How long in all?',
    replies: ['15 minutes', '19 minutes', '21 minutes', '17 minutes'],
    right: 3,
    why: 'The exits together pass 8 × 50 = 400 a minute. 6,000 ÷ 400 = 15 minutes of moving. Add 2 minutes to decide: 17 minutes.',
  },
  {
    ask: 'A food vendor says the certificate of insurance will come after the event. What do you do?',
    replies: ['Hold the spot until it arrives, before load-in', 'Let them in; the paperwork can wait', 'Double their fee instead', 'Trust them; most vendors are honest'],
    right: 0,
    why: 'Insurance matters before something goes wrong. Make the certificate a condition of the spot, due before the vendor sets up.',
  },
  {
    ask: 'On a site visit, the only gate wide enough for an ambulance is padlocked. Which line is best in the report?',
    replies: ['The gate is locked.', 'The park should be avoided.', 'The ambulance gate is padlocked. Recommend asking the park office for a key and a contact for event day.', 'Photos attached.'],
    right: 2,
    why: 'A good finding names the problem, says where, and recommends a fix with someone to ask. The others leave the reader to work out what to do.',
  },
  {
    ask: 'Which is the best entry for an incident log?',
    replies: ['A drunk fan was a jerk at the gate and we dealt with him.', '7:42 PM, Gate B: a fan shouted at a ticket taker, left when asked. No injury. Told supervisor 7:52 PM.', 'Some trouble at the gate, handled.', 'A fan got into it with staff, probably over the ticket.'],
    right: 1,
    why: 'It gives exact time and place, plain facts, what was done and who was told. Name-calling, guesses and vagueness make a log useless later.',
  },
  {
    ask: 'Security was budgeted at $10,000 and cost $11,200. By how much percent was the line over budget?',
    replies: ['12% over budget', '10% over budget', '1.2% over budget', '$1,200 under budget'],
    right: 0,
    why: 'The gap is $1,200, and 1,200 ÷ 10,000 is 12% of the budget. It is over, not under, and the percent is taken against the budget.',
  },
  {
    ask: 'Why run a tabletop drill with a friend before your own event?',
    replies: ['It replaces the need for an emergency plan', 'It proves nothing can go wrong', 'It is a rule that all events must follow', 'It finds gaps in the plan on paper, while fixing them costs nothing'],
    right: 3,
    why: 'A friend finds gaps you cannot see in your own plan, such as no named decision-maker. Fixing them before the day costs nothing, and it never replaces the plan itself.',
  },
];
