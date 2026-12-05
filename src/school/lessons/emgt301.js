// EMGT 301 — Systems Engineering & Product Development. Professor Marisol Quispe, the Echo Room, in the
// Proving Works. Four lessons and the final test; the shape is written at the top of ./index.js.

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
];
