// MGT 302 — Operations Management. Professor Gunnar Stavnsbo, the Boardroom
// (the Guild Hall). Processes, capacity and bottlenecks; quality, Lean and Six
// Sigma, and the control chart; scheduling, queues and service operations; and
// improving a process end to end — operations management as it is taught today.
// Its stations: 0 the demonstration table (the waste walk), 1 the boardroom
// table (Rashid, the team lead: sequencing jobs), 2 the project wall (Delphine,
// the project coordinator: cards piling at a bottleneck; an order's journey).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mgt302-1',
    title: 'Processes, capacity and bottlenecks',
    minutes: 13,
    goals: [
      'Map a process and compute each step’s capacity',
      'Find the bottleneck and say what it does to the whole line',
      'Use Little’s Law to connect work in the system, flow rate and time',
    ],
    steps: [
      {
        say: 'Welcome back to the Boardroom. This is the class about how things actually get made and delivered. It is the one I wish I had taken first.',
        board: {
          title: 'MGT 302 · Lesson 1: Processes and bottlenecks',
          lines: [
            'A process turns inputs into outputs in steps',
            'Capacity of a step = what it can do per hour',
            'The slowest step sets the pace: the bottleneck',
            'Little’s Law: work in system = flow rate × time',
          ],
        },
      },
      { say: 'On my factory floor we spent a year speeding up our fastest machine. Output did not move at all. I will show you why, and it is simple.' },
      {
        say: 'Every business is a process. A hospital, a coffee shop, a bank. Inputs go in, steps transform them, outputs come out to a customer.',
        board: {
          title: 'What a process is',
          lines: [
            'Inputs: people, materials, information',
            'Steps: each one adds work or value',
            'Outputs: a product or service for a customer',
            'Draw it as boxes and arrows, in order',
          ],
        },
      },
      { say: 'Four numbers describe a process. Cycle time is how long one step takes for one unit. Throughput is how many units come out per hour.' },
      { say: 'Lead time, or flow time, is how long one unit spends in the whole system. Work in process, or WIP, is how many units are inside right now.' },
      {
        say: 'Capacity is the most a step can do per hour. For one worker or machine, it is one divided by the time per unit.',
        board: {
          title: 'Capacity of a step',
          lines: [
            'Capacity = 1 ÷ time per unit (one worker or machine)',
            '3 minutes a unit → 20 units an hour',
            '2 identical workers side by side → double the capacity',
            'Convert minutes to hours: 60 ÷ minutes per unit',
          ],
        },
      },
      {
        say: 'Take a sandwich shop. Four steps in a row: take the order, one minute; toast, three; assemble, two; wrap, one. One person or toaster at each.',
        board: {
          title: 'The sandwich line',
          lines: [
            'Order: 1 min → 60 an hour',
            'Toast: 3 min → 20 an hour',
            'Assemble: 2 min → 30 an hour',
            'Wrap: 1 min → 60 an hour',
          ],
        },
      },
      { say: 'Orders can come in at 60 an hour. The toaster can only pass 20 an hour. Everything else piles up in front of it or waits behind it.' },
      {
        say: 'The step with the lowest capacity is the bottleneck. It decides the capacity of the whole line, no matter how fast the others are.',
        board: {
          title: 'The bottleneck',
          lines: [
            'Bottleneck = the step with the lowest capacity',
            'Line capacity = the bottleneck’s capacity',
            'Work piles up in front of it',
            'Speeding up another step changes nothing',
            'Speeding up the bottleneck raises the whole line',
          ],
        },
      },
      { say: 'Eliyahu Goldratt made this famous in a 1984 novel, The Goal, and called his approach the theory of constraints. Find the constraint. Work on that.' },
      {
        check: {
          ask: 'A line has three steps with capacities of 40, 15 and 25 units an hour. A manager buys equipment that raises the 40 to 60. What happens to output?',
          replies: [
            'It rises to 60 an hour',
            'It rises to 25 an hour',
            'It stays at 15 an hour',
          ],
          right: 2,
          why: 'The 15 is the bottleneck, so the line makes 15 an hour before and after. Faster work at the 40 step only builds a bigger pile in front of the 15.',
        },
      },
      {
        lab: {
          title: 'Where do the cards pile up?',
          at: 2,
          intro: 'Come over to the project wall. Delphine has a three-column board. Each card moves left to right. Let’s see where they get stuck.',
          steps: [
            {
              do: 'Read the piles',
              see: 'Draft handles 12 cards a day, Edit handles 5 a day, Publish handles 10 a day. Waiting for Edit: 19 cards. Waiting for Publish: 1. Waiting for Draft: 0.',
            },
            {
              do: 'Find the bottleneck',
              ask: 'Which step is the bottleneck?',
              replies: ['Draft', 'Edit', 'Publish'],
              right: 1,
              why: 'Edit has the lowest capacity, 5 a day, and the pile of 19 cards stands in front of it. The pile is the sign.',
            },
            {
              do: 'Speed up Draft',
              ask: 'Mia drafts 20 a day instead of 12. How many cards finish per day?',
              replies: ['20', '12', '5'],
              right: 2,
              why: 'Edit still passes only 5 a day. The pile in front of Edit simply grows faster. The line’s output is the bottleneck’s capacity.',
            },
            {
              do: 'Add a second editor',
              ask: 'A second editor joins, at the same speed. What is the line’s output now?',
              replies: ['12 a day', '10 a day', '5 a day'],
              right: 1,
              why: 'Edit now handles 10 a day. Draft can do 12 and Publish 10, so the line makes 10. Edit and Publish are now tied for slowest.',
            },
            {
              do: 'Read the new piles',
              see: 'The pile before Edit grows far more slowly now. Edit and Publish are tied at 10 a day, so the constraint is moving. Improving a process is hunting the next bottleneck.',
            },
          ],
          record: 'Think of a process you use each week. Where does the work wait the longest?',
          after: 'Delphine says the pile is the signal. Look for the queue and the bottleneck is usually just behind it.',
        },
      },
      {
        solve: {
          title: 'Capacity of the sandwich line',
          prompt: 'The sandwich shop takes orders in 1 minute, toasts in 3, assembles in 2 and wraps in 1. One person or machine does each step. What is the line’s capacity, in sandwiches per hour?',
          answer: 20,
          unit: 'sandwiches per hour',
          hints: [
            'Find each step’s capacity: 60 ÷ minutes per unit.',
            'The capacities are 60, 20, 30 and 60. The line can go no faster than the smallest one.',
          ],
          solution: 'Order 60 ÷ 1 = 60. Toast 60 ÷ 3 = 20. Assemble 60 ÷ 2 = 30. Wrap 60 ÷ 1 = 60. The toaster is the bottleneck, so the line makes 20 an hour. A second toaster takes toast to 40, and assemble at 30 becomes the new limit.',
          after: 'Buy a second toaster and the line goes to 30 an hour, not 40. Assembling becomes the next bottleneck.',
        },
      },
      { say: 'One more measure. Utilization is output divided by capacity. At 20 sandwiches an hour, assembly runs at 20 of its 30.' },
      { say: 'So the bottleneck runs full, and the steps around it have slack. Idle workers beside the bottleneck are not the problem.' },
      {
        say: 'Last, a rule that ties it together, proved by John Little in 1961. In a steady system, average work inside equals flow rate times time spent.',
        board: {
          title: 'Little’s Law',
          lines: [
            'WIP = throughput × flow time',
            'A clinic sees 12 patients an hour, each stays 0.5 hours',
            'WIP = 12 × 0.5 = 6 patients inside at any time',
            'Cut the time, and the WIP falls too',
          ],
        },
      },
      {
        solve: {
          title: 'How long do patients stay?',
          prompt: 'A clinic has on average 8 patients inside at once, and 16 patients arrive per hour. By Little’s Law, how many minutes does the average patient spend there?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Rearrange WIP = flow rate × time into time = WIP ÷ flow rate. Use hours.',
            '8 ÷ 16 = 0.5 hours. Convert to minutes.',
          ],
          solution: 'Time = WIP ÷ flow rate = 8 ÷ 16 = 0.5 hours = 30 minutes. It holds for any steady process: shops, hospitals, factories.',
          after: 'Hold the arrival rate fixed and cut the wait, and the waiting room empties. That is the whole game.',
        },
      },
      {
        check: {
          ask: 'A call center has 30 callers on hold or talking at any moment, and 6 calls finish every minute. By Little’s Law, the average call lasts…',
          replies: ['180 minutes', '5 minutes', '0.2 minutes', '36 minutes'],
          right: 1,
          why: 'Time = WIP ÷ rate = 30 ÷ 6 = 5 minutes. Check the units: callers divided by callers per minute leaves minutes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does speeding up a step that is not the bottleneck not raise the line’s output?',
          look: ['bottleneck', 'slowest', 'pile', 'output', 'capacity'],
          model: 'The line can only pass as much as its slowest step. Extra speed upstream just builds a bigger pile in front of the bottleneck, and extra speed downstream waits for work that does not arrive.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: find the pile, find the slowest step, and put your effort there, because that step is the whole line.' },
    ],
    recap: [
      'A process turns inputs into outputs in steps. Capacity of a step is 1 ÷ time per unit.',
      'The bottleneck is the step with the lowest capacity. It sets the line’s output.',
      'Speeding up a non-bottleneck changes nothing. Speeding up the bottleneck raises output until another step becomes the limit.',
      'Little’s Law: work in the system = flow rate × time in the system.',
    ],
    words: [
      { term: 'process', means: 'a series of steps that turns inputs into outputs for a customer' },
      { term: 'capacity', means: 'the most a step or a process can produce per unit of time' },
      { term: 'bottleneck', means: 'the step with the lowest capacity, which limits the whole process' },
      { term: 'throughput', means: 'how many units a process actually completes per unit of time' },
      { term: 'utilization', means: 'actual output divided by capacity' },
      { term: 'work in process (WIP)', means: 'the number of units currently inside the process' },
      { term: 'Little’s Law', means: 'average work in the system = flow rate × average time in the system' },
    ],
    homework: {
      deed: 'Map one real process and find its bottleneck',
      how: 'Pick a process you can watch: a coffee line, the dining hall, laundry day, your own morning routine. Write the steps in order and time each with your phone. Compute each step’s capacity as 60 ÷ minutes, circle the lowest, and note where a queue forms. Write one change that would raise the bottleneck.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mgt302-2',
    title: 'Quality: Lean and Six Sigma',
    minutes: 14,
    goals: [
      'Name the eight wastes of Lean and spot them in a process',
      'Compute defects per million opportunities and say what Six Sigma aims at',
      'Set control limits and read a control chart',
    ],
    steps: [
      {
        say: 'Quality has two enemies: waste and variation. Lean attacks the first. Six Sigma attacks the second. A control chart shows when variation is real.',
        board: {
          title: 'MGT 302 · Lesson 2: Lean and Six Sigma',
          lines: [
            'Lean: remove waste, keep what the customer values',
            'Six Sigma: reduce defects and variation',
            'DPMO: defects per million opportunities',
            'Control chart: separate signal from noise',
          ],
        },
      },
      { say: 'Lean comes from Toyota, from Taiichi Ohno and colleagues after World War II. The word “lean” came later, from researchers who studied them.' },
      {
        say: 'The starting question is: what does the customer value? Everything else a process does is waste, no matter how busy it looks.',
        board: {
          title: 'Four Lean ideas',
          lines: [
            'Value: defined by the customer, not by us',
            'Flow: remove delays so work keeps moving',
            'Pull: make what is ordered, not what you guess',
            'Kaizen: small improvements, by everyone, every day',
          ],
        },
      },
      {
        say: 'Lean names eight kinds of waste. People remember them with the word DOWNTIME. Learn the list. You will spot them everywhere.',
        board: {
          title: 'Eight wastes: DOWNTIME',
          lines: [
            'Defects · Overproduction · Waiting',
            'Non-utilized talent · Transportation',
            'Inventory · Motion · Extra processing',
            'Motion = people moving, Transportation = things moving',
          ],
        },
      },
      {
        lab: {
          title: 'The waste walk',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out an insurance claim’s journey. Walk it with me and name the waste at each stop.',
          steps: [
            {
              do: 'Follow the form',
              ask: 'A claim form is printed, then sits in a tray for two days before a clerk spends ten minutes checking it. What is the biggest waste?',
              replies: ['Defects', 'Waiting', 'Overproduction'],
              right: 1,
              why: 'Ten minutes of work took two days. The time in the tray is waiting, and it dwarfs the useful work.',
            },
            {
              do: 'Visit the stock room',
              ask: 'Shelves hold two years of blank forms the office rarely uses. Which waste?',
              replies: ['Motion', 'Extra processing', 'Inventory'],
              right: 2,
              why: 'Stock that sits ties up money and space, and it goes out of date. Inventory is a waste even when it feels safe.',
            },
            {
              do: 'Look at the desk',
              ask: 'The same address is typed into three different systems. Which waste?',
              replies: ['Extra processing', 'Transportation', 'Non-utilized talent'],
              right: 0,
              why: 'Doing the same step more than the customer needs is extra processing. Typing it once and sharing it removes two steps.',
            },
            {
              do: 'Watch the clerk',
              ask: 'The clerk walks 40 steps to a shared printer for every form. Which waste?',
              replies: ['Overproduction', 'Waiting', 'Motion'],
              right: 2,
              why: 'People moving more than the work needs is motion. If forms were what was carried between rooms, it would be transportation.',
            },
            {
              do: 'Count the value',
              see: 'Add it up. Ten minutes of real checking inside a two-day journey. Nearly all the rest is waste, and each item is a place to improve.',
            },
          ],
          record: 'Walk through a task you do weekly. Which of the eight wastes do you find?',
          after: 'Most processes are mostly waste. That is not an insult. It is where the improvement is.',
        },
      },
      { say: 'To keep a workplace free of waste, Lean teams use 5S, from five Japanese words. In English they are sort, set in order, shine, standardize, sustain.' },
      {
        check: {
          ask: 'A shop puts a shadow board with an outline of each tool on the wall, so any missing tool is obvious. Which of the 5S is it?',
          replies: ['Sort', 'Set in order', 'Shine', 'Sustain'],
          right: 1,
          why: 'Set in order means a place for everything and everything in its place. Sort would be removing tools nobody needs.',
        },
      },
      { say: 'Now variation. Two machines fill bottles to the same 500-gram average. One stays within a gram. The other swings by ten. Only one is a good machine.' },
      { say: 'Six Sigma began at Motorola in the 1980s. It treats quality as a number: defects per million opportunities, or DPMO.' },
      {
        say: 'Count defects, divide by the chances to go wrong, and scale to a million. “Sigma” is a standard deviation, as in your statistics class.',
        board: {
          title: 'DPMO',
          lines: [
            'DPMO = defects ÷ (units × opportunities each) × 1,000,000',
            '15 defects in 500 invoices, 4 chances each',
            '15 ÷ 2,000 = 0.0075 → 7,500 DPMO',
            'Six Sigma level: 3.4 DPMO (a long-run convention)',
          ],
        },
      },
      {
        solve: {
          title: 'Defects per million',
          prompt: 'A bakery boxes 300 cakes. Each cake has 5 chances to go wrong (size, icing, decoration, label, packaging). Inspectors find 6 defects in all. What is the DPMO?',
          answer: 4000,
          unit: 'DPMO',
          hints: [
            'Opportunities = units × chances each. 300 × 5 = ?',
            '1,500 opportunities. 6 ÷ 1,500 = 0.004. Multiply by 1,000,000.',
          ],
          solution: 'Opportunities = 300 × 5 = 1,500. Defect rate = 6 ÷ 1,500 = 0.004. Times 1,000,000 = 4,000 DPMO. Six Sigma’s 3.4 is over a thousand times better.',
          after: 'Counting chances, not just units, lets you compare a simple job with a complex one.',
        },
      },
      {
        check: {
          ask: 'Three steps in a row each get the work right 95% of the time. About what share of units go through with no defect at all?',
          replies: ['95%', '90%', '85.7%'],
          right: 2,
          why: 'The chances multiply: 0.95 × 0.95 × 0.95 = 0.857. Small defect rates at each step compound across a long process.',
        },
      },
      {
        say: 'The Six Sigma method is five steps, in order, called DMAIC. Define, Measure, Analyze, Improve, Control. We will use it in the last lesson.',
        board: {
          title: 'DMAIC',
          lines: [
            'Define: the problem and the customer',
            'Measure: how big it is, in numbers',
            'Analyze: find the root cause',
            'Improve: test a fix',
            'Control: keep it from slipping back',
          ],
        },
      },
      { say: 'Control is where the chart comes in. Every process varies a little. The question is whether a change you see is ordinary noise or a real signal.' },
      {
        say: 'Walter Shewhart built the control chart at Bell Labs in the 1920s. The center line is the average. The limits are three standard deviations out.',
        board: {
          title: 'The control chart',
          lines: [
            'Center line = the process average',
            'UCL = average + 3σ · LCL = average − 3σ',
            'Inside the limits: normal noise. Leave it alone',
            'Outside, or a run of 8 or so on one side: a signal',
            'Control limits are not the customer’s specs',
          ],
        },
      },
      { say: 'For averages of small samples, divide σ by the square root of the sample size. For single readings, use σ as is. We will use single readings today.' },
      {
        solve: {
          title: 'Control limits for bottle fills',
          prompt: 'A filler averages 500 g per bottle with a standard deviation of 4 g. What is the upper control limit for single bottles, in grams?',
          answer: 512,
          unit: 'g',
          hints: [
            'UCL = average + 3 × standard deviation.',
            '3 × 4 = 12. Add it to 500.',
          ],
          solution: 'UCL = 500 + 3 × 4 = 512 g. LCL = 500 − 12 = 488 g. A bottle at 514 g falls outside the limits and signals a special cause worth investigating.',
          after: 'A bottle at 509 is just noise. Chasing it with adjustments makes the process worse. Leave it alone.',
        },
      },
      {
        check: {
          ask: 'On that chart (center 500, limits 488 and 512), a reading comes in at 513 g. What should the operator do?',
          replies: ['Ignore it. One bottle is only noise', 'Investigate for a special cause', 'Recompute the limits at once', 'Retune the machine without looking'],
          right: 1,
          why: 'A point beyond the control limit is unlikely from normal variation alone. Look for what changed, such as a new batch, a worn part or a different shift, before changing anything.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you leave a process alone when a point is inside the control limits?',
          look: ['noise', 'variation', 'adjust', 'worse', 'signal'],
          model: 'Points inside the limits are normal variation from many small causes. Adjusting for each one adds more variation and makes the process worse. Only a signal outside the limits points to a specific cause worth chasing.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: take waste out, shrink variation, and let the control chart tell you when to act and when to leave well enough alone.' },
    ],
    recap: [
      'Lean removes waste. DOWNTIME lists eight: defects, overproduction, waiting, unused talent, transportation, inventory, motion, extra processing.',
      'DPMO = defects ÷ (units × opportunities) × 1,000,000. Six Sigma’s long-run target is 3.4 DPMO.',
      'DMAIC: define, measure, analyze, improve, control.',
      'Control chart limits are the average ± 3σ. Outside them is a signal. Inside is noise, and adjusting for noise makes things worse.',
    ],
    words: [
      { term: 'Lean', means: 'a way of running operations that removes waste and keeps what the customer values' },
      { term: 'waste', means: 'any step or delay the customer would not pay for' },
      { term: '5S', means: 'sort, set in order, shine, standardize, sustain: a method for an orderly workplace' },
      { term: 'DPMO', means: 'defects per million opportunities' },
      { term: 'DMAIC', means: 'define, measure, analyze, improve, control: the Six Sigma improvement steps' },
      { term: 'control chart', means: 'a chart of a process over time with limits that mark normal variation' },
      { term: 'special cause', means: 'a specific reason for variation beyond normal noise, shown by a point outside the limits' },
    ],
    homework: {
      deed: 'Find the eight wastes in one real routine',
      how: 'Choose a routine you can watch: a lab, a shift, a kitchen, a campus office, your laundry. Walk it once and write one example of each waste you find, using DOWNTIME. Circle the biggest. Then pick one small fix you could try this week and write how you would know it worked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mgt302-3',
    title: 'Scheduling, queues and service operations',
    minutes: 14,
    goals: [
      'Explain why lines form even when capacity exceeds demand',
      'Compute the average wait in a one-server queue',
      'Order jobs with a sequencing rule and compare the results',
    ],
    steps: [
      {
        say: 'Why do you wait? Not only because the shop is understaffed. Lines form because people show up at random, and service times are random too.',
        board: {
          title: 'MGT 302 · Lesson 3: Queues and scheduling',
          lines: [
            'Random arrivals make lines, even with spare capacity',
            'Waits explode as utilization nears 100%',
            'Services cannot be stored. The customer is in the process',
            'Sequencing rules: first come, shortest job, earliest due',
          ],
        },
      },
      { say: 'Picture a coffee counter that can make 12 drinks an hour while 10 customers show up per hour on average. Looks like slack. It is not.' },
      { say: 'Some minutes three customers arrive together and some minutes none. A barista cannot save an idle minute for later. The line grows and then drains.' },
      {
        say: 'Queueing theory gives us names. Arrival rate is lambda, λ. Service rate is mu, μ. Utilization, rho, is λ divided by μ.',
        board: {
          title: 'Queue vocabulary',
          lines: [
            'λ = customers arriving per hour',
            'μ = customers one server can serve per hour',
            'Utilization ρ = λ ÷ μ',
            'Queue = customers waiting. System = waiting + being served',
          ],
        },
      },
      { say: 'The simplest case: one server, random arrivals, random service times, first come, first served. It has exact formulas. Real shops differ a little.' },
      {
        say: 'Memorize two. The average wait in the line is ρ divided by (μ − λ). The average time in the whole system is 1 divided by (μ − λ).',
        board: {
          title: 'One server, random arrivals',
          lines: [
            'Wait in line = ρ ÷ (μ − λ)',
            'Time in system = 1 ÷ (μ − λ)',
            'λ = 10, μ = 12: ρ = 0.833',
            'Wait = 0.833 ÷ 2 = 0.417 h = 25 minutes',
            'Time in system = 1 ÷ 2 = 0.5 h = 30 minutes',
          ],
        },
      },
      { say: 'Check it makes sense: 25 minutes in line plus 5 minutes making the drink is 30 minutes. A server who makes 12 an hour takes 5 minutes each.' },
      {
        say: 'Now watch what happens when arrivals rise by one customer an hour. λ = 11. ρ is now 0.917, and the wait is 0.917 ÷ 1 hours, which is 55 minutes.',
        board: {
          title: 'A small rise in demand',
          lines: [
            'λ = 10: wait 25 minutes (ρ = 0.83)',
            'λ = 11: wait 55 minutes (ρ = 0.92)',
            '10% more customers, more than double the wait',
            'λ = 12: ρ = 1 and the line grows without end',
          ],
        },
      },
      {
        check: {
          ask: 'A clinic’s waiting time is acceptable at 80% utilization, and demand grows until it is 95%. What does queueing theory predict?',
          replies: [
            'The wait grows slightly, in proportion to demand',
            'The wait grows much faster than demand, since lines explode near 100% utilization',
            'The wait stays the same',
          ],
          right: 1,
          why: 'Wait is ρ ÷ (μ − λ). As λ approaches μ, the bottom shrinks toward zero and the wait balloons. Running near 100% is a recipe for long lines.',
        },
      },
      {
        solve: {
          title: 'How long is the line?',
          prompt: 'A desk serves 12 customers an hour. Customers arrive at 9 an hour, randomly. With one server, what is the average wait in line, in minutes? Use ρ ÷ (μ − λ).',
          answer: 15,
          unit: 'minutes',
          hints: [
            'ρ = λ ÷ μ = 9 ÷ 12 = 0.75. And μ − λ = 3.',
            'Wait = 0.75 ÷ 3 = 0.25 hours. Convert to minutes.',
          ],
          solution: 'ρ = 9 ÷ 12 = 0.75. Wait = 0.75 ÷ (12 − 9) = 0.25 hours = 15 minutes. Time in the system would be 1 ÷ 3 hours = 20 minutes.',
          after: 'To cut waits, add a server, shorten the service time, or smooth the arrivals. Any of them lowers utilization.',
        },
      },
      { say: 'Services differ from factories in one big way. You cannot make a haircut ahead and store it. Idle time is lost, and the customer is in the process.' },
      { say: 'How waiting feels matters as much as the clock. Service researchers find waits feel longer when they are unoccupied, unexplained or uncertain.' },
      { say: 'So good operations say how long the wait will be, give people something to do, and treat the urgent first. An emergency room sorts by need.' },
      {
        say: 'Now scheduling. When work waits at a machine or a desk, which job goes first? A rule decides. Here are three common ones.',
        board: {
          title: 'Sequencing rules',
          lines: [
            'FCFS: first come, first served. Simple and fair',
            'SPT: shortest processing time first. Lowest average finish',
            'EDD: earliest due date first. Smallest worst lateness',
            'SPT can leave long jobs waiting a long time',
          ],
        },
      },
      {
        lab: {
          title: 'Sequencing three repair jobs',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has three repair jobs and one bench. He wants customers to wait as little as possible. Let’s compare two orders.',
          steps: [
            {
              do: 'Lay out the jobs',
              see: 'Job A takes 5 hours. Job B takes 2. Job C takes 8. All three are waiting at hour 0. The bench does one job at a time without stopping.',
            },
            {
              do: 'Run A, B, C in arrival order',
              ask: 'Under first come, first served, when does job B finish?',
              replies: ['Hour 7', 'Hour 2', 'Hour 15'],
              right: 0,
              why: 'A finishes at hour 5, then B takes 2 more hours, so B finishes at hour 7. C finishes at hour 15.',
            },
            {
              do: 'Average the finish times',
              ask: 'A finishes at 5, B at 7, C at 15. What is the average finish time?',
              replies: ['7', '15', '9'],
              right: 2,
              why: '(5 + 7 + 15) ÷ 3 = 27 ÷ 3 = 9 hours. That is the average time a customer waits to get the job back.',
            },
            {
              do: 'Run shortest first: B, A, C',
              ask: 'B finishes at 2, A at 7, C at 15. What is the average finish time now?',
              replies: ['8 hours', '9 hours', '10 hours'],
              right: 0,
              why: '(2 + 7 + 15) ÷ 3 = 24 ÷ 3 = 8 hours. Same jobs, same bench, one hour less on average, just from the order.',
            },
            {
              do: 'Add due dates',
              ask: 'Now each job has a promised date and the worry is that no job is very late. Which rule fits best?',
              replies: ['Longest job first', 'Earliest due date first', 'Random order'],
              right: 1,
              why: 'Earliest due date first minimizes the worst lateness. Shortest first is best for the average, but it can leave a long job waiting past its date.',
            },
          ],
          record: 'Which rule do you use for your own tasks? Would another one serve you better?',
          after: 'Rashid keeps one more rule: tell the customer the date, and keep it. Honest dates beat fast promises.',
        },
      },
      {
        check: {
          ask: 'Shortest processing time first lowers the average finish time. What is its main risk?',
          replies: [
            'Long jobs can wait a very long time, even past their due dates',
            'It raises the average wait',
            'It needs more workers',
          ],
          right: 0,
          why: 'Short jobs keep jumping ahead of the long one. The average looks good, but the customer with the long job may be badly served.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a small rise in customers cause a big rise in waiting when a server is already busy?',
          look: ['utilization', 'random', 'capacity', 'queue', 'full'],
          model: 'When a server is nearly full, there is little slack to absorb random bursts of arrivals, so each burst makes a line that takes a long time to clear. A small extra load removes the little slack that was left, and waits balloon.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: keep utilization below the edge, tell people how long it will be, and choose the sequencing rule that fits the goal.' },
    ],
    recap: [
      'Lines form from random arrivals and service times, even when average capacity exceeds demand.',
      'One server: wait in line = ρ ÷ (μ − λ), time in system = 1 ÷ (μ − λ). Waits grow fast as utilization nears 100%.',
      'Services cannot be stored, and perceived waiting matters. Explain, occupy and prioritize.',
      'FCFS is simple, SPT gives the lowest average finish, EDD the smallest worst lateness.',
    ],
    words: [
      { term: 'arrival rate', means: 'how many customers or jobs arrive per unit of time (λ)' },
      { term: 'service rate', means: 'how many one server can serve per unit of time (μ)' },
      { term: 'utilization', means: 'the share of a server’s capacity that is in use, λ ÷ μ' },
      { term: 'queue', means: 'the customers or jobs waiting for service' },
      { term: 'FCFS', means: 'first come, first served: a sequencing rule' },
      { term: 'SPT', means: 'shortest processing time first: a rule that lowers the average finish time' },
      { term: 'EDD', means: 'earliest due date first: a rule that lowers the worst lateness' },
    ],
    homework: {
      deed: 'Time a real line and estimate its utilization',
      how: 'Watch a real line for 15 minutes: a coffee counter, a campus office, a checkout. Count how many people arrive, then time how long one server takes per person. Compute λ and μ per hour, then ρ = λ ÷ μ. Write what you would change first: add a server, speed the service, or tell people how long it will be.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mgt302-4',
    title: 'Improving a process end to end',
    minutes: 14,
    goals: [
      'Measure how much of a lead time is real work',
      'Find the biggest problem with a Pareto chart and its cause with the five whys',
      'Test a fix with PDCA and make the gain stick',
    ],
    steps: [
      {
        say: 'Last lesson. Everything from the term comes together: map it, measure it, find the biggest problem, find the cause, test a fix, and hold the gain.',
        board: {
          title: 'MGT 302 · Lesson 4: Improve end to end',
          lines: [
            'Define the problem as a number',
            'Map the whole process, including the waits',
            'Pareto: find the vital few. Five whys: find the cause',
            'PDCA: test small, then hold the gain',
          ],
        },
      },
      { say: 'Start with a problem written as a number. “Orders are slow” is a complaint. “Orders take 6 days against a goal of 3” is a problem someone can work on.' },
      { say: 'Next, map the process from the customer’s request to the customer’s receipt, end to end. Include the waiting. That is where the time hides.' },
      {
        say: 'For each step, write the work time and the wait time. This is a value-stream map. Then compute how much of the total is real work.',
        board: {
          title: 'Process cycle efficiency',
          lines: [
            'Lead time = all the time from request to delivery',
            'Value-added time = time spent actually working on it',
            'PCE = value-added time ÷ lead time',
            'Many service processes are only a few percent',
          ],
        },
      },
      {
        solve: {
          title: 'How much of the time is work?',
          prompt: 'An order takes 10 hours from request to delivery. Only 30 minutes of that is time someone spends working on it. What is the process cycle efficiency, as a percent?',
          answer: 5,
          unit: 'percent',
          hints: [
            'Use the same unit for both. 10 hours is how many minutes?',
            '10 hours = 600 minutes. PCE = 30 ÷ 600.',
          ],
          solution: '10 hours = 600 minutes. PCE = 30 ÷ 600 = 0.05 = 5%. Ninety-five percent of the lead time is waiting or other non-work, so the biggest chance is in the waits.',
          after: 'Most of the time was spent waiting. Cutting waits usually beats rushing the work.',
        },
      },
      { say: 'Now choose where to dig. You cannot fix everything. Joseph Juran called the few causes that matter most the “vital few.” The tool is a Pareto chart.' },
      {
        say: 'A Pareto chart sorts problems from biggest to smallest. Often a couple of causes make most of the trouble. It is a rule of thumb, not a law.',
        board: {
          title: 'Pareto: complaints by cause',
          lines: [
            'Late delivery: 45',
            'Wrong item: 30',
            'Damaged: 15',
            'Other: 10',
            'First two = 75 of 100 complaints',
          ],
        },
      },
      {
        check: {
          ask: 'Complaints this month: late 48, wrong item 22, damaged 20, rude 6, other 4. Where should the team dig first?',
          replies: ['Rude, since people remember it', 'Damaged, since it is easiest', 'Late, the biggest cause', 'All five equally'],
          right: 2,
          why: 'Late is 48 of 100 complaints, nearly half. Fixing the biggest cause moves the total most. The rest can wait their turn.',
        },
      },
      { say: 'Once you pick a problem, find its root cause. A simple tool from Toyota is the five whys: ask why, then ask why of the answer, about five times.' },
      {
        say: 'Late orders. Why? Packing waited. Why? No labels. Why? The printer jams. Why? Wrong label stock. Why? Purchasing buys the cheapest, with no spec.',
        board: {
          title: 'Five whys',
          lines: [
            'Orders late → packing waited → labels missing',
            '→ printer jams → wrong label stock',
            '→ purchasing has no spec for it',
            'Fix at the root: a spec. Not “tell packing to hurry”',
          ],
        },
      },
      { say: 'Five is a guide, not a rule. Stop when the answer is something you can fix. And the whys should lead to a process, not a person.' },
      {
        lab: {
          title: 'An order’s journey at the project wall',
          at: 2,
          intro: 'Come over to the project wall. Delphine has drawn one order’s trip on cards. She will show you how she improves it end to end.',
          steps: [
            {
              do: 'Read the journey',
              see: 'Entry: 10 minutes of work, then it waits 4 hours. Credit check: 15 minutes of work, then it waits 20 hours. Packing: 30 minutes, then it waits 8 hours.',
            },
            {
              do: 'Choose the target',
              ask: 'Which step offers the biggest chance to shorten the whole trip?',
              replies: ['The packing work, 30 minutes', 'The entry work, 10 minutes', 'The wait after credit check, 20 hours'],
              right: 2,
              why: 'The 20-hour wait is by far the largest block of time. Packing 30 minutes faster would barely change the trip.',
            },
            {
              do: 'Ask why, five times',
              ask: 'The orders wait because one person approves all of them, and she is out on Fridays. What is the root cause?',
              replies: ['She works too slowly', 'There is only one approver and no backup', 'Too many orders arrive'],
              right: 1,
              why: 'The wait comes from the design of the process, one point of approval with no cover, not from her effort. Blaming her would fix nothing.',
            },
            {
              do: 'Plan a small trial',
              ask: 'Which trial follows Plan, Do, Check, Act?',
              replies: [
                'Replace the whole order system next month',
                'Tell everyone to hurry',
                'Train a backup approver, track the wait for two weeks, then compare',
              ],
              right: 2,
              why: 'It is small, it has a measure, and it ends with a comparison. A huge change risks a huge mistake, and “hurry” changes nothing.',
            },
            {
              do: 'Check the result',
              ask: 'After two weeks the average wait fell from 20 hours to 6. What now?',
              replies: [
                'Write it into the standard process, name an owner, keep charting the wait',
                'Declare victory and stop measuring',
                'Start five new changes at once',
              ],
              right: 0,
              why: 'The gain only lasts if it becomes the standard way, someone owns it, and a chart would show it slipping. Otherwise people drift back.',
            },
          ],
          record: 'Pick a process in your life. Where is its longest wait, and what is the root cause?',
          after: 'Delphine’s cards show one more thing: the wait, not the work, was the whole problem.',
        },
      },
      {
        say: 'That small trial was PDCA, the Plan-Do-Check-Act cycle from Walter Shewhart and W. Edwards Deming. Try it small, measure, then adopt, adjust or drop.',
        board: {
          title: 'PDCA and holding the gain',
          lines: [
            'Plan: pick a change and predict the result',
            'Do: try it small',
            'Check: compare with the prediction',
            'Act: adopt it, adjust it, or drop it',
            'Hold: standard work, an owner, a control chart',
          ],
        },
      },
      { say: 'One warning. Improving one step can hurt the whole line. A department that cuts its own cost may push work onto another. Judge end to end.' },
      { say: 'Measure what the customer feels: total lead time, defects they see, cost per order. Local numbers can look great while the customer waits longer.' },
      {
        check: {
          ask: 'A packing team cuts its own time per order by 10%, but the extra boxes it makes pile up in front of shipping. What went wrong?',
          replies: [
            'Packing improved a step that is not the bottleneck, so the whole line gained nothing',
            'Nothing. Every local improvement helps the customer',
            'Packing should have worked more slowly',
          ],
          right: 0,
          why: 'A local gain that does not touch the bottleneck builds only a pile. This is why you improve the whole process end to end, with the customer’s measure.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the next step after a successful trial to make it standard work and keep a chart, not simply to stop?',
          look: ['standard', 'drift', 'owner', 'chart', 'slip'],
          model: 'People drift back to old habits unless the new way becomes the normal way, someone owns it, and a chart shows when it slips. A gain nobody maintains fades, and the problem returns.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course. Map it, measure it, find the vital few, find the cause, test small, and hold the gain. Go improve something real.' },
    ],
    recap: [
      'State the problem as a number, then map the whole process, including the waits.',
      'Process cycle efficiency = value-added time ÷ lead time. Most of the time is usually waiting.',
      'Pareto finds the vital few causes. The five whys find a root cause in the process, not a person.',
      'Test small with Plan-Do-Check-Act, then make the gain standard, owned and charted.',
    ],
    words: [
      { term: 'lead time', means: 'the total time from a customer’s request to delivery' },
      { term: 'process cycle efficiency', means: 'value-added time divided by lead time' },
      { term: 'value-stream map', means: 'a map of every step and wait from request to delivery' },
      { term: 'Pareto chart', means: 'a chart of causes sorted from largest to smallest, to show the vital few' },
      { term: 'five whys', means: 'asking why repeatedly to move from a symptom to a root cause' },
      { term: 'PDCA', means: 'Plan-Do-Check-Act: a cycle for testing a change on a small scale' },
      { term: 'standard work', means: 'the agreed, written best way to do a task, kept up to date' },
    ],
    homework: {
      deed: 'Run one small improvement on a real process',
      how: 'Pick a process you control: study routine, a club task, a household chore. Write the problem as a number. Map the steps with times and waits. Find the longest wait, ask why five times, and pick one small change. Try it for a week, record the result, and write whether you will make it standard.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mgt302-5',
    title: 'Harder lines: parallel stations, setups and batches',
    minutes: 13,
    goals: [
      'Find the bottleneck when some steps have several workers',
      'Work out the capacity of a step that needs a setup before each batch',
      'Catch the four mistakes people make when they size a line',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice on messier lines, the kind you will meet at work, until the method is yours.',
        board: {
          title: 'MGT 302 · Practice: harder lines',
          lines: [
            'Several workers at a step: multiply the capacity',
            'Setups: a step loses time before every batch',
            'Demand matters: the market can be the limit',
            'Method: units first, then capacity, then compare',
          ],
        },
      },
      { say: 'Real lines rarely have one person at each step. A clinic has two nurses and four doctors. A kitchen has three cooks on the grill.' },
      {
        say: 'With identical workers in parallel, add their capacity. Two nurses who each take 6 minutes a patient can see 10 + 10 = 20 patients an hour.',
        board: {
          title: 'Parallel workers',
          lines: [
            'One worker: 60 ÷ minutes per unit, per hour',
            'n workers at the step: n × (60 ÷ minutes)',
            'Nurses: 2 × (60 ÷ 6) = 20 an hour',
            'Doctors: 4 × (60 ÷ 15) = 16 an hour',
          ],
        },
      },
      { say: 'Worked case. A walk-in clinic: check-in takes 2 minutes with one clerk. Vitals take 6 minutes with two nurses.' },
      { say: 'The visit takes 15 minutes with four doctors. Checkout takes 3 minutes with one clerk. Now you find the bottleneck.' },
      { say: 'Write each step’s capacity per hour first, in a column. Then circle the smallest. That habit alone prevents most errors.' },
      {
        solve: {
          title: 'The walk-in clinic',
          prompt: 'Check-in: 2 minutes, 1 clerk. Vitals: 6 minutes, 2 nurses. Doctor visit: 15 minutes, 4 doctors. Checkout: 3 minutes, 1 clerk. How many patients an hour can the clinic serve?',
          answer: 16,
          unit: 'patients per hour',
          hints: [
            'Capacity of a step = number of workers × (60 ÷ minutes).',
            'Check-in 30, vitals 20, doctors 16, checkout 20. The line is only as fast as the smallest.',
          ],
          solution: 'Check-in 1 × 60 ÷ 2 = 30. Vitals 2 × 60 ÷ 6 = 20. Doctors 4 × 60 ÷ 15 = 16. Checkout 1 × 60 ÷ 3 = 20. The doctors are the bottleneck: 16 patients an hour.',
          after: 'Notice the doctors were the bottleneck even though there were four of them. Count people, not just minutes.',
        },
      },
      {
        say: 'Now setups. A printer must be cleaned and loaded before each new design. That time makes nothing. Bigger batches spread it over more units.',
        board: {
          title: 'A step with a setup',
          lines: [
            'Time for a batch = setup + batch size × time per unit',
            'Capacity = batch size ÷ time for a batch',
            'Setup 20 min, 0.5 min a shirt, batch of 40:',
            '40 ÷ (20 + 20) = 1 shirt a minute = 60 an hour',
          ],
        },
      },
      {
        solve: {
          title: 'Bigger batches at the screen printer',
          prompt: 'The same printer: a 20-minute setup, then 0.5 minutes per shirt. The shop now runs batches of 80 shirts. What is the printer’s capacity, in shirts per hour?',
          answer: 80,
          unit: 'shirts per hour',
          hints: [
            'Time for a batch = 20 + 80 × 0.5 minutes.',
            'That is 60 minutes for 80 shirts. How many in one hour?',
          ],
          solution: 'Time for a batch = 20 + 80 × 0.5 = 60 minutes. Capacity = 80 shirts ÷ 60 minutes × 60 = 80 shirts an hour, up from 60 with batches of 40.',
          after: 'Bigger batches raise capacity, but they also raise inventory and the wait for one custom order. It is a trade-off.',
        },
      },
      {
        check: {
          ask: 'Doubling the batch size raised the printer’s capacity. What does it cost?',
          replies: [
            'Nothing. Bigger batches are always better',
            'More shirts waiting in piles, and a longer wait for a small custom order',
            'A longer setup each time',
          ],
          right: 1,
          why: 'Each batch now holds more finished work before it moves on, so inventory and lead time grow. Lean’s answer is to shorten the setup itself, so small batches cost little.',
        },
      },
      { say: 'Shigeo Shingo, working with Toyota, taught teams to cut setups from hours to minutes, a method called SMED. Short setups make small batches cheap.' },
      { say: 'One trick of SMED: do the setup work you can while the machine still runs, such as laying out the next ink. Only the rest stops the line.' },
      { say: 'Now one more on your own, at the wall. This time, watch the demand as well as the capacity.' },
      {
        lab: {
          title: 'The print shop at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has cards for a print shop’s three steps. Let’s size the line the way you would on a real job.',
          steps: [
            {
              do: 'Read the steps',
              see: 'Design check: 4 minutes an order, 1 person. Printing: 30-minute setup, then 30 minutes of printing, per order. Packing: 10 minutes an order, 1 person. Each order is one batch.',
            },
            {
              do: 'Size the printer',
              ask: 'Each order takes the printer 30 + 30 = 60 minutes. How many orders an hour can it do?',
              replies: ['2', '1', '0.5'],
              right: 1,
              why: 'One order an hour. Design check can do 15 an hour and packing 6, so printing is the bottleneck by far.',
            },
            {
              do: 'Halve the setup',
              ask: 'A quicker cleaning method cuts setup to 15 minutes. Now how many orders an hour?',
              replies: ['About 1.33', '2', '1.5'],
              right: 0,
              why: '60 ÷ (15 + 30) = 1.33 orders an hour. The printer is still the bottleneck, but the whole shop now makes a third more.',
            },
            {
              do: 'Check the demand',
              ask: 'Customers order only 0.8 orders an hour. Is the printer still the shop’s constraint?',
              replies: ['Yes, it is the slowest step', 'No, demand is lower than every step’s capacity'],
              right: 1,
              why: 'Every step can do more than customers ask. The constraint is now the market, so the next gain comes from selling, not from the printer.',
            },
          ],
          record: 'In your own words: how can a step be the slowest and still not be the constraint?',
          after: 'Delphine’s rule: compare every capacity with demand before you spend a cent. Sometimes the fix is in sales.',
        },
      },
      {
        say: 'Four mistakes I see in real reports. Each one gives a confident, wrong answer. Check your own work against this list every time.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Forgetting how many workers or machines a step has',
            'Mixing minutes and hours in one sum',
            'Leaving out setup time',
            'Never comparing capacity with real demand',
          ],
        },
      },
      { say: 'How I check my own work: write every capacity in the same unit, per hour. Then ask if the pile on the floor stands where my math says.' },
      {
        check: {
          ask: 'Your math says packing is the bottleneck, but on the floor the pile is in front of printing. What should you do first?',
          replies: [
            'Trust the math and add a packer',
            'Recheck the numbers, such as setups or how many printers really run',
            'Trust the floor and ignore the math',
          ],
          right: 1,
          why: 'When the math and the floor disagree, something is missing from the math: a setup, a breakdown, a worker shared with another job. Find it before acting.',
        },
      },
      {
        note: {
          prompt: 'Write the four mistakes in your own words, and one way you will catch each one in your own work.',
          example: 'Mixing units: I will write every capacity per hour before comparing.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: count the workers, include the setups, use one unit, and compare with demand before you name the bottleneck.' },
    ],
    recap: [
      'Parallel identical workers add capacity: n × (60 ÷ minutes per unit) per hour.',
      'With a setup, capacity = batch size ÷ (setup + batch size × time per unit).',
      'Bigger batches raise capacity but also inventory and waiting. Shorter setups (SMED) are the better fix.',
      'If demand is below every step’s capacity, the market is the constraint.',
    ],
    words: [
      { term: 'parallel stations', means: 'two or more workers or machines doing the same step side by side' },
      { term: 'setup time', means: 'time spent preparing a machine or station before a batch, when nothing is made' },
      { term: 'batch size', means: 'how many units are made after one setup' },
      { term: 'SMED', means: 'single-minute exchange of dies: methods to shorten setups' },
      { term: 'market constraint', means: 'when demand, not capacity, limits how much a business sells' },
    ],
    homework: {
      deed: 'Size a real process with parallel workers or a setup',
      how: '1. Choose a process with more than one worker at a step or a setup, such as a cafeteria line, a laundromat or a print center.\n2. With your phone, time each step for five units and count the workers or machines at each.\n3. Write each step’s capacity per hour, setups included.\n4. Circle the bottleneck and write whether demand or capacity is the real limit.\n5. Note where the pile actually forms and whether it matches your math.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mgt302-6',
    title: 'Takt time, line balancing and kanban',
    minutes: 13,
    goals: [
      'Compute takt time from available time and demand',
      'Find the fewest workers a line needs and how well it is balanced',
      'Set a work-in-process limit and predict the lead time with Little’s Law',
    ],
    steps: [
      {
        say: 'Lean in practice. Today we turn three Lean ideas into numbers you can use on a real line: takt time, balance and kanban limits.',
        board: {
          title: 'MGT 302 · Practice: takt, balance, kanban',
          lines: [
            'Takt time = available time ÷ customer demand',
            'Every step must finish within takt',
            'Fewest workers = total work content ÷ takt, rounded up',
            'Kanban: cap the work in process to keep it flowing',
          ],
        },
      },
      { say: 'Takt is German for a beat, as in music. It is how often the customer needs one unit. Your line should keep that beat, no faster, no slower.' },
      { say: 'Faster than takt builds piles nobody ordered, which is overproduction. Slower than takt leaves customers waiting.' },
      {
        say: 'Worked case. A shift is 8 hours, 480 minutes, less a 30-minute break: 450 minutes. Customers want 90 units a shift. Takt is 450 ÷ 90 = 5 minutes.',
        board: {
          title: 'Takt time',
          lines: [
            'Available time: 480 − 30 break = 450 minutes',
            'Demand: 90 units a shift',
            'Takt = 450 ÷ 90 = 5 minutes a unit',
            'Any step over 5 minutes cannot keep up',
          ],
        },
      },
      {
        solve: {
          title: 'Takt time for a meal-kit line',
          prompt: 'A meal-kit line runs one 8-hour shift with two 15-minute breaks. Customers order 150 kits a shift. What is the takt time, in minutes per kit?',
          answer: 3,
          unit: 'minutes per kit',
          hints: [
            'Available time = 480 minutes − 30 minutes of breaks.',
            '450 minutes ÷ 150 kits.',
          ],
          solution: 'Available time = 480 − 2 × 15 = 450 minutes. Takt = 450 ÷ 150 = 3 minutes a kit. Every station must finish its share of a kit within 3 minutes.',
          after: 'Takt is set by the customer, not the factory. If demand changes, takt changes, and the line is rebalanced.',
        },
      },
      { say: 'Now balance. Add up the work time of every task for one unit. That is the work content. Divide by takt to get the fewest stations you could use.' },
      { say: 'Tasks must keep their order, and a task cannot be split between two people. So grouping them is the real work.' },
      {
        say: 'Round up, since you cannot hire four tenths of a person. Then check how evenly the work is spread. That is the balance efficiency.',
        board: {
          title: 'Line balancing',
          lines: [
            'Work content = sum of all task times for one unit',
            'Fewest stations = work content ÷ takt, round up',
            'Balance efficiency = work content ÷ (stations × takt)',
            '22 min ÷ 5 = 4.4 → 5 stations; 22 ÷ 25 = 88%',
          ],
        },
      },
      {
        solve: {
          title: 'How many stations?',
          prompt: 'The meal-kit line has a takt of 3 minutes. The tasks for one kit add up to 17 minutes of work. What is the fewest number of stations the line can use?',
          answer: 6,
          unit: 'stations',
          hints: [
            'Divide the work content by takt: 17 ÷ 3.',
            '17 ÷ 3 = 5.67. You cannot have part of a station.',
          ],
          solution: '17 ÷ 3 = 5.67, rounded up to 6 stations. Balance efficiency = 17 ÷ (6 × 3) = 94%. The other 6% is idle time spread across stations.',
          after: 'The fewest stations is a floor, not a promise. Tasks come in lumps, so a real balance sometimes needs one more.',
        },
      },
      {
        lab: {
          title: 'Balancing Rashid’s assembly line',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has five task cards for building a lamp, and a takt of 7 minutes. Let’s group them into stations.',
          steps: [
            {
              do: 'Read the task cards',
              see: 'A: base, 4 min. B: wire, 3 min. C: stem, 2 min. D: shade, 4 min. E: test and box, 3 min. They must be done in this order. Total: 16 minutes.',
            },
            {
              do: 'Find the floor',
              ask: 'Takt is 7 minutes and the work content is 16. What is the fewest number of stations?',
              replies: ['2', '3', '4'],
              right: 1,
              why: '16 ÷ 7 = 2.29, rounded up to 3. Two stations would need 8 minutes each, over takt.',
            },
            {
              do: 'Group the cards',
              ask: 'Which grouping keeps every station within 7 minutes?',
              replies: ['A+B | C+D | E', 'A | B+C+D | E', 'A+B+C | D | E'],
              right: 0,
              why: 'A+B is 7, C+D is 6, E is 3: all within takt. B+C+D is 9 and A+B+C is 9, both over.',
            },
            {
              do: 'Score the balance',
              ask: 'Three stations at takt 7 hold 16 minutes of work. What is the balance efficiency?',
              replies: ['About 76%', 'About 94%', '100%'],
              right: 0,
              why: '16 ÷ (3 × 7) = 16 ÷ 21 = 0.76. The idle time sits mostly at station three, which has only 3 minutes of work.',
            },
          ],
          after: 'Grouping is trial and error with a rule: never break the task order, and never go over takt.',
        },
      },
      {
        check: {
          ask: 'A line with takt 6 minutes has stations of 6, 5 and 5 minutes. What is its balance efficiency?',
          replies: ['100%', 'About 89%', 'About 83%'],
          right: 1,
          why: 'Work content is 16. Stations × takt = 3 × 6 = 18. 16 ÷ 18 = 0.89, so about 89%. The idle 11% sits at the two shorter stations.',
        },
      },
      { say: 'Now kanban. The word means a signal card. A team puts a limit on how many items may be in a stage at once, and starts new work only when one leaves.' },
      {
        say: 'Why limit work? Little’s Law. With throughput fixed, more work in process means a longer lead time. A WIP limit keeps the lead time short.',
        board: {
          title: 'Kanban and WIP limits',
          lines: [
            'A WIP limit caps how many items are in progress',
            'Pull: start new work only when an item finishes',
            'Lead time = WIP ÷ throughput (Little’s Law)',
            'WIP 6, finish 3 a day → 2 days’ lead time',
          ],
        },
      },
      {
        check: {
          ask: 'A team finishes 4 tasks a week and has 20 in progress. It sets a WIP limit of 8 and still finishes 4 a week. About what happens to lead time?',
          replies: ['It stays at 5 weeks', 'It falls from 5 weeks to 2 weeks', 'It doubles'],
          right: 1,
          why: 'Lead time = WIP ÷ throughput. 20 ÷ 4 = 5 weeks before, 8 ÷ 4 = 2 weeks after. The same work gets done, each item just waits less.',
        },
      },
      { say: 'The usual mistake is to start everything at once to look busy. Busy is not the goal. Finished is the goal. Stop starting, start finishing.' },
      { say: 'Software teams, hospitals and offices use kanban boards too: a card per item, a column per stage, a number at the top of each column.' },
      { say: 'When a column is full, people help finish what is in it instead of starting more. That is the whole trick.' },
      {
        explain: {
          ask: 'In your own words: why does a WIP limit shorten lead time even if the team works no faster?',
          look: ['Little', 'lead time', 'waiting', 'throughput', 'limit'],
          model: 'Lead time equals work in process divided by throughput. If the team finishes the same amount but has fewer items open at once, each item spends less time waiting in a pile, so it is done sooner.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: takt from the customer, stations from the work content, and a WIP limit to keep the lead time short.' },
    ],
    recap: [
      'Takt time = available time ÷ demand. Every station must finish within it.',
      'Fewest stations = work content ÷ takt, rounded up. Balance efficiency = work content ÷ (stations × takt).',
      'Kanban caps work in process and pulls new work only when an item finishes.',
      'With throughput fixed, Little’s Law says a smaller WIP gives a shorter lead time.',
    ],
    words: [
      { term: 'takt time', means: 'available working time divided by customer demand: the pace the customer sets' },
      { term: 'work content', means: 'the total task time needed to make one unit' },
      { term: 'line balancing', means: 'grouping tasks into stations so each fits within takt' },
      { term: 'balance efficiency', means: 'work content divided by stations times takt' },
      { term: 'kanban', means: 'a signal card or board column used to pull work and cap work in process' },
      { term: 'WIP limit', means: 'the most items allowed in a stage at once' },
    ],
    homework: {
      deed: 'Set a WIP limit on your own task list for one week',
      how: '1. List every task you have started but not finished. Count them: that is your WIP.\n2. Make a three-column board on paper or in a free app: To do, Doing, Done.\n3. Set a limit of three in Doing. Start nothing new until one finishes.\n4. Each day, write how many tasks you finished.\n5. After a week, divide WIP by tasks finished per day to estimate your lead time, before and after.',
      link: 'https://www.atlassian.com/agile/kanban/wip-limits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mgt302-7',
    title: 'Reading real control charts',
    minutes: 14,
    goals: [
      'Set limits for a chart of sample averages and a chart of percent defective',
      'Read a chart for the common signals and avoid tampering',
      'Judge whether a stable process can meet the spec with Cp and Cpk',
    ],
    steps: [
      {
        say: 'In unit one you charted single readings. Real teams usually chart small samples, or the share of defects. Today we do both, with real-looking data.',
        board: {
          title: 'MGT 302 · Practice: control charts',
          lines: [
            'X-bar chart: averages of small samples',
            'p chart: share of units defective',
            'Signals: a point out, a long run, a steady trend',
            'Capability: can a stable process meet the spec?',
          ],
        },
      },
      { say: 'An X-bar chart plots the average of a few units taken together, say four bottles every hour. Averages vary less than single bottles do.' },
      { say: 'Take each sample at the same rhythm and in the same way, such as four bottles in a row at the top of each hour. Consistency makes the chart honest.' },
      {
        say: 'So the limits are tighter. Divide σ by the square root of the sample size. With σ = 6 mL and samples of 4, the averages’ σ is 6 ÷ 2 = 3.',
        board: {
          title: 'X-bar chart limits',
          lines: [
            'σ of averages = σ ÷ √n',
            'Limits = process average ± 3 × σ ÷ √n',
            'Average 250 mL, σ = 6 mL, n = 4',
            '250 ± 3 × 3 → limits 241 and 259 mL',
          ],
        },
      },
      {
        solve: {
          title: 'Limits for coffee bag weights',
          prompt: 'A roaster fills bags that average 340 g with a standard deviation of 5 g. Every hour it weighs a sample of 25 bags and charts their average. What is the upper control limit, in grams?',
          answer: 343,
          unit: 'g',
          hints: [
            'σ of the averages = 5 ÷ √25.',
            '5 ÷ 5 = 1 g. UCL = 340 + 3 × 1.',
          ],
          solution: 'σ of averages = 5 ÷ √25 = 1 g. UCL = 340 + 3 × 1 = 343 g. LCL = 337 g. An hourly average of 344 g would be a signal, even though single bags vary far more.',
          after: 'Big samples make tight limits. A small shift in the process shows up fast.',
        },
      },
      { say: 'Many processes do not give a measurement, only good or bad: a late delivery, a wrong order. For those, chart the share defective. That is a p chart.' },
      { say: 'Keep the sample size steady, such as 100 deliveries a day. If it changes from day to day, the limits change too.' },
      {
        say: 'Its σ comes from the average share p and the sample size n: the square root of p times (1 − p) divided by n.',
        board: {
          title: 'p chart limits',
          lines: [
            'p = average share defective',
            'σ = √( p × (1 − p) ÷ n )',
            'Limits = p ± 3σ; a negative lower limit becomes 0',
            'p = 0.10, n = 100: σ = 0.03 → 1% to 19%',
          ],
        },
      },
      {
        solve: {
          title: 'Late deliveries on a p chart',
          prompt: 'A courier checks 100 deliveries a day. On average 10% are late. Using p ± 3σ with σ = √(p(1 − p) ÷ n), what is the upper control limit, as a percent?',
          answer: 19,
          unit: 'percent',
          hints: [
            'p(1 − p) ÷ n = 0.10 × 0.90 ÷ 100 = 0.0009.',
            '√0.0009 = 0.03. UCL = 0.10 + 3 × 0.03.',
          ],
          solution: 'σ = √(0.10 × 0.90 ÷ 100) = √0.0009 = 0.03. UCL = 0.10 + 0.09 = 0.19, or 19%. LCL = 0.01, or 1%. A day with 22 late is a signal; a day with 15 late is noise.',
          after: 'A bad day at 15% feels like a crisis. The chart says it is ordinary. Save your energy for real signals.',
        },
      },
      {
        lab: {
          title: 'Read three charts at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have three week-long charts from a real-looking bakery. Tell me which ones need action.',
          steps: [
            {
              do: 'Read chart one',
              ask: 'Loaf weights wander up and down, all inside the limits, no pattern. What do you do?',
              replies: ['Adjust the scale after each high loaf', 'Leave the process alone'],
              right: 1,
              why: 'This is common-cause noise. Adjusting after each point is tampering, and Deming showed it makes the variation worse.',
            },
            {
              do: 'Read chart two',
              ask: 'Nine points in a row sit above the center line, all inside the limits. What does it suggest?',
              replies: ['A shift in the process worth investigating', 'Nothing, since all are inside'],
              right: 0,
              why: 'A long run on one side is very unlikely by chance. Something changed, perhaps a new flour batch or a recalibrated scale.',
            },
            {
              do: 'Read chart three',
              ask: 'Six points in a row each rise above the last. What might it be?',
              replies: ['A trend, like a wearing part or rising oven heat', 'A one-time accident'],
              right: 0,
              why: 'A steady climb points to something that changes gradually. Find it before the points cross a limit.',
            },
            {
              do: 'Check the history',
              see: 'The chart’s limits were set from a month that included a broken mixer. Those limits are too wide and hide signals. Recompute them from a stable period.',
            },
          ],
          record: 'Write the three signals in your own words and what each might mean on a real line.',
          after: 'Two rules: never set limits from a period with a known special cause, and never act on noise.',
        },
      },
      { say: 'Last, capability. A chart tells you a process is stable. It does not tell you the customer is happy. For that, compare the spread with the spec.' },
      { say: 'Capability only means something for a stable process. If the chart shows signals, fix those first, then measure capability.' },
      {
        say: 'Cp compares the spec’s width with six σ. Cpk also checks whether the process is centered. Many firms ask for Cpk of 1.33 or more.',
        board: {
          title: 'Capability',
          lines: [
            'Cp = (upper spec − lower spec) ÷ 6σ',
            'Cpk = nearer spec distance from the mean ÷ 3σ',
            'Cp ≥ 1.33 is a common target. Below 1: defects',
            'Cpk below Cp: the process is off center',
          ],
        },
      },
      {
        solve: {
          title: 'Is the filler capable?',
          prompt: 'The spec for a bottle is 490 to 510 mL. The filler is stable, centered at 503 mL, with σ = 2.5 mL. What is its Cpk? Give two decimals.',
          answer: 0.93,
          tolerance: 0.01,
          hints: [
            'Distance from the mean to each spec: 510 − 503 = 7, and 503 − 490 = 13. Take the smaller.',
            'Cpk = 7 ÷ (3 × 2.5) = 7 ÷ 7.5.',
          ],
          solution: 'The nearer spec is 510, 7 mL away. Cpk = 7 ÷ 7.5 = 0.93. Cp = 20 ÷ 15 = 1.33, so the spread is fine; centering the filler at 500 would bring Cpk up to 1.33.',
          after: 'Cp was fine and Cpk was not. The fix is to re-center, not to buy a better machine.',
        },
      },
      {
        check: {
          ask: 'A manager draws the customer’s spec limits on the control chart and uses them as control limits. What is wrong?',
          replies: [
            'Nothing, they mean the same thing',
            'Spec limits come from the customer, not from the process’s own data',
            'Spec limits should be three times wider',
          ],
          right: 1,
          why: 'Control limits come from the process’s own data. Spec limits come from the customer. Mixing them is one of the most common mistakes on real shop floors.',
        },
      },
      {
        check: {
          ask: 'A process has Cp of 1.5 but Cpk of 0.8. What is the most likely fix?',
          replies: ['Re-center the process average', 'Reduce the spread with a new machine', 'Widen the spec'],
          right: 0,
          why: 'A good Cp means the spread fits the spec. A low Cpk means it sits off center. Moving the average back is usually cheap and quick.',
        },
      },
      { say: 'Here is how to check your own chart before you show it: limits from stable data, the right σ for the sample size, and specs kept off it.' },
      { say: 'And date every point. When a signal shows, the date is how you find what changed that day.' },
      {
        explain: {
          ask: 'In your own words: what is the difference between a process being in control and being capable?',
          look: ['stable', 'spec', 'limits', 'customer', 'spread'],
          model: 'In control means it is stable: its points stay inside limits set from its own data. Capable means its spread fits inside the customer’s spec. A process can be stable and still make defects if its natural spread is wider than the spec.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: chart averages or shares, act only on signals, and check capability against the spec before you promise a customer anything.' },
    ],
    recap: [
      'X-bar limits = average ± 3σ ÷ √n. p chart σ = √(p(1 − p) ÷ n).',
      'Signals: a point outside, a long run on one side, a steady trend. Adjusting for noise is tampering.',
      'Never use spec limits as control limits, and never set limits from a period with a known special cause.',
      'Cp compares spread with the spec. Cpk also checks centering. 1.33 is a common target.',
    ],
    words: [
      { term: 'X-bar chart', means: 'a control chart of the averages of small samples' },
      { term: 'p chart', means: 'a control chart of the share of units that are defective' },
      { term: 'tampering', means: 'adjusting a stable process in response to normal noise, which adds variation' },
      { term: 'common cause', means: 'the many small, ordinary sources of variation in a stable process' },
      { term: 'process capability', means: 'how well a stable process’s spread fits inside the customer’s spec' },
      { term: 'Cpk', means: 'a capability index that accounts for how far the process is off center' },
    ],
    homework: {
      deed: 'Chart 15 days of one real measure and read it for signals',
      how: '1. Pick a number you can record each day: your commute in minutes, minutes to fall asleep, a store’s line length at noon.\n2. Record it for 15 days in a free spreadsheet.\n3. Compute the average and standard deviation (=AVERAGE and =STDEV.S), then limits at ± 3σ.\n4. Make a line chart with the center and both limits.\n5. Write which points, if any, are signals and what changed on those days.',
      link: 'https://asq.org/quality-resources/control-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mgt302-8',
    title: 'Staffing a line and scheduling to due dates',
    minutes: 13,
    goals: [
      'Choose how many servers a service needs to stay under a utilization target',
      'Explain why one shared line beats separate lines',
      'Sequence jobs by due date and measure their lateness',
    ],
    steps: [
      {
        say: 'Last practice lesson. Queues and schedules, the two places where managers most often guess. Today we stop guessing.',
        board: {
          title: 'MGT 302 · Practice: staffing and due dates',
          lines: [
            'Servers needed: keep utilization under a target',
            'Staff for the peak hour, not the daily average',
            'One shared line beats separate lines',
            'Tardiness = finish − due date, or zero if early',
          ],
        },
      },
      { say: 'With several servers, utilization is arrivals divided by the total service rate: λ ÷ (c × μ), where c is the number of servers.' },
      { say: 'Check it with three servers who each serve 10 an hour, and 24 arrivals an hour: 24 ÷ 30 is 80% busy.' },
      {
        say: 'From lesson 3 you know waits explode near 100%. So pick a target, often 80% to 85% for a busy service, and staff until you are under it.',
        board: {
          title: 'How many servers?',
          lines: [
            'Utilization = λ ÷ (c × μ)',
            'Servers needed: c ≥ λ ÷ (μ × target), round up',
            'λ = 50 an hour, 6-minute service: μ = 10',
            'Target 80%: c ≥ 50 ÷ 8 = 6.25 → 7 servers',
          ],
        },
      },
      {
        solve: {
          title: 'Staffing the help desk',
          prompt: 'In its busiest hour a campus help desk gets 45 visitors. Each visit takes 8 minutes on average. The manager wants utilization at or below 80%. How many staff are needed that hour?',
          answer: 8,
          unit: 'staff',
          hints: [
            'μ = 60 ÷ 8 = 7.5 visitors an hour per staff member.',
            'c ≥ 45 ÷ (7.5 × 0.8) = 45 ÷ 6 = 7.5. Round up.',
          ],
          solution: 'μ = 7.5 an hour. c ≥ 45 ÷ (7.5 × 0.8) = 7.5, rounded up to 8 staff. With 8, utilization = 45 ÷ 60 = 75%. With 6 it would be 100% and the line would never clear.',
          after: 'For exact waits with several servers, analysts use Erlang C. Free calculators online do the math from these same inputs.',
        },
      },
      {
        check: {
          ask: 'A shop averages 20 customers an hour over the day, but 60 arrive from noon to 1. A manager staffs for 20. What happens at noon?',
          replies: ['Nothing, the average covers it', 'A long line, since the peak is three times the average', 'The line is shorter at noon'],
          right: 1,
          why: 'Staff for the peak, not the day’s average. The average hides the busy hour, and the busy hour is when customers walk out.',
        },
      },
      { say: 'A powerful fact: pooling. Three tellers each with their own line make longer average waits than the same three tellers sharing one line.' },
      { say: 'In separate lines, one teller can sit idle while another line is long. One shared line keeps every server busy whenever anyone is waiting.' },
      { say: 'Pooling has limits. Specialists cannot always cover for each other, and one very long line can scare people away. Use judgment.' },
      {
        say: 'That is why banks and airports use one snaking line. It also feels fairer: no one watches the next line move faster.',
        board: {
          title: 'Pooling',
          lines: [
            'Separate lines: idle servers while others queue',
            'One shared line: no server idle while anyone waits',
            'Same staff, shorter average wait',
            'Fairer too: first in, first served',
          ],
        },
      },
      {
        say: 'Scheduling to dates has three numbers worth tracking. Know which one your customer cares about before you pick a rule.',
        board: {
          title: 'Measuring a schedule',
          lines: [
            'Lateness = finish − due date; negative means early',
            'Worst lateness: the biggest single delay',
            'Number of late jobs: broken promises',
            'Average finish time: how long customers wait',
          ],
        },
      },
      { say: 'Now due dates. Lateness is finish time minus due date. Negative means early. Count only the late part and it is called tardiness.' },
      {
        solve: {
          title: 'Earliest due date first',
          prompt: 'Three jobs wait at hour 0. A: 3 hours, due at hour 4. B: 2 hours, due at hour 6. C: 4 hours, due at hour 8. Run them by earliest due date (A, B, C). How many hours late is the latest job?',
          answer: 1,
          unit: 'hours',
          hints: [
            'Finish times in order: A at 3, B at 3 + 2, C at 5 + 4.',
            'A finishes at 3 (due 4), B at 5 (due 6), C at 9 (due 8).',
          ],
          solution: 'A finishes at 3, due 4: on time. B finishes at 5, due 6: on time. C finishes at 9, due 8: 1 hour late. The worst lateness is 1 hour, and that is the least any order can do here.',
          after: 'Earliest due date first minimizes the worst lateness. Tell C’s customer now, not at hour 8.',
        },
      },
      {
        lab: {
          title: 'Rashid’s Friday schedule',
          at: 1,
          intro: 'Come to the boardroom table. Rashid tried shortest-job-first on the same three jobs. Let’s see how it compares with due dates.',
          steps: [
            {
              do: 'Run shortest first: B, A, C',
              ask: 'B finishes at 2, A at 5, C at 9. Which jobs are late?',
              replies: ['Only C', 'A and C', 'None'],
              right: 1,
              why: 'A finishes at 5 but was due at 4, one hour late. C finishes at 9, due at 8, one hour late. Two late jobs, two hours in total.',
            },
            {
              do: 'Compare with due dates',
              ask: 'Earliest due date gave one job one hour late. Which rule served these customers better?',
              replies: ['Shortest first', 'Earliest due date'],
              right: 1,
              why: 'With promised dates, earliest due date kept the worst lateness and the number of late jobs lower. Shortest first won only on the average finish.',
            },
            {
              do: 'Read the whiteboard',
              see: 'Rashid writes: choose the rule by the promise. Average speed, use shortest first. Dates promised, use earliest due date. And call any late customer before the date.',
            },
          ],
          after: 'The rule you pick is a choice about which customers to serve best. Make it on purpose.',
        },
      },
      {
        check: {
          ask: 'A repair shop promises dates to every customer and wants as few broken promises as possible. Which rule is the best starting point?',
          replies: ['First come, first served', 'Earliest due date first', 'Longest job first'],
          right: 1,
          why: 'Earliest due date first is designed around promised dates. First come ignores them, and longest first makes things worse.',
        },
      },
      { say: 'A mistake people make: they promise every customer the same short date. Quote dates from the real schedule, not from hope.' },
      {
        explain: {
          ask: 'In your own words: why do three tellers sharing one line give shorter waits than three separate lines?',
          look: ['idle', 'shared', 'pooling', 'busy', 'wait'],
          model: 'In separate lines a teller can be idle while customers wait in another line. With one shared line, any free teller takes the next customer, so no capacity is wasted while anyone waits, and the average wait falls.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: staff the peak to a utilization target, share one line, and schedule by the promise you made.' },
    ],
    recap: [
      'Utilization with c servers = λ ÷ (c × μ). Staff the peak hour to stay under a target such as 80%.',
      'One shared line (pooling) gives shorter waits than separate lines with the same staff.',
      'Lateness = finish − due date; tardiness counts only the late part. Earliest due date first keeps the worst lateness low.',
      'Pick the sequencing rule by the promise you made, and tell late customers early.',
    ],
    words: [
      { term: 'servers', means: 'the people or machines that serve customers in a queue, c in the formulas' },
      { term: 'peak hour', means: 'the busiest hour of the day, which staffing must cover' },
      { term: 'pooling', means: 'sharing one queue among several servers instead of separate queues' },
      { term: 'lateness', means: 'finish time minus due date; negative when a job is early' },
      { term: 'tardiness', means: 'lateness counted only when positive: how late a job is, zero if on time' },
      { term: 'Erlang C', means: 'a standard formula for waits in a queue with several servers' },
    ],
    homework: {
      deed: 'Find a service’s peak hour and size its staff',
      how: '1. Pick a service you can watch at two times of day: a café, library desk or campus office.\n2. Count arrivals for 15 minutes at a quiet time and again at the busiest time. Multiply each by four for an hourly rate.\n3. Time five services and find μ per hour.\n4. Compute the staff needed at the peak for 80% utilization.\n5. Compare with how many actually work then, and write one sentence on what you saw.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mgt302-9',
    title: 'On the job: the café owner’s lunch rush',
    minutes: 14,
    goals: [
      'Run a short, fair time study of a real service with a stopwatch and a spreadsheet',
      'Turn the study into a costed recommendation',
      'Write it to the owner in a short, clear email',
    ],
    steps: [
      {
        say: 'This unit is the job itself. Each lesson is a request from a real kind of client. Today: a café owner named Rosa, and her lunch line.',
        board: {
          title: 'MGT 302 · On the job: the lunch rush',
          lines: [
            'The client: Rosa, owner of a busy café',
            'Her words: “The line goes out the door at noon”',
            'Your job: find why, price a fix, tell her plainly',
            'Tools: a phone stopwatch, a spreadsheet, an email',
          ],
        },
      },
      { say: 'First, turn her complaint into a question with a number. How many customers come at noon, and how many can the café serve in that hour?' },
      { say: 'You will watch the real lunch hour, so ask first. Rosa agrees, and she tells her staff why you are there before you arrive.' },
      { say: 'Bring only what the job needs: a phone stopwatch, a notes app or clipboard, and a spot near the counter where you are not in the way.' },
      {
        say: 'A time study is simple. Count arrivals in the hour. Time each step for a dozen customers. Log it all in a spreadsheet, one row per customer.',
        board: {
          title: 'The time study sheet',
          lines: [
            'Columns: time in, step, start, end, minutes',
            '=AVERAGE() of each step’s minutes',
            'Capacity per hour = workers × 60 ÷ average minutes',
            'Count walkouts: people who leave without buying',
          ],
        },
      },
      {
        check: {
          ask: 'Why time a dozen customers at each step rather than just one?',
          replies: ['One is enough if you watch carefully', 'Step times vary, so the average of many is closer to the truth', 'It makes the study look busier'],
          right: 1,
          why: 'One drink might be a plain coffee, the next a four-part latte. Averaging many customers smooths out the luck of the draw.',
        },
      },
      {
        lab: {
          title: 'Plan a fair time study',
          at: 1,
          intro: 'Come to the boardroom table. Rashid ran a kitchen for years. He will play Rosa’s shift lead, and you plan how to watch the rush.',
          steps: [
            {
              do: 'Tell the staff',
              ask: 'The shift lead asks, “Are you here to see who is slow?” What do you say?',
              replies: ['Yes, Rosa wants names', 'No. I am timing the steps of the process, not judging people'],
              right: 1,
              why: 'Measure the process, not the person. Staff who feel watched speed up for a day or hide problems, and your numbers go wrong.',
            },
            {
              do: 'Pick what to time',
              ask: 'Which gives the truest picture of the rush?',
              replies: ['A quiet 3 PM hour', 'The real noon hour, on two different days'],
              right: 1,
              why: 'Study the hour the client is worried about, and more than once, so one odd day does not fool you.',
            },
            {
              do: 'Keep it private',
              ask: 'Should the sheet record customers’ names or faces?',
              replies: ['No. Only times and counts', 'Yes, to be thorough'],
              right: 0,
              why: 'You need minutes, not identities. Collect the least personal data the job needs. It is kinder and it keeps the client out of trouble.',
            },
            {
              do: 'Read the results',
              see: 'Noon to 1: 60 customers arrive. One cashier takes 1 minute each. One barista takes 1.5 minutes a drink. Rosa’s count: 14 people left without buying.',
            },
          ],
          record: 'Write how you would explain a time study to the staff in two sentences.',
          after: 'Good data starts with trust. Rashid says the best studies are the ones the staff help with.',
        },
      },
      { say: 'Now the math from lesson 5. The cashier can serve 60 an hour. The barista can make 60 ÷ 1.5 = 40 drinks an hour. Arrivals are 60.' },
      { say: 'So the barista is the bottleneck, short by 20 an hour. The cashier is at 100% too, so fixing the barista alone will move the line to the register.' },
      {
        say: 'Now price it. A second barista from 11:45 to 1:15 costs a little each day. The walkouts cost something too. Compare the two.',
        board: {
          title: 'Price the fix',
          lines: [
            'Cost: extra barista hours × hourly wage',
            'Lost sales: walkouts × average ticket',
            'Compare per day, then per month',
            'Also count the customers who never come back',
          ],
        },
      },
      {
        solve: {
          title: 'What do the walkouts cost?',
          prompt: 'Rosa counts 14 walkouts each lunch. Her average ticket is $9.50. How many dollars in sales does she lose each lunch?',
          answer: 133,
          unit: 'dollars',
          hints: [
            'Multiply walkouts by the average ticket.',
            '14 × 9.50.',
          ],
          solution: '14 × $9.50 = $133 a lunch. Over 22 working days that is about $2,926 a month in sales, before counting regulars who stop coming.',
          after: 'Lost sales are not lost profit. Rosa still keeps only her margin, but the gap is large.',
        },
      },
      {
        solve: {
          title: 'What does a second barista cost?',
          prompt: 'A second barista would work from 11:45 to 1:15 each day at $18 an hour. What does that cost per day, in dollars?',
          answer: 27,
          unit: 'dollars',
          hints: [
            '11:45 to 1:15 is an hour and a half.',
            '1.5 × 18.',
          ],
          solution: '1.5 hours × $18 = $27 a day. Even if only a third of the $133 in lost sales is profit, about $44, the extra barista pays for herself.',
          after: 'In the U.S. check your state for rules on short shifts. Some places require a minimum number of paid hours.',
        },
      },
      {
        check: {
          ask: 'With a second barista, drinks capacity is 80 an hour. What happens next?',
          replies: ['The line disappears for good', 'The register, at 60 an hour and 100% busy, becomes the limit', 'Nothing changes'],
          right: 1,
          why: 'At 100% utilization the register will build a line from random arrivals. Recommend a second step too, such as a mobile order queue or a second till at noon.',
        },
      },
      { say: 'Offer a cheap option too. A mobile order queue or a shorter noon menu can cut the barista’s minutes per drink at almost no cost.' },
      { say: 'A client wants an answer she can act on today. Lead with the finding, then the fix, its cost, and how you will know it worked.' },
      {
        say: 'Keep the jargon out. Rosa does not need lambda or rho. She needs “one barista can make 40 drinks an hour, and 60 people want one.”',
        board: {
          title: 'The client email',
          lines: [
            'Line 1: what you found, in one sentence',
            'Then: the fix and what it costs',
            'Then: a two-week trial and what you will measure',
            'Plain words, real numbers, no jargon',
          ],
        },
      },
      {
        code: {
          title: 'Write the email to Rosa',
          kind: 'write',
          prompt: 'Write Rosa a short email: what limits the lunch rush, the fix you recommend with its daily cost, and a two-week trial with what you will measure. Use plain words and the numbers from the study.',
          starter: 'Hi Rosa, the line is long because it is busy.',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'Three to five paragraphs', paragraphs: [3, 5] },
            { name: 'Names the barista as the limit', uses: '\\bbarista', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\d' },
            { name: 'Proposes a two-week trial', uses: '\\b(two|2)[- ]weeks?\\b', flags: 'i' },
            { name: 'Says what you will measure', uses: '\\b(measure|track|count)', flags: 'i' },
            { name: 'Leaves out the jargon', lacks: '\\b(utilization|lambda|rho|throughput)\\b|λ|ρ', flags: 'i' },
          ],
          hints: [
            'Open with the finding: one barista can make 40 drinks an hour, and 60 people come at noon.',
            'Then the fix and its cost ($27 a day for a second barista from 11:45 to 1:15), then a two-week trial where you count walkouts and time the line.',
          ],
          solution: 'Hi Rosa,\n\nI watched the noon hour on Tuesday and Thursday. About 60 customers come in, but one barista can make about 40 drinks an hour, so the line backs up at the coffee bar. You also lost about 14 customers a day who left without buying.\n\nI recommend a second barista from 11:45 to 1:15. At $18 an hour that costs $27 a day, while the walkouts cost about $133 a day in sales.\n\nLet’s try it for two weeks. I will count walkouts and time the line at 12:30 each day, and we can decide together after that.\n\nThanks,\nSam',
          review: 'The professor looks for the finding stated first in plain words, a clear fix with its daily cost, a short trial with a measure, real numbers from the study, and no jargon.',
          after: 'Short, numbered and plain. Rosa can say yes to that today.',
        },
      },
      {
        note: {
          prompt: 'Write three rules for studying someone else’s workplace fairly, in your own words.',
          example: 'Ask the owner first and tell the staff why I am there.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: ask first, measure the process not the people, price the fix, and write it so the owner can say yes.' },
    ],
    recap: [
      'A time study logs arrivals and step times in a spreadsheet, at the hour that matters, on more than one day.',
      'Measure the process, not the people. Tell staff why you are there and collect no personal data you do not need.',
      'Price both sides: the fix’s cost against the sales lost to walkouts.',
      'Write the client a plain email: finding, fix and cost, a short trial and its measure.',
    ],
    words: [
      { term: 'time study', means: 'timing the steps of a real process to find each step’s average time' },
      { term: 'walkout', means: 'a customer who leaves a line without buying' },
      { term: 'average ticket', means: 'the average amount a customer spends per visit' },
      { term: 'trial', means: 'a short, measured test of a change before it is made permanent' },
    ],
    homework: {
      deed: 'Time a real service rush and write a one-paragraph finding',
      how: '1. With the manager’s permission, or in a public place where you are a customer, watch a busy hour at a café, cafeteria or shop.\n2. Count arrivals and time ten customers at each step on your phone. Record no names or faces.\n3. Put the times in a spreadsheet and compute each step’s capacity.\n4. Write one paragraph to the owner in plain words: the limit, one fix and what it would cost.\n5. Keep it. You do not need to send it unless they asked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mgt302-10',
    title: 'On the job: keeping the shelves stocked',
    minutes: 14,
    goals: [
      'Compute how much to order with the economic order quantity',
      'Set a reorder point with safety stock',
      'Write a reorder rule that staff can follow',
    ],
    steps: [
      {
        say: 'Today’s client is Theo, who runs a bike repair shop. He runs out of inner tubes on Saturdays, yet his storeroom is full of parts he never sells.',
        board: {
          title: 'MGT 302 · On the job: inventory',
          lines: [
            'The client: Theo, owner of a bike repair shop',
            'Problem: tubes run out, slow parts pile up',
            'How much to order: economic order quantity',
            'When to order: the reorder point',
          ],
        },
      },
      { say: 'Inventory is a waste in Lean terms, but too little stops the work. The job is to hold just enough of the right things.' },
      { say: 'Start with his records. Most shop point-of-sale systems export a year of sales by item. That file is your demand data.' },
      { say: 'Two costs pull against each other. Ordering often costs time and shipping each time. Holding a lot ties up cash and space.' },
      {
        say: 'The economic order quantity, or EOQ, is the order size where those two costs balance. It is a formula from 1913 that is still used today.',
        board: {
          title: 'Economic order quantity',
          lines: [
            'EOQ = √( 2 × D × S ÷ H )',
            'D = units used a year',
            'S = cost to place one order',
            'H = cost to hold one unit for a year',
          ],
        },
      },
      {
        solve: {
          title: 'How many tubes per order?',
          prompt: 'Theo sells 1,200 tubes a year. Each order costs him $50 in shipping and time. Holding one tube for a year costs $3 (cash tied up, space, damage). What is the EOQ, in tubes?',
          answer: 200,
          unit: 'tubes',
          hints: [
            '2 × 1,200 × 50 = 120,000. Divide by 3.',
            '120,000 ÷ 3 = 40,000. Take the square root.',
          ],
          solution: 'EOQ = √(2 × 1,200 × 50 ÷ 3) = √40,000 = 200 tubes. That is 1,200 ÷ 200 = 6 orders a year, about one every two months.',
          after: 'EOQ is flat near its best point, so 180 or 240 costs almost the same. Round to what the supplier sells.',
        },
      },
      { say: 'Now when to order. Theo’s supplier takes 7 days to deliver. He must order while he still has enough to last those 7 days.' },
      {
        say: 'Demand is not steady, so add a cushion, called safety stock. The reorder point is daily demand times lead time, plus safety stock.',
        board: {
          title: 'The reorder point',
          lines: [
            'Reorder point = daily demand × lead time + safety stock',
            'Daily demand = 1,200 ÷ 300 open days = 4 tubes',
            'Lead time = 7 days → 28 tubes used while waiting',
            'Safety stock covers busy weeks and late trucks',
          ],
        },
      },
      {
        solve: {
          title: 'When should Theo reorder?',
          prompt: 'Theo uses 4 tubes a day on average. The supplier takes 7 days. He keeps 12 tubes of safety stock for busy Saturdays. At what stock level should he reorder?',
          answer: 40,
          unit: 'tubes',
          hints: [
            'Tubes used during the lead time = 4 × 7.',
            '28 + 12 safety stock.',
          ],
          solution: 'Reorder point = 4 × 7 + 12 = 40 tubes. When the count falls to 40, he orders 200. The 12 extra cover a busy week or a late delivery.',
          after: 'Safety stock is the price of uncertainty. A more reliable supplier lets you hold less.',
        },
      },
      {
        check: {
          ask: 'Theo’s supplier becomes unreliable, sometimes taking 12 days instead of 7. What should change first?',
          replies: ['The EOQ', 'The safety stock and reorder point', 'Nothing'],
          right: 1,
          why: 'Longer, less certain lead times mean more tubes are used before the truck comes. Raise the safety stock, and with it the reorder point.',
        },
      },
      {
        lab: {
          title: 'The two-bin system on the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine runs a hospital supply room. She will show you how a reorder point becomes something staff can see.',
          steps: [
            {
              do: 'Look at the shelf',
              see: 'Each item sits in two bins, front and back. The back bin holds exactly the reorder point. A card in it says the item, the supplier and how many to order.',
            },
            {
              do: 'Empty the front bin',
              ask: 'A nurse takes the last pack from the front bin. What happens next?',
              replies: ['She starts on the back bin and puts its card in the order box', 'She orders nothing until both bins are empty'],
              right: 0,
              why: 'Opening the back bin is the signal. No one has to count or remember. This is kanban for supplies.',
            },
            {
              do: 'Judge a critical item',
              ask: 'A clinic’s gauze and a gift shop’s keychains both run out sometimes. Which needs more safety stock?',
              replies: ['The keychains, since they sell more', 'The gauze, since running out can harm a patient'],
              right: 1,
              why: 'Set safety stock by what a stockout costs. For items that keep people safe, the cost of running out is far higher than holding a few more.',
            },
            {
              do: 'Check the dates',
              see: 'New stock goes to the back, old stock comes forward: first in, first out. Anything with an expiry date is checked on a schedule, so nothing is used past its date.',
            },
          ],
          record: 'Which items in your home would suit a two-bin system?',
          after: 'Delphine’s point: a rule only works if it is easy to follow on the busiest day.',
        },
      },
      { say: 'Back to Theo’s storeroom full of slow parts. Count how much money sits in each item. Often a few items hold most of the value.' },
      {
        say: 'This is ABC analysis, Pareto again. A items: watch closely and count often. C items: keep it simple. Then clear out what never sells.',
        board: {
          title: 'ABC analysis',
          lines: [
            'A: the few items with most of the money tied up',
            'B: the middle',
            'C: the many cheap items',
            'Count A items often; sell off dead stock',
          ],
        },
      },
      { say: 'Use the shop’s real count, not the computer’s guess. Walk the storeroom with Theo and count A items by hand before you trust the file.' },
      { say: 'In a spreadsheet: one row per item, with units, cost and value. Sort by value, largest first. The A items appear at the top.' },
      {
        check: {
          ask: 'Theo has $4,000 in carbon wheels that have not sold in a year. What is the sensible first step?',
          replies: ['Order more, in case they come back in fashion', 'Price them to sell or return them, and stop reordering', 'Leave them; they are already paid for'],
          right: 1,
          why: 'Dead stock ties up cash and space and loses value. The money spent is gone either way; what matters is getting cash back and not repeating it.',
        },
      },
      {
        code: {
          title: 'Write the reorder rule for the staff',
          kind: 'write',
          prompt: 'Write a short note to Theo’s staff that tells them exactly when and how many tubes to order, and why. Use the numbers from today.',
          starter: 'Please order tubes when we need them.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Gives the reorder point (40)', uses: '\\b40\\b' },
            { name: 'Gives the order size (200)', uses: '\\b200\\b' },
            { name: 'Says why there is a cushion', uses: '\\b(safety|cushion|busy|late)\\b', flags: 'i' },
            { name: 'Uses no vague timing', lacks: '\\b(when we need|when needed|as needed|whenever)\\b', flags: 'i' },
          ],
          hints: [
            'Say the trigger as a number: when the count reaches 40 tubes.',
            'Then the action and the why: order 200, and the 40 covers a week’s wait plus busy Saturdays.',
          ],
          solution: 'Team,\n\nWhen the tube count on the shelf drops to 40, order 200 tubes from our supplier that same day. Mark the date on the order sheet.\n\nWhy 40? The supplier takes about a week, and we use about 28 tubes in that time. The other 12 are a cushion for busy Saturdays and late trucks.\n\nThanks,\nTheo',
          review: 'The professor looks for a clear trigger number, a clear order size, one line of why, and nothing vague.',
          after: 'A number anyone can follow beats a judgment call on a busy Saturday.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does holding more safety stock make sense for some items and not others?',
          look: ['stockout', 'cost', 'uncertain', 'critical', 'holding'],
          model: 'Safety stock costs money to hold, so it is worth it only when running out costs more. Critical items, or items with uncertain demand or delivery, deserve a bigger cushion. Cheap, predictable or unimportant items need little.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: order the EOQ, reorder at demand times lead time plus a cushion, and make the rule easy enough for a busy Saturday.' },
    ],
    recap: [
      'EOQ = √(2DS ÷ H) balances the cost of ordering against the cost of holding.',
      'Reorder point = daily demand × lead time + safety stock.',
      'Size safety stock by uncertainty and by what a stockout costs. Critical items get more.',
      'ABC analysis finds the few items holding most of the money. Count those often and clear dead stock.',
    ],
    words: [
      { term: 'EOQ', means: 'economic order quantity: the order size that balances ordering and holding costs' },
      { term: 'lead time (supply)', means: 'the time from placing an order to receiving it' },
      { term: 'reorder point', means: 'the stock level at which a new order is placed' },
      { term: 'safety stock', means: 'extra stock held to cover uncertain demand or late deliveries' },
      { term: 'two-bin system', means: 'a visual reorder method: opening the second bin triggers an order' },
      { term: 'ABC analysis', means: 'sorting items by the money tied up in them to decide how closely to manage each' },
    ],
    homework: {
      deed: 'Set a reorder point for one item you use at home',
      how: '1. Pick something you run out of: coffee, printer paper, contact lens solution, rice.\n2. Estimate how much you use a week and how many days it takes to buy more.\n3. Compute a reorder point with a small cushion.\n4. Mark it: a line on the jar, or a second package kept behind the first as a two-bin.\n5. Write the rule on a sticky note and note after a month whether you ran out.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mgt302-11',
    title: 'On the job: a defect complaint and a corrective action',
    minutes: 14,
    goals: [
      'Contain a quality problem before hunting its cause',
      'Find a root cause with a fishbone diagram and confirm it with data',
      'Write a corrective action summary to the customer',
    ],
    steps: [
      {
        say: 'Today’s request comes from a plant manager. A store chain that buys her water bottles reports leaking lids. They want an answer by Friday.',
        board: {
          title: 'MGT 302 · On the job: a corrective action',
          lines: [
            'The client: a bottle maker; the complaint: leaking lids',
            'First contain, then find the cause, then fix it',
            'Fishbone: list causes by category',
            'Prove the cause with data, then report',
          ],
        },
      },
      { say: 'Most firms use a written method for this. Names vary: a corrective action, a CAPA, an 8D report. The steps are much the same.' },
      {
        say: 'Step one is containment, and it comes before any detective work. Protect the customer now. Find the cause second.',
        board: {
          title: 'The corrective action steps',
          lines: [
            '1. Contain: stop shipping, hold and sort suspect stock',
            '2. Describe: what, where, when, how many',
            '3. Root cause: find it and prove it',
            '4. Correct, verify, and prevent it coming back',
          ],
        },
      },
      {
        check: {
          ask: 'The complaint arrives Monday. What should the plant do first?',
          replies: ['Hold the meeting to find the root cause', 'Hold and inspect suspect bottles so no more leakers ship', 'Wait for more complaints'],
          right: 1,
          why: 'Containment protects the customer while you investigate. A root cause can take days; leaking stock should not keep shipping in the meantime.',
        },
      },
      { say: 'If a defect could hurt someone, containment can mean a recall. In the U.S., recalls go through agencies such as the CPSC or the FDA.' },
      { say: 'Keep a log from the first hour: who called, what they said, what you held and when. The report is written from that log.' },
      { say: 'Next, describe the problem exactly. Which lids, from which line, made on which days, and how many? A good description already narrows the cause.' },
      {
        say: 'Now the fishbone, from Kaoru Ishikawa. The problem is the head. Each bone is a category. The team lists every possible cause under each.',
        board: {
          title: 'Fishbone: the six Ms',
          lines: [
            'Methods · Machines · Materials',
            'Measurement · Manpower (people) · Mother Nature (environment)',
            'List possible causes under each',
            'Then test the likeliest with data',
          ],
        },
      },
      {
        check: {
          ask: 'A team member says, “It must be the night shift. They are always careless.” What is the right response?',
          replies: ['Agree and retrain the night shift', 'Put “people” on the fishbone as one possible cause, then test it with data', 'Ignore the comment'],
          right: 1,
          why: 'A hunch is a suspect, not a verdict. Write it down fairly and let the data decide. Blaming a group without proof breaks trust and misses the real cause.',
        },
      },
      {
        lab: {
          title: 'Sort the causes at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. The team’s ideas are on cards. Put each on the right bone, then pick what to test first.',
          steps: [
            {
              do: 'Place a card',
              ask: '“The lid supplier changed its resin in March.” Which bone?',
              replies: ['Materials', 'Methods', 'Measurement'],
              right: 0,
              why: 'A change in what goes into the product is a materials cause. It is a strong suspect because it is a change.',
            },
            {
              do: 'Place another',
              ask: '“The torque gauge on the capper was last calibrated a year ago.” Which bone?',
              replies: ['Machines', 'Measurement', 'Mother Nature'],
              right: 1,
              why: 'A gauge that may read wrong is a measurement cause. If it is off, the caps may be too loose while the screen says they are fine.',
            },
            {
              do: 'Read the data',
              see: 'Leaks: 17 of 18 complaints are lids made after the resin changed. Lids from before: 1 leak in thousands. The torque gauge checks out against a new one.',
            },
            {
              do: 'Pick the root cause',
              ask: 'What does the evidence point to?',
              replies: ['The new resin', 'The torque gauge', 'The night shift'],
              right: 0,
              why: 'The leaks began with the resin change, and the gauge was proven fine. Test it: run old and new resin side by side and compare leak rates.',
            },
          ],
          record: 'Why is it better to test a suspected cause than to pick the one the loudest person names?',
          after: 'The fishbone gives you suspects. Only data convicts one.',
        },
      },
      { say: 'Stay safe on the floor while you investigate. Never reach into a running capper or remove a guard. Lock a machine out before anyone works on it.' },
      { say: 'In the U.S. that is the lockout/tagout rule from OSHA. It is not optional, and no deadline from a customer changes it.' },
      {
        say: 'The fix: return to the old resin spec and add an incoming check of each resin lot. Then verify with numbers that it worked.',
        board: {
          title: 'Verify, then prevent',
          lines: [
            'Before: 18 leakers in 1,200 tested = 1.5%',
            'After: compare on the same test, same sample size',
            'Prevent: write the resin spec into purchasing',
            'Update the control plan and train the team',
          ],
        },
      },
      {
        solve: {
          title: 'Did the fix work?',
          prompt: 'Before the fix, 18 of 1,200 bottles failed the leak test. After it, 3 of 1,500 bottles failed the same test. What is the failure rate after the fix, as a percent?',
          answer: 0.2,
          unit: 'percent',
          hints: [
            'Rate = failures ÷ bottles tested.',
            '3 ÷ 1,500 = 0.002. Turn it into a percent.',
          ],
          solution: 'After: 3 ÷ 1,500 = 0.002 = 0.2%. Before: 18 ÷ 1,200 = 1.5%. The rate fell by about 87%. Keep charting it to make sure it stays down.',
          after: 'A big, clear drop on the same test is your evidence. Put it in the report.',
        },
      },
      { say: 'The customer gets a short report. Be honest: what went wrong, what you did at once, the cause, the fix and the proof. No blame, no excuses.' },
      {
        code: {
          title: 'Write the corrective action summary',
          kind: 'write',
          prompt: 'Write a short summary to the store chain’s buyer: the problem, what you contained, the root cause, the fix, and the result with numbers. Be honest and plain.',
          starter: 'Sorry about the lids. It will not happen again.',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'Says what was contained', uses: '\\b(held|hold|quarantin|stopped shipping|sorted)', flags: 'i' },
            { name: 'Names the root cause (the resin)', uses: '\\bresin\\b', flags: 'i' },
            { name: 'Gives the before and after rates', uses: '1\\.5\\s?%[\\s\\S]*0\\.2\\s?%' },
            { name: 'Says how it is kept from coming back', uses: '\\b(spec|incoming|every lot|each lot|prevent)', flags: 'i' },
            { name: 'Blames no one person', lacks: '\\b(operator error|his fault|her fault|careless|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the problem and what you did the same day: held and sorted the suspect stock.',
            'Then the cause (the March resin change), the fix (old resin spec, a check of each lot) and the proof (1.5% to 0.2%).',
          ],
          solution: 'Dear Ms. Patel,\n\nThank you for reporting the leaking lids. On the day we heard, we stopped shipping and held all lids made since March, then sorted and leak-tested them before release.\n\nThe root cause was a change in our supplier’s lid resin in March. Lids made with the new resin accounted for 17 of the 18 complaints. We have returned to the original resin spec and now test each incoming lot.\n\nOn the same leak test, failures fell from 1.5% to 0.2%. We will keep tracking the rate weekly and share it with you for the next three months.\n\nSincerely,\nAna Ruiz, Plant Manager',
          review: 'The professor looks for containment first, a cause proven with data, a fix that prevents a repeat, before-and-after numbers, and an honest tone with no blame on a person.',
          after: 'That reads like a supplier a buyer can trust: fast, honest and backed by numbers.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does containment come before finding the root cause?',
          look: ['customer', 'protect', 'days', 'ship', 'meanwhile'],
          model: 'Finding a root cause can take days, and every day bad product keeps shipping, more customers are hurt. Containment protects them right away, and then the team can find the real cause without pressure to guess.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: contain first, prove the cause with data, fix it so it stays fixed, and tell the customer the plain truth.' },
    ],
    recap: [
      'A corrective action (CAPA or 8D) goes: contain, describe, find and prove the root cause, correct, verify, prevent.',
      'The fishbone lists causes under methods, machines, materials, measurement, people and environment. Data picks the real one.',
      'Safety rules such as OSHA lockout/tagout come before any deadline.',
      'Report honestly to the customer with before-and-after numbers and no blame on a person.',
    ],
    words: [
      { term: 'containment', means: 'immediate action to stop a defect reaching customers while the cause is found' },
      { term: 'CAPA', means: 'corrective and preventive action: a written method for fixing a quality problem for good' },
      { term: '8D', means: 'an eight-discipline problem-solving report widely used with suppliers' },
      { term: 'fishbone diagram', means: 'a cause-and-effect diagram that groups possible causes by category' },
      { term: 'lockout/tagout', means: 'a U.S. OSHA safety rule for shutting off and locking machines before work on them' },
      { term: 'verification', means: 'proof with data that a fix actually worked' },
    ],
    homework: {
      deed: 'Draw a fishbone for one real recurring problem and test one cause',
      how: '1. Pick a problem that keeps coming back in your life: a late bus, a burned dish, a phone that dies by noon.\n2. Draw a fishbone on paper with the six bones and list at least two possible causes on each.\n3. Circle the likeliest cause and plan one simple test of it.\n4. Run the test for a few days and record what happened.\n5. Write two lines: the cause you proved or ruled out, and what you will change.',
      link: 'https://asq.org/quality-resources/fishbone',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mgt302-12',
    title: 'On the job: more demand than capacity',
    minutes: 14,
    goals: [
      'Lay out the options for a short rise in demand',
      'Compare their costs in a simple spreadsheet, overtime rules included',
      'Write a recommendation memo to a manager',
    ],
    steps: [
      {
        say: 'Last case. A plant manager writes: a big order means we need 25% more output for the next 12 weeks. What should we do? I need a memo by Monday.',
        board: {
          title: 'MGT 302 · On the job: a capacity decision',
          lines: [
            'Now: 10 workers × 40 hours = 400 units a week',
            'Needed: 500 units a week for 12 weeks',
            'Gap: 100 units = 100 labor hours a week',
            'Options: overtime, temps, a second shift, outsourcing',
          ],
        },
      },
      { say: 'This is aggregate planning: matching capacity to demand over the next few months. First, size the gap in the unit that matters, labor hours.' },
      { say: 'Here each worker makes one unit an hour, so 100 more units a week means 100 more hours of work a week.' },
      { say: 'Ask what else is limited, too. Machines, materials and floor space must stretch 25% as well, or more labor hours just move the bottleneck.' },
      {
        say: 'There are two classic strategies. Chase demand by changing capacity up and down. Or level it, building ahead into inventory in quiet weeks.',
        board: {
          title: 'Chase or level',
          lines: [
            'Chase: change capacity to match demand',
            '  overtime, temps, hiring, a second shift',
            'Level: steady output, inventory absorbs the swings',
            'Also: subcontract, or quote a later date honestly',
          ],
        },
      },
      {
        say: 'Overtime has a rule. In the U.S., federal law requires non-exempt employees be paid 1.5 times their regular rate for hours over 40 in a workweek.',
        board: {
          title: 'Overtime in the U.S.',
          lines: [
            'Federal law (FLSA): 1.5 × pay past 40 hours a week',
            'Applies to non-exempt employees',
            'Some states add daily overtime: check your state',
            'Long hours raise fatigue, errors and injuries',
          ],
        },
      },
      {
        solve: {
          title: 'What does the overtime cost?',
          prompt: 'The 10 workers earn $20 an hour. To cover 100 extra hours a week, each works 10 hours of overtime at 1.5 times pay. What is the extra labor cost per week, in dollars?',
          answer: 3000,
          unit: 'dollars a week',
          hints: [
            'Overtime rate = 1.5 × $20 = $30 an hour.',
            '100 hours × $30.',
          ],
          solution: 'Overtime rate = $30. 100 hours × $30 = $3,000 a week, or $36,000 over 12 weeks. It needs no hiring, but each worker does a 50-hour week for three months.',
          after: 'Cheap on paper, costly on people. Twelve weeks of 50-hour weeks is a long time on a factory floor.',
        },
      },
      {
        solve: {
          title: 'What do temporary workers cost?',
          prompt: 'A staffing agency charges $28 an hour per temp. New temps make about 0.8 units an hour at first, so the plant needs 125 temp hours a week to make 100 units. What is the weekly cost, in dollars?',
          answer: 3500,
          unit: 'dollars a week',
          hints: [
            'Multiply the hours by the agency rate.',
            '125 × $28.',
          ],
          solution: '125 × $28 = $3,500 a week, $500 more than overtime. Temps also need training and a supervisor’s time, but they spare the regular team 50-hour weeks.',
          after: 'The cheaper option is not always the better one. Write down what each costs that the spreadsheet cannot see.',
        },
      },
      {
        lab: {
          title: 'Weigh the options at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has pinned each option on a card with its cost. Help her think past the dollars.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Overtime: $3,000 a week. Temps: $3,500 a week. Second shift: needs a supervisor and 8 weeks to hire. Outsourcing: $40 a unit, $4,000 a week, quality unknown.',
            },
            {
              do: 'Rule out one',
              ask: 'The order lasts only 12 weeks. Which option is weakest on timing?',
              replies: ['Overtime', 'A second shift that takes 8 weeks to hire', 'Temps'],
              right: 1,
              why: 'Eight weeks to start leaves only four weeks of help. A second shift fits a lasting rise in demand, not a 12-week bump.',
            },
            {
              do: 'Think about people',
              ask: 'The team is already tired after a busy quarter. What is the most sensible plan?',
              replies: ['All overtime, the cheapest', 'Split: some volunteer overtime plus a few temps', 'Outsource it all'],
              right: 1,
              why: 'A mix keeps hours reasonable and costs only a little more. Making overtime voluntary where possible protects morale and safety.',
            },
            {
              do: 'Check quality and promises',
              see: 'Whatever the plan, the leak tests and the control chart keep running. Rushed output that fails a customer costs more than any overtime.',
            },
          ],
          record: 'Which costs of each option did the spreadsheet miss?',
          after: 'Delphine’s rule: price the numbers, then name the costs that have no price, and decide with both.',
        },
      },
      {
        check: {
          ask: 'Demand rises 25% and is expected to stay up for good. Which option fits best now?',
          replies: ['Overtime forever', 'Hire or add a second shift', 'Turn customers away'],
          right: 1,
          why: 'Overtime and temps suit short bumps. A lasting rise justifies permanent capacity: hiring, a second shift or more equipment.',
        },
      },
      {
        check: {
          ask: 'Overtime is $3,000 a week and temps $3,500. Why might a manager still choose some temps?',
          replies: ['Temps are always faster', 'To keep regular workers off 50-hour weeks, which raise fatigue, errors and injuries', 'The law forbids all overtime'],
          right: 1,
          why: 'Price is one input. Twelve weeks of long hours has costs a spreadsheet does not show: tired people, more mistakes, more injuries and people quitting.',
        },
      },
      { say: 'Ask the team, too. Some workers want the extra pay and others cannot stay late. Voluntary overtime first is both fair and practical.' },
      { say: 'Build the comparison in a spreadsheet: one row per option, columns for cost per week, total cost, start time, risks. Formulas, not typed totals.' },
      { say: 'Use the SUM and simple multiplication formulas, so if the temp rate changes, every total updates on its own.' },
      { say: 'Then the memo. A manager reads the first two lines. Put the recommendation there, then the reasons, the numbers and the risks.' },
      {
        say: 'This shape is often called bottom line up front. Use it whenever a busy person must decide.',
        board: {
          title: 'The recommendation memo',
          lines: [
            'Recommendation first, in one sentence',
            'Why: the numbers, side by side',
            'Risks and how you will watch them',
            'What you need from the reader, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Write the recommendation memo',
          kind: 'write',
          prompt: 'Write the plant manager a short memo recommending a plan for the 12-week rise. Put the recommendation first, compare at least two options with dollar figures, name one risk, and ask for a decision by a date.',
          starter: 'There are many options and they all have pros and cons.',
          tests: [
            { name: 'Between 90 and 190 words', words: [90, 190] },
            { name: 'Three to five paragraphs', paragraphs: [3, 5] },
            { name: 'Opens with a recommendation', uses: '^[^\\n]*\\n*[^\\n]*\\brecommend', flags: 'i' },
            { name: 'Mentions overtime', uses: '\\bovertime\\b', flags: 'i' },
            { name: 'Mentions temporary workers', uses: '\\btemp', flags: 'i' },
            { name: 'Gives dollar figures', count: '\\$\\d', min: 2 },
            { name: 'Names a risk', uses: '\\b(risk|fatigue|safety|injur)', flags: 'i' },
          ],
          hints: [
            'First line: “I recommend…” and the plan in one sentence.',
            'Then overtime at $3,000 a week against temps at $3,500, a risk such as fatigue, and a decision date.',
          ],
          solution: 'I recommend we cover the 12-week order with voluntary overtime plus about 50 temp hours a week.\n\nWe need 100 more labor hours a week. All overtime would cost about $3,000 a week but puts every worker on 50-hour weeks for three months. Temps alone would cost about $3,500 a week. A mix of 60 overtime hours and 50 temp hours costs about $3,200 a week, or roughly $38,400 in total.\n\nThe main risk is fatigue and safety on long weeks, so I will cap overtime at 6 hours a person and track the defect rate and near misses weekly.\n\nPlease approve the plan by Friday so the agency can start temps on the 15th.',
          review: 'The professor looks for the recommendation in the first line, at least two options compared with dollar figures, a named risk with how it will be watched, and a clear ask with a date.',
          after: 'Recommendation, numbers, risk, ask. A manager can decide from that in two minutes.',
        },
      },
      {
        note: {
          prompt: 'List the costs of overtime that a spreadsheet does not show. Which matter most to you?',
          example: 'Tired workers make more mistakes.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: size the gap in hours, price every option, name the costs with no price, and lead the memo with your answer.' },
    ],
    recap: [
      'Aggregate planning matches capacity to demand for the coming months. Chase changes capacity; level uses inventory.',
      'In the U.S., federal law pays non-exempt workers 1.5 times their rate past 40 hours a week. Some states add more.',
      'Short bumps suit overtime and temps; a lasting rise suits hiring, a second shift or equipment.',
      'A recommendation memo puts the answer first, then the numbers, the risks and the ask.',
    ],
    words: [
      { term: 'aggregate planning', means: 'planning total capacity against total demand for the next few months' },
      { term: 'chase strategy', means: 'changing capacity up and down to match demand' },
      { term: 'level strategy', means: 'keeping output steady and letting inventory absorb changes in demand' },
      { term: 'non-exempt', means: 'in the U.S., an employee covered by the federal overtime rule' },
      { term: 'subcontracting', means: 'paying another firm to make part of the output' },
      { term: 'bottom line up front', means: 'a way of writing that puts the conclusion first' },
    ],
    homework: {
      deed: 'Compare two options in a spreadsheet and write a five-line memo',
      how: '1. Pick a real capacity choice in your life or a club: work extra hours or drop a class, hire help or do it yourself, rent or buy a tool.\n2. In a spreadsheet, list each option with its cost per week, total cost, start time and risks, using formulas.\n3. Add a row for costs with no price, such as stress or lost sleep.\n4. Write a five-line memo to yourself with the recommendation first.\n5. Save both files.',
      link: 'https://www.dol.gov/agencies/whd/overtime',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mgt302-13',
    title: 'Your project: choose and plan a process fix',
    minutes: 14,
    goals: [
      'Choose a real, repeating process in your own life and get permission where others are involved',
      'Scope it with a SIPOC and set a goal with a number and a date',
      'Plan how you will measure the baseline and book the four sittings',
    ],
    steps: [
      {
        say: 'For the last four lessons you run one real project: a process fix. You will improve one process you live with, end to end, and keep the result.',
        board: {
          title: 'MGT 302 · Your project: a process fix',
          lines: [
            'Lesson 13: choose it, scope it, plan the measures',
            'Lesson 14: map it, time it, find the bottleneck',
            'Lesson 15: make one change and check it with data',
            'Lesson 16: lock in the gain and show it',
          ],
        },
      },
      { say: 'It uses the whole class: capacity and bottlenecks, the wastes, Little’s Law, a run of data, the five whys and PDCA. Nothing new, only real.' },
      {
        say: 'Pick a process that repeats at least three times a week, so you can gather data fast. Small and real beats big and imagined.',
        board: {
          title: 'Choosing your process',
          lines: [
            'Repeats often: daily or several times a week',
            'You take part in it, so you can watch and change it',
            'It has a clear start and end you can time',
            'Ideas: mornings, dinner cleanup, a club check-in',
          ],
        },
      },
      { say: 'At a job, a process fix makes a fine project, but ask your manager first and follow every safety rule. Never change equipment or skip a guard.' },
      { say: 'If other people are in the process, such as your household or club, tell them what you will time and why, and measure steps, not people.' },
      {
        check: {
          ask: 'Which is the best choice for this project?',
          replies: [
            'Fixing the whole city bus system',
            'Getting out the door on weekday mornings, which you do five times a week',
            'A process at a friend’s job that you have never seen',
          ],
          right: 1,
          why: 'It repeats often, you are in it, and it has a clear start and end. The bus system is too big for you to change, and a process you cannot watch gives no data.',
        },
      },
      {
        say: 'Now scope it with a SIPOC. It names who supplies what, the five or so big steps, what comes out, and who receives it. One page.',
        board: {
          title: 'SIPOC: the scope on one page',
          lines: [
            'Suppliers: who or what feeds the process',
            'Inputs: what they provide',
            'Process: four to six big steps, start to end',
            'Outputs and Customers: what comes out, for whom',
          ],
        },
      },
      {
        lab: {
          title: 'Scope a SIPOC at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has cards for a student’s weekday morning. Help her build the SIPOC and draw the edges of the project.',
          steps: [
            {
              do: 'Set the start and end',
              ask: 'Where should the morning process start and end?',
              replies: ['From the alarm to locking the front door', 'From last night’s dinner to arriving at class', 'Whenever it feels like it starts'],
              right: 0,
              why: 'A clear start and end you can see make the process timeable. Stretch it too far and you are trying to fix your whole life at once.',
            },
            {
              do: 'Place a card',
              ask: '“Clean clothes in the drawer.” Where does it go?',
              replies: ['Inputs', 'Outputs', 'Customers'],
              right: 0,
              why: 'Clean clothes are an input to the morning. The laundry process is its supplier. If they are missing, the morning slows down.',
            },
            {
              do: 'Name the customer',
              see: 'Delphine pins the customers: you at class, on time, with your bag packed and breakfast eaten. The output is a calm exit by 7:40.',
            },
            {
              do: 'List the big steps',
              see: 'Five cards go in a row: wake, wash and dress, eat, pack the bag, leave. Detail comes later, in the process map.',
            },
          ],
          record: 'Write the start and end points of your own process in one line.',
          after: 'Delphine’s rule: if you cannot say where it starts and ends, you cannot time it.',
        },
      },
      { say: 'Write the SIPOC by hand or in a document. It takes ten minutes and stops the project from quietly growing into everything.' },
      { say: 'Next, a goal. Use one number the customer cares about, often the lead time or the number of misses, a target, and a date.' },
      { say: 'Example: “Cut my weekday morning from 55 to 40 minutes, and leave late on no more than one day a week, by the end of the month.”' },
      {
        solve: {
          title: 'Set a goal with a number',
          prompt: 'Your dinner cleanup takes 42 minutes on average. You aim to cut it by 25%. What should the target time be, in minutes?',
          answer: 31.5,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            '25% of 42 is the time to cut.',
            '42 × 0.25 = 10.5. Subtract it from 42.',
          ],
          solution: '42 × 0.25 = 10.5 minutes cut. 42 − 10.5 = 31.5 minutes. A clean goal: about 32 minutes on average by a set date.',
          after: 'A goal with a number tells you, honestly, whether the project worked.',
        },
      },
      {
        say: 'Before any change, measure the baseline: how the process runs today. Log at least five runs in a spreadsheet, one row each.',
        board: {
          title: 'The baseline log',
          lines: [
            'One row per run: date, start, end, total minutes',
            'A column for each problem: late, rework, missing item',
            'At least five runs before you change anything',
            'Write down odd days; do not delete them',
          ],
        },
      },
      {
        check: {
          ask: 'You time your first morning and it is 38 minutes, faster than usual. What do you do with it?',
          replies: ['Use it as the baseline', 'Keep logging until you have at least five runs, then use them together', 'Throw it out'],
          right: 1,
          why: 'One run is luck. A baseline is many runs, so you can see the normal spread and tell later whether a change really helped.',
        },
      },
      {
        say: 'Last, put the four sittings on your calendar with dates. Leave a week between planning and mapping, so you have a baseline to map.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1: plan, get permission, start the log',
            'Sitting 2: map it, time each step, find the limit',
            'Sitting 3: one change, one to two weeks, compare',
            'Sitting 4: write it up and show it',
          ],
        },
      },
      {
        code: {
          title: 'Write your project charter',
          kind: 'write',
          prompt: 'Write a short project charter of 4 to 7 sentences: the process with its start and end, why it matters, a goal with a number and a date, how you will measure the baseline, and who you asked.',
          starter: 'I want to make my mornings better.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Names a start and an end', uses: '\\bstarts?\\b[\\s\\S]*\\bends?\\b', flags: 'i' },
            { name: 'Gives a goal with a number', uses: '\\b\\d+\\s?(minutes?|%|percent|days?|times)\\b', flags: 'i' },
            { name: 'Gives a date or time span', uses: '\\b(by|within|in)\\b[^.]*\\b(week|weeks|month|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\\b', flags: 'i' },
            { name: 'Says how you will measure', uses: '\\b(log|time|timer|stopwatch|spreadsheet|measure|record)\\b', flags: 'i' },
          ],
          hints: [
            'Name the process with where it starts and ends: “My process starts when the alarm rings and ends when I lock the door.”',
            'Then the goal with a number and a date, the baseline log of five runs in a spreadsheet, and who you told.',
          ],
          solution: 'My process is my weekday morning. It starts when my alarm rings and ends when I lock the front door. It matters because I left late four times last month and missed the 7:45 bus twice. My goal is to cut the average from about 55 to 40 minutes, with no more than one late day a week, by the end of the month. I will log at least five mornings in a spreadsheet before changing anything. I told my roommate, since we share the bathroom, and she agreed.',
          review: 'The professor looks for a small, real, repeating process with a clear start and end, a reason, a numbered goal with a date, a baseline plan, and the people in it told.',
          after: 'That is a charter. Real teams write the same page before a Lean project starts.',
        },
      },
      {
        note: {
          prompt: 'Which process did you pick? Write its start, its end, and who else you need to tell.',
          example: 'Dinner cleanup. Starts when the last plate is down, ends when the counter is wiped. Tell my partner.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: pick a small process that repeats, draw its edges, set a numbered goal, and measure before you change a thing.' },
    ],
    recap: [
      'Choose a small, real process that repeats often, with a clear start and end, and tell the people in it.',
      'A SIPOC scopes it on one page: suppliers, inputs, process steps, outputs, customers.',
      'Set a goal with one number the customer cares about, a target and a date.',
      'Log a baseline of at least five runs before you change anything.',
    ],
    words: [
      { term: 'project charter', means: 'a short page naming a project’s scope, goal, measures and people' },
      { term: 'SIPOC', means: 'suppliers, inputs, process, outputs, customers: a one-page scope of a process' },
      { term: 'scope', means: 'where a process starts and ends, and so what the project covers' },
      { term: 'baseline', means: 'how a process performs before any change, measured over several runs' },
    ],
    homework: {
      deed: 'Write a process-fix charter and log the baseline',
      how: '1. Choose one process you do at least three times a week, with a clear start and end. At a job, get your manager’s OK first.\n2. Tell anyone else in the process what you will time and why.\n3. Draw a SIPOC on one page.\n4. Write a charter of 4 to 7 sentences with a goal, a number and a date.\n5. Start a spreadsheet log: date, start, end, minutes, problems. Log at least five runs before the next lesson.',
      link: 'https://asq.org/quality-resources/sipoc',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mgt302-14',
    title: 'Your project: map it, time it, find the limit',
    minutes: 14,
    goals: [
      'Draw a current-state map of your process with each step’s time and the waits between',
      'Compute its process cycle efficiency and find the bottleneck',
      'Sort its problems with a Pareto chart and pick one to fix',
    ],
    steps: [
      {
        say: 'Welcome back with your baseline log. Today you map the process as it really runs, find where the time goes, and choose the one thing to fix.',
        board: {
          title: 'MGT 302 · Your project: map and measure',
          lines: [
            'Map the current state, step by step',
            'Time each step and each wait',
            'Find the bottleneck and the biggest waste',
            'Pareto the problems; pick one',
          ],
        },
      },
      { say: 'Map what happens, not what should happen. Walk the process, or replay it from your log, and write every step on a sticky note.' },
      {
        say: 'A current-state map puts the steps in a row. Under each, write its work time. Between steps, write the wait. Mark rework loops in red.',
        board: {
          title: 'The current-state map',
          lines: [
            'Boxes: the steps, in order',
            'Under each: work time (average from your log)',
            'Between steps: waiting time',
            'Red loops: rework; a star on the slowest step',
          ],
        },
      },
      { say: 'Time the waits as carefully as the work. Most people only time the work, and then they miss where most of the minutes go.' },
      { say: 'Use the free tools you have: sticky notes on a wall, a sheet of paper, or a free diagram app. A photo of the wall is a fine record.' },
      {
        lab: {
          title: 'Map a morning at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has a student’s five-morning log. Help her turn it into a map and read where the time goes.',
          steps: [
            {
              do: 'Lay out the steps',
              see: 'Wake 5 min, shower 10, dress 6, breakfast 8, pack 7, leave 2. Waits: 12 minutes for the bathroom, 7 minutes hunting for keys and shoes.',
            },
            {
              do: 'Find the lead time',
              ask: 'Work totals 38 minutes and the waits 19. What is the lead time?',
              replies: ['38 minutes', '57 minutes', '19 minutes'],
              right: 1,
              why: 'Lead time is all of it, work plus waits: 38 + 19 = 57 minutes from alarm to door.',
            },
            {
              do: 'Name the waste',
              ask: 'Seven minutes hunting for keys and shoes is which of the wastes?',
              replies: ['Motion and searching', 'Overproduction', 'Defects'],
              right: 0,
              why: 'Searching is motion that adds nothing. A 5S fix, a fixed home for keys and shoes by the door, usually removes it.',
            },
            {
              do: 'Find the bottleneck',
              ask: 'Two roommates share one bathroom and both need 10 minutes. Where is the bottleneck?',
              replies: ['The bathroom', 'Breakfast', 'Packing the bag'],
              right: 0,
              why: 'One shared resource with demand queued on it is the limit, and it causes the 12-minute wait. Fix the flow through it first.',
            },
          ],
          record: 'Which wait on your own map surprised you most?',
          after: 'Delphine says the map always holds a surprise. Most of the time goes to waiting, not working.',
        },
      },
      { say: 'Now the efficiency number from lesson 4. Process cycle efficiency is work time divided by lead time. Low is normal; it shows the room to gain.' },
      {
        solve: {
          title: 'Process cycle efficiency of your map',
          prompt: 'A dinner cleanup map shows 9 minutes of real work: scraping, washing, wiping. The whole cleanup, from last plate down to clean counter, takes 45 minutes. What is the process cycle efficiency, as a percent?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Divide work time by lead time.',
            '9 ÷ 45 = 0.2. Turn it into a percent.',
          ],
          solution: '9 ÷ 45 = 0.20 = 20%. The other 36 minutes are waits: dishes soaking, a full dishwasher, a sink in use. The waits are where the gain is.',
          after: 'Twenty percent is common for a home process. Many office processes run under 10%.',
        },
      },
      {
        check: {
          ask: 'Your map shows a 6-minute step and a 15-minute wait in front of it. Where do you look first?',
          replies: ['Make the 6-minute step faster', 'Ask why the work waits 15 minutes, since that is most of the time', 'Add a step'],
          right: 1,
          why: 'Waits usually dwarf work. Speeding up the step saves a minute or two; removing the cause of the wait can save far more.',
        },
      },
      { say: 'Next, the problems. From your log, count each kind of trouble: late, forgot something, had to redo a step. Tally them over all runs.' },
      {
        say: 'Sort the counts from largest to smallest and draw the bars. That is a Pareto chart. Usually one or two causes make most of the trouble.',
        board: {
          title: 'Pareto of your problems',
          lines: [
            'Count each problem type across all runs',
            'Sort largest first and draw bars',
            'Add the running percent: 50%, 75%, 90%…',
            'Pick the top bar that you can actually change',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the top bar?',
          prompt: 'Over ten mornings you logged 20 problems: searching for keys 9, waiting for the bathroom 6, forgot lunch 3, phone not charged 2. What percent of the problems is the top cause?',
          answer: 45,
          unit: 'percent',
          hints: [
            'The top cause is the largest count.',
            '9 ÷ 20 = 0.45.',
          ],
          solution: 'Searching for keys: 9 ÷ 20 = 45%. With the bathroom wait it is 15 ÷ 20 = 75%. Fix those two and most of the trouble is gone.',
          after: 'Two bars, three quarters of the problems. That is Pareto at home.',
        },
      },
      { say: 'A spreadsheet is quick: list the causes and counts, sort largest first, and insert a bar chart. Many spreadsheet apps also offer a Pareto chart.' },
      { say: 'Pick one problem to fix, not three. One change at a time lets you see what worked. If you change three things, you learn nothing.' },
      {
        check: {
          ask: 'The top bar is “the bus is sometimes early.” You cannot change the bus. What now?',
          replies: ['Fix the bus anyway', 'Pick the top bar you can change, or change your side, such as leaving five minutes earlier', 'Give up on the project'],
          right: 1,
          why: 'Work on what is in your control. A cause outside it can still shape your fix: build in a buffer, the way safety stock covers a late truck.',
        },
      },
      {
        say: 'Write it as a problem statement: what, where, how much, measured how. No cause and no fix yet. Those come next lesson.',
        board: {
          title: 'A problem statement',
          lines: [
            'What goes wrong, in plain words',
            'How often or how much, from your log',
            'What it costs: minutes, lateness, money',
            'No guessed cause, no fix yet',
          ],
        },
      },
      {
        code: {
          title: 'Write your problem statement',
          kind: 'write',
          prompt: 'Write a problem statement of 3 to 5 sentences for your process: what goes wrong, how often or how much from your log, and what it costs. Do not name a cause or a fix yet.',
          starter: 'My mornings are bad because I am disorganized, so I will buy a key hook.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Uses numbers from the log', count: '\\b\\d+', min: 2 },
            { name: 'Says what it costs', uses: '\\b(minutes?|late|missed|costs?|lost)\\b', flags: 'i' },
            { name: 'Names no fix yet', lacks: '\\b(will buy|I will|we will|the fix|solution is|should)\\b', flags: 'i' },
            { name: 'Blames no one', lacks: '\\b(lazy|disorganized|my fault|careless)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what goes wrong and how often: “On 9 of 10 mornings I searched for my keys or shoes.”',
            'Then how much time it took on average and what it cost, such as missed buses. Stop there.',
          ],
          solution: 'On 9 of 10 weekday mornings I searched for my keys or shoes before leaving. The search took 7 minutes on average and was the top cause on my Pareto chart, at 45% of all problems logged. On 3 of those mornings it made me miss the 7:45 bus. Over a month that is more than 2 hours spent searching.',
          review: 'The professor looks for facts from the log with numbers, the cost in time or lateness, and no cause, blame or fix slipped in.',
          after: 'Clear and fair. A good problem statement keeps you from fixing the wrong thing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we map and measure before choosing a fix?',
          look: ['data', 'waits', 'bottleneck', 'guess', 'wrong'],
          model: 'Because what we think is slow is often not where the time goes. The map and the log show the real waits, the bottleneck and the top problems, so the fix aims at the real cause instead of a guess.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: map what really happens, find the waits and the limit, Pareto the problems, and state one problem without guessing its cause.' },
    ],
    recap: [
      'A current-state map shows each step’s work time, the waits between, and rework loops.',
      'Process cycle efficiency is work time over lead time. The waits are where the gain is.',
      'A Pareto chart of your logged problems shows the few causes that make most of the trouble.',
      'Choose one problem you can control and state it with numbers, with no cause or fix yet.',
    ],
    words: [
      { term: 'current-state map', means: 'a map of how a process really runs today, with step times and waits' },
      { term: 'problem statement', means: 'a factual, measured description of what goes wrong, with no cause or fix in it' },
      { term: 'rework loop', means: 'a point where work goes back to be done again' },
      { term: 'Pareto chart', means: 'a bar chart of causes sorted largest first, showing the vital few' },
    ],
    homework: {
      deed: 'Map your process, compute its efficiency and write the problem statement',
      how: '1. Using your baseline log, draw a current-state map on paper or sticky notes: steps, work time under each, waits between.\n2. Take a photo of it.\n3. Add up work time and lead time and compute process cycle efficiency.\n4. Tally the problems in your log and draw a Pareto chart, by hand or in a spreadsheet.\n5. Write a 3- to 5-sentence problem statement for the one problem you will fix. Save all of it in one folder.',
      link: 'https://asq.org/quality-resources/pareto',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mgt302-15',
    title: 'Your project: make one change and check it',
    minutes: 14,
    goals: [
      'Find the root cause of your problem with the five whys',
      'Run one change as a PDCA trial and log the results on a run chart',
      'Judge honestly from the data whether the change worked',
    ],
    steps: [
      {
        say: 'Today you fix it. You find the root cause, try one change for a week or two, and let the data, not your hopes, say whether it worked.',
        board: {
          title: 'MGT 302 · Your project: change and check',
          lines: [
            'Five whys: from problem to root cause',
            'Plan one change and its measure',
            'Do it for one to two weeks; keep logging',
            'Check on a run chart; act on what you see',
          ],
        },
      },
      { say: 'Start from last lesson’s problem statement. Ask why it happens, then why that happens, until you reach something you can change.' },
      {
        say: 'Here is a five whys for the missing keys. Notice it ends at a missing system, not at a flaw in a person.',
        board: {
          title: 'Five whys: the missing keys',
          lines: [
            'Why late? I searched for my keys for 7 minutes.',
            'Why search? They were in a different place each day.',
            'Why? I drop them wherever I am when I get home.',
            'Why? There is no set place for them by the door.',
            'Root cause: no fixed home for keys and shoes',
          ],
        },
      },
      {
        check: {
          ask: 'Your five whys ends at “because I am lazy.” What should you do?',
          replies: ['Accept it and try harder', 'Ask why again, until you reach a system or setup you can change', 'Stop the project'],
          right: 1,
          why: 'Blame is not a root cause. A good chain ends in something you can design: a place, a checklist, a timer, a rule. Trying harder fades in a week.',
        },
      },
      { say: 'Two or three whys may be enough, or it may take six. Stop when the answer is something you can change and test.' },
      { say: 'Choose a change that is cheap, small and easy to undo. Lean calls this a countermeasure: you test it, you do not assume it.' },
      { say: 'The best fixes make the right way the easy way: a hook by the door, a bag packed the night before, a timer on the shower.' },
      {
        say: 'Plan the trial on paper first. One change, one measure, a start date and an end date, and what result would count as success.',
        board: {
          title: 'The PDCA trial',
          lines: [
            'Plan: the change, the measure, the dates, success',
            'Do: run it for one to two weeks; keep the log',
            'Check: compare with the baseline on a run chart',
            'Act: keep it, adjust it, or drop it',
          ],
        },
      },
      {
        lab: {
          title: 'Read a run chart at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A student logged ten mornings before a change and ten after. Read the run chart with me.',
          steps: [
            {
              do: 'Draw the median',
              see: 'The baseline median is 54 minutes. A dashed line runs across the chart at 54, and the change date is marked with a vertical line.',
            },
            {
              do: 'Read the points after the change',
              see: 'After the key hook went up, all ten mornings fall below 54: 46, 44, 49, 43, 45, 47, 42, 44, 52, 45.',
            },
            {
              do: 'Apply the rule',
              ask: 'A common run chart rule: six or more points in a row on one side of the median signal a real shift. Is this one?',
              replies: ['Yes, ten in a row below the median', 'No, there is still one 52', 'You cannot tell without a computer'],
              right: 0,
              why: 'Ten in a row on one side is very unlikely by chance. The change shifted the process. The 52 is ordinary spread, still below the old median.',
            },
            {
              do: 'Check for side effects',
              ask: 'The mornings are faster, but she forgot her lunch twice more than before. What now?',
              replies: ['Ignore it', 'Note it and look at it in the next cycle', 'Undo the key hook'],
              right: 1,
              why: 'Always check what a change made worse. Here the forgotten lunches are likely unrelated, but they go on the list for the next PDCA turn.',
            },
          ],
          record: 'Sketch the run chart you will draw for your own trial: what goes on each axis?',
          after: 'A run chart needs no math beyond a median, and it shows a real shift better than an average alone.',
        },
      },
      { say: 'Draw your own run chart in a spreadsheet: dates across, minutes up, a line at the baseline median, and a mark on the day of the change.' },
      {
        solve: {
          title: 'How much better is it?',
          prompt: 'Your dinner cleanup averaged 42 minutes over the baseline. After the change it averages 30 minutes. By what percent did the average time fall?',
          answer: 28.6,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The drop is 42 − 30 = 12 minutes. Divide by the starting value.',
            '12 ÷ 42 = 0.2857.',
          ],
          solution: 'Drop = 42 − 30 = 12 minutes. 12 ÷ 42 ≈ 0.286, or about 28.6%. The goal was 25%, so the trial beat it.',
          after: 'Always divide by the before value. Dividing by the after value overstates the gain.',
        },
      },
      {
        check: {
          ask: 'Your times fell for three days, then rose back to the baseline. What does Check tell you?',
          replies: ['The change worked; report it', 'The gain did not hold. Find out why before you adopt it', 'Change three more things at once'],
          right: 1,
          why: 'A short dip is often the novelty of watching yourself. Look at what slipped: was the change still being done? Adjust it and run another cycle.',
        },
      },
      { say: 'Be honest if it did not work. A failed trial is a result. You learned one cause that was not the main one. Go back to the Pareto and try the next.' },
      { say: 'If others share the process, ask them too. Numbers tell you how fast; people tell you whether it is livable. Both count.' },
      {
        say: 'Act means one of three things. Adopt it if the data shows a lasting gain. Adapt it and test again. Or abandon it and try another cause.',
        board: {
          title: 'Act: three choices',
          lines: [
            'Adopt: clear, lasting gain; make it the standard',
            'Adapt: partial gain; tweak and run another cycle',
            'Abandon: no gain; try the next cause on the Pareto',
            'Write down which, and why',
          ],
        },
      },
      {
        code: {
          title: 'Write your trial results',
          kind: 'write',
          prompt: 'Write a short results note: the root cause you found, the one change you tried and for how long, the before and after numbers, and your decision: adopt, adapt or abandon.',
          starter: 'I tried some things and it seems better now.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the root cause', uses: '\\broot cause\\b', flags: 'i' },
            { name: 'Says how long the trial ran', uses: '\\b(\\d+|one|two|ten|seven|fourteen)\\s(days?|weeks?|mornings|evenings|runs)\\b', flags: 'i' },
            { name: 'Gives before and after numbers', count: '\\b\\d+(\\.\\d+)?\\s?(minutes?|%)', min: 2, flags: 'i' },
            { name: 'States a decision', uses: '\\b(adopt|adapt|abandon)', flags: 'i' },
            { name: 'Avoids vague claims', lacks: '\\b(seems|kind of|sort of|somewhat)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the root cause from your five whys and the change: “The root cause was no fixed home for my keys, so I put a hook by the door.”',
            'Then the trial length, the baseline and new medians or averages in minutes, and one word: adopt, adapt or abandon.',
          ],
          solution: 'My five whys showed the root cause of late mornings was no fixed home for my keys and shoes. I put a hook and a shoe tray by the door and ran the change for 10 mornings. The median time from alarm to door fell from 54 minutes to 45 minutes, and all ten mornings were below the old median. I missed the bus once, down from three times. I will adopt the change and make it my standard. Next I will look at the bathroom wait.',
          review: 'The professor looks for a root cause, one change with its length, before and after numbers from the log, an honest decision, and no vague words.',
          after: 'Clear, measured and honest. That is how a real improvement team reports a PDCA cycle.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why change only one thing at a time in a trial?',
          look: ['cause', 'know', 'measure', 'which', 'learn'],
          model: 'If I change one thing and the numbers move, I know that change caused it. If I change three at once, I cannot tell which helped, which did nothing and which made it worse, so I learn nothing I can keep.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: find the root cause, test one cheap change, read the run chart honestly, and adopt, adapt or abandon.' },
    ],
    recap: [
      'The five whys ends at a system you can change, never at blame on a person.',
      'A PDCA trial tests one cheap, reversible change for one to two weeks against the baseline.',
      'A run chart with the baseline median shows a real shift: six or more points in a row on one side.',
      'Act on the data: adopt, adapt or abandon, and check what the change made worse.',
    ],
    words: [
      { term: 'countermeasure', means: 'a change tested against a root cause, kept only if the data supports it' },
      { term: 'run chart', means: 'a chart of a measure over time with a median line, used to spot shifts' },
      { term: 'median', means: 'the middle value when the data is sorted' },
      { term: 'shift', means: 'on a run chart, six or more points in a row on one side of the median' },
      { term: 'side effect', means: 'something a change makes worse, often elsewhere in the process' },
    ],
    homework: {
      deed: 'Run one PDCA trial on your process and chart the result',
      how: '1. Write a five whys from your problem statement down to a root cause you can change.\n2. Plan one cheap, reversible change, its measure, and start and end dates.\n3. Run it for one to two weeks, logging every run in the same spreadsheet as your baseline.\n4. Draw a run chart with the baseline median and the change date marked.\n5. Write a results note with the numbers and your decision: adopt, adapt or abandon.',
      link: 'https://asq.org/quality-resources/pdca-cycle',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mgt302-16',
    title: 'Your project: hold the gain and show it',
    minutes: 14,
    goals: [
      'Write standard work and a simple control plan so the gain lasts',
      'Tell the whole project on a one-page A3 report',
      'Name the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. A gain that slips back in a month was not a gain. Today you lock it in, put the whole story on one page, and show it.',
        board: {
          title: 'MGT 302 · Your project: hold it and show it',
          lines: [
            'Standard work: the new way, written down',
            'A control plan: what you watch, and what you do',
            'The A3: the project on one page',
            'Your résumé line, your story, your next step',
          ],
        },
      },
      { say: 'First, standard work. Write the new way as short steps anyone in the process could follow, with the key point of each. Post it where the work happens.' },
      { say: 'Standard work is not a cage. It is today’s best known way, and the starting line for the next improvement.' },
      {
        say: 'Then a control plan: the one measure you keep watching, how often, the line that means trouble, and what you do if it is crossed.',
        board: {
          title: 'A simple control plan',
          lines: [
            'Measure: minutes from alarm to door',
            'How often: log one morning a week for two months',
            'Trouble line: two weeks in a row over 50 minutes',
            'Reaction: check the standard is being followed',
          ],
        },
      },
      {
        check: {
          ask: 'Two months later your mornings creep back to 55 minutes. What does the control plan tell you to do first?',
          replies: ['Start a whole new project', 'Check whether the standard is still being followed, then find what changed', 'Stop measuring'],
          right: 1,
          why: 'The usual cause of slipping is that the new way quietly stopped. Find out why, such as a hook that fell off, and restore it before trying anything new.',
        },
      },
      { say: 'Now the value. Small gains add up. Turn your minutes saved per run into hours a year. That number is what a manager hears.' },
      {
        solve: {
          title: 'What is the gain worth in a year?',
          prompt: 'Your change saves 9 minutes a day, five days a week, for 48 weeks a year. How many hours a year does it save?',
          answer: 36,
          unit: 'hours',
          hints: [
            '9 × 5 × 48 gives minutes a year.',
            '2,160 minutes ÷ 60.',
          ],
          solution: '9 × 5 × 48 = 2,160 minutes. 2,160 ÷ 60 = 36 hours a year, nearly a full work week, from one hook by the door.',
          after: 'At work, multiply by the number of people doing the process and by their hourly cost, and a small fix becomes a real number.',
        },
      },
      {
        say: 'Next, the A3 report, named for the paper size Toyota used. It tells a whole improvement on one sheet, read left to right.',
        board: {
          title: 'The A3 on one page',
          lines: [
            'Left: background, current state map, baseline',
            'Left: goal, and root cause from the five whys',
            'Right: countermeasure and the trial',
            'Right: results on a run chart, and the follow-up plan',
          ],
        },
      },
      {
        lab: {
          title: 'Review an A3 at the boardroom table',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has read hundreds of A3s as a team lead. He will review a draft with you as if you were on his team.',
          steps: [
            {
              do: 'Hand him the draft',
              see: 'Rashid reads the top right first: the results. “From 54 to 45 minutes, ten in a row below the median. Good. Now show me how you got there.”',
            },
            {
              do: 'Answer his first question',
              ask: '“How do you know it was the hook and not just a good fortnight?” What is your best answer?',
              replies: ['“I just feel more organized.”', '“Ten runs in a row fell below the baseline median, and nothing else changed in that time.”', '“Everyone liked it.”'],
              right: 1,
              why: 'Rashid wants evidence: a shift on the run chart and one change at a time. Feelings and opinions are welcome, but they come after the data.',
            },
            {
              do: 'Fix a weak spot',
              ask: 'Your root cause box says “I was disorganized.” What does he suggest?',
              replies: ['Leave it; it is honest', 'Replace it with the system cause: no fixed place for keys and shoes', 'Remove the box'],
              right: 1,
              why: 'A root cause names something designable. “Disorganized” blames a person and gives no fix. The system cause tells the reader why the hook works.',
            },
            {
              do: 'Close the review',
              see: 'Rashid signs the corner. “Every A3 ends with what is next. Yours says: the bathroom wait. That is how one fix becomes a habit of fixing.”',
            },
          ],
          record: 'Write the one sentence from your A3 that you would say first to a manager.',
          after: 'Rashid’s test: a busy reader should get the story from the A3 in two minutes without you in the room.',
        },
      },
      { say: 'Keep it to one page. If it does not fit, cut words, not evidence. The run chart and the numbers stay; long explanations go.' },
      { say: 'Now show it. Your folder holds the charter, the SIPOC, the map, the Pareto, the run chart and the A3. That is a portfolio piece.' },
      {
        say: 'On a résumé, one line: the action, the method and the result with a number. Keep it true. A home project is fine if you call it one.',
        board: {
          title: 'Naming it',
          lines: [
            'Résumé: “Cut a daily process 17% using PDCA”',
            'Interview: Situation, Task, Action, Result',
            'Portfolio: the A3 and the run chart',
            'Never inflate it; numbers you can show',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a time you improved a process. Which answer is strongest?',
          replies: [
            '“I am very process-minded and love efficiency.”',
            '“I logged my 54-minute mornings, tested one fix, and cut them to 45 minutes.”',
            '“I read a lot about Lean.”',
          ],
          right: 1,
          why: 'It is a short STAR story with a real result and a number. Claims about yourself are weak; a measured result you can show is strong.',
        },
      },
      { say: 'What next? Free Lean and Six Sigma courses are a good start. ASQ offers a Six Sigma Yellow Belt exam, and ASCM offers supply chain certifications.' },
      { say: 'Most of all, keep fixing. Use the same steps at your job, in a club or for a family member who asks. The method grows with every turn.' },
      {
        code: {
          title: 'Write your résumé line and STAR story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a STAR story of 4 to 7 sentences for an interview: situation, task, action and result, with real numbers.',
          starter: 'I am a very organized person who likes efficiency.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Uses a method by name', uses: '\\b(PDCA|Lean|five whys|Pareto|run chart|process map)', flags: 'i' },
            { name: 'Gives a result with a number', uses: '\\b\\d+(\\.\\d+)?\\s?(%|percent|minutes?|hours?)', flags: 'i' },
            { name: 'Says what you did (I measured, I tested…)', uses: '\\bI (logged|measured|mapped|timed|tested|found|tried|changed)\\b', flags: 'i' },
            { name: 'No empty self-praise', lacks: '\\b(very organized|passionate|hard[- ]working|perfectionist)\\b', flags: 'i' },
          ],
          hints: [
            'Résumé line: verb, what, method, result. “Cut a daily 54-minute routine to 45 minutes (17%) using PDCA and a run chart.”',
            'STAR: the situation and goal, what you logged and found, the one change you tested, and the result and how it held.',
          ],
          solution: 'Cut a daily 54-minute routine to 45 minutes (17%) using a process map, a Pareto chart and a PDCA trial.\n\nMy weekday mornings had a median of 54 minutes and I missed my bus three times a month. I set a goal to reach 45 minutes. I logged ten mornings, mapped the steps, and found that searching for keys caused 45% of the problems. I tested one fix, a hook and shoe tray by the door, for ten mornings. All ten fell below the old median, the median fell to 45 minutes, and I kept logging weekly for two months to make sure it held.',
          review: 'The professor looks for a true, specific résumé line with a method and a number, and a STAR story with the person’s own actions and a measured result that held.',
          after: 'That is a story an interviewer remembers: small, real and measured.',
        },
      },
      {
        note: {
          prompt: 'Name the next process you would like to improve, at work or at home, and the first measure you would take.',
          example: 'The sign-in line at my club. I would time ten sign-ins and count how many people wait.',
        },
      },
      { pause: PAUSE },
      { say: 'Thank you for this class. In one line: map it, measure it, fix the real cause, prove it, hold it, and tell it in one page.' },
    ],
    recap: [
      'Standard work writes down the new way; a control plan keeps watching it and says what to do if it slips.',
      'Turn time saved per run into hours a year. That is the number a manager hears.',
      'An A3 tells the whole improvement on one page, from the baseline to the follow-up plan.',
      'Name it truthfully: one résumé line with a number, and a short STAR story with your own actions.',
    ],
    words: [
      { term: 'standard work', means: 'the current best way to do a process, written as short steps' },
      { term: 'control plan', means: 'what to measure after a change, how often, the trouble line, and the reaction' },
      { term: 'A3 report', means: 'a one-page report telling a whole improvement, from Toyota’s practice' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'hold the gain', means: 'keep an improvement from slipping back over time' },
    ],
    homework: {
      deed: 'Finish your process-fix A3 and write your résumé line',
      how: '1. Write standard work for the new way in five steps or fewer and post it where the process happens.\n2. Write a control plan: the measure, how often, the trouble line and the reaction. Keep logging once a week.\n3. Make a one-page A3 in a document or on paper: background, map, goal, root cause, change, run chart, next steps.\n4. Write one résumé line and a STAR story with real numbers.\n5. Show the A3 to one person, such as a friend, teacher or manager, and note one question they asked.',
    },
  },

];

export const EXAM = [
  {
    ask: 'Three workers in a row take 2, 5 and 3 minutes per unit. One person at each step. What is the line’s capacity?',
    replies: ['30 units an hour', '12 units an hour', '20 units an hour', '10 units an hour'],
    right: 1,
    why: 'The 5-minute step passes 60 ÷ 5 = 12 an hour. It is the slowest, so it is the bottleneck, and the whole line makes 12.',
  },
  {
    ask: 'A restaurant has 20 diners inside on average, and 5 diners leave each hour, in a steady state. By Little’s Law, how long does an average diner stay?',
    replies: ['0.25 hours', '100 hours', '25 hours', '4 hours'],
    right: 3,
    why: 'Time = WIP ÷ flow rate = 20 ÷ 5 = 4 hours. Always use matching units. Diners divided by diners per hour gives hours.',
  },
  {
    ask: 'Nurses on a ward walk to a far supply room about thirty times a shift. Which of Lean’s wastes is this?',
    replies: ['Motion', 'Overproduction', 'Inventory', 'Defects'],
    right: 0,
    why: 'People moving more than the work needs is motion. Moving the supplies closer, a 5S fix, removes it.',
  },
  {
    ask: 'A print shop checks 300 posters, each with 5 chances for error, and finds 6 defects. What is the DPMO?',
    replies: ['20,000', '400', '4,000', '1,200'],
    right: 2,
    why: 'Opportunities = 300 × 5 = 1,500. 6 ÷ 1,500 = 0.004, and times a million is 4,000 DPMO.',
  },
  {
    ask: 'A filler averages 80 mL with a standard deviation of 2 mL. Single readings are charted with limits at the average ± 3σ. Which reading signals a special cause?',
    replies: ['84 mL', '87 mL', '79 mL', '75 mL'],
    right: 1,
    why: 'The limits are 74 and 86. Only 87 falls outside. Both 84 and 79 are well inside, and 75 is just inside the lower limit.',
  },
  {
    ask: 'A process stays inside its control limits, but the customer’s specification is tighter than the limits. What does this show?',
    replies: [
      'The process is in control, so it must meet the customer’s needs',
      'The chart is broken',
      'The limits should be moved to match the spec',
      'The process is stable but not capable of meeting the spec',
    ],
    right: 3,
    why: 'Control limits show what the process actually does. Specs show what the customer needs. A stable process can still miss the spec, and then the process itself must be improved.',
  },
  {
    ask: 'A one-clerk desk serves 8 customers an hour. Arrivals are random at 6 an hour, with a 22.5-minute average wait. Arrivals rise to 7 an hour. The average wait in line becomes about…',
    replies: ['26 minutes', '30 minutes', '52.5 minutes', '45 minutes'],
    right: 2,
    why: 'ρ = 7 ÷ 8 = 0.875, and μ − λ = 1. Wait = 0.875 hours = 52.5 minutes. A one-sixth rise in demand more than doubles the wait.',
  },
  {
    ask: 'Three repair jobs take 4, 1 and 3 hours. Which order gives the lowest average finish time?',
    replies: ['1, 3, 4 hours', '4, 1, 3 hours', '3, 4, 1 hours', '4, 3, 1 hours'],
    right: 0,
    why: 'Shortest processing time first. Finishes at 1, 4 and 8 hours average 4.33 hours. In the order 4, 1, 3, finishes are 4, 5 and 8, which average 5.67 hours.',
  },
  {
    ask: 'A repair takes 4 hours from request to return. Technicians work on it for 12 minutes in all. What is the process cycle efficiency?',
    replies: ['25%', '5%', '12%', '0.5%'],
    right: 1,
    why: '4 hours is 240 minutes. 12 ÷ 240 = 0.05, or 5%. Most of the lead time is waiting, so the waits are where the gain is.',
  },
  {
    ask: 'A team’s Pareto chart shows late delivery causing 48 complaints out of 100. Its five whys point to a missing supplier spec. What is the best next step?',
    replies: [
      'Reprimand the packer',
      'Change every part of the process at once',
      'Write the spec, trial it for two weeks, track lateness, and keep it if it works',
      'Wait to see whether complaints fall by themselves',
    ],
    right: 2,
    why: 'Fix the root cause, test small with a measure, and keep the change only if the data shows it works. That is PDCA, and it ends with a standard.',
  },
  {
    ask: 'A clinic step has 3 nurses in parallel, each taking 12 minutes per patient. What is the step’s capacity?',
    replies: ['5 patients an hour', '36 patients an hour', '15 patients an hour', '4 patients an hour'],
    right: 2,
    why: 'One nurse serves 60 ÷ 12 = 5 an hour. Three in parallel serve 3 × 5 = 15 an hour.',
  },
  {
    ask: 'A meal-kit line has 480 minutes of work time a day and customers want 240 kits a day. What is the takt time?',
    replies: ['2 minutes per kit', '0.5 minutes per kit', '240 minutes', '20 minutes per kit'],
    right: 0,
    why: 'Takt time = available time ÷ demand = 480 ÷ 240 = 2 minutes. A kit must leave the line every 2 minutes to keep pace.',
  },
  {
    ask: 'On a run chart, how do you spot a real shift in a process after a change?',
    replies: [
      'Any single point above the average',
      'The newest point is the lowest so far',
      'Two points in a row that differ by a lot',
      'Six or more points in a row on one side of the median',
    ],
    right: 3,
    why: 'A long run on one side of the median is unlikely by chance. Single points and pairs move up and down with ordinary variation.',
  },
  {
    ask: 'A shop uses 2,000 units a year. Each order costs $40 and holding one unit for a year costs $4. What is the economic order quantity?',
    replies: ['400 units', '200 units', '100 units', '40 units'],
    right: 1,
    why: 'EOQ = √(2 × 2,000 × 40 ÷ 4) = √40,000 = 200 units. It balances the cost of ordering against the cost of holding.',
  },
  {
    ask: 'A shop uses 5 units a day, its supplier takes 6 days, and it keeps 10 units of safety stock. What is the reorder point?',
    replies: ['30 units', '16 units', '40 units', '60 units'],
    right: 2,
    why: 'Reorder point = daily demand × lead time + safety stock = 5 × 6 + 10 = 40 units.',
  },
  {
    ask: 'A customer reports a defect that could hurt someone. What does a sound corrective action do first?',
    replies: [
      'Find the root cause before doing anything else',
      'Wait for a second complaint to confirm it',
      'Blame and retrain the operator on duty',
      'Contain it: stop shipping and hold suspect stock',
    ],
    right: 3,
    why: 'Containment protects customers at once. Finding and proving the root cause can take days and comes next.',
  },
  {
    ask: 'In the U.S., federal law (the FLSA) requires what pay for a non-exempt employee’s hours over 40 in a workweek?',
    replies: ['At least 1.5 times the regular rate', 'Double the regular rate', 'The regular rate only', 'Nothing extra unless the state requires it'],
    right: 0,
    why: 'The FLSA requires at least time and a half past 40 hours a week for non-exempt workers. Some states add daily overtime rules.',
  },
  {
    ask: 'You are doing a time study in a client’s café during the lunch rush. Which practice is right?',
    replies: [
      'Record the slowest worker’s name for the owner',
      'Ask the owner first, tell staff you time steps not people, and record no names',
      'Film customers’ faces to count them',
      'Study a quiet hour so you are not in the way',
    ],
    right: 1,
    why: 'Get permission, measure the process rather than the people, collect only the data you need, and study the hour that matters.',
  },
  {
    ask: 'In a trial you changed three things at once and the times improved. What is the main problem?',
    replies: [
      'You cannot tell which change caused the gain',
      'Three changes always cancel out',
      'Trials must last a full year',
      'The baseline is no longer needed',
    ],
    right: 0,
    why: 'Change one thing at a time so you know what worked. With three, one may help, one do nothing and one even hurt.',
  },
  {
    ask: 'A fix saves 10 minutes a day for each of 6 workers, 5 days a week, 50 weeks a year. About how many hours a year is that?',
    replies: ['25 hours', '50 hours', '300 hours', '250 hours'],
    right: 3,
    why: '10 × 6 × 5 × 50 = 15,000 minutes. 15,000 ÷ 60 = 250 hours a year, the number to lead with on the A3.',
  },
];
