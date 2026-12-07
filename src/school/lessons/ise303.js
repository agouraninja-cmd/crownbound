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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ise303-5',
    title: 'Many servers, pooled lines and peak hours',
    minutes: 13,
    goals: [
      'Compute utilization and capacity for a station with several servers',
      'Pick the number of servers that keeps utilization under a target',
      'Say when one shared line beats separate lines, and when it cannot',
    ],
    steps: [
      {
        say: 'Welcome to the practice units. In unit one you met λ, μ and ρ for one server. Real places have many. Today we use the same ideas on them.',
        board: {
          title: 'ISE 303 · Lesson 5: Many servers',
          lines: [
            'Utilization and capacity with c servers',
            'How many servers do we need?',
            'One shared line or one line each?',
            'Peak hours, and the slips people make',
          ],
        },
      },
      { say: 'With c identical servers working side by side, the arrival rate is split among them. Nothing else about utilization changes.' },
      {
        say: 'Copy this down. The rate μ is always for ONE server. The station’s total capacity is c times that.',
        board: {
          title: 'Utilization with c servers',
          lines: [
            'λ = arrivals per hour for the whole station',
            'μ = what ONE server finishes per hour',
            'Capacity = c × μ',
            'ρ = λ ÷ (c × μ). Need ρ < 1, and in practice well under.',
            'Example: λ = 48, c = 4, μ = 15 → ρ = 48 ÷ 60 = 0.8',
          ],
        },
      },
      { say: 'The commonest slip is to use the whole station’s rate as μ and then divide by c again. Always ask: is this rate for one server or for all of them?' },
      { say: 'Where does μ come from? Time real jobs with a watch. If a job takes 5 minutes on average, one server finishes 60 ÷ 5 = 12 an hour.' },
      {
        check: {
          ask: 'A lube bay has 3 mechanics who each finish 4 oil changes an hour. Cars arrive at 9 an hour. What is the utilization?',
          replies: ['0.75', '2.25', '0.33', '0.75 only if one mechanic is on'],
          right: 0,
          why: 'Capacity is 3 × 4 = 12 an hour, so ρ = 9 ÷ 12 = 0.75. The 2.25 forgets that there are three servers.',
        },
      },
      {
        say: 'Now staffing: how many servers? Take the smallest number that keeps ρ under your target. For variable work, 80 to 85 percent is a common ceiling.',
        board: {
          title: 'How many servers?',
          lines: [
            'c ≥ λ ÷ (μ × target ρ), rounded UP',
            'λ = 40, μ = 10: four servers give ρ = 1.0. Never settles.',
            'Five servers: ρ = 0.8. Six: ρ = 0.67.',
            'Each extra server costs wages; each missing one costs waits',
            'Pick the target from the cost of waiting, not habit',
          ],
        },
      },
      {
        solve: {
          title: 'Utilization of a station',
          prompt: 'A clinic desk has 3 clerks. Each checks in 12 patients an hour. Patients arrive at 30 an hour. What is the utilization ρ, as a decimal?',
          answer: 0.833,
          tolerance: 0.005,
          hints: [
            'Capacity of the desk is c × μ = 3 × 12 patients an hour.',
            'ρ = 30 ÷ 36.',
          ],
          solution: 'Capacity = 3 × 12 = 36 per hour. ρ = λ ÷ capacity = 30 ÷ 36 = 0.833, or 83%.',
          after: 'Eighty-three percent: right at the edge of comfortable.',
        },
      },
      {
        solve: {
          title: 'How many servers?',
          prompt: 'Trucks arrive at a scale house at λ = 50 an hour. Each weighing takes one scale μ = 12 trucks an hour. You want ρ at or under 0.8. How many scales do you need?',
          answer: 6,
          hints: [
            'Divide: 50 ÷ (12 × 0.8). Do not round yet.',
            '50 ÷ 9.6 = 5.2. You cannot buy 0.2 of a scale, and rounding down breaks the target.',
          ],
          solution: '50 ÷ (12 × 0.8) = 50 ÷ 9.6 = 5.2, rounded up to 6. Check: five scales give ρ = 50 ÷ 60 = 0.83, too high. Six give 0.69.',
          after: 'Six. Always round up, then check the result.',
        },
      },
      { say: 'A good habit: compute ρ for the number you chose and for one fewer. If one fewer breaks your target, you know your choice is the smallest that works.' },
      { say: 'Now a design choice. Two clerks can each have their own line, or one shared line can feed both. The shared line wins, and the numbers show how much.' },
      {
        say: 'Each clerk serves 5 an hour. Customers arrive at 8 an hour in all. Compare the designs. These results come from the standard queue formulas.',
        board: {
          title: 'Two lines or one?',
          lines: [
            'Two lines: each clerk sees λ = 4, μ = 5, ρ = 0.8',
            '   wait in line 48 min, total time 60 min',
            'One shared line, two clerks: λ = 8, ρ = 0.8',
            '   wait in line 21 min, total time 33 min',
            'Same staff, same demand. Waiting less than half.',
          ],
        },
      },
      {
        lab: {
          title: 'Two lines against one',
          at: 0,
          intro: 'Come to the demonstration table. Luz has two clerks’ trays and a pile of customer chips. We will run both designs on the same arrivals.',
          steps: [
            {
              do: 'Run two separate lines',
              see: 'Chips are dealt alternately to clerk A and clerk B. A hits a long job and her line grows to four. B finishes early and sits idle with nobody in her line.',
            },
            {
              do: 'Merge into one shared line',
              see: 'The same chips now wait in one line, and whichever clerk is free takes the next. B takes over while A is stuck. The longest line is two, and nobody sits idle while someone waits.',
            },
            {
              do: 'Ask why pooling helped',
              ask: 'Both designs had the same staff and the same arrivals. Why did the shared line do better?',
              replies: [
                'Idle capacity in one lane could no longer sit beside a waiting customer',
                'The clerks worked faster when watched',
                'Shared lines are shorter by law',
              ],
              right: 0,
              why: 'With separate lines, one clerk can be idle while a customer waits at the other. A shared line never lets that happen, so the spare capacity is used.',
            },
            {
              do: 'Give clerk A a special skill',
              see: 'Only A can handle returns, and only B can handle sales. Chips must now wait for a particular clerk. The shared line breaks up into two again.',
            },
          ],
          record: 'In your own words: name one place where you could not pool the lines, and say why.',
          after: 'Pool when servers are alike and interchangeable. Where they are not, you give up some of the gain.',
        },
      },
      { say: 'Banks, airports and many pharmacies use one winding line for this reason. The line looks longer, but the wait is shorter and fairer.' },
      {
        check: {
          ask: 'Which of these situations is the BEST fit for one shared line?',
          replies: [
            'Four identical tellers at a bank branch',
            'A surgeon, an anesthesiologist and a nurse in sequence',
            'Two cashiers, one of whom speaks a language the other does not',
            'A mine’s two shafts, each fixed in place',
          ],
          right: 0,
          why: 'Pooling needs servers who can serve anyone and take the next in line. Identical tellers qualify. The others are chains or are not interchangeable.',
        },
      },
      {
        say: 'One more trap: averages hide peaks. A station can look fine over the day and still fall over at noon. Always check ρ hour by hour.',
        board: {
          title: 'Four slips to watch for',
          lines: [
            '1. μ used for the whole station instead of one server',
            '2. Rounding the number of servers down',
            '3. Using the daily average when demand peaks',
            '4. Mixed units: arrivals per day, service per hour',
            'Fix: write the unit beside every number first',
          ],
        },
      },
      {
        check: {
          ask: 'A station averages 20 arrivals an hour all day, but at noon 40 an hour arrive. The server finishes 30 an hour. What happens at noon?',
          replies: [
            'Nothing: the daily ρ is 0.67',
            'ρ is 1.33 for that hour, so the line grows until the rush ends',
            'The server speeds up to keep pace',
            'The queue disappears after one hour',
          ],
          right: 1,
          why: 'At noon ρ = 40 ÷ 30 = 1.33, above 1, so the line grows all hour and does not clear at once after. The daily average of 0.67 hid it.',
        },
      },
      { say: 'The fix for a peak is rarely more staff all day. Staff the hour that hurts: a rush-hour helper, split shifts, or a second register that opens at noon.' },
      {
        solve: {
          title: 'A chain with parallel machines',
          prompt: 'A shop cuts, welds and paints. Cutting: 3 machines at 14 parts an hour each. Welding: 2 stations at 20 an hour each. Painting: 1 booth at 45 an hour. What is the output of the shop, in parts per hour?',
          answer: 40,
          hints: [
            'Find each step’s capacity: machines × rate each.',
            'Cutting 42, welding 40, painting 45. The chain runs at its smallest.',
          ],
          solution: 'Cutting 3 × 14 = 42. Welding 2 × 20 = 40. Painting 45. The smallest is welding, so the shop makes 40 parts an hour and welding is the bottleneck.',
          after: 'Forty. Welding is where an extra station would pay.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does one shared line for two servers give shorter waits than a separate line for each?',
          look: ['idle', 'free', 'next', 'share', 'pool', 'spare'],
          model: 'With separate lines, a server can sit idle while a customer waits in the other line. One shared line sends each customer to whichever server frees up first, so no spare capacity is wasted.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Before you walk away from any staffing number, run three checks: units, ρ for the peak hour, and whether the servers are really interchangeable.' },
    ],
    recap: [
      'With c servers, capacity is c × μ and ρ = λ ÷ (c × μ). The rate μ belongs to one server.',
      'The number of servers is λ ÷ (μ × target ρ), rounded up, then checked. Eighty to eighty-five percent is a common ceiling.',
      'One shared line beats separate lines when servers are interchangeable, because idle capacity never sits beside a waiting customer.',
      'Check ρ hour by hour: a daily average can hide a peak where ρ passes 1.',
    ],
    words: [
      { term: 'capacity', means: 'the most a station can finish per unit of time: servers times the rate of one' },
      { term: 'pooling', means: 'serving everyone from one shared line instead of a separate line for each server' },
      { term: 'target utilization', means: 'the busiest you are willing to let a server get, such as 80%' },
      { term: 'peak hour', means: 'the stretch with the most arrivals, where waits are worst' },
      { term: 'interchangeable', means: 'able to serve any customer, so any free server can take the next one' },
    ],
    homework: {
      deed: 'Find the utilization of a real station by the hour',
      how: '1. Pick a place with a few servers you can watch: a coffee counter, a dining-hall register, a help desk. 2. For three separate 10-minute stretches (such as early, middle and late in a busy period), count arrivals and how many servers are working. 3. Estimate μ for one server by timing four or five customers. 4. For each stretch compute λ per hour and ρ = λ ÷ (c × μ). 5. Write a table of the three results and one sentence: which stretch was closest to overloaded? Count people, not names, and stay out of the way.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ise303-6',
    title: 'A simulation in a spreadsheet, checked',
    minutes: 14,
    goals: [
      'Build the columns of a one-server simulation in a spreadsheet',
      'Draw random gaps and service times with RAND and LN',
      'Replicate, report an average with its spread, and sanity-check it',
    ],
    steps: [
      {
        say: 'In unit one you moved a clock by hand. Today a spreadsheet does the clock for you, and the rest of the hour is about not fooling yourself with it.',
        board: {
          title: 'ISE 303 · Lesson 6: Simulating in a sheet',
          lines: [
            'The columns of a one-server simulation',
            'Random gaps and service times',
            'Replications and a spread',
            'Checking against a formula',
          ],
        },
      },
      { say: 'A spreadsheet is the most common simulation tool there is. Excel and Google Sheets both work. One row per customer; each row looks at the one above.' },
      {
        say: 'Here are the columns and the row 2 formulas. The key is MAX: a customer starts when they have arrived and the server is free, whichever is later.',
        board: {
          title: 'One row per customer',
          lines: [
            'A gap · B arrival · C service · D start · E wait · F end',
            'B2: =B1+A2     arrival = last arrival + gap',
            'D2: =MAX(B2,F1)     start: arrived AND server free',
            'E2: =D2-B2     wait in line',
            'F2: =D2+C2     end of service',
          ],
        },
      },
      { say: 'Make row 1 special: put 0 in its arrival and end cells, so row 2’s formulas have something to look at. Row 1 is not a customer.' },
      {
        solve: {
          title: 'Fill in five rows',
          prompt: 'Gaps between arrivals are 2, 1, 3, 1, 2 minutes after time 0. Service times are 3, 2, 2, 3, 1 minutes. One server, first come first served. What is the average wait in line?',
          answer: 1.6,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Arrivals: 2, 3, 6, 7, 9. Customer 1 starts at 2 and ends at 5.',
            'Customer 2 starts at 5 (waits 2), ends 7. Customer 3 starts 7 (waits 1), ends 9. Customer 4 starts 9 (waits 2), ends 12. Customer 5 starts 12 (waits 3).',
          ],
          solution: 'Arrivals 2, 3, 6, 7, 9. Starts 2, 5, 7, 9, 12. Waits 0, 2, 1, 2, 3. Total 8, and 8 ÷ 5 = 1.6 minutes.',
          after: 'One point six. A thousand rows are the same rule repeated.',
        },
      },
      { say: 'Check by eye: every start is at or after its arrival, and no two services overlap. If one does, a MAX is wrong somewhere.' },
      { say: 'Real gaps and service times are not fixed. We draw them at random, using the exponential rule from unit one. In a sheet it is one short formula.' },
      {
        say: 'RAND gives a number between 0 and 1. LN is the natural log. Together they turn it into a gap with the mean you choose.',
        board: {
          title: 'Random times in a sheet',
          lines: [
            'Mean gap 4 minutes: A2: =-4*LN(RAND())',
            'Mean service 3 minutes: C2: =-3*LN(RAND())',
            'Fill both columns down 500 rows',
            'Average wait: =AVERAGE(E2:E501)',
            'Every recalculation is a new run (F9 in Excel)',
          ],
        },
      },
      { say: 'Draw gaps and service times in separate columns, each with its own RAND. One random number for both would make big gaps and long jobs come together.' },
      {
        check: {
          ask: 'Which formula draws random service times with a mean of 6 minutes?',
          replies: ['=6*RAND()', '=-6*LN(RAND())', '=LN(6)*RAND()', '=-LN(6)/RAND()'],
          right: 1,
          why: 'The rule is −mean × ln(U). RAND stands in for U. The first formula gives times from 0 to 6, with the wrong mean and shape.',
        },
      },
      { say: 'Now the traps. A new sheet starts with an empty system, so the first customers wait little. That is not typical, so drop the first stretch.' },
      { say: 'One more trap: to compare two designs, keep the same random draws. Paste the random columns as values, then change only the thing you test.' },
      {
        lab: {
          title: 'Five runs and a warm-up',
          at: 0,
          intro: 'Come to the demonstration table. Luz has run the same sheet five times. We will read the results before we believe them.',
          steps: [
            {
              do: 'Read the five averages',
              see: 'Five runs of the same model give average waits of 14, 18, 11, 16 and 21 minutes. Same model, same settings, five different answers.',
            },
            {
              do: 'Choose a summary',
              ask: 'The manager asks for one number. What is the most honest way to answer?',
              replies: [
                'The average of the runs, with a range around it',
                'The lowest run, so the plan looks good',
                'The first run, since it came first',
              ],
              right: 0,
              why: 'Runs are random. The average of many runs is steadier than any one, and the range tells the manager how far to trust it.',
            },
            {
              do: 'Look at waits by customer number',
              see: 'Customers 1 to 20 wait about 4 minutes on average. After customer 100 the waits are near 16. The line has to build up before it looks like real life.',
            },
            {
              do: 'Decide what to drop',
              ask: 'Why do you drop the first 50 customers from the average?',
              replies: [
                'The system starts empty, which is not typical',
                'Early customers matter less',
                'The sheet makes errors at first',
              ],
              right: 0,
              why: 'A real busy period starts with people already waiting. An empty start makes the early waits too short, so the early rows bias the average down.',
            },
          ],
          record: 'In your own words: what are the two reasons one run of a simulation is not enough?',
          after: 'Random runs, and an empty start. Replicate, and drop the warm-up.',
        },
      },
      {
        solve: {
          title: 'How far to trust it',
          prompt: 'Five runs gave average waits of 14, 18, 11, 16 and 21 minutes. Their mean is 16 and their standard deviation is 3.81. The 95% half-width is `t × s ÷ √n`, with t = 2.776 for five runs. What is the half-width?',
          answer: 4.73,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'The square root of 5 is 2.236. Divide 3.81 by it.',
            '3.81 ÷ 2.236 = 1.704. Multiply by 2.776.',
          ],
          solution: '√5 = 2.236. 3.81 ÷ 2.236 = 1.704. 2.776 × 1.704 = 4.73 minutes. The report says 16 minutes, plus or minus about 4.7.',
          after: 'Sixteen, give or take five. That is an honest report.',
        },
      },
      { say: 'More runs shrink the range, but slowly: it goes as one over the square root of n, so four times as many runs only halve it.' },
      {
        check: {
          ask: 'A report says "average wait 16 ± 4.7 minutes". What does it tell the manager?',
          replies: [
            'Every customer will wait between 11 and 21 minutes',
            'The true average is likely between about 11 and 21 minutes',
            'The simulation is wrong by 4.7 minutes',
            'The wait will be exactly 16 minutes',
          ],
          right: 1,
          why: 'The range is about the average, not about each customer. Some customers wait far more or far less. It also says more runs would narrow the range.',
        },
      },
      {
        say: 'Last, a sanity check. For simple cases a formula gives the answer, so use it to test your sheet before you trust it on a hard case.',
        board: {
          title: 'Check the sheet against a formula',
          lines: [
            'Gap mean 5 min, service mean 4 min → λ = 12/h, μ = 15/h',
            'ρ = 12 ÷ 15 = 0.8',
            'Wq = ρ ÷ (μ − λ) = 0.8 ÷ 3 = 0.267 h = 16 min',
            'Sheet should land near 16 min after warm-up',
            'Far off? Hunt for the bug before anything else',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet for that same system keeps giving about 7 minutes. What is the right move?',
          replies: [
            'Trust it: a sheet is more accurate than a formula',
            'Add 9 minutes to every answer',
            'Assume the formula is wrong',
            'Suspect a bug: check the gap and service means and the MAX formula',
          ],
          right: 3,
          why: 'The formula is exact for this simple case, so a gap this big means the sheet has an error, often a wrong mean or a missing MAX. Fix it before using it on harder cases.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you know a spreadsheet simulation is right before you use it to answer a real question?',
          look: ['formula', 'check', 'known', 'replicat', 'observed', 'compare'],
          model: 'Test it on a simple case that has an exact formula, and see that it lands close. Run many replications, drop the warm-up, and compare to what you observed in the real system.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A model you never checked is a story. A model you checked against a formula and against real numbers is evidence.' },
    ],
    recap: [
      'A one-server simulation is one row per customer: arrival, start = MAX(arrival, last end), wait, end.',
      'Random gaps and service times come from =-mean*LN(RAND()). Every recalculation is a new run.',
      'Replicate, drop the warm-up, and report the average with its spread, such as t × s ÷ √n.',
      'Test the sheet on a case with an exact formula first. A big difference means a bug.',
    ],
    words: [
      { term: 'replication', means: 'one complete run of the model; you make many and average them' },
      { term: 'half-width', means: 'how far a confidence interval reaches either side of the average' },
      { term: 'sanity check', means: 'testing a model on a simple case whose answer you already know' },
      { term: 'RAND', means: 'a spreadsheet function that returns a new random number between 0 and 1' },
      { term: 'bias', means: 'a steady error in one direction, such as an empty start making waits too short' },
    ],
    homework: {
      deed: 'Build a 200-row one-server simulation in a spreadsheet',
      how: '1. Open Google Sheets or Excel. 2. Make the six columns from class: gap, arrival, service, start, wait, end, with row 2 formulas copied down 200 rows. 3. Use a mean gap of 5 minutes and a mean service of 4 minutes, drawn with =-mean*LN(RAND()). 4. Average the waits from row 52 down to drop the warm-up. 5. Recalculate ten times, writing down each average, and report the mean and the range. Compare it to the formula value of 16 minutes; short runs usually land a bit lower, because the line has little time to build up.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ise303-7',
    title: 'Forecast error, service levels and stock',
    minutes: 14,
    goals: [
      'Measure forecast error with bias, MAD and a tracking signal',
      'Get the holding cost, the EOQ and its total cost right on real numbers',
      'Set a reorder point for a chosen service level',
    ],
    steps: [
      {
        say: 'In unit one you learned to forecast and to size an order. Today you will check those numbers and get them right on messy, realistic data.',
        board: {
          title: 'ISE 303 · Lesson 7: Forecast error and stock',
          lines: [
            'Bias, MAD and the tracking signal',
            'Data that lies: sales are not demand',
            'Holding cost as a rate, and the EOQ',
            'Service levels and the reorder point',
          ],
        },
      },
      { say: 'A forecast with no error figure is a guess. There are three simple measures. Each answers a different question.' },
      {
        say: 'Take four weeks. Error is actual minus forecast. Bias is the average error, so it shows direction. MAD ignores direction and shows size.',
        board: {
          title: 'Measuring forecast error',
          lines: [
            'Actual:   100  110   95  120',
            'Forecast: 105  100  100  110',
            'Error (A − F):  −5  +10  −5  +10',
            'Bias = average error = +10 ÷ 4 = +2.5',
            'MAD = average |error| = 30 ÷ 4 = 7.5',
          ],
        },
      },
      { say: 'Remember unit one: a big smoothing α chases noise. To choose α, try a few values on past data and keep the one with the smallest MAD.' },
      {
        solve: {
          title: 'MAD on fresh numbers',
          prompt: 'Actual demand for four weeks was 50, 58, 44, 60. The forecasts were 52, 50, 50, 54. What is the MAD, the average size of the errors, ignoring sign?',
          answer: 5.5,
          tolerance: 0.05,
          unit: 'units',
          hints: [
            'Errors, actual minus forecast: −2, +8, −6, +6.',
            'Drop the signs: 2, 8, 6, 6. Add them and divide by 4.',
          ],
          solution: 'Errors: −2, +8, −6, +6. Absolute values: 2, 8, 6, 6. Sum 22. 22 ÷ 4 = 5.5 units.',
          after: 'Five and a half units a week. That is how wrong this forecast usually is.',
        },
      },
      {
        check: {
          ask: 'A forecast is below the actual by about 10 every week. Which measure shows that steady direction best?',
          replies: ['MAD', 'Bias (the average signed error)', 'The size of the biggest error', 'The EOQ'],
          right: 1,
          why: 'Bias keeps the sign, so steady misses in one direction add up. MAD ignores direction and cannot tell steady under-forecasting from random swings.',
        },
      },
      {
        say: 'To catch drift, add errors up over time. The tracking signal is that running total divided by MAD. Many firms look into it past about plus or minus 4.',
        board: {
          title: 'Tracking signal',
          lines: [
            'Tracking signal = running sum of errors ÷ MAD',
            'Near 0: errors cancel, the forecast is not drifting',
            'Beyond about ±4 (a common rule): review the method',
            'All errors one way pushes it out quickly',
            'The limit is a judgment call: use your firm’s rule',
          ],
        },
      },
      {
        solve: {
          title: 'Tracking signal',
          prompt: 'Errors (actual minus forecast) over six weeks: +6, +8, +4, +9, +7, +10. Their sum is 44 and their MAD is 44 ÷ 6. What is the tracking signal, the sum of errors divided by MAD?',
          answer: 6,
          hints: [
            'All six errors are positive, so the sum of errors and the sum of absolute errors are the same, 44.',
            'MAD = 44 ÷ 6 = 7.33. Divide the sum, 44, by 7.33.',
          ],
          solution: 'Sum of errors = 44. MAD = 44 ÷ 6 = 7.33. Tracking signal = 44 ÷ 7.33 = 6. That is beyond ±4, so the forecast is running low every week and needs review.',
          after: 'Six: a clear alarm. The forecast is biased low.',
        },
      },
      { say: 'Watch what you feed the forecast. Sales are not demand. If you ran out of an item on Tuesday, sales stop, but customers still wanted it.' },
      { say: 'Likewise a one-time bulk order, a promotion, or a strike will distort a moving average for weeks. Flag those weeks in the data, not in your head.' },
      {
        say: 'On to stock. Holding cost per unit is usually a rate times its cost. The rate covers tied-up money, space, insurance and things going out of date.',
        board: {
          title: 'Holding cost as a rate',
          lines: [
            'H = holding rate × unit cost, per year',
            'Rates of 20–30% a year are common; use your firm’s own',
            'Unit cost $40, rate 25% → H = $10 per unit per year',
            'EOQ = √(2DS ÷ H): D, S and H all per YEAR',
            'Mixed units (D per year, H per month) give nonsense',
          ],
        },
      },
      {
        solve: {
          title: 'EOQ from a holding rate',
          prompt: 'A shop uses D = 2,000 hinges a year. Each costs $40. Holding costs 25% of unit cost a year. Placing an order costs $25. What is the EOQ, using `√(2DS ÷ H)`?',
          answer: 100,
          tolerance: 1,
          unit: 'hinges',
          hints: [
            'First H = 0.25 × $40 = $10 per hinge per year.',
            '2 × 2,000 × 25 = 100,000. Divide by 10, then take the square root.',
          ],
          solution: 'H = 0.25 × 40 = $10. 2DS = 2 × 2,000 × 25 = 100,000. 100,000 ÷ 10 = 10,000. √10,000 = 100 hinges per order.',
          after: 'One hundred, twenty orders a year.',
        },
      },
      {
        say: 'Total yearly cost is ordering plus holding. Orders a year are D ÷ Q at S each. Average stock is Q ÷ 2 at H each. The curve is shallow near the best Q.',
        board: {
          title: 'Total cost of an order size',
          lines: [
            'Total = D × S ÷ Q  +  H × Q ÷ 2',
            'D = 1,200 · S = $50 · H = $6',
            'Q = 141 (the EOQ): 425 + 423 ≈ $848',
            'Q = 100: 600 + 300 = $900',
            'Missing the EOQ by a third costs only about 6%',
          ],
        },
      },
      { say: 'That is why buyers may round to a pack size or a pallet without guilt, as long as they stay near the EOQ. The curve is flat there.' },
      {
        solve: {
          title: 'Cost of a bigger order',
          prompt: 'With D = 1,200, S = $50 and H = $6, the purchasing office orders Q = 200 at a time. What is the total yearly cost of ordering plus holding, in dollars?',
          answer: 900,
          unit: 'dollars',
          hints: [
            'Orders a year: 1,200 ÷ 200 = 6. Ordering cost = 6 × $50.',
            'Average stock is 200 ÷ 2 = 100 units, held at $6 each. Add the two costs.',
          ],
          solution: 'Ordering: 1,200 ÷ 200 = 6 orders × $50 = $300. Holding: 100 average units × $6 = $600. Total $900, about 6% above the best, $848.',
          after: 'Nine hundred. Close to the best: the bottom of the curve is flat.',
        },
      },
      {
        say: 'Now service level: the chance of not running out in a lead time. Each step up needs more safety stock, and the last steps are expensive.',
        board: {
          title: 'Service level and z',
          lines: [
            '90% → z = 1.28    95% → z = 1.645    99% → z = 2.33',
            'Safety stock = z × σ(daily) × √(lead time days)',
            'Reorder point = daily mean × lead time + safety stock',
            'Going 95% → 99% raises safety stock by 41%',
            'Ask what a stock-out really costs before picking',
          ],
        },
      },
      { say: 'Define the service level with your manager. Here it means the chance of no stock-out in one lead time, which is not the same as filling 95% of units.' },
      {
        solve: {
          title: 'Reorder point for 90%',
          prompt: 'Daily demand has a mean of 30 and a standard deviation of 6. Lead time is 4 days. For a 90% service level (z = 1.28), what is the reorder point? Safety stock = z × σ × √L.',
          answer: 135.4,
          tolerance: 0.5,
          unit: 'units',
          hints: [
            'Demand over the lead time: 30 × 4 = 120. Spread over 4 days: 6 × √4 = 12.',
            'Safety stock = 1.28 × 12 = 15.4. Add it to 120.',
          ],
          solution: 'Lead-time demand = 30 × 4 = 120. σ over 4 days = 6 × 2 = 12. Safety stock = 1.28 × 12 = 15.4. Reorder point = 120 + 15.4 = 135.4, so order when stock reaches about 135.',
          after: 'About 135. For 95% it would be 140.',
        },
      },
      {
        check: {
          ask: 'Safety stock for a 95% service level is 20 units. About how much is needed for 99%? (z is 1.645 and 2.33.)',
          replies: ['21', '28', '40', '99'],
          right: 1,
          why: 'Safety stock scales with z: 20 × 2.33 ÷ 1.645 is about 28. The last few percent of service cost far more than the first, so pick the level deliberately.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why not simply choose a 99.9% service level for everything?',
          look: ['cost', 'safety', 'stock', 'tied', 'diminishing', 'expensive'],
          model: 'Each bit more protection needs a growing pile of safety stock, which costs money to hold and can go out of date. The right level depends on what a stock-out really costs.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Measure the error, clean the data, keep the units straight, and choose the service level on purpose. That is the whole discipline of stock.' },
    ],
    recap: [
      'Bias shows the direction of forecast error, MAD its size, and the tracking signal (sum of errors ÷ MAD) flags drift. Many firms look past ±4.',
      'Sales are not demand when you run out, and one-off orders distort a forecast. Flag them in the data.',
      'H is a yearly rate times unit cost; D, S and H must all be per year. Total cost at order size Q is DS ÷ Q + HQ ÷ 2, and it is flat near the EOQ.',
      'Reorder point = lead-time demand + z × σ × √L. Higher service levels cost sharply more safety stock.',
    ],
    words: [
      { term: 'bias', means: 'the average signed forecast error; it shows a steady lean one way' },
      { term: 'MAD', means: 'mean absolute deviation: the average size of the forecast errors, ignoring sign' },
      { term: 'tracking signal', means: 'the running sum of errors divided by MAD, used to spot a drifting forecast' },
      { term: 'service level', means: 'the chance of not running out of stock during a lead time' },
      { term: 'z value', means: 'the number that turns a service level into safety stock, such as 1.645 for 95%' },
      { term: 'stock-out', means: 'running out of an item when a customer wants it' },
    ],
    homework: {
      deed: 'Track a real forecast against actuals for six periods',
      how: '1. Choose something you can count weekly: your grocery spending, miles walked, texts sent, or cups of coffee. 2. Write down this week’s forecast before the week starts, for six weeks in a row (use last week’s number or a 3-week average). 3. Record the actual at week’s end. 4. In a sheet compute each error, then bias, MAD and the tracking signal. 5. Write two sentences: is the forecast biased, and what would you change?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ise303-8',
    title: 'Line balance, OEE and lead time on real numbers',
    minutes: 14,
    goals: [
      'Balance a line with task order rules and compute its efficiency',
      'Compute overall equipment effectiveness from three losses',
      'Use the constraint steps and Little’s law to size work in progress',
    ],
    steps: [
      {
        say: 'In unit one you counted the fewest stations for a line. Real tasks have an order, though: no wheel before the axle. Today we respect that.',
        board: {
          title: 'ISE 303 · Lesson 8: Balance, OEE, lead time',
          lines: [
            'Balancing with precedence rules',
            'Equipment effectiveness (OEE)',
            'Finding and moving the constraint',
            'Lead time from work in progress',
          ],
        },
      },
      {
        say: 'Here is a small product with seven tasks. The cycle time is 10 minutes. The arrows say which tasks must be done first.',
        board: {
          title: 'Tasks, minutes, and what comes first',
          lines: [
            'A 5 (first) · B 3 (after A) · C 4 (after A)',
            'D 6 (after B and C) · E 2 (after D) · F 4 (after D)',
            'G 3 (after E and F)',
            'Total 27 minutes · cycle time 10 → at least 3 stations',
          ],
        },
      },
      { say: 'A simple rule: fill station 1 with tasks whose predecessors are done, taking the longest one that still fits. When none fits, open the next station.' },
      {
        say: 'Follow it. Station 1 takes A and then C, the longer of B and C. B no longer fits. Station 2 takes B, then D. Station 3 takes F, E and G.',
        board: {
          title: 'The result',
          lines: [
            'Station 1: A + C = 9 min',
            'Station 2: B + D = 9 min',
            'Station 3: F + E + G = 9 min',
            'Each station has 1 minute of idle time',
            'Efficiency = 27 ÷ (3 × 10)',
          ],
        },
      },
      { say: 'Look at what the rule did not do: it never looked ahead. It found a good balance, not a proven best one. Planners try a few rules and keep the best.' },
      {
        solve: {
          title: 'Efficiency of the balance',
          prompt: 'Three stations, each with a 10-minute cycle time, do 27 minutes of work between them. What is the efficiency of the line, as a percent? Efficiency = total task time ÷ (stations × cycle time).',
          answer: 90,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Total task time is 27. Stations times cycle time is 3 × 10.',
            '27 ÷ 30.',
          ],
          solution: '27 ÷ (3 × 10) = 27 ÷ 30 = 0.90, or 90%. The other 10% is the one idle minute at each station.',
          after: 'Ninety percent. Good for a line with an order to respect.',
        },
      },
      { say: 'The lower bound, total time divided by cycle time, is not always reachable. The order of the tasks can force more stations. Watch.' },
      {
        solve: {
          title: 'When the bound is not enough',
          prompt: 'Same tasks, total 27 minutes, but now the cycle time is 14. The lower bound is 27 ÷ 14, rounded up, which is 2. Task order allows these sets for station 1: A+B+C = 12 at most (D would make 18). Can two stations do it? Give the fewest stations that really work.',
          answer: 3,
          hints: [
            'Station 1 can hold at most 12 minutes (A, B, C), because adding D makes 18, over 14.',
            'That leaves 15 minutes of work for station 2, more than 14. So a third station is needed.',
          ],
          solution: 'Station 1 can hold A, B and C at most (12 minutes). That leaves D, E, F, G = 15 minutes, over the 14-minute limit for station 2. So 3 stations are needed, even though 27 ÷ 14 rounds up to 2.',
          after: 'Three. The simple bound is a floor, not a promise.',
        },
      },
      {
        check: {
          ask: 'Station 1 so far holds A and C. Task D needs both B and C done first. Can D go into station 1 next?',
          replies: [
            'Yes: C is already there',
            'Yes: it is the longest task left',
            'No: B is not done yet, so D is not available',
            'No: a station may hold only two tasks',
          ],
          right: 2,
          why: 'A task is available only when all its predecessors are done. B is not, so D has to wait. Only B can go in next.',
        },
      },
      { say: 'A machine being busy tells you little. Ask instead what it made, how fast, and how well. Those three questions are the heart of OEE.' },
      {
        say: 'A machine is not always making good parts at full speed. OEE splits the lost time into three kinds, and multiplies the shares kept.',
        board: {
          title: 'Overall equipment effectiveness (OEE)',
          lines: [
            'Availability = run time ÷ planned time',
            'Performance = (ideal cycle × parts made) ÷ run time',
            'Quality = good parts ÷ parts made',
            'OEE = availability × performance × quality',
            'Stops, slow running and scrap: one loss each',
          ],
        },
      },
      {
        solve: {
          title: 'OEE of one machine',
          prompt: 'A shift is planned for 480 minutes with 60 minutes of stops. The ideal time is 0.5 minute a part. The machine made 700 parts, 665 of them good. What is the OEE, as a percent? (Availability 87.5%, performance 83.3%, quality 95%.)',
          answer: 69.3,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Check the three shares: 420 ÷ 480; (0.5 × 700) ÷ 420; 665 ÷ 700.',
            'Multiply 0.875 × 0.8333 × 0.95.',
          ],
          solution: 'Availability = 420 ÷ 480 = 0.875. Performance = 350 ÷ 420 = 0.833. Quality = 665 ÷ 700 = 0.95. OEE = 0.875 × 0.833 × 0.95 = 0.693, or 69.3%.',
          after: 'Sixty-nine percent. Many plants find theirs in the 60s to 80s.',
        },
      },
      {
        check: {
          ask: 'A machine runs the whole shift without stopping and makes no scrap, but it runs slower than its ideal speed. Which OEE share is low?',
          replies: ['Availability', 'Quality', 'Utilization of the building', 'Performance'],
          right: 3,
          why: 'Running below ideal speed is a performance loss. Stops hurt availability and scrap hurts quality. OEE shows which loss to attack first.',
        },
      },
      {
        say: 'To improve a system, use the constraint steps. They keep you from spending money where it does not help.',
        board: {
          title: 'Five steps for the constraint',
          lines: [
            '1. Identify the bottleneck',
            '2. Exploit it: never let it idle or make scrap',
            '3. Subordinate: others work to its pace',
            '4. Elevate it: add capacity if still short',
            '5. Repeat: the bottleneck has moved',
          ],
        },
      },
      { say: 'Step 2 is cheap: no stops at the bottleneck, a spare tool beside it, and inspection before it so it never works on a part that is already scrap.' },
      {
        lab: {
          title: 'Moving the bottleneck',
          at: 2,
          intro: 'Come over to the drill model. Wendell has three pipe-handling steps in a row, and one of them holds up the rest.',
          steps: [
            {
              do: 'Time the three steps',
              see: 'Racking takes 2 minutes a joint, making up takes 3 minutes, running in takes 2.5 minutes. Joints pile up in front of the make-up step, and the third crew waits.',
            },
            {
              do: 'Pick the constraint',
              ask: 'Which step is the bottleneck?',
              replies: ['Racking, at 2 minutes', 'Making up, at 3 minutes', 'Running in, at 2.5 minutes'],
              right: 1,
              why: 'The slowest step sets the pace. Making up at 3 minutes a joint is the longest, so the joints pile up before it.',
            },
            {
              do: 'Add a helper to the make-up step',
              see: 'Making up now takes 2 minutes a joint. The pile in front of it vanishes. But now the running-in crew at 2.5 minutes is the slowest step, and joints begin to stack there.',
            },
            {
              do: 'Check the new output',
              ask: 'What limits output now, and how fast does each joint go through?',
              replies: [
                'Running in, one joint every 2.5 minutes',
                'Making up, one joint every 2 minutes',
                'Racking, one joint every 2 minutes',
              ],
              right: 0,
              why: 'The bottleneck moved to the next slowest step. Output went from one joint per 3 minutes to one per 2.5, a real gain, but not the full gain the helper seemed to promise.',
            },
          ],
          record: 'In your own words: why did fixing the bottleneck not make the whole line twice as fast?',
          after: 'The constraint moves. Fix one, find the next. That is the fifth step.',
        },
      },
      { say: 'A wise manager protects the bottleneck from stops: an hour lost there is an hour lost for the whole plant, but an hour lost elsewhere is often free.' },
      { say: 'Last, work in progress. Little’s law links three things you can count: lead time, throughput and WIP. Know two, and you know the third.' },
      {
        solve: {
          title: 'WIP from lead time',
          prompt: 'A line finishes 20 units a day. Orders take 6 days on average from start to finish. By Little’s law, how many units are in progress on average? WIP = throughput × lead time.',
          answer: 120,
          unit: 'units',
          hints: [
            'WIP = throughput × lead time. Use days for both.',
            '20 per day × 6 days.',
          ],
          solution: 'WIP = 20 units per day × 6 days = 120 units. To cut lead time to 3 days at the same output, you would need to cut the WIP to 60.',
          after: 'One hundred twenty. Lead time falls only when WIP does.',
        },
      },
      {
        note: {
          prompt: 'Think of a process you know. Write its slowest step, its cycle time, and one thing that must happen before it can start.',
          example: 'Slowest: oven, 20 minutes. Dough has to be shaped before it can start.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Balance with the order in mind, count the three losses, move the constraint on purpose. Next unit, we take these tools to the job.' },
    ],
    recap: [
      'Balance a line by taking available tasks, longest first, until a station is full. Efficiency = total task time ÷ (stations × cycle time).',
      'The count total ÷ cycle time is only a lower bound. The order of tasks can force an extra station.',
      'OEE = availability × performance × quality: stops, slow running and scrap are three separate losses.',
      'Fix the constraint, then find the next one. By Little’s law WIP = throughput × lead time, so cutting lead time means cutting WIP.',
    ],
    words: [
      { term: 'precedence', means: 'the order tasks must follow: which have to be finished before another can start' },
      { term: 'OEE', means: 'overall equipment effectiveness: availability × performance × quality' },
      { term: 'availability', means: 'the share of planned time a machine is actually running' },
      { term: 'constraint', means: 'the step that limits the output of the whole system; the bottleneck' },
      { term: 'throughput', means: 'the number of units a system finishes per unit of time' },
    ],
    homework: {
      deed: 'Balance a two-person kitchen job and find its bottleneck',
      how: '1. Choose a job with four to six steps you can do with a partner or alone, like making sandwiches for six people. 2. Write each step, its time (measure it once), and which steps must come first. 3. Split the steps between two people so that neither takes much longer than the other, respecting the order. 4. Do it in real life and time the whole run. 5. Write the slowest person and step, what you would change, and the efficiency: total work time ÷ (people × the time of the longer share).',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ise303-9',
    title: 'Case: the clinic where patients wait',
    minutes: 14,
    goals: [
      'Turn a check-in log into arrivals and service times by the hour',
      'Find the hours that are overloaded and compare fixes with numbers',
      'Report a finding to a manager in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome to the third unit. From here each lesson is a real case, the kind that lands on an industrial engineer’s desk. Today it is a clinic.',
        board: {
          title: 'ISE 303 · Lesson 9: Case, the clinic',
          lines: [
            'The request, and what data to ask for',
            'Privacy: take only what you need',
            'Hour by hour: arrivals and utilization',
            'Fixes compared, then the email',
          ],
        },
      },
      { say: 'Dana manages a small clinic with two check-in clerks. Patients say mornings are awful and afternoons are fine. Is it staffing, or something else?' },
      { say: 'You do not start with a fix. You start with data. Her check-in software stamps a time when a patient arrives, when check-in starts and when it ends.' },
      {
        say: 'Ask for exactly three columns. Not names, not birth dates, not visit reasons. In the U.S., patient information is protected by the HIPAA rules.',
        board: {
          title: 'What to ask for',
          lines: [
            'Take: arrival time, start of check-in, end of check-in',
            'Do not take: names, birth dates, why they came',
            'Take only what the question needs: the minimum',
            'Ask the clinic’s privacy contact how data may be shared',
            'Keep the file on approved devices only',
          ],
        },
      },
      { say: 'The software exports a CSV file. Open it in Excel or Google Sheets. A pivot table counts arrivals by hour, and AVERAGE gives the mean check-in time.' },
      {
        say: 'Here is a week’s busiest weekday, summarized. Check-in averages 5 minutes, so one clerk does 12 an hour. With two clerks the desk handles 24 an hour.',
        board: {
          title: 'Arrivals per hour, with two clerks',
          lines: [
            '8–9 AM: 14 arrivals   ρ = 14 ÷ 24 = 0.58',
            '9–10 AM: 22 arrivals   ρ = ?',
            '10–11 AM: 18 arrivals   ρ = 0.75',
            '11 AM–12: 10 arrivals   ρ = 0.42',
            'μ = 12 per clerk per hour · capacity 2 × 12 = 24',
          ],
        },
      },
      {
        solve: {
          title: 'The 9 AM hour',
          prompt: 'In the 9–10 AM hour 22 patients arrive. The desk has 2 clerks, each checking in 12 patients an hour. What is the utilization ρ for that hour, as a decimal?',
          answer: 0.917,
          tolerance: 0.005,
          hints: [
            'Capacity of the desk is 2 × 12 = 24 patients an hour.',
            'ρ = 22 ÷ 24.',
          ],
          solution: 'Capacity = 2 × 12 = 24 an hour. ρ = 22 ÷ 24 = 0.917, or 92%.',
          after: 'Ninety-two percent. That is where the trouble is.',
        },
      },
      { say: 'The queue formulas for two servers say that at ρ = 0.92 a patient waits about 26 minutes in line. At 10 AM, with ρ = 0.75, it is about 6 minutes.' },
      {
        check: {
          ask: 'The clinic’s mornings feel awful and its afternoons feel fine. Which hour does the data point to first?',
          replies: [
            '8–9 AM, the first hour of the day',
            '10–11 AM, the middle of the morning',
            '9–10 AM, where ρ is above 0.9',
            '11 AM–noon, the last hour',
          ],
          right: 2,
          why: 'Waits explode as ρ nears 1. The 9 o’clock hour is at 0.92, far worse than the 0.75 at 10. The problem is one hour, not the whole morning.',
        },
      },
      {
        lab: {
          title: 'Appointments against walk-ins',
          at: 0,
          intro: 'Come to the demonstration table. Luz has chips for patients. We will try the same twelve patients two ways.',
          steps: [
            {
              do: 'Let them all come at nine',
              see: 'Twelve chips land on the desk at the top of the hour. Two clerks need 30 minutes to clear them. The last patient has waited 25 minutes.',
            },
            {
              do: 'Space them out, one every 3 minutes',
              see: 'Same twelve chips, same clerks, but they arrive in a steady stream. Each clerk clears a patient in 5 minutes, and nobody waits more than a minute or two.',
            },
            {
              do: 'Ask what changed',
              ask: 'The staff and the number of patients did not change. What did?',
              replies: [
                'The bunching of arrivals',
                'The speed of the clerks',
                'The number of clerks',
              ],
              right: 0,
              why: 'Spreading arrivals out removed the bunching, and bunching is what builds a line. This is variation again, as in lesson 1.',
            },
            {
              do: 'Let some patients come late',
              see: 'Three patients arrive 20 minutes after their slot, all together. A small line forms again, but it clears quickly because the load before was light.',
            },
          ],
          record: 'In your own words: name one thing a clinic can do to spread arrivals out, without adding staff.',
          after: 'Scheduling is often the cheapest fix in the building.',
        },
      },
      {
        say: 'Now compare fixes by the numbers, not by feel. Each has a cost, and each changes a different number. Never recommend one you have not run.',
        board: {
          title: 'Three fixes for the 9 AM hour',
          lines: [
            'Third clerk 9–10 AM: ρ = 22 ÷ 36 = 0.61, wait about 1.6 min',
            'Move 4 appointments to 11 AM: 9 AM ρ = 18 ÷ 24 = 0.75',
            'Check-in kiosk: shorter service, μ goes up',
            'Cost each one: wages, a device, patient training',
            'Test the best one for a week before changing the rota',
          ],
        },
      },
      { say: 'Cost matters as much as effect. A kiosk saves time but needs money, space and patients willing to use it. Weigh both before you recommend.' },
      {
        solve: {
          title: 'How many clerks at 9 AM?',
          prompt: 'The 9 AM hour has 22 arrivals, and each clerk checks in 12 an hour. Dana wants ρ at or under 0.85 in every hour. What is the smallest number of clerks for that hour?',
          answer: 3,
          hints: [
            'Divide: 22 ÷ (12 × 0.85) = 22 ÷ 10.2.',
            'That is 2.16. You cannot round down and still meet the target.',
          ],
          solution: '22 ÷ (12 × 0.85) = 22 ÷ 10.2 = 2.16, rounded up to 3. Check: two clerks give ρ = 0.92, too high. Three give 0.61.',
          after: 'Three, but only for the one hour.',
        },
      },
      {
        check: {
          ask: 'Moving 4 appointments out of 9 AM leaves 18 arrivals with 2 clerks (capacity 24). What is the new ρ at 9 AM?',
          replies: ['0.50', '0.75', '0.92', '1.33'],
          right: 1,
          why: 'ρ = 18 ÷ 24 = 0.75. That is the same utilization as the 10 AM hour, which clears in about 6 minutes of waiting.',
        },
      },
      { say: 'Be honest about limits. One week of data is one week, so check another weekday. A formula is a rough model: measure again after any change.' },
      { say: 'And remember the clerks. A change to their day is a change to their job. Ask them what they see. They often know the real cause before the data does.' },
      {
        code: {
          title: 'The email to Dana',
          kind: 'write',
          prompt: 'Write a short email to Dana, 80 to 150 words. Give the finding with a number, recommend one fix, and name one limit of your data.',
          starter: 'Hi Dana,\n\n',
          tests: [
            { name: '80 to 150 words', words: [80, 150] },
            { name: 'Gives a number for the busy hour', count: '\\d', min: 3 },
            { name: 'Says which hour is the problem', uses: '9|nine' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|propose' },
            { name: 'Names a limit of the data', uses: 'week|limit|only|caution' },
          ],
          hints: [
            'Open with the finding: the 9 AM hour is at 92% utilization, and the other hours are not.',
            'Then one recommendation, like a third clerk for that hour or moving some appointments, with its number.',
            'End with the limit: one week of data, so you would check a second week and measure after the change.',
          ],
          solution: 'Hi Dana,\n\nThe long waits come from one hour. Between 9 and 10 AM, 22 patients arrive and your two clerks can handle 24, so they are busy 92% of the time. Every other hour is at 75% or less. I recommend moving about four appointments from 9 AM to 11 AM, which brings 9 AM down to 75%, the same as 10 AM, where waits are short. A third clerk for that hour would also work but costs wages. One limit: this is one week of data, so I would check a second week and measure waits again after any change.\n\nThanks,\nAlex',
          review: 'Look for the finding stated with a number, one clear recommendation tied to a number, and an honest limit of the data. Plain words, no jargon the manager would not know.',
          after: 'A manager can act on that email. That is the job.',
        },
      },
      {
        note: {
          prompt: 'Name one piece of data about people that you would refuse to take for a study like this, and say why.',
          example: 'Patient names. The study needs times, not who they are.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Data, the busy hour, the fixes compared, the plain email. Notice that the hardest part was not the math. It was asking the right question.' },
    ],
    recap: [
      'Start with data, and ask only for what the question needs. In the U.S., patient information falls under HIPAA, so ask the privacy contact first.',
      'Compute ρ hour by hour. One overloaded hour, here 92% at 9 AM, can cause the complaint of a whole morning.',
      'Compare fixes by their numbers and costs: an extra clerk for one hour, moved appointments, a kiosk. Test before you change a rota.',
      'Report with a number, a recommendation and an honest limit, in plain words. Ask the people doing the work what they see.',
    ],
    words: [
      { term: 'CSV file', means: 'a plain table of data, one row per line, that any spreadsheet can open' },
      { term: 'pivot table', means: 'a spreadsheet tool that counts or averages data by groups, such as arrivals by hour' },
      { term: 'HIPAA', means: 'the U.S. rules that protect patients’ health information' },
      { term: 'minimum necessary', means: 'taking and sharing only the data a task needs' },
      { term: 'rota', means: 'the schedule of who works when' },
    ],
    homework: {
      deed: 'Plan staffing for a place from its busy-hours chart',
      how: '1. In Google Maps, open a coffee shop, library or gym near you and look at its “Popular times” bars for one weekday. 2. Treat the tallest bar as 28 customers an hour and scale the other hours to it. 3. Assume one server handles 12 an hour. 4. In a sheet, for each hour from opening to closing compute ρ with 2 servers, and mark hours over 0.85. 5. Write a five-sentence email to a pretend manager: which hours need a third server, and what else you would try first. You are only practicing; do not contact the business.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ise303-10',
    title: 'Case: the parts room that keeps running out',
    minutes: 14,
    goals: [
      'Rank items by yearly dollar use and sort them into A, B and C',
      'Compare days of stock on hand and check records against a count',
      'Write a purchasing recommendation that rests on real numbers',
    ],
    steps: [
      {
        say: 'Today’s case is a storeroom. A plant’s line stopped for want of a drive belt, and the maintenance manager wants to know how that happens.',
        board: {
          title: 'ISE 303 · Lesson 10: Case, the parts room',
          lines: [
            'Trust the record? Count the shelf first',
            'ABC analysis: where the money is',
            'Days on hand and turns',
            'Lead times as they really are',
          ],
        },
      },
      { say: 'Sam runs that room. His system says belts are in stock; the shelf says no. The first question is not the reorder point. Is the record true?' },
      {
        say: 'Systems like this are called ERP or inventory management systems, and small shops use spreadsheets. Ask for one export with five columns.',
        board: {
          title: 'The export to ask for',
          lines: [
            'Item · yearly usage · unit cost · on hand · lead time',
            'Plus: purchase order date and receipt date, per order',
            'One year of data is a good start',
            'Check the units: each, box, or pack?',
            'Check the dates: all in the same format',
          ],
        },
      },
      { say: 'Six items from the room. Multiply each one’s yearly usage by its cost to get yearly dollar use. A few items will carry most of the money.' },
      {
        say: 'Look at the table. Rank by dollar use, biggest first, and add up the shares. That is an ABC analysis.',
        board: {
          title: 'Yearly dollar use (usage × cost)',
          lines: [
            'Pumps 40 × $900 = $36,000 · Belts 400 × $45 = $18,000',
            'Filters 1,200 × $12 = $14,400 · Bolts 50,000 × $0.20 = $10,000',
            'Gloves 3,000 × $2.50 = $7,500 · Labels 20,000 × $0.05 = $1,000',
            'Total = $86,900',
            'Rank by dollars, then add the shares from the top',
          ],
        },
      },
      {
        solve: {
          title: 'Share of the biggest item',
          prompt: 'Yearly dollar use is $36,000 for pumps out of a total of $86,900 for all six items. What share of the total do the pumps make, as a percent?',
          answer: 41.4,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Divide the pumps by the total: 36,000 ÷ 86,900.',
            'Turn the decimal into a percent by multiplying by 100.',
          ],
          solution: '36,000 ÷ 86,900 = 0.414, or 41.4%. One item out of six is over two-fifths of the money.',
          after: 'Forty-one percent from one item. This is why not everything gets equal attention.',
        },
      },
      {
        solve: {
          title: 'The A group',
          prompt: 'Pumps ($36,000), belts ($18,000) and filters ($14,400) are the three top items. Their total is $68,400 of $86,900. What share of the money do these three make, as a percent?',
          answer: 78.7,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Divide 68,400 by 86,900.',
            '68,400 ÷ 86,900 = 0.787.',
          ],
          solution: '68,400 ÷ 86,900 = 0.787, or 78.7%. Three items out of six, half the list, carry about 79% of the dollars. Many rooms are even more lopsided.',
          after: 'Seventy-nine percent. These are the A items.',
        },
      },
      {
        say: 'A items get the tightest control: frequent counts, close reorder points. B items get less. C items are cheap, so you avoid run-outs and stop fussing.',
        board: {
          title: 'One policy for each class',
          lines: [
            'A: few items, most dollars. Count often, order carefully.',
            'B: the middle. Count a few times a year.',
            'C: many items, little money. Bulk buy, two-bin system.',
            'Two-bin: when bin one is empty, reorder; use bin two',
            'Run-out cost matters too: a $2 fuse can stop a line',
          ],
        },
      },
      { say: 'Ask the maintenance crew which parts have stopped a line before. Mark those as critical, whatever their price. Dollar rank is a start, not a law.' },
      {
        lab: {
          title: 'Count the shelf',
          at: 0,
          intro: 'Come to the demonstration table. Luz has built a little parts shelf with a printout from the system beside it. We will check the record.',
          steps: [
            {
              do: 'Count the filters on the shelf',
              see: 'The printout says 40 filters on hand. You count 31 on the shelf.',
            },
            {
              do: 'Look for the cause',
              ask: 'Which of these is a likely cause of the missing nine?',
              replies: [
                'Parts taken out without being scanned or written down',
                'The system is broken and nobody can fix it',
                'The shelf grew smaller',
              ],
              right: 0,
              why: 'Unrecorded issues are the commonest cause. Others are mistakes at receiving, parts put in the wrong place, and theft. A cycle count finds the gap early.',
            },
            {
              do: 'Correct the record',
              see: 'You do not just change the number. The adjustment goes through the room’s approved process, with a reason written next to it, so there is a trail.',
            },
            {
              do: 'Ask what to do next',
              ask: 'The report to the plant manager is due, and the true count looks bad. What do you do?',
              replies: [
                'Report the true count and the cause',
                'Report the system’s number, since it is the official one',
                'Leave the item out of the report',
              ],
              right: 0,
              why: 'A record that is wrong on purpose is worse than a bad record. Everything built on it, from reorders to budgets, would be built on a falsehood.',
            },
          ],
          record: 'In your own words: why is a count of the shelf sometimes the first step of an inventory study?',
          after: 'If the record is false, every formula built on it is false too.',
        },
      },
      {
        check: {
          ask: 'You have time to cycle-count only one group every week. Which group should it be?',
          replies: ['C items, since there are the most of them', 'A items, since each mistake costs the most', 'Whichever group is nearest the door', 'B items, as a compromise'],
          right: 1,
          why: 'A items carry most of the dollars and an error costs the most, so they are counted most often. C items can wait for a yearly count.',
        },
      },
      { say: 'Cycle counting works best when it is boring: a short list each day, the same form, the same person. Errors then show up as trends, not surprises.' },
      {
        say: 'Two numbers show whether stock is too high. Turns are cost of goods sold over average inventory. Days on hand are 365 divided by turns.',
        board: {
          title: 'Turns and days on hand',
          lines: [
            'Turns = yearly cost of goods sold ÷ average inventory',
            'Days on hand = 365 ÷ turns',
            'COGS $1,200,000 · average stock $300,000 → 4 turns',
            '365 ÷ 4 = 91 days on hand',
            'Compare with similar firms: ranges differ by industry',
          ],
        },
      },
      {
        solve: {
          title: 'Days on hand',
          prompt: 'A plant’s yearly cost of goods sold is $900,000 and its average inventory is $225,000. Turns are cost of goods sold divided by average inventory. How many days of stock are on hand, using 365 days?',
          answer: 91.3,
          tolerance: 0.5,
          unit: 'days',
          hints: [
            'Turns = 900,000 ÷ 225,000.',
            'That is 4 turns. Days on hand = 365 ÷ 4.',
          ],
          solution: 'Turns = 900,000 ÷ 225,000 = 4. Days on hand = 365 ÷ 4 = 91.25, about 91 days.',
          after: 'Ninety-one days. A third of a year of stock on shelves.',
        },
      },
      { say: 'Now lead times. The supplier says five days, but your records say five, five, six, nine, five and twelve. Plan on what happened, not on promises.' },
      {
        check: {
          ask: 'For safety stock on the belts, which lead time information should Sam use?',
          replies: [
            'The supplier’s promised five days alone',
            'The longest delivery ever, every time',
            'The actual receipts: their average and their spread',
            'The lead time of the cheapest supplier',
          ],
          right: 2,
          why: 'Safety stock covers variation, so both the average and the spread of real lead times are needed. A promise tells you nothing about the spread.',
        },
      },
      {
        say: 'A word on safety. Heavy parts go on low shelves. Aisles stay clear. Chemicals follow their safety data sheets, and only trained people move them.',
        board: {
          title: 'In the room itself',
          lines: [
            'Heavy items low; light items high',
            'Aisles and exits clear, always',
            'Hazardous items: read the safety data sheet (SDS)',
            'Use the right ladder, not a box',
            'If a count would need unsafe work, stop and ask',
          ],
        },
      },
      {
        code: {
          title: 'The note to purchasing',
          kind: 'write',
          prompt: 'Write a note of 70 to 130 words from Sam to Priya in purchasing. Name the item that matters most, say what to count and how often, and ask for one change.',
          starter: 'Hi Priya,\n\n',
          tests: [
            { name: '70 to 130 words', words: [70, 130] },
            { name: 'Names the pumps or another A item', uses: 'pump|belt|filter' },
            { name: 'Gives a number', count: '\\d', min: 2 },
            { name: 'Mentions counting the shelf', uses: 'count' },
            { name: 'Asks for something', uses: 'please|could you|can you|request|ask' },
          ],
          hints: [
            'Lead with the pumps: 41% of the yearly dollars from one item.',
            'Say how often to count the A items, and that the count should match the record.',
            'Close with a clear ask: for example, ask Priya to send the real receipt dates for the belts.',
          ],
          solution: 'Hi Priya,\n\nThe pumps are 41% of what we spend in the parts room, and the pumps, belts and filters together are 79%. I would like those three counted every month, so the record matches the shelf. Last week the system showed belts we did not have, and that stopped a line. Could you please send the order and receipt dates for the belts for the last year? I want to see how long deliveries really take, not just the five days the supplier promises. Then I can set a reorder point we can trust.\n\nThanks,\nSam',
          review: 'Look for the A item named with its share, a counting plan with a frequency, and one clear ask. It should read like a note a busy buyer would act on.',
          after: 'Short, numbered, and with one ask. That gets answered.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we rank items by yearly dollar use, and what is the risk of relying on that rank alone?',
          look: ['dollar', 'most', 'critical', 'cheap', 'stop', 'rank'],
          model: 'A few items carry most of the money, so they deserve the closest control. But a cheap part can still stop a line, so critical parts need attention whatever their rank.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Count first, rank by dollars, watch the days on hand, use real lead times, and tell the truth in the report. That is how a parts room is run.' },
    ],
    recap: [
      'Count the shelf before trusting a record. Adjust differences through the approved process, with a reason, and report the true count.',
      'ABC analysis: rank items by yearly dollar use. A few items, here three of six, carry most of the money and get the tightest control.',
      'Turns = cost of goods sold ÷ average inventory; days on hand = 365 ÷ turns.',
      'Plan on actual lead times, their average and spread, not the supplier’s promise. Keep the room safe.',
    ],
    words: [
      { term: 'ABC analysis', means: 'ranking items by yearly dollar use, then giving the top group the closest control' },
      { term: 'cycle count', means: 'counting a few items on the shelf each day or week, instead of everything once a year' },
      { term: 'ERP', means: 'enterprise resource planning: the software a company uses to keep records of stock, orders and money' },
      { term: 'two-bin system', means: 'two bins of an item: when the first is empty you reorder and use the second' },
      { term: 'inventory turns', means: 'cost of goods sold divided by average inventory: how many times stock is used up in a year' },
      { term: 'safety data sheet', means: 'the SDS: a sheet that tells how to handle and store a hazardous product' },
    ],
    homework: {
      deed: 'Do an ABC analysis of your own yearly spending',
      how: '1. From a bank or card statement, pick 12 things you buy repeatedly (groceries, transit, coffee, phone, supplies). 2. For each, estimate the yearly dollars (monthly total × 12). 3. In a sheet rank them from the biggest down and compute each share and the running total. 4. Mark A (about the first 75–80% of dollars), B (the next 15%) and C (the rest). 5. Write two sentences: where should you look hardest for savings, and which C items do not deserve any of your time?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ise303-11',
    title: 'Case: from customer orders to a weekly plan',
    minutes: 14,
    goals: [
      'Explode a bill of materials into the parts an order needs',
      'Work out net requirements and when to place each order',
      'Check a plan against capacity and hand it to a supervisor',
    ],
    steps: [
      {
        say: 'Today’s case is a small furniture shop. Maya makes workbenches, and two big orders have arrived. She needs a weekly plan to hand to her supervisor.',
        board: {
          title: 'ISE 303 · Lesson 11: Case, orders to a plan',
          lines: [
            'The master schedule: what, and which week',
            'The bill of materials',
            'Net requirements and release dates',
            'A capacity check, then the handoff',
          ],
        },
      },
      { say: 'The two orders: 50 benches due at the end of week 3, and 80 at the end of week 5, each built that week. That is her master production schedule.' },
      {
        say: 'The bill of materials, or BOM, lists what one finished item needs. Each bench has a top, four legs and eight screws.',
        board: {
          title: 'Bill of materials: one workbench',
          lines: [
            '1 top (built in the shop, 1 week)',
            '4 legs (bought, lead time 2 weeks)',
            '8 screws (always in stock)',
            'Assembly: 1 week, 0.5 hour per bench',
            'Legs on hand 120 · 100 more arrive in week 2',
          ],
        },
      },
      { say: 'Gross requirements are what the schedule demands. Net requirements are what is left to order after subtracting stock on hand and orders on the way.' },
      {
        say: 'Legs for week 3: 50 benches × 4 = 200. In stock by then: 120 plus 100 arriving, which is 220. So 20 are left over. Now look at week 5.',
        board: {
          title: 'Legs, week by week',
          lines: [
            'Week 3: gross 200 · available 220 · left over 20',
            'Week 5: gross 80 × 4 = 320',
            'Available: the 20 left over',
            'Net = gross − available = 320 − 20 = 300',
            'Net = MAX(0, gross − on hand − receipts)',
          ],
        },
      },
      {
        solve: {
          title: 'Net legs for week 5',
          prompt: 'Week 3 uses 200 legs from stock of 220. Week 5 needs 320 legs for 80 benches. No other legs are due. How many legs must Maya order for week 5?',
          answer: 300,
          hints: [
            'After week 3, 220 − 200 = 20 legs are left over.',
            'Week 5 needs 320, and 20 are on hand. Order the difference.',
          ],
          solution: 'Left after week 3: 220 − 200 = 20. Week 5 gross is 320. Net = 320 − 20 = 300 legs.',
          after: 'Three hundred legs. And now the question is when.',
        },
      },
      { say: 'When to order is worked backward from the date needed, using the lead time. The legs take two weeks to arrive and must be in by week 5.' },
      {
        check: {
          ask: 'The 300 legs are needed at the start of week 5, with a 2-week lead time. When must the order go out?',
          replies: ['Week 1', 'Week 3', 'Week 5', 'Week 7'],
          right: 1,
          why: 'Order release = need date minus lead time = week 5 − 2 = week 3. Ordering in week 5 would deliver in week 7, two weeks late.',
        },
      },
      { say: 'Basic MRP assumes the shop can build whatever it plans. Real shops do not. So the plan gets a capacity check before it goes anywhere.' },
      {
        say: 'Assembly takes 0.5 hour a bench. Week 5 has 80 benches. One assembler gives 35 hours a week.',
        board: {
          title: 'A rough capacity check',
          lines: [
            'Hours needed = benches × hours each',
            'Week 5: 80 × 0.5 = 40 hours',
            'Hours available: 1 assembler × 35 = 35 hours',
            'Short by 5 hours',
            'Options: overtime, a part-time helper, ship 10 later',
          ],
        },
      },
      {
        solve: {
          title: 'Hours short',
          prompt: 'Week 5 needs 80 benches at 0.5 hour each. Two people each work 18 hours that week. By how many hours is the shop short?',
          answer: 4,
          hints: [
            'Hours needed: 80 × 0.5 = 40. Hours available: 2 × 18.',
            'Subtract: 40 − 36.',
          ],
          solution: 'Needed: 80 × 0.5 = 40 hours. Available: 2 × 18 = 36 hours. The shop is 4 hours short.',
          after: 'Four hours short. Better to know in week 1 than in week 5.',
        },
      },
      { say: 'A short plan has options, each with a price. Overtime costs wages. A helper needs training. Shipping 10 late needs the customer’s consent.' },
      {
        check: {
          ask: 'Maya finds she will be 5 hours short in week 5. What is the honest move?',
          replies: [
            'Say nothing and hope the build goes quickly',
            'Choose a fix and tell the customer early if the date is at risk',
            'Quietly skip the quality checks to catch up',
            'Order fewer legs so the shortfall does not show',
          ],
          right: 1,
          why: 'A shortfall seen early can be fixed or negotiated. Hiding it, or skipping quality or inventory records, turns a small problem into a missed date and a broken trust.',
        },
      },
      { say: 'Carry the plan’s assumptions with it: lead times, hours per bench, who works when. If an assumption changes, the plan has to be run again.' },
      {
        lab: {
          title: 'Week cards on the table',
          at: 0,
          intro: 'Come to the demonstration table. Luz has laid out week cards, one per week, and little stacks of leg chips.',
          steps: [
            {
              do: 'Lay the demand on the cards',
              see: 'Fifty benches on the week 3 card, eighty on the week 5 card. Leg chips beside each: 200 for week 3 and 320 for week 5.',
            },
            {
              do: 'Slide in what is in stock',
              see: '120 chips sit on the table. A card for week 2 says 100 more arrive. Week 3 takes 200 chips and leaves 20.',
            },
            {
              do: 'Compute week 5’s order',
              ask: 'How many chips does week 5 still lack, and in which week do you order them?',
              replies: [
                '300, ordered in week 3',
                '320, ordered in week 5',
                '300, ordered in week 5',
              ],
              right: 0,
              why: 'Twenty chips remain, so the net need is 300. With a two-week lead time the order goes out in week 3.',
            },
            {
              do: 'Add the capacity card',
              see: 'A card for week 5 shows 40 hours of work against 35 hours of people. The 5 missing hours stand out in red.',
            },
          ],
          record: 'In your own words: why do you work backward from the date a customer needs the order?',
          after: 'Work back from the need date. A plan that starts from today hides late orders.',
        },
      },
      {
        say: 'Big firms run this in an ERP system, such as SAP, Oracle or Odoo. A small shop uses a spreadsheet with a column per week. The logic is the same.',
        board: {
          title: 'A weekly MRP table in a sheet',
          lines: [
            'Row: gross · on hand · receipts · net · order release',
            'Net: =MAX(0, gross − on hand − receipts)',
            'Release: the net moved back by the lead time',
            'One table per part, tops, legs and screws',
            'Re-run it whenever an order or a date changes',
          ],
        },
      },
      {
        code: {
          title: 'The handoff to the supervisor',
          kind: 'write',
          prompt: 'Write a handoff note of 70 to 140 words from Maya to her supervisor, Jo. Say what to order and when, name the capacity gap and one way to close it.',
          starter: 'Jo,\n\n',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Gives at least four numbers', count: '\\d+', min: 4 },
            { name: 'Says when to order', uses: 'week 3|week three' },
            { name: 'Names the capacity gap', uses: 'hour|short|capacity' },
            { name: 'Offers a way to close it', uses: 'overtime|helper|later|late' },
          ],
          hints: [
            'Start with the order: 300 legs, to go out in week 3 so they arrive for week 5.',
            'Then the gap: week 5 needs 40 hours of assembly and we have 35.',
            'Finish with your fix: overtime, a part-time helper, or shipping 10 benches a week later if the customer agrees.',
          ],
          solution: 'Jo,\n\nHere is the plan for the two bench orders. Please order 300 legs this week so they go out in week 3 and arrive by week 5. The screws are in stock, and the tops get built in week 4. The gap: week 5 needs 40 hours of assembly for 80 benches and we have 35. I suggest 5 hours of overtime that week, or a part-time helper for the same 5 hours. Shipping 10 benches a week late would also close it, but only if the customer agrees. Tell me by Friday which you want, and I will update the table.\n\nMaya',
          review: 'Look for a clear order with a quantity and a week, the capacity gap with its numbers, and one fix. The supervisor should be able to act without calling back.',
          after: 'A handoff that leaves no questions. That is the standard.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you plan backward from the date a customer needs the order, instead of forward from today?',
          look: ['lead time', 'backward', 'late', 'date', 'order', 'arrive'],
          model: 'Each part takes its lead time to arrive, so you subtract it from the need date to find when to order. Planning forward from today hides the orders that are already too late.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Schedule, parts list, net need, release date, capacity check and a clear note. It is the same few moves whether the product is a bench or a bus.' },
    ],
    recap: [
      'A master schedule says what is needed and when. The bill of materials says what each item needs.',
      'Net requirement = gross − on hand − scheduled receipts. Order release = need date minus lead time.',
      'Check capacity: hours needed against hours available. Choose a fix, and tell the customer early if a date is at risk.',
      'Hand the plan over in plain words: what to order, when, the gap and one way to close it.',
    ],
    words: [
      { term: 'master production schedule', means: 'the plan of which finished items to make, and in which weeks' },
      { term: 'bill of materials', means: 'the list of every part and amount one finished item needs' },
      { term: 'gross requirement', means: 'the total of a part the schedule calls for before subtracting stock' },
      { term: 'net requirement', means: 'what must still be ordered after stock and incoming orders are counted' },
      { term: 'order release', means: 'the week an order must go out so it arrives when needed' },
      { term: 'capacity check', means: 'comparing the hours or space a plan needs with what is available' },
    ],
    homework: {
      deed: 'Plan a week of meals as a bill of materials and net list',
      how: '1. Choose three dinners for the coming week. 2. For each, list the ingredients and amounts for the people eating, adding them into one table (the gross need). 3. Check your kitchen and fill an on-hand column. 4. Compute the net need for each item: gross minus on hand. 5. Mark anything that needs a lead time (an online order, a butcher order, thawing a day ahead) and write the day you must start it. 6. Save the sheet and shop from it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ise303-12',
    title: 'Case: a packing line that falls behind',
    minutes: 14,
    goals: [
      'Run a simple time study and compute a standard time',
      'Choose a safe improvement and say which step it must target',
      'Pilot a change, measure before and after, and report the result',
    ],
    steps: [
      {
        say: 'The last case is a floor. Omar supervises a packing line. Customers want 60 boxes an hour and the line makes 55. The budget for fixing it is small.',
        board: {
          title: 'ISE 303 · Lesson 12: Case, the packing line',
          lines: [
            'Go and see; ask the people at the line',
            'A time study and a standard time',
            'Safety comes first',
            'Pilot, measure before and after, report',
          ],
        },
      },
      { say: 'First you walk to the line. Lean people call it going to the gemba, the real place. Ask permission, and say you study the process, not the people.' },
      { say: 'The operators know where the work hurts. Ask them what slows them down, and write it down. Half the best ideas of any project come from this walk.' },
      {
        say: 'Then you measure the slow station with a stopwatch or a phone. Take ten cycles, not one. This is a time study.',
        board: {
          title: 'Ten observed cycles (seconds)',
          lines: [
            '57 · 54 · 60 · 56 · 53 · 58 · 55 · 59 · 54 · 56',
            'Sum = 562 · Mean = 56.2 s',
            'Add an allowance for rest, delays and fatigue: 15%',
            'Standard time = 56.2 × 1.15 = 64.6 s',
            'Takt = 3,600 ÷ 60 boxes = 60 s',
          ],
        },
      },
      {
        solve: {
          title: 'The standard time',
          prompt: 'Ten observed cycles at a station average 56.2 seconds. The company adds a 15% allowance for rest and delays by multiplying by 1.15. What is the standard time in seconds?',
          answer: 64.6,
          tolerance: 0.1,
          unit: 'seconds',
          hints: [
            'Multiply the mean by 1.15.',
            '56.2 × 1.15.',
          ],
          solution: '56.2 × 1.15 = 64.63, about 64.6 seconds per box. That is 3,600 ÷ 64.6 = 55.7 boxes an hour, the shortfall Omar sees.',
          after: 'Sixty-five seconds against a takt of 60. There is the gap.',
        },
      },
      { say: 'A caution: some firms divide by one minus the allowance instead of multiplying. The two differ. Ask which your company uses, and say which you used.' },
      { say: 'Never time people to punish or rank them. A time study measures the method. Say so out loud, and keep one person’s times out of reports.' },
      {
        check: {
          ask: 'The standard time at a station is 64.6 seconds and takt is 60. What does that say?',
          replies: [
            'The station has plenty of slack',
            'The station meets takt, but with almost no slack',
            'The station is too slow for takt: it limits the line to about 55 an hour',
            'Takt and standard time cannot be compared',
          ],
          right: 2,
          why: 'The station needs 64.6 seconds a box but customers want one every 60. It is the bottleneck, and the line cannot pass about 55 an hour until it improves.',
        },
      },
      {
        say: 'Draw one box’s path from start to end, with each step’s time and each wait. That is a value stream map. Waiting is usually the big number.',
        board: {
          title: 'One page: the problem, in order',
          lines: [
            'Problem: 55 boxes an hour, 60 wanted',
            'Current state: times, waits, who walks where',
            'Goal: 60 an hour by month end',
            'Cause: tape and labels are a three-step reach away',
            'Countermeasure, owner, date, and how we will check',
          ],
        },
      },
      { say: 'That page is called an A3, for the paper size. One page, one problem, written so anyone who walks past can read it.' },
      {
        say: 'Now the fixes. Rank them by safety first. A faster line that hurts people is not an improvement.',
        board: {
          title: 'Safety first',
          lines: [
            'Guards stay on. Never defeat a guard to save a second.',
            'Lockout/tagout: only trained staff service a machine',
            'Reaches and lifts: ask the safety officer about limits',
            'Use the right protective equipment',
            'Speed comes from less walking, not harder rushing',
          ],
        },
      },
      {
        lab: {
          title: 'A pilot on the model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has set a small trial of Omar’s kind: one change at one station, measured before and after.',
          steps: [
            {
              do: 'Time five cycles as they are',
              see: 'The crew runs the station five times: 57, 56, 55, 58 and 55 seconds. The mean is 56.2 seconds.',
            },
            {
              do: 'Move the supplies beside the station',
              see: 'No one works any faster. The tape, labels and gloves just sit within one step instead of three.',
            },
            {
              do: 'Time five more cycles',
              see: 'The times are 52, 51, 50, 53 and 50 seconds. The mean is 51.2 seconds, five seconds less.',
            },
            {
              do: 'Ask whether five cycles prove it',
              ask: 'Five cycles each before and after show a 5-second gain. Is that enough to declare success?',
              replies: [
                'Yes: five seconds is plenty',
                'Not yet: repeat on other shifts and days to see it holds',
                'No: a pilot can never prove anything',
              ],
              right: 1,
              why: 'A small trial is a good sign, not a proof. Check it again on other days, with other operators, before you write the change into the standard.',
            },
          ],
          record: 'In your own words: what did the change not need, and what did it save?',
          after: 'A cheap, safe change, measured twice. That is a good kaizen.',
        },
      },
      {
        solve: {
          title: 'The new rate',
          prompt: 'After the change the station’s standard time is 51.2 × 1.15 = 58.9 seconds a box. At that pace how many boxes does it make in an hour? An hour is 3,600 seconds.',
          answer: 61.1,
          tolerance: 0.1,
          unit: 'boxes per hour',
          hints: [
            'Boxes per hour = 3,600 ÷ seconds per box.',
            '3,600 ÷ 58.9.',
          ],
          solution: '3,600 ÷ 58.9 = 61.1 boxes an hour, just above the 60 wanted. The line’s output is the smallest rate of its stations, so check that no other station is now slower.',
          after: 'Sixty-one an hour, just over takt. The next bottleneck is somewhere else.',
        },
      },
      {
        check: {
          ask: 'A change saves 5 seconds at a station that is NOT the bottleneck. What happens to the line’s output?',
          replies: ['It rises by about 8%', 'It stays about the same', 'It falls', 'It doubles'],
          right: 1,
          why: 'The line runs at its slowest station, so a gain anywhere else changes nothing. Always put the effort at the constraint.',
        },
      },
      { say: 'Change goes better with the people, not at them. Show the operators the data. Let them try it. Ask what would make it work, and fix what they find.' },
      {
        say: 'When it holds, write the new way down, train everyone, and check it again in 30 days. Report only the gains you measured, not the ones you hoped for.',
        board: {
          title: 'After the trial',
          lines: [
            'Measure over several days, not one good morning',
            'Write the new standard work and train everyone',
            'Check again in 30 days: did it hold?',
            'Claim only the savings you measured',
            'Then look for the next bottleneck',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the problem statement of an A3 for a process you know: what is wrong, by how much, and what the goal is.',
          example: 'Packing makes 55 boxes an hour against 60 wanted. Goal: 60 an hour by the end of the month.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Go and see, measure ten, put safety first, change one thing at the constraint, and measure again. Next unit, you do all of this yourself.' },
    ],
    recap: [
      'Go and see the work, and ask the operators. Time ten cycles, not one. Standard time = mean × (1 + allowance), or by your firm’s rule.',
      'Compare the standard time with takt. The station with the longest standard time is the bottleneck. A gain anywhere else changes nothing.',
      'Safety comes before speed: guards stay on, only trained people lock out a machine, and lifts and reaches are checked.',
      'Pilot one change, measure before and after on several days, then write it down. Claim only measured savings.',
    ],
    words: [
      { term: 'time study', means: 'timing a task over many cycles with a stopwatch to find its average time' },
      { term: 'standard time', means: 'the average cycle time plus an allowance for rest and delays' },
      { term: 'A3', means: 'a one-page problem-solving report: problem, current state, goal, cause, countermeasure, follow-up' },
      { term: 'gemba', means: 'the real place where work happens; going there to see is the first step' },
      { term: 'lockout/tagout', means: 'a safety procedure that makes sure a machine cannot start while it is being serviced' },
      { term: 'kaizen', means: 'a small, continuous improvement made with the people who do the work' },
    ],
    homework: {
      deed: 'Time-study a short household task before and after one change',
      how: '1. Pick a task of one to three minutes you repeat, like packing your bag, making your bed or loading the dishwasher. Use no tools or lifts beyond everyday ones. 2. With a phone stopwatch, time ten cycles over a few days and record them. 3. Compute the mean and add a 15% allowance. 4. Change one thing, like moving the supplies closer. 5. Time ten more cycles and compare. 6. Write what changed, by how much, and whether you would trust it after only ten cycles.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ise303-13',
    title: 'Project: choose a line and plan the study',
    minutes: 13,
    goals: [
      'Choose a real waiting line you can study and state a sharp question',
      'Plan what to record, where, when and how much',
      'Observe in public with respect for the people and the place',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you will do one real project: study a real line, model it, test a change, report it. It is yours to keep.',
        board: {
          title: 'ISE 303 · Lesson 13: Project, plan it',
          lines: [
            'The project: a waiting-line study of a real place',
            '13 plan it · 14 collect data · 15 model and test',
            '16 report it and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'You will use everything so far: utilization, Little’s law, the spreadsheet simulation, replications, and an honest report. Now it is the real thing.' },
      {
        say: 'First, pick the line. It must be one you can watch from public view, at a busy time, again and again. A few servers at most.',
        board: {
          title: 'A good line to study',
          lines: [
            'Visible from where any customer may stand',
            'Busy enough: a line forms at least sometimes',
            'One to three servers; one door, one counter',
            'Near you, so you can go three times',
            'Examples: coffee counter, dining-hall register, help desk',
          ],
        },
      },
      { say: 'Other ideas: a campus copy center, a library desk, a bus stop, a laundromat’s machines, a drive-up window. Pick one you already know.' },
      { say: 'Pick something you already pass in daily life. A study that fits into your week is a study you will finish.' },
      {
        say: 'Ground rules for watching people. These matter more than the math.',
        board: {
          title: 'Ground rules',
          lines: [
            'Watch only from where any customer could stand',
            'No photos, no video, no names. Count and time only.',
            'Stay out of the way; never slow the line',
            'To time staff closely, ask the manager first',
            'If the answer is no, choose another place',
          ],
        },
      },
      { say: 'You are timing a process, not judging a person. Never write down anything that could identify a customer or an employee.' },
      { say: 'Now the question. A vague aim like “study the line” gives a vague report. A sharp question names a change and a number.' },
      {
        check: {
          ask: 'Which is the sharpest question for the project?',
          replies: [
            'How could this coffee shop be better?',
            'Why do people wait?',
            'Would a second register between noon and 1 PM cut the average wait to under 3 minutes?',
            'Is the line long?',
          ],
          right: 2,
          why: 'It names a change, a time and a number you can test with a model. The others cannot be answered with data and a simulation.',
        },
      },
      {
        say: 'Before the real sittings, do a quick pilot: ten minutes of watching. It tells you whether the line is worth studying, and roughly how busy it is.',
        board: {
          title: 'What a pilot tells you',
          lines: [
            'Count arrivals in 10 minutes → λ',
            'Time a few services → the mean service time',
            'ρ = λ × mean service time',
            'ρ from about 0.5 to 0.95 per server: good to study',
            'ρ under 0.3: hardly any line. Pick another.',
          ],
        },
      },
      {
        solve: {
          title: 'Utilization from a pilot',
          prompt: 'In a 10-minute pilot at a one-register counter you count 6 arrivals. A service takes about 1.5 minutes. What is ρ? Use arrivals per minute times minutes per service.',
          answer: 0.9,
          tolerance: 0.01,
          hints: [
            '6 arrivals in 10 minutes is 0.6 arrivals a minute.',
            'ρ = 0.6 × 1.5.',
          ],
          solution: 'λ = 6 ÷ 10 = 0.6 per minute. ρ = λ × service time = 0.6 × 1.5 = 0.9. The register is busy 90% of the time, so a line will form.',
          after: 'Ninety percent. A busy line, good for the study.',
        },
      },
      { say: 'Now what you will record. For each customer: when they arrive, when service starts, and when it ends. That is all you need to build the model.' },
      {
        solve: {
          title: 'How many customers?',
          prompt: 'A pilot suggests waits vary with a standard deviation of about 2 minutes. You want the average wait within ±0.5 minute at 95% confidence (z = 1.96). Use `n = (z × s ÷ E)²`. How many customers do you need? Round up.',
          answer: 62,
          hints: [
            'z × s = 1.96 × 2 = 3.92. Divide by E = 0.5.',
            '3.92 ÷ 0.5 = 7.84. Square it: 61.5. Round up.',
          ],
          solution: 'z × s ÷ E = 1.96 × 2 ÷ 0.5 = 7.84. Squared, 61.5. Round up to 62 customers. Two sittings of 30 to 40 minutes will usually give that at a busy counter. It is a rough guide, since waits in one line are related to each other, so a few more is safer.',
          after: 'About sixty-two. Two good sittings.',
        },
      },
      {
        check: {
          ask: 'When should you do your recorded sittings?',
          replies: [
            'At the quietest time, so it is easy to watch',
            'At the busiest regular time, where a change would matter',
            'Whenever you happen to pass by',
            'Only on the day with the best weather',
          ],
          right: 1,
          why: 'A change is tested where the pressure is. A study of a quiet hour would say little about the problem. Do two or three sittings in the same busy time on different days.',
        },
      },
      {
        say: 'Write the plan on one page so you can check it later. Here is what goes on it.',
        board: {
          title: 'The one-page plan',
          lines: [
            'The place, and the day and hours of each sitting',
            'The question, with a change and a number',
            'What I will record, and how',
            'How many customers; what counts as arrival',
            'What I will do with the data (model, test, report)',
          ],
        },
      },
      {
        code: {
          title: 'Your study plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 130 words: the place, your question with a number in it, when you will watch and how many customers you aim to record.',
          starter: '',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'Gives at least three numbers', count: '\\d+', min: 3 },
            { name: 'States a question', uses: 'would|whether|how much|how many|can' },
            { name: 'Mentions minutes', uses: 'minute' },
            { name: 'Says when you will watch', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|lunch|morning|afternoon|evening|noon', flags: 'i' },
          ],
          hints: [
            'Begin with the place and the question: would a second register cut the wait to under 3 minutes?',
            'Say when you will watch, such as lunch on two weekdays, and how many customers you want, about 60.',
            'Add how you will record: arrival, start and end of service, by phone clock, with no names.',
          ],
          solution: 'I will study the register line at the campus coffee counter. My question: would a second register between noon and 1 PM cut the average wait to under 3 minutes? I will watch from the seating area on two weekdays at lunch, for about 40 minutes each time. For every customer I will write the minute they join the line, when service starts and when it ends, with no names or photos. I aim to record at least 60 customers. Then I will build a spreadsheet model and test the second register.',
          review: 'Look for a real place, a sharp question with a change and a number, specific times and a sample size, and a recording method with no personal data.',
          after: 'A plan that someone else could follow. That is a good plan.',
        },
      },
      {
        note: {
          prompt: 'List three lines you could study. Pick one and give your reason in a sentence.',
          example: 'Coffee counter, library desk, bus stop. The coffee counter: busy at noon, one register, easy to see.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you collect the data. Take your plan, a phone with a clock, and a notebook or sheet.' },
    ],
    recap: [
      'Choose a line you can watch from public view, with one to three servers and enough traffic that a line forms.',
      'Respect people: no photos, names or video, stay out of the way, and ask a manager before timing staff closely.',
      'A sharp question names a change and a number. A ten-minute pilot gives ρ = λ × service time.',
      'Plan the sittings at the busy time, with about 60 customers: n = (z × s ÷ E)². Write it on one page.',
    ],
    words: [
      { term: 'pilot', means: 'a short trial run of a study, to learn whether it is worth doing and what to expect' },
      { term: 'sample size', means: 'how many customers or cases you record' },
      { term: 'confidence', means: 'how sure a result is, such as 95% sure the true average lies in a range' },
      { term: 'scope', means: 'what a study includes and what it leaves out' },
      { term: 'sitting', means: 'one session of watching and recording' },
    ],
    homework: {
      deed: 'Choose your line and write the one-page study plan',
      how: '1. List three public lines you could watch (a coffee counter, a campus desk, a bus stop). 2. Visit your pick for a ten-minute pilot: count arrivals, time a few services, and compute ρ. 3. If ρ is under 0.3, choose another. 4. Write the one-page plan: place, sittings (days and times), your question with a change and a number, what you will record, and your goal of about 60 customers. 5. If you will be inside a business, ask the manager and note their answer. No photos, no names.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ise303-14',
    title: 'Project: collect and clean the data',
    minutes: 14,
    goals: [
      'Log arrivals and service times accurately at a real line',
      'Handle groups, walk-aways and odd cases in a consistent way',
      'Compute the mean gap, the mean service time and ρ from the log',
    ],
    steps: [
      {
        say: 'Today you collect. Most simulation projects are won or lost on the data, not the model. A careful hour of watching is worth a clever formula.',
        board: {
          title: 'ISE 303 · Lesson 14: Project, the data',
          lines: [
            'Getting ready: the sheet and the clock',
            'Logging, and the odd cases',
            'Cleaning without cheating',
            'Mean gap, mean service time and ρ',
          ],
        },
      },
      { say: 'Before you go: set up the sheet, check your phone clock, and write down the day, the time, the weather and how many servers are working.' },
      {
        say: 'One person cannot time everyone in a busy rush. Log every arrival, and time service for the customers you can see clearly. Say so in your notes.',
        board: {
          title: 'The log',
          lines: [
            'Arrive: the minute a customer joins the line',
            'Start: the minute they reach the server',
            'End: the minute they leave the counter',
            'Use the phone clock, to the nearest 15 seconds',
            'One row per customer; servers on duty at the top',
          ],
        },
      },
      { say: 'Do a two-minute dry run when you arrive. Fix anything awkward in your sheet before the real counting starts.' },
      { say: 'Decide the odd cases before you start, and keep to the rule all sitting. A rule you change halfway ruins the comparison.' },
      {
        say: 'Here are the usual ones. Count a group arriving together as one customer, and note its size. Note anyone who gives up and leaves.',
        board: {
          title: 'Odd cases',
          lines: [
            'Group of four ordering together: one row, note size',
            'Someone leaves the line unserved: tally it, do not hide it',
            'Phone or online orders picked up: log them apart',
            'A long odd event (a complaint): log it, mark it',
            'Servers change or break: write the time and the cause',
          ],
        },
      },
      {
        check: {
          ask: 'Four friends arrive together and one of them orders for all. How do you log them?',
          replies: [
            'Four separate rows, each with the same times',
            'One row, with a note that the group had four people',
            'Leave them out, because it complicates the data',
            'Four rows, with the service time split in four',
          ],
          right: 1,
          why: 'The server handles one order, so it is one service. Noting the size lets you check later whether groups matter. Four rows would make the line look busier than it was.',
        },
      },
      { say: 'Now the traps. Starting the clock late, writing down only the long waits, watching at an odd hour, or changing your definitions in the middle.' },
      { say: 'Write down anything unusual: a holiday, a rainstorm, a broken machine. A day that is not typical should be marked, not mixed in unmarked.' },
      {
        lab: {
          title: 'A sample log, read by hand',
          at: 0,
          intro: 'Come to the demonstration table. Luz has pinned up a log from a counter. We will read it the way you will read yours.',
          steps: [
            {
              do: 'Read the arrival minutes',
              see: 'Ten customers arrived at minutes 0, 2, 3, 7, 8, 12, 13, 14, 19 and 21. Between them, nine gaps.',
            },
            {
              do: 'Add up the gaps',
              ask: 'The gaps are 2, 1, 4, 1, 4, 1, 1, 5 and 2 minutes. What is their total?',
              replies: ['19', '21', '23'],
              right: 1,
              why: 'The gaps add up to the span between the first and last arrival, 21 minutes. That is a quick check: last arrival minus first arrival.',
            },
            {
              do: 'Spot the odd row',
              see: 'One service is marked 11 minutes, with a note: a customer disputed a charge. Every other service is under 3 minutes. The note tells you why.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'The 11-minute service is real. What do you do with it?',
              replies: [
                'Keep it, marked, and see how much it changes the answer',
                'Delete it because it makes the average worse',
                'Change it to 3 minutes to match the rest',
              ],
              right: 0,
              why: 'It happened, and such events are part of the system. Keep it, mark it, and check the result with and without it. Never delete a number because it spoils your story.',
            },
          ],
          record: 'In your own words: why should you keep a rare long event in the data instead of deleting it?',
          after: 'Real systems have odd events. A model that leaves them out is too kind.',
        },
      },
      {
        solve: {
          title: 'The mean gap',
          prompt: 'Ten customers arrived at minutes 0, 2, 3, 7, 8, 12, 13, 14, 19 and 21. There are 9 gaps between them. What is the mean gap between arrivals, in minutes?',
          answer: 2.33,
          tolerance: 0.01,
          unit: 'minutes',
          hints: [
            'The gaps add up to the last arrival minus the first: 21 − 0.',
            '21 ÷ 9.',
          ],
          solution: 'Total gap = 21 − 0 = 21 minutes over 9 gaps. 21 ÷ 9 = 2.33 minutes. That is about 26 arrivals an hour.',
          after: 'Two and a third minutes between arrivals.',
        },
      },
      {
        solve: {
          title: 'Utilization from the log',
          prompt: 'The same counter’s ten service times total 18 minutes, so the mean service time is 1.8 minutes. The mean gap between arrivals is 2.33 minutes. For one server, ρ = mean service time ÷ mean gap. What is ρ?',
          answer: 0.77,
          tolerance: 0.01,
          hints: [
            'ρ = 1.8 ÷ 2.33.',
            'About 0.77.',
          ],
          solution: 'ρ = 1.8 ÷ 2.33 = 0.77. The server is busy about 77% of the time. That is a busy counter, and one where a line forms often.',
          after: 'Seventy-seven percent. Right where lines get long.',
        },
      },
      { say: 'Compare this ρ with your pilot’s. If they are far apart, the sitting may have been unusual, or one was mismeasured. Find out which before you model.' },
      {
        say: 'Clean the data without cheating. Sort it. Look for an end before a start, a wait below zero, a missing time. Fix mistakes by going back to your notes.',
        board: {
          title: 'Cleaning rules',
          lines: [
            'Check: no end before its start, no negative wait',
            'Fix a true mistake from your notes; say what you changed',
            'Rare long events: keep them, mark them',
            'Never remove a number because it hurts the story',
            'Keep the raw log; work on a copy',
          ],
        },
      },
      {
        say: 'Last, how the model draws its times. You can use an exponential time with your mean, or resample your own recorded times, which is more honest.',
        board: {
          title: 'Two ways to draw times in the sheet',
          lines: [
            'Exponential with your mean: =-mean*LN(RAND())',
            'Resample your data: =INDEX(range, RANDBETWEEN(1, n))',
            'Exponential: spread equals the mean (std. dev. ≈ mean)',
            'If your times hardly vary, exponential is a poor fit',
            'Resampling copies your real spread and odd events',
          ],
        },
      },
      {
        check: {
          ask: 'The service times in your log average 1.8 minutes, with a standard deviation of only 0.3. Which way of drawing times fits better?',
          replies: [
            'Exponential, since the sheet already has the formula',
            'Resampling your recorded times, because they hardly vary',
            'Always the largest recorded time',
            'Any: the choice never changes the answer',
          ],
          right: 1,
          why: 'An exponential time with mean 1.8 has a spread of 1.8, six times your real one, so it would invent long jobs that do not happen. Resampling keeps your real shape.',
        },
      },
      {
        note: {
          prompt: 'Write your sitting plan: the day, the hours, where you will stand, and the rule you will follow for groups and for people who leave.',
          example: 'Tuesday 12 to 12:40, by the window. Groups are one row with their size. Walk-aways are a tally.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Go and watch. Bring your plan and your sheet. A small, honest data set beats a large, careless one every time.' },
    ],
    recap: [
      'Log each customer’s arrival, start and end to the nearest 15 seconds, with the servers on duty. Decide the odd cases first and keep the rule.',
      'Count a group as one customer with a note of its size, and tally anyone who leaves unserved.',
      'Mean gap = (last arrival − first) ÷ gaps. For one server ρ = mean service time ÷ mean gap.',
      'Clean without cheating: fix true mistakes, keep rare real events marked, and draw model times by resampling if your times hardly vary.',
    ],
    words: [
      { term: 'time stamp', means: 'the clock time written beside an event, such as when a customer arrived' },
      { term: 'mean gap', means: 'the average time between one arrival and the next' },
      { term: 'outlier', means: 'a value far from the others, such as one very long service' },
      { term: 'resampling', means: 'drawing values at random from your own recorded data' },
      { term: 'walk-away', means: 'a customer who joins or looks at a line and leaves without being served' },
    ],
    homework: {
      deed: 'Do your first sitting and enter the data',
      how: '1. Go to your line at the planned time with your plan, a phone clock and a notebook. Stay where any customer could stand; no photos, no names. 2. Record 30 to 40 minutes: for each customer, the arrival minute, when service starts and ends, group size, and a tally of anyone who leaves. 3. Note the servers on duty and anything odd. 4. At home, type it into a sheet, check that no end is before its start, and compute the mean gap, the mean service time and ρ. 5. Save the raw log and a copy. Book your second sitting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ise303-15',
    title: 'Project: model it and test one change',
    minutes: 14,
    goals: [
      'Build the model from your own data and check it against what you saw',
      'Test one change with the same random draws and many replications',
      'Say honestly how far the result can be trusted',
    ],
    steps: [
      {
        say: 'Today the numbers become a model. You have the sheet from lesson 6 and your own data. The order of work is: build, check, change, compare.',
        board: {
          title: 'ISE 303 · Lesson 15: Project, the model',
          lines: [
            'Build from your data',
            'Validate: does it match what you saw?',
            'Change one thing, with the same random draws',
            'Compare with a spread, and state the limits',
          ],
        },
      },
      {
        say: 'Set it up. Use your means, or resample your data. About 300 rows, drop the first 50, and run it ten times, pasting each average into a results column.',
        board: {
          title: 'Setting up the model',
          lines: [
            'Gap and service columns from your data',
            '300 customers; drop the first 50 for warm-up',
            'Run 10 times: copy the average, paste as a value',
            'Results column → mean and spread',
            'Keep a note of every setting you used',
          ],
        },
      },
      { say: 'Before you change anything, validate. Run the model as the line is now. Does it give the average wait you actually saw?' },
      {
        check: {
          ask: 'You saw an average wait of 3.1 minutes. Ten runs of your model give 3.4 minutes, give or take 0.8. What do you conclude?',
          replies: [
            'The model is useless, since 3.4 is not 3.1',
            'It is close enough: what you saw lies inside its range',
            'The model is exactly right',
            'Raise the model’s numbers until it says 3.1 every time',
          ],
          right: 1,
          why: 'The observed 3.1 is inside 3.4 ± 0.8, so the model is consistent with the real line. Tuning it to hit 3.1 exactly would hide its faults rather than fix them.',
        },
      },
      { say: 'Write down each setting so a friend could redo your run: rows, warm-up, means, how you drew times. A result you cannot repeat is only a story.' },
      { say: 'If it does not match, look for what the model leaves out: groups, people who walk away, a second server who helps at the rush, a slow start.' },
      {
        say: 'Now one change at a time. The simplest are faster service, a different arrival pattern, or a second server, which takes a little care.',
        board: {
          title: 'Two servers in a sheet',
          lines: [
            'Keep two columns: when server A is free, server B is free',
            'Start = MAX(arrival, the EARLIER of the two free times)',
            'Give the customer to that server; update its free time',
            'Wait = start − arrival, as before',
            'Same random draws for the old and the new design',
          ],
        },
      },
      {
        lab: {
          title: 'Two servers on the table',
          at: 0,
          intro: 'Come to the demonstration table. Luz has two server trays and cards for four customers. We will run the second-server rule by hand.',
          steps: [
            {
              do: 'Customers arrive at minutes 0, 1, 2 and 3',
              see: 'Each needs 4 minutes of service. Customer 1 goes to tray A at 0 and ends at 4. Customer 2 arrives at 1, finds B free, and runs 1 to 5.',
            },
            {
              do: 'Find customer 3’s start',
              ask: 'Customer 3 arrives at minute 2, and both trays are busy. When does service start?',
              replies: ['Minute 2', 'Minute 4', 'Minute 5'],
              right: 1,
              why: 'The earlier of the two free times is tray A at minute 4. Customer 3 waits 2 minutes and runs from 4 to 8.',
            },
            {
              do: 'Place customer 4',
              see: 'Customer 4 arrives at minute 3. Tray A is busy until 8, tray B is free at 5. Customer 4 starts at 5, waits 2 minutes, and ends at 9.',
            },
            {
              do: 'Compare with one server',
              ask: 'With one server the same four customers wait 0, 3, 6 and 9 minutes, an average of 4.5. What is the average with two?',
              replies: ['1.0 minute', '2.5 minutes', '4.5 minutes'],
              right: 0,
              why: 'The waits with two servers are 0, 0, 2 and 2. Their average is 1.0 minute, a big drop for one more server.',
            },
          ],
          record: 'In your own words: in the second-server rule, how do you decide which server takes the next customer?',
          after: 'Whichever frees up first. That is all there is to it.',
        },
      },
      {
        solve: {
          title: 'Two servers, by hand',
          prompt: 'Customers arrive at minutes 0, 0, 1 and 2. Each needs 3 minutes of service. Two servers, first come first served, each taking the next customer when free. What is the average wait in line?',
          answer: 0.75,
          tolerance: 0.01,
          unit: 'minutes',
          hints: [
            'Customers 1 and 2 both start at 0, on separate servers, and end at 3.',
            'Customer 3 (arrived 1) starts at 3: waits 2. Customer 4 (arrived 2) starts at 3: waits 1. Add 0 + 0 + 2 + 1 and divide by 4.',
          ],
          solution: 'Customers 1 and 2 start at 0 and wait 0. Both servers are free at 3. Customer 3 arrived at 1 and starts at 3, waiting 2. Customer 4 arrived at 2 and starts at 3, waiting 1. Total 3, over 4 customers: 0.75 minute.',
          after: 'Three-quarters of a minute. The spreadsheet does this for hundreds.',
        },
      },
      { say: 'For the same customers, one server gives waits of 0, 3, 5 and 7: an average of 3.75. A second server cuts it to 0.75. High ρ makes changes big.' },
      {
        check: {
          ask: 'To compare the old design with a faster-service design in your sheet, why paste the random columns as values first?',
          replies: [
            'So that both designs face the same customers',
            'So that the sheet calculates faster',
            'Because RAND does not work in the second design',
            'So that the answer will always be better',
          ],
          right: 0,
          why: 'If each design drew its own random customers, a difference could be luck. With the same draws, any difference comes from the change.',
        },
      },
      { say: 'Check the model against a formula when you can. A one-server line has an exact answer: use it to prove the sheet, then trust it where none exists.' },
      {
        solve: {
          title: 'The faster-service formula',
          prompt: 'Arrivals are λ = 12 an hour. Service averages 3.6 minutes, so μ = 60 ÷ 3.6 = 16.67 an hour. For one server, `Wq = ρ ÷ (μ − λ)` with ρ = λ ÷ μ. What is the average wait in line in minutes?',
          answer: 9.3,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'ρ = 12 ÷ 16.67 = 0.72. And μ − λ = 4.67 an hour.',
            '0.72 ÷ 4.67 = 0.154 hours. Multiply by 60.',
          ],
          solution: 'ρ = 12 ÷ 16.67 = 0.72. μ − λ = 16.67 − 12 = 4.67. Wq = 0.72 ÷ 4.67 = 0.154 hour, about 9.3 minutes. A 10% faster service cut the wait from 16 minutes (lesson 6’s line, 4-minute service) to 9.3: a big gain, because the line was busy.',
          after: 'Nine point three. Your sheet should land near it.',
        },
      },
      { say: 'Also test the change a little worse than you hope: service only 5% faster, not 10%. If the plan still holds, it is robust. If not, say so.' },
      {
        say: 'Report a change with its spread. If the “before” and “after” ranges overlap a lot, you cannot claim a gain yet. Run more replications.',
        board: {
          title: 'Comparing before and after',
          lines: [
            'Before: 10 runs, mean and half-width',
            'After: same draws, 10 runs, mean and half-width',
            'Ranges far apart: a clear gain',
            'Ranges overlapping heavily: not yet proven; run more',
            'Say what you assumed (no walk-aways, same arrivals)',
          ],
        },
      },
      { say: 'And remember what a model cannot see. A shorter line might bring in more customers, or change how they behave. State that as a limit.' },
      {
        explain: {
          ask: 'In your own words: how do you decide that a change in the model really helps and is not just luck?',
          look: ['same', 'draws', 'replicat', 'range', 'spread', 'overlap'],
          model: 'Run both designs with the same random draws and many replications, and compare the averages with their ranges. A real gain shows ranges well apart. If they overlap a lot, run more or say it is not proven.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Build, validate, change one thing, compare with a spread. Your homework is the model of your own line. Next time you tell its story.' },
    ],
    recap: [
      'Build from your data, run it ten times, drop the warm-up, and validate: the average you observed should lie within the model’s range.',
      'With two servers, the next customer takes whichever server frees first. Start = MAX(arrival, the earlier free time).',
      'Compare designs with the same random draws and many replications. Overlapping ranges do not prove a gain.',
      'Check the sheet against a formula where one exists, and state what the model cannot see.',
    ],
    words: [
      { term: 'validation', means: 'checking that a model matches the real system it stands for' },
      { term: 'same random draws', means: 'using the same random numbers in two designs so only the change differs' },
      { term: 'what-if', means: 'asking a model what would happen if one thing changed' },
      { term: 'assumption', means: 'something the model takes as true without testing, such as no one leaving the line' },
      { term: 'range', means: 'the span of results across runs, such as the mean plus or minus the half-width' },
    ],
    homework: {
      deed: 'Build the model of your line and test one change',
      how: '1. In a sheet, build the one-server model using your own data: your mean gap and mean service time, or resample your recorded times. Use 300 rows and drop the first 50. 2. Run it ten times, pasting each average as a value, and compute the mean and half-width. 3. Compare with the average wait you observed. If they disagree, list what the model leaves out. 4. Paste the random columns as values, change one thing (faster service, or a second server), and run ten more. 5. Make a table of before and after, and write two sentences on whether the gain is clear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ise303-16',
    title: 'Project: the report, and putting it to work',
    minutes: 14,
    goals: [
      'Write a one-page report that leads with its answer and states its limits',
      'Put the project on a résumé and tell it in an interview',
      'Name the tools and the next studies that build on this class',
    ],
    steps: [
      {
        say: 'You have a plan, data and a model. Today you finish: a one-page report, a line for your résumé, and a way to tell the story out loud.',
        board: {
          title: 'ISE 303 · Lesson 16: Project, finish and show',
          lines: [
            'The one-page report',
            'An honest headline and chart',
            'A résumé bullet, a portfolio, an interview story',
            'Tools and studies to learn next',
          ],
        },
      },
      {
        say: 'A manager reads the top of the page and maybe nothing more. So lead with the answer, then show how you know. Here is the layout.',
        board: {
          title: 'One page, in this order',
          lines: [
            'Headline: the answer, with a number',
            'Question and place, in two lines',
            'Method: data collected, model built, in three lines',
            'Result: one chart and the numbers beside it',
            'Recommendation, then limits',
          ],
        },
      },
      { say: 'State the finding, not the topic. Not “Coffee counter study” but: a second register at lunch cut the modeled wait from 9 to 3 minutes.' },
      { say: 'One chart is enough: before and after as two bars, with their ranges. Label the axis with its unit, and put the finding in the chart’s title.' },
      { say: 'The limits section is where trust is earned. Say how many customers and sittings, what you assumed, and what you did not test.' },
      {
        check: {
          ask: 'Your model, run on 60 customers over two lunches, shows a drop in waiting. Which headline is honest?',
          replies: [
            'A second register will cut waits by two-thirds, guaranteed',
            'In my model of two lunches, a second register cut the wait from about 9 to 3 minutes',
            'The shop should buy a register immediately',
            'Waits at the shop are terrible',
          ],
          right: 1,
          why: 'It says what the evidence is, a model of two lunches, and gives the numbers. A guarantee or an order goes beyond what 60 customers can show.',
        },
      },
      {
        solve: {
          title: 'The size of the gain',
          prompt: 'Your model’s average wait falls from 9.0 minutes to 3.0 minutes with a second register. By what percent did the modeled wait fall?',
          answer: 66.7,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'The drop is 9.0 − 3.0 = 6.0 minutes.',
            'Divide the drop by the starting value, 6 ÷ 9.',
          ],
          solution: 'Drop = 9.0 − 3.0 = 6.0 minutes. 6.0 ÷ 9.0 = 0.667, or 66.7%. Always divide by the starting value, not the end value.',
          after: 'Sixty-seven percent. Say “in the model.”',
        },
      },
      { say: 'Share with care: give the shop a copy only if they want one, with no names or photos. You observed their line; you did not audit it.' },
      {
        say: 'Now the résumé. One line: a strong verb, what you did, how, and the result with a true number. Never claim a result you did not measure.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what + method + number',
            'Built a spreadsheet simulation of a campus coffee line',
            'from 60 timed customers; modeled a second register',
            'which cut the simulated wait from 9 to 3 minutes',
            'Say “modeled”, not “cut”, if you changed nothing real',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet, 20 to 45 words, for your project. Start with a strong verb, name the method, and give a true number.',
          starter: '',
          tests: [
            { name: '20 to 45 words', words: [20, 45] },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Names a model or simulation', uses: 'simulat|model|spreadsheet' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for|helped with|worked on' },
            { name: 'One sentence', sentences: [1, 1] },
          ],
          hints: [
            'Start with a verb like Built, Modeled or Analyzed.',
            'Name what: a spreadsheet simulation of the line, based on how many timed customers.',
            'End with the result and a real number, such as the modeled drop in average wait.',
          ],
          solution: 'Built a spreadsheet simulation of a campus coffee line from 60 timed customers and modeled a second register, which cut the simulated average wait from 9 to 3 minutes.',
          review: 'Look for a strong opening verb, a named method, a true number, and a single tight sentence. It must not claim a real result the project did not measure.',
          after: 'One line that tells an employer what you can do.',
        },
      },
      { say: 'Beyond the résumé, keep the one-page report as a PDF and the sheet with identifying details removed. A hiring manager can open it in a minute.' },
      {
        say: 'In an interview, tell it as a short story: the situation, your task, what you did, and the result. About a minute, with one number.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: a busy campus coffee line at lunch',
            'Task: find out if a second register would help',
            'Action: timed 60 customers, built and checked a model',
            'Result: modeled wait from 9 to 3 minutes; and the limits',
            'End by saying what you would test next',
          ],
        },
      },
      {
        say: 'What next? Industry uses simulation tools such as Arena, Simio, AnyLogic and FlexSim, and the free Python library SimPy. Sheets stay the daily tool.',
        board: {
          title: 'What to learn next',
          lines: [
            'Spreadsheets: pivot tables, lookups, charts',
            'A simulation tool: SimPy (free) or one an employer names',
            'Lean Six Sigma belts and ASCM planning credentials',
            'In this hall: ISE 301 Operations Research',
            'and ISE 302 Quality & Process Control',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest thing to say in an interview about this project?',
          replies: [
            'I took a class on simulation',
            'I studied a real line, built and checked a model, and tested a change, with these limits',
            'I am good at spreadsheets',
            'My project proved the shop was run badly',
          ],
          right: 1,
          why: 'It shows the whole method, from the data to the limits. Claiming a class alone says little, and blaming the shop overreaches your evidence.',
        },
      },
      {
        explain: {
          ask: 'Tell your project in two or three plain sentences, as you would to a manager who has no time: the question, what you found, and the limit.',
          look: ['question', 'model', 'wait', 'found', 'limit', 'customers'],
          model: 'I studied the lunch line at a coffee counter and timed 60 customers. My model suggests a second register would cut the average wait from about 9 to 3 minutes. The limit is two lunches of data.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep a copy of the data and the sheet. You may rerun the model in a year when the shop changes, or reuse the method on a new line.' },
      { say: 'You can now study a system, model it, test a change and say honestly what you found. That is a real skill, and the project proves it. Well done.' },
    ],
    recap: [
      'A one-page report leads with the answer and a number, then question, method, one chart, recommendation and limits.',
      'Be honest: say “in my model”, name the sample size, and share with the shop only if they want it, with no names.',
      'A résumé bullet is verb + what + method + a true number. Keep the report and sheet as a portfolio piece.',
      'Tell it in 60 seconds as situation, task, action, result. Next studies: simulation software, Lean Six Sigma, ISE 301 and 302.',
    ],
    words: [
      { term: 'headline', means: 'the first line of a report, stating the finding with a number' },
      { term: 'portfolio', means: 'a small collection of your work that you can show to an employer' },
      { term: 'résumé bullet', means: 'one line on a résumé telling what you did and the result' },
      { term: 'SimPy', means: 'a free Python library for discrete-event simulation' },
      { term: 'Lean Six Sigma', means: 'a set of methods and training levels, called belts, for improving processes' },
    ],
    homework: {
      deed: 'Write the one-page report and your résumé bullet',
      how: '1. Write the one-page report in the order from class: headline with a number, question, method, result, recommendation, limits. 2. Add one chart of before and after with its ranges, unit on the axis. 3. State the limits: customers, sittings, assumptions. 4. Write the résumé bullet and a 60-second spoken version, and say it aloud once to a friend or into your phone. 5. Save the report as a PDF, with no names or photos in it. Share it with the business only if you are sure they want it.',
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
  {
    ask: 'A copy center has 3 machines, each finishing 15 jobs an hour. Jobs arrive at 36 an hour. What is the utilization?',
    replies: ['2.4', '0.80', '0.33', '0.67'],
    right: 1,
    why: 'Capacity is 3 × 15 = 45 an hour, so ρ = 36 ÷ 45 = 0.80. The 2.4 forgets that there are three machines.',
  },
  {
    ask: 'Two clerks, each with their own line, are replaced by two clerks with one shared line. Demand and staff are unchanged. What happens to the average wait?',
    replies: ['It rises, because the line is longer', 'It stays the same', 'It falls, because no clerk idles while someone waits', 'It cannot be known'],
    right: 2,
    why: 'Pooling stops one clerk being idle while a customer waits at the other. The same capacity is used better, so waits fall.',
  },
  {
    ask: 'In a spreadsheet simulation, row 3 has arrival 6, and customer 2’s service ended at 5. Using start = MAX(arrival, last end), when does customer 3 start?',
    replies: ['1', '5', '11', '6'],
    right: 3,
    why: 'MAX(6, 5) = 6. The server was already free when the customer arrived, so there is no wait. Taking the 5 would start service before the customer came.',
  },
  {
    ask: 'Over four weeks the forecast errors (actual minus forecast) are +4, −6, +2 and −8. What is the MAD?',
    replies: ['−2', '5', '20', '0'],
    right: 1,
    why: 'MAD is the average of the sizes: (4 + 6 + 2 + 8) ÷ 4 = 5. The signed average, −2, is the bias.',
  },
  {
    ask: 'Yearly demand is 3,600 units, an order costs $10, and an item costs $20 with a holding rate of 25% a year. What is the EOQ?',
    replies: ['60', '85', '120', '144'],
    right: 2,
    why: 'H = 0.25 × 20 = $5. Q* = √(2 × 3,600 × 10 ÷ 5) = √14,400 = 120.',
  },
  {
    ask: 'A bench needs 4 legs. 60 benches are due in week 6. There are 90 legs on hand and 50 due in week 3. What is the net need for legs?',
    replies: ['100', '150', '240', '60'],
    right: 0,
    why: 'Gross = 60 × 4 = 240. Available = 90 + 50 = 140. Net = 240 − 140 = 100 legs.',
  },
  {
    ask: 'A machine has 90% availability, 80% performance and 95% quality. What is its OEE?',
    replies: ['88%', '75%', '68.4%', '90%'],
    right: 2,
    why: 'OEE is the product: 0.90 × 0.80 × 0.95 = 0.684, or 68.4%. The three losses multiply, so they hurt more than any one suggests.',
  },
  {
    ask: 'You are asked to study a clinic’s waits from its check-in log. Which columns should you ask for?',
    replies: [
      'Arrival, start and end times only',
      'Patient names and birth dates, to match records',
      'Reason for the visit and diagnosis',
      'The whole database, in case it is useful',
    ],
    right: 0,
    why: 'Take the minimum the question needs. Times answer a waiting question. Names, birth dates and diagnoses are protected and not needed.',
  },
  {
    ask: 'After you speed up a bottleneck station, what is the next step in the constraint method?',
    replies: [
      'Stop: the problem is solved for good',
      'Speed up the fastest station',
      'Remove the safety checks to save more time',
      'Find the new bottleneck, since it has probably moved',
    ],
    right: 3,
    why: 'Once the slowest step is faster, another becomes the slowest. The method says to repeat: find where the constraint went and work on that.',
  },
  {
    ask: 'Your model of your line gives 3.4 ± 0.8 minutes and you observed 3.1. Why is that a reasonable check of the model?',
    replies: [
      'Because the model is always right',
      'Because observed 3.1 lies within the model’s range',
      'Because 3.4 and 3.1 are both small numbers',
      'Because the model can be tuned until it says 3.1',
    ],
    right: 1,
    why: 'Validation asks whether reality falls within what the model predicts. An observed value inside the range is consistent. Tuning the model to hit one number would hide its faults.',
  },
];
