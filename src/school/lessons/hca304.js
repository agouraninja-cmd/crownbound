// HCA 304 — Healthcare Operations & Quality. Professor Chidinma Ezeigwe, the
// Stewardship Room in the Commonweal Hall at Heartsease (stations: the
// demonstration table, the whiteboard wall; Winston the hospital controller).
// Patient flow (arrival rate, capacity, utilization, Little's Law, bottlenecks,
// why waits explode near full); Lean and Six Sigma in a clinic (the wastes, a
// value stream, 5S, DPMO, DMAIC); measuring quality (the six aims, structure,
// process, outcome and balancing measures, rates, safety events, just culture,
// patient experience, run charts); and leading a project with the Model for
// Improvement and PDSA. One practice clinic, Westside, runs through the class.
// United States practice, as it is today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hca304-1',
    title: 'Patient flow, queues and capacity',
    minutes: 14,
    goals: [
      'Work arrival rate, capacity and utilization for a step in care',
      'Use Little’s Law to find how many patients are in a unit',
      'Find the bottleneck in a process and say why waits grow near full',
    ],
    steps: [
      {
        say: 'Welcome to the Stewardship Room, and to HCA 304. Last class was about money. This one is about making a clinic and a hospital run well.',
        board: {
          title: 'HCA 304 · Lesson 1: Patient Flow',
          lines: [
            'Arrivals, capacity, utilization',
            'Little’s Law: how many are in the system',
            'The bottleneck sets the pace',
            'Why waits explode as a unit fills up',
          ],
        },
      },
      { say: 'A hospital is a set of queues: waiting room, exam rooms, scanner, inpatient beds. Waiting is not mainly a people problem. It is arithmetic.' },
      {
        say: 'Four words run everything today.',
        board: {
          title: 'Flow vocabulary',
          lines: [
            'ARRIVAL RATE: patients arriving per hour or day',
            'CAPACITY: the most a step can finish per hour',
            'UTILIZATION: arrivals ÷ capacity',
            'THROUGHPUT: patients actually finished per hour',
          ],
        },
      },
      { say: 'Capacity is simple. A provider who needs 20 minutes a visit finishes 3 an hour. Two providers: 6 an hour.' },
      { say: 'Utilization is how busy a step is. If 9 patients arrive an hour and the step can finish 12, utilization is 9 ÷ 12, which is 75 percent.' },
      {
        check: {
          ask: 'A scanner can finish 8 patients an hour. On average 6 arrive each hour. What is its utilization?',
          replies: ['75%', '133%', '48%', '25%'],
          right: 0,
          why: 'Utilization is arrivals divided by capacity: 6 ÷ 8 = 0.75, or 75 percent. Over 100 percent means the line grows without end.',
        },
      },
      {
        say: 'Here is the surprise. A step that is busy 90 percent of the time does not wait 10 percent longer. It waits many times longer.',
        board: {
          title: 'Wait grows as utilization nears 100%',
          lines: [
            'Simple model, random arrivals, one server:',
            'Average wait = ρ ÷ (1 − ρ) × the visit length',
            '50% busy: wait = 1 visit  ·  80%: 4 visits',
            '90%: 9 visits  ·  95%: 19 visits',
            'The curve bends up. The last 10% costs the most.',
          ],
        },
      },
      { say: 'A simple model, so real numbers differ. But the shape is true: the closer a step runs to full, the faster the line grows. Some slack is a feature.' },
      { say: 'Variation makes it worse. Patients arrive in bunches, and visits run short and long. More variation, longer lines, at the same average load.' },
      { say: 'Some variation is natural, like emergencies. Some we cause: booking every elective surgery on Monday morning makes an artificial peak.' },
      {
        check: {
          ask: 'An orthopedic unit schedules most of its surgeries on Mondays and Tuesdays. Beds are crowded then, and empty on weekends. What is the best first fix?',
          replies: ['Hire more staff every day', 'Smooth the schedule across the week', 'Tell staff to move faster', 'Discharge patients earlier on Mondays only'],
          right: 1,
          why: 'The peak is artificial, made by scheduling. Spreading the same surgeries evenly cuts the swings with no new beds or staff.',
        },
      },
      {
        say: 'Now a law that works for any steady system. Little’s Law: the average number in the system equals arrivals per hour times the average time in it.',
        board: {
          title: 'Little’s Law:  L = λ × W',
          lines: [
            'L = average number of patients in the system',
            'λ = arrivals per unit of time (same unit as W)',
            'W = average time each patient spends in it',
            'Example: 5 arrive an hour, each stays 3 hours',
            'L = 5 × 3 = 15 patients in the department',
          ],
        },
      },
      {
        solve: {
          title: 'How full is the emergency department?',
          prompt: 'An emergency department sees 6 patients arrive per hour. The average patient stays 4 hours from arrival to leaving. On average, how many patients are in the department at once?',
          answer: 24,
          unit: 'patients',
          hints: [
            'Use L = λ × W with both in hours.',
            'λ is 6 per hour and W is 4 hours: multiply them.',
          ],
          solution: 'Little’s Law: L = λ × W = 6 patients per hour × 4 hours = 24 patients in the department at once, on average.',
          after: 'And if the stay shortens to 3 hours, the same arrivals mean 18 patients. Time is the lever. Shorter stays free up space without a new wing.',
        },
      },
      {
        say: 'Last idea: the bottleneck. A process is a chain of steps, and the whole line moves at the pace of the slowest step.',
        board: {
          title: 'Example: a lab draw station',
          lines: [
            'Sign-in: 40 patients an hour',
            'Draw chairs: 18 an hour   ← slowest',
            'Labeling: 30 an hour',
            'The station can finish 18 patients an hour, at most',
            'Faster sign-in only lengthens the line before the chairs',
          ],
        },
      },
      {
        solve: {
          title: 'Find the clinic’s limit',
          prompt: 'A clinic visit has four steps with these capacities per hour: check-in 30, rooming 12, provider 10, checkout 20. What is the most patients the clinic can finish in an hour?',
          answer: 10,
          unit: 'patients per hour',
          hints: [
            'The line can only move as fast as its slowest step.',
            'Find the smallest of the four capacities.',
          ],
          solution: 'The bottleneck is the slowest step: the provider at 10 an hour. Every other step could run faster, but nothing leaves the clinic faster than 10 an hour.',
          after: 'Everyone who improves the other steps just adds to the pile before the provider. Fix the bottleneck first.',
        },
      },
      { say: 'The bottleneck can move. Once the provider step speeds up, rooming at 12 an hour becomes the next one. Flow work is finding the next one.' },
      { say: 'Real levers: add capacity at the bottleneck, shorten the work at it, smooth the demand, cut no-shows, and discharge earlier so beds open sooner.' },
      {
        check: {
          ask: 'ER patients wait hours because ER rooms are full of admitted patients waiting for inpatient beds. Which fix helps most?',
          replies: ['Add a triage nurse', 'Speed up discharges so inpatient beds open sooner', 'Shorten the ER registration form', 'Open a bigger waiting room'],
          right: 1,
          why: 'The bottleneck is inpatient beds, which back up into the ER. Earlier discharges open beds, and the ER empties. The other fixes sit before the real block.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a place where you wait often. In your notebook, name what arrives, what the bottleneck is, and one thing that would shorten the wait.',
          example: 'The campus dining hall: students arrive in a rush at noon, and the single card reader is the bottleneck.',
        },
      },
      { say: 'Next time: Lean and Six Sigma, two ways to remove waste and cut variation, and what happens when you map a real visit.' },
    ],
    recap: [
      'Utilization is arrivals divided by capacity. Near 100 percent, waits grow many times longer, so some slack is healthy.',
      'Little’s Law: L = λ × W. The number in the system is arrivals per hour times average time in it.',
      'The bottleneck, the slowest step, sets the pace of the whole process. Improve it first; it then moves.',
      'Smooth scheduling and faster discharge are often cheaper than adding space.',
    ],
    words: [
      { term: 'capacity', means: 'the most a step can finish in a given time' },
      { term: 'utilization', means: 'how busy a step is: arrivals divided by capacity' },
      { term: 'throughput', means: 'the number of patients actually finished per unit of time' },
      { term: 'bottleneck', means: 'the slowest step, which limits the whole process' },
      { term: 'Little’s Law', means: 'L = λ × W: number in a system equals arrival rate times average time' },
      { term: 'boarding', means: 'admitted patients held in the ER because no inpatient bed is open' },
      { term: 'variability', means: 'the swings in arrivals and in how long each visit takes' },
    ],
    homework: {
      deed: 'Watch one real line for 20 minutes and find its bottleneck',
      how: 'Pick a line you really stand in: a coffee shop, a pharmacy, campus dining. For 20 minutes count the arrivals and how many are served. Write the arrival rate, the capacity of each step, your estimate of utilization, and the bottleneck.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hca304-2',
    title: 'Lean and Six Sigma in a clinic',
    minutes: 14,
    goals: [
      'Name the wastes Lean looks for and spot them in a clinic',
      'Read a value stream and work out how much of a visit is real work',
      'Calculate defects per million opportunities and name the DMAIC steps',
    ],
    steps: [
      {
        say: 'Last time you found where lines form. Today you shrink them with two toolkits: Lean removes waste, and Six Sigma reduces variation.',
        board: {
          title: 'HCA 304 · Lesson 2: Lean and Six Sigma',
          lines: [
            'Lean: remove what the patient does not value',
            'Seeing a visit: the value stream',
            'Six Sigma: fewer defects, less variation',
            'DMAIC: five steps for a project',
          ],
        },
      },
      { say: 'Lean comes from Toyota. It starts with a question: what does the customer value? In health care, the customer is the patient.' },
      { say: 'Value-added work changes the patient’s health or understanding. Everything else is waste, though some is required, like consent and safety checks.' },
      {
        say: 'Lean names eight kinds of waste. The memory trick is DOWNTIME.',
        board: {
          title: 'Eight wastes: DOWNTIME',
          lines: [
            'Defects  ·  Overproduction  ·  Waiting',
            'Non-utilized talent  ·  Transportation',
            'Inventory  ·  Motion  ·  Extra processing',
            'Waiting: the patient sits in a room for 25 minutes',
            'Motion: a nurse walks to a far closet ten times a shift',
          ],
        },
      },
      { say: 'More examples: expired supplies on a shelf are inventory. A lab test nobody reads is overproduction. A wrong label is a defect.' },
      {
        check: {
          ask: 'Four different staff members each ask a patient to repeat the same history, already in the chart. Which waste is this?',
          replies: ['Transportation', 'Inventory', 'Extra processing', 'Overproduction'],
          right: 2,
          why: 'Doing work the patient does not value, repeating what is already known, is extra processing. It wastes staff time and the patient’s patience.',
        },
      },
      { say: 'To see waste you have to see the whole visit. That is a value stream map: every step from the patient arriving to leaving.' },
      {
        say: 'For each step write two numbers: the minutes of work, and the minutes of waiting.',
        board: {
          title: 'Reading a value stream',
          lines: [
            'PROCESS TIME: minutes someone is working on the patient',
            'WAIT TIME: minutes the patient sits and nothing happens',
            'LEAD TIME: door to door = process time + wait time',
            'Work share = process time ÷ lead time',
          ],
        },
      },
      {
        lab: {
          title: 'Map a Tuesday visit at Westside Clinic',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston timed one visit at Westside Clinic. We will map it, and find where the minutes go.',
          steps: [
            {
              do: 'Read the timestamps',
              see: 'Check-in: 4 min of work, then 18 waiting for a room. Rooming: 6 of work, then 22 waiting for the provider. Provider: 12 of work, then 6 waiting. Checkout: 3.',
            },
            {
              do: 'Add up the work',
              ask: 'How many minutes of hands-on work in all?',
              replies: ['71 minutes', '46 minutes', '25 minutes'],
              right: 2,
              why: '4 + 6 + 12 + 3 = 25 minutes of work. Winston will keep that number: it is the visit’s process time.',
            },
            {
              do: 'Add up the waiting',
              ask: 'How many minutes did the patient wait?',
              replies: ['46 minutes', '25 minutes', '71 minutes'],
              right: 0,
              why: '18 + 22 + 6 = 46 minutes of waiting. Add 25 of work and the lead time is 71 minutes, door to door.',
            },
            {
              do: 'Find the work share',
              ask: 'About what share of the 71 minutes is work?',
              replies: ['65%', '35%', '25%'],
              right: 1,
              why: '25 ÷ 71 is about 0.35, so 35 percent. Most visits look like this before anyone maps them: far more waiting than work.',
            },
            {
              do: 'Pick the biggest wait',
              ask: 'Which wait does the team attack first?',
              replies: ['The 18 minutes for a room', 'The 22 minutes between rooming and the provider', 'The 6 minutes before checkout'],
              right: 1,
              why: 'It is the longest wait, 22 minutes, and it comes right where the provider is the slowest step, as you found last lesson.',
            },
            {
              do: 'Ask why it is there',
              see: 'Winston checks: patients are roomed in order of arrival, whether or not the provider is ready, so exam rooms fill with people waiting. The queue moved into the exam room.',
            },
          ],
          record: 'In your own words: why would speeding up rooming alone not shorten this visit?',
          after: 'Lean says go and see. A map takes an hour and shows what no meeting can. Fix the wait, not the person.',
        },
      },
      { say: '5S sets up a workspace: sort, set in order, shine, standardize, sustain. A supply room that follows it saves nurses minutes every shift.' },
      { say: 'Standard work writes down the best known way to do a task, so everyone can use it, improve it, and tell when something is off.' },
      { say: 'Now Six Sigma: variation. Two clinics both average a 20-minute wait. One is always 18 to 22; the other swings from 5 to 60. Which do you trust?' },
      { say: 'Sigma measures spread. A “six sigma” process makes about 3.4 defects per million chances, by convention. Few clinics need that; all need to count.' },
      {
        say: 'To count defects fairly, count chances to go wrong, not just units.',
        board: {
          title: 'DPMO: defects per million opportunities',
          lines: [
            'DPMO = defects ÷ (units × chances per unit) × 1,000,000',
            'Example: 6 errors in 500 prescriptions, 2 chances each',
            '6 ÷ (500 × 2) = 0.006',
            '0.006 × 1,000,000 = 6,000 DPMO',
          ],
        },
      },
      {
        solve: {
          title: 'Count the defects',
          prompt: 'A clinic audits 800 charts. Each chart has 5 required fields, so 5 chances to go wrong. The audit finds 12 defects. What is the DPMO?',
          answer: 3000,
          unit: 'DPMO',
          accept: ['3,000'],
          hints: [
            'Chances = charts × fields: 800 × 5.',
            '12 ÷ 4,000 = 0.003. Multiply by one million.',
          ],
          solution: 'Opportunities = 800 × 5 = 4,000. Defects ÷ opportunities = 12 ÷ 4,000 = 0.003. Times 1,000,000 is 3,000 DPMO.',
          after: 'Now the team has a number to bring down, and the same count next month will show whether the fix worked.',
        },
      },
      {
        say: 'Six Sigma projects follow five steps, in order. They are called DMAIC.',
        board: {
          title: 'DMAIC',
          lines: [
            'DEFINE: the problem, the patient, the goal',
            'MEASURE: how bad is it today?',
            'ANALYZE: find the root cause',
            'IMPROVE: test the fix',
            'CONTROL: make it stick',
          ],
        },
      },
      {
        check: {
          ask: 'A team’s change cut the wait. It now writes a standard procedure and starts a monthly chart so the gain does not fade. Which DMAIC step is this?',
          replies: ['Define', 'Control', 'Measure', 'Analyze'],
          right: 1,
          why: 'Control is about keeping the improvement: standard work, a chart, an owner. Without it, old habits creep back within months.',
        },
      },
      {
        check: {
          ask: 'Which description fits Lean rather than Six Sigma?',
          replies: ['Reducing the spread of results around the average', 'Removing steps that add no value for the patient', 'Computing defects per million chances', 'Setting control limits on a chart'],
          right: 1,
          why: 'Lean attacks waste: steps the patient would not value. Six Sigma attacks variation and defects. Real projects often use both.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between waste and variation, and why do clinics need to watch both?',
          look: ['waste', 'variation', 'patient', 'value'],
          model: 'Waste is work the patient does not value, like waiting or repeating questions. Variation is how much results swing, like waits from 5 to 60 minutes. A clinic with little waste but wild swings is still unreliable, so it needs Lean and Six Sigma both.',
        },
      },
      { say: 'Next time: how you know whether care is getting better. You will need the right measures.' },
    ],
    recap: [
      'Lean removes waste, work the patient does not value. The eight wastes spell DOWNTIME.',
      'A value stream map splits a visit into work time and wait time. Most visits are mostly waiting.',
      'Six Sigma cuts variation and counts defects: DPMO = defects ÷ (units × chances) × 1,000,000.',
      'DMAIC: define, measure, analyze, improve, control. Control keeps the gain.',
    ],
    words: [
      { term: 'waste', means: 'work or delay the patient does not value' },
      { term: 'value stream map', means: 'a drawing of every step in a process, with work and wait times' },
      { term: 'lead time', means: 'the total time from start to finish, work plus waiting' },
      { term: '5S', means: 'sort, set in order, shine, standardize, sustain: a way to organize a workspace' },
      { term: 'standard work', means: 'the agreed best way to do a task, written down' },
      { term: 'DPMO', means: 'defects per million opportunities' },
      { term: 'DMAIC', means: 'define, measure, analyze, improve, control' },
      { term: 'variation', means: 'how much results spread around the average' },
    ],
    homework: {
      deed: 'Map one process of your own with work time and wait time',
      how: 'Choose a process you run, like registering for a class, doing laundry, or a morning routine. List the steps. Time each step’s work and its waiting. Work out the share that is work, name the biggest wait, and name one waste from DOWNTIME.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hca304-3',
    title: 'Measuring quality: outcomes, safety, experience',
    minutes: 14,
    goals: [
      'Sort a measure into structure, process, outcome or balancing',
      'Calculate a rate per 1,000 and read a run chart for a real change',
      'Explain near misses, just culture and what patient experience surveys measure',
    ],
    steps: [
      {
        say: 'You can’t improve what you can’t measure. But measuring the wrong thing is worse than not measuring. Today: choosing measures that tell the truth.',
        board: {
          title: 'HCA 304 · Lesson 3: Measuring Quality',
          lines: [
            'What quality means: six aims',
            'Structure, process, outcome, balancing',
            'Rates, safety events, just culture',
            'Patient experience; run charts',
          ],
        },
      },
      {
        say: 'The National Academy of Medicine says care should be safe, timely, effective, efficient, equitable and patient-centered. Six aims.',
        board: {
          title: 'The six aims of quality',
          lines: [
            'SAFE: no harm from care meant to help',
            'TIMELY  ·  EFFECTIVE (evidence-based)',
            'EFFICIENT: no waste',
            'EQUITABLE: same quality for every patient',
            'PATIENT-CENTERED: respects wishes and needs',
          ],
        },
      },
      { say: 'Avedis Donabedian gave us a simple way to sort measures: structure, process and outcome. Improvement teams add a fourth: balancing.' },
      {
        say: 'Take heart attack care as an example.',
        board: {
          title: 'Four kinds of measure: a heart attack example',
          lines: [
            'STRUCTURE: what you have. A cath lab, 24-hour staff',
            'PROCESS: what you do. Minutes from door to artery open',
            'OUTCOME: what happens. Survival, return to work',
            'BALANCING: what else might get worse. Bleeding, cost',
          ],
        },
      },
      { say: 'Outcomes matter most but are slow and affected by how sick patients are. Processes are quick to move and easy to act on. Good programs track both.' },
      { say: 'A balancing measure watches for harm elsewhere. If you rush ER discharges, track how many patients return within 72 hours.' },
      {
        check: {
          ask: 'A hospital tracks the percent of staff who clean their hands entering each room. What kind of measure is that?',
          replies: ['Structure', 'Outcome', 'Balancing', 'Process'],
          right: 3,
          why: 'Hand hygiene is something staff do: a process. An outcome would be the resulting infection rate. Process measures are what you can change this week.',
        },
      },
      { say: 'Counts alone mislead. Ten infections in a huge hospital differ from ten in a tiny one. So we use rates: events divided by exposure.' },
      {
        say: 'Hospital infection rates are a classic example. The exposure is days a patient has the line in.',
        board: {
          title: 'A rate per 1,000 line-days',
          lines: [
            'Rate = events ÷ exposure × 1,000',
            'Example: 2 line infections, 1,600 line-days',
            '2 ÷ 1,600 = 0.00125',
            '0.00125 × 1,000 = 1.25 per 1,000 line-days',
            'Now two units, or two months, compare fairly',
          ],
        },
      },
      {
        solve: {
          title: 'The infection rate',
          prompt: 'In one quarter a unit had 3 central-line infections. Patients had central lines for a total of 2,000 line-days. What is the rate per 1,000 line-days?',
          answer: 1.5,
          unit: 'per 1,000 line-days',
          tolerance: 0.01,
          hints: [
            'Divide the events by the exposure: 3 ÷ 2,000.',
            '3 ÷ 2,000 = 0.0015. Multiply by 1,000.',
          ],
          solution: '3 ÷ 2,000 = 0.0015. Times 1,000 gives 1.5 infections per 1,000 line-days.',
          after: 'Tracked every month, that one number tells you whether your line-care habits are working.',
        },
      },
      { say: 'Risk adjustment matters when comparing hospitals. One that takes sicker patients may have higher mortality with excellent care. Adjust first.' },
      {
        say: 'Now safety. Vocabulary matters, because what you call an event decides what you learn from it.',
        board: {
          title: 'Safety events',
          lines: [
            'NEAR MISS: caught before it reached the patient',
            'ADVERSE EVENT: harm reached the patient',
            'SENTINEL EVENT: death or serious harm; always reviewed',
            'Never events: serious errors that should not happen at all',
          ],
        },
      },
      { say: 'Near misses are the cheapest lessons. The same flaw that nearly hurt a patient today will hurt one next month. Reward people for reporting them.' },
      { say: 'James Reason’s Swiss cheese picture helps. Every defense has holes, and harm happens only when holes in several slices line up.' },
      { say: 'Just culture sorts a mistake by its kind. Human error: console and fix the system. At-risk behavior: coach. Reckless behavior: discipline.' },
      { say: 'Now the patient’s view. HCAHPS is a national survey of recent hospital patients: communication, responsiveness, quiet, discharge information.' },
      { say: 'Experience is not a smile score. Patients notice being heard, being told what happens next and being treated with respect. That is part of quality.' },
      {
        check: {
          ask: 'A run chart of weekly clinic wait has a median line. After a change, the last 7 weekly points all fall below it. What can the team say?',
          replies: ['Nothing: seven points is too few', 'It was random noise', 'The change probably caused a real shift', 'The old median is wrong'],
          right: 2,
          why: 'On a run chart, six or more points in a row on one side of the median is a shift, not noise. Five or more rising or falling points is a trend.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why track a balancing measure beside the main measure you want to improve?',
          look: ['worse', 'harm', 'else', 'trade'],
          model: 'Because a change that improves one thing can quietly make another worse. Rushing discharges may cut stays but raise returns to the ER. A balancing measure shows the trade-off, so the team does not fix one problem by creating another.',
        },
      },
      { say: 'Next time: how to lead a small improvement project from idea to proven change, step by step.' },
    ],
    recap: [
      'Quality has six aims: safe, timely, effective, efficient, equitable, patient-centered.',
      'Sort measures as structure, process, outcome and balancing. Use rates, such as infections per 1,000 line-days, to compare fairly.',
      'Near misses are free lessons. Just culture separates human error, at-risk behavior and reckless behavior.',
      'HCAHPS surveys patients. On a run chart, six points on one side of the median is a shift.',
    ],
    words: [
      { term: 'process measure', means: 'a measure of something the team does, like hand hygiene compliance' },
      { term: 'outcome measure', means: 'a measure of what happened to patients, like infections or survival' },
      { term: 'balancing measure', means: 'a measure that watches whether an improvement causes harm elsewhere' },
      { term: 'near miss', means: 'an error caught before it reached the patient' },
      { term: 'sentinel event', means: 'a death or serious harm reaching a patient, always reviewed' },
      { term: 'just culture', means: 'responding to mistakes by their kind: human error, at-risk or reckless behavior' },
      { term: 'HCAHPS', means: 'a national survey of recent hospital patients about their care' },
      { term: 'run chart', means: 'a chart of a measure over time with a center line at the median' },
    ],
    homework: {
      deed: 'Sort one hospital’s public measures into outcome, process or experience',
      how: 'Open Medicare’s Care Compare page for a hospital near you. Pick five measures. Label each outcome, process or patient experience. Then name one balancing measure you would want if the hospital tried to improve one of the five.',
      link: 'https://www.medicare.gov/care-compare/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hca304-4',
    title: 'Leading a quality project with PDSA',
    minutes: 14,
    goals: [
      'Write an aim with a number, a target and a date',
      'Run one cycle of Plan, Do, Study, Act as a small test',
      'Choose outcome, process and balancing measures for a project',
    ],
    steps: [
      {
        say: 'Many improvement projects stumble the same way: a big plan, rolled out everywhere at once, never tested. Today you learn the way that works.',
        board: {
          title: 'HCA 304 · Lesson 4: Leading an Improvement',
          lines: [
            'The three questions of the Model for Improvement',
            'A good aim',
            'PDSA: Plan, Do, Study, Act, in small tests',
            'Measures and a run chart',
          ],
        },
      },
      {
        say: 'The Model for Improvement, from the Institute for Healthcare Improvement, starts with three questions.',
        board: {
          title: 'Three questions',
          lines: [
            '1. What are we trying to accomplish? (the aim)',
            '2. How will we know a change is an improvement? (measures)',
            '3. What change can we make that will result in',
            '    improvement? (ideas to test)',
          ],
        },
      },
      { say: 'Aim first. A good aim says what, for whom, how much, by when. “Improve flow” is a wish. It cannot be missed, so it cannot be met.' },
      {
        say: 'Compare a weak aim with a strong one.',
        board: {
          title: 'An aim: what, how much, by when',
          lines: [
            'WEAK: Improve patient flow at Westside Clinic.',
            'STRONG: Reduce the average wait for a provider',
            'at Westside Clinic from 22 minutes to 12 minutes',
            'by June 30.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best aim?',
          replies: ['Make the unit safer', 'Cut falls on 4 West from 5 to 2 per 1,000 patient-days by October 1', 'Try harder to prevent falls', 'Reduce falls soon'],
          right: 1,
          why: 'It names the place, the measure, the starting point, the target and the date. The others cannot be checked.',
        },
      },
      { say: 'Measures come next. Choose a few: an outcome measure, a process measure, and a balancing measure. Three or four are plenty.' },
      { say: 'Then ideas. A driver diagram helps: the aim, the few big factors that move it, and the specific changes you could test under each.' },
      {
        say: 'And then the engine of improvement, a cycle you can run in a day.',
        board: {
          title: 'The PDSA cycle',
          lines: [
            'PLAN: the change, who, when, and a PREDICTION',
            'DO: run the test small; note what surprises you',
            'STUDY: compare the result with the prediction',
            'ACT: adopt it, adapt it, or abandon it',
          ],
        },
      },
      { say: 'Start tiny: one nurse, one morning, five patients. If it fails, it fails cheaply. Then widen to more people, more days, then the whole unit.' },
      { say: 'Write the prediction down before you start. Surprise, when the result differs from your guess, is where the learning is.' },
      {
        lab: {
          title: 'One PDSA cycle at Westside Clinic',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston is at the clinic’s aim: waits from 22 to 12 minutes. He has an idea to test. Let’s run one cycle.',
          steps: [
            {
              do: 'Plan the test',
              ask: 'The idea: a medical assistant finishes the medication list and screening questions before the provider walks in. Which plan is best?',
              replies: ['Change every clinic in the system next month', 'One provider, one morning, ten patients, prediction written first', 'Tell staff to try harder'],
              right: 1,
              why: 'A small test costs little and teaches fast. Writing a prediction, say 12 minutes, makes the Study step honest.',
            },
            {
              do: 'Do the test',
              see: 'Tuesday, Dr. Bell’s ten patients. The assistant preps each one first, so visits run shorter. Wait for Dr. Bell: about 10 minutes, down from 22. Twice the assistant fell behind, and patients waited longer to be roomed.',
            },
            {
              do: 'Study the result',
              ask: 'Prediction: 12 minutes. Result: 10, with two slow roomings. What do you conclude?',
              replies: ['Proven: roll it out everywhere tomorrow', 'Failed: the wait was not zero', 'Promising, and a new problem showed up: slower rooming'],
              right: 2,
              why: 'The result beat the prediction, but a side effect appeared, which is what a balancing measure is for. One morning is encouraging, not proof.',
            },
            {
              do: 'Act on it',
              ask: 'What is the best next step?',
              replies: ['Adopt it clinic-wide now', 'Abandon it: providers should never wait', 'Adapt it: start the prep earlier in the day and test it for a week'],
              right: 2,
              why: 'Adapt: the idea works, but it needs a tweak. Another small cycle with earlier prep tests the fix before spreading it.',
            },
            {
              do: 'Chart it',
              see: 'Winston starts a run chart of the daily average wait. The old median is 22 minutes. Six days in a row below it will count as a real shift, not luck.',
            },
          ],
          record: 'In your own words: why did Winston test one provider for one morning and not the whole clinic?',
          after: 'That is the whole method. Small tests, honest predictions, a chart, and a decision. Repeat until the aim is met.',
        },
      },
      { say: 'A quality leader’s real work is people. Bring in the staff who do the work, and a physician champion, and tell them what you are trying and why.' },
      { say: 'Share results. A chart on the break-room wall, updated every week, does more than any email. Celebrate what you learned, including tests that failed.' },
      { say: 'Once a change holds, spread it with the same care: standard work, training, and an owner. Then keep measuring, or old habits return.' },
      {
        check: {
          ask: 'A PDSA test result is worse than predicted. What is the best move in the Act step?',
          replies: ['Hide it and pick another test', 'Study why, then adapt or abandon the idea', 'Adopt it anyway', 'Blame the staff who ran it'],
          right: 1,
          why: 'A failed small test is cheap learning. Find out why it fell short, then adapt the idea or abandon it. Hiding results ends the learning.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an aim and a first test',
          kind: 'write',
          prompt: 'A clinic’s patients wait too long for a phone call back. Write two short paragraphs. Start the first with `Aim:` (a start, a target and a date). Start the second with `Test:` (one small test, your prediction, and one thing you will watch so you do not make something else worse).',
          starter: 'Aim: \n\nTest: ',
          tests: [
            { name: 'Starts with Aim:', uses: '^\\s*Aim:', flags: 'im' },
            { name: 'Gives a starting number and a target', uses: 'from[^.]*\\d[^.]*\\bto\\b[^.]*\\d', flags: 'i' },
            { name: 'Gives a date: by …', uses: 'by\\s+(\\w+\\s+\\d|\\d|the end|end of|next|this|(mon|tues|wednes|thurs|fri|satur|sun)day|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))', flags: 'i' },
            { name: 'A second paragraph starts with Test:', uses: '\\n\\s*\\n\\s*Test:', flags: 'i' },
            { name: 'Includes a prediction', uses: 'predict|expect|prediction', flags: 'i' },
            { name: 'Watches for a side effect', uses: 'balanc|also (track|measure|watch)|make sure|watch', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 3] },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'Put numbers in the aim: from how many days to how many days, and by what date.',
            'Make the test small: one nurse, one morning. Then predict what will happen and name one thing to watch, such as missed calls.',
          ],
          solution: 'Aim: Reduce the average time to return a patient’s phone message at Westside Clinic from 3 days to 1 day by June 30.\n\nTest: Next Tuesday one nurse will return every message during the morning huddle. We predict she will finish 90 percent of them within four hours. We will also watch missed calls and walk-in numbers, so we make sure other work does not get worse.',
          review: 'A good aim has a start, a target and a date. A good first test is tiny, comes with a written prediction, and names something to watch so a fix in one place does not cause harm in another.',
          after: 'Aim, small test, prediction, balancing measure. If you can write that, you can lead a project.',
        },
      },
      {
        note: {
          prompt: 'Name a small thing in your own life you could improve with a PDSA cycle. Write the aim and your first small test.',
          example: 'Aim: cut my morning routine from 50 to 35 minutes by the end of the month. Test: lay out clothes the night before, for 3 days.',
        },
      },
      { say: 'That is HCA 304: where lines form, how to remove waste, how to measure quality, and how to lead a change that lasts. Well done.' },
    ],
    recap: [
      'The Model for Improvement asks: what are we trying to accomplish, how will we know, and what change will we try?',
      'A good aim says what, how much and by when, with a starting number, a target and a date.',
      'PDSA: plan with a prediction, do a small test, study the result against it, then adopt, adapt or abandon.',
      'Track outcome, process and balancing measures on a run chart, and bring the staff who do the work.',
    ],
    words: [
      { term: 'Model for Improvement', means: 'a method built on three questions and PDSA cycles' },
      { term: 'aim', means: 'a specific, measurable goal with a target and a date' },
      { term: 'PDSA', means: 'plan, do, study, act: one small test of a change' },
      { term: 'prediction', means: 'what you expect a test to show, written before you begin' },
      { term: 'driver diagram', means: 'a map from an aim to the factors and changes that could move it' },
      { term: 'adopt, adapt, abandon', means: 'the three choices after a test: keep it, change it, or drop it' },
      { term: 'spread', means: 'carrying a proven change to other units or sites' },
    ],
    homework: {
      deed: 'Run a one-week PDSA on a small routine of your own',
      how: 'Choose something in your life you can time or count, like minutes getting ready or pages read. Write an aim with a number and a date, one small change, and your prediction. Try it for a week, record each day, then write Study and Act in two lines.',
    },
  },
];

export const EXAM = [
  {
    ask: 'An urgent care clinic can finish 10 patients an hour and averages 9 arrivals an hour. What best describes its situation?',
    replies: ['It has plenty of slack, so waits will be short', 'It is about 90% utilized, so waits can grow very long', 'It is over capacity and the line is infinite', 'Utilization cannot be calculated'],
    right: 1,
    why: 'Utilization is 9 ÷ 10 = 90 percent. In a simple queue, average waits at that level are many times a visit length. Random swings make it worse.',
  },
  {
    ask: 'A unit admits 3 patients a day, and the average stay is 6 days. By Little’s Law, about how many beds are in use on average?',
    replies: ['9', '2', '18', '0.5'],
    right: 2,
    why: 'L = λ × W = 3 patients per day × 6 days = 18 patients in the unit, on average, so about 18 beds.',
  },
  {
    ask: 'In an imaging process, scanning handles 20 patients an hour, the radiologist reads 8 an hour, and report delivery handles 15. Which change raises the patients finished per hour?',
    replies: ['Faster imaging', 'More report capacity', 'A bigger waiting room', 'Faster radiologist reading'],
    right: 3,
    why: 'The radiologist at 8 an hour is the bottleneck. Speeding up any other step only lengthens the line in front of that step.',
  },
  {
    ask: 'A nurse walks to a supply closet at the end of the hall about ten times each shift. Which of the eight wastes is this?',
    replies: ['Motion', 'Overproduction', 'Defects', 'Non-utilized talent'],
    right: 0,
    why: 'Unneeded movement of people is motion. A 5S reorganization that puts supplies at the point of use is the classic Lean fix.',
  },
  {
    ask: 'A visit has 30 minutes of hands-on work and 60 minutes of waiting. About what share of the visit is work?',
    replies: ['67%', '50%', '33%', '25%'],
    right: 2,
    why: 'Lead time is 90 minutes. Work share = 30 ÷ 90, about one third, or 33 percent.',
  },
  {
    ask: 'A lab finds 15 errors in 500 tests, each with 3 chances to go wrong. What is the DPMO?',
    replies: ['30,000', '10,000', '5,000', '3,000'],
    right: 1,
    why: 'Opportunities: 500 × 3 = 1,500. Defects ÷ opportunities = 15 ÷ 1,500 = 0.01. Times 1,000,000 is 10,000 DPMO.',
  },
  {
    ask: 'A hospital counts the percent of heart attack patients who get aspirin on arrival. Which kind of measure is that?',
    replies: ['Process', 'Outcome', 'Structure', 'Balancing'],
    right: 0,
    why: 'Giving aspirin is something staff do, a process. An outcome would be survival. A structure measure would be having a cath lab.',
  },
  {
    ask: 'A team speeds up ER discharges. Which balancing measure should it track?',
    replies: ['Average wait in triage', 'The number of ER registration forms', 'The size of the parking lot', 'Patients returning within 72 hours'],
    right: 3,
    why: 'Faster discharges might send patients home too early. Returns within 72 hours show whether speed is harming care.',
  },
  {
    ask: 'A nurse catches a wrong-dose label before the medicine is given, and reports it. How should the manager respond?',
    replies: ['Discipline the person who made the label', 'Treat it as a free lesson and look for the system flaw', 'Ignore it: no harm resulted', 'Hide it from the board'],
    right: 1,
    why: 'A near miss shows a hole in the system at no cost to a patient. Under just culture the response is to learn and fix, and to thank the reporter.',
  },
  {
    ask: 'A team finishes a small PDSA test and the result beat its prediction, but staff report a new problem. What is the best action?',
    replies: ['Adopt it everywhere at once', 'Abandon it because it was not perfect', 'Ignore the new problem', 'Adapt the idea and run another small cycle'],
    right: 3,
    why: 'The change works, but a side effect appeared. Adapt it and test again, small, before spreading. That is the point of Study and Act.',
  },
];
