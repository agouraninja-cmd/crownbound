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
];
