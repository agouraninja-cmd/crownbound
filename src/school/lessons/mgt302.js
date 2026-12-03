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
              see: 'The pile before Edit begins to drain. The constraint has moved: Edit and Publish are tied at 10, and Draft’s extra cards start to wait. Improving a process is hunting the next bottleneck.',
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
        say: 'Quality has two enemies: waste and variation. Lean attacks the first. Six Sigma attacks the second. A control chart tells you which one you face.',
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
          title: 'Three Lean ideas',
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
          replies: ['95%', '85.7%', '90%'],
          right: 1,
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
            'Outside, or 8 in a row on one side: a signal. Investigate',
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
        say: 'Why do you wait? Not because the shop is understaffed. Lines form because people show up at random, and service times are random too.',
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
      { say: 'Check it makes sense: 25 minutes in line plus 5 minutes making the drink is 30 minutes. One server out of 12 an hour takes 5 minutes each.' },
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
              replies: ['Hour 2', 'Hour 7', 'Hour 15'],
              right: 1,
              why: 'A finishes at hour 5, then B takes 2 more hours, so B finishes at hour 7. C finishes at hour 15.',
            },
            {
              do: 'Average the finish times',
              ask: 'A finishes at 5, B at 7, C at 15. What is the average finish time?',
              replies: ['7', '9', '15'],
              right: 1,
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
            'It raises the average wait',
            'Long jobs can wait a very long time, even past their due dates',
            'It needs more workers',
          ],
          right: 1,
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
];
