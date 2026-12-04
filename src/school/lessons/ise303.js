// ISE 303 — Simulation & Production Systems. Professor Odalys Quintanar, the
// Bedrock Lab (the Survey Hall, Ironhold). Waiting lines and bottlenecks, a
// discrete-event simulation built by hand, inventory and forecasting, and the
// layout of a lean facility. The lab's stations are borrowed for the subject:
// 0 the demonstration table (Luz's chips and dice, the event cards), 2 the
// drill model (Wendell's pipe-handling layout). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ise303-1',
    title: 'Queues, waiting lines and bottlenecks',
    minutes: 13,
    goals: [
      'Compute utilization, and the number and time in a one-server system',
      'Use Little’s law to link people in a system, arrival rate and time',
      'Find the bottleneck of a chain of stations and say what speeding it up does',
    ],
    steps: [
      {
        say: 'Welcome back to the Bedrock Lab. Today is not about rock. It is about waiting. Mines, airports and hospitals all run on lines.',
        board: {
          title: 'ISE 303 · Lesson 1: Queues and bottlenecks',
          lines: [
            'Arrivals, servers, and a line between them',
            'Utilization: how busy is the server?',
            'Why lines form even when capacity is enough',
            'Little’s law, and the bottleneck of a chain',
          ],
        },
      },
      { say: 'Picture a clinic’s front desk. Patients arrive, one clerk checks each in, and the rest wait. Three numbers describe the whole thing.' },
      {
        say: 'Arrival rate, service rate, and the ratio of the two. Copy these down; every queue we study uses them.',
        board: {
          title: 'The three numbers',
          lines: [
            'λ (lambda) = arrivals per hour',
            'μ (mu) = what one server can finish per hour',
            'ρ (rho) = λ ÷ μ, the utilization',
            'Example: λ = 8, μ = 10 → ρ = 0.8, busy 80% of the time',
            'If ρ ≥ 1, the line grows without limit',
          ],
        },
      },
      { say: 'Here is the surprise. With ρ = 0.8, the clerk has spare time. Yet there is still a line. Why? Variation. Arrivals bunch up and jobs differ.' },
      {
        lab: {
          title: 'Chips and dice at the front desk',
          at: 0,
          intro: 'Come to the demonstration table. Luz has chips for customers and a die for the clock. We will build a line, and break it.',
          steps: [
            {
              do: 'Run a perfectly regular line',
              see: 'A customer arrives exactly every 2 minutes. The clerk takes exactly 1.6 minutes each. Every customer is done before the next arrives. No one ever waits.',
            },
            {
              do: 'Let the die decide each gap',
              see: 'Gaps are now 1, 2 or 3 minutes, two die faces each, so the average is still 2. Two chips land one minute apart and the second waits. Then a long gap leaves the clerk idle.',
            },
            {
              do: 'Ask: will customers wait over a long run?',
              ask: 'The clerk is still busy only 80% of the time (1.6 ÷ 2). Over a long run, will customers wait?',
              replies: [
                'Never: the clerk is faster than arrivals on average',
                'Sometimes: bunched arrivals make waits even with enough capacity',
                'Always: the line grows without limit',
              ],
              right: 1,
              why: 'Capacity is enough on average, but arrivals come in clumps. A clump makes a line, and the idle time during a gap cannot be saved for later.',
            },
            {
              do: 'Slow the clerk to 1.9 minutes',
              see: 'Utilization is now 0.95. Waits get much longer, and the line sometimes reaches four or five chips before it clears. Run more rounds and the long lines come more often.',
            },
            {
              do: 'Book arrivals every 2 minutes',
              see: 'Same clerk, same average rate, but no variation in arrivals. The waits disappear. This is why clinics use appointments.',
            },
          ],
          record: 'In your own words: what made the line form, when the clerk had enough capacity on average?',
          after: 'Variation, not shortage. Remember that: it is half of everything in this class.',
        },
      },
      { say: 'Three levers work on any queue: more servers, faster service, and less variation. Most people only think of the first two.' },
      {
        check: {
          ask: 'A tool crib window serves 60 workers an hour. On average 45 workers arrive each hour. What is the utilization?',
          replies: ['0.75', '1.33', '15', '0.25'],
          right: 0,
          why: 'ρ = λ ÷ μ = 45 ÷ 60 = 0.75. The window is busy three-quarters of the time. 1.33 is μ ÷ λ, upside down.',
        },
      },
      {
        say: 'For random arrivals, random service times and one server, the math is exact. Engineers call this the M/M/1 queue. Here are its results.',
        board: {
          title: 'The one-server queue (M/M/1)',
          lines: [
            'ρ = λ ÷ μ (need ρ < 1)',
            'L = ρ ÷ (1 − ρ)    people in the system',
            'W = 1 ÷ (μ − λ)    time in the system, in hours',
            'Wq = ρ ÷ (μ − λ)   time waiting in line only',
            'Check: λ = 8, μ = 10 → L = 4, W = 0.5 h = 30 min',
          ],
        },
      },
      {
        say: 'Now watch what happens as the clerk gets busier. Look at the table.',
        board: {
          title: 'Utilization vs. people in the system',
          lines: [
            'ρ = 0.50 → L = 1',
            'ρ = 0.80 → L = 4',
            'ρ = 0.90 → L = 9',
            'ρ = 0.95 → L = 19',
            'ρ = 0.99 → L = 99',
          ],
        },
      },
      { say: 'The line does not grow steadily. It explodes near 100%. A hospital at 95% busy is not slightly worse than one at 85%. It is a different place.' },
      {
        solve: {
          title: 'Time in a one-server system',
          prompt: 'A tool crib has one clerk. Workers arrive at λ = 8 per hour and the clerk serves μ = 10 per hour. Using `W = 1 ÷ (μ − λ)`, what is the average time a worker spends at the crib, in minutes?',
          answer: 30,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            'First get W in hours: μ − λ = 10 − 8 = 2 per hour.',
            'W = 1 ÷ 2 = 0.5 hours. Now convert to minutes, × 60.',
          ],
          solution: 'μ − λ = 10 − 8 = 2 per hour. W = 1 ÷ 2 = 0.5 hour. 0.5 × 60 = 30 minutes, which includes the service itself (6 minutes).',
          after: 'Thirty minutes at a window that needs six minutes of work. Most of that is waiting.',
        },
      },
      {
        say: 'One more law, and it is the most useful. Little’s law: the average number in a system equals the arrival rate times the average time each stays.',
        board: {
          title: 'Little’s law',
          lines: [
            'L = λ × W',
            'L: average number in the system',
            'λ: arrival rate (any consistent unit)',
            'W: average time each one stays',
            'Example: 12 per hour × 0.5 h = 6 in the system',
          ],
        },
      },
      { say: 'It holds for almost any stable system, with any rule for who goes first. A manager can count heads and arrivals, then know the wait.' },
      {
        check: {
          ask: 'An urgent-care clinic has 15 patients inside on average and 20 arrive per hour. About how long does a patient stay?',
          replies: ['20 minutes', '45 minutes', '75 minutes', '5 minutes'],
          right: 1,
          why: 'W = L ÷ λ = 15 ÷ 20 = 0.75 hour = 45 minutes. The units have to match: arrivals per hour give a time in hours.',
        },
      },
      {
        say: 'Real systems are chains, not single windows. The slowest station sets the pace for the whole chain. That station is the bottleneck.',
        board: {
          title: 'Bottleneck of a chain',
          lines: [
            'Ore: loader 400 t/h → trucks 360 t/h → crusher 450 t/h',
            'Output of the chain = the smallest rate = 360 t/h',
            'Ore piles up before the trucks; the crusher starves',
            'Speeding up a non-bottleneck buys nothing',
            'Speed up the bottleneck until another takes its place',
          ],
        },
      },
      {
        check: {
          ask: 'With the chain on the board, you may buy ONE upgrade. Which raises output?',
          replies: ['A faster crusher', 'A bigger loader', 'More truck capacity', 'A second operator in the control room'],
          right: 2,
          why: 'Trucks are the slowest link at 360 t/h. More truck capacity raises output, up to 400 t/h, where the loader becomes the bottleneck.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a line explode as utilization nears 100%, even though the server is still keeping up on average?',
          look: ['variation', 'random', 'idle', 'spare', 'clump'],
          model: 'Arrivals and jobs vary. A clump creates a line, and idle time in a quiet stretch cannot be stored. With little spare capacity the line cannot drain, so it keeps growing before it clears.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: lines come from variation, they explode near full utilization, and the slowest station owns the whole chain.' },
    ],
    recap: [
      'Utilization is ρ = λ ÷ μ. A queue is stable only if ρ is below 1, and waits grow sharply as it approaches 1.',
      'Lines form from variation, not just shortage: bunched arrivals make waits even when capacity is enough on average.',
      'M/M/1: L = ρ ÷ (1 − ρ) and W = 1 ÷ (μ − λ). Little’s law, L = λW, holds for almost any stable system.',
      'In a chain, the slowest station sets the output. Speeding up anything else buys nothing.',
    ],
    words: [
      { term: 'utilization', means: 'the share of time a server is busy: arrival rate divided by service rate' },
      { term: 'arrival rate (λ)', means: 'how many customers, jobs or parts arrive per unit of time' },
      { term: 'service rate (μ)', means: 'how many one server can finish per unit of time' },
      { term: 'Little’s law', means: 'average number in a system = arrival rate × average time in the system' },
      { term: 'bottleneck', means: 'the slowest step in a chain; it sets the output of the whole chain' },
      { term: 'queue', means: 'a waiting line of customers, jobs or parts' },
    ],
    homework: {
      deed: 'Time a real line and check it with Little’s law',
      how: 'Pick a line you can watch for 15 minutes (a coffee shop, a dining hall, a campus office). Count how many people are in it plus being served every minute, and average the counts for L. Count arrivals to get λ per minute. Then compute W = L ÷ λ, and ask someone who has just left how long they waited. Do the two agree?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ise303-2',
    title: 'Building a discrete-event simulation',
    minutes: 14,
    goals: [
      'Describe a simulation as a clock, a state and a list of future events',
      'Step a one-server simulation by hand and find its average wait',
      'Draw random times from a distribution, and explain why runs are repeated',
    ],
    steps: [
      {
        say: 'Last time we used formulas. They break down fast: two servers, breaks, priority patients. Then we simulate instead.',
        board: {
          title: 'ISE 303 · Lesson 2: Discrete-event simulation',
          lines: [
            'Why simulate: the formulas run out',
            'State, events, and the event list',
            'The clock jumps from event to event',
            'Random inputs, many runs, an honest answer',
          ],
        },
      },
      { say: 'A simulation is a model of a system that runs on a computer. You test a change there first, like a new haul route, before any truck drives it.' },
      {
        say: 'A discrete-event simulation tracks a system that changes only at certain moments, like an arrival or a finished job. Between them, nothing changes.',
        board: {
          title: 'Three parts',
          lines: [
            'State: the facts now (server busy? who is waiting?)',
            'Events: things that change the state',
            '   arrival of a customer · end of a service',
            'Event list: future events, sorted by time',
            'Clock: jumps to the next event. No ticking.',
          ],
        },
      },
      { say: 'The jumping clock is the trick. If nothing happens between minute 4 and minute 6, the simulation skips straight to 6. That makes it fast.' },
      {
        lab: {
          title: 'Run the event list by hand',
          at: 0,
          intro: 'Back to the demonstration table. Luz has index cards, one per future event. We will be the computer, and play a clock.',
          steps: [
            {
              do: 'Lay out the event list',
              see: 'Cards in time order: arrival of customer 1 at time 0, customer 2 at time 2, customer 3 at time 3, customer 4 at time 7. Service times are 4, 2, 3 and 1 minutes. The clock reads 0.',
            },
            {
              do: 'Take the earliest card: clock to 0',
              see: 'Customer 1 arrives and the server is idle, so service starts at once. You write a new card: end of service for customer 1 at time 4. The list now has four cards.',
            },
            {
              do: 'Take the next card',
              ask: 'Which card is the earliest now?',
              replies: [
                'Arrival of customer 2 at time 2',
                'End of service for customer 1 at time 4',
                'Arrival of customer 3 at time 3',
              ],
              right: 0,
              why: 'Always take the smallest time. Time 2 comes before 3 and 4. The clock jumps from 0 to 2 and nothing is simulated in between.',
            },
            {
              do: 'Run through time 3 and time 4',
              see: 'At 2 the server is busy, so customer 2 joins the line. At 3, customer 3 joins too: two waiting. At 4 customer 1 leaves, and customer 2 steps up to the server.',
            },
            {
              do: 'Write the end-of-service card',
              ask: 'Customer 2 starts service at time 4 and needs 2 minutes. When does the card say it ends?',
              replies: ['Time 2', 'Time 6', 'Time 7'],
              right: 1,
              why: 'The service starts at 4 and takes 2, so it ends at 4 + 2 = 6. Customer 2 waited from 2 to 4, which is 2 minutes in line.',
            },
          ],
          record: 'In your own words: what are the three things a discrete-event simulation keeps track of?',
          after: 'Clock, state and event list. A real simulator does exactly this, just a million times faster.',
        },
      },
      {
        check: {
          ask: 'Future events: arrival at 9.5, end of service at 8.2, arrival at 12.0. The clock is at 7.0. What is the clock after the next step?',
          replies: ['7.1', '8.2', '9.5', '12.0'],
          right: 1,
          why: 'The clock jumps to the earliest future event, which is the end of service at 8.2. It does not tick through the quiet time in between.',
        },
      },
      { say: 'Every event does two things: it changes the state, and it may schedule a new event. An arrival that starts service schedules the end of that service.' },
      {
        say: 'Here is the whole loop, written as pseudocode. Real code, in any language, looks like this.',
        board: {
          title: 'The event loop',
          code: 'clock = 0; schedule(first arrival)\nwhile events remain and clock < end:\n  e = earliest event in list\n  clock = e.time\n  if e is an arrival:\n    schedule the next arrival\n    server free? start it, schedule its end\n    else: join the line\n  if e is an end of service:\n    line empty? server idle\n    else: next one starts, schedule its end\n  record what you want to measure',
        },
      },
      {
        solve: {
          title: 'Average wait, by hand',
          prompt: 'One server, first come first served. Customers arrive at times 0, 1, 5 and 6 minutes and need 3, 4, 3 and 2 minutes of service. What is the average time they wait in line before service starts?',
          answer: 2,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Customer 1 starts at 0 and ends at 3. Customer 2 arrives at 1 and starts when 1 is done: at 3, so waits 2.',
            'Customer 2 ends at 7. Customer 3 (arrives 5) starts at 7, waits 2, ends at 10. Customer 4 (arrives 6) starts at 10: waits 4. Sum the waits, divide by 4.',
          ],
          solution: 'Waits: C1 starts at 0, waits 0. C2 arrives 1, starts 3, waits 2, ends 7. C3 arrives 5, starts 7, waits 2, ends 10. C4 arrives 6, starts 10, waits 4. Total 0 + 2 + 2 + 4 = 8. 8 ÷ 4 = 2 minutes.',
          after: 'Two minutes. The computer does this for thousands of customers, in a blink.',
        },
      },
      { say: 'Notice how mechanical that was. Mechanical is what a computer is good at. Your job is the model: what the state is, and which events matter.' },
      { say: 'Where did the arrival times and service times come from? In real life, from the system. In a simulation, we draw them at random from a distribution.' },
      {
        say: 'Arrivals that are independent often have exponential gaps. A computer starts with a uniform random number U between 0 and 1 and turns it into a gap.',
        board: {
          title: 'Random gaps (exponential)',
          lines: [
            'U = a uniform random number, 0 < U < 1',
            'gap = −(mean gap) × ln(U)',
            'Mean gap 4 min, U = 0.5 → gap = −4 × ln 0.5',
            '   = 4 × 0.693 = 2.77 min',
            'Small U gives a long gap; large U a short one',
          ],
        },
      },
      {
        check: {
          ask: 'The mean gap between arrivals is 10 minutes. Using gap = −mean × ln(U), which U gives the LONGEST gap?',
          replies: ['U = 0.9', 'U = 0.5', 'U = 0.05', 'U = 0.99'],
          right: 2,
          why: 'ln(0.05) is about −3.0, so the gap is about 30 minutes. ln(0.99) is almost 0, so that gap is a fraction of a minute. Small U, long gap.',
        },
      },
      {
        solve: {
          title: 'Turn a random number into a gap',
          prompt: 'Arrivals have a mean gap of 6 minutes. The random number is U = 0.25. Using `gap = −mean × ln(U)`, with ln(0.25) = −1.386, how long is the gap in minutes?',
          answer: 8.3,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Plug in: gap = −6 × ln(0.25).',
            'ln(0.25) = −1.386, so the gap is 6 × 1.386.',
          ],
          solution: 'gap = −6 × ln(0.25) = −6 × (−1.386) = 8.316, about 8.3 minutes. A U below 1/e (0.37) gives a gap longer than the mean.',
        },
      },
      { say: 'Because each run uses random numbers, one run is one story. Run the same model with a different random seed, and you get a different average wait.' },
      {
        say: 'So you do not trust one run. You repeat it many times, and report the average and the spread. And you throw away the start.',
        board: {
          title: 'Running a simulation honestly',
          lines: [
            'Replications: run many times, different seeds',
            'Warm-up: the system starts empty, which is not typical',
            '   drop the first stretch before measuring',
            'Report the mean AND its spread (a confidence interval)',
            'Validate: does it match the real system you measured?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why can’t you trust the result of a single simulation run?',
          look: ['random', 'seed', 'different', 'replicat', 'average', 'spread'],
          model: 'Each run uses random numbers, so one run is just one possible story. Different seeds give different results. You repeat the model many times and report the average with its spread, after dropping the empty-start warm-up.',
        },
      },
      { pause: PAUSE },
      { say: 'And a model is only as good as its inputs. Measure the real arrivals and service times first, or the simulation is a confident guess.' },
    ],
    recap: [
      'A discrete-event simulation keeps a clock, a state, and a sorted list of future events. The clock jumps to the next event.',
      'Each event changes the state and may schedule new events, such as an arrival starting a service that will end later.',
      'Random gaps are drawn from a distribution, for example gap = −mean × ln(U) for an exponential one.',
      'Run many replications, drop the warm-up, report the mean and its spread, and check the model against the real system.',
    ],
    words: [
      { term: 'discrete-event simulation', means: 'a model whose state changes only at events, run by jumping a clock from event to event' },
      { term: 'event list', means: 'the future events of a simulation, sorted by time' },
      { term: 'state', means: 'the facts about the system at one moment, such as who is waiting' },
      { term: 'replication', means: 'one complete run of a simulation; many runs with different seeds are made' },
      { term: 'warm-up', means: 'the early stretch of a run, starting from empty, that is dropped before measuring' },
      { term: 'validation', means: 'checking that a model behaves like the real system it stands for' },
    ],
    homework: {
      deed: 'Hand-simulate a one-server line of ten customers',
      how: 'Roll a die ten times for gaps between arrivals (use the face value in minutes) and ten times for service times (use half the face, rounded up). Write the arrival and service times in a table. Work out each customer’s start, end and wait, as we did in class. Find the average wait. Then repeat with ten new rolls: how different is the answer?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ise303-3',
    title: 'Inventory, forecasting and production planning',
    minutes: 14,
    goals: [
      'Forecast demand with a moving average and exponential smoothing',
      'Find the economic order quantity and the reorder point',
      'Turn a demand forecast into a net requirement for parts',
    ],
    steps: [
      {
        say: 'A mine needs bolts, tires and explosives on the shelf before it needs them. Too few stops work. Too many ties up cash. Today is balance.',
        board: {
          title: 'ISE 303 · Lesson 3: Inventory and planning',
          lines: [
            'Forecast demand',
            'How much to order: the EOQ',
            'When to order: the reorder point and safety stock',
            'From forecast to requirements',
          ],
        },
      },
      { say: 'Everything starts with a forecast. It will be wrong, so we also measure how wrong. Start with the simplest one.' },
      {
        say: 'A moving average takes the last few periods and averages them. Exponential smoothing blends the last actual with the last forecast.',
        board: {
          title: 'Two simple forecasts',
          lines: [
            '3-month moving average: (D₁ + D₂ + D₃) ÷ 3',
            'Smoothing: F(next) = α × A + (1 − α) × F(last)',
            'A = last actual · F = last forecast · 0 < α < 1',
            'F = 100, A = 110, α = 0.2 → F(next) = 102',
            'Small α: steady forecast. Large α: chases the data',
          ],
        },
      },
      { say: 'Score every forecast. MAD, the mean absolute deviation, is the average of |actual − forecast| over past periods. No error figure means a guess.' },
      {
        check: {
          ask: 'Demand has jumped permanently to a new level. Which smoothing constant adapts fastest?',
          replies: ['α = 0.05', 'α = 0.1', 'α = 0.2', 'α = 0.6'],
          right: 3,
          why: 'A large α puts most weight on the latest actual, so the forecast catches up in a few periods. A small α is smooth but slow. It trades noise against delay.',
        },
      },
      {
        solve: {
          title: 'Exponential smoothing',
          prompt: 'Last period’s forecast was 200 units and the actual demand was 230. With α = 0.3, `F(next) = α × A + (1 − α) × F(last)`. What is the forecast for the next period?',
          answer: 209,
          tolerance: 0.5,
          unit: 'units',
          hints: [
            '0.3 × 230 = 69 is the weight on the actual.',
            '0.7 × 200 = 140 is the weight on the old forecast. Add the two.',
          ],
          solution: 'F(next) = 0.3 × 230 + 0.7 × 200 = 69 + 140 = 209 units. The forecast moved 9 units toward the actual, which is 30% of the 30-unit miss.',
        },
      },
      { say: 'Now how much to order. Every order has a fixed cost: paperwork, delivery. Every unit held has a cost too: money tied up, space, spoilage.' },
      {
        say: 'Order often and small: high ordering cost, low holding. Order rarely and big: the reverse. The best order size is where the two costs are equal.',
        board: {
          title: 'Economic order quantity (EOQ)',
          lines: [
            'D = demand per year · S = cost per order',
            'H = holding cost per unit per year',
            'Q* = √( 2 × D × S ÷ H )',
            'D = 1,200 · S = $50 · H = $6 → Q* = √20,000 = 141',
            'Orders per year = D ÷ Q* ≈ 8.5',
          ],
        },
      },
      { say: 'The cost curve is flat at the bottom. Ordering 20% off the EOQ, either way, costs under 3% more in total. Do not agonize over the exact number.' },
      {
        check: {
          ask: 'Demand doubles, and nothing else changes. What happens to the EOQ?',
          replies: ['It doubles', 'It stays the same', 'It grows by about 41%', 'It halves'],
          right: 2,
          why: 'Q* has D under a square root, so doubling D multiplies Q* by √2 ≈ 1.41. Order sizes grow more slowly than demand, a real economy of scale.',
        },
      },
      {
        solve: {
          title: 'The EOQ',
          prompt: 'A mine uses D = 4,000 drill bits a year. An order costs S = $200 to place. Holding a bit costs H = $10 per year. Using `Q* = √(2DS ÷ H)`, what is the EOQ?',
          answer: 400,
          tolerance: 1,
          unit: 'bits',
          hints: [
            '2 × 4,000 × 200 = 1,600,000.',
            'Divide by H = 10 to get 160,000. Then take the square root.',
          ],
          solution: '2DS = 2 × 4,000 × 200 = 1,600,000. Divide by H = 10: 160,000. √160,000 = 400 bits per order. That is 4,000 ÷ 400 = 10 orders a year.',
          after: 'Ten orders of 400. The model gives the shape; real buyers adjust for pack sizes and discounts.',
        },
      },
      {
        say: 'The EOQ says how much. The reorder point says when. Order when the stock left covers the demand during the delivery wait, the lead time.',
        board: {
          title: 'Reorder point and safety stock',
          lines: [
            'Reorder point = daily demand × lead time + safety stock',
            'Demand 20/day, lead time 5 days → 100 units cover the wait',
            'Safety stock covers demand running high or late delivery',
            'Safety stock = z × σ of demand over the lead time',
            'z = 1.645 for a 95% chance of not running out',
          ],
        },
      },
      { say: 'The spread over the lead time matters. With daily standard deviation σ and independent days, over L days it is σ times the square root of L.' },
      {
        solve: {
          title: 'Safety stock and reorder point',
          prompt: 'Daily demand averages 20 units with standard deviation 4. Lead time is 9 days. For 95% protection (z = 1.645), what is the reorder point? Safety stock = z × σ × √L.',
          answer: 199.7,
          tolerance: 0.5,
          unit: 'units',
          hints: [
            'Demand during lead time: 20 × 9 = 180. Spread over 9 days: 4 × √9 = 12.',
            'Safety stock = 1.645 × 12 = 19.7. Add it to 180.',
          ],
          solution: 'Lead-time demand = 20 × 9 = 180. σ over 9 days = 4 × 3 = 12. Safety stock = 1.645 × 12 = 19.74. Reorder point = 180 + 19.74 ≈ 199.7 units, or order when stock hits about 200.',
          after: 'About 200. When stock falls to it, the order goes out.',
        },
      },
      {
        say: 'Last piece: planning. The forecast says what to build, and from that, what to buy. This is MRP, material requirements planning.',
        board: {
          title: 'Net requirement (MRP)',
          lines: [
            'Net = gross requirement − on hand − scheduled receipts',
            'Gross: 300 frames needed in week 4',
            'On hand 80 · arriving (ordered) 60',
            'Net = 300 − 80 − 60 = 160 frames',
            'Order them early by the supplier’s lead time',
          ],
        },
      },
      { say: 'The parts of the parts follow the same rule. Each assembly’s need becomes its components’ gross need. That chain is the heart of MRP.' },
      {
        explain: {
          ask: 'In your own words: why is the best order size not the biggest one, and not the smallest?',
          look: ['order', 'holding', 'cost', 'balance', 'fixed', 'equal'],
          model: 'Each order has a fixed cost, so many small orders cost a lot to place. Big orders mean stock sits and costs money to hold. The best size balances the two, near where ordering cost equals holding cost.',
        },
      },
      { pause: PAUSE },
      { say: 'Forecast, size, time, then plan. Four moves, and they run any warehouse you will ever manage.' },
    ],
    recap: [
      'Forecasts are wrong, so keep them simple and measure the error. Smoothing with a larger α adapts faster but is noisier.',
      'EOQ: Q* = √(2DS ÷ H) balances ordering cost against holding cost. Doubling demand raises Q* by about 41%.',
      'Reorder point = demand during lead time + safety stock, where safety stock = z × σ × √L.',
      'MRP turns a forecast into orders: net = gross − on hand − scheduled receipts, passed down to the components.',
    ],
    words: [
      { term: 'forecast', means: 'an estimate of future demand, always somewhat wrong' },
      { term: 'EOQ', means: 'economic order quantity: the order size that minimizes ordering plus holding cost' },
      { term: 'holding cost', means: 'the yearly cost of keeping one unit in stock: capital, space and spoilage' },
      { term: 'lead time', means: 'the wait from placing an order until it arrives' },
      { term: 'safety stock', means: 'extra stock kept to cover demand and delivery that run worse than average' },
      { term: 'reorder point', means: 'the stock level at which a new order is placed' },
      { term: 'MRP', means: 'material requirements planning: working out what to order and when from a build plan' },
    ],
    homework: {
      deed: 'Forecast your own weekly spending and score your guess',
      how: 'List your spending for the last six weeks (a bank app will show it). Compute the 3-week moving average forecast for weeks 4, 5 and 6 and compare each to the actual. Then try exponential smoothing with α = 0.3, starting with the first week as the first forecast. Which one is closer on average? Write down the errors.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ise303-4',
    title: 'Layout, flow and lean design',
    minutes: 14,
    goals: [
      'Choose a layout type for a product or a process',
      'Compute takt time and balance an assembly line',
      'Name the wastes of lean and say how pull and flow remove them',
    ],
    steps: [
      {
        say: 'You can have the right forecast and the right stock and still lose, if the floor is laid out badly. Where things sit decides how far they travel.',
        board: {
          title: 'ISE 303 · Lesson 4: Layout, flow and lean',
          lines: [
            'Four layout types',
            'Takt time: the pace of demand',
            'Balancing a line',
            'Lean: the wastes, pull and flow',
          ],
        },
      },
      { say: 'Think of a hospital. If the X-ray room is far from the emergency room, every patient walks the difference. Nobody notices, until you add it up.' },
      { say: 'A mine is the odd one out. The ore body cannot move, so the crews and machines come to it. That is a fixed-position layout.' },
      {
        say: 'There are four basic layouts. Which one you choose depends on how much you make, and how alike the jobs are.',
        board: {
          title: 'Four layouts',
          lines: [
            'Process: machines grouped by type (a machine shop)',
            'Product: stations in the order of the work (assembly line)',
            'Cell: a small group for one family of parts',
            'Fixed position: the product stays; the crews come (a mine)',
            'High volume → product. Many varied jobs → process.',
          ],
        },
      },
      {
        check: {
          ask: 'A hospital treats very different patients, and every one needs a different mix of rooms and staff. Which layout fits best?',
          replies: ['Process layout', 'Product layout', 'Fixed position', 'None: a line cannot be built'],
          right: 0,
          why: 'Varied work with different routes suits a process layout: rooms grouped by function, such as imaging or surgery. A product line works when every item takes the same path.',
        },
      },
      {
        say: 'For a line, the first number is takt time, from the German word for a beat. It is the pace at which customers want product. Not how fast you can go.',
        board: {
          title: 'Takt time',
          lines: [
            'Takt = available time ÷ demand',
            '450 min available · 90 units demanded',
            'Takt = 5 minutes per unit',
            'Cycle time = time one station spends on one unit',
            'Goal: cycle time at or just under takt',
          ],
        },
      },
      {
        solve: {
          title: 'Takt time',
          prompt: 'A plant runs one 8-hour shift. Inside it are a 30-minute lunch and two 15-minute breaks, when no one works. Customers want 120 units a day. What is the takt time, in minutes per unit?',
          answer: 3.5,
          tolerance: 0.05,
          unit: 'minutes per unit',
          hints: [
            'Available time: 8 hours = 480 minutes, minus 30 + 15 + 15.',
            'That leaves 420 minutes. Divide by 120 units.',
          ],
          solution: 'Available time = 480 − 30 − 15 − 15 = 420 minutes. Takt = 420 ÷ 120 = 3.5 minutes per unit.',
          after: 'One unit every three and a half minutes. Every station must keep to it.',
        },
      },
      { say: 'Cycle time and takt are not the same. Takt is what the customer sets. Cycle time is what you can do. Trouble starts when cycle time is over takt.' },
      {
        say: 'Now a line. A product is a list of small tasks. Group them into stations so that no station takes longer than the cycle time. That is line balancing.',
        board: {
          title: 'Balancing a line',
          lines: [
            'Tasks total 36 min of work · cycle time 9 min',
            'Fewest stations = 36 ÷ 9 = 4',
            'If the total is not a multiple: round UP',
            'Efficiency = total task time ÷ (stations × cycle time)',
            '5 stations at 9 min: 36 ÷ 45 = 80%',
          ],
        },
      },
      {
        solve: {
          title: 'How many stations?',
          prompt: 'The tasks for one unit add up to 52 minutes of work. The cycle time must be 12 minutes. What is the smallest possible number of stations? (Round up: you cannot have part of a station.)',
          answer: 5,
          hints: [
            'Divide the work by the cycle time: 52 ÷ 12.',
            '52 ÷ 12 = 4.33. Stations are whole numbers, so round up.',
          ],
          solution: '52 ÷ 12 = 4.33. Four stations could do only 4 × 12 = 48 minutes of work per cycle, not enough. So at least 5 stations. Efficiency would be 52 ÷ (5 × 12) = 87%.',
          after: 'Five stations, about 87% efficient. The rest is idle time you design around.',
        },
      },
      { say: 'Lean, from Toyota, grew from the same question. Where is time spent that the customer would not pay for? Those are the wastes.' },
      { say: 'Taiichi Ohno of Toyota taught people to stand in a chalk circle and watch one spot for hours. You see waste only by watching real work.' },
      {
        say: 'There are seven classic wastes, remembered as TIMWOOD. Learn to see them, because they hide in plain sight.',
        board: {
          title: 'The seven wastes (TIMWOOD)',
          lines: [
            'Transport · Inventory · Motion · Waiting',
            'Overproduction · Overprocessing · Defects',
            'Toyota called overproduction the worst: it feeds the others',
            'Value stream: every step; value-added is what they pay for',
            'Value-added time is often a small part of total lead time',
          ],
        },
      },
      {
        lab: {
          title: 'Moving pipe: where the time goes',
          at: 2,
          intro: 'Come over to the drill model. Wendell has built a small pipe-handling line. We will find the waste in it.',
          steps: [
            {
              do: 'Time the crew moving ten pipe sections',
              see: 'Wendell’s crew carries ten sections from the rack to the staging spot and then to the rotary table. The stopwatch reads 6 minutes, and most of it is walking between the three spots.',
            },
            {
              do: 'Name the waste',
              ask: 'The crew spends most of its time walking the pipe from spot to spot. Which lean waste is that?',
              replies: ['Transport and motion', 'Overproduction', 'Defects'],
              right: 0,
              why: 'Moving things and walking add no value. The pipe is no more finished at the table than at the rack. That is transport and motion waste.',
            },
            {
              do: 'Move the rack beside the rotary table',
              see: 'Nothing about the work changes, only where things sit. The same ten sections now take 3.5 minutes, and the crew walks a third as far.',
            },
            {
              do: 'Pile extra sections at the staging spot',
              see: 'Wendell stacks twice as many sections as needed. They block the walkway, a crew member trips on one, and nobody can tell which sections are already checked.',
            },
            {
              do: 'Compare to the takt of 4 minutes',
              ask: 'The rig needs ten sections every 4 minutes. Does the new layout (3.5 min) keep up?',
              replies: ['Yes: cycle time is under takt', 'No: it must match takt exactly', 'No: it must be twice as fast'],
              right: 0,
              why: 'A cycle time at or under takt keeps up with demand. At 3.5 minutes there is a half-minute of slack, which is healthy.',
            },
          ],
          record: 'In your own words: which cost more on the model, the work itself or the distance between the jobs?',
          after: 'Layout is a cheap fix. The best improvements often just move things closer.',
        },
      },
      {
        check: {
          ask: 'A factory builds 500 extra parts "in case" because the machine is already set up. Which waste is this?',
          replies: ['Waiting', 'Defects', 'Motion', 'Overproduction'],
          right: 3,
          why: 'Making more than is needed, or sooner than needed, is overproduction. It then causes inventory, transport and hidden defects.',
        },
      },
      {
        say: 'The cure is pull. Push builds to a forecast and shoves product forward. In a pull system, a station builds only when the next station asks.',
        board: {
          title: 'Push, pull, flow',
          lines: [
            'Push: built to forecast. Stock piles up in between.',
            'Pull: built when the next station signals (kanban card)',
            'One-piece flow: move one unit at a time, not a batch',
            '5S: sort, set in order, shine, standardize, sustain',
            'Little’s law again: lead time = WIP ÷ throughput',
          ],
        },
      },
      {
        check: {
          ask: 'A line holds 120 units of work in progress and finishes 30 units an hour. By Little’s law, what is the average lead time?',
          replies: ['0.25 hours', '4 hours', '90 hours', '150 hours'],
          right: 1,
          why: 'Lead time = WIP ÷ throughput = 120 ÷ 30 = 4 hours. To shorten lead time, cut the work in progress.',
        },
      },
      {
        note: {
          prompt: 'Think of a place where you work or study. Write three wastes you can see there, and one change that would remove one.',
          example: 'Transport: the printer is down the hall from my desk. Move it closer.',
        },
      },
      { pause: PAUSE },
      { say: 'Lines, models, stock and floors: the systems engineer’s kit. Wherever people or parts wait and move, these tools apply.' },
    ],
    recap: [
      'Pick the layout by volume and variety: process for varied work, product for steady volume, cells for part families, fixed position for big sites.',
      'Takt time is available time ÷ demand. A balanced line puts the work into stations whose cycle time is at or under takt.',
      'Minimum stations = total task time ÷ cycle time, rounded up. Efficiency = total task time ÷ (stations × cycle time).',
      'Lean removes the seven wastes. Overproduction is the worst, pull and one-piece flow cut it, and lead time = WIP ÷ throughput.',
    ],
    words: [
      { term: 'takt time', means: 'available time divided by demand: the pace at which customers want product' },
      { term: 'cycle time', means: 'the time a station or a line spends on one unit' },
      { term: 'line balancing', means: 'grouping tasks into stations so each fits within the cycle time' },
      { term: 'lean', means: 'a way of working that removes anything the customer would not pay for' },
      { term: 'kanban', means: 'a signal, often a card, that tells a station to make more' },
      { term: 'WIP', means: 'work in progress: units started but not yet finished' },
      { term: 'value stream', means: 'every step, with and without value, from raw material to the customer' },
    ],
    homework: {
      deed: 'Map a process you do every day and mark its wastes',
      how: 'Choose a routine with several steps, like making breakfast, doing laundry or getting ready for class. Write each step, how long it takes, and how long things wait in between. Add them up: what share of the total is real work? Mark each step that is one of the seven wastes (TIMWOOD), and sketch one change.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Customers arrive at a bakery counter at 18 an hour. One clerk can serve 24 an hour. What is the utilization, and is the queue stable?',
    replies: ['0.75, stable', '1.33, stable', '0.75, unstable', '6, unstable'],
    right: 0,
    why: 'ρ = λ ÷ μ = 18 ÷ 24 = 0.75. It is below 1, so the line does not grow without limit. 1.33 is the ratio inverted.',
  },
  {
    ask: 'A single-server queue goes from 80% to 95% utilization. What happens to the average number in the system?',
    replies: ['It rises slightly, from 4 to about 5', 'It roughly quintuples, from 4 to 19', 'It stays the same', 'It falls, since the server is busier'],
    right: 1,
    why: 'L = ρ ÷ (1 − ρ) gives 4 at ρ = 0.8 and 19 at ρ = 0.95. Lines grow sharply as utilization approaches 100%.',
  },
  {
    ask: 'A call center has 40 callers on hold or talking on average. Calls arrive at 2 per minute. What is the average time a caller spends in the system?',
    replies: ['80 minutes', '0.05 minutes', '38 minutes', '20 minutes'],
    right: 3,
    why: 'Little’s law: W = L ÷ λ = 40 ÷ 2 = 20 minutes. Multiplying instead gives the nonsense 80.',
  },
  {
    ask: 'In a discrete-event simulation the clock is at 15.0. The event list holds an arrival at 17.4, a departure at 16.1 and an arrival at 21.0. What is the clock after the next step?',
    replies: ['15.1', '17.4', '16.1', '21.0'],
    right: 2,
    why: 'The clock jumps to the earliest scheduled event, the departure at 16.1. Nothing is simulated in the quiet time before it.',
  },
  {
    ask: 'A simulation of a loading dock reports an average wait of 6 minutes from one run. What should you do before telling the manager?',
    replies: [
      'Report 6 minutes, since a computer ran it',
      'Run many replications, drop the warm-up, and report the mean with its spread',
      'Run it once more and take the larger answer',
      'Round up to 10 minutes to be safe',
    ],
    right: 1,
    why: 'One run is one random story. Many replications, with the empty start dropped, give an average and a spread you can defend.',
  },
  {
    ask: 'With α = 0.2, a last forecast of 48 and a last actual of 55, what is the next exponential smoothing forecast?',
    replies: ['49.4', '55', '51.5', '48'],
    right: 0,
    why: 'F = 0.2 × 55 + 0.8 × 48 = 11 + 38.4 = 49.4. The forecast moves only a fifth of the way toward the actual.',
  },
  {
    ask: 'A warehouse’s ordering cost per order doubles, with demand and holding cost unchanged. What happens to the EOQ?',
    replies: ['It halves', 'It doubles', 'It stays the same', 'It grows by about 41%'],
    right: 3,
    why: 'Q* = √(2DS ÷ H), so doubling S multiplies Q* by √2 ≈ 1.41. Costly orders mean fewer, bigger orders.',
  },
  {
    ask: 'A part is used at 30 per day, lead time is 4 days, and safety stock is 25. What is the reorder point?',
    replies: ['120', '25', '145', '30'],
    right: 2,
    why: 'Lead-time demand is 30 × 4 = 120. Add the 25 of safety stock: reorder at 145 units.',
  },
  {
    ask: 'An assembly line has 60 minutes of total task time and needs a 14-minute cycle time. What is the fewest stations?',
    replies: ['4', '5', '6', '3'],
    right: 1,
    why: '60 ÷ 14 = 4.29, which must round up to 5. Four stations could do only 56 minutes of work per cycle.',
  },
  {
    ask: 'A factory makes parts it does not yet need to keep machines busy, and the stock fills the aisles. Which fix goes after the cause?',
    replies: [
      'Pull, where a station builds only when the next one signals',
      'A bigger warehouse for the extra parts',
      'More workers to move parts faster',
      'A bigger forecast so the parts will be needed',
    ],
    right: 0,
    why: 'The cause is overproduction, pushing work forward regardless of need. Pull makes each station build only what the next one has asked for.',
  },
];
