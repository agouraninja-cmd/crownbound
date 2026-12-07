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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hca304-5',
    title: 'Sizing a clinic: slots, no-shows and beds',
    minutes: 13,
    goals: [
      'Work out a clinic’s daily capacity from providers, hours and visit length',
      'Book enough slots to fill a day when some patients will not come',
      'Estimate bed use with Little’s Law and catch the usual unit mistakes',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the ideas. Now you practice them on the numbers a clinic manager really works with.',
        board: {
          title: 'HCA 304 · Lesson 5: Sizing a Clinic',
          lines: [
            'Capacity from providers, hours and visit length',
            'Booking for no-shows',
            'Beds: Little’s Law and occupancy',
            'Checking your own arithmetic',
          ],
        },
      },
      { say: 'The first question a clinic leader asks is plain: can we see everyone who wants to come? That is a capacity question, and paper can answer it.' },
      {
        say: 'Here is one worked case at Westside Clinic.',
        board: {
          title: 'Westside Clinic: capacity per day',
          lines: [
            '3 providers, each seeing patients 7 hours a day',
            '7 hours = 420 minutes; each visit takes 20 minutes',
            'Per provider: 420 ÷ 20 = 21 visits',
            'Clinic: 3 × 21 = 63 visits a day',
          ],
        },
      },
      { say: 'Notice we counted only the hours spent seeing patients. Lunch, charting and meetings are real, so they do not count as visit time.' },
      {
        say: 'Now compare capacity with demand. Suppose 56 patients a day ask for an appointment.',
        board: {
          title: 'Utilization = demand ÷ capacity',
          lines: [
            'Demand 56 ÷ capacity 63 = 0.89, or 89%',
            'Under 100%: everyone fits, but little slack remains',
            'Over 100%: the backlog grows every single day',
            'Unit 1 told you what 89% does to waits',
          ],
        },
      },
      {
        check: {
          ask: 'Westside has capacity for 63 visits a day. A new housing development brings demand to 70 a day. What happens?',
          replies: ['Waits stay the same', 'Utilization passes 100%, so the backlog keeps growing', 'The providers will work faster', 'No-shows will fix it'],
          right: 1,
          why: 'Demand over capacity means a little more waits every day. It never clears on its own. You must add capacity or reduce the demand.',
        },
      },
      {
        say: 'Now no-shows. Many clinics see 10 to 20 percent of booked patients fail to arrive. An empty slot is capacity wasted.',
      },
      {
        say: 'To fill a day you book more than the slots you have. Divide by the share who show up.',
        board: {
          title: 'Booking for no-shows',
          lines: [
            'Slots to fill ÷ show-up rate = patients to book',
            'Worked: fill 63 slots, 10% no-show, so 90% show up',
            '63 ÷ 0.90 = 70 patients to book',
            'Check: 70 × 0.90 = 63 patients actually come',
          ],
        },
      },
      {
        solve: {
          title: 'Book the pediatric clinic',
          prompt: 'A pediatric clinic has 2 providers. Each sees patients 6 hours a day at 15 minutes a visit. About 20% of booked patients do not show. How many patients should it book to fill its day?',
          answer: 60,
          unit: 'patients',
          hints: [
            'First find the slots: 6 hours is 360 minutes; 360 ÷ 15 is 24 per provider.',
            'Two providers give 48 slots. Show-up rate is 80%, so divide 48 by 0.80.',
          ],
          solution: 'Slots: 2 × (360 ÷ 15) = 48. Show-up rate = 1 − 0.20 = 0.80. Book 48 ÷ 0.80 = 60 patients. Check: 60 × 0.80 = 48.',
          after: 'Good. And watch the common slip: 48 plus 20 percent gives 58, not 60. Divide by the show-up rate, do not add the no-show rate.',
        },
      },
      { say: 'Overbooking has a risk. If almost everyone comes, patients wait and staff stay late. Reminder texts and tracking who misses lower the risk.' },
      { say: 'Never plan for the average day only. If Mondays run 30 percent busier than Thursdays, a schedule built on the weekly average fails every Monday.' },
      {
        say: 'Now beds. Little’s Law from unit one gives the average number of patients in a unit, and occupancy tells you how full the beds are.',
        board: {
          title: 'Beds: census and occupancy',
          lines: [
            'Census = admissions per day × average stay in days',
            'Occupancy = census ÷ number of beds',
            'Worked: 6 admissions a day, 5-day stay, 36 beds',
            'Census 6 × 5 = 30;  occupancy 30 ÷ 36 = 83%',
            'Many planners aim to stay near 85%, a rule of thumb',
          ],
        },
      },
      {
        solve: {
          title: 'How full is the surgical unit?',
          prompt: 'A surgical unit has 40 beds. It admits 7 patients a day, and the average stay is 5 days. What is its occupancy, as a percent?',
          answer: 87.5,
          unit: 'percent',
          tolerance: 0.5,
          hints: [
            'Census first: admissions per day times average stay in days.',
            '7 × 5 = 35 patients. Now divide by the 40 beds.',
          ],
          solution: 'Census = 7 × 5 = 35 patients on average. Occupancy = 35 ÷ 40 = 0.875, so 87.5 percent. That is above the common 85 percent aim.',
          after: 'At 87.5 percent, a busy day will often leave no bed free. Cutting the stay by half a day would lower the census by 3.5.',
        },
      },
      {
        say: 'Most arithmetic mistakes in this work are not hard math. They are slips. Four quick checks catch nearly all of them.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Same units: hours with hours, days with days',
            '2. Does the answer make sense? Over 100% means a backlog',
            '3. Work it backward: multiply your answer out again',
            '4. Compare with one real count from the floor',
          ],
        },
      },
      {
        check: {
          ask: 'A walk-in clinic gets 4 patients an hour, and each stays 90 minutes. Which gives the average number in the clinic?',
          replies: ['4 × 90 = 360', '4 × 1.5 = 6', '4 ÷ 1.5 = 2.7', '90 ÷ 4 = 22.5'],
          right: 1,
          why: 'Put time in the same unit: 90 minutes is 1.5 hours. Then L = 4 per hour × 1.5 hours = 6 patients. Mixing minutes with hours gives 360, which cannot be right.',
        },
      },
      {
        check: {
          ask: 'A manager books 63 patients into 63 slots and expects a 10% no-show rate. What is the likely result?',
          replies: ['A full day exactly', 'About 6 empty slots', 'The clinic is overbooked by 6', 'Nothing can be predicted'],
          right: 1,
          why: 'About 10 percent of 63 is 6 who do not come, so roughly 6 slots go empty. The manager should book more than 63 to fill the day.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your notebook, write the capacity formula for a clinic and one real situation in which you would need the booking formula.',
          example: 'Capacity = providers × (visit minutes ÷ minutes per visit). I would use the booking formula for a dentist’s office that wants full chairs.',
        },
      },
      { say: 'Next time: the same practice with Lean. You will map a real visit, find its biggest wait, and trace a problem to its root.' },
    ],
    recap: [
      'Capacity = providers × (visit minutes ÷ minutes per visit). Utilization = demand ÷ capacity, and over 100 percent means a growing backlog.',
      'To fill a day, divide the slots by the show-up rate. Do not add the no-show rate.',
      'Census = admissions per day × average stay. Occupancy = census ÷ beds.',
      'Check every answer for matching units, common sense, a backward test and one real count.',
    ],
    words: [
      { term: 'show-up rate', means: 'the share of booked patients who actually arrive' },
      { term: 'overbooking', means: 'booking more patients than slots, expecting some to miss' },
      { term: 'census', means: 'the number of patients in a unit at a given time' },
      { term: 'occupancy', means: 'the share of beds in use: census divided by beds' },
      { term: 'backlog', means: 'the waiting work that builds when demand exceeds capacity' },
    ],
    homework: {
      deed: 'Build a clinic capacity calculator in a spreadsheet',
      how: '1. Open Excel or Google Sheets. 2. Make cells for providers, hours of visits a day, minutes per visit, patients asking per day and no-show percent. 3. Add formulas for capacity, utilization and patients to book. 4. Test three cases: Westside (3, 7, 20, 56, 10%), the pediatric clinic from class, and one of your own invention. 5. Save the file and write one sentence on what each case shows.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hca304-6',
    title: 'Trimming a visit: root causes and defect counts',
    minutes: 14,
    goals: [
      'Work out the work share of a visit before and after a change',
      'Use five whys to reach a cause a team can fix, not a person to blame',
      'Choose a strong fix over a weak one and count defects fairly',
    ],
    steps: [
      {
        say: 'You learned Lean’s wastes and the value stream map in unit one. Today you use them on harder cases, and you go after the root of a problem.',
        board: {
          title: 'HCA 304 · Lesson 6: Trimming a Visit',
          lines: [
            'Work share before and after a change',
            'Five whys: from a symptom to a root cause',
            'Strong, medium and weak fixes',
            'Counting defects with DPMO',
          ],
        },
      },
      { say: 'Start with a number. Remember Winston’s Tuesday visit: 25 minutes of work and 46 minutes of waiting, 71 in all.' },
      {
        say: 'The team cuts the wait between rooming and the provider from 22 minutes to 0 by prepping the patient in the exam room only once the provider is ready.',
        board: {
          title: 'Before and after: the work share',
          lines: [
            'Before: 25 work + 46 wait = 71 lead time; share 35%',
            'The change removes 22 minutes of waiting',
            'After: 25 work + 24 wait = 49 lead time',
            'Share = 25 ÷ 49 = about 51%',
          ],
        },
      },
      { say: 'Notice that the work did not change at all. The same 25 minutes of care now fills half the visit. The patient simply waits less.' },
      { say: 'Always check a change with the same measure you started with. If you timed the visit with a stopwatch before, time it the same way after.' },
      {
        solve: {
          title: 'The next change',
          prompt: 'Winston’s team also cuts the 18-minute wait for a room down to 6 minutes. The visit still has 25 minutes of work and now 24 minutes of waiting before this second change. What is the new work share, as a percent?',
          answer: 68,
          unit: 'percent',
          tolerance: 0.5,
          hints: [
            'Waiting after the second change: 24 − 12 = 12 minutes.',
            'Lead time = 25 + 12 = 37. Work share = 25 ÷ 37.',
          ],
          solution: 'The wait falls by 18 − 6 = 12 minutes, from 24 to 12. Lead time = 25 + 12 = 37 minutes. Work share = 25 ÷ 37 = 0.676, about 68 percent.',
          after: 'Two changes took the visit from 35 percent work to 68 percent. Neither asked anyone to hurry.',
        },
      },
      { say: 'Now the harder skill: finding why a problem keeps coming back. Lean’s tool is the five whys. Ask why, take the answer, and ask why again.' },
      {
        say: 'The tool has one trap. The first answers often blame a person. Keep asking until the answer is something in the system.',
        board: {
          title: 'Five whys: a way to the root',
          lines: [
            'Problem: rooming stalled, no blood pressure cuff in room 3',
            'Why? The cuff was moved to room 5 and not returned',
            'Why? Room 5’s cuff broke and was thrown away',
            'Why? No one owns reordering; no minimum stock level',
          ],
        },
      },
      {
        lab: {
          title: 'Five whys at the supply closet',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has a problem with a missing blood pressure cuff. We will ask why until we reach something we can fix.',
          steps: [
            {
              do: 'Read the incident',
              see: 'Tuesday 9:10. Room 3 had no blood pressure cuff. Rooming stalled for 11 minutes across the whole clinic while someone searched for one.',
            },
            {
              do: 'Ask the first why',
              see: 'Room 3’s cuff had been moved to room 5, where the cuff had broken. Nobody brought it back, so room 3 was left without.',
            },
            {
              do: 'Ask why again',
              ask: 'Why was room 5’s broken cuff not replaced?',
              replies: ['The assistant is careless', 'Nobody owns reordering, and there is no minimum stock', 'Cuffs are very expensive'],
              right: 1,
              why: 'Blaming carelessness stops the questions too soon. No owner and no minimum level is a gap in the system, and a team can fix it.',
            },
            {
              do: 'Test the root cause',
              ask: 'Which is a root cause the team can actually fix?',
              replies: ['The medical assistant forgot', 'There is no spare cuff and no reorder trigger', 'Patients are hard on equipment'],
              right: 1,
              why: 'A root cause is something in how the work is set up, and it can be changed. “Forgot” will happen again to someone else.',
            },
            {
              do: 'Choose the fix',
              ask: 'Which fix is the strongest?',
              replies: ['Remind staff in the huddle to return equipment', 'A spare cuff in each room and a reorder card sent to one named person', 'A memo about equipment'],
              right: 1,
              why: 'Reminders and memos are weak, because they rely on memory. Changing the setup so the right thing is the easy thing is strong.',
            },
          ],
          record: 'In your own words: why is “someone forgot” a poor stopping point for the whys?',
          after: 'Strong fixes change the system. Weak ones ask people to be perfect. Aim for strong, and test it small.',
        },
      },
      { say: 'Two helpers. A fishbone diagram lays out causes by people, process, equipment, materials, environment and measurement. A 5S sweep tidies a space.' },
      { say: 'Use the fishbone when many causes are possible and you are not yet sure where to dig. Use five whys once you have a lead and want to go deep.' },
      { say: 'Respect for people is part of Lean. Staff who do the work know where it goes wrong, so they map it and test the fix. An outsider alone gets it wrong.' },
      {
        say: 'Last, counting defects. Here is a fresh case for DPMO.',
        board: {
          title: 'DPMO on a referral form',
          lines: [
            'Referral form: 4 required fields, so 4 chances',
            '400 forms audited; 24 defects found',
            'Opportunities = 400 × 4 = 1,600',
            '24 ÷ 1,600 = 0.015;  × 1,000,000 = 15,000 DPMO',
          ],
        },
      },
      {
        solve: {
          title: 'Count a fresh audit',
          prompt: 'A lab audits 250 specimen labels. Each label has 6 required fields. The audit finds 15 defects. What is the DPMO?',
          answer: 10000,
          unit: 'DPMO',
          accept: ['10,000'],
          hints: [
            'Opportunities = labels × fields = 250 × 6.',
            '15 ÷ 1,500 = 0.01. Multiply by one million.',
          ],
          solution: 'Opportunities = 250 × 6 = 1,500. Defects ÷ opportunities = 15 ÷ 1,500 = 0.01. Times 1,000,000 is 10,000 DPMO.',
          after: 'Count the chances, not just the labels. A label with six fields has six ways to go wrong.',
        },
      },
      {
        check: {
          ask: 'A clinic cuts a defect rate by sending staff a reminder email every week. Which kind of fix is that?',
          replies: ['A strong fix', 'A fix that removes the cause', 'A weak fix that relies on memory', 'A control step'],
          right: 2,
          why: 'Reminders depend on people remembering, so they fade. Stronger fixes change the equipment, layout or process so that the error is harder to make.',
        },
      },
      {
        check: {
          ask: 'A team’s five whys ends at “the new nurse was not trained.” What should the leader do?',
          replies: ['Stop: training is the root cause', 'Ask why the system let an untrained nurse do this task alone', 'Retrain the nurse and close the case', 'Move the nurse to another unit'],
          right: 1,
          why: 'Missing training is a symptom. Why did nothing check it, or no one coach her first? That second answer is a system gap the team can close for every new hire.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is a strong fix better than a reminder, and what makes a fix strong?',
          look: ['system', 'memory', 'easy', 'remind'],
          model: 'A reminder depends on people remembering, and busy people forget. A strong fix changes the setup, such as a spare cuff in every room, so the right action is the easy one and does not rely on memory or effort.',
        },
      },
      { say: 'Next time: measures. You will compute rates and medians, define a measure so two people count the same way, and read a run chart honestly.' },
    ],
    recap: [
      'Work share = work time ÷ lead time. Cutting waiting raises it without making anyone hurry.',
      'Five whys: keep asking until the answer is something in the system, not a person.',
      'Strong fixes change the setup. Reminders and memos are weak because they rely on memory.',
      'DPMO counts chances to go wrong: defects ÷ (units × chances) × 1,000,000.',
    ],
    words: [
      { term: 'five whys', means: 'asking why again and again to reach a root cause' },
      { term: 'root cause', means: 'the deepest cause in the system that a team can fix' },
      { term: 'fishbone diagram', means: 'a chart that sorts possible causes into groups' },
      { term: 'weak fix', means: 'a change that depends on memory, like a reminder or memo' },
      { term: 'strong fix', means: 'a change to the setup that makes the error hard to make' },
    ],
    homework: {
      deed: 'Time a real multi-step errand and map its work and waits',
      how: '1. Choose an errand with at least four steps: ordering a pickup, mailing a package, renewing an ID, or a campus office visit. 2. Time it start to finish at least twice, writing each step with minutes of work and minutes of waiting. 3. Add up lead time and work share. 4. Circle the biggest wait and ask why five times, stopping only at a cause in the process. 5. Write one strong fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hca304-7',
    title: 'Rates, medians and honest measures',
    minutes: 14,
    goals: [
      'Compute a percent, a rate per 1,000 and a median from raw counts',
      'Write a measure so two people count it the same way',
      'Read a run chart without being fooled by noise or by small numbers',
    ],
    steps: [
      {
        say: 'Unit one gave you outcome, process and balancing measures. This lesson is about getting the numbers right, where many quality reports go wrong.',
        board: {
          title: 'HCA 304 · Lesson 7: Honest Measures',
          lines: [
            'Percent, rate and median from raw counts',
            'Operational definitions',
            'Run charts and small numbers',
            'Mistakes that fool teams',
          ],
        },
      },
      { say: 'Percent is the simplest. Of 58 patients who should have had a fall-risk screen, 46 did. That is 46 ÷ 58, about 79 percent.' },
      { say: 'Be careful with the bottom number. It must count only patients who should have had the screen, not everyone who walked through the door.' },
      {
        say: 'A rate is different. It uses exposure, the time or the opportunities in which events could happen, so two units of different size compare fairly.',
        board: {
          title: 'Percent, rate and median',
          lines: [
            'PERCENT: events ÷ patients who could have had it × 100',
            'RATE: events ÷ exposure × 1,000 (patient-days, line-days)',
            'MEDIAN: the middle value when numbers are in order',
            'Even count: the median is the mean of the middle two',
          ],
        },
      },
      {
        solve: {
          title: 'A fall rate',
          prompt: 'A unit had 4 patient falls in a month. Its patients spent 1,600 patient-days in the unit that month. What is the fall rate per 1,000 patient-days?',
          answer: 2.5,
          unit: 'per 1,000 patient-days',
          tolerance: 0.01,
          hints: [
            'Divide the events by the exposure: 4 ÷ 1,600.',
            '4 ÷ 1,600 = 0.0025. Multiply by 1,000.',
          ],
          solution: '4 ÷ 1,600 = 0.0025. Times 1,000 gives 2.5 falls per 1,000 patient-days.',
          after: 'Now a ten-bed unit and a hundred-bed unit can be compared on the same footing.',
        },
      },
      { say: 'Why a median and not the average? One terrible day can drag an average far from typical. The median ignores extremes and sits in the middle.' },
      {
        solve: {
          title: 'The median wait',
          prompt: 'Eight weekly average waits, in minutes, are 22, 25, 19, 24, 21, 26, 23 and 20. What is the median? Put them in order first.',
          answer: 22.5,
          unit: 'minutes',
          tolerance: 0.01,
          hints: [
            'In order: 19, 20, 21, 22, 23, 24, 25, 26.',
            'Eight numbers: the median is the mean of the fourth and fifth, 22 and 23.',
          ],
          solution: 'In order: 19, 20, 21, 22, 23, 24, 25, 26. With eight values, take the mean of the middle two: (22 + 23) ÷ 2 = 22.5 minutes.',
          after: 'Half the weeks were above 22.5 and half below. That is the line you would draw on a run chart.',
        },
      },
      { say: 'The next problem is harder to see. Two people can count the “same” measure and get different numbers. The fix is an operational definition.' },
      {
        say: 'An operational definition says exactly what is counted, when the clock starts and stops, and what is left out.',
        board: {
          title: 'An operational definition',
          lines: [
            'Name: door-to-provider time, in minutes',
            'Starts: patient registers at the front desk',
            'Stops: provider first sees the patient',
            'Leave out: patients who leave before being seen',
          ],
        },
      },
      {
        code: {
          title: 'Define a measure',
          kind: 'write',
          prompt: 'Write a definition of “door-to-provider time” for an emergency department that two analysts could measure the same way. Say when the clock starts, when it stops, and one case you exclude.',
          starter: 'Door-to-provider time is how long patients wait.',
          tests: [
            { name: 'Says when the clock starts', uses: 'start', flags: 'i' },
            { name: 'Says when the clock stops', uses: 'stop|end', flags: 'i' },
            { name: 'Names one thing it excludes', uses: 'exclud|not count|leave out|except', flags: 'i' },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Name an exact starting event, such as registering at the desk, and an exact stopping event, such as a provider first seeing the patient.',
            'Then add one rule about who is left out, for example patients who leave before being seen.',
          ],
          solution: 'Door-to-provider time is the number of minutes from the moment a patient registers at the front desk, when the clock starts, to the moment a physician or advanced practice provider first sees the patient, when the clock stops. We exclude patients who leave before being seen and report them separately.',
          review: 'A good definition names the start, the stop and at least one exclusion, so that two different people measure the same thing.',
          after: 'Now a number from Monday means the same as a number from Friday. Changing the definition halfway through quietly ruins a chart.',
        },
      },
      {
        check: {
          ask: 'A clinic starts the wait clock at check-in in March, and at rooming in April. The wait appears to fall 12 minutes. What is the problem?',
          replies: ['Nothing: the wait fell', 'The definition changed, so the two months cannot be compared', 'April has fewer patients', 'Check-in is always slow'],
          right: 1,
          why: 'Starting the clock later makes any wait look shorter. A measure must keep one definition over the whole chart, or mark the date it changed.',
        },
      },
      { say: 'Now small numbers. One fall in a ten-bed unit in a month may be about 4 per 1,000 patient-days. The next month, none. That is luck, not a trend.' },
      { say: 'Rates from small counts jump around. Use longer periods, or count days since the last event. Do not praise or scold a team over one point.' },
      { say: 'And never pick the dates that make a chart look best. Show every point in order, from the start, so the picture is the whole story.' },
      {
        say: 'A run chart protects you. Plot the measure over time, draw the median, and look for a pattern that luck rarely makes.',
        board: {
          title: 'Run chart rules, a reminder',
          lines: [
            'SHIFT: 6 or more points in a row on one side of median',
            'TREND: 5 or more points in a row going up or down',
            'Points on the median line are skipped, not counted',
            'Otherwise: treat the wiggles as ordinary noise',
          ],
        },
      },
      {
        check: {
          ask: 'A team celebrates because this week’s wait of 18 minutes is the lowest in two months. The median is 22. What is the best reply?',
          replies: ['Agree: the change worked', 'One point proves nothing; wait for a shift or a trend', 'Reset the median to 18', 'Stop collecting data'],
          right: 1,
          why: 'One low point is within normal swings. Six in a row below the median, or five steadily falling, would be a real signal.',
        },
      },
      {
        check: {
          ask: 'Which is the best way to compare falls on a 10-bed unit and a 60-bed unit?',
          replies: ['Compare the counts', 'Compare the rate per 1,000 patient-days', 'Compare the number of beds', 'Compare staff counts'],
          right: 1,
          why: 'A bigger unit has more chances for a fall, so raw counts mislead. A rate divides by exposure and puts both units on the same scale.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Choose one thing you could measure about your own week. Write its name, when you start counting, when you stop and what you leave out.',
          example: 'Study start delay: minutes from sitting down to the first problem; leave out days I have class all day.',
        },
      },
      { say: 'Next time: PDSA again, this time as a series of cycles, each teaching something the last one could not.' },
    ],
    recap: [
      'A percent uses the patients who could have had the event. A rate uses exposure, such as patient-days, per 1,000.',
      'The median is the middle value. With an even count, average the middle two.',
      'An operational definition names the start, the stop and what is left out, and never changes mid-chart.',
      'One point proves nothing. Look for a shift of six or a trend of five on a run chart.',
    ],
    words: [
      { term: 'exposure', means: 'the time or chances in which an event could happen' },
      { term: 'patient-days', means: 'the total days patients spent in a unit, added up' },
      { term: 'median', means: 'the middle number when values are placed in order' },
      { term: 'operational definition', means: 'a precise rule for what is counted and when' },
      { term: 'shift', means: 'six or more run chart points in a row on one side of the median' },
    ],
    homework: {
      deed: 'Track one number for eight days and draw its run chart',
      how: '1. Pick one thing you can count each day: minutes to get to class, pages read, steps on your phone. 2. Write its operational definition: start, stop, what you leave out. 3. Record it for eight days. 4. Find the median and draw a run chart in a spreadsheet or on paper with the median line. 5. Check for a shift or a trend and write one sentence on what you see.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hca304-8',
    title: 'Running a series of PDSA cycles',
    minutes: 14,
    goals: [
      'Plan a chain of small tests that grow only as the evidence grows',
      'Work out how much of an aim a result has reached',
      'Avoid the common ways improvement tests fail',
    ],
    steps: [
      {
        say: 'In lesson four you ran one PDSA cycle. Real improvement takes several, each one learning from the last. Today you practice running a chain.',
        board: {
          title: 'HCA 304 · Lesson 8: A Series of Cycles',
          lines: [
            'Ramp up: small, then wider',
            'How far has the result gone toward the aim?',
            'Why tests fail',
            'Picking the next change to test',
          ],
        },
      },
      { say: 'The rule of thumb is to start small and widen only as confidence grows: one patient, then five, then one clinic, then the system.' },
      {
        say: 'Here is the chain for Westside’s phone callback problem.',
        board: {
          title: 'Aim: callbacks in 1 day, down from 3',
          lines: [
            'Cycle 1: one nurse, one morning, 10 messages',
            'Cycle 2: two nurses, two days, a charting template',
            'Cycle 3: four nurses, two full weeks',
            'Then: adopt, write standard work, name an owner',
          ],
        },
      },
      { say: 'At each step the team writes a prediction first. A prediction turns a trial into a test, and a surprise shows how the work really runs.' },
      {
        lab: {
          title: 'Three cycles at the callback line',
          at: 1,
          intro: 'Come to the whiteboard wall. Westside’s aim is to answer patient messages in one day, down from three. Let’s build the chain of tests.',
          steps: [
            {
              do: 'Read the aim and baseline',
              see: 'Aim: return phone messages in 1 day, down from 3 days, by June 30. Today the median is 3 days. The team’s idea is to return messages during the morning huddle.',
            },
            {
              do: 'Pick the first test',
              ask: 'Which is the best first test?',
              replies: ['One nurse, one morning, ten messages', 'All nurses at every site for a month', 'Hire two more nurses'],
              right: 0,
              why: 'It is small, fast and cheap. If it fails it fails quietly, and the team learns something by lunch.',
            },
            {
              do: 'Study cycle 1',
              see: 'Prediction: about 1 day. Result: ten messages answered the same morning, average 0.6 day. But the nurse skipped charting on two of them.',
            },
            {
              do: 'Plan cycle 2',
              ask: 'What should cycle 2 test?',
              replies: ['The same test, forever', 'Two nurses, two days, plus a one-line charting template', 'Spread to every site now'],
              right: 1,
              why: 'The idea works, so widen a little and fix the side effect: a template for the skipped charting. Each cycle changes one thing at a time.',
            },
            {
              do: 'Judge the evidence',
              ask: 'Cycle 3 ran two full weeks with four nurses, and the chart shows a shift below the median. What next?',
              replies: ['Adopt it: write standard work and name an owner', 'Run the test for another year', 'Declare success with no chart'],
              right: 0,
              why: 'A repeated result at larger scale is the evidence to adopt it. Standard work and an owner keep the gain from fading.',
            },
          ],
          record: 'In your own words: why did the team widen the test only a little each time?',
          after: 'Small, then wider. Each cycle buys evidence cheaply before the team spends effort on a big change.',
        },
      },
      { say: 'Now measure progress honestly. How far toward the aim has a result moved? Divide the gain you have by the gain you wanted.' },
      {
        say: 'Here is the formula with the clinic’s earlier aim of cutting provider wait from 22 minutes to 12.',
        board: {
          title: 'Share of the aim reached',
          lines: [
            'Gain wanted: 22 − 12 = 10 minutes',
            'Gain so far: 22 − 15 = 7 minutes',
            'Share reached = 7 ÷ 10 = 70%',
            'Same method works for any aim with a start and target',
          ],
        },
      },
      {
        solve: {
          title: 'How close to the aim?',
          prompt: 'A clinic’s aim is to cut missed-appointment calls from 40 a week to 25 a week. After two cycles it has 31 a week. What percent of the aim has it reached?',
          answer: 60,
          unit: 'percent',
          tolerance: 0.5,
          hints: [
            'Gain wanted: 40 − 25 = 15. Gain so far: 40 − 31 = 9.',
            'Divide 9 by 15.',
          ],
          solution: 'Gain wanted = 40 − 25 = 15 calls a week. Gain so far = 40 − 31 = 9. Share reached = 9 ÷ 15 = 0.60, which is 60 percent.',
          after: 'Sixty percent there. A team can tell its boss that plainly, and decide whether one more cycle gets it home.',
        },
      },
      { say: 'Tests fail in predictable ways. The first is the test that is too big, with ten changes at once. If it works, you will not know which change did it.' },
      { say: 'Second, no prediction, so no learning. Third, no measure, so the team argues on feelings. Fourth, the staff who do the work were never asked.' },
      {
        check: {
          ask: 'A team changes the greeting, the room signs, the form and the staffing all at once, and waits fall. What is the main problem?',
          replies: ['Nothing: waits fell', 'It cannot tell which change worked, so it cannot spread the right one', 'The sample was too large', 'The staff were too happy'],
          right: 1,
          why: 'Changing many things at once hides which one mattered. Test one change at a time when you can, so you know what to spread.',
        },
      },
      {
        say: 'How do you choose which idea to test first? Rate each by how much it could help against how easy it is, and begin with the easy and promising.',
        board: {
          title: 'Choosing the next change',
          lines: [
            'List ideas from the staff who do the work',
            'Score each: big or small benefit?  Easy or hard?',
            'Start with big benefit, easy to try',
            'Park the hard ones; return after early wins',
          ],
        },
      },
      {
        check: {
          ask: 'Idea A: small benefit, easy. Idea B: large benefit, easy. Idea C: large benefit, very hard. Which should a team test first?',
          replies: ['Idea A', 'Idea B', 'Idea C', 'All at once'],
          right: 1,
          why: 'B pays off and can be tried tomorrow. Early wins build trust. C waits until the team has momentum and more evidence.',
        },
      },
      { say: 'Last, failure is data. A test that does not work is cheap, and it removes an idea from the list. Report it as plainly as a success.' },
      { say: 'Keep a simple test log: date, change, prediction, result and next step. Teams that write it down stop repeating old mistakes.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your notebook, name a small problem you face. Write a three-cycle chain for it: a first tiny test, a second wider one, and a third.',
          example: 'Late to class: Cycle 1, lay out clothes for one night. Cycle 2, add a packed bag for three days. Cycle 3, test for a full week.',
        },
      },
      { say: 'That closes the practice unit. Next you go on the job: real cases that a manager or quality leader gets across the desk.' },
    ],
    recap: [
      'Run PDSA as a chain: small first, then wider only as evidence grows. Write a prediction each time.',
      'Share of the aim reached = (start − now) ÷ (start − target).',
      'Tests fail when they are too big, have no prediction, no measure, or ignore the staff doing the work.',
      'Start with ideas that are easy and promising. A failed small test is cheap and useful.',
    ],
    words: [
      { term: 'ramp', means: 'widening a test step by step as evidence grows' },
      { term: 'prediction', means: 'what you expect a test to show, written first' },
      { term: 'standard work', means: 'the written, agreed best way to do a task' },
      { term: 'change idea', means: 'a specific change a team could test' },
      { term: 'owner', means: 'the named person responsible for keeping a gain' },
    ],
    homework: {
      deed: 'Run two quick PDSA cycles on a small habit of yours',
      how: '1. Choose a small, safe, daily thing to improve and a number you can count (minutes, tries, pages). 2. Write a prediction, then try one small change for two days and record the number. 3. Write what you saw and what you will change. 4. Run a second cycle for two days with the adjusted change. 5. Keep both written cycles as your homework page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hca304-9',
    title: 'On the job: the emergency department that backs up',
    minutes: 14,
    goals: [
      'Break an emergency department’s delay into arrivals, treatment and boarding',
      'Compute the measures an ED leader reports and read them from a spreadsheet',
      'Write a short email that gives a finding, a number, a fix and an ask',
    ],
    steps: [
      {
        say: 'Welcome to unit three, where you work as people paid for this do. Today’s case: an emergency department that backs up every afternoon.',
        board: {
          title: 'HCA 304 · Lesson 9: The ED That Backs Up',
          lines: [
            'The case: afternoon waits keep growing',
            'Input, throughput, output',
            'The measures an ED leader reports',
            'The email that gets a decision',
          ],
        },
      },
      { say: 'The chief operating officer, Dana, calls you in. Weekday afternoon waits top four hours and some patients leave. Why, and what first?' },
      { say: 'You start with data, not opinions. Every ED visit leaves timestamps in the health record: arrival, triage, provider, decision, departure.' },
      {
        say: 'A data analyst can export those into a spreadsheet. A pivot table in Excel or Google Sheets then shows what happens hour by hour.',
        board: {
          title: 'The ED flow model: three parts',
          lines: [
            'INPUT: patients arriving, by hour and by urgency',
            'THROUGHPUT: triage, rooms, tests, treatment',
            'OUTPUT: leaving, either discharged or admitted',
            'A block anywhere backs up everything before it',
          ],
        },
      },
      { say: 'Triage nurses sort arrivals on a five-level scale, the Emergency Severity Index. Level 1 is the most urgent. It sets who is seen first.' },
      { say: 'By law an ED must screen anyone and stabilize an emergency, whatever they can pay. That is EMTALA, from health law. Flow fixes never delay it.' },
      {
        say: 'Here are the measures an ED leader watches. Each is a number you can compute from the timestamps.',
        board: {
          title: 'ED measures',
          lines: [
            'DOOR-TO-PROVIDER: arrival to first provider, minutes',
            'LWBS: left without being seen, as a percent of visits',
            'LENGTH OF STAY: arrival to leaving, by discharged or admitted',
            'BOARDING: admitted patients still in the ED, hours held',
          ],
        },
      },
      {
        solve: {
          title: 'Count the patients who left',
          prompt: 'In four weeks the ED had 1,260 visits, and 42 patients left without being seen. What is the LWBS rate, as a percent?',
          answer: 3.3,
          unit: 'percent',
          tolerance: 0.1,
          hints: [
            'Divide the number who left by all visits: 42 ÷ 1,260.',
            '42 ÷ 1,260 = 0.0333. Turn that into a percent.',
          ],
          solution: '42 ÷ 1,260 = 0.0333, so the LWBS rate is 3.3 percent. Every one of those patients came for help and did not get it.',
          after: 'A rate of three percent sounds small. Applied to 1,260 patients, it is 42 people who went home without being seen.',
        },
      },
      { say: 'Your pivot table shows it. Door-to-provider is long from 2 to 8 PM. Patients are triaged fast, then sit in the waiting room for a room.' },
      { say: 'Why? You look at who is in the treatment rooms. Several admitted patients, waiting for upstairs beds, are still in them. That is boarding.' },
      {
        solve: {
          title: 'The rooms lost to boarding',
          prompt: 'The ED has 20 treatment spaces. On a typical weekday afternoon, 5 are held by admitted patients waiting for an inpatient bed. What percent of the ED’s treatment spaces are lost to boarding?',
          answer: 25,
          unit: 'percent',
          tolerance: 0.5,
          hints: [
            'Divide the boarded spaces by the total spaces.',
            '5 ÷ 20 = 0.25.',
          ],
          solution: '5 ÷ 20 = 0.25, so 25 percent of the treatment spaces are lost to boarding. New patients are competing for the remaining 15.',
          after: 'That is the real bottleneck. The ED does not control the beds upstairs, so fixing the waiting room alone would not work.',
        },
      },
      {
        check: {
          ask: 'Which fix most directly attacks the boarding problem you found?',
          replies: ['A bigger waiting room', 'Discharging inpatients earlier in the day so beds open sooner', 'A faster registration form', 'More triage nurses'],
          right: 1,
          why: 'Boarding comes from too few open beds upstairs. Earlier discharges open them. The other fixes sit before or beside the real block.',
        },
      },
      {
        say: 'Other common ED changes help too, each testable on a small scale. Remember PDSA.',
        board: {
          title: 'Common ED flow changes',
          lines: [
            'Provider in triage: start work as soon as the patient arrives',
            'Fast track: a separate area for minor problems (levels 4–5)',
            'Discharge before noon: inpatient beds open earlier',
            'Hospital-wide plan: all units help when the ED is full',
          ],
        },
      },
      { say: 'Now you must tell Dana. A busy executive reads in a minute. The email gives a finding, a number, a recommendation and a specific ask.' },
      {
        code: {
          title: 'The email to the chief operating officer',
          kind: 'write',
          prompt: 'Write a short email to Dana. Start with a line beginning `Subject:`. Give the finding with a number, one recommendation, and one specific thing you need from her.',
          starter: 'Subject: ',
          tests: [
            { name: 'Has a Subject: line', uses: '^\\s*Subject:', flags: 'im' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Makes a recommendation', uses: 'recommend|propose|suggest', flags: 'i' },
            { name: 'Makes a specific ask', uses: 'need|approve|request|could you|can you|please', flags: 'i' },
            { name: 'Two or three short paragraphs', paragraphs: [2, 4] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Lead with what you found, in numbers: for example the share of treatment spaces held by boarders.',
            'Then recommend one small test, and end with one thing you need Dana to approve or do, with a date.',
          ],
          solution: 'Subject: ER waits: where the delay is, and one fix to test\n\nDana, the last four weeks of data show the longest delay is not triage. It is boarding: on weekday afternoons about 5 of our 20 treatment spaces hold admitted patients waiting for beds, and 3.3 percent of patients leave before being seen.\n\nI recommend a two-week test of a discharge-before-noon push on two inpatient units. Could you approve a short huddle with their managers this Thursday? I will send you the numbers every Friday.',
          review: 'A good executive email is short, leads with the finding and a number, makes one recommendation, and ends with a clear request with a date.',
          after: 'That is an email a busy leader will act on. A finding without an ask is just information.',
        },
      },
      {
        check: {
          ask: 'Which opening is better for an email to the chief operating officer?',
          replies: ['I have been thinking about the ER for a while and have many ideas.', 'Boarding holds 25% of our ER rooms on weekday afternoons; I propose one fix to test.', 'Attached are 40 spreadsheets for your review.', 'The ER staff are working very hard.'],
          right: 1,
          why: 'It leads with the finding and a number, and promises a clear next step. The others make the reader do the work of finding the point.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your notebook, name one place you waited and say whether the delay was in arrivals, in the middle steps, or in leaving. What data would you want?',
          example: 'The DMV: the delay was in the middle steps. I would want the timestamps from number-taken to window.',
        },
      },
      { say: 'Next time: another request that lands on a manager’s desk, a nurse manager asking for more staff, and the numbers and the message that go with it.' },
    ],
    recap: [
      'Start with the data. ED visits carry timestamps you can pivot by hour to see where the delay lies.',
      'Think in input, throughput and output. Boarding, a block at the output, can fill the ED’s rooms.',
      'Key ED measures: door-to-provider, left without being seen, length of stay and boarding.',
      'An executive email gives a finding with a number, one recommendation and a specific ask.',
    ],
    words: [
      { term: 'boarding', means: 'admitted patients held in the ED because no inpatient bed is open' },
      { term: 'LWBS', means: 'left without being seen: the share of ED patients who leave before a provider sees them' },
      { term: 'door-to-provider', means: 'minutes from arrival to the first provider seeing the patient' },
      { term: 'Emergency Severity Index', means: 'the five-level triage scale that sorts patients by urgency' },
      { term: 'fast track', means: 'a separate ED area for patients with minor problems' },
      { term: 'pivot table', means: 'a spreadsheet tool that sums and groups data by hour, day or type' },
    ],
    homework: {
      deed: 'Find the backlog in a day of arrivals with a spreadsheet',
      how: '1. A clinic can finish 10 patients an hour. Arrivals by hour, 8 AM to 7 PM, are 6, 8, 10, 12, 13, 11, 10, 9, 9, 10, 8, 6. 2. Put them in a spreadsheet, with the capacity in a column beside them. 3. Add a column for the backlog: last hour’s backlog plus arrivals minus 10 (never below 0). 4. Find the peak backlog and the hour it clears. 5. Write three sentences on what you would test first. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hca304-10',
    title: 'On the job: a nurse manager asks for more staff',
    minutes: 14,
    goals: [
      'Compute hours per patient day and the cost of an added shift',
      'Name the tools and the limits that shape staffing decisions',
      'Write a clear SBAR request for staffing that a leader can approve',
    ],
    steps: [
      {
        say: 'Today’s case: a nurse manager walks into your office and says her unit needs another nurse on nights. What do you do before you say yes or no?',
        board: {
          title: 'HCA 304 · Lesson 10: A Staffing Request',
          lines: [
            'The request and the questions behind it',
            'Hours per patient day',
            'The cost of one more nurse',
            'SBAR: a message that gets approved',
          ],
        },
      },
      { say: 'Staff are the biggest cost in a hospital, well over half a department’s budget, as Winston would say. They also keep patients safe.' },
      {
        say: 'Both facts are true, so you answer with data. You ask five questions.',
        board: {
          title: 'Five questions before answering',
          lines: [
            'How many patients, and how sick (the census and acuity)?',
            'How many hours are we staffing now, and how many are needed?',
            'What are the signs of strain: overtime, call-outs, falls?',
            'What would one more nurse cost, for a year?',
            'What could we test first?',
          ],
        },
      },
      { say: 'Managers use a staffing grid: for each census level, how many nurses and aides. A scheduling system then fills the grid hour by hour.' },
      {
        say: 'To compare units, leaders use hours per patient day, or HPPD. It is the nursing hours worked divided by the patients in the unit.',
        board: {
          title: 'HPPD: hours per patient day',
          lines: [
            'HPPD = worked nursing hours in a day ÷ patients (census)',
            'Count nurses and aides who give direct care',
            'Example: 240 hours worked, census 30 → HPPD 8.0',
            'Compare to the unit’s target, and to similar units',
          ],
        },
      },
      {
        solve: {
          title: 'Find the unit’s HPPD',
          prompt: 'On one day the unit worked 288 nursing hours (nurses and aides together) with an average census of 32 patients. What is its HPPD?',
          answer: 9,
          unit: 'hours per patient day',
          tolerance: 0.05,
          hints: [
            'Divide the worked hours by the census.',
            '288 ÷ 32.',
          ],
          solution: 'HPPD = 288 hours ÷ 32 patients = 9.0 worked nursing hours per patient day.',
          after: 'On its own the number says little. It matters next to the target and next to how sick the patients are.',
        },
      },
      { say: 'Acuity matters. Ten patients who need constant monitoring need more nurse time than ten who are recovering. Many hospitals score each patient’s needs.' },
      { say: 'Ratios are a limit, not a plan. California sets nurse-to-patient ratios by law; other states have other rules. Check your state.' },
      {
        say: 'Now the cost. The controller, Winston, needs a figure he can put in a budget.',
        board: {
          title: 'Cost of an added shift',
          lines: [
            'Cost = hours × loaded hourly cost × days',
            'Loaded cost includes wages, benefits and taxes',
            'Example: 12 h × $55 × 365 days = $240,900 a year',
            'Compare it to overtime and agency costs now',
          ],
        },
      },
      {
        solve: {
          title: 'One more night nurse',
          prompt: 'Winston says a nurse costs $52 an hour including benefits. One added 12-hour night shift every night of the year (365 nights) would cost how much for the year?',
          answer: 227760,
          unit: 'dollars',
          accept: ['$227,760', '227,760'],
          hints: [
            'Hours per night times the hourly cost: 12 × 52.',
            '12 × 52 = 624 a night. Multiply by 365.',
          ],
          solution: '12 hours × $52 = $624 per night. $624 × 365 nights = $227,760 for the year.',
          after: 'That is a real number to weigh against overtime, agency nurses, turnover and the harm that short shifts cause.',
        },
      },
      { say: 'The ethics are plain. Never ask a nurse to work in a way you would not accept for family. Short staffing is a safety issue, not only a budget one.' },
      { say: 'Be fair, too. Rotating nights and weekends evenly and posting the schedule early is not a perk. It decides whether good nurses stay.' },
      { say: 'You say you will take it forward. The best way is SBAR: Situation, Background, Assessment, Recommendation. Clinicians use it to hand off fast.' },
      {
        code: {
          title: 'The SBAR request',
          kind: 'write',
          prompt: 'Write the nurse manager’s request as four short lines starting `S:`, `B:`, `A:` and `R:`. Use at least one number. Recommend a trial and say what you will track.',
          starter: 'S: \nB: \nA: \nR: ',
          tests: [
            { name: 'S: situation line', uses: '^\\s*S:', flags: 'im' },
            { name: 'B: background line', uses: '^\\s*B:', flags: 'im' },
            { name: 'A: assessment line', uses: '^\\s*A:', flags: 'im' },
            { name: 'R: recommendation line', uses: '^\\s*R:', flags: 'im' },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Says what will be tracked', uses: 'track|measure|watch', flags: 'i' },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'S: what is wrong now. B: the facts and numbers behind it, such as census and short nights.',
            'A: what you think it means. R: one trial, how long it runs, and what you will track weekly.',
          ],
          solution: 'S: Night shift on 6 West was short of nurses on 11 of the last 14 nights.\nB: The unit has 30 beds and averaged 27 patients overnight. The target is one nurse for 5 patients, and we ran at 1 to 6 or 7.\nA: The call-outs, overtime and two falls this month came on the short nights.\nR: Add one nurse on nights for a 90-day trial, and track falls, overtime hours and call-outs every week.',
          review: 'A good SBAR is short and factual. It gives one number or more, makes one clear recommendation and says how the result will be tracked.',
          after: 'That fits on one screen and ends in a decision. A trial with a tracked result is easier to approve than a permanent change.',
        },
      },
      {
        check: {
          ask: 'The unit’s HPPD is below target, but its patients are less sick than average. What is the best conclusion?',
          replies: ['Staffing is certainly unsafe', 'Staffing is certainly fine', 'The number alone is not enough; check acuity, overtime and safety events', 'Ignore HPPD'],
          right: 2,
          why: 'HPPD is a starting point. Acuity, call-outs, overtime, falls and nurse reports tell you whether care is actually strained.',
        },
      },
      {
        check: {
          ask: 'Which part of an SBAR is the place for what you think the numbers mean?',
          replies: ['Situation', 'Background', 'Assessment', 'Recommendation'],
          right: 2,
          why: 'Situation says what is happening, Background gives the facts, Assessment says what you make of them, and Recommendation says what to do.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is a trial with a tracked result a better request than a permanent hire for a manager to make?',
          look: ['trial', 'track', 'evidence', 'cost'],
          model: 'A trial costs less and is easier to approve. Tracking falls, overtime and call-outs gives evidence, so the leader can keep it, adjust it or end it. A permanent hire asks for trust before the data shows it works.',
        },
      },
      { say: 'Next time: a patient safety event, the hardest case of all, and how a leader investigates it without blaming a person.' },
    ],
    recap: [
      'Answer a staffing request with data: census, acuity, hours worked, strain signs and cost.',
      'HPPD = worked nursing hours ÷ census. Judge it against a target and against how sick the patients are.',
      'Cost of an added shift = hours × loaded hourly cost × days. Compare it with overtime and agency costs.',
      'SBAR: Situation, Background, Assessment, Recommendation. A tracked trial is easier to approve.',
    ],
    words: [
      { term: 'HPPD', means: 'hours per patient day: worked nursing hours divided by patients' },
      { term: 'acuity', means: 'how sick patients are, and so how much care they need' },
      { term: 'staffing grid', means: 'a table of how many staff each census level needs' },
      { term: 'loaded cost', means: 'an hourly cost including wages, benefits and taxes' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a way to communicate fast' },
    ],
    homework: {
      deed: 'Send one SBAR message asking a real person for something',
      how: '1. Pick a real, reasonable request: a deadline change, a shift swap, a quieter study room, a chore split at home. 2. Write it as four lines, S:, B:, A:, R:, with at least one number. 3. Send it to the person by email or text. 4. Save the message and any reply. 5. Write two lines on whether the format made the request clearer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hca304-11',
    title: 'On the job: investigating a safety event',
    minutes: 14,
    goals: [
      'Describe how a hospital investigates an event without blaming a person',
      'Rank fixes from strong to weak using the action hierarchy',
      'Write a no-blame event summary that ends in a recommendation',
    ],
    steps: [
      {
        say: 'Today’s case is the hardest part of a quality job: an event that could have hurt a patient. A leader’s response sets the whole hospital’s culture.',
        board: {
          title: 'HCA 304 · Lesson 11: A Safety Event',
          lines: [
            'The case: a wrong-patient near miss',
            'Reporting and the first response',
            'Root cause analysis and the action hierarchy',
            'Writing it up without blame',
          ],
        },
      },
      {
        say: 'Here is the case. An evening nurse scans a patient’s wristband before giving a medicine. The barcode is smudged and the scanner will not read it.',
        board: {
          title: 'The case: a wrong-patient near miss',
          lines: [
            'Evening shift, a routine medicine due',
            'Wristband smudged; the scanner cannot read it',
            'Nurse types the number; one digit is wrong',
            'The patient says another name; she stops. Caught.',
          ],
        },
      },
      { say: 'She types the number by hand and mistypes a digit. It matches another patient. She notices when the man in the bed gives a different name.' },
      { say: 'No medicine reached the wrong patient, so this is a near miss. She files a report in the event reporting system. It reaches you next morning.' },
      {
        say: 'Your first moves are simple, and they come before any analysis.',
        board: {
          title: 'First response',
          lines: [
            'Thank the person who reported it',
            'Make sure the patient is safe now; tell the charge nurse',
            'Keep the scanner, wristband and records as they are',
            'Choose a time for a team to review within days',
          ],
        },
      },
      { say: 'Remember just culture from unit one. A nurse who caught her own error is not a suspect. She is the hospital’s best source of information.' },
      {
        say: 'Hospitals use root cause analysis. A widely used guide, RCA squared, comes from IHI. A team meets and maps what happened.',
        board: {
          title: 'Root cause analysis, in short',
          lines: [
            'Gather facts, timeline and the people closest to the work',
            'Map what happened and where defenses had holes',
            'Ask why until you reach causes in the system',
            'Choose actions, an owner and a measure for each',
          ],
        },
      },
      { say: 'A federal law, the Patient Safety Act of 2005, lets a hospital share analysis with a patient safety organization under protection. State rules differ.' },
      {
        lab: {
          title: 'Rank the fixes',
          at: 1,
          intro: 'Come to the whiteboard wall. The team has four ideas for the scanner problem. Let’s rank them with the action hierarchy.',
          steps: [
            {
              do: 'Meet the hierarchy',
              see: 'Strong actions change the system: remove or simplify steps, standardize equipment, force a safe path. Medium ones add checklists or software help. Weak ones are training, policies and warnings.',
            },
            {
              do: 'Rank the retraining idea',
              ask: 'The first idea is to retrain all nurses on scanning. Where does it fall?',
              replies: ['Strong', 'Medium', 'Weak'],
              right: 2,
              why: 'Training depends on memory and attention, and fades. It is the weakest kind of action, even if it feels like doing something.',
            },
            {
              do: 'Rank the printer idea',
              ask: 'Another idea is to replace the old wristband printer that makes smudged codes. Where does that fall?',
              replies: ['Weak', 'Medium', 'Strong'],
              right: 2,
              why: 'Removing the cause of unreadable codes changes the equipment itself. It makes the error much less likely, which is a strong action.',
            },
            {
              do: 'Rank the policy idea',
              ask: 'A third idea is a new policy: never type a patient number by hand. Where does it fall?',
              replies: ['Weak, because it relies on people following it', 'Strong, because it is written down', 'Medium, because it is long'],
              right: 0,
              why: 'A written rule with no way to enforce it is weak. Nurses will still type numbers when the scanner fails, unless the system gives them a better route.',
            },
            {
              do: 'Pick the plan',
              see: 'The team replaces the old wristband printer, adds a spare scanner on each unit, and reports the scan failure rate weekly. A reminder goes in the huddle too, as a small extra.',
            },
          ],
          record: 'In your own words: why is retraining usually a weak action, even when it feels useful?',
          after: 'Aim for strong actions first. Use training and reminders as support, never as the whole answer.',
        },
      },
      { say: 'Think of the patient too. If one was harmed, honest disclosure is the right thing, and many hospital policies and laws expect it.' },
      { say: 'Serious harm is a sentinel event. The Joint Commission, which accredits most hospitals, expects a careful analysis of each. Risk and legal join in.' },
      {
        check: {
          ask: 'The report says a nurse typed a wrong digit. Which response best fits just culture?',
          replies: ['Discipline her for the typo', 'Thank her and ask why the scanner failed and why typing was the only route', 'Ignore it because no harm resulted', 'Hide it so the unit looks safe'],
          right: 1,
          why: 'She made a human error in a system that left her no good option. Fixing the system helps every nurse and keeps reports coming.',
        },
      },
      {
        say: 'A good event summary is plain and fair. Here is what to put in it.',
        board: {
          title: 'A no-blame event summary',
          lines: [
            'What happened, in order, with times',
            'What reached the patient, and what did not',
            'The system factors: equipment, process, workload',
            'The recommendation and who will track it',
          ],
        },
      },
      {
        code: {
          title: 'Write the summary',
          kind: 'write',
          prompt: 'Write a short summary of the scanner event for the patient safety committee. Say what happened, that no harm reached the patient, name a system factor, and end with a recommendation. Name no one and use no blaming words.',
          starter: 'A careless nurse nearly gave the wrong pills because she was lazy and ignored the scanner.',
          tests: [
            { name: 'No blaming words', lacks: 'careless|lazy|stupid|negligent|blame|fault', flags: 'i' },
            { name: 'Says no harm reached the patient', uses: 'no harm|no medicine|not reach|did not reach', flags: 'i' },
            { name: 'Names a system factor', uses: 'printer|scanner|system|process|workload|barcode|wristband', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Describe the events in order using facts only: the smudged code, the hand-typed number, the catch.',
            'Name something about the equipment or process, then finish with a sentence that starts “I recommend”.',
          ],
          solution: 'On Tuesday evening the barcode scanner could not read a smudged wristband, so the nurse typed the patient number by hand. She mistyped one digit and caught the error when the patient stated his name. No medicine reached the wrong patient. Wristbands from the older printer smudge, and scan failures are common on this unit. I recommend replacing the older wristband printer, stocking a spare scanner on each unit, tracking scan failures weekly, and thanking the nurse for reporting it.',
          review: 'A good summary is factual and in order, says what reached the patient, names a system factor rather than a person, and ends with a recommendation someone can track.',
          after: 'That summary names the problem and the fix, and no one is hurt by reading it. People report more when it reads like this.',
        },
      },
      {
        check: {
          ask: 'Which is the strongest action in the action hierarchy?',
          replies: ['A policy reminder', 'Retraining staff', 'A new double-check step', 'Changing the equipment so the error cannot happen'],
          right: 3,
          why: 'Strong actions change the system itself, so safety does not depend on memory. Training, policies and warnings are weaker and fade.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your notebook, describe a small mistake that nearly happened to you. Name the system factor behind it and one strong fix.',
          example: 'I nearly took the wrong bus because two routes look alike. System factor: the signs are tiny. Strong fix: a big route number on the stop.',
        },
      },
      { say: 'Next time: the report that goes to the board, and how to show a whole quarter of quality on one page.' },
    ],
    recap: [
      'Thank the reporter, make the patient safe, keep the evidence and gather a team within days.',
      'Just culture treats a human error as a system problem to fix, not a crime.',
      'The action hierarchy ranks fixes: strong changes the system, medium adds checks, weak relies on memory.',
      'A good event summary is factual, names system factors, and ends in a recommendation with an owner.',
    ],
    words: [
      { term: 'root cause analysis', means: 'a team review that finds the system causes of an event' },
      { term: 'action hierarchy', means: 'a ranking of fixes from strong to weak by how well they last' },
      { term: 'near miss', means: 'an error caught before it reaches the patient' },
      { term: 'disclosure', means: 'honestly telling a patient or family about an error' },
      { term: 'event report', means: 'a report filed in a hospital’s system about an incident or near miss' },
      { term: 'sentinel event', means: 'a death or serious harm that always receives a full review' },
    ],
    homework: {
      deed: 'Read one real patient safety case and write a no-blame summary',
      how: '1. Open AHRQ’s Patient Safety Network and choose one WebM&M case. 2. Read the case and its commentary. 3. Write a half-page summary: what happened, what reached the patient, the system factors, and one strong fix from the action hierarchy. 4. Use no blaming words and name no individual. 5. Save the page.',
      link: 'https://psnet.ahrq.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hca304-12',
    title: 'On the job: the quality report to the board',
    minutes: 14,
    goals: [
      'Read a quality dashboard against its goals, including measures where lower is better',
      'Tell a change in percentage points from a change in percent',
      'Build a one-page board report that ends in a clear ask',
    ],
    steps: [
      {
        say: 'Today’s case: you are the quality director, and the hospital board meets Thursday. You have one page and five minutes to show how care is going.',
        board: {
          title: 'HCA 304 · Lesson 12: The Board Report',
          lines: [
            'Who reads it and what they need',
            'The measures and who watches them',
            'Percent, points and honest trends',
            'One page that ends in a request',
          ],
        },
      },
      { say: 'Before you write a word, ask what the board will decide on Thursday. The page exists to help them make that decision well.' },
      { say: 'Board members are community and business leaders, not clinicians. They govern the hospital and answer for its quality. They need clarity, not volume.' },
      { say: 'Part of your data is public. Medicare’s Care Compare gives star ratings, and HCAHPS scores patient experience. Your community can look you up.' },
      { say: 'Money rides on some of it. Medicare’s readmissions program can cut payments up to three percent if too many patients return within 30 days.' },
      {
        say: 'Start with the dashboard: a few measures, each with a goal and a trend.',
        board: {
          title: 'A board dashboard',
          lines: [
            'Hand hygiene 91%       goal 95%       ▼ below',
            'Falls 2.4 per 1,000 patient-days       goal 3.0 or less',
            '30-day readmissions 15%       goal 14% or less',
            'Patients rating hospital 9–10: 68%       goal 70%',
          ],
        },
      },
      {
        lab: {
          title: 'Read the dashboard',
          at: 0,
          intro: 'Come to the demonstration table. Winston has laid out this quarter’s dashboard. Let’s read it as the board will.',
          steps: [
            {
              do: 'Open the dashboard',
              see: 'Four rows: hand hygiene 91% (goal 95%), falls 2.4 per 1,000 patient-days (goal 3.0 or less), readmissions 15% (goal 14% or less), top patient rating 68% (goal 70%).',
            },
            {
              do: 'Mark each against its goal',
              ask: 'Which measures meet their goals? Remember that for falls and readmissions, lower is better.',
              replies: ['Falls only', 'Falls and readmissions', 'All four', 'Hand hygiene and ratings'],
              right: 0,
              why: 'Falls at 2.4 beats the 3.0 ceiling. Hygiene and ratings are below goal, and 15% readmissions is above the 14% ceiling.',
            },
            {
              do: 'Check the trends',
              see: 'The falls line has fallen six months in a row, a real trend. Readmissions wander around the median with no shift or trend. Hand hygiene has been flat for months.',
            },
            {
              do: 'Choose the headline',
              ask: 'Which opening line best serves the board?',
              replies: ['Everything is going great.', 'Here are 40 charts for your review.', 'Falls are on goal; three measures fall short; I ask for a hand hygiene project.', 'We are doing our best.'],
              right: 2,
              why: 'It says what is good, what is not, and what you want. The others hide the problems or leave the board with nothing to decide.',
            },
            {
              do: 'Choose the ask',
              ask: 'What should the report ask the board for?',
              replies: ['Nothing; boards only want good news', 'Support for one focused project, such as hand hygiene with a target and a date', 'More measures', 'A new dashboard'],
              right: 1,
              why: 'A focused project with a target and a date gives the board something to approve and to follow up on next quarter.',
            },
          ],
          record: 'In your own words: why should a board report lead with the point and end with a request?',
          after: 'That is a one-page report. Few measures, honest trends, plain words, and a clear request.',
        },
      },
      { say: 'Now careful arithmetic. Boards hear percentages all day, and they are easy to misuse. Percent change and percentage points are different things.' },
      {
        say: 'If readmissions fall from 18 percent to 15 percent, two true statements follow.',
        board: {
          title: 'Points versus percent',
          lines: [
            'Change in points: 18% − 15% = 3 percentage points',
            'Relative change: 3 ÷ 18 = 16.7% fewer readmissions',
            'Say which one you mean, every time',
            'Mixing them can make an easy win sound huge',
          ],
        },
      },
      {
        solve: {
          title: 'Points and percent',
          prompt: 'A hospital’s readmission rate fell from 20% to 15%. By what percent did the rate fall, relative to where it began?',
          answer: 25,
          unit: 'percent',
          tolerance: 0.5,
          hints: [
            'The drop is 5 percentage points. Divide the drop by where it started.',
            '5 ÷ 20 = 0.25.',
          ],
          solution: 'The rate fell 5 percentage points, from 20 to 15. Relative to the starting 20, the fall is 5 ÷ 20 = 0.25, which is a 25 percent decrease.',
          after: 'Five points and 25 percent describe the same change. Report which you mean, so no one is misled.',
        },
      },
      {
        solve: {
          title: 'Compute a readmission rate',
          prompt: 'In a quarter, a hospital discharged 240 patients with heart failure, and 36 were readmitted within 30 days. What is the readmission rate, as a percent?',
          answer: 15,
          unit: 'percent',
          tolerance: 0.5,
          hints: [
            'Divide the readmissions by the discharges.',
            '36 ÷ 240.',
          ],
          solution: '36 ÷ 240 = 0.15, so the 30-day readmission rate is 15 percent.',
          after: 'Even a 240-patient quarter is small. Show it on a run chart, so the board sees the trend rather than one number.',
        },
      },
      {
        say: 'Ethics is the center of this job. Never choose dates, drop awkward cases or change definitions to flatter a number. Reports to Medicare must be true.',
        board: {
          title: 'Honest reporting',
          lines: [
            'Show every point, from the start of the run',
            'Keep one definition; mark any change on the chart',
            'Report the bad news as plainly as the good',
            'Never edit data to meet a target',
          ],
        },
      },
      { say: 'Submitting false quality data can break the False Claims Act, which you met in health law. It is also a betrayal of the patients the numbers describe.' },
      {
        say: 'Gaming is subtler than lying. A hospital that works only on what is scored may neglect what is not. Balance the measures and ask what could get worse.',
      },
      {
        check: {
          ask: 'A rate fell from 12% to 9%. Which description is accurate and clear?',
          replies: ['It fell 25 percentage points', 'It fell 3 percentage points, a 25 percent relative decrease', 'It fell 3 percent, with no other detail', 'It fell by a quarter of a point'],
          right: 1,
          why: 'The drop is 3 points. Relative to 12, that is 3 ÷ 12 = 25 percent. Stating both is clearest.',
        },
      },
      {
        check: {
          ask: 'A manager hides two bad months by starting the chart in July. What is wrong with that?',
          replies: ['Nothing; charts can start anywhere', 'It hides the real trend and misleads the board; show every point from the start', 'It saves space', 'It makes the median more accurate'],
          right: 1,
          why: 'Choosing dates to flatter the result is a form of dishonesty. The whole run should be shown so the board sees the true picture.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what makes a board quality report useful instead of just long?',
          look: ['few', 'trend', 'goal', 'ask'],
          model: 'It shows a few measures, each against a goal with a trend, tells the truth about what is off target, and ends with a clear request or decision. Volume hides the point. A board needs to know what is wrong and what to do.',
        },
      },
      { say: 'Next unit is the project. You will improve one small process in your own life, and by the end you will have a report to show for it.' },
    ],
    recap: [
      'A board report shows a few measures with goals and trends, leads with the point, and ends with a request.',
      'For falls and readmissions lower is better. Read each measure against the direction of its goal.',
      'Percentage points and percent change differ: 20% to 15% is 5 points, a 25 percent relative drop.',
      'Never pick dates or definitions to look better. Honest data, shown whole, is the job.',
    ],
    words: [
      { term: 'dashboard', means: 'a one-page display of key measures, goals and trends' },
      { term: 'percentage points', means: 'the plain difference between two percents' },
      { term: 'relative change', means: 'the change as a share of where it started' },
      { term: 'readmission', means: 'a patient returning to the hospital soon after discharge' },
      { term: 'Care Compare', means: 'Medicare’s public site that rates hospitals and other providers' },
    ],
    homework: {
      deed: 'Build a one-page dashboard from a small set of numbers',
      how: '1. In a spreadsheet, enter six months of two measures: hand hygiene % (84, 86, 85, 88, 90, 91; goal 95) and falls per 1,000 patient-days (3.4, 3.3, 3.1, 2.9, 2.7, 2.6; goal 3.0 or less). 2. Chart each as a line with its goal. 3. Mark whether each meets goal, remembering which way is better. 4. Write a one-sentence headline and one request. 5. Save the page as a file or PDF.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hca304-13',
    title: 'Your project: choose a process and plan it',
    minutes: 14,
    goals: [
      'Choose a small process of your own that is safe, repeated and countable',
      'Write an aim, a process map and three measures for it',
      'Set up a log sheet so the baseline can start today',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your project. In four lessons you improve one small process in your own life, prove it with data and finish with a report.',
        board: {
          title: 'HCA 304 · Lesson 13: Plan Your Project',
          lines: [
            'The project: improve one process of your own',
            'Lesson 13 plan · 14 do · 15 check · 16 show',
            'Choose the process, write the aim',
            'Map it, pick measures, set up the log',
          ],
        },
      },
      { say: 'It is the method Westside Clinic used: an aim, a baseline, small tests, a run chart. Only the process is yours, and the results are yours to keep.' },
      {
        say: 'The choice matters most. A good project process meets five tests.',
        board: {
          title: 'Is it a good project process?',
          lines: [
            'It happens often: at least 10 times in the next 3 weeks',
            'You control it; you do not need anyone’s permission',
            'One number describes it: minutes, count, or yes or no',
            'It matters a little to you, so you will stay with it',
            'It is safe, and it is yours',
          ],
        },
      },
      { say: 'Ideas: getting out the door in the morning, sitting down to start homework, laundry day, a weekly grocery trip, packing for the gym, or paying bills.' },
      { say: 'Keep two things off the list. Never change medicines or treatment, yours or anyone’s; that is for a clinician. Never collect others’ private data.' },
      { say: 'If a club or a team is involved, ask first. Use only counts about your own part of the process, and do not record anyone’s name.' },
      {
        say: 'Now write the aim, as you learned in lesson four: what, from what, to what, by when.',
        board: {
          title: 'Write the aim',
          lines: [
            'Cut the time from my alarm to leaving for class',
            'from 55 minutes to 40 minutes',
            'by March 15',
            'A start, a target and a date, or it cannot be checked',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the aim?',
          prompt: 'Your aim is to cut a 55-minute morning routine to 40 minutes. By what percent does the aim cut the routine, rounded to one decimal place?',
          answer: 27.3,
          unit: 'percent',
          tolerance: 0.2,
          hints: [
            'The cut is 55 − 40 = 15 minutes.',
            'Divide 15 by the starting 55.',
          ],
          solution: 'The cut is 55 − 40 = 15 minutes. 15 ÷ 55 = 0.2727, so the aim cuts the routine by about 27.3 percent.',
          after: 'More than a quarter off from small changes is ambitious but possible. If your aim is over 50 percent, ask whether you chose too big a leap.',
        },
      },
      { say: 'Next, map the process. List five to eight steps, in order, and mark where you wait or wander. Waiting and searching are where the minutes hide.' },
      {
        say: 'Then choose three measures, as a quality team would.',
        board: {
          title: 'Three measures',
          lines: [
            'OUTCOME: the result, such as minutes from alarm to out the door',
            'PROCESS: a step you control, such as bag packed the night before',
            'BALANCING: what could get worse, such as hours of sleep',
            'Define each: when you start, when you stop, what you skip',
          ],
        },
      },
      {
        code: {
          title: 'Aim and measures for your project',
          kind: 'write',
          prompt: 'Draft your project’s aim and measures on four lines starting `Aim:`, `Outcome:`, `Process:` and `Balancing:`. Give the aim a start, a target and a date.',
          starter: 'Aim: \nOutcome: \nProcess: \nBalancing: ',
          tests: [
            { name: 'Has an Aim: line', uses: '^\\s*Aim:', flags: 'im' },
            { name: 'Aim has a start and a target', uses: 'from[^.]*\\d[^.]*\\bto\\b[^.]*\\d', flags: 'i' },
            { name: 'Aim has a date: by …', uses: 'by\\s+(\\w+\\s+\\d|\\d|the end|end of|next|this|(mon|tues|wednes|thurs|fri|satur|sun)day|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))', flags: 'i' },
            { name: 'Has an Outcome: line', uses: '^\\s*Outcome:', flags: 'im' },
            { name: 'Has a Process: line', uses: '^\\s*Process:', flags: 'im' },
            { name: 'Has a Balancing: line', uses: '^\\s*Balancing:', flags: 'im' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'The aim names your own number: from how many minutes, or tries, to how many, and a date.',
            'Outcome is the result, Process is a step you control, and Balancing is something that could get worse, such as sleep.',
          ],
          solution: 'Aim: Cut the time from my alarm to leaving for class from 55 minutes to 40 minutes by March 15.\nOutcome: minutes from the alarm to out the door, timed each weekday.\nProcess: pack my bag the night before, yes or no each day.\nBalancing: hours slept, because I might trade sleep for time.',
          review: 'A good plan has an aim with a start, target and date, and an outcome, process and balancing measure that can each be counted from one clear definition.',
          after: 'That is a project plan. If a stranger could read it and know what to count, it is clear enough.',
        },
      },
      { say: 'Last, the baseline. Before you change anything, measure the process as it is for a week or more, eight points if you can. It is your comparison.' },
      {
        say: 'Set up a log: a simple table in a notebook or a spreadsheet, one row a day.',
        board: {
          title: 'Your log sheet',
          lines: [
            'Date  |  Number (outcome)  |  Process step done?  |  Notes',
            'Notes: anything unusual, such as sick, travel, a change',
            'Log it the same moment each day, the same way',
            'Start today. Do not change the process yet.',
          ],
        },
      },
      {
        check: {
          ask: 'Which process makes the best project?',
          replies: ['Changing how I take my prescribed medicine', 'Counting how many minutes it takes me to start homework each evening', 'Collecting my roommates’ grades', 'Improving the whole campus bus system'],
          right: 1,
          why: 'It is frequent, yours, safe and countable with one number. Medicine belongs to a clinician, other people’s data is private, and the bus system is not yours to control.',
        },
      },
      {
        check: {
          ask: 'Why collect baseline data before making any change?',
          replies: ['It makes the project longer', 'Without it you cannot tell whether a change helped', 'Baselines are required by law', 'It gives the process time to improve itself'],
          right: 1,
          why: 'The baseline is your “before” picture and your median line. With no baseline, a good week after a change might just be a good week.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what makes a process a good choice for a first project, and what should you leave out?',
          look: ['often', 'safe', 'count', 'yours'],
          model: 'It should happen often, be safe, be mine to control and be countable with one number. I should leave out medicines and treatment, other people’s private data, and anything too large for me to change.',
        },
      },
      { say: 'Your homework is the plan itself, in real life. Next time you start the baseline and run your first test.' },
    ],
    recap: [
      'Pick a process that is frequent, yours, countable with one number and safe. Never choose medicine, treatment or others’ private data.',
      'Write an aim with a start, a target and a date, and check how big a cut it asks for.',
      'Map the steps, then choose an outcome, a process and a balancing measure with clear definitions.',
      'Start a log today and keep a baseline of at least a week before changing anything.',
    ],
    words: [
      { term: 'baseline', means: 'the measurements of a process before any change, used for comparison' },
      { term: 'log sheet', means: 'a simple daily table where you record the measure and notes' },
      { term: 'process map', means: 'a list or drawing of the steps of a process in order' },
      { term: 'outcome measure', means: 'the result you want to change, such as minutes' },
      { term: 'balancing measure', means: 'something that could get worse because of your change' },
    ],
    homework: {
      deed: 'Project step 1: choose your process, write the plan, start the log',
      how: '1. Choose a process that passes the five tests. 2. Write the aim with a start, a target and a date. 3. List its five to eight steps and mark the waits. 4. Define your outcome, process and balancing measures. 5. Make a log sheet in a notebook or spreadsheet and record today’s first number. Keep this page: it is the start of your report.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hca304-14',
    title: 'Your project: baseline data and a first test',
    minutes: 14,
    goals: [
      'Collect clean baseline data and handle gaps and oddities honestly',
      'Compute the median of your baseline',
      'Run a small first test with a written prediction',
    ],
    steps: [
      {
        say: 'Last time you chose a process and planned it. Now you do the quiet, important work: collect honest data, then try your first small change.',
        board: {
          title: 'HCA 304 · Lesson 14: Baseline and First Test',
          lines: [
            'Collecting clean baseline data',
            'Gaps, changes and odd days',
            'The median of your baseline',
            'Your first test, with a prediction',
          ],
        },
      },
      { say: 'The hardest part of a baseline is resisting the urge to fix things. If you start improving on day three, you never see how the process really runs.' },
      {
        say: 'How long should a baseline run? Long enough to see the ordinary swings of the process.',
        board: {
          title: 'How much baseline?',
          lines: [
            'Under 5 points: too few to find a median you can trust',
            '8 or more points: a good median and a fair spread',
            'A process with wild swings needs more points',
            'If a day ends in doubt, record it and move on',
          ],
        },
      },
      { say: 'Make logging easy or it will not happen. Put the sheet where you start the process, or set a phone reminder for the same time every day.' },
      {
        say: 'Four habits make data clean.',
        board: {
          title: 'Clean data habits',
          lines: [
            'Record at the same moment every day',
            'Use the same definition: same start, same stop',
            'Write down the true number, even a bad one',
            'Note anything unusual in the notes column',
          ],
        },
      },
      { say: 'Honesty is the whole point. A hospital that fudges numbers harms patients. A student who fudges a log only fools himself and learns nothing.' },
      {
        lab: {
          title: 'Read a messy log',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has pinned a student’s real-looking log of morning times, with problems in it. Let’s decide what to do.',
          steps: [
            {
              do: 'Read the log',
              see: 'Days 1–9: 56, 52, blank, 57, 60, 54, 55, 53, 58 minutes. Day 5 notes: “sick, slow morning.” Day 3 is blank, and the note says “forgot to time.”',
            },
            {
              do: 'Handle the blank day',
              ask: 'Day 3 has no number. What is the honest thing to do?',
              replies: ['Fill in a guess so the row is complete', 'Leave it blank and note that it is missing', 'Copy the day before'],
              right: 1,
              why: 'A made-up number looks like data and is not. A missing point can be noted and skipped. An honest gap costs a little; a false number can mislead you.',
            },
            {
              do: 'Handle the sick day',
              ask: 'Day 5 was a slow, sick morning at 60 minutes. What do you do with it?',
              replies: ['Delete it because it is too high', 'Keep it and record the note', 'Replace it with the average'],
              right: 1,
              why: 'Real variation includes bad days. Keep the point and the note. Deleting it flatters the process and understates how much it varies.',
            },
            {
              do: 'Handle a change mid-baseline',
              ask: 'On day 7 the student started a new phone alarm app. What should he do?',
              replies: ['Nothing; it is small', 'Note the change on that date, and consider restarting the baseline if it matters', 'Hide the change'],
              right: 1,
              why: 'A change during the baseline blurs your “before.” Mark the date. If the change could affect the number, restart the baseline.',
            },
            {
              do: 'Plan the first test',
              see: 'The student chooses one change: pack his bag the night before. He writes his prediction first: about 45 minutes. He will run it for three mornings and log each one.',
            },
          ],
          record: 'In your own words: why is an honest gap better than a filled-in guess?',
          after: 'Honest, annotated data is worth much more than tidy data that is wrong. Your project is only as good as its log.',
        },
      },
      { say: 'Once you have eight points, find the median. It becomes the line on your run chart, and the number every later point is judged against.' },
      {
        solve: {
          title: 'The median of a baseline',
          prompt: 'A baseline of eight mornings, in minutes, is 56, 52, 57, 54, 60, 55, 53 and 58. What is the median?',
          answer: 55.5,
          unit: 'minutes',
          tolerance: 0.01,
          hints: [
            'Put them in order: 52, 53, 54, 55, 56, 57, 58, 60.',
            'Eight values: average the fourth and fifth, 55 and 56.',
          ],
          solution: 'In order: 52, 53, 54, 55, 56, 57, 58, 60. With eight values the median is the mean of the middle two: (55 + 56) ÷ 2 = 55.5 minutes.',
          after: 'Now any later morning below 55.5 beats the typical baseline day. Six in a row would be a shift.',
        },
      },
      { say: 'Choose your first change: one idea that is easy, cheap and promising. The only rule is to change one thing, so you know what caused the result.' },
      {
        say: 'Then fill out a small test card before you start.',
        board: {
          title: 'The first test card',
          lines: [
            'CHANGE: one thing, such as pack my bag the night before',
            'WHEN: three mornings, starting tomorrow',
            'PREDICTION: about 45 minutes (written now)',
            'WATCH: sleep, and anything that goes wrong',
          ],
        },
      },
      { say: 'Write the prediction before the test, never after. A written guess is what turns an experiment into learning.' },
      { say: 'Say how you will know the test is done: a number of days, not a feeling. Three mornings is small, and a chart of three points is only a hint.' },
      {
        check: {
          ask: 'During your baseline you notice an easy fix and start using it on day four. What is the problem?',
          replies: ['None: faster is better', 'The baseline no longer shows how the process normally runs', 'You should have used a median', 'You should have asked a friend'],
          right: 1,
          why: 'Changing the process during the baseline blurs the “before” picture. Wait until you have the points, then test the idea properly.',
        },
      },
      {
        check: {
          ask: 'Your first test changes three things at once: the bag, the clothes and the alarm. Why is that a poor plan?',
          replies: ['It costs money', 'If it works you will not know which change helped', 'Three changes are never allowed', 'It is too slow'],
          right: 1,
          why: 'One change at a time shows what caused the result. Later cycles can add the others one by one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your notebook, write the one change you will test first for your project, and the number you predict it will give.',
          example: 'Change: pack my bag the night before. Prediction: 45 minutes, down from a median of about 55.',
        },
      },
      { say: 'Homework: keep logging, and run your first test for three days. Next time you will draw the chart and learn what it says.' },
    ],
    recap: [
      'Record at the same moment, with the same definition, and write down the true number every time.',
      'Leave a missed day blank and note it. Keep odd days with a note. Mark any change on its date.',
      'The median of the baseline is the line on your run chart. With an even count, average the middle two.',
      'Test one change at a time, with a written prediction made before the test starts.',
    ],
    words: [
      { term: 'data gap', means: 'a day with no recorded number, left blank and noted' },
      { term: 'outlier', means: 'a point far from the others, kept in and explained' },
      { term: 'test card', means: 'a short note of the change, the dates, the prediction and what to watch' },
      { term: 'annotation', means: 'a note on the log or chart that explains something unusual' },
    ],
    homework: {
      deed: 'Project step 2: log your baseline and run your first test',
      how: '1. Keep logging your outcome number each day at the same moment, and add notes for anything unusual. 2. When you have at least five points (eight if you can), find the median. 3. Write a test card: one change, the dates, your prediction, and what to watch. 4. Run the test for three days and log each result. 5. Keep the log and the card for the next lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hca304-15',
    title: 'Your project: read the chart and test again',
    minutes: 14,
    goals: [
      'Draw a run chart and decide whether a real shift has happened',
      'Check other explanations and your balancing measure',
      'Write the Study and Act of your cycle and plan the next test',
    ],
    steps: [
      {
        say: 'By now you have a baseline, a median and a first test. Today you let the data speak, and you do it as carefully as a hospital quality team would.',
        board: {
          title: 'HCA 304 · Lesson 15: Read the Chart',
          lines: [
            'Draw the run chart with the baseline median',
            'Shift, trend and ordinary noise',
            'Other explanations, and the balancing measure',
            'Study, Act and the next test',
          ],
        },
      },
      {
        say: 'Draw the chart in a spreadsheet or on graph paper. Days run along the bottom and your number up the side.',
        board: {
          title: 'Building the run chart',
          lines: [
            'One point for each day, in order, from day 1',
            'Draw a flat line at the BASELINE median',
            'Mark with a note where the test began',
            'Keep the median line from the baseline; do not move it',
          ],
        },
      },
      { say: 'Why keep the baseline median fixed? It is your yardstick. If you moved it every time new data came in, you could never see the change you made.' },
      {
        say: 'Then apply the rules you know. Do not trust your eye alone.',
        board: {
          title: 'Reading the run chart',
          lines: [
            'SHIFT: 6 or more points in a row on one side of the median',
            'TREND: 5 or more points in a row going up or down',
            'Points exactly on the median are skipped',
            'Anything else is ordinary noise; keep collecting',
          ],
        },
      },
      {
        solve: {
          title: 'Count the run',
          prompt: 'The baseline median is 55 minutes. After the change your next mornings were 54, 51, 50, 52, 49, 48 and 47 minutes. How many points in a row, from the first, fall below the median?',
          answer: 7,
          unit: 'points',
          hints: [
            'Compare each point with 55, in order from the first.',
            'All seven are below 55. Is that six or more in a row?',
          ],
          solution: 'Every one of 54, 51, 50, 52, 49, 48 and 47 is below 55, so seven points in a row are below the median. Six or more is a shift, which luck rarely makes.',
          after: 'Seven in a row means a real change in the process, and a first test that worked. But a shift tells you that, not why.',
        },
      },
      { say: 'The next question is the quality leader’s best habit: did the change really cause it? Check that your process step actually happened on those days.' },
      { say: 'Look at the process measure. If you packed the bag on only two of seven days, the change cannot take the credit. Compare those days with the rest.' },
      { say: 'Then ask what else changed. Exams ended, a class was cancelled, the weather turned. A shift with a competing explanation is a clue, not proof.' },
      { say: 'One more trap is regression to the mean. After an unusually bad day, the next is often better with no change at all. Do not judge from the worst day.' },
      {
        say: 'Now look at your balancing measure. A gain that costs you something is not an improvement.',
        board: {
          title: 'Check the balance',
          lines: [
            'Did sleep, mood or cost get worse during the test?',
            'If yes, adapt the change before you adopt it',
            'If no, the gain is cleaner and easier to keep',
            'Say so plainly in your report either way',
          ],
        },
      },
      {
        check: {
          ask: 'Your times fell for seven mornings, but you packed the bag only twice. What is the best conclusion?',
          replies: ['The bag change clearly worked', 'The shift may have another cause; look at what else changed', 'The data is worthless', 'Move the median line'],
          right: 1,
          why: 'If the step happened on only two days, it cannot explain a shift on seven. Look for other causes or run a cleaner test.',
        },
      },
      {
        check: {
          ask: 'Your best result came the morning after your worst day. A friend says it proves your change worked. What do you say?',
          replies: ['He is right', 'After a bad day, a better one is common anyway; wait for a real shift', 'Use only that day', 'Delete the bad day'],
          right: 1,
          why: 'Extreme days tend to be followed by more ordinary ones, with no change at all. That is regression to the mean, and a run chart protects you from it.',
        },
      },
      {
        say: 'Now decide, using the three choices you know. Study the result against your prediction, and then act.',
        board: {
          title: 'Study and Act',
          lines: [
            'STUDY: what I predicted, what happened, what surprised me',
            'ADOPT: keep it, it worked and nothing worsened',
            'ADAPT: change it and run a second cycle',
            'ABANDON: drop it and try another idea',
          ],
        },
      },
      {
        code: {
          title: 'Study and Act, written out',
          kind: 'write',
          prompt: 'Write the Study and the Act of your first cycle in three or four sentences. Give your prediction and the result with numbers, say whether the shift is real, say what you will adopt, adapt or abandon, and mention what you watched.',
          starter: 'Study: \nAct: ',
          tests: [
            { name: 'Uses numbers', uses: '\\d' },
            { name: 'Mentions the prediction', uses: 'predict|expect', flags: 'i' },
            { name: 'Chooses adopt, adapt or abandon', uses: 'adopt|adapt|abandon', flags: 'i' },
            { name: 'Mentions what was watched', uses: 'sleep|balanc|watch|cost|mood', flags: 'i' },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'State your prediction and what really happened, with minutes, and say whether it was a real shift.',
            'Then pick adopt, adapt or abandon and say what you watched, such as sleep.',
          ],
          solution: 'Study: I predicted 45 minutes, and the last seven mornings averaged 47, all below my old median of 55. That is a real shift, not luck. Sleep stayed at about 7 hours, so the change is not costing me rest.\nAct: I will adapt it. I keep packing my bag the night before and add laying out clothes, then test the two together for another week.',
          review: 'A good reading compares the result with the prediction using numbers, decides whether the change is real, mentions the balancing measure, and picks adopt, adapt or abandon.',
          after: 'That is Study and Act done properly: honest about the result and clear about what comes next.',
        },
      },
      { say: 'Then run your second cycle. Change only what you decided in Act, and keep logging the same way. Two cycles teach more than one.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your notebook, list one other thing that changed during your test besides your planned change. Could it explain part of the result?',
          example: 'My roommate moved out and the bathroom was free in the morning, which could have saved me time too.',
        },
      },
      { say: 'Homework: draw the chart, write your Study and Act, and start the second cycle. Next time you finish and show your work.' },
    ],
    recap: [
      'Draw a run chart from day 1 with the baseline median held fixed. Six in a row on one side is a shift; five rising or falling is a trend.',
      'Check that the change really happened, what else changed, and whether a good point follows a bad one by chance.',
      'Look at your balancing measure. A gain that costs you something is not yet an improvement.',
      'Write Study and Act: prediction against result, then adopt, adapt or abandon, and test again.',
    ],
    words: [
      { term: 'run chart', means: 'a chart of a measure over time with the baseline median as a flat line' },
      { term: 'shift', means: 'six or more points in a row on one side of the median' },
      { term: 'trend', means: 'five or more points in a row going up or down' },
      { term: 'regression to the mean', means: 'the tendency of an extreme point to be followed by a more ordinary one' },
      { term: 'adapt', means: 'change an idea after a test and try it again' },
    ],
    homework: {
      deed: 'Project step 3: chart it, write Study and Act, start test two',
      how: '1. Draw your run chart in a spreadsheet or on graph paper: every day from day 1, a flat line at the baseline median, and a mark where the test began. 2. Check for a shift of six or a trend of five; with fewer than six test days you cannot call one yet, so keep logging. 3. Check whether your change happened, what else changed, and your balancing measure. 4. Write your Study and Act in three or four sentences. 5. Start a second cycle with the change you chose and keep logging.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hca304-16',
    title: 'Your project: finish it, show it, and what next',
    minutes: 14,
    goals: [
      'Put your project on one page, with a chart, an aim, tests and results',
      'Write an honest résumé line and a short spoken story about it',
      'Name the next steps for learning more about health care operations and quality',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. You have run a real improvement project, so today you finish it and learn how to show it truthfully to others.',
        board: {
          title: 'HCA 304 · Lesson 16: Finish and Show',
          lines: [
            'Make the gain stick',
            'A one-page report',
            'A résumé line and a spoken story',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the last step of the five you know, control. A gain that fades was never really won. Decide how you will keep it.' },
      {
        say: 'Control for a personal project is small and practical.',
        board: {
          title: 'Making it stick',
          lines: [
            'Write the new way as 3 to 5 steps: your standard work',
            'Name the owner (you) and a day to check, in 30 days',
            'Keep logging at a lighter pace, such as twice a week',
            'Decide in advance what number would send you back',
          ],
        },
      },
      {
        say: 'Now the report. Quality teams use a one-page layout from Toyota, often called an A3 for its paper size. Yours can fit one sheet.',
        board: {
          title: 'Your one-page report',
          lines: [
            'TITLE and the aim, with start, target and date',
            'BASELINE: the median and what it looked like',
            'TESTS: each change, your prediction, the result',
            'RUN CHART with the shift marked',
            'WHAT I LEARNED, and what is next',
          ],
        },
      },
      { say: 'Put the chart in the middle of the page. A reader should understand the story from the chart and the headline alone, in under a minute.' },
      {
        solve: {
          title: 'The total improvement',
          prompt: 'Your morning routine started with a median of 55 minutes. After two cycles the new median is 41 minutes. By what percent did you cut it, rounded to one decimal place?',
          answer: 25.5,
          unit: 'percent',
          tolerance: 0.1,
          hints: [
            'The cut is 55 − 41 = 14 minutes.',
            'Divide 14 by 55.',
          ],
          solution: 'The cut is 55 − 41 = 14 minutes. 14 ÷ 55 = 0.2545, so you cut the routine by about 25.5 percent.',
          after: 'That is a result you can state honestly in one line. And it is smaller than the aim, which is fine. Report what happened.',
        },
      },
      { say: 'Now for a résumé or a portfolio. A good line states what you did, how and with what result. It uses numbers, and it is true.' },
      {
        say: 'Here is the formula, with an honest example.',
        board: {
          title: 'A résumé line',
          lines: [
            'Action verb + what + number + how',
            'Cut my morning departure time from 55 to 41 minutes',
            'in four weeks by running three PDSA tests and',
            'tracking each day on a run chart',
            'Call it a personal or course project; never claim a job',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your own project. Start with an action verb, give a before and after number with `from … to …`, and say how, mentioning PDSA, tests or a run chart.',
          starter: 'Worked on my morning routine.',
          tests: [
            { name: 'Has a from … to … result', uses: 'from[^.]*\\d[^.]*\\bto\\b[^.]*\\d', flags: 'i' },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says how: PDSA, tests or a run chart', uses: 'PDSA|run chart|test', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped|assisted|worked on', flags: 'i' },
            { name: '15 to 45 words', words: [15, 45] },
          ],
          hints: [
            'Begin with a strong verb such as Cut, Reduced or Improved, then the process.',
            'Add “from X to Y” with your numbers, and end with how: the tests and the run chart.',
          ],
          solution: 'Cut my morning departure time from 55 to 41 minutes in four weeks by running three PDSA tests and tracking each day on a run chart.',
          review: 'A strong line starts with an action verb, gives a before and after number, and says how it was done, with no vague phrases and no claim bigger than the truth.',
          after: 'A line like that gets a second look. It says you can measure, test and report, which employers in health care want.',
        },
      },
      { say: 'In an interview, tell it as a story in about a minute. A common pattern is Situation, Task, Action, Result, known as STAR.' },
      {
        say: 'Here is how your project fits it.',
        board: {
          title: 'Your project as a STAR story',
          lines: [
            'SITUATION: my mornings ran 55 minutes and made me late',
            'TASK: cut it to 40 minutes without losing sleep',
            'ACTION: baseline, three small tests, a run chart',
            'RESULT: median 41 minutes; sleep unchanged; what I learned',
          ],
        },
      },
      { say: 'Be honest about its size. It was a small personal project, and you can say so. Interviewers value a real method on a real problem, told plainly.' },
      { say: 'Keep your report private if it holds personal details. For a portfolio, share the chart and method, and leave out what you would not show a stranger.' },
      {
        say: 'And where does this lead? Here are real next steps for someone drawn to operations and quality.',
        board: {
          title: 'What to learn next',
          lines: [
            'IHI Open School: quality and safety courses for students',
            'Lean and Six Sigma: Yellow and Green Belt training',
            'Excel or Sheets skills: pivot tables and charts',
            'Shadow a quality or operations department; ask questions',
            'The CPHQ credential, later in a quality career',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is stronger and honest for this project?',
          replies: ['Responsible for improving my routine', 'Cut my morning routine from 55 to 41 minutes using three PDSA tests and a run chart', 'Helped with a quality project at a hospital', 'Saved hours of time'],
          right: 1,
          why: 'It uses an action verb, a before and after number, and names the method. It makes no false claim about a job. The others are vague or untrue.',
        },
      },
      {
        check: {
          ask: 'What is the right way to describe a small personal project in an interview?',
          replies: ['Say it was a major hospital program', 'Say it was a small personal project that used the real method, and tell what you learned', 'Avoid mentioning it', 'Describe only the result'],
          right: 1,
          why: 'Honesty about scale is part of quality work. Showing that you used a real method on a real problem is the point.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, tell your project as a 60-second story: the problem, what you tried, what happened and what you learned.',
          look: ['aim', 'test', 'result', 'learned'],
          model: 'My mornings took 55 minutes and made me late. I aimed for 40, kept a baseline, and ran small tests, packing my bag the night before first. A run chart showed a real shift to about 41 minutes with my sleep unchanged. I learned to test one change at a time.',
        },
      },
      { say: 'That is HCA 304, and your project is yours to keep. You know how to find a bottleneck, remove waste, measure honestly and lead a change. Well done.' },
    ],
    recap: [
      'Make a gain stick with standard work, an owner, a day to check again and a number that sends you back.',
      'A one-page report holds the aim, baseline, tests with predictions and results, the run chart and what you learned.',
      'A résumé line: action verb, what, before and after numbers, how. Describe your project’s true size.',
      'Next steps: IHI Open School, Lean or Six Sigma training, spreadsheet skills, shadowing, and later the CPHQ.',
    ],
    words: [
      { term: 'standard work', means: 'the written, agreed way of doing a task that keeps a gain in place' },
      { term: 'A3 report', means: 'a one-page problem-solving report from Lean, named for its paper size' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a pattern for telling a story in an interview' },
      { term: 'portfolio', means: 'a collection of your work to show what you can do' },
      { term: 'CPHQ', means: 'a professional credential in healthcare quality, for people working in the field' },
    ],
    homework: {
      deed: 'Project step 4: one-page report, résumé line and your story',
      how: '1. Write down your new way of doing the process in three to five steps, and pick a date 30 days out to check it. 2. Make a one-page report: title, aim, baseline median, each test with its prediction and result, your run chart, and what you learned. 3. Write one résumé line for the project. 4. Say your project aloud as a 60-second story and record it on your phone. 5. Keep the page, line and recording.',
      link: 'https://www.ihi.org',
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
  {
    ask: 'A clinic has 4 providers who each see patients 6 hours a day at 15 minutes a visit. How many visits can it finish in a day?',
    replies: ['24', '96', '360', '60'],
    right: 1,
    why: 'Each provider does 6 × 60 ÷ 15 = 24 visits. Four providers finish 4 × 24 = 96 a day.',
  },
  {
    ask: 'A clinic wants to fill 90 slots, and 10% of booked patients do not show. About how many should it book?',
    replies: ['99', '90', '95', '100'],
    right: 3,
    why: 'Divide by the show-up rate: 90 ÷ 0.90 = 100. Adding 10 percent to 90 gives 99, which falls short because the 10 percent applies to the bigger number.',
  },
  {
    ask: 'A team’s five whys ends at “the nurse forgot to restock.” What should the leader do next?',
    replies: ['Ask why the system let one person’s memory matter', 'Retrain the nurse and close the case', 'Discipline the nurse', 'Add a reminder email'],
    right: 0,
    why: 'Forgetting is a symptom. Why is there no spare, no minimum level, no owner? That answer is a system gap that a strong fix can close.',
  },
  {
    ask: 'A visit has 20 minutes of work and 60 minutes of waiting. What share of the visit is work?',
    replies: ['75%', '33%', '25%', '20%'],
    right: 2,
    why: 'Lead time is 80 minutes. Work share = 20 ÷ 80 = 25 percent.',
  },
  {
    ask: 'Two analysts report different ER waits for the same week. Which fix addresses the likely cause?',
    replies: ['Hire a third analyst', 'Write an operational definition: when the clock starts and stops, and what is excluded', 'Report only the average', 'Use a longer chart'],
    right: 1,
    why: 'Different start or stop points produce different numbers from the same data. A written definition makes everyone count the same way.',
  },
  {
    ask: 'A baseline median is 30 minutes. After a change, the next 7 points are all between 27 and 29. What can the team say?',
    replies: ['A shift: the process probably changed', 'Only noise', 'The median is wrong', 'Nothing until 20 points'],
    right: 0,
    why: 'Six or more points in a row on one side of the median is a shift, which luck rarely makes. Seven all below 30 qualifies.',
  },
  {
    ask: 'After a wrong-patient near miss, which action is the strongest by the action hierarchy?',
    replies: ['Retrain all nurses', 'Send a reminder email', 'Replace the equipment that makes unreadable wristbands', 'Write a new policy'],
    right: 2,
    why: 'Changing the equipment removes a cause. Training, reminders and policies are weak, since they depend on memory and attention.',
  },
  {
    ask: 'A unit worked 240 nursing hours in a day with a census of 30. What is its HPPD?',
    replies: ['0.125', '7', '9', '8'],
    right: 3,
    why: 'HPPD = worked hours ÷ census = 240 ÷ 30 = 8.0 hours per patient day.',
  },
  {
    ask: 'A rate fell from 20% to 15%. Which statement is accurate?',
    replies: ['It fell 5 percentage points, a 25 percent relative drop', 'It fell 5 percent', 'It fell 25 percentage points', 'It fell 15 percent'],
    right: 0,
    why: '20 to 15 is 5 percentage points. Relative to the starting 20, that is 5 ÷ 20 = 25 percent. Say which one you mean.',
  },
  {
    ask: 'Which résumé line is the best, honest line for a small personal improvement project?',
    replies: ['Responsible for process improvement', 'Led a hospital quality program', 'Cut my morning routine from 55 to 41 minutes using PDSA tests and a run chart', 'Helped improve efficiency'],
    right: 2,
    why: 'It has an action verb, before and after numbers and the method, and claims no more than the truth. The others are vague or untrue.',
  },
];
