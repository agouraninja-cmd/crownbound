// ME 305 — Capstone Design. Professor Aylin Demirtas, the Machine Shop (the
// Foundry). One design from a blank page to a design review: needs and
// requirements, concepts and a decision matrix, CAD, drawings and tolerances,
// hand analysis, FMEA and safety, prototype, test and presentation. The running
// example is a wall-mounted bike hanger. Its stations: 0 the demonstration
// table (cardboard concept models), 1 the lathe (Hollis and the micrometer),
// 2 the test bench (Priyanka's bars and bracket). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'me305-1',
    title: 'From a Need to Requirements and Concepts',
    minutes: 13,
    goals: [
      'Write a need as a problem statement that names no solution',
      'Turn needs into requirements with a number, a unit and a test',
      'Choose between concepts with a weighted decision matrix',
    ],
    steps: [
      {
        say: "Welcome to Capstone. I'm Professor Demirtas. This class has one assignment: take a need and turn it into a thing that works.",
        board: {
          title: 'ME 305 · Lesson 1: Need to concept',
          lines: [
            'A capstone is one whole design, start to finish',
            'Need → requirements → concepts → choose one',
            'Our running example: a wall-mounted bike hanger',
            'Four lessons: define, model, analyze, test',
          ],
        },
      },
      { say: 'Most projects go wrong at the start, not the end. The usual mistake is to begin designing before anyone knows what the problem is.' },
      { say: "Here is a customer: “I park two cars in my garage, and my bike is always in the way.” That is a need, not a design. It says nothing about hooks." },
      {
        say: 'A good problem statement says who has the problem, what they need, and why, without naming a solution.',
        board: {
          title: 'A problem statement',
          lines: [
            'Who: a homeowner with a two-car garage',
            'Needs: to store a bike off the floor',
            'Why: it blocks the cars and gets knocked over',
            'It does not say “hook”, “rack” or “rail”',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these states a problem and does NOT sneak in a solution?',
          replies: [
            'Use a ceiling pulley',
            'Mount a steel rail',
            'Bolt a hook to a stud',
            'A rider needs the bike stored off the floor',
          ],
          right: 3,
          why: 'The first three are solutions. Once you write one in, you stop looking at the others. The last one says only what the person needs.',
        },
      },
      { say: 'Ask who else cares. The rider. The person who installs it. The person who pays. Each has needs, and some of them pull against each other.' },
      {
        say: 'Now turn needs into requirements. A need is in the customer’s words. A requirement is a number you can check.',
        board: {
          title: 'Need → requirement',
          lines: [
            'Safe → no yielding at 150 lb (3 × a 50 lb bike)',
            'Easy → installs with a drill in under 20 min',
            'Cheap → cost under $8 each at 1,000 units',
            'Fits → studs are 16 in apart; hits two studs',
          ],
        },
      },
      { say: "A requirement has a number, a unit and a test. “Strong” is a wish. “No yielding at 150 pounds, tested by hanging 150 pounds” is a requirement." },
      {
        say: 'Mark each one a must or a want. Musts are pass-fail. Wants are what you trade off between concepts. And never name the solution inside a requirement.',
        board: {
          title: 'Musts and wants',
          lines: [
            'Must: pass or fail (holds 150 lb without yielding)',
            'Want: a trade-off (lighter, cheaper, nicer looking)',
            'Each one: a number, a unit, a test',
            'No solution words inside a requirement',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a usable requirement for the bike hanger?',
          replies: [
            'The hanger should be strong',
            'The hanger should feel solid and look nice',
            'Installs with a drill and a screwdriver in under 20 minutes',
            'The hanger should be easy to use',
          ],
          right: 2,
          why: 'Only the third has a number, a unit and an obvious test: time someone installing it. “Strong”, “nice” and “easy” are wishes until you give them numbers.',
        },
      },
      { say: "Only now make concepts. Generate many. Sketch ten bad ideas fast. Three or four will survive: a fixed hook, a vertical rail, a ceiling pulley hoist." },
      { say: 'Do not fall in love with the first idea. Teams that compare several concepts find better designs, and they can explain why they picked one.' },
      {
        say: 'To choose, use a decision matrix. List the criteria, weight them, score each concept from 1 to 5, and add up the weighted scores.',
        board: {
          title: 'Decision matrix (scores 1–5, best is 5)',
          lines: [
            'Weights: Strength 40% · Cost 30% · Install 20% · Looks 10%',
            'Hook: 4, 3, 5, 2 → 1.6 + 0.9 + 1.0 + 0.2 = 3.7',
            'Rail: 5, 2, 3, 4 → 2.0 + 0.6 + 0.6 + 0.4 = 3.6',
            'Highest total wins, if the weights are honest',
          ],
        },
      },
      { say: "Weights are judgment, so test them. If moving a weight a few points flips the winner, the concepts are tied. You need information, not arithmetic." },
      {
        check: {
          ask: 'Two concepts score 3.7 and 3.6 on a decision matrix. What is the most honest conclusion?',
          replies: [
            'The 3.7 wins; the matrix is exact',
            'They are too close to call, so check the weights and get more data',
            'Average the two concepts together',
            'Pick the cheapest one regardless',
          ],
          right: 1,
          why: 'Scores come from judgment calls, so a 0.1 gap is noise. Test how the weights change the result, and learn more about the close contenders.',
        },
      },
      {
        lab: {
          title: 'Handling three concept models',
          at: 0,
          intro: 'Come over to the demonstration table. Three cardboard-and-string models of the bike hanger are laid out, with a toy bike for each.',
          steps: [
            {
              do: 'Hang the toy bike on the hook model',
              see: 'It works, and it is simple. But the bike hangs by one wheel and swings, and its pedal bangs against the wall.',
            },
            {
              do: 'Slide the bike up the rail model',
              see: 'The rail is stiff and steady, but you need both hands and some height. The long rail is also the biggest piece, so it will cost the most.',
            },
            {
              do: 'Pull the pulley hoist’s rope',
              see: 'Two pulleys lift the bike easily, and a cleat holds the rope. But the hoist hangs from the ceiling, so it needs joists, and a rope can slip.',
            },
            {
              do: 'Review what you found',
              ask: 'The hook model swung the bike into the wall. What does that tell you about the requirements?',
              replies: [
                'We forgot one: keep the bike and the wall from touching',
                'Nothing; models are only toys',
                'We should drop the hook concept without discussion',
              ],
              right: 0,
              why: 'Handling a model shows needs nobody thought to write down. Add the requirement, then score the concepts against it.',
            },
          ],
          record: 'In your own words: what did handling a model show you that a sketch would not?',
          after: 'A cheap model finds a missing requirement while it still costs an afternoon, not a tooling bill.',
        },
      },
      {
        solve: {
          title: 'Score the pulley hoist',
          prompt: 'Weights: Strength 0.4, Cost 0.3, Install 0.2, Looks 0.1. The pulley hoist scores 3, 2, 2 and 4 on those criteria. What is its weighted total?',
          answer: 2.6,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its weight: 3 × 0.4, 2 × 0.3, 2 × 0.2, 4 × 0.1.',
            'That is 1.2 + 0.6 + 0.4 + 0.4. Add them.',
          ],
          solution: '3 × 0.4 = 1.2. 2 × 0.3 = 0.6. 2 × 0.2 = 0.4. 4 × 0.1 = 0.4. Total = 1.2 + 0.6 + 0.4 + 0.4 = 2.6.',
          after: '2.6 puts the hoist well behind the hook’s 3.7 and the rail’s 3.6. A gap that big is not noise.',
        },
      },
      {
        note: {
          prompt: 'Write a problem statement for something you wish existed. Who has the problem, what do they need, and why? Do not name a solution.',
          example: 'A student living in a dorm needs to dry laundry in a small room, because the shared dryers are always full.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a need, requirements and a chosen concept. Next time, we make it exact: CAD, drawings and tolerances.' },
    ],
    recap: [
      'Start with a problem statement that says who needs what and why, and names no solution.',
      'A requirement has a number, a unit and a test. Musts are pass-fail; wants are traded off.',
      'Generate many concepts before choosing, and handle cheap models early to find missing requirements.',
      'A weighted decision matrix helps you choose, but close scores mean a tie. Check the weights and gather data.',
    ],
    words: [
      { term: 'requirement', means: 'a measurable statement of what a design must do, with a number, a unit and a test' },
      { term: 'problem statement', means: 'who needs what and why, written without naming a solution' },
      { term: 'concept', means: 'a rough idea for how to meet the need, before any detail' },
      { term: 'decision matrix', means: 'a table that scores concepts against weighted criteria' },
      { term: 'stakeholder', means: 'anyone affected by a design: user, installer, buyer, maker' },
      { term: 'must / want', means: 'a pass-fail requirement versus one traded off between designs' },
    ],
    homework: {
      deed: 'Write requirements and a decision matrix for an everyday product',
      how: 'Pick something you could improve: a phone stand, a backpack strap, a dish rack. Write a problem statement in two sentences with no solution in it. Write five requirements, each with a number, a unit and a test. Sketch three concepts and score them on four weighted criteria whose weights add to 100%. Then change one weight by 10 points and note whether the winner changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'me305-2',
    title: 'Modeling It: CAD, Drawings and Tolerances',
    minutes: 14,
    goals: [
      'Describe how a parametric CAD model is built and edited',
      'Read the views, dimensions and tolerances on a drawing',
      'Calculate a worst-case tolerance stack and a clearance fit',
    ],
    steps: [
      {
        say: 'You have a concept. Now it has to become exact. Today the design leaves the whiteboard and becomes a model, a drawing and a set of tolerances.',
        board: {
          title: 'ME 305 · Lesson 2: Modeling it',
          lines: [
            'CAD: a part as exact numbers, not a picture',
            'Drawing: how the shop makes it',
            'Tolerance: how wrong it may be',
            'Fit: how two parts go together',
          ],
        },
      },
      { say: 'CAD means computer-aided design: a 3D model you can measure, weigh, check against its neighbors and send to a machine.' },
      { say: 'Most mechanical CAD today is parametric. Every feature is stored with its dimensions, so change a number and the part rebuilds.' },
      {
        say: 'Most parts are built the same way: sketch, constrain, make a feature, repeat, and then assemble.',
        board: {
          title: 'How a CAD part is built',
          lines: [
            '1. Sketch a profile on a plane',
            '2. Constrain it: dimensions and relations',
            '3. Extrude, revolve or cut: a feature',
            '4. Features stack in a tree; edit any one',
            '5. Assemble parts together with mates',
          ],
        },
      },
      { say: 'A fully constrained sketch cannot wander. Under-constrain it and a hole drifts when you edit something else. Beginners skip this and pay later.' },
      { say: 'Model the part the way it will be made. If you would drill a hole, make a hole feature with a diameter, not a circle drawn by eye.' },
      {
        check: {
          ask: 'In a parametric model, you change a bracket’s height from 100 mm to 120 mm. What do you expect?',
          replies: [
            'Every feature tied to that dimension updates',
            'You must redraw the whole sketch',
            'Nothing changes until you export',
            'Only the part’s mass changes',
          ],
          right: 0,
          why: 'That is the point of parametric CAD: dimensions and relations drive the shape, so one edit rebuilds the part. Check that nothing broke afterward.',
        },
      },
      { say: 'A drawing is how the model reaches the shop. In the U.S., a drawing’s dimensions and tolerances follow a standard called ASME Y14.5.' },
      {
        say: 'A drawing shows the part in views, with every size and its tolerance, and a title block that says what it is.',
        board: {
          title: 'Reading a drawing',
          lines: [
            'Views: front, top, right side (U.S.: third-angle)',
            'Dimensions: each size once, where the machinist looks',
            'Title block: part, material, scale, revision',
            'General note: ±0.1 mm unless stated',
            'Section and detail views show what is hidden',
          ],
        },
      },
      { say: 'Dimension each feature once. A missing dimension stops a job. A dimension given twice can contradict itself, and then the machinist has to guess.' },
      { say: "No part is made exactly. A tolerance says how far a size may drift and still be good. 25.00 plus or minus 0.05 means 24.95 to 25.05." },
      {
        say: 'Tighter is not better. Every bit you tighten means slower cuts, more inspection and more scrap.',
        board: {
          title: 'Tolerance',
          lines: [
            'Bilateral: 25.00 ± 0.05 → 24.95 to 25.05',
            'Limits: 25.05 (upper) and 24.95 (lower)',
            'Tighter tolerance → more machining → higher cost',
            'Rule: as loose as the function allows',
          ],
        },
      },
      { say: "Drawings also control shape and position: flatness, straightness, where a hole sits. That system is GD&T. Know the name; most shop drawings use it." },
      {
        say: 'When two parts meet, tolerances decide the fit. Clearance means a shaft slides in its hole. Interference means it must be pressed.',
        board: {
          title: 'Fits: a shaft in a hole',
          lines: [
            'Clearance = hole − shaft (positive: it slides)',
            'Min clearance = smallest hole − largest shaft',
            'Max clearance = largest hole − smallest shaft',
            'Hole 12.00 +0.05/−0, shaft 11.95 ± 0.02 (mm)',
            'Min: 12.00 − 11.97 = 0.03 · Max: 12.05 − 11.93 = 0.12',
          ],
        },
      },
      {
        check: {
          ask: 'A hole is 20.00 mm +0.03/−0. A shaft is 20.00 ± 0.02 mm. What can happen when you pair them at random?',
          replies: [
            'Every pair slides: clearance is always positive',
            'Some pairs are an interference fit, up to 0.02 mm tight',
            'Every pair is a press fit',
            'The shaft can never touch the hole',
          ],
          right: 1,
          why: 'Smallest hole 20.00 minus largest shaft 20.02 is −0.02: a tight fit. Largest hole 20.03 minus smallest shaft 19.98 is 0.05 loose. The same parts give both: a transition fit.',
        },
      },
      { say: 'Tolerances also add along a chain of parts. The worst-case stack adds every tolerance. Three parts end to end, ±0.05, ±0.10 and ±0.05, give ±0.20.' },
      {
        say: 'Add the nominal sizes for the total, add the tolerances for the spread.',
        board: {
          title: 'Worst-case stack-up',
          lines: [
            'In a line: A 10.00 ± 0.05 · B 20.00 ± 0.10 · C 15.00 ± 0.05',
            'Nominal total: 10 + 20 + 15 = 45.00',
            'Worst-case tolerance: 0.05 + 0.10 + 0.05 = ± 0.20',
            'The total length ranges from 44.80 to 45.20',
          ],
        },
      },
      { say: 'There are statistical stacks too, which add the tolerances in a root-sum-square. They are less pessimistic. But worst case is the safe place to start.' },
      {
        lab: {
          title: 'Does the pin fit the hole?',
          at: 1,
          intro: 'Come over to the lathe. Hollis has made pins and a plate for a pivot. The drawing’s limits are chalked up: hole 12.00 to 12.05, pin 11.93 to 11.97.',
          steps: [
            {
              do: 'Try the loosest pair: smallest pin, biggest hole',
              ask: 'Hollis sets an 11.93 pin in a 12.05 hole. How big is the gap, and is that the most play the drawing allows?',
              replies: [
                '0.12 mm, the most play the drawing allows',
                '0.03 mm, the most play the drawing allows',
                '0.12 mm, the least play the drawing allows',
              ],
              right: 0,
              why: '12.05 − 11.93 = 0.12 mm. A smallest pin in the largest hole is the loosest the drawing can ever produce.',
            },
            {
              do: 'Try the tightest pair: biggest pin, smallest hole',
              see: 'An 11.97 pin goes into a 12.00 hole with a drop of oil. The gap is 0.03 mm: snug, but the pin turns by hand. That is the minimum clearance.',
            },
            {
              do: 'Measure another pin from that morning’s batch',
              see: 'The micrometer reads 11.99 mm. The pin still slides into the 12.00 hole, with a gap of only 0.01 mm.',
            },
            {
              do: 'Judge that pin',
              ask: 'That pin reads 11.99 and slides into the hole. Does it pass inspection?',
              replies: [
                'Yes: it fits, so it is good',
                'No: it is over the drawing’s upper limit of 11.97',
                'Yes: 11.99 is under the hole’s 12.00',
              ],
              right: 1,
              why: 'Hollis tags it red. Inspection checks the drawing’s limits, not whether it fits one hole. Over 11.97, a pin can leave less than the 0.03 mm clearance the design needs.',
            },
          ],
          record: 'In your own words: why check a part against the drawing’s limits instead of just trying it in a hole?',
          after: 'A tolerance is a promise to every other part. Hollis keeps it on every cut. Metal doesn’t grow back.',
        },
      },
      {
        solve: {
          title: 'Four parts in a stack',
          prompt: 'Four parts sit end to end: 8.00 ± 0.02, 12.00 ± 0.04, 20.00 ± 0.05 and 5.00 ± 0.03 (all mm). What is the longest the stack can be, worst case?',
          answer: 45.14,
          tolerance: 0.005,
          unit: 'mm',
          hints: [
            'Add the nominal sizes: 8 + 12 + 20 + 5.',
            'Add the tolerances: 0.02 + 0.04 + 0.05 + 0.03. The longest stack is the nominal plus that.',
          ],
          solution: 'Nominal: 8 + 12 + 20 + 5 = 45.00. Tolerances: 0.02 + 0.04 + 0.05 + 0.03 = 0.14. Longest = 45.00 + 0.14 = 45.14 mm.',
          after: 'Four small tolerances made one big one. That is why a stack gets checked before anything is cut.',
        },
      },
      {
        solve: {
          title: 'Will the shaft always slide?',
          prompt: 'A hole is 30.00 mm +0.04/−0. A shaft is 29.95 ± 0.01 mm. What is the minimum clearance? (Smallest hole minus largest shaft.)',
          answer: 0.04,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'The smallest hole is 30.00. The largest shaft is 29.95 + 0.01.',
            '30.00 − 29.96 = ?',
          ],
          solution: 'Smallest hole = 30.00. Largest shaft = 29.95 + 0.01 = 29.96. Minimum clearance = 30.00 − 29.96 = 0.04 mm. It always slides.',
          after: 'Positive in the worst case, so every pair will go together.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do tighter tolerances cost more, and how should a designer pick a tolerance?',
          look: ['cost', 'machining', 'function', 'inspection', 'loose'],
          model: 'Tight tolerances need slower machining, better machines, more inspection and more scrapped parts. A designer should pick the loosest tolerance that still lets the part work, and tighten only where the function demands it.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the design is exact: a model, a drawing, a set of fits. Next time we ask the hard question. What could go wrong?' },
    ],
    recap: [
      'Parametric CAD builds a part from sketches and features whose dimensions drive the shape. Edit a number and it rebuilds.',
      'A drawing gives views, one dimension per feature, a tolerance and a title block. U.S. drawings use third-angle projection.',
      'A tolerance is how far a size may drift. Tighter costs more, so use the loosest that works.',
      'Worst-case stack: add the nominals, add the tolerances. Clearance = smallest hole − largest shaft (and largest minus smallest for the max).',
    ],
    words: [
      { term: 'parametric', means: 'a CAD model whose dimensions drive its shape and can be edited' },
      { term: 'constraint', means: 'a dimension or relation that fixes a sketch’s geometry' },
      { term: 'tolerance', means: 'the allowed variation of a size from its nominal value' },
      { term: 'clearance fit', means: 'a fit where the shaft is always smaller than the hole' },
      { term: 'interference fit', means: 'a fit where the shaft is larger than the hole, so it is pressed in' },
      { term: 'stack-up', means: 'the combined tolerance of parts in a chain' },
      { term: 'GD&T', means: 'geometric dimensioning and tolerancing; controls form, orientation and location' },
    ],
    homework: {
      deed: 'Model a plate in free CAD and put a drawing on it',
      how: 'Sign up for a free CAD account (Onshape’s free plan works in a browser). Model a plate 100 mm by 50 mm by 6 mm with four 6 mm holes, 10 mm in from each corner. Fully constrain the sketch. Then make a drawing with a front and a top view, dimension each feature once, and tolerance one hole at ±0.1 mm. Change the plate’s length to 120 mm and watch the model rebuild.',
      link: 'https://www.onshape.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'me305-3',
    title: 'What Could Go Wrong: Analysis, FMEA and Safety',
    minutes: 14,
    goals: [
      'Check a bracket with a hand calculation of bending stress and factor of safety',
      'Rate a failure mode with severity, occurrence and detection',
      'Apply the hierarchy of controls to make a design safer',
    ],
    steps: [
      {
        say: 'Priyanka said it at the test bench: “The math said 900 pounds.” Math is how we decide before we build. Being wrong on paper is cheap.',
        board: {
          title: 'ME 305 · Lesson 3: What could go wrong',
          lines: [
            'Analysis: will it hold?',
            'FMEA: how could it fail, and how bad is it?',
            'Safety: design the danger out',
            'The bike hanger’s arm, by hand',
          ],
        },
      },
      { say: 'Take the hook’s arm as a cantilever: fixed at the wall, loaded at the free end. The wall end feels the biggest bending moment: force times distance.' },
      {
        say: 'Bending stress comes from the moment, the shape of the section, and how far a point is from the center line.',
        board: {
          title: 'Bending stress in a cantilever',
          lines: [
            'Moment at the wall: M = F × L',
            'Stress: σ = M·c ÷ I',
            'Rectangle, b wide, h tall: I = b·h³ ÷ 12 · c = h ÷ 2',
            'Example: a 50 lb bike at 9 in, bar 0.25 wide × 1.00 tall (in)',
            'M = 450 lb·in · I = 0.0208 in⁴ · σ = 10,800 psi',
          ],
        },
      },
      { say: "Watch the orientation: h is the side along the load. Laid flat, this bar is 16 times less stiff and its stress is 4 times higher." },
      { say: "Compare the stress with the yield strength. Common structural steel, A36, yields at about 36,000 psi. The ratio is the factor of safety." },
      {
        say: 'The factor of safety is how many times stronger the part is than the load demands. Lesson one’s 150 lb on a 50 lb bike is a factor of 3.',
        board: {
          title: 'Factor of safety',
          lines: [
            'Factor of safety = yield strength ÷ working stress',
            'A36 steel: yield about 36,000 psi',
            'Example: 36,000 ÷ 10,800 = 3.3',
            'Our requirement: at least 3. It passes.',
            'But only for this one way of failing',
          ],
        },
      },
      {
        check: {
          ask: 'A steel bar sees 18,000 psi of working stress. The steel yields at 36,000 psi. What is the factor of safety?',
          replies: ['0.5', '2.0', '18', '54'],
          right: 1,
          why: 'Factor of safety = 36,000 ÷ 18,000 = 2.0. A value below 1 would mean the part yields. 0.5 is the ratio flipped upside down.',
        },
      },
      { say: "Hand math checks only the failure you thought of. The arm may be fine in bending, then pull out of the wall or crack at a corner. Enter FMEA." },
      { say: 'FMEA is failure mode and effects analysis. List each part, how it could fail, what happens if it does, and what causes it.' },
      {
        say: 'Then rate each one three ways, from 1 to 10, and multiply.',
        board: {
          title: 'FMEA ratings',
          lines: [
            'Severity S: how bad is the effect? (10 = injury)',
            'Occurrence O: how likely is the cause?',
            'Detection D: how likely do we miss it? (10 = unseen)',
            'RPN = S × O × D (from 1 to 1,000)',
            'Screw pulls from drywall: S 9 · O 4 · D 6 → RPN 216',
          ],
        },
      },
      { say: "RPN ranks the worry. A newer AIAG and VDA handbook ranks by action priority instead, so a severity of 10 cannot hide. Either way: worst first." },
      { say: 'Then you act: make the cause less likely, or the failure easier to see. Then rescore. A fix that does not lower a number was not a fix.' },
      { say: "Safety is part of design, not a sticker added later. The order of preference is the hierarchy of controls: remove the hazard first, gear last." },
      {
        say: 'The higher a control sits, the less it depends on anyone’s behavior.',
        board: {
          title: 'Hierarchy of controls, best first',
          lines: [
            '1. Eliminate the hazard (no pinch point at all)',
            '2. Substitute a less hazardous design',
            '3. Engineering controls: guard, stop, latch',
            '4. Warnings and training  ·  5. Protective gear',
          ],
        },
      },
      {
        check: {
          ask: 'The pulley hoist’s rope could slip and drop a bike on someone. Which fix is highest on the hierarchy of controls?',
          replies: [
            'A warning label on the rope',
            'A manual page about checking the rope',
            'Replace the rope with a fixed hook, so nothing can lower',
            'Ask owners to wear a hard hat',
          ],
          right: 2,
          why: 'Eliminating the hazard beats everything below it. Labels, manuals and hard hats all depend on a person doing the right thing every time.',
        },
      },
      {
        lab: {
          title: 'Two bars, one sharp corner',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has two flat steel bars, the same but for one corner: one inside corner is sharp, the other rounded.',
          steps: [
            {
              do: 'Load the sharp-cornered bar, cycle after cycle',
              see: 'Priyanka bends the bar again and again. Before long, a fine crack appears right at the sharp inside corner and starts to grow.',
            },
            {
              do: 'Load the rounded-corner bar the same number of times',
              see: 'Same steel, same load, same cycles. This bar has no crack. The rounded corner spreads the stress over a larger area.',
            },
            {
              do: 'Think about why',
              ask: 'Both bars have the same average stress. Why did only the sharp-cornered one crack?',
              replies: [
                'The sharp corner concentrates stress there, far above the average',
                'The first bar was heavier',
                'Steel is always weaker at corners',
              ],
              right: 0,
              why: 'A sharp corner crowds the force into a tiny spot, so the local stress is far above the average. A generous radius lets it spread out.',
            },
            {
              do: 'Cycle the sharp bar until it breaks, then look',
              see: 'The fracture shows a smooth zone spreading out from the corner, then a rough, grainy patch where the last bit tore. A crack grew a little with every cycle. That is fatigue.',
            },
            {
              do: 'Write it up as an FMEA line',
              ask: 'In FMEA words, what is “sharp inside corner”?',
              replies: ['A cause', 'An effect', 'A detection method'],
              right: 0,
              why: 'The failure mode is the crack, the effect is the arm breaking and the bike falling, and the sharp corner is the cause. Fixing the cause means adding the radius.',
            },
          ],
          record: 'In your own words: what is a stress concentration, and one way to design it out?',
          after: 'Most real parts fail like that, from a small crack at a feature somebody never rounded.',
        },
      },
      {
        solve: {
          title: 'Stress in the hanger’s arm',
          prompt: 'The arm is a steel bar, 0.25 in wide and 1.5 in tall, stood on edge so the 1.5 in side is vertical. It holds 50 lb at the end, 10 in out from the wall. What is the bending stress at the wall?',
          answer: 5333,
          tolerance: 10,
          unit: 'psi',
          hints: [
            'Moment M = F × L = 50 × 10. Section: I = b·h³ ÷ 12 with b = 0.25 and h = 1.5, and c = h ÷ 2.',
            'M = 500 lb·in. I = 0.25 × 3.375 ÷ 12 = 0.0703 in⁴. c = 0.75 in. Now σ = M·c ÷ I.',
          ],
          solution: 'M = 50 × 10 = 500 lb·in. I = 0.25 × 1.5³ ÷ 12 = 0.0703 in⁴. c = 0.75 in. σ = 500 × 0.75 ÷ 0.0703 ≈ 5,333 psi. Factor of safety = 36,000 ÷ 5,333 ≈ 6.8.',
          after: 'Factor of safety about 6.8: the arm stays elastic even at 150 lb (16,000 psi). Bending is not what will break it. FMEA finds what will.',
        },
      },
      {
        solve: {
          title: 'Rank a failure',
          prompt: 'A wall anchor pulling out has severity 8, occurrence 3 and detection 6 on the FMEA scales. What is its RPN?',
          answer: 144,
          hints: ['RPN is severity times occurrence times detection.', '8 × 3 = 24. Then 24 × 6 = ?'],
          solution: 'RPN = S × O × D = 8 × 3 × 6 = 144.',
          after: 'Now compare it with the other failure modes. The biggest number gets attention first.',
        },
      },
      {
        note: {
          prompt: 'List three ways your own project, or a product near you, could fail. Write each as a failure mode, not a cause.',
          example: 'A step stool: a leg cracks; a rubber foot slips; the top tilts under load.',
        },
      },
      { pause: PAUSE },
      { say: 'You now know how to look for trouble before it finds you. One lesson left: build it, break it on purpose, and show the room.' },
    ],
    recap: [
      'Bending stress in a cantilever: σ = M·c ÷ I with M = F × L, and I = b·h³ ÷ 12 for a rectangle. Stand the bar on edge, tall side along the load.',
      'Factor of safety = yield strength ÷ working stress. It checks one failure mode only.',
      'FMEA rates each failure by severity, occurrence and detection; RPN = S × O × D. Fix the worst first, then rescore.',
      'Make hazards safer in order: eliminate, substitute, engineer a control, warn and train, protective gear last.',
    ],
    words: [
      { term: 'cantilever', means: 'a beam fixed at one end and loaded at the other' },
      { term: 'bending moment', means: 'force times distance; the turning effect that bends a beam' },
      { term: 'factor of safety', means: 'yield strength divided by the working stress' },
      { term: 'stress concentration', means: 'a spot, like a sharp corner, where stress is far above average' },
      { term: 'FMEA', means: 'failure mode and effects analysis; a table of how things fail and how bad it is' },
      { term: 'RPN', means: 'risk priority number: severity × occurrence × detection' },
      { term: 'hierarchy of controls', means: 'the ranking of safety fixes: eliminate, substitute, engineer, warn, protect' },
    ],
    homework: {
      deed: 'Write a mini FMEA for a household item',
      how: 'Pick something you rely on, such as a step stool, a bike rack or a shelf. List five ways it could fail. For each, write the effect and the cause, and rate severity, occurrence and detection from 1 to 10. Multiply for the RPN and rank them. For the top two, write one change to the design that lowers a number, and say where that change sits on the hierarchy of controls. This takes about twenty minutes and a sheet of paper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'me305-4',
    title: 'Prototype, Test and the Design Review',
    minutes: 14,
    goals: [
      'Choose what question a prototype must answer',
      'Write a test plan that checks each requirement and judge the results',
      'Present a design to a review and handle hard questions',
    ],
    steps: [
      {
        say: 'Last lesson. A design on paper is a claim. A prototype is the first evidence. A test tells you if the claim holds. Then you show it to people.',
        board: {
          title: 'ME 305 · Lesson 4: Prototype, test, review',
          lines: [
            'Prototype: build something to learn',
            'Test: compare the results with the requirements',
            'Review: show your work and take the questions',
            'The goal is a decision, not a demo',
          ],
        },
      },
      { say: "A prototype is anything built to answer a question. It need not look finished. A cardboard model and a welded test piece answer different questions." },
      {
        say: 'So ask first: what question does this prototype answer? That decides what kind you build.',
        board: {
          title: 'Kinds of prototype',
          lines: [
            'Looks-like: shape, size, handling (foam, cardboard, print)',
            'Works-like: does the job, however ugly',
            'Test coupon: one feature, built to be broken',
            'Pilot build: made the way production will make it',
          ],
        },
      },
      { say: "Build the cheapest prototype that answers the question. To learn if a hook holds 150 pounds, weld a test piece and hang weight on it." },
      { say: "Write the test plan before you build. For each requirement: what you measure, how, the pass limit. If you cannot test a requirement, it was a wish." },
      {
        say: 'A test plan is a table that mirrors your requirements, one row each.',
        board: {
          title: 'A test plan',
          lines: [
            'Requirement · method · pass if',
            'Strength · hang 150 lb for 60 s · no permanent bend',
            'Install · stopwatch, three people · under 20 min each',
            'Fit · try studs 16 in apart · both holes line up',
            'Record: date, who, setup, result, photo',
          ],
        },
      },
      { say: "Test strength in steps. Hold the proof load a minute, remove it and measure. Any permanent bend means yield. Then, if you can, test to failure." },
      { say: 'Measure carefully. Note the scale’s accuracy, zero it, and repeat the test at least three times. One lucky result tells you almost nothing.' },
      {
        check: {
          ask: 'The bracket holds 150 lb for a minute, but a dial gauge then shows 0.5 mm of permanent bend. Does it meet “no yielding at 150 lb”?',
          replies: [
            'Yes, it held the load',
            'No: permanent bend means it yielded',
            'Yes, 0.5 mm is small',
            'It cannot be judged without a paint finish',
          ],
          right: 1,
          why: 'The requirement is about yielding. Holding the load is not enough; the part must come back to its original shape. A permanent bend is yielding, however small.',
        },
      },
      { say: "Compare the result with the model. If the math says 900 pounds and it fails at 810, the model was 10 percent optimistic. That is information." },
      { say: 'Find out why. A weaker material, a weld weaker than the plate, a load off-center, or a test rig that bent. Then fix the model, not just the part.' },
      {
        check: {
          ask: 'A test breaks the part at 20% below your prediction. What is the best first move?',
          replies: [
            'Quietly lower the requirement',
            'Retest until a run passes',
            'Make every dimension 20% bigger',
            'Find the cause: an assumption, the material or the test setup',
          ],
          right: 3,
          why: 'A miss means the model or the test missed something. Find it, fix it, and retest. Thickening everything hides the cause and adds cost and weight.',
        },
      },
      { say: "Testing is a loop: build, test, find the weak spot, change, test again. Teams that start early get many loops. Late teams get one, and a deadline." },
      { say: "Then you present. A design review is a meeting where people outside your team judge your decisions and whether you may go to the next step." },
      {
        say: 'Reviews have names. A preliminary design review looks at the concept. A critical design review looks at the detailed design before parts are made.',
        board: {
          title: 'The design review',
          lines: [
            'Preliminary review: concept. Critical review: detailed design.',
            'Show: need → requirements → concept choice → analysis',
            'Show: test results against each requirement',
            'Show: what is still risky and what you will do',
            'One idea a slide; the result on the slide',
          ],
        },
      },
      { say: "Lead with the answer: “The hanger holds 150 pounds, three times a heavy bike, without bending.” Then the evidence. Reviewers are busy." },
      { say: "For a hard question: listen, restate it, answer what you know, and say plainly what you do not. “We have not tested that. We will by Friday.”" },
      {
        lab: {
          title: 'Proof load, then failure',
          at: 2,
          intro: 'At the test bench, Priyanka’s own bracket is in the rig. Her team’s musts: no permanent bend at its 150 lb working load; hold 450 lb (3 × that).',
          steps: [
            {
              do: 'Hang the 150 lb working load for a minute',
              see: 'The bracket carries it steadily. Afterward the dial gauge reads 0.00 mm: no permanent bend at the working load.',
            },
            {
              do: 'Pull to failure',
              see: 'The readout climbs. At 810 pounds the bracket lets go with a loud crack, right beside the weld. The math had said 900.',
            },
            {
              do: 'Judge the result against the requirement',
              ask: 'The requirement was to hold 450 lb. It broke at 810 lb, below the 900 lb prediction. Does it pass?',
              replies: [
                'Yes: it held far above 450 lb',
                'No: it missed the 900 lb prediction',
                'No: a part that breaks has failed',
              ],
              right: 0,
              why: 'The requirement is 450 lb, and it carried 810. The 900 lb figure was a prediction, not a requirement. But the model was 10% off, and that needs an explanation.',
            },
            {
              do: 'Inspect the break',
              see: 'The crack runs through a thin strip beside the weld. The model assumed full plate strength there. The weld’s heat had changed the metal in that strip, called the heat-affected zone.',
            },
            {
              do: 'Choose the line for the test report',
              ask: 'Which entry belongs in the test report?',
              replies: [
                'Proof test passed; broke at 810 lb vs 900 predicted, crack beside the weld',
                'Bracket works great',
                'Failed',
              ],
              right: 0,
              why: 'A good report records the result, compares it with the prediction and says where it broke. “Works great” and “Failed” give the next engineer nothing.',
            },
          ],
          record: 'In your own words: the bracket passed. Why is it still worth finding out why it broke at 810 and not 900?',
          after: 'Priyanka was right: if it lets go early, the math missed something. Now the model gets fixed too.',
        },
      },
      {
        solve: {
          title: 'How far off was the model?',
          prompt: 'The model predicts a failure load of 800 lb. Three test pieces fail at 740, 720 and 700 lb. By what percent is the average test load below the prediction?',
          answer: 10,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'First find the average of the three test loads.',
            'The average is 720 lb. Percent below = (800 − 720) ÷ 800 × 100.',
          ],
          solution: 'Average = (740 + 720 + 700) ÷ 3 = 720 lb. Percent below = (800 − 720) ÷ 800 = 0.10, so 10%.',
          after: 'All three came in low, by 10% on average. A miss that consistent points to a real flaw in the model. Find it.',
        },
      },
      {
        solve: {
          title: 'The margin you actually had',
          prompt: 'Priyanka’s bracket carries a 150 lb working load and failed at 810 lb. What factor of safety did it actually have, failure load over working load?',
          answer: 5.4,
          tolerance: 0.05,
          hints: ['Divide the failure load by the working load.', '810 ÷ 150 = ?'],
          solution: '810 ÷ 150 = 5.4. The bracket had a factor of safety of 5.4 against failure, above the 3 its team required.',
          after: '5.4 against a requirement of 3. A reviewer would call that comfortable, and might ask if it is heavier than it needs to be.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write the test plan before you build the prototype?',
          look: ['requirement', 'measure', 'pass', 'wish', 'before'],
          model: 'The test plan forces every requirement to be measurable, so you build the prototype to answer those exact questions. Writing it first also keeps you from picking a pass limit after seeing the result.',
        },
      },
      { pause: PAUSE },
      { say: "That is capstone: need, requirements, concepts, model, analysis, build, test, review. The same steps run a bike hanger and a bridge. Go start one." },
    ],
    recap: [
      'A prototype answers a question. Build the cheapest kind that answers it: looks-like, works-like or a test coupon.',
      'Write the test plan first: for each requirement, the method and the pass limit. Repeat tests and record everything.',
      'Compare tests with the model. A miss is information: find the cause and fix the model, not only the part.',
      'In a design review, lead with the answer, show the evidence against each requirement and be honest about open risks.',
    ],
    words: [
      { term: 'prototype', means: 'something built to answer a question about a design' },
      { term: 'test plan', means: 'a table of what to measure, how, and what counts as a pass' },
      { term: 'proof load', means: 'a load held on a part to check that it does not permanently deform' },
      { term: 'design review', means: 'a meeting where others judge whether a design is ready to proceed' },
      { term: 'iteration', means: 'a repeated cycle of build, test and change' },
      { term: 'margin', means: 'how far a result sits beyond the requirement' },
    ],
    homework: {
      deed: 'Run a three-trial paper beam test and write the result',
      how: 'Lay two books 15 cm apart. Cut six strips of printer paper, each 5 cm by 25 cm, and bridge the gap with one, laid flat. Before you start, write down a prediction of how many coins it will hold. Add coins one at a time to the middle and record how many it holds before it folds or slides off the books. Repeat with three fresh strips and average. Now fold a strip lengthwise into a V (a deeper section), predict again, lay the coins in the fold and run three more. Write a two-line test report for each, with the average and your prediction. About 20 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A customer says, “I want a stronger phone stand.” You are drafting requirements. Which is best?',
    replies: [
      'The stand shall feel sturdy',
      'The stand shall be strong',
      'The stand shall hold a 1 kg tablet at 70° without tipping, tested by placing one on it for 5 minutes',
      'The stand shall use thicker aluminum',
    ],
    right: 2,
    why: 'A requirement has a number, a unit and a test, and does not name a solution. The first two are wishes and the last prescribes a solution.',
  },
  {
    ask: 'Weights: Strength 50%, Cost 30%, Looks 20%. Concept A scores 4, 2 and 5. What is its weighted total?',
    replies: ['3.6', '3.9', '3.0', '4.2'],
    right: 0,
    why: '4 × 0.5 = 2.0; 2 × 0.3 = 0.6; 5 × 0.2 = 1.0. Total = 3.6.',
  },
  {
    ask: 'In a closing design review, which opening is most effective?',
    replies: [
      'A long history of everything the team tried',
      'A joke, to lighten the mood',
      'A list of everything that went wrong',
      'The conclusion: what the design does, how well it meets the requirements, and the evidence',
    ],
    right: 3,
    why: 'Lead with the answer, then show the evidence. Reviewers have limited time and need to know what decision you are asking for.',
  },
  {
    ask: 'A shaft is drawn 40.00 ± 0.03 mm. A machinist measures four shafts. Which one is acceptable?',
    replies: ['39.96 mm', '40.02 mm', '40.04 mm', '40.06 mm'],
    right: 1,
    why: 'The limits are 39.97 to 40.03. Only 40.02 is inside them. The 39.96 is too small, and the other two are too large.',
  },
  {
    ask: 'Two parts sit end to end: 30.00 ± 0.10 and 20.00 ± 0.05 (mm). What is the longest the pair can be, worst case?',
    replies: ['50.00 mm', '50.10 mm', '50.15 mm', '50.05 mm'],
    right: 2,
    why: 'Nominal total 50.00. Worst-case tolerance adds: 0.10 + 0.05 = 0.15. The longest is 50.15 mm.',
  },
  {
    ask: 'A bar 5 mm by 20 mm carries a downward load. Is it stiffer in bending stood on edge (20 mm vertical) or laid flat (5 mm vertical), and why?',
    replies: [
      'On edge, because I depends on the height cubed',
      'Flat, because the width is larger',
      'They are the same, since the area is the same',
      'Flat, because it is closer to the load',
    ],
    right: 0,
    why: 'I = b·h³ ÷ 12, and h is the dimension in the load’s direction. Standing the bar tall gives 16 times the stiffness of laying it flat.',
  },
  {
    ask: 'A part sees 9,000 psi of working stress. Its material yields at 36,000 psi. What is the factor of safety?',
    replies: ['0.25', '2.0', '27', '4.0'],
    right: 3,
    why: 'Factor of safety = yield strength ÷ working stress = 36,000 ÷ 9,000 = 4.0. The 0.25 is the ratio flipped.',
  },
  {
    ask: 'In an FMEA, what does a detection rating of 10 mean?',
    replies: [
      'The failure is certain to happen',
      'The failure would almost surely escape notice before it reached the customer',
      'The failure is harmless',
      'The failure is caught every time',
    ],
    right: 1,
    why: 'Detection scores how likely a problem is to be missed. 10 means almost undetectable, which is the worst. Occurrence rates how often a cause happens; severity rates how bad.',
  },
  {
    ask: 'A press has a pinch point that can injure a hand. Which fix is highest on the hierarchy of controls?',
    replies: [
      'A warning sticker',
      'An operator training session',
      'Gloves for every operator',
      'Redesigning so there is no pinch point',
    ],
    right: 3,
    why: 'Eliminating the hazard beats guards, warnings, training and protective gear. The lower controls all depend on people behaving perfectly.',
  },
  {
    ask: 'A model predicts a failure load of 600 lb. Three test pieces fail at 540, 510 and 570 lb. By what percent is the average test load below the prediction?',
    replies: ['5%', '10%', '15%', '20%'],
    right: 1,
    why: 'The average is (540 + 510 + 570) ÷ 3 = 540 lb. (600 − 540) ÷ 600 = 0.10, or 10%. A consistent miss like that points to a real flaw in the model.',
  },
];
