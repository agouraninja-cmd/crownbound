// EMGT 301 — Systems Engineering & Product Development. Professor Marisol Quispe, the Echo Room, in the
// Proving Works. Sixteen lessons in four units and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'emgt301-1',
    title: 'Requirements and the systems view',
    minutes: 13,
    goals: [
      'Draw the boundary of a system and name what is outside it',
      'Rewrite a vague wish as a testable requirement',
      'Add up a budget and find the margin against a requirement',
    ],
    steps: [
      {
        say: 'Welcome. I tuned concert halls, then managed engineers. Today is how a big product starts: with a clear idea of what it must do.',
        board: {
          title: 'Requirements and the Systems View',
          lines: [
            'A system is parts working together to do what none can alone',
            'Boundary: what is inside, and what is not',
            'Stakeholder need, then requirement',
            'A good requirement can be tested',
          ],
        },
      },
      { say: 'A system is parts that work together to do something no part does alone. A bicycle rolls. A wheel only sits there.' },
      { say: 'That is the systems view: how the parts fit matters as much as the parts. Many failures live in the joints, not in the pieces.' },
      {
        say: 'First job: draw the boundary. Take a phone. Is the cell tower part of the system? That choice shapes everything after it.',
        board: {
          title: 'The system boundary',
          lines: [
            'Inside: what your team designs and controls',
            'Outside, but touching it: the environment and other systems',
            'Users, power source, weather, networks',
            'Everything crossing the line is an interface',
          ],
        },
      },
      { say: 'Say you build a hearing-aid charger. The charger is inside. The wall outlet and the hearing aid are outside. You must still plan for both.' },
      {
        check: {
          ask: 'You are designing a smart thermostat. Which item is outside the system boundary but still matters to the design?',
          replies: ['The temperature sensor on its circuit board', 'The thermostat\'s own software', 'The display on its front', 'The home\'s heating furnace it must switch on'],
          right: 3,
          why: 'The furnace is something the thermostat talks to but your team does not design. It crosses the boundary through an interface, so you must know its voltage and signals.',
        },
      },
      { say: 'Next, needs and requirements. A stakeholder need is what people want in their own words. "I want to hear the radio over the dishes."' },
      {
        say: 'A requirement turns that into something an engineer can build and a tester can check. Copy this down.',
        board: {
          title: 'A good requirement',
          lines: [
            'Says WHAT, not how: the outcome the system must give',
            'Measurable: a number, a unit and a condition',
            'One thing per sentence ("shall")',
            'Necessary and possible to build',
            'Can be checked: by test, analysis, inspection or demo',
          ],
        },
      },
      { say: 'Compare. "The speaker should be loud." You cannot test "loud". Now: "The speaker shall produce at least 85 dB at 1 m." A meter settles it.' },
      {
        lab: {
          title: 'Fixing vague requirements',
          at: 0,
          intro: 'Come over to the demonstration table. Bea has three requirements from a real kickoff, and every one of them has a flaw.',
          steps: [
            {
              do: 'Read "The device should be fast"',
              see: 'Bea circles the word "fast". Fast to whom? Starting up, or answering a tap? Two engineers will build to two different numbers.',
            },
            {
              do: 'Rewrite it with a number',
              ask: 'Which rewrite is testable?',
              replies: ['The device shall be very responsive.', 'The device shall respond to a tap within 200 ms, 95% of the time.', 'The device shall use a fast processor.'],
              right: 1,
              why: 'It has a measurable outcome (200 ms), a condition (a tap) and a pass rate. The processor line names a solution, not an outcome.',
            },
            {
              do: 'Read "The case shall be waterproof and light and cheap"',
              see: 'Bea draws two lines through it. Three requirements are hiding in one sentence. If the case leaks, you could not say which one failed.',
            },
            {
              do: 'Split it',
              ask: 'How should the sentence be handled?',
              replies: ['Make three, each with its own number', 'Keep it as one requirement', 'Delete the word "cheap" and keep the rest'],
              right: 0,
              why: 'One requirement, one test. Splitting also lets you trace each to its own need, and drop or change one without touching the others.',
            },
            {
              do: 'Read "The housing shall be made of aluminum"',
              see: 'Bea writes "How!" in the margin. Aluminum is a design choice. The need might be weight, cooling or strength. Aluminum may not even be best.',
            },
          ],
          record: 'In your own words: why is "shall use aluminum" a weaker requirement than "shall survive a 1 m drop onto concrete"?',
          after: 'Ask for the outcome, and leave the how to design. That keeps your options open until you have evidence.',
        },
      },
      {
        say: 'Requirements come in layers. A top need becomes a system requirement. It splits into smaller ones for each part. Each child must trace to a parent.',
        board: {
          title: 'Traceability',
          lines: [
            'Need: "Runs all day on one charge"',
            'System: battery life at least 12 h under typical use',
            'Derived: battery capacity, average power draw at most X',
            'Every low requirement traces to a higher one',
          ],
        },
      },
      { say: 'If a requirement traces to nothing, ask why it exists. It may be gold plating. If a need has no requirement under it, nobody is building it.' },
      {
        check: {
          ask: 'Which is a well-formed, testable requirement?',
          replies: ['The app shall be user-friendly.', 'The app shall launch in under 2 seconds on the reference phone.', 'The app should work well and be fast.', 'The app shall use the latest framework.'],
          right: 1,
          why: 'It has a number, a unit and a condition (the reference phone). "User-friendly" and "well" cannot be tested, and the framework is a solution, not an outcome.',
        },
      },
      { say: 'Numbers also get shared out. A weight limit for the whole product is split across parts: a budget. Teams watch the margin, what is left over.' },
      {
        solve: {
          title: 'Mass budget margin',
          prompt: 'A handheld meter must weigh no more than 500 g. Current estimates: battery 210 g, circuit board 85 g, case 120 g, display 60 g. How many grams of margin are left?',
          answer: 25,
          unit: 'grams',
          hints: [
            'Add the four parts first: 210 + 85 + 120 + 60.',
            'The total is 475 g. Margin = limit minus total.',
          ],
          solution: 'Total = 210 + 85 + 120 + 60 = 475 g. Margin = 500 − 475 = 25 g, which is 5% of the limit.',
          after: 'Twenty-five grams. Thin margin that early is a warning: parts almost always grow.',
        },
      },
      { say: 'Teams reserve margin on purpose, because estimates miss. A budget with zero margin before testing begins is a project with a surprise coming.' },
      { pause: 'Questions so far? Requirements feel simple. The skill is in the wording, so ask about any sentence you are unsure of.' },
      {
        note: {
          prompt: 'Pick something you own, a bike or a phone. Write one need and then one testable requirement that would satisfy it.',
          example: 'Need: my backpack should keep books dry. Requirement: the pack shall keep contents dry after 10 minutes of steady rain at 2 mm per minute.',
        },
      },
    ],
    recap: [
      'A system is parts working together; draw its boundary and plan for everything that crosses it.',
      'A requirement says what, not how, and is measurable, singular and checkable.',
      'Each requirement traces upward to a need; budgets split a limit across parts and keep a margin.',
    ],
    words: [
      { term: 'system', means: 'parts that work together to do what none of them can do alone' },
      { term: 'stakeholder', means: 'anyone who is affected by or cares about the product, such as users and buyers' },
      { term: 'requirement', means: 'a statement of something the system must do or be, written so it can be tested' },
      { term: 'system boundary', means: 'the line between what the team designs and the environment around it' },
      { term: 'traceability', means: 'a link from each requirement up to the need it serves and down to the parts that meet it' },
      { term: 'margin', means: 'the amount left between a budgeted value and its limit' },
    ],
    homework: {
      deed: 'Write five testable requirements for a thing you use every day',
      how: 'Choose a product you use daily, like a water bottle or backpack. List three stakeholder needs. Under each, write at least one requirement with a number, a unit and a condition. For each, note how you would check it: test, analysis, inspection or demonstration. Cross out any that says how instead of what.',
      link: 'https://www.incose.org/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'emgt301-2',
    title: 'Architecture, interfaces and trade studies',
    minutes: 13,
    goals: [
      'Split a system into functions and parts, and name the interfaces between them',
      'Say what an interface specification must pin down',
      'Score design options with a weighted decision matrix',
    ],
    steps: [
      {
        say: 'You know what the system must do. Now: how is it arranged? That arrangement is its architecture, and it is hard to change later.',
        board: {
          title: 'Architecture, Interfaces and Trade Studies',
          lines: [
            'Functions first, parts second',
            'Interfaces: where the parts meet',
            'Interface control document',
            'Trade study: choose with evidence',
          ],
        },
      },
      { say: 'Start with functions: what the system does, in verbs. A recorder must capture sound, convert it, store it, and let you play it back.' },
      {
        say: 'Then allocate each function to a part. Functions are the question. Parts are an answer, and often there are several.',
        board: {
          title: 'Functions to parts',
          lines: [
            'Capture sound   to  microphone',
            'Convert to digital   to  converter chip',
            'Store   to  memory card',
            'Play back   to  speaker and amplifier',
          ],
        },
      },
      { say: 'A good architecture keeps parts loosely coupled. Each does one job and talks to the others simply. Then you can change one without breaking five.' },
      {
        check: {
          ask: 'A team puts power control, display drawing and wireless in one tangled block of code. What is the main risk?',
          replies: ['It will run slower on every device', 'It will cost more to print the manual', 'A change in one function can break the others, so testing and fixes spread everywhere', 'Nothing, because one block is simpler'],
          right: 2,
          why: 'Tight coupling means a change ripples. Separate parts with clear interfaces let you modify and test one thing at a time.',
        },
      },
      { say: 'Where parts meet is an interface. It can be a connector, a wire signal, a data message, or even a hand-off between two teams.' },
      { say: 'Most late surprises in big systems are interface problems: a plug that does not fit, units that do not match, messages in the wrong order.' },
      {
        say: 'An interface control document, an ICD, writes down everything both sides must agree on. Here is what it must pin down.',
        board: {
          title: 'What an interface spec fixes',
          lines: [
            'Physical: connector, size, mounting',
            'Electrical: voltage, signal level, power',
            'Data: format, units, rate, timing, errors',
            'Environment: temperature, vibration',
            'Who owns it, and how changes are approved',
          ],
        },
      },
      {
        lab: {
          title: 'Plugging a microphone into the mixing desk',
          at: 2,
          intro: 'Come to the mixing desk. Teo has a microphone and a channel strip. Every item on that interface list shows up here.',
          steps: [
            {
              do: 'Look at the connector',
              see: 'The microphone ends in a three-pin XLR plug. The desk\'s mic input is a matching XLR socket, so the physical interface fits.',
            },
            {
              do: 'Check the signal level',
              ask: 'A microphone puts out a tiny signal, around millivolts. A line input expects about a volt. What does the desk do?',
              replies: ['It has a preamp on the mic input to raise the signal', 'Nothing, the levels already match', 'It lowers the signal'],
              right: 0,
              why: 'Mic level is far weaker than line level. The preamp on the mic channel provides the gain. Plug a mic into a line input and the sound is faint and noisy.',
            },
            {
              do: 'Check the power',
              see: 'This is a condenser microphone. It needs phantom power, about 48 V sent down the same cable by the desk. Teo presses the 48 V button, and the meter lights up.',
            },
            {
              do: 'Try a dynamic microphone with 48 V on',
              see: 'Teo says that is usually fine for a balanced dynamic mic, since it ignores the voltage. But he checks first. Some ribbon mics and badly wired cables can be damaged. The ICD would say.',
            },
            {
              do: 'Name the lesson',
              ask: 'Why do engineers write interface details down before anyone builds?',
              replies: ['So each side can build its part independently and know it will fit', 'To make the project look organized', 'So the interface never has to change'],
              right: 0,
              why: 'A written interface lets two teams work at the same time. Change is allowed, but through a controlled process, because a hidden change breaks the other team.',
            },
          ],
          record: 'In your own words: name three things about this mic-to-desk interface that had to match.',
          after: 'Connector, signal level and power. Three mismatches would have meant three different failures.',
        },
      },
      { say: 'Interfaces also carry rules over time: who changes what, and when. An ICD has an owner and a change process, or it drifts.' },
      { say: 'Now the choosing. At almost every stage there are several ways to meet a requirement. A trade study picks among them with a method, not a hunch.' },
      {
        say: 'List the options. List the criteria. Weight each criterion by importance. Score every option. Multiply and add. Copy this.',
        board: {
          title: 'Weighted decision matrix',
          lines: [
            'Weights: cost 40, performance 35, risk 25 (sum 100)',
            'Scores 1 (poor) to 5 (best)',
            'Option A: cost 4, perf 3, risk 5',
            'A = (4×40 + 3×35 + 5×25) ÷ 100 = 390 ÷ 100 = 3.90',
          ],
        },
      },
      {
        solve: {
          title: 'Score Option B',
          prompt: 'Same weights: cost 40, performance 35, risk 25. Option B scores cost 3, performance 5, risk 3. Find B\'s weighted score (divide by 100 at the end).',
          answer: 3.7,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its weight: 3×40, 5×35, 3×25.',
            '120 + 175 + 75 = 370. Then divide by 100.',
          ],
          solution: 'B = (3×40 + 5×35 + 3×25) ÷ 100 = (120 + 175 + 75) ÷ 100 = 3.70. A scored 3.90, so A leads narrowly.',
          after: '3.70 against 3.90. A close call is the sign to test how sensitive the answer is.',
        },
      },
      { say: 'Always check sensitivity. Raise the performance weight and see if B wins. If a small nudge flips the winner, the decision is close.' },
      { say: 'A trade study is only as honest as its inputs. Weights chosen after the favorite is known make a tidy justification, not a study.' },
      {
        check: {
          ask: 'In a trade study the team agrees the weights first, then scores the options. Why that order?',
          replies: ['It is faster to calculate', 'Because the rules say scores always come last', 'So that every option ties', 'So the weights reflect what matters, not a push toward a favorite option'],
          right: 3,
          why: 'Choosing weights before seeing totals keeps the study honest. Picking weights after you see the result lets a bias hide inside the numbers.',
        },
      },
      { pause: 'Questions? Interfaces and trade studies are where many projects are won or lost, so this is a good time to ask about your own project.' },
      {
        explain: {
          ask: 'Explain to a friend what an interface is, and why writing it down early helps two teams.',
          look: ['interface', 'connect', 'agree', 'parallel', 'change'],
          model: 'An interface is where two parts meet and exchange power, data or force. Writing down exactly what each side gives and expects lets two teams build at the same time, and any change goes through a controlled review.',
        },
      },
    ],
    recap: [
      'Architecture assigns functions to parts and keeps coupling loose, so one change does not break many things.',
      'An interface control document fixes the physical, electrical, data and environmental agreements between parts.',
      'A trade study sets weights first, scores each option, adds them up, and checks how sensitive the winner is.',
    ],
    words: [
      { term: 'architecture', means: 'how a system is divided into functions and parts and how they connect' },
      { term: 'interface', means: 'the place where two parts or systems meet and exchange something' },
      { term: 'interface control document (ICD)', means: 'a written agreement that fixes everything two sides must match at an interface' },
      { term: 'coupling', means: 'how strongly one part depends on another; loose coupling is easier to change' },
      { term: 'trade study', means: 'a structured comparison of design options against weighted criteria' },
      { term: 'sensitivity analysis', means: 'checking whether a small change in weights or scores changes the winner' },
    ],
    homework: {
      deed: 'Do a weighted trade study for a real purchase',
      how: 'Choose something you might buy, such as a laptop or bike. Pick three options and three criteria. Set the weights (adding to 100) before you score. Score 1 to 5, compute each total, then move 15 points of weight from one criterion to another and see if the winner changes. Write one sentence on what that tells you.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'emgt301-3',
    title: 'The V model: integrate, verify and validate',
    minutes: 13,
    goals: [
      'Match each test level on the V to the design level it checks',
      'Tell verification from validation',
      'Choose a verification method and read a test result against a requirement',
    ],
    steps: [
      {
        say: 'Look at the lifecycle chart on the wall. It is a V. Today we walk down the left side, then up the right.',
        board: {
          title: 'The V Model',
          lines: [
            'Left side: need, requirements, design (down)',
            'Bottom: build the parts',
            'Right side: test and assemble (up)',
            'Each right-side step checks a left-side step',
          ],
        },
      },
      { say: 'The idea is simple. Every time you write something down on the way down, you plan how you will check it on the way up.' },
      {
        say: 'Here is the pairing. Copy it down. It is the heart of the V.',
        board: {
          title: 'Pairs on the V',
          lines: [
            'Stakeholder need   ↔   acceptance / validation',
            'System requirements   ↔   system test',
            'Architecture   ↔   integration test',
            'Detailed design   ↔   unit test',
          ],
        },
      },
      { say: 'Unit tests check one part. Integration tests check parts that were joined. A system test checks the whole against the system requirements.' },
      { say: 'Why integrate in steps? If you bolt everything together at once and it fails, you cannot tell where. Add a piece, test, add another.' },
      {
        check: {
          ask: 'Two modules each pass their own unit tests. After joining them, data comes out in the wrong order. Which test level should have caught this?',
          replies: ['A unit test of the first module', 'An integration test', 'A paint inspection', 'Nothing could have caught it'],
          right: 1,
          why: 'Each part was fine alone. The fault is in how they exchange data, which is exactly what integration testing checks, using the interface description.',
        },
      },
      { say: 'Finally, acceptance. The buyer runs a last set of tests on the finished product before taking it. Pass, and the product is delivered.' },
      {
        say: 'Two words get mixed up all the time: verification and validation. They ask different questions. Write both.',
        board: {
          title: 'Verification vs validation',
          lines: [
            'Verification: did we build the product RIGHT?',
            '   Checked against the written requirements',
            'Validation: did we build the RIGHT product?',
            '   Checked against the real need, in real use',
          ],
        },
      },
      { say: 'A product can pass every requirement and still fail users, if the requirements were wrong. Verification cannot catch that. Validation can.' },
      { say: 'There are four standard ways to verify a requirement: test, analysis, inspection and demonstration. Pick the cheapest that gives real evidence.' },
      {
        lab: {
          title: 'Verifying a speaker in the chamber',
          at: 1,
          intro: 'Step into the reverberation chamber. The requirement on the clipboard: "The speaker shall produce at least 85 dB SPL at 1 m."',
          steps: [
            {
              do: 'Set up the meter at 1 m',
              see: 'Teo hangs foam wedges around the speaker so reflections do not inflate the reading, then sets a meter exactly 1 m away, on its axis. Moving it changes the reading.',
            },
            {
              do: 'Play the test tone and read the meter',
              ask: 'The meter shows 87 dB. What is the verification result?',
              replies: ['Fail, because the number is not exactly 85', 'Pass, because 87 is at least 85', 'Unknown until the speaker is painted'],
              right: 1,
              why: 'The requirement says "at least 85". 87 dB meets it. Notice the 2 dB of margin, which covers meter error and unit-to-unit variation.',
            },
            {
              do: 'Check what you used',
              see: 'This was a test: the real hardware, measured under controlled conditions. Calculating it from the driver\'s datasheet would have been analysis, and checking the label for the model number, inspection.',
            },
            {
              do: 'Now ask the user question',
              see: 'Bea walks in and says the speaker is for a noisy workshop. At 87 dB, a power drill sits near 100 dB. The product passed its requirement, but it may not meet the need.',
            },
            {
              do: 'Decide what this shows',
              ask: 'What kind of problem is this?',
              replies: ['A verification failure', 'A manufacturing defect', 'A validation problem: the requirement may have been wrong'],
              right: 2,
              why: 'The speaker did what the document said, so verification passed. But if the real use needs more volume, the requirement was the mistake. That is why users test early.',
            },
          ],
          record: 'In your own words: how can a product pass verification and still fail validation?',
          after: 'Keep both questions alive. Verify against the document, then validate against the person.',
        },
      },
      {
        say: 'Every requirement gets a verification method and a result. The table that records this is a verification matrix. Teams review it before each gate.',
        board: {
          title: 'Verification matrix (sample rows)',
          lines: [
            'R1  Output ≥ 85 dB at 1 m      Test          Pass',
            'R2  Weight ≤ 500 g             Inspection    Pass',
            'R3  Survives 1 m drop          Test          Open',
            'R4  Battery life ≥ 12 h        Analysis      Open',
          ],
        },
      },
      { say: 'Test results need careful reading. A requirement says "every run", not "on average". One bad run is a fail, even if the average looks good.' },
      {
        solve: {
          title: 'Reading test runs',
          prompt: 'A pump requirement: "The pump shall deliver at least 2.0 L/min in every test run." Five runs gave 2.1, 1.9, 2.2, 2.0 and 2.1 L/min. How many runs meet the requirement?',
          answer: 4,
          hints: [
            'Check each run against 2.0. "At least" includes 2.0 itself.',
            'Only 1.9 is below 2.0, so one run fails.',
          ],
          solution: 'Runs at or above 2.0: 2.1, 2.2, 2.0, 2.1 = 4 runs. The 1.9 run fails. The average (2.06) hides it, but the requirement says every run, so the requirement is NOT met.',
          after: 'Four of five. The product fails verification until the 1.9 is explained and fixed.',
        },
      },
      { say: 'When a test fails, you do not quietly rerun until it passes. You find the cause, fix it, and record both. That record is how the team learns.' },
      {
        check: {
          ask: 'Which is validation, not verification?',
          replies: ['Measuring that the phone weighs under 200 g', 'Running the unit test suite on a build', 'Having ten real commuters try the app and report what confuses them', 'Inspecting that the label has the right model number'],
          right: 2,
          why: 'Real users in real use test whether the product meets the true need. The others check against a written requirement, which is verification.',
        },
      },
      { pause: 'Any questions? The V is easy to draw and hard to live by, so ask about where your own projects skip a step.' },
      {
        note: {
          prompt: 'In your own words: verification, validation, and one example of each from something you have built or used.',
          example: 'Verification: the quiz app\'s unit tests pass. Validation: my friends actually used it and found the buttons too small.',
        },
      },
    ],
    recap: [
      'On the V, each right-side test checks a left-side step, from unit tests up to acceptance against the need.',
      'Verification asks "did we build it right?" against the requirements; validation asks "did we build the right thing?" against the real need.',
      'Pick test, analysis, inspection or demonstration for each requirement; record results in a matrix. "Every run" means one failure fails.',
    ],
    words: [
      { term: 'verification', means: 'checking that the product meets its written requirements' },
      { term: 'validation', means: 'checking that the product meets the real need of its users in real use' },
      { term: 'integration test', means: 'a test that parts work correctly after being joined together' },
      { term: 'unit test', means: 'a test of one small part on its own' },
      { term: 'verification matrix', means: 'a table listing each requirement, how it is verified and the result' },
      { term: 'acceptance test', means: 'the final check that a product is good enough for its buyer to take' },
    ],
    homework: {
      deed: 'Build a verification matrix for five requirements of something you made',
      how: 'Take a project of yours: a small app, a paper, a recipe. Write five requirements. For each, choose test, analysis, inspection or demonstration, then do it and mark Pass, Fail or Open. Finish with one validation step: show it to a real person and write down one thing that surprised you.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'emgt301-4',
    title: 'Stage gates, life cycle and design reviews',
    minutes: 13,
    goals: [
      'Name the stages of a development life cycle and what a gate decides',
      'Find the critical path and the slack of a small project',
      'Run a design review that ends in a clear decision',
    ],
    steps: [
      {
        say: 'Last lesson: how a product lives from idea to retirement, and how a team decides, at set moments, whether to keep going.',
        board: {
          title: 'Stage Gates, Life Cycle and Reviews',
          lines: [
            'Life cycle: concept to retirement',
            'Gates: stop and decide before spending more',
            'Design reviews at the gates',
            'The schedule and its critical path',
          ],
        },
      },
      {
        say: 'A life cycle splits a product\'s life into stages. Names vary by industry, but the pattern is the same. Copy this one.',
        board: {
          title: 'A typical life cycle',
          lines: [
            '1 Concept: is there a worthwhile need?',
            '2 Development: requirements, design, build, test',
            '3 Production: make copies reliably',
            '4 Operation and support: use, maintain, update',
            '5 Retirement: remove and dispose safely',
          ],
        },
      },
      { say: 'Most of a product\'s cost is locked in early, when design choices are still cheap to change on paper. A wrong choice is far dearer once it is built.' },
      { say: 'That is why we have gates. A gate is a decision point between stages: go, go with conditions, hold, or stop.' },
      {
        say: 'At each gate a review board looks at evidence. Notice the questions are the same each time. The evidence gets harder.',
        board: {
          title: 'Questions at a gate',
          lines: [
            'Is the need still real?',
            'Do the requirements and design meet it?',
            'Are cost, schedule and risk acceptable?',
            'Is the evidence enough to commit more money?',
            'Decision: go, conditional go, hold, stop',
          ],
        },
      },
      {
        check: {
          ask: 'A gate review finds the design works, but two open risks are not yet understood and a fix is planned within three weeks. What fits best?',
          replies: ['Go with conditions: proceed once the two risks are closed by a named date', 'Stop the project for good', 'Ignore the risks and go', 'Cancel the review'],
          right: 0,
          why: 'A conditional go allows progress while forcing the open items to close by a date. Stopping is too harsh for fixable risks, and ignoring them is how surprises get big.',
        },
      },
      { say: 'Aerospace names its reviews. A preliminary design review (PDR) checks the approach. A critical design review (CDR) checks it is ready to build.' },
      { say: 'Other fields use other names, but the same logic. Each review has entry criteria, a package of evidence, and an exit decision recorded with actions.' },
      {
        lab: {
          title: 'The gate review at the project wall',
          at: 0,
          intro: 'Bea is at the wall chart, ready to run a gate review. You are on the board. She will give the evidence; you give the decision.',
          steps: [
            {
              do: 'Hear the status',
              see: 'Bea reports: 38 of 40 requirements have a verification plan, the prototype passed its first tests, and the supplier of one key part is two weeks late.',
            },
            {
              do: 'Check the evidence',
              ask: 'Which question should the board press first?',
              replies: ['Who is the supplier\'s account manager?', 'Is that late part on the critical path, and what is the plan?', 'Can we hold the next review in a bigger room?'],
              right: 1,
              why: 'Lateness matters only if it delays the end date. If the part sits on the critical path, the whole project slips with it. Slack means a delay may be harmless.',
            },
            {
              do: 'See the chart',
              see: 'The late part feeds a task on the critical path. Bea: "Two weeks late there means two weeks late for everyone." She asks for options, such as a second supplier.',
            },
            {
              do: 'Decide',
              ask: 'The team has a second-supplier plan that costs a little more. What is the best decision?',
              replies: ['Go with conditions: approve the plan and review progress in two weeks', 'Stop the project', 'Approve everything with no conditions'],
              right: 0,
              why: 'The risk is real but handled. A conditional go records the action, an owner and a check date. Everyone leaves knowing what was decided.',
            },
          ],
          record: 'In your own words: what makes a design review decision useful to the team afterward?',
          after: 'A clear decision, owners, and dates. A review that ends with "looks good" has decided nothing.',
        },
      },
      { say: 'After a gate, the plan is updated. The team re-estimates cost and schedule with what it learned, and the next gate has harder evidence.' },
      { say: 'Reviews work best when the reviewers were not on the team. Fresh eyes catch what the builders stopped seeing.' },
      { say: 'Let me show you the critical path, since Bea keeps drawing it. List tasks, durations and what each waits for. Copy the example.' },
      {
        say: 'The critical path is the longest chain of dependent tasks; it is the shortest the project can take. Slack is how far a task may slip safely.',
        board: {
          title: 'Critical path',
          lines: [
            'A (3 wk) first. B (4 wk) and C (6 wk) both follow A.',
            'D (2 wk) follows both B and C.',
            'Path A-B-D = 3+4+2 = 9 weeks',
            'Path A-C-D = 3+6+2 = 11 weeks  (critical)',
            'Project length = 11 weeks. B has slack: 11 − 9 = 2 weeks',
          ],
        },
      },
      {
        solve: {
          title: 'Slack for a different task',
          prompt: 'Same project, but C now takes only 3 weeks. A is 3 weeks, B is 4 weeks, D is 2 weeks, and D follows both B and C. How many weeks of slack does C have?',
          answer: 1,
          unit: 'week',
          hints: [
            'Add up both paths: A-B-D and A-C-D, with C at 3 weeks.',
            'A-B-D = 9 weeks and A-C-D = 8 weeks. Slack = critical length minus the path through C.',
          ],
          solution: 'A-B-D = 3 + 4 + 2 = 9 weeks. A-C-D = 3 + 3 + 2 = 8 weeks. The critical path is now A-B-D, 9 weeks. Slack of C = 9 − 8 = 1 week.',
          after: 'One week. The critical path moved from C to B when C got shorter. Watch for that.',
        },
      },
      { say: 'Shorten the critical path and the project shortens, until another path takes over. Speeding up a task with slack changes nothing.' },
      {
        check: {
          ask: 'Your team can spend extra money to make exactly one task shorter. Which choice helps the finish date?',
          replies: ['A task that has 3 weeks of slack', 'The task that is most fun to work on', 'The cheapest task, wherever it is', 'A task on the critical path'],
          right: 3,
          why: 'Only critical-path tasks control the end date. A task with slack can already take longer without delay, so speeding it up buys nothing.',
        },
      },
      { pause: 'Questions on gates, reviews, or the critical path? Bring a project of your own if you have one.' },
      {
        explain: {
          ask: 'Explain to a teammate why a project has stage gates, and what makes a gate decision real instead of a rubber stamp.',
          look: ['evidence', 'decision', 'cost', 'risk', 'date'],
          model: 'A gate is a planned stop where a board looks at evidence on need, design, cost and risk before more money is committed. It is real when it ends in a clear decision, such as go, conditional go, hold or stop, with owners and dates for any open items.',
        },
      },
    ],
    recap: [
      'A life cycle runs concept, development, production, operation and retirement; gates between stages decide go, conditional go, hold or stop.',
      'A design review brings evidence on need, design, cost and risk, and ends with a recorded decision, owners and dates.',
      'The critical path is the longest dependent chain; it sets the finish date, and tasks off it have slack.',
    ],
    words: [
      { term: 'life cycle', means: 'the stages of a product\'s life from first idea to retirement' },
      { term: 'stage gate', means: 'a planned decision point between stages where a board decides whether to continue' },
      { term: 'design review', means: 'a meeting where a team and independent reviewers examine design evidence' },
      { term: 'critical path', means: 'the longest chain of dependent tasks, which sets the shortest project length' },
      { term: 'slack', means: 'how long a task can slip without delaying the end of the project' },
      { term: 'conditional go', means: 'approval to continue provided named items are fixed by a set date' },
    ],
    homework: {
      deed: 'Draw the critical path of a real project you have coming up',
      how: 'Pick a real project: a group assignment, a move, a trip. List 6 to 8 tasks with a duration and what each waits for. Add up each path, mark the longest as critical, and find the slack of one other task. Write one sentence on which task you would protect first and why.',
    },
  },

  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'emgt301-5',
    title: 'Practice: a full requirements set',
    minutes: 13,
    goals: [
      'Write a small requirements set for a realistic product, one need at a time',
      'Catch the six most common requirement mistakes in a draft',
      'Check a requirement against a budget with a quick calculation',
    ],
    steps: [
      {
        say: 'In lesson one you wrote single requirements. Today we write a whole set for one product, the way a team does in its first two weeks.',
        board: {
          title: 'Practice: A Full Requirements Set',
          lines: [
            'One product: a bike light that charges by USB',
            'Needs first, from real users',
            'Then requirements, each traced to a need',
            'Then hunt the mistakes',
          ],
        },
      },
      { say: 'The product: a rechargeable bike light for people who ride to work. I talked to riders. Here are three needs in their words.' },
      {
        say: 'Watch me turn the first one into requirements. Then you do the next, and the last one is yours alone.',
        board: {
          title: 'Needs, in riders’ words',
          lines: [
            'N1 "Drivers have to see me at night."',
            'N2 "It can’t die halfway home."',
            'N3 "It has to survive rain and being dropped."',
          ],
        },
      },
      { say: 'N1. I ask: seen from how far, at what angle? I write: the light shall be visible from 300 m ahead in darkness. A test on a dark road settles it.' },
      { say: 'And from the side, where many crashes happen: the light shall be visible from 90 degrees either side of straight ahead. Two needs hide in one wish.' },
      {
        check: {
          ask: 'For N2, "It can’t die halfway home," which requirement is best?',
          replies: ['The battery shall be large.', 'The light shall run at least 3 h on its steady mode from a full charge.', 'The light shall use a lithium battery.', 'The battery should last a long time.'],
          right: 1,
          why: 'It has a number, a unit and a condition (steady mode, full charge). "Large" and "a long time" cannot be tested, and lithium names a solution.',
        },
      },
      {
        say: 'Now the mistakes. Reviewers find the same six again and again. Learn them and you will catch most of them in your own drafts.',
        board: {
          title: 'Six common mistakes',
          lines: [
            'Vague words: fast, easy, robust, user-friendly',
            'Two things in one sentence: "and", "or"',
            'Saying how, not what: "shall use aluminum"',
            'No condition: "3 hours" doing what, at what temperature?',
            'TBD left in, or a requirement nobody can test',
          ],
        },
      },
      { say: 'The sixth is the quiet one: a requirement that traces to no need. Every line costs design time and test time, so each must earn its place.' },
      { say: 'A trick reviewers use: imagine the test report. If you cannot picture the line that says pass or fail, the requirement is not done.' },
      {
        check: {
          ask: 'A draft says: "The light shall be waterproof and shall weigh under 100 g." What is wrong with it?',
          replies: ['It is two requirements in one sentence', 'It uses the word "shall"', 'It has a number in it', 'Nothing is wrong with it'],
          right: 0,
          why: 'If the light leaks but is light enough, did the requirement pass? Split it. Also, "waterproof" needs a standard or a test, such as an IPX rating.',
        },
      },
      {
        say: 'For water, teams cite a standard instead of inventing a test: IEC 60529 ratings like IPX4, splashing from any direction. That is a real, shared test.',
        board: {
          title: 'Cite a standard where one exists',
          lines: [
            'Water and dust: IEC 60529 (IPX4 = splashing water)',
            'Drops and shocks: a stated height, surface and count',
            'A standard means every lab runs the same test',
          ],
        },
      },
      { say: 'A standard also helps your buyer. A shop clerk may not know your test, but IPX4 on the box means the same thing everywhere.' },
      { say: 'Last, check a requirement against what the parts can really do. A quick calculation now saves a redesign later. Try this one.' },
      {
        solve: {
          title: 'Will the battery meet N2?',
          prompt: 'The light must run at least 3 h on steady mode. The battery holds 2,000 mAh, but only about 85% is usable. Steady mode draws 600 mA. How many hours does it run? (One decimal place.)',
          answer: 2.8,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Usable charge = 2,000 × 0.85.',
            'Usable charge is 1,700 mAh. Hours = 1,700 ÷ 600.',
          ],
          solution: 'Usable = 2,000 × 0.85 = 1,700 mAh. Runtime = 1,700 ÷ 600 ≈ 2.83 h, so 2.8 h. That is short of the 3 h requirement.',
          after: 'It fails, on paper, before anyone builds a thing. Now the team picks: a bigger battery, a dimmer mode, or a talk with the riders.',
        },
      },
      { say: 'That is the value of numbers in requirements. A vague one would have hidden the problem until a rider went dark on a dark road.' },
      { pause: 'Any questions before you write your own? Bring me any requirement you are not sure how to test.' },
      {
        note: {
          prompt: 'Write two requirements for N3, "It has to survive rain and being dropped." Give each a number, a condition and a way to check it.',
          example: 'The light shall meet IPX4 (IEC 60529), checked by test. The light shall work after six drops of 1.5 m onto concrete, checked by test.',
        },
      },
    ],
    recap: [
      'Write needs in users’ words first, then requirements that each trace to one of them.',
      'Hunt the six mistakes: vague words, two in one, how not what, no condition, TBDs and orphans.',
      'Cite a real standard where one exists, and run a quick calculation to see if the parts can meet the number.',
    ],
    words: [
      { term: 'requirements set', means: 'all of a product’s requirements together, organized and traced to needs' },
      { term: 'TBD', means: 'to be determined: a gap left in a requirement that must be filled before it can be tested' },
      { term: 'orphan requirement', means: 'a requirement that traces to no stakeholder need' },
      { term: 'IP rating', means: 'a code from IEC 60529 that says how well an enclosure keeps out dust and water' },
      { term: 'usable capacity', means: 'the part of a battery’s rated charge the product can really draw before it shuts off' },
    ],
    homework: {
      deed: 'Write and self-review a six-requirement set for a product',
      how: 'Pick a simple product you could imagine buying, like a desk lamp or a lunch box. Write three needs in a user’s words, then two requirements for each with a number, unit, condition and check method. Go down the six-mistake list and fix each line that fails. Keep the before and after side by side.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'emgt301-6',
    title: 'Practice: functions, parts and the interface list',
    minutes: 13,
    goals: [
      'Break a product into functions and allocate them to parts',
      'Find every interface with an N-squared chart',
      'Write an interface entry that both teams could build to',
    ],
    steps: [
      {
        say: 'In lesson two you met architecture and interfaces. Today you do it on a real product, and you find interfaces the way teams do: on a grid.',
        board: {
          title: 'Practice: Functions, Parts, Interfaces',
          lines: [
            'Product: a home weather station',
            'List functions as verbs',
            'Allocate each function to a part',
            'Find every interface on an N-squared chart',
          ],
        },
      },
      { say: 'A home weather station: an outdoor sensor, an indoor display, and a phone app. Start with functions. Verbs only. No parts yet.' },
      {
        say: 'Here are mine. Notice that "send" and "receive" are separate. Every send is the start of an interface.',
        board: {
          title: 'Functions',
          lines: [
            'Sense temperature, humidity and wind',
            'Send readings indoors every minute',
            'Show readings and trends',
            'Store a week of history',
            'Share readings with the phone app',
          ],
        },
      },
      { say: 'Now allocate. Sensing goes to the outdoor unit. Showing goes to the display. Storing could go to the display or the cloud. That is a real choice.' },
      {
        check: {
          ask: 'Why list functions before choosing parts?',
          replies: ['Parts are cheaper to list', 'It keeps you from locking in one solution before you see the options', 'Functions never change', 'The customer only reads the function list'],
          right: 1,
          why: 'Functions say what must happen. Jumping to parts hides other answers, like storing history in the cloud instead of on the display.',
        },
      },
      {
        say: 'To find interfaces, draw an N-squared chart. Parts go down the diagonal. Each box off the diagonal asks: does this one send something to that one?',
        board: {
          title: 'N-squared chart (rows send, columns receive)',
          lines: [
            '[Outdoor unit]  radio data   .',
            '   .        [Display]  Wi-Fi data',
            '   .          .        [Phone app]',
            'A filled box is an interface to write down',
          ],
        },
      },
      { say: 'Read it like this: the outdoor unit sends radio data to the display; the display sends Wi-Fi data to the app. Two interfaces, two entries.' },
      { say: 'The grid forces you to ask about every pair. Teams that skip it tend to discover a missing link during integration, which is the costly time.' },
      { say: 'How many boxes must you ask about? With n parts, each pair could talk, so there are n times n minus one, over two, pairs. Try a bigger product.' },
      {
        solve: {
          title: 'Counting the pairs',
          prompt: 'A product has 8 major parts. Using n(n − 1) ÷ 2, how many pairs of parts must the team ask about for a possible interface?',
          answer: 28,
          hints: [
            'n is 8, so n − 1 is 7.',
            '8 × 7 = 56. Now divide by 2.',
          ],
          solution: 'Pairs = 8 × 7 ÷ 2 = 56 ÷ 2 = 28. Each pair might have an interface in one or both directions.',
          after: 'Twenty-eight questions. It grows fast, which is why good architecture keeps parts from all talking to each other.',
        },
      },
      {
        say: 'Now write one interface down so two teams could build to it without meeting. Here is the radio link, in short form.',
        board: {
          title: 'Interface entry: IF-01 outdoor to display',
          lines: [
            'Medium: 433 MHz radio, line of sight up to 100 m',
            'Message: temp, humidity, wind, battery, every 60 s',
            'Units: °C to 0.1, % RH, m/s',
            'If a message is lost: display keeps the last, marks it stale',
            'Owner: outdoor team. Version 1.2',
          ],
        },
      },
      { say: 'Units look dull. They are not. NASA lost a Mars orbiter in 1999: one team’s software gave pound-force seconds, the other expected newton-seconds.' },
      {
        check: {
          ask: 'The display team assumed wind speed would come in km/h. The outdoor team sends m/s. Where should this have been caught?',
          replies: ['In the user manual', 'In the interface document, before either team built', 'At the factory', 'It cannot be caught in advance'],
          right: 1,
          why: 'The interface entry pins down units and format for both sides. Agreed early, a units mix-up costs a line of text instead of a recall.',
        },
      },
      { say: 'Version numbers matter too. When the outdoor team changes the message, the display team must see that version 1.3 is not version 1.2.' },
      { say: 'One more thing to write: what happens when the interface fails. Lost messages, a dead battery. Good interfaces plan for the bad day.' },
      { pause: 'Questions? The grid can feel slow. It is meant to be. Ask about any box you would leave empty.' },
      {
        explain: {
          ask: 'Explain how an N-squared chart helps a team find interfaces, and why the units line in an interface entry matters.',
          look: ['pair', 'diagonal', 'units', 'both teams', 'integration'],
          model: 'Parts sit on the diagonal and each off-diagonal box asks whether one part sends something to another, so no pair is skipped. Writing the units down means both teams build to the same numbers, so a mismatch is caught on paper instead of during integration.',
        },
      },
    ],
    recap: [
      'List functions as verbs first, then allocate each to a part; storage and other choices may have more than one home.',
      'An N-squared chart asks about every pair of parts; with n parts there are n(n − 1) ÷ 2 pairs.',
      'An interface entry pins down medium, message, units, failure behavior, owner and version.',
    ],
    words: [
      { term: 'functional decomposition', means: 'breaking what a system does into smaller functions, written as verbs' },
      { term: 'allocation', means: 'assigning each function or requirement to the part that will carry it out' },
      { term: 'N-squared chart', means: 'a grid with parts on the diagonal and their interfaces in the boxes between them' },
      { term: 'interface entry', means: 'the written agreement for one interface: what flows, in what form and units, and who owns it' },
      { term: 'integration', means: 'joining parts into a working whole and checking they work together' },
    ],
    homework: {
      deed: 'Draw an N-squared chart for a device you own',
      how: 'Pick something with four to six parts, like a bike, a game console setup or a coffee maker. On paper, list its functions as verbs, then its parts on the diagonal of a grid. Fill each box where one part sends something (power, force, data, water) to another. Write one full interface entry for the most important link, with units.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'emgt301-7',
    title: 'Practice: trade studies that hold up',
    minutes: 14,
    goals: [
      'Turn raw measurements into scores on a common scale',
      'Run a trade study on real options and read the result',
      'Test whether the winner survives a change in the weights',
    ],
    steps: [
      {
        say: 'You scored options in lesson two. Today we make a trade study that survives a skeptical review: fair scales, real data, and a sensitivity check.',
        board: {
          title: 'Practice: Trade Studies That Hold Up',
          lines: [
            'Criteria and weights agreed first',
            'Measure, then convert to a common scale',
            'Weighted total for each option',
            'Sensitivity: does the winner hold?',
          ],
        },
      },
      { say: 'Raw numbers do not add up. You cannot add 40 dollars to 120 grams. So each criterion gets turned into a score, usually 1 to 5 or 0 to 10.' },
      {
        say: 'Write the scale down before you score. Here is one for the microphone cost. Notice that for cost, lower is better, so the cheapest gets the top score.',
        board: {
          title: 'A written scoring scale (cost)',
          lines: [
            '5  under $70',
            '4  $70 to $89',
            '3  $90 to $109',
            '2  $110 to $139',
            '1  $140 or more',
          ],
        },
      },
      { say: 'Performance criteria run the other way: more is better. A brighter light, a longer battery life, a quieter fan earns the higher score.' },
      { say: 'A written scale stops arguments later. Nobody can nudge a favorite from 3 to 4 when the line says what a 4 means.' },
      {
        lab: {
          title: 'Choosing a microphone at the mixing desk',
          at: 2,
          intro: 'Come to the mixing desk. Teo needs a microphone for a podcast booth, and we have three candidates to compare.',
          steps: [
            {
              do: 'Read the criteria Teo agreed with the client',
              see: 'Sound quality 50%, cost 30%, durability 20%. They were signed off on Monday, before any mic arrived. Teo taped the sheet to the desk.',
            },
            {
              do: 'Listen to each mic in a blind test',
              see: 'Bea plays the three recordings with the names hidden. Mic A is clear. Mic B is clear and warm. Mic C hisses a little. You score sound 4, 5 and 2.',
            },
            {
              do: 'Read the prices off the quotes',
              ask: 'Mic A costs $95, B $160, C $60. On a 1–5 cost scale where cheapest is best, which order is right?',
              replies: ['C highest, then A, then B', 'B highest, then A, then C', 'All three the same'],
              right: 0,
              why: 'For cost, lower is better, so the cheapest mic, C, scores highest and the dearest, B, scores lowest.',
            },
            {
              do: 'Total the weighted scores',
              see: 'With cost scored A 3, B 1, C 5 and durability A 4, B 4, C 3: A = 0.5×4 + 0.3×3 + 0.2×4 = 3.7. B = 3.6. C = 3.1. Mic A edges ahead.',
            },
            {
              do: 'Ask what would change the answer',
              ask: 'A and B are 0.1 apart. What should Teo do before deciding?',
              replies: ['Pick A and stop', 'Check whether a small shift in weights flips the winner', 'Throw out the cost criterion'],
              right: 1,
              why: 'A gap that small may be inside the noise of the scoring. A sensitivity check shows whether the choice is solid or a coin toss.',
            },
          ],
          record: 'In your notebook: why did Bea hide the microphone names during the listening test?',
          after: 'Blind scoring and fixed weights are what make a trade study fair. Now let us run the sensitivity check ourselves.',
        },
      },
      {
        say: 'Sensitivity analysis means: change one weight a little and recompute. If the winner changes, your decision rests on that weight. Say so.',
        board: {
          title: 'Sensitivity check',
          lines: [
            'Move one weight by 5 to 10 points',
            'Take the points from the others; total stays 100%',
            'Recompute every option',
            'Winner holds: decision is solid. Flips: say why',
          ],
        },
      },
      { say: 'Try it. Shift the weights toward sound and see whether Mic A still wins.' },
      {
        solve: {
          title: 'Does the winner hold?',
          prompt: 'Raise sound quality to 60% and lower cost to 20%; durability stays 20%. Mic B scores sound 5, cost 1, durability 4. What is B’s new weighted total? (One decimal place.)',
          answer: 4,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its new weight: 0.6 × 5, 0.2 × 1, 0.2 × 4.',
            '3.0 + 0.2 + 0.8. Add them.',
          ],
          solution: 'B = 0.6 × 5 + 0.2 × 1 + 0.2 × 4 = 3.0 + 0.2 + 0.8 = 4.0.',
          after: 'And A under the same weights is 0.6×4 + 0.2×3 + 0.2×4 = 3.8. B now wins. The choice turns on how much sound matters.',
        },
      },
      { say: 'So the honest report is not "Mic A wins." It is "A wins if cost matters at 30%. If sound matters more, B wins." Let the client choose.' },
      {
        check: {
          ask: 'A trade study’s winner flips when one weight moves by five points. What should the report say?',
          replies: ['Nothing; report only the winner', 'That the result is sensitive to that weight, with both outcomes shown', 'That the study failed and must be redone', 'That the weights were wrong'],
          right: 1,
          why: 'A sensitive result is still useful. It tells the decision maker which value judgment actually decides the outcome.',
        },
      },
      {
        say: 'Common mistakes in trade studies. Check your own against this list before anyone else does.',
        board: {
          title: 'Trade study mistakes',
          lines: [
            'Weights chosen after scoring (rigged)',
            'Scales not written down',
            'Two criteria that measure the same thing',
            'A must-have treated as a score, not a pass/fail',
            'No sensitivity check on a close result',
          ],
        },
      },
      { say: 'The third is sneaky. Score "sound quality" and "clarity" separately and you count the same thing twice, which tilts the result.' },
      { say: 'That fourth one matters. If a mic must fit a budget of $150 or it is out, that is a requirement. Screen it out first. Do not score it.' },
      {
        check: {
          ask: 'The client says any mic over $150 is out, full stop. How should mic B at $160 be handled?',
          replies: ['Give it a cost score of 1', 'Remove it before scoring, because it fails a must-have', 'Give it extra points for quality', 'Lower the weight of cost'],
          right: 1,
          why: 'A must-have is a gate, not a score. Scoring it lets a great score elsewhere hide a failed requirement.',
        },
      },
      { say: 'Keep the scoring sheet with the decision. A year from now, someone will ask why you chose A, and the sheet will answer for you.' },
      { pause: 'Questions? Trade studies look like math. Mostly they are honesty written down in a table.' },
      {
        note: {
          prompt: 'Think of a choice you made recently between two or three options. Write the criteria and weights you really used, even if only in your head.',
          example: 'Choosing a used laptop: battery life 40%, price 40%, weight 20%. Must-have: under $400.',
        },
      },
    ],
    recap: [
      'Agree criteria and weights first, write a scoring scale for each, and score blind where you can.',
      'Screen out options that fail a must-have before scoring the rest.',
      'Run a sensitivity check on close results, and report which weight decides the winner.',
    ],
    words: [
      { term: 'scoring scale', means: 'a written rule that says which raw values earn which score' },
      { term: 'sensitivity analysis', means: 'changing an input such as a weight to see whether the result changes' },
      { term: 'must-have', means: 'a pass/fail condition that removes an option, rather than lowering its score' },
      { term: 'blind test', means: 'judging options with their names or prices hidden so bias cannot creep in' },
      { term: 'weighted total', means: 'the sum of each score multiplied by its criterion’s weight' },
    ],
    homework: {
      deed: 'Run a trade study with a sensitivity check on a real purchase',
      how: 'Choose a real decision you face: headphones, a phone plan, a used bike. Write any must-haves and screen options out. Set three or four criteria with weights before looking closely. Write a 1–5 scale for each, score two or three options from real listings, and total them. Shift one weight by 10 points and recompute. Write one sentence on whether the winner held.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'emgt301-8',
    title: 'Practice: planning and judging verification',
    minutes: 13,
    goals: [
      'Fill in a verification matrix with the right method for each requirement',
      'Judge a test result that sits near its limit',
      'Spot the gaps in a verification plan before testing starts',
    ],
    steps: [
      {
        say: 'Lesson three gave you the V model. Today you plan verification for a real set of requirements, and you judge results that are not clear-cut.',
        board: {
          title: 'Practice: Planning and Judging Verification',
          lines: [
            'Every requirement gets a method',
            'Test, analysis, inspection, demonstration',
            'Pass criteria written before the test',
            'Near the limit: count, do not guess',
          ],
        },
      },
      {
        say: 'Four methods. Pick the cheapest one that truly proves the requirement. Testing everything is slow; inspecting everything proves too little.',
        board: {
          title: 'Choosing a method',
          lines: [
            'Inspection: look or measure (label, size, color)',
            'Demonstration: show it works, no instruments',
            'Test: measure performance under set conditions',
            'Analysis: calculation or model, when testing is impractical',
          ],
        },
      },
      { say: 'Worked example. "The case shall be orange." Inspection: look at it against a color card. Testing that would waste a lab day.' },
      { say: '"The light shall run at least 3 h on steady mode." That is a test: full charge, steady mode, a timer, a set temperature. Analysis alone is not enough.' },
      {
        check: {
          ask: '"The bridge shall carry its design load for 50 years." Which method fits best?',
          replies: ['Inspection', 'Demonstration', 'Analysis, backed by material tests', 'A 50-year test'],
          right: 2,
          why: 'Nobody can wait 50 years. Engineers verify long life by analysis, such as fatigue calculations, supported by shorter tests on the materials.',
        },
      },
      { say: 'Now one for you. "The station shall show a new reading within 2 minutes of power-on." Think about which method before I go on.' },
      { say: 'That is a demonstration or a short test: switch on, watch a clock. You do not need an instrument beyond a stopwatch.' },
      {
        say: 'Results near a limit are where judgment slips. A requirement with a percentage is decided by counting, not by how a test felt.',
        board: {
          title: 'Judging a percentage requirement',
          lines: [
            'Requirement: respond within 200 ms, 95% of taps',
            'Run enough trials: 200 taps',
            'Count the late ones',
            'Pass if on-time share is at least 95%',
          ],
        },
      },
      {
        solve: {
          title: 'Pass or fail?',
          prompt: 'In 200 taps, 13 responses took longer than 200 ms. What percent of taps were on time? The requirement is at least 95%.',
          answer: 93.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'On-time taps = 200 − 13.',
            '187 ÷ 200, then times 100.',
          ],
          solution: 'On time = 200 − 13 = 187. 187 ÷ 200 = 0.935 = 93.5%. That is below 95%, so the requirement fails.',
          after: '93.5 percent. It felt fast in the demo, and it still fails. The count is what goes in the report.',
        },
      },
      { say: 'Why 200 taps and not 10? With 10, a single slow tap swings the result by ten points. More trials make the percentage trustworthy.' },
      { say: 'Do not let a near miss get rounded up in a meeting. Report the number, the requirement, and what you will do: fix, retest, or ask for a waiver.' },
      {
        check: {
          ask: 'A test misses its limit by a hair. The team wants to rerun it until it passes once. What is wrong with that?',
          replies: ['Nothing, a pass is a pass', 'It hides how often the product really fails; report every run', 'Reruns cost too much', 'Only the first run counts'],
          right: 1,
          why: 'Rerunning until one pass shows up is cherry-picking. Every run is evidence. Report them all, then fix the cause or ask for a formal waiver.',
        },
      },
      {
        say: 'Last, look for gaps in the plan before testing starts. These are the usual holes.',
        board: {
          title: 'Gaps to look for',
          lines: [
            'A requirement with no method or no owner',
            'Pass criteria missing or vague',
            'Test conditions not stated (temperature, load)',
            'No validation with real users at all',
          ],
        },
      },
      { say: 'A gap found now costs an hour of planning. The same gap found in the last week before launch can cost the launch date.' },
      { say: 'The last one is easy to miss. You can verify every line and still build the wrong thing. Plan at least one trial with real riders.' },
      { pause: 'Questions? Verification plans are boring right up until the day they save a launch.' },
      {
        explain: {
          ask: 'Explain how you would choose a verification method for a requirement, and what you do when a result just misses its limit.',
          look: ['inspection', 'test', 'analysis', 'criteria', 'report'],
          model: 'I pick the cheapest method that truly proves it: inspection for things you can see, demonstration for simple behavior, test for measured performance, analysis when testing is impractical. If a result just misses, I report the real number and every run, then fix and retest or ask for a waiver.',
        },
      },
    ],
    recap: [
      'Give every requirement a method: inspection, demonstration, test or analysis, the cheapest that truly proves it.',
      'Write pass criteria and test conditions before testing, and decide percentage requirements by counting.',
      'Report near misses honestly, never rerun until it passes, and plan validation with real users too.',
    ],
    words: [
      { term: 'verification method', means: 'how a requirement is proven: inspection, demonstration, test or analysis' },
      { term: 'pass criteria', means: 'the written condition a result must meet to count as a pass' },
      { term: 'test conditions', means: 'the stated setting of a test, such as temperature, load and supply voltage' },
      { term: 'waiver', means: 'a formal, recorded approval to accept a product that does not fully meet a requirement' },
      { term: 'cherry-picking', means: 'reporting only the results that look good and leaving out the rest' },
    ],
    homework: {
      deed: 'Build a verification matrix for the requirements you wrote',
      how: 'Take the six requirements from lesson five’s homework. In a spreadsheet or on paper, make columns: ID, requirement, method, pass criteria, test conditions, owner. Fill one row for each. Then pick one requirement you can test at home safely, like a timing or a size, run it three times, and record every result.',
    },
  },

  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'emgt301-9',
    title: 'On the job: from a client’s request to a spec',
    minutes: 13,
    goals: [
      'Run a requirements interview and separate needs from solutions',
      'Organize requirements the way a working team keeps them',
      'Confirm the requirements back to the client in writing',
    ],
    steps: [
      {
        say: 'From here on, each lesson is a real job. Today a client: the city parks department wants a smart watering controller for its sports fields.',
        board: {
          title: 'On the Job: Client Request to Spec',
          lines: [
            'The client: a city parks department',
            'Their email: "We want smart sprinklers. Budget soon."',
            'Your job: find the real needs',
            'Deliverable: a requirements spec they sign',
          ],
        },
      },
      { say: 'Their email asks for a solution: smart sprinklers. Your first job is to find the problem under it. You do that by talking to people.' },
      {
        say: 'Who to talk to? More people than the one who wrote the email. List every stakeholder before the first meeting.',
        board: {
          title: 'Stakeholders for the controller',
          lines: [
            'Parks manager: pays, cares about the water bill',
            'Groundskeepers: use it every day, often in gloves',
            'Coaches and players: need dry fields at game time',
            'City IT: network and security rules',
            'Water utility: drought rules and watering days',
          ],
        },
      },
      { say: 'In the interview, ask open questions about their day and their problems. "Walk me through a watering day." Not "Would you like an app?"' },
      { say: 'Then ask why, more than once. The manager says "We need sensors." Why? "We overwater." Why does that matter?' },
      { say: '"Our water bill rose 30%, and the fields get muddy before games." Now you have two real needs: lower water use, and playable fields.' },
      {
        check: {
          ask: 'A groundskeeper says, "Put a big red stop button on it." What is the best next question?',
          replies: ['What color should the button be?', 'When would you need to stop it, and how fast?', 'Do you want a touchscreen instead?', 'How much should the button cost?'],
          right: 1,
          why: 'The button is a solution. Asking when and how fast finds the need: maybe stopping water within seconds when players are on the field.',
        },
      },
      { say: 'That answer turns into a real requirement: the system shall stop all watering on a field within 10 seconds of a stop command at the field.' },
      {
        say: 'Working teams keep requirements in a tool, not loose in a document. Each row carries more than the sentence.',
        board: {
          title: 'A requirement row, as teams keep it',
          lines: [
            'ID and text ("REQ-014 The system shall…")',
            'Source: who asked, and the need it traces to',
            'Priority: must, should, could',
            'Verification method and status',
            'Owner and version',
          ],
        },
      },
      { say: 'The tool might be a shared spreadsheet, Jira, or a dedicated tool like Jama Connect or IBM DOORS. The fields matter more than the brand.' },
      { say: 'The standard many teams follow for this is ISO/IEC/IEEE 29148. It lists what good requirements and a good spec should contain.' },
      {
        solve: {
          title: 'The water savings target',
          prompt: 'The fields used 4,800,000 gallons last summer. The manager’s goal is a 25% cut. The new requirement states the most water the fields may use next summer under the same weather. How many gallons?',
          answer: 3600000,
          unit: 'gallons',
          accept: ['3.6 million'],
          hints: [
            'A 25% cut means you keep 75%.',
            '4,800,000 × 0.75.',
          ],
          solution: 'Kept share = 100% − 25% = 75%. 4,800,000 × 0.75 = 3,600,000 gallons.',
          after: 'Now "save water" is a number with a condition: same weather. Without that condition a dry summer would make it untestable.',
        },
      },
      {
        check: {
          ask: 'City IT says the controller may not open any port to the internet. How should the team record this?',
          replies: ['Ignore it until testing', 'As a constraint requirement traced to City IT, with a check method', 'As a nice-to-have', 'Only in an email'],
          right: 1,
          why: 'It is a constraint the design must meet. Recorded with its source and a check, it cannot be lost or argued away later.',
        },
      },
      { say: 'Watch for wishes that fight each other. Coaches want green fields every day; the utility allows watering only three days a week. Write both down.' },
      { say: 'Ethics on day one: do not promise what the data does not support. If you cannot yet say how much water it will save, say so plainly.' },
      {
        say: 'The last step is the one beginners skip. Send the requirements back and ask the client to confirm them in writing.',
        board: {
          title: 'The confirmation email',
          lines: [
            'Thanks, and what you heard, in their words',
            'The top requirements, numbered',
            'What is out of scope',
            'Open questions, with an owner and a date',
            'Ask them to confirm or correct by a date',
          ],
        },
      },
      { pause: 'Questions? Interviews feel soft next to the math. Most failed projects failed here, so ask.' },
      {
        note: {
          prompt: 'Write the "out of scope" line for the watering controller: two things the team will NOT build, and why naming them protects everyone.',
          example: 'Out of scope: replacing the pipes, and lighting control. Naming them stops the client expecting them and stops the team drifting into them.',
        },
      },
    ],
    recap: [
      'Talk to every stakeholder, ask open questions, and ask why until a solution turns back into a need.',
      'Keep requirements as rows with ID, source, priority, method, status and owner; ISO/IEC/IEEE 29148 guides their content.',
      'Confirm the requirements, the scope and the open questions back to the client in writing.',
    ],
    words: [
      { term: 'elicitation', means: 'drawing requirements out of stakeholders through interviews, observation and questions' },
      { term: 'constraint', means: 'a limit the design must obey, such as a budget, a law or an IT rule' },
      { term: 'scope', means: 'what the project will deliver, and by naming it, what it will not' },
      { term: 'requirements management tool', means: 'software that stores requirements with their links, status and history' },
      { term: 'MoSCoW', means: 'a way to rank requirements: must have, should have, could have, will not have this time' },
    ],
    homework: {
      deed: 'Interview a real person about a problem and write their needs',
      how: 'Ask a friend or family member for 15 minutes about something that annoys them every day, like their commute or a kitchen task. Ask open questions and "why" at least three times. Write three needs in their words and turn each into a requirement. Send them a short confirmation message with what you heard and ask if it is right.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'emgt301-10',
    title: 'On the job: change requests and baselines',
    minutes: 14,
    goals: [
      'Explain what a baseline is and why changes go through a board',
      'Run an impact analysis on a proposed change',
      'Re-verify only what a change touches, and record it',
    ],
    steps: [
      {
        say: 'Today’s job: a supplier emails that the cooling fan in your audio amplifier is discontinued. You need a new fan. That is a change.',
        board: {
          title: 'On the Job: Change Requests and Baselines',
          lines: [
            'Baseline: the agreed, frozen version',
            'Change request: a formal ask to alter it',
            'Impact analysis: what else it touches',
            'Change board decides, and it is recorded',
          ],
        },
      },
      { say: 'Once requirements and design are approved at a review, they are baselined. Nobody edits a baseline quietly, even to fix something small.' },
      { say: 'Why so strict? Ten teams build to that baseline. A quiet edit means some of them build to the old version without knowing it.' },
      {
        say: 'So a change goes on a form, a change request, and gets an impact analysis before anyone decides.',
        board: {
          title: 'A change request',
          lines: [
            'What changes and why (fan discontinued)',
            'Requirements, parts and interfaces it touches',
            'Cost, schedule and risk of the change',
            'Tests that must be rerun',
            'Decision: approve, reject or defer',
          ],
        },
      },
      { say: 'Notice the order: analysis first, decision second, work third. Nobody orders a thousand new fans before the board says yes.' },
      { say: 'The new fan is the same size but moves less air and makes a different sound. Which requirements might it touch? Temperature, noise, power.' },
      {
        check: {
          ask: 'The new fan fits the same mounting holes. Does the team still need an impact analysis?',
          replies: ['No, it fits', 'Yes, because fit is only one interface; airflow, noise and power may change too', 'Only if the price changes', 'Only after customers complain'],
          right: 1,
          why: 'Fitting the holes checks the mechanical interface only. Performance, noise and electrical interfaces can still change, so each is checked.',
        },
      },
      { say: 'The change control board, a CCB, decides. It is usually the chief engineer, quality, manufacturing and the project manager. Every decision is logged.' },
      {
        say: 'Cost of change rises fast as a product matures. A rule of thumb many teams cite: a fix costs roughly ten times more at each later stage.',
        board: {
          title: 'The rule of ten (a rough guide)',
          lines: [
            'Found in requirements: 1×',
            'Found in design: about 10×',
            'Found in testing: about 100×',
            'Found by customers: about 1,000×',
          ],
        },
      },
      { say: 'The factor is a rough guide, not a law. Some studies find less, some more. But every industry agrees on the direction.' },
      {
        solve: {
          title: 'The cost of finding it late',
          prompt: 'Using the rule of ten: a requirement error costs $200 to fix during requirements. It costs 10 times more in design, 10 times more again in testing, and 10 times more again in the field. What does it cost in the field?',
          answer: 200000,
          unit: 'dollars',
          accept: ['$200k', '200k'],
          hints: [
            'Design: 200 × 10 = 2,000. Testing: 2,000 × 10.',
            'Testing is 20,000. Field: 20,000 × 10.',
          ],
          solution: '200 × 10 = 2,000 (design); × 10 = 20,000 (testing); × 10 = 200,000 (field). Rough rule, but the shape is real.',
          after: 'The exact factor varies by industry. The lesson does not: catch it early, and a change found late deserves a careful board.',
        },
      },
      {
        lab: {
          title: 'Re-verifying the new fan in the chamber',
          at: 1,
          intro: 'Come over to the reverberation chamber. The CCB approved the new fan on one condition: we re-verify noise before release.',
          steps: [
            {
              do: 'Read the affected requirement',
              see: 'REQ-031: "The amplifier shall produce no more than 30 dBA of fan noise at 1 m, at full load, 25 °C room." The old fan measured 27 dBA.',
            },
            {
              do: 'Run the amplifier at full load in the chamber',
              see: 'Teo sets the room to 25 °C and runs a full-load test signal into a dummy load. After 20 minutes the fan settles at its working speed.',
            },
            {
              do: 'Read the sound level meter',
              ask: 'The meter shows 29 dBA at 1 m. What is the result?',
              replies: ['Pass, with 1 dB of margin', 'Fail, because it is louder than before', 'No result until customers listen'],
              right: 0,
              why: 'The limit is 30 dBA and it measured 29, so it passes. The thin margin is worth noting in the record so nobody adds noise later.',
            },
            {
              do: 'Check the temperature log',
              see: 'The heat sink reads 71 °C. Its limit, REQ-022, is 80 °C. The old fan held 64 °C. Less airflow, but still within the requirement.',
            },
            {
              do: 'Decide what to rerun',
              ask: 'Which other test must also be rerun?',
              replies: ['Every test ever run on the product', 'Only the tests tied to what the fan touches, such as power draw', 'None at all'],
              right: 1,
              why: 'Rerun the tests traced to the touched requirements: noise, temperature and power. That is why traceability pays off.',
            },
          ],
          record: 'Write the one-line result you would put in the change record for the noise test, with the number and the limit.',
          after: 'Traceability told us exactly what to retest. Without it, you either rerun everything or guess.',
        },
      },
      { say: 'Then the record is updated: new part number, new baseline version, test results attached. Anyone can trace why the fan changed and what proved it.' },
      {
        check: {
          ask: 'An engineer swaps a resistor value on the drawings to fix a small bug, without a change request. What is the main danger?',
          replies: ['The drawing will look messy', 'Factories and other teams may build or test to a version that no longer matches', 'The resistor will cost more', 'None, if the fix works'],
          right: 1,
          why: 'An unrecorded change splits the truth: some people hold the old version. Even a good fix needs the record, so everyone builds the same thing.',
        },
      },
      {
        say: 'This is called configuration management. In software it is version control and pull requests; in hardware, part numbers and drawing revisions.',
        board: {
          title: 'Configuration management, by its tools',
          lines: [
            'Software: git, branches, pull requests, release tags',
            'Hardware: part numbers, drawing revisions (Rev A, B)',
            'Both: a change record and an approved baseline',
            'Common systems: PLM tools such as Teamcenter, Windchill',
          ],
        },
      },
      { say: 'Ethics again: a change board is where pressure shows up. "Just approve it, we ship Friday." Your job is to state the risk plainly, in writing.' },
      { pause: 'Questions? Change control sounds like paperwork. It is how a thousand people keep building the same machine.' },
      {
        explain: {
          ask: 'Explain to a new engineer why you cannot just edit an approved drawing to fix a small mistake.',
          look: ['baseline', 'change request', 'impact', 'version', 'record'],
          model: 'The approved drawing is a baseline that other teams and factories build to. A quiet edit means some of them hold the old version. A change request records what changed and why, an impact analysis finds what else it touches, and the new version is released so everyone moves together.',
        },
      },
    ],
    recap: [
      'An approved baseline is changed only through a change request, an impact analysis and a board decision.',
      'Traceability shows exactly which tests a change touches, so only those are rerun.',
      'Late changes cost far more; configuration management keeps everyone building the same version.',
    ],
    words: [
      { term: 'baseline', means: 'an approved version of requirements or design that changes only through formal control' },
      { term: 'change request', means: 'a formal proposal to alter a baseline, with its reason and impact' },
      { term: 'impact analysis', means: 'working out every requirement, part, interface, test, cost and date a change touches' },
      { term: 'change control board', means: 'the group that approves, rejects or defers changes to a baseline' },
      { term: 'configuration management', means: 'the discipline of knowing, controlling and recording which version of everything is current' },
      { term: 'regression testing', means: 'rerunning tests after a change to confirm nothing that worked before is now broken' },
    ],
    homework: {
      deed: 'Write a change request for a real change you want to make',
      how: 'Pick a change to something with a "baseline" in your life: a shared schedule, a group project plan, a household routine. Write a one-page change request: what and why, who and what it touches, cost in time or money, how you will check it worked, and a decision line. Show it to one person it affects and record their answer.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'emgt301-11',
    title: 'On the job: design reviews, risks and speaking up',
    minutes: 13,
    goals: [
      'Prepare for and take part in a preliminary or critical design review',
      'Keep a risk register with likelihood, impact and an owner',
      'Raise a safety concern clearly, as the professional codes require',
    ],
    steps: [
      {
        say: 'Today’s job: you are presenting at a critical design review for a medical cart’s powered lift. Ten reviewers, two hours, a real decision.',
        board: {
          title: 'On the Job: Reviews, Risks, Speaking Up',
          lines: [
            'PDR: is the approach sound?',
            'CDR: is the detailed design ready to build?',
            'Risk register: likelihood × impact, owner, plan',
            'Your duty: safety first, in writing',
          ],
        },
      },
      { say: 'Two big reviews are common. The preliminary design review, PDR, checks that the approach can work.' },
      { say: 'The critical design review, CDR, comes later and checks that the detailed design is ready to build and test.' },
      {
        say: 'A good review package answers reviewers’ questions before they ask. Here is what goes in.',
        board: {
          title: 'A CDR package',
          lines: [
            'Requirements and their status',
            'Design with analysis and test evidence',
            'Interfaces and how each was checked',
            'Open risks, with owners and plans',
            'Action items from the last review, closed or not',
          ],
        },
      },
      { say: 'Send it ahead, at least a few days. Reviewers who see it first in the room find the easy problems and miss the deep ones.' },
      {
        check: {
          ask: 'A reviewer raises a concern you cannot answer in the room. What should happen?',
          replies: ['Argue until the reviewer drops it', 'Record it as an action item with an owner and a due date', 'Promise to look later, and move on', 'Remove the slide'],
          right: 1,
          why: 'An action item with an owner and a date turns a worry into tracked work. "We will look later" is how concerns vanish.',
        },
      },
      { say: 'Reviews also look at risks: things that might go wrong but have not yet. Teams track them in a risk register, a table updated every week.' },
      {
        say: 'Each risk gets a score: likelihood times impact, each on a scale of 1 to 5. High scores get attention first.',
        board: {
          title: 'A risk register row',
          lines: [
            'If the lift motor overheats in long use, then the cart stops',
            'Likelihood 3, impact 4, score 12',
            'Plan: thermal test at 2× duty cycle by March 10',
            'Owner: J. Park. Status: open',
          ],
        },
      },
      { say: 'Write a risk as "if this, then that." It names the cause and the effect, so the plan can attack the cause. "Motor might be bad" helps no one.' },
      {
        solve: {
          title: 'Expected cost of a risk',
          prompt: 'A supplier delay has a 20% chance of happening. If it happens it costs $45,000 in rework and overtime. A second-source contract that removes most of the risk costs $6,000. What is the expected cost of the risk, in dollars, before acting?',
          answer: 9000,
          unit: 'dollars',
          hints: [
            'Expected cost = probability × cost.',
            '0.20 × 45,000.',
          ],
          solution: 'Expected cost = 0.20 × $45,000 = $9,000. The $6,000 contract costs less than the expected loss it removes, so it is worth considering.',
          after: 'Nine thousand. A rough number, but it turns "we should worry" into a decision a manager can make.',
        },
      },
      {
        check: {
          ask: 'Which risk statement is most useful?',
          replies: ['The software is risky', 'If the vendor misses the March delivery, then integration slips two weeks', 'Things could go wrong with testing', 'There is a risk of risk'],
          right: 1,
          why: 'It names a cause, an effect and a date, so the team can plan around the cause and watch for it.',
        },
      },
      { say: 'Now the hard part. Say your thermal test shows the motor running hotter than the analysis predicted, and the schedule says ship next month.' },
      {
        say: 'Professional codes are clear. The NSPE Code of Ethics puts it first: engineers shall hold paramount the safety, health and welfare of the public.',
        board: {
          title: 'Raising a concern',
          lines: [
            'State the facts and the data, not a feeling',
            'Say what could happen and to whom',
            'Recommend an action',
            'Put it in writing to the right person',
            'If ignored, go up the chain the company sets out',
          ],
        },
      },
      { say: 'The 1986 Challenger loss is the case every engineer learns. Engineers warned that cold would harm the O-ring seals. The launch went ahead.' },
      { say: 'You do not need to be sure to speak. You need data and a clear ask: "We see 12 °C above prediction. I recommend we hold until the 2× test is done."' },
      { pause: 'Questions? Speaking up in a review is a skill. It gets easier with practice and with facts in hand.' },
      {
        note: {
          prompt: 'Write the two-sentence message you would send if your test showed a safety problem and the schedule was tight. Facts first, then your ask.',
          example: 'The lift motor reached 92 °C in today’s test, 12 °C above our analysis and 7 °C over its rating. I recommend we hold release until the 2× duty test is complete.',
        },
      },
    ],
    recap: [
      'PDR checks the approach and CDR checks that the design is ready to build; send the package ahead.',
      'Open questions become action items, and risks go in a register as "if, then" with likelihood, impact, owner and plan.',
      'Engineers hold public safety paramount: raise concerns with data, a clear ask, and in writing.',
    ],
    words: [
      { term: 'PDR', means: 'preliminary design review: checks that the chosen approach can meet the requirements' },
      { term: 'CDR', means: 'critical design review: checks that the detailed design is ready to build and test' },
      { term: 'action item', means: 'a task from a meeting with a named owner and a due date' },
      { term: 'risk register', means: 'a table of risks with their likelihood, impact, owner, plan and status' },
      { term: 'expected cost', means: 'the chance of an event times what it would cost, used to compare risks' },
      { term: 'paramount', means: 'above everything else; in engineering codes, public safety comes first' },
    ],
    homework: {
      deed: 'Start a five-risk register for something you are working on',
      how: 'Choose a real project: a class, a job search, an event you are planning. In a spreadsheet, list five risks as "If …, then …". Score likelihood and impact 1–5, multiply, and sort by score. For the top two, write a plan, an owner (you, if solo) and a date. Read the NSPE Code of Ethics’ first canon and note one sentence from it.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'emgt301-12',
    title: 'On the job: status reports and the stage-gate pitch',
    minutes: 13,
    goals: [
      'Measure progress with earned value instead of hours spent',
      'Write a short status report a manager can act on',
      'Pitch a gate decision with the evidence a board expects',
    ],
    steps: [
      {
        say: 'Last job of the unit: your director asks, "Where are we, and should we go to production?" You answer in a status report and a gate pitch.',
        board: {
          title: 'On the Job: Status and the Gate Pitch',
          lines: [
            'Progress by value earned, not hours spent',
            'Status: green, amber, red, with reasons',
            'Lead with the decision you need',
            'Evidence: requirements, tests, risks, cost',
          ],
        },
      },
      { say: '"We have spent 80% of the budget" says nothing about progress. You might be 40% done. Teams measure progress by work finished, called earned value.' },
      {
        say: 'Three numbers do most of the work. All three are in money, so they can be compared directly.',
        board: {
          title: 'Earned value, in three numbers',
          lines: [
            'PV: value of the work planned by today',
            'EV: value of the work actually finished',
            'AC: what that finished work actually cost',
            'SPI = EV ÷ PV  (under 1: behind schedule)',
            'CPI = EV ÷ AC  (under 1: over budget)',
          ],
        },
      },
      { say: 'Say the plan called for $200,000 of work by today. You finished work worth $170,000. That work cost $190,000. Let us read the schedule first.' },
      {
        solve: {
          title: 'Schedule performance index',
          prompt: 'Planned value PV = $200,000. Earned value EV = $170,000. Actual cost AC = $190,000. What is the schedule performance index, SPI = EV ÷ PV? (Two decimal places.)',
          answer: 0.85,
          tolerance: 0.005,
          hints: [
            'SPI uses earned value and planned value only.',
            '170,000 ÷ 200,000.',
          ],
          solution: 'SPI = 170,000 ÷ 200,000 = 0.85. For every dollar of work planned by today, the team has finished 85 cents’ worth: behind schedule.',
          after: 'And CPI = 170,000 ÷ 190,000 ≈ 0.89: over budget too. Both under 1. That is an amber, at least.',
        },
      },
      {
        check: {
          ask: 'A project has SPI 1.05 and CPI 0.82. What does that tell you?',
          replies: ['Ahead of schedule and under budget', 'Slightly ahead of schedule but over budget', 'Behind schedule and over budget', 'Behind schedule but under budget'],
          right: 1,
          why: 'SPI over 1 means more work done than planned by now. CPI under 1 means that work cost more than its value. Speed is being bought with money.',
        },
      },
      { say: 'Note that the two can disagree. Fast but expensive, or slow but cheap. Report both, or the reader will guess the wrong one.' },
      { say: 'Systems teams add their own progress measures: requirements verified out of total, open defects, and risks closed. Report those too.' },
      {
        say: 'A status report should fit on one screen. A manager reads the top and decides whether to read on. Put the most important thing first.',
        board: {
          title: 'A one-screen status report',
          lines: [
            'Overall: amber. One line why',
            'Since last week: what got done',
            'Numbers: SPI, CPI, tests passed of total',
            'Top risks and what you are doing',
            'What you need from the reader, by when',
          ],
        },
      },
      { say: 'Green means on track. Amber means a problem the team can fix itself. Red means you need help from above.' },
      { say: 'Never color a red project green to avoid a hard meeting. A watermelon project, green outside and red inside, always comes out at the worst time.' },
      {
        check: {
          ask: 'Your project needs a budget increase the team cannot approve itself. What color is it?',
          replies: ['Green, to keep calm', 'Red, because you need help from above', 'Amber, because amber sounds better', 'No color until it is fixed'],
          right: 1,
          why: 'Red means the team cannot fix it alone. Saying so early gives the people above you time to help while help is cheap.',
        },
      },
      {
        code: {
          title: 'A status email your director can act on',
          kind: 'write',
          prompt: 'Write a short status email to your director. Start with the overall status (amber), give SPI 0.85 and CPI 0.89, name the main cause, and end with one clear ask and a date.',
          starter: 'Hi Dana,\n\nThings are going okay mostly. We have been very busy and the team is working hard on lots of stuff.\n\nThanks',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Gives the overall status as amber', uses: '\\bamber\\b', flags: 'i' },
            { name: 'Gives SPI 0.85', uses: 'SPI[^0-9]{0,15}0\\.85' },
            { name: 'Gives CPI 0.89', uses: 'CPI[^0-9]{0,15}0\\.89' },
            { name: 'Asks for something clearly', uses: '\\b(I need|I am asking|please approve|could you|can you|I request|we need)\\b', flags: 'i' },
            { name: 'Names a date or day for the ask', uses: '\\b(by|before) (Monday|Tuesday|Wednesday|Thursday|Friday|[A-Z][a-z]+ \\d{1,2}|the \\d|end of)', flags: '' },
            { name: 'Drops the vague filler ("going okay", "lots of stuff")', lacks: 'going okay|lots of stuff', flags: 'i' },
          ],
          hints: [
            'Lead with one line: "Status: amber. We are behind schedule and slightly over budget."',
            'Then the numbers and the cause: "SPI is 0.85 and CPI is 0.89, mostly because the lift motor supplier delivered three weeks late."',
            'End with the ask: "I need approval to pay for weekend testing, up to $8,000, by Friday so we can recover two weeks."',
          ],
          solution: 'Hi Dana,\n\nStatus: amber. We are behind schedule and slightly over budget, and the team can recover with one decision from you.\n\nSPI is 0.85 and CPI is 0.89. The main cause is the lift motor supplier, who delivered three weeks late, so integration testing started late. Verification is at 41 of 60 requirements passed, and no safety risks are open.\n\nI need your approval for weekend lab time, up to $8,000, by Friday. With it we expect to recover two of the three weeks before the production gate.\n\nThanks,\nSam',
          review: 'Look for the status in the first line, both indexes with the right values, a named cause rather than vague effort, and one specific ask with a date.',
          after: 'That email can be read in thirty seconds and acted on in one. That is the standard.',
        },
      },
      { say: 'The gate pitch is the same idea, longer. Open with the decision you want. Then the evidence, in the order the board will ask for it.' },
      {
        say: 'Evidence comes in the order the board asks for it. Then repeat the ask at the end, in the same words.',
        board: {
          title: 'The gate pitch',
          lines: [
            'The decision you want, first',
            'Requirements verified, and validation with users',
            'Risks open, and their plans',
            'Cost and time to finish',
            'Readiness to build, then the ask again',
          ],
        },
      },
      { say: 'Rehearse it once with a colleague who plays the skeptic. Every question they ask is a slide you should add, or a line you should cut.' },
      { pause: 'Questions? Writing status well is how engineers earn trust with people who will never read the drawings.' },
      {
        explain: {
          ask: 'Explain why "we have spent 80% of the budget" is not a measure of progress, and what you would report instead.',
          look: ['earned value', 'planned', 'finished', 'SPI', 'CPI'],
          model: 'Spending shows what went out, not what got done. Earned value counts the planned value of work actually finished. Comparing it with planned value gives SPI for schedule, and with actual cost gives CPI for budget, so the reader sees both.',
        },
      },
    ],
    recap: [
      'Measure progress with earned value: SPI = EV ÷ PV for schedule and CPI = EV ÷ AC for cost; under 1 is trouble.',
      'A status report fits one screen: overall color and why, numbers, top risks, and a clear ask with a date.',
      'A gate pitch opens with the decision wanted and backs it with verification, validation, risk, cost and readiness.',
    ],
    words: [
      { term: 'earned value', means: 'the planned value of the work actually finished so far' },
      { term: 'planned value', means: 'the value of the work the schedule says should be done by now' },
      { term: 'SPI', means: 'schedule performance index: earned value divided by planned value' },
      { term: 'CPI', means: 'cost performance index: earned value divided by actual cost' },
      { term: 'RAG status', means: 'a red, amber or green rating of a project, each with an agreed meaning' },
    ],
    homework: {
      deed: 'Send a one-screen status update on a real project of yours',
      how: 'Pick a real project with someone who cares about it: a group assignment, a club event, work. Write a status update under 150 words: a color and why in the first line, what got done, one or two numbers, your top risk, and one clear ask with a date. Send it to that person and save a copy.',
    },
  },

  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'emgt301-13',
    title: 'Your project: needs, requirements and a plan',
    minutes: 13,
    goals: [
      'Choose a small, real product to design or improve in your own life',
      'Write its needs, boundary and five to eight testable requirements',
      'Lay out its stages, gates and critical path on one page',
    ],
    steps: [
      {
        say: 'For four lessons you run one real project, start to finish, the way a systems team would. Today you choose it and plan it.',
        board: {
          title: 'Your Project: Needs, Requirements, Plan',
          lines: [
            '13 Plan it   14 Design and build it',
            '15 Verify, validate, improve   16 Finish and show it',
            'Small, real, yours, and safe',
            'Done in about four short work sessions',
          ],
        },
      },
      {
        say: 'Pick something you can really build or improve with what you have. Here are good sizes. Notice none needs power tools or wiring.',
        board: {
          title: 'Good project sizes',
          lines: [
            'A desk or study station that fits how you work',
            'A charging and drop spot by the door for a household',
            'A self-watering setup for houseplants',
            'A spreadsheet tool that tracks a budget or a habit',
            'A packing system for a trip or a commute bag',
          ],
        },
      },
      { say: 'Avoid anything with mains electricity, gas, heights, heavy lifting or sharp tools you have not been trained on. Those projects need a pro.' },
      { say: 'Choose one with a real user besides you if you can: a roommate, a parent, a friend. Validation needs someone who is not the designer.' },
      {
        check: {
          ask: 'Which is the best first project for this unit?',
          replies: ['Rewiring a ceiling light to add a motion sensor', 'A plant-watering setup for a friend who travels', 'Designing a new car engine', 'Building a treehouse alone'],
          right: 1,
          why: 'It is small, safe, has a real user, and every requirement can be checked at home. The others need training, permits or far more time.',
        },
      },
      { say: 'I will use one example all four lessons: a self-watering setup for a friend’s three houseplants while she is away for ten days.' },
      {
        say: 'First, the boundary. Inside is what you design. Outside is what you must live with. Everything crossing the line is an interface.',
        board: {
          title: 'The boundary: plant waterer',
          lines: [
            'Inside: reservoir, wicks or spikes, the stand',
            'Outside: the plants, the shelf, the room, Maya',
            'Interfaces: water into soil, stand onto shelf',
            'Maya refills and checks it: a human interface',
          ],
        },
      },
      { say: 'The plants are outside because you cannot redesign a fern. You can only learn what it needs, and design around it.' },
      { say: 'Next, needs, in her words. "Don’t let my plants die while I’m gone." "Don’t flood the shelf." "It can’t look like a science project."' },
      {
        say: 'Then requirements, the lesson-five way: a number, a unit, a condition, and a way to check each.',
        board: {
          title: 'Example requirements',
          lines: [
            'R1 Soil stays moist (finger test) for 10 days, room temp',
            'R2 No water on the shelf after 10 days (inspection)',
            'R3 Reservoir holds at least 2 L (test: measure)',
            'R4 Fits a 60 × 25 cm shelf (inspection: measure)',
            'R5 Costs under $25 in parts (analysis: receipts)',
          ],
        },
      },
      { say: 'Five to eight is right for a project this size. More than that and you will spend your week writing instead of building.' },
      {
        check: {
          ask: 'Her need is "It can’t look like a science project." Which requirement captures it best?',
          replies: ['The setup shall be pretty', 'Three of three people shown a photo shall say it looks fine in a living room', 'The setup shall use nice colors', 'This need cannot be a requirement'],
          right: 1,
          why: 'Looks can be tested by asking people a set question. It is a validation-style check, but it is still a number with a condition.',
        },
      },
      { say: 'Now the plan. Your stages are the four lessons. Put a gate at the end of each: a real check you must pass before moving on.' },
      { say: 'A gate can be simple. After this lesson: "My user agrees the needs are hers." After the next: "Version 1 holds water for a day."' },
      { say: 'List your tasks with how long each takes and what each waits for. Then find the critical path, as you did in lesson four.' },
      {
        solve: {
          title: 'The project’s critical path',
          prompt: 'Tasks, in days: buy parts (2), measure the shelf (1, can start now), build the stand (2, after both buy and measure), make the wicks (1, after buy), test for 3 days (3, after stand and wicks). What is the shortest number of days to finish?',
          answer: 7,
          unit: 'days',
          hints: [
            'Stand waits for buy (2) and measure (1); it can start on day 2 and ends day 4. Wicks end on day 3.',
            'Testing waits for the later of stand (day 4) and wicks (day 3). Add 3 days to day 4.',
          ],
          solution: 'Buy ends day 2; measure ends day 1. Stand starts after the later, day 2, and ends day 4. Wicks end day 3. Test starts after day 4 and ends day 7. Critical path: buy, stand, test = 2 + 2 + 3 = 7 days.',
          after: 'Seven days, and she leaves in ten. Three days of slack. Protect the parts order: it is on the critical path.',
        },
      },
      { pause: 'Questions? If you cannot pick a project, tell me two things that annoy you every week. One of them is a project.' },
      {
        note: {
          prompt: 'Write your project in one sentence: what it is, who it is for, and the one need that matters most.',
          example: 'A self-watering setup for Maya’s three plants so they stay healthy for her ten-day trip without water on her shelf.',
        },
      },
    ],
    recap: [
      'Pick a small, safe, real project with a user besides you; anything needing licensed or dangerous work goes to a pro.',
      'Draw its boundary, write needs in the user’s words and five to eight testable requirements with check methods.',
      'Plan it as four stages with a gate after each, and find the critical path so you know which task to protect.',
    ],
    words: [
      { term: 'project charter', means: 'a short page naming a project’s purpose, user, scope and success measures' },
      { term: 'scope creep', means: 'a project slowly growing beyond what was agreed, usually without more time or money' },
      { term: 'success criteria', means: 'the measurable results that will show the project worked' },
      { term: 'gate criteria', means: 'the evidence needed to pass from one stage of a project to the next' },
    ],
    homework: {
      deed: 'Write a one-page plan for your project: needs, requirements, path',
      how: 'Choose your project and its user. On one page or in a document, write: a one-sentence purpose; the boundary (inside, outside); three needs in the user’s words; five to eight requirements with a number, condition and check method; a task list with durations and what each waits for; and the critical path. Show the needs to your user and fix any they correct.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'emgt301-14',
    title: 'Your project: design options and the first build',
    minutes: 14,
    goals: [
      'Generate at least three design options and screen them against must-haves',
      'Pick one with a quick trade study and record why',
      'Build a first version and keep a simple build log',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you design and build. The trap is building your first idea. Engineers make themselves find three.',
        board: {
          title: 'Your Project: Design and First Build',
          lines: [
            'Functions first, then options',
            'At least three ways to do it',
            'Screen out must-have failures',
            'Score the rest, pick one, write why',
            'Build version 1 and log it',
          ],
        },
      },
      { say: 'Start from functions, as in lesson six. For the plants: store water, move water to the soil slowly, stop it overflowing, hold it all neatly.' },
      {
        say: 'For "move water slowly," here are three real options people use. Each is a different design.',
        board: {
          title: 'Three ways to move water to the soil',
          lines: [
            'A: cotton wicks from a jar beside each pot',
            'B: terracotta spikes on upturned bottles',
            'C: pots on a capillary mat fed from an open tray',
          ],
        },
      },
      { say: 'Screen first. R2 says no water on the shelf. Option C keeps an open tray of water, which can tip or overflow. Keep it only if a guard fixes that.' },
      {
        check: {
          ask: 'An option scores very well on cost and looks but cannot meet a must-have requirement. What do you do?',
          replies: ['Pick it anyway; the score is high', 'Screen it out, or change the design so it can meet the must-have', 'Lower the must-have', 'Average it with the others'],
          right: 1,
          why: 'Must-haves are gates. Either the option is changed until it passes, or it is dropped. A good score never buys back a failed requirement.',
        },
      },
      { say: 'Could a guard save option C? A deeper tray with a high lip might. Note it, but do not spend a day on it; you have two options that already pass.' },
      { say: 'Then score what is left, with weights you set before looking at results: water delivery 50, mess risk 30, cost 20. Score each 1 to 5.' },
      {
        solve: {
          title: 'Wicks or spikes?',
          prompt: 'Weights: delivery 0.5, mess risk 0.3, cost 0.2. Wicks score 4, 5, 4. Spikes score 4, 3, 3. What is the weighted total for the wicks? (One decimal place.)',
          answer: 4.3,
          tolerance: 0.01,
          hints: [
            'Wicks: 0.5 × 4 + 0.3 × 5 + 0.2 × 4.',
            '2.0 + 1.5 + 0.8.',
          ],
          solution: 'Wicks = 0.5 × 4 + 0.3 × 5 + 0.2 × 4 = 2.0 + 1.5 + 0.8 = 4.3. Spikes = 2.0 + 0.9 + 0.6 = 3.5. Wicks win clearly.',
          after: 'A gap of 0.8 is wide enough that a small change of weights will not flip it. Still, write one line saying you checked.',
        },
      },
      {
        say: 'Write a decision record of three or four lines: the options, the scores, the choice, and why. Future you will be glad of it.',
        board: {
          title: 'Decision record',
          lines: [
            'Options: wicks, spikes, capillary mat',
            'Screened: mat and tray (shelf flooding risk)',
            'Scores: wicks 4.3, spikes 3.5',
            'Chosen: wicks. Checked a 10-point weight shift: holds',
          ],
        },
      },
      {
        lab: {
          title: 'A design review at the project wall',
          at: 0,
          intro: 'Bring your sketch to the demonstration table. Bea reviews first builds every week. Let her look at the plant setup before you build.',
          steps: [
            {
              do: 'Pin the sketch and the requirement list side by side',
              see: 'Bea runs a finger down the list and touches each part of the sketch. R3, the 2 L reservoir, has no part drawn for it yet.',
            },
            {
              do: 'Answer her first question',
              ask: 'Bea asks, "Where does each requirement live in this design?" Why does she ask that first?',
              replies: ['To check every requirement is allocated to a part', 'To test your memory', 'Because the sketch is too small'],
              right: 0,
              why: 'Allocation, from lesson six. A requirement with no part carrying it will not be met by accident. Here, R3 needs a jar sized to hold 2 L.',
            },
            {
              do: 'Show the interface between jar and pot',
              see: 'You point at the wick. Bea asks how deep it sits in the soil and how high the jar stands. Water wicks better when the jar is level with or above the soil.',
            },
            {
              do: 'Agree the first build',
              ask: 'What should version 1 be?',
              replies: ['The full polished setup for all three plants', 'One plant, one wick, one jar, cheap and quick, to learn fast', 'Nothing until the design is perfect'],
              right: 1,
              why: 'A small, cheap first build answers the riskiest question, does the wick move enough water, before you spend on all three.',
            },
          ],
          record: 'Write the one requirement that had no part in your design, and what you added to carry it.',
          after: 'That is a design review in ten minutes. Bigger ones have more people, but the questions are the same.',
        },
      },
      { say: 'Build version 1 as the smallest thing that answers your biggest question. Engineers call it a prototype. It is meant to teach, not to impress.' },
      {
        say: 'Keep a build log as you go. It is your evidence later, and it is what turns a weekend into a portfolio piece.',
        board: {
          title: 'A build log entry',
          lines: [
            'Date and time',
            'What you built or changed',
            'What you measured (with numbers)',
            'Photo',
            'What surprised you, and what is next',
          ],
        },
      },
      { say: 'Keep it safe. Use the tools you already know. If a step needs something you have not used before, find a guide or someone trained first.' },
      {
        check: {
          ask: 'Your one-plant prototype leaks where the wick enters the jar lid. What is the right reaction?',
          replies: ['Hide it and build all three anyway', 'Log it, fix the lid seal, and retest before building the rest', 'Abandon the project', 'Switch to spikes without testing them'],
          right: 1,
          why: 'Finding that leak is exactly what the prototype is for. Log it, fix it while it is cheap, and retest before scaling up.',
        },
      },
      { say: 'Photograph each stage. A picture of a failed first try next to the final version is one of the strongest things a portfolio can show.' },
      { say: 'And watch for scope creep. "While I am at it, I will add a timer and lights." Write it on a later list. Finish the version you planned.' },
      { pause: 'Questions? If your first build fails today, good. That is a fact you did not have this morning.' },
      {
        explain: {
          ask: 'Explain why an engineer builds a small first version before the full design, and what it should answer.',
          look: ['prototype', 'risk', 'learn', 'cheap', 'question'],
          model: 'A small prototype answers the riskiest question first, cheaply and quickly, before money and time go into the full design. If it fails, you learn while changes are still easy. It should test the part you are least sure will work.',
        },
      },
    ],
    recap: [
      'Find at least three options from the functions, screen out any that fail a must-have, then score the rest.',
      'Record the decision in a few lines, and check every requirement is allocated to a part.',
      'Build the smallest prototype that answers the biggest question, keep a build log, and park new ideas for later.',
    ],
    words: [
      { term: 'prototype', means: 'an early, simple version built to learn whether an idea works' },
      { term: 'decision record', means: 'a short written note of the options, the choice and the reasons' },
      { term: 'build log', means: 'a dated record of what was built, changed and measured' },
      { term: 'concept generation', means: 'deliberately coming up with several different ways to meet the same functions' },
    ],
    homework: {
      deed: 'Pick a design with a trade study and build a first prototype',
      how: 'List your project’s functions. Sketch at least three options. Screen out any that fail a must-have, then score the rest on three weighted criteria and write a four-line decision record. Build the smallest version that tests your riskiest question, using only tools you know how to use safely. Log the date, what you built, a number you measured and a photo.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'emgt301-15',
    title: 'Your project: verify, validate, improve',
    minutes: 13,
    goals: [
      'Run your verification matrix and record every result honestly',
      'Validate with your real user and write down what they say',
      'Choose fixes by root cause and re-verify what they touch',
    ],
    steps: [
      {
        say: 'You have a working version. Today you prove it, both ways from lesson three: built right, and the right thing. Then you make it better.',
        board: {
          title: 'Your Project: Verify, Validate, Improve',
          lines: [
            'Verify: run each requirement’s check',
            'Validate: the real user, in real use',
            'Find root causes, not just symptoms',
            'Fix, then re-verify what the fix touches',
          ],
        },
      },
      { say: 'Open your verification matrix from lesson eight. Run each check under its stated conditions and write the actual number, not "ok".' },
      {
        say: 'Here is mine, after a 10-day test with one plant, then all three.',
        board: {
          title: 'Verification results',
          lines: [
            'R1 Moist 10 days: pass for 2 plants, FAIL for the fern (day 7)',
            'R2 No water on shelf: pass',
            'R3 Holds 2 L: pass, 2.2 L',
            'R4 Fits 60 × 25 cm: pass',
            'R5 Under $25: pass, $18.40',
          ],
        },
      },
      {
        solve: {
          title: 'Verification score',
          prompt: 'Your matrix has 8 requirements. Counting each requirement once, 6 pass, 1 fails and 1 has not been run yet. What percent of all requirements are verified as passing?',
          answer: 75,
          unit: '%',
          hints: [
            'Passing ÷ total requirements, then × 100.',
            '6 ÷ 8 = 0.75.',
          ],
          solution: '6 ÷ 8 = 0.75 = 75%. The one not yet run counts as not verified, not as a pass.',
          after: 'Seventy-five percent, honestly counted. A requirement not yet tested is never quietly counted as passed.',
        },
      },
      { say: 'Untested is not passed. If you ran out of time on a check, write "not run" and say when you will run it. Never fill the box with a guess.' },
      { say: 'Now a failure. The fern dried out on day 7. The symptom is dry soil. The fix is not "add more water" until you know why.' },
      {
        say: 'Ask why, five times if you need to. It is a real technique, the five whys, from manufacturing.',
        board: {
          title: 'Five whys: the fern',
          lines: [
            'Why dry? Its wick stopped carrying water on day 7',
            'Why? Its jar was empty',
            'Why? The fern drinks about twice what the others do',
            'Why did we miss it? All jars were sized the same',
            'Root cause: one size for plants with different needs',
          ],
        },
      },
      { say: 'Now the fix is clear and cheap: a bigger jar or two wicks for the fern. "Add more water" might have flooded the other two.' },
      {
        check: {
          ask: 'You fix the fern by giving it a larger jar. Which requirements must you re-verify?',
          replies: ['None; the fix is small', 'R1 for the fern, plus R3 and R4, because the jar’s size and the shelf fit may change', 'Only R5, the cost', 'Every requirement from scratch'],
          right: 1,
          why: 'Re-verify what the change touches, as in lesson ten. A bigger jar affects watering, capacity and fit, and maybe cost: check those.',
        },
      },
      { say: 'Then validate. Give it to your real user, or show it in use, and watch. Do not explain it first. Notice where they hesitate.' },
      { say: 'Ask open questions afterward: "What did you expect it to do? What would you change?" Write their words down, even when they sting.' },
      {
        check: {
          ask: 'Every requirement passes, but your friend says she would not use it because refilling the jars is fiddly. What do you have?',
          replies: ['A finished project', 'A validation finding: a real need you did not capture as a requirement', 'A verification failure', 'A user who is wrong'],
          right: 1,
          why: 'It meets the spec but not her real use. Add a requirement for easy refilling, change the design, and re-verify. That is the V working as meant.',
        },
      },
      {
        say: 'You will have more ideas than time. Rank fixes by how much they help the user against how much they cost, and do the top one or two.',
        board: {
          title: 'Ranking the fixes',
          lines: [
            'Bigger jar for the fern: high help, low cost: do',
            'Wide-mouth jars for easy refills: high help, low cost: do',
            'Matching stand in oak: low help, high cost: later',
            'Re-verify what each fix touches',
          ],
        },
      },
      { say: 'Fix one thing at a time and re-check between fixes. Change three things at once and you will not know which one helped.' },
      { say: 'Log every change: what, why, the result of the re-check. Next lesson those entries become the story you tell about this project.' },
      { pause: 'Questions? A failure found in your own test is a gift. One found by your user’s dead fern is a lesson nobody wanted.' },
      {
        note: {
          prompt: 'Write one five-whys chain for a problem in your own project, and the fix the root cause points to.',
          example: 'Why does the drawer stick? It rubs on the left. Why? The runner is lower there. Why? I measured from the uneven floor. Fix: measure from the top edge.',
        },
      },
    ],
    recap: [
      'Run every check in the matrix under its stated conditions and record real numbers; untested is not passed.',
      'Find root causes with the five whys, fix those, and re-verify everything the fix touches.',
      'Validate with the real user in real use; a need they reveal becomes a new requirement.',
    ],
    words: [
      { term: 'five whys', means: 'asking why repeatedly to move from a symptom to its root cause' },
      { term: 'root cause', means: 'the underlying reason a problem happened, which a fix must address' },
      { term: 'symptom', means: 'what you see go wrong, as opposed to why it went wrong' },
      { term: 'usability test', means: 'watching a real user try the product without help, to see where it confuses them' },
    ],
    homework: {
      deed: 'Verify every requirement, validate with your user, fix one cause',
      how: 'Run each check in your verification matrix and write the real result. Then hand your project to your user, watch without explaining, and write down what they said and where they hesitated. Pick the most important failure or finding, do a five-whys chain to its root cause, make one fix, and re-verify the requirements it touches. Log it all.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'emgt301-16',
    title: 'Your project: the final review and what comes next',
    minutes: 13,
    goals: [
      'Hold a final gate review of your own project with evidence',
      'Write a one-page case study and a résumé line with a number in it',
      'Choose what to learn next in systems engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the project the way real ones finish: a final review with evidence, a decision, and a record others can read.',
        board: {
          title: 'Your Project: Final Review and Next Steps',
          lines: [
            'The final gate: is it done, and did it work?',
            'A one-page case study',
            'Your résumé line and your interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Hold a short final review, even if the board is you and your user. Bring the matrix, the validation notes, the build log and the open items.' },
      { say: 'The decision is real: accept and hand over, accept with a named fix by a date, or not yet. Write it down with today’s date.' },
      {
        say: 'Then write the case study. One page. Hiring managers read these, and they read them fast.',
        board: {
          title: 'One-page case study',
          lines: [
            'Problem and user, in two sentences',
            'Requirements: the top three, with numbers',
            'Options considered and why you chose one',
            'Results: verification and what the user said',
            'What you changed, and what you would do next',
          ],
        },
      },
      { say: 'Keep it to one page. If it runs to two, cut the story of every step and keep the decisions and the numbers.' },
      { say: 'Lead with the problem, not the product. "Maya’s plants died every time she traveled" is a hook. "I built a wick waterer" is not.' },
      {
        check: {
          ask: 'Which case-study opening is strongest?',
          replies: ['I made a cool project with jars', 'Plants died on each trip; my $18 setup kept 3 alive for 10 days', 'This project was about watering', 'I learned a lot'],
          right: 1,
          why: 'It names the user, the problem, a cost and a measured result. A reader knows in one sentence why it mattered and that it worked.',
        },
      },
      {
        say: 'For a résumé, one line: an action verb, what you did, and a number for the result. Avoid "responsible for"; it says nothing about results.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: designed, led, verified, reduced',
            'What: the system and the method',
            'Result: a number',
            'e.g. Designed and verified a $18 plant-watering system',
            '  against 8 requirements; kept 3 plants healthy 10 days',
          ],
        },
      },
      {
        code: {
          title: 'Your project as a résumé line',
          kind: 'write',
          prompt: 'Rewrite the weak line below as one strong résumé line for your project (or the plant example). Start with an action verb and include at least one number for the result.',
          starter: 'Responsible for working on a project about plants and watering them.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Designed|Built|Led|Created|Developed|Verified|Planned|Reduced|Engineered|Delivered|Improved|Managed|Tested)\\b' },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Drops "responsible for"', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as "Designed" or "Built".',
            'Name the method too: requirements, a trade study, verification. Then give a result with a number.',
            'For example: "Designed and verified a $18 self-watering system against 8 requirements, keeping 3 plants healthy through a 10-day trip."',
          ],
          solution: 'Designed and verified a $18 self-watering system against 8 testable requirements, choosing it by trade study and keeping 3 houseplants healthy through a 10-day absence.',
          review: 'Look for an action verb first, the systems method named, and a measured result with real numbers rather than duties.',
          after: 'Short, specific and measured. That one line tells a recruiter you can plan, decide and prove a result.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Interviewers call it STAR. Keep it under two minutes.' },
      { say: 'Have one honest failure ready. "The fern dried out on day 7; five whys showed one jar size didn’t fit all plants." That shows judgment.' },
      { say: 'Be truthful about size. It was a home project. Calling it what it is, and showing real method and numbers, is far stronger than inflating it.' },
      {
        say: 'Where next? Systems engineering is a real career with real paths. Here are honest next steps.',
        board: {
          title: 'What to learn next',
          lines: [
            'INCOSE: the systems engineering society; its handbook',
            'INCOSE ASEP: an entry-level certification',
            'MBSE and SysML: modeling systems as linked diagrams',
            'Project management: PMI’s CAPM, then PMP',
            'Here: EMGT 302 (teams) and EMGT 303 (risk)',
          ],
        },
      },
      {
        check: {
          ask: 'You want to show a future employer you can do systems work before you have a job in it. What is the best evidence?',
          replies: ['A list of tools you have heard of', 'A finished project with requirements, a trade study, test results and a case study', 'A claim that you are detail-oriented', 'A certificate alone'],
          right: 1,
          why: 'Real work with real evidence is the strongest proof. Certificates help, but a documented project shows you can actually do it.',
        },
      },
      { say: 'Remember what this class was about: thousands of parts and hundreds of people agreeing on what done means, and proving they got there.' },
      { pause: 'Any last questions? About your project, the class, or where this leads. My door in the Echo Room stays open.' },
      {
        explain: {
          ask: 'Tell me your project in under a minute: the problem, what you did, the result with a number, and one thing you would change.',
          look: ['problem', 'requirements', 'result', 'user', 'change'],
          model: 'My friend’s plants died on every trip. I wrote 8 requirements with her, compared three watering designs by trade study and built wick jars for $18. All three plants stayed healthy for 10 days after one fix found by five whys. Next time I would size each jar to each plant from the start.',
        },
      },
    ],
    recap: [
      'Close with a final review: evidence, a recorded decision and any named open items.',
      'Write a one-page case study that leads with the problem, and a résumé line with an action verb and a number.',
      'Tell the project as a STAR story with one honest failure; next steps include INCOSE, ASEP, MBSE and EMGT 302 and 303.',
    ],
    words: [
      { term: 'case study', means: 'a short written account of a project: the problem, the method, the result and the lessons' },
      { term: 'STAR', means: 'a way to tell a work story: situation, task, action, result' },
      { term: 'INCOSE', means: 'the International Council on Systems Engineering, the field’s main professional society' },
      { term: 'MBSE', means: 'model-based systems engineering: keeping requirements and design in linked models instead of documents' },
      { term: 'SysML', means: 'a standard modeling language for describing systems, used in MBSE' },
    ],
    homework: {
      deed: 'Finish your project: final review, case study and résumé line',
      how: 'Hold a ten-minute final review with your user: go through the verification results and their feedback, and write a decision with today’s date. Write a one-page case study (problem, requirements, options, results, changes, next steps) with one photo. Write your résumé line. Practice telling the STAR story aloud in under two minutes, and record it on your phone.',
      link: 'https://www.incose.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which requirement is written best?',
    replies: ['The charger shall be fast.', 'The charger should use a modern chip.', 'The charger shall charge the battery from 0 to 80% in 45 minutes or less at 25 °C.', 'The charger shall be reliable and cheap.'],
    right: 2,
    why: 'It states an outcome with a number, a unit and a condition, so a test can settle it. The others are vague, name a solution, or bundle two needs.',
  },
  {
    ask: 'A team designing a drone says the radio link to the pilot\'s controller is outside the system. How should they treat it?',
    replies: ['Define it as an interface and specify what crosses it', 'Ignore it, because it is outside the boundary', 'Redesign the controller themselves', 'Delete the radio requirement'],
    right: 0,
    why: 'Things outside the boundary still touch it. Every crossing is an interface that needs a clear specification, such as frequency, message format and range.',
  },
  {
    ask: 'A requirement traces to no stakeholder need at all. What does that most likely mean?',
    replies: ['It is the most important requirement', 'It must be tested twice', 'It should be moved to a different team', 'It may be unneeded extra work, so question why it exists'],
    right: 3,
    why: 'Traceability works both ways. A requirement with no parent need may be gold plating, so confirm its purpose or remove it.',
  },
  {
    ask: 'A weight budget is 12 kg. Parts are 4.5, 3.2, 2.8 and 1.1 kg. What is the margin?',
    replies: ['1.4 kg', '0.4 kg', '2.4 kg', '3.2 kg'],
    right: 1,
    why: 'The parts add to 11.6 kg. Margin = 12 − 11.6 = 0.4 kg, about 3% of the limit, which is thin this early.',
  },
  {
    ask: 'Two teams build parts of one product at the same time without talking. Which document best prevents a mismatch where the parts join?',
    replies: ['The marketing plan', 'The lunch schedule', 'An interface control document', 'The org chart'],
    right: 2,
    why: 'An ICD fixes the physical, electrical and data agreements at the interface, so each team can build to it independently.',
  },
  {
    ask: 'In a trade study, option X scores cost 5, performance 2 and option Y scores cost 3, performance 4. Weights: cost 30, performance 70. Which wins?',
    replies: ['Y, with 3.70', 'X, with 2.90', 'They tie', 'X, with 3.50'],
    right: 0,
    why: 'X = (5×30 + 2×70) ÷ 100 = 2.90. Y = (3×30 + 4×70) ÷ 100 = 3.70. Heavy weight on performance favors Y.',
  },
  {
    ask: 'On the V model, which test is paired with the architecture design?',
    replies: ['Unit test', 'Acceptance test', 'Retirement review', 'Integration test'],
    right: 3,
    why: 'Architecture says how parts connect, and integration testing checks that the joined parts work together. Unit tests pair with detailed design.',
  },
  {
    ask: 'A bridge passes every test in its specification, but drivers refuse to use it because the lane feels too narrow. What failed?',
    replies: ['Verification', 'Validation', 'Unit testing', 'Nothing failed'],
    right: 1,
    why: 'It was built right against the document (verification passed), but it did not meet the real need in real use. That is a validation failure.',
  },
  {
    ask: 'Four tasks: A (2 wk) then B (5 wk), and A then C (3 wk), and D (1 wk) after both B and C. What is the shortest project length?',
    replies: ['8 weeks', '11 weeks', '6 weeks', '9 weeks'],
    right: 0,
    why: 'A-B-D = 2+5+1 = 8 weeks. A-C-D = 2+3+1 = 6 weeks. The longest chain, 8 weeks, is the critical path and the shortest possible finish.',
  },
  {
    ask: 'At a gate review the design is sound, but one open risk can be closed in a month. What decision fits best?',
    replies: ['Stop the project', 'Skip the review', 'Restart from the concept stage', 'Conditional go: close the risk by a named date'],
    right: 3,
    why: 'A conditional go lets work continue while the open item gets an owner and a date. Stopping or restarting would waste a sound design.',
  },
  {
    ask: 'A draft requirement reads: "The pump shall be quiet and shall use a stainless steel housing." What is wrong with it?',
    replies: ['Two requirements in one, a vague word, and a "how" instead of a "what"', 'It uses "shall"', 'It is too short', 'It names a material, which every requirement must do'],
    right: 0,
    why: 'Split it in two; give "quiet" a number, like dBA at 1 m; and state the need behind the steel, such as resisting corrosion, so design keeps its options.',
  },
  {
    ask: 'A battery is rated 3,000 mAh, but only 80% is usable. The device draws 400 mA. About how long does it run?',
    replies: ['7.5 hours', '6 hours', '4.8 hours', '12 hours'],
    right: 1,
    why: 'Usable charge = 3,000 × 0.8 = 2,400 mAh. 2,400 ÷ 400 = 6 hours.',
  },
  {
    ask: 'A product has 6 major parts. On an N-squared chart, how many pairs of parts must the team ask about for a possible interface?',
    replies: ['6', '36', '15', '30'],
    right: 2,
    why: 'Pairs = n(n − 1) ÷ 2 = 6 × 5 ÷ 2 = 15. Each pair may have an interface in one or both directions.',
  },
  {
    ask: 'A trade study’s winner flips when the weight on cost moves from 30% to 25%. What should the report say?',
    replies: ['Only the winner at 30%', 'That the study is invalid', 'That cost should be dropped as a criterion', 'That the result depends on the cost weight, with both outcomes shown'],
    right: 3,
    why: 'A sensitive result is still useful: it tells the decision maker which value judgment decides the choice. Hiding it would mislead.',
  },
  {
    ask: 'The requirement is "respond within 200 ms on at least 95% of taps." In 200 taps, 10 were late. What is the result?',
    replies: ['Pass: 95% on time', 'Fail: 90% on time', 'Fail: 10 were late', 'No result without more taps'],
    right: 0,
    why: '190 of 200 on time is exactly 95%, which meets "at least 95%". It passes, with no margin, which is worth noting in the report.',
  },
  {
    ask: 'A supplier discontinues a part in an approved, baselined design. What comes before the change control board decides?',
    replies: ['Ordering the new part in bulk', 'A change request with an impact analysis of what the new part touches', 'Editing the drawing quietly', 'Shipping without the part'],
    right: 1,
    why: 'The board decides on evidence: what changes, which requirements, interfaces and tests it touches, and its cost, schedule and risk.',
  },
  {
    ask: 'A risk has a 10% chance of happening and would cost $80,000 if it does. What is its expected cost?',
    replies: ['$800', '$80,000', '$8,000', '$72,000'],
    right: 2,
    why: 'Expected cost = probability × cost = 0.10 × $80,000 = $8,000. It lets you compare the risk with what a fix would cost.',
  },
  {
    ask: 'Planned value is $120,000 and earned value is $90,000. What is the SPI, and what does it mean?',
    replies: ['1.33, ahead of schedule', '0.75, under budget', '1.33, over budget', '0.75, behind schedule'],
    right: 3,
    why: 'SPI = EV ÷ PV = 90,000 ÷ 120,000 = 0.75. Under 1 means less work is done than planned by now: behind schedule.',
  },
  {
    ask: 'A part of your project keeps failing. Why use the five whys before choosing a fix?',
    replies: ['To find the root cause, so the fix stops the problem instead of hiding a symptom', 'To make the report longer', 'To decide who to blame', 'Because five tests are required'],
    right: 0,
    why: 'Fixing a symptom, like adding more water, can cause new problems. The chain of whys leads to the cause a fix must address.',
  },
  {
    ask: 'Every requirement passes its test, but a trial with the real user shows she finds it too awkward to use. What should you do?',
    replies: ['Ship it, since every test passed', 'Tell her she is using it wrong', 'Delete the requirements', 'Add a requirement for the need she revealed, change the design and re-verify'],
    right: 3,
    why: 'This is a validation finding: a real need the requirements missed. Capture it as a requirement, fix the design, and re-verify what changed.',
  },
];
