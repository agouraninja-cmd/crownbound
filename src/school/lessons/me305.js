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

  // ═════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'me305-5',
    title: 'Practice: Requirements and Concepts for a Harder Need',
    minutes: 13,
    goals: [
      'Turn a messy customer request into traceable, testable requirements',
      'Catch the four common faults in a requirement before they cost you',
      'Test a decision matrix for sensitivity and use a Pugh matrix',
    ],
    steps: [
      {
        say: 'Unit one taught the method on a bike hook. Now a harder need, with more people pulling different ways. We practice until it is routine.',
        board: {
          title: 'ME 305 · Lesson 5: Practice — requirements',
          lines: [
            'A messier need: a fold-down wall desk',
            'Every requirement traces to a need',
            'Four faults to catch in a requirement',
            'Is the winner real? Sensitivity and Pugh',
          ],
        },
      },
      { say: 'The customer: “I live in a studio. I need somewhere to work, but by evening I need the floor back. My landlord hates holes.”' },
      { say: 'Three stakeholders already: the renter, the landlord, and whoever installs it. The landlord’s need, few holes, pulls against strength.' },
      {
        say: 'Here is the worked list. Each need becomes at least one requirement with a number, a unit and a test.',
        board: {
          title: 'Worked: need → requirement → test',
          lines: [
            'Work on it → top 29–30 in high, 24 × 18 in; tape measure',
            'Holds a laptop and elbows → 50 lb, no set; hang a weight',
            'Floor back → folded depth under 4 in; measure it',
            'Few holes → at most 4 screws, into 2 studs; count them',
            'Quick → opens one-handed in under 5 s; time 5 people',
          ],
        },
      },
      { say: 'That is traceability. Every requirement points back to a need, and every need has at least one requirement. An orphan on either side is a warning.' },
      { say: 'Now the four faults. A solution hidden inside. No number. No test. And gold-plating: a number tighter than the need, which only adds cost.' },
      {
        check: {
          ask: 'Which requirement for the wall desk has a fault?',
          replies: [
            'Folded depth under 4 in, measured from the wall',
            'Uses a gas strut so it opens smoothly',
            'Holds 50 lb at the front edge without permanent bending',
            'Desktop 29 to 30 in above the floor when open',
          ],
          right: 1,
          why: 'It names a solution, a gas strut, and “smoothly” has no number. Write the need instead: opens one-handed in under 5 seconds without slamming.',
        },
      },
      { say: 'Your turn. The first draft of a requirement is almost always a wish. Rewrite one until it has a number, a unit, a test and no solution in it.' },
      {
        code: {
          title: 'Rewrite a wish as requirements',
          kind: 'write',
          prompt: 'The draft says the desk should be strong and easy to fold. Rewrite it as two requirements, each with a number, a unit and how you would test it. Name no part or mechanism.',
          starter: 'The desk should be strong and easy to fold.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'At least two numbers', count: '\\d+', min: 2 },
            { name: 'Has a unit (lb, kg, N, in, mm, seconds)', uses: '\\b(lb|lbs|kg|N|in|inches|mm|seconds|s)\\b' },
            { name: 'Says how it is tested', uses: '\\b(test|tested|timed|measured|hang|hung)\\b', flags: 'i' },
            { name: 'No wish words left (strong, easy, sturdy, nice)', lacks: '\\b(strong|easy|sturdy|nice)\\b', flags: 'i' },
          ],
          hints: [
            'Strong for what load, at what spot, for how long? Easy for whom, in how many seconds, with how many hands?',
            'Try: “The desktop must hold 50 lb at its front edge … tested by …” Then a second sentence for folding.',
          ],
          solution: 'The desktop must hold 50 lb at its front edge for 10 minutes with no permanent bending, tested by hanging a 50 lb bag and measuring before and after. It must fold flat with one hand in under 5 seconds, timed with five different users.',
          review: 'Each requirement has a number, a unit and a test, and names no mechanism.',
          after: 'Good. Now a designer, a tester and a customer would all agree on whether it passed.',
        },
      },
      {
        say: 'With requirements set, concepts: a gas-strut desk and a chain-and-hinge desk. Score them, then ask the hard question: is the winner real?',
        board: {
          title: 'Worked: sensitivity check',
          lines: [
            'Weights: Strength 0.4 · Cost 0.3 · Folding 0.3',
            'Strut: 5, 2, 5 → 2.0 + 0.6 + 1.5 = 4.1',
            'Chain: 4, 5, 3 → 1.6 + 1.5 + 0.9 = 4.0',
            'Move 0.1 from Strength to Cost and recompute',
          ],
        },
      },
      {
        solve: {
          title: 'Does the winner survive?',
          prompt: 'New weights: Strength 0.3, Cost 0.4, Folding 0.3. The chain desk scores Strength 4, Cost 5, Folding 3. What is its new weighted total? (The strut desk drops to 3.8.)',
          answer: 4.1,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its new weight: 4 × 0.3, 5 × 0.4, 3 × 0.3.',
            '1.2 + 2.0 + 0.9. Add them.',
          ],
          solution: '4 × 0.3 = 1.2. 5 × 0.4 = 2.0. 3 × 0.3 = 0.9. Total = 4.1, and the strut desk falls to 3.8. A shift of one tenth of the weight flipped the winner.',
          after: 'The winner flipped. So the choice really rests on how much the renter cares about cost. Go and ask her.',
        },
      },
      {
        check: {
          ask: 'A small change in the weights flips the winner. What should the team do next?',
          replies: [
            'Keep the original weights; they were chosen first',
            'Go back to the customer to learn how much cost really matters',
            'Pick whichever concept the lead engineer prefers',
            'Add more criteria until one concept wins clearly',
          ],
          right: 1,
          why: 'The matrix found exactly what you do not know. A question to the customer is cheaper than building the wrong desk. Piling on criteria only hides the tie.',
        },
      },
      {
        say: 'A second tool for early concepts is the Pugh matrix. Pick one concept as the datum, and mark each other concept better, same or worse.',
        board: {
          title: 'Pugh matrix: compare to a datum',
          lines: [
            'Datum: the plain fold-down shelf you can buy',
            'Each concept, each criterion: + better, 0 same, − worse',
            'Count the pluses and minuses',
            'Then combine the best parts into a new concept',
          ],
        },
      },
      { say: 'Count the marks, but do not stop there. A concept with three minuses and one big plus may hold the idea that saves the project.' },
      { say: 'Pugh’s real gift is the last line. Often the best design is a hybrid: the chain desk’s low cost with the strut desk’s soft opening.' },
      {
        note: {
          prompt: 'Write the four faults a requirement can have, and one example of each from something you use every day.',
          example: 'Solution inside: “use a zipper”. No number: “holds a lot”. No test: “feels premium”. Gold-plated: “±0.01 mm” on a coat hook.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the same practice for drawings: tolerances that a shop can hold, and the language engineers use to say exactly what they mean.' },
    ],
    recap: [
      'Every requirement traces back to a need, and every need has at least one requirement.',
      'Watch for four faults: a solution inside, no number, no test, and a number tighter than the need.',
      'Test a decision matrix by moving its weights. If the winner flips, go and learn more.',
      'A Pugh matrix compares concepts to a datum and often points to a better hybrid.',
    ],
    words: [
      { term: 'traceability', means: 'the link from each requirement back to the need it serves, and forward to its test' },
      { term: 'gold-plating', means: 'asking for more performance or precision than the need calls for, at extra cost' },
      { term: 'sensitivity check', means: 'changing a decision matrix’s weights to see whether the winner changes' },
      { term: 'Pugh matrix', means: 'a table that rates concepts as better, same or worse than a chosen datum concept' },
      { term: 'datum concept', means: 'the reference design every other concept is compared to in a Pugh matrix' },
    ],
    homework: {
      deed: 'Interview someone about a need and write five traceable requirements',
      how: '1. Ask a friend or family member, for ten minutes, about one thing at home that annoys them: storage, a door, a desk, a bag.\n2. Write their words down as quotes, then a problem statement with no solution in it.\n3. Write five requirements, each with a number, a unit and a test, and draw a line from each one back to the quote it serves.\n4. Check each for the four faults and fix any you find.\n5. Keep the page: it is your interview record. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'me305-6',
    title: 'Practice: GD&T, Datums and Statistical Stack-Ups',
    minutes: 14,
    goals: [
      'Read a datum reference frame and a position tolerance',
      'Compute a worst-case and a root-sum-square tolerance stack',
      'Measure a part with a micrometer and judge it against its tolerance',
    ],
    steps: [
      {
        say: 'Last unit you put plus-or-minus tolerances on sizes. Real drawings also control where features sit. That language is GD&T.',
        board: {
          title: 'ME 305 · Lesson 6: Practice — tolerances',
          lines: [
            'GD&T: geometric dimensioning and tolerancing',
            'Datums: where the measuring starts',
            'Position: how far a hole may wander',
            'Worst case versus root-sum-square stacks',
          ],
        },
      },
      { say: 'In the U.S. the standard is ASME Y14.5. Around the world, ISO’s GPS standards say much the same in slightly different symbols.' },
      {
        say: 'First, datums. A part sits on its datums when it is measured, and when it is used. Pick them to match how the part is really mounted.',
        board: {
          title: 'The datum reference frame',
          lines: [
            'A: the primary datum, a face it sits flat on',
            'B: the secondary, an edge it is pushed against',
            'C: the tertiary, the last thing that stops it',
            'A, B and C lock all six ways the part could move',
          ],
        },
      },
      { say: 'Why does it matter? Measure from a different edge than the one it mounts on, and a good part can read bad, or a bad part read good.' },
      { say: 'For the bike hanger, datum A is the back plate, flat on the wall. B is its bottom edge. The screw holes are located from those.' },
      {
        say: 'A position tolerance gives a hole a round zone, not a square one. Plus-or-minus boxes allowed the corners, which are farther off than the sides.',
        board: {
          title: 'Position tolerance',
          lines: [
            'Feature control frame: ⌖ Ø0.2 | A | B | C',
            'The hole’s axis must lie in a 0.2 mm round zone',
            'Measured: x off by dx, y off by dy',
            'Position = 2 × √(dx² + dy²); pass if ≤ 0.2',
          ],
        },
      },
      {
        check: {
          ask: 'A hole should be at true position within Ø0.2 mm. It measures 0.06 mm off in x and 0.08 mm off in y. Does it pass?',
          replies: [
            'No: its position is Ø0.28, outside the zone',
            'No: the zone allows only 0.1 mm each way, and y is 0.08',
            'Yes: its position is Ø0.20, right at the limit',
            'No: 0.06 + 0.08 = 0.14 is too far',
          ],
          right: 2,
          why: '√(0.06² + 0.08²) = 0.10 mm off, and the zone is a diameter, so 2 × 0.10 = Ø0.20. It sits exactly on the limit, which passes, though with no margin at all.',
        },
      },
      { say: 'A coordinate measuring machine, a CMM, finds that hole center with a probe. In a small shop, a height gauge and pins on a granite plate do it.' },
      {
        check: {
          ask: 'The bike hanger’s back plate is screwed flat to the wall. Which feature makes the best primary datum, A?',
          replies: [
            'The front edge of the hook',
            'The back face of the plate, flat on the wall',
            'The center of the top screw hole',
            'The painted logo',
          ],
          right: 1,
          why: 'Datum A should be the face the part really sits on in use. Measured from there, the holes and hook are judged the way the wall will judge them.',
        },
      },
      { say: 'Now stacks. Worst case adds every tolerance, assuming each part is at its limit at once. With many parts, that almost never happens.' },
      {
        say: 'Root-sum-square, RSS, assumes each part varies at random around its middle. It adds the squares and takes the root, so it is smaller.',
        board: {
          title: 'Worked: four parts, each ±0.1 mm',
          lines: [
            'Worst case: 0.1 + 0.1 + 0.1 + 0.1 = ±0.4 mm',
            'RSS: √(4 × 0.1²) = √0.04 = ±0.2 mm',
            'RSS needs a stable process, centered on nominal',
            'Use worst case where a miss is a safety failure',
          ],
        },
      },
      {
        solve: {
          title: 'An RSS stack of three parts',
          prompt: 'Three parts stack in a line. Their tolerances are ±0.05, ±0.10 and ±0.20 mm. What is the RSS tolerance of the stack, in mm? (Give the plus-or-minus number.)',
          answer: 0.229,
          tolerance: 0.003,
          unit: 'mm',
          hints: [
            'Square each one: 0.0025, 0.01 and 0.04.',
            'Add them to get 0.0525, then take the square root.',
          ],
          solution: '0.05² + 0.10² + 0.20² = 0.0025 + 0.01 + 0.04 = 0.0525. √0.0525 = 0.229 mm. Worst case would be ±0.35 mm.',
          after: '±0.23 by RSS against ±0.35 worst case. And notice the biggest tolerance dominates. To shrink the stack, tighten that one part first.',
        },
      },
      { say: 'That point saves real money. Tightening the ±0.05 part barely moves the stack. Tightening the ±0.20 part moves it a lot.' },
      { say: 'A common slip: mixing a ±0.1 and a 0/−0.2 tolerance. Center the second one first: it is −0.1 ±0.1. Then stack.' },
      {
        lab: {
          title: 'Measuring a turned pin with a micrometer',
          at: 1,
          intro: 'Come over to the lathe. Hollis has turned five pins. The drawing says 12.00 mm, +0.00 / −0.03. Here is a digital micrometer.',
          steps: [
            {
              do: 'Zero the micrometer with the jaws closed',
              see: 'Hollis wipes the faces, closes them with the ratchet, not the thimble, and it reads 0.000. Always zero before you trust a reading.',
            },
            {
              do: 'Measure pin 1 with the ratchet, in two places',
              see: 'It reads 11.985 near the end and 11.986 near the shoulder. Two clicks of the ratchet each time, so the pressure is the same.',
            },
            {
              do: 'Measure pins 2 to 5',
              see: '11.990, 11.978, 12.004 and 11.981. Hollis writes each down with the pin number.',
            },
            {
              do: 'Judge each pin against the drawing',
              ask: 'The limits are 11.970 to 12.000 mm. Which pin fails?',
              replies: ['Pin 3, at 11.978', 'Pin 4, at 12.004', 'None of them'],
              right: 1,
              why: '+0.00 / −0.03 on 12.00 gives 11.970 to 12.000 mm. Pin 4 is 0.004 over the top limit. Too big on a shaft is fixable — it can be turned down — but it fails as it stands.',
            },
          ],
          record: 'In your own words: why do you zero the micrometer and use the ratchet every time?',
          after: 'Hollis puts pin 4 back in the chuck. An oversize shaft can be saved. An undersize one is scrap. That is why machinists aim high.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain when you would use a worst-case stack and when an RSS stack, and why RSS gives a smaller number.',
          look: ['random', 'limit', 'safety', 'square'],
          model: 'Worst case assumes every part sits at its limit at the same time, so it simply adds the tolerances. RSS assumes each part varies at random around nominal, so the extremes rarely line up; adding squares gives a smaller total. Use RSS for many parts from a stable process; use worst case when a miss would be unsafe or the parts are few.',
        },
      },
      { say: 'Next time, analysis practice: hand checks that tell you whether to trust a computer’s stress plot.' },
    ],
    recap: [
      'Datums A, B and C say how a part is held when it is measured; pick them to match how it mounts.',
      'A position tolerance is a round zone: position = 2 × √(dx² + dy²).',
      'Worst case adds tolerances; RSS adds their squares and takes the root, and is smaller.',
      'The largest tolerance dominates a stack, so tighten it first.',
    ],
    words: [
      { term: 'GD&T', means: 'geometric dimensioning and tolerancing: symbols that control form, orientation and location' },
      { term: 'datum', means: 'a feature the part is measured from, matching how it is mounted' },
      { term: 'feature control frame', means: 'the box on a drawing that gives a geometric tolerance and its datums' },
      { term: 'true position', means: 'the exact spot a feature should be; a position tolerance is a zone around it' },
      { term: 'RSS stack', means: 'a statistical tolerance stack: the square root of the sum of the squared tolerances' },
      { term: 'micrometer', means: 'a hand instrument that measures a size to a hundredth or thousandth of a millimeter' },
    ],
    homework: {
      deed: 'Measure five copies of one object and judge them against a tolerance',
      how: '1. Find five copies of something made in quantity: coins, AA batteries, pencils, LEGO bricks.\n2. With a ruler (or calipers if you have them), measure the same size on each, as carefully as you can, and write all five.\n3. Look up the official size online (a U.S. quarter is 24.26 mm across; an AA cell is about 14.5 mm).\n4. Set yourself a tolerance and say which pass.\n5. Work out the RSS and worst-case stack if you stacked all five end to end. About 25 minutes.',
      link: 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'me305-7',
    title: 'Practice: Hand Checks Before You Trust a Simulation',
    minutes: 14,
    goals: [
      'Estimate a cantilever’s stress and deflection by hand',
      'Compare a hand check with a finite element result and explain the gap',
      'Spot the common simulation mistakes: units, loads, supports and sharp corners',
    ],
    steps: [
      {
        say: 'Today every design team runs finite element analysis, FEA. It draws a beautiful color plot. It is also very good at being confidently wrong.',
        board: {
          title: 'ME 305 · Lesson 7: Practice — hand checks',
          lines: [
            'FEA: the part cut into small elements and solved',
            'A hand check first, so you know what to expect',
            'Stress σ = M / S; deflection δ = F L³ / (3 E I)',
            'When the two disagree, find out why',
          ],
        },
      },
      { say: 'The rule in good teams: never accept a simulation you could not have roughly predicted. Within 10 to 20 percent is a healthy match.' },
      {
        say: 'Worked case: the bike hanger’s steel arm. It sticks out 150 mm, 25 mm wide and 6 mm thick, and the design load at its tip is 150 N.',
        board: {
          title: 'Worked: the arm, by hand',
          lines: [
            'M = 150 N × 150 mm = 22,500 N·mm',
            'S = b h² / 6 = 25 × 6² / 6 = 150 mm³ → σ = 150 MPa',
            'I = b h³ / 12 = 25 × 6³ / 12 = 450 mm⁴',
            'δ = F L³ / (3 E I), with E = 200,000 MPa for steel',
            'δ = 150 × 150³ / (3 × 200,000 × 450) = 1.88 mm',
          ],
        },
      },
      { say: 'Mild steel yields near 250 MPa, so the factor of safety is 250 ÷ 150, about 1.7. That is your expectation before the computer says a word.' },
      { say: 'Now the FEA run says 162 MPa at the corner where the arm meets the plate. That is 8 percent above the hand check. Is that believable?' },
      {
        check: {
          ask: 'The hand check gives 150 MPa; FEA gives 162 MPa right at the inside corner. What most likely explains the gap?',
          replies: [
            'The FEA is broken and should be ignored',
            'A stress concentration at the corner, which the simple beam formula leaves out',
            'Steel is weaker in a computer',
            'The hand check used the wrong load',
          ],
          right: 1,
          why: 'Beam theory gives the average bending stress. A corner raises it locally. A modest rise right at a corner is exactly what you expect, so the two agree.',
        },
      },
      {
        say: 'When FEA is far off, the cause is almost always one of these, and none of them is the solver.',
        board: {
          title: 'Why simulations go wrong',
          lines: [
            'Units: millimeters drawn, meters assumed',
            'Supports: fixed where the real part can move',
            'Loads: on the wrong face, or ten times too big',
            'Sharp corners: stress climbs forever as the mesh shrinks',
            'Mesh: too coarse where the stress changes fast',
          ],
        },
      },
      { say: 'That fourth one fools people. A perfectly sharp inside corner has, in theory, infinite stress. Refine the mesh and the peak keeps rising.' },
      {
        say: 'The cure is real geometry: model the fillet the part will really have. Then refine the mesh until the peak stops changing. That is convergence.',
        board: {
          title: 'Checks on every FEA run',
          lines: [
            'Reactions at the supports add up to the applied load',
            'Deformed shape looks like the real part would bend',
            'Real fillets modeled; no perfectly sharp corners',
            'Peak stress settles as the mesh is refined',
          ],
        },
      },
      { say: 'The first check is the cheapest. If you applied 150 N and the supports report 1,500 N, a unit or a load is wrong. Stop there.' },
      {
        check: {
          ask: 'You halve the mesh size twice. The peak stress goes 180, 240, 330 MPa at a sharp inside corner. What do you conclude?',
          replies: [
            'The part is failing; the stress is real',
            'The result has converged at 330 MPa',
            'It is a singularity; add the real fillet and run again',
            'Use the coarsest mesh, since it gives the lowest number',
          ],
          right: 2,
          why: 'A peak that climbs with every refinement is not converging. A sharp corner is a singularity. Model the true fillet radius, then refine until the number settles.',
        },
      },
      {
        lab: {
          title: 'Predicted and measured deflection',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has clamped a steel arm, 150 by 25 by 6 mm, with a dial gauge under its tip. We predicted 1.88 mm at 150 N.',
          steps: [
            {
              do: 'Zero the dial gauge with no load',
              see: 'She taps the bench, the needle settles, and she turns the bezel to zero.',
            },
            {
              do: 'Hang 150 N (about 15.3 kg) at the tip',
              see: 'The needle swings and settles at 2.05 mm.',
            },
            {
              do: 'Compare with the prediction',
              ask: 'Measured 2.05 mm against 1.88 predicted. What is the most likely reason it bends a little more?',
              replies: [
                'The clamp is not perfectly rigid, so the root turns a little',
                'Steel’s stiffness changes with the weather',
                'The dial gauge adds weight',
              ],
              right: 0,
              why: 'The formula assumes a perfectly fixed end. A real clamp and plate flex a little, so the tip drops more. Real mounts are always softer than ideal ones.',
            },
            {
              do: 'Take the weight off',
              see: 'The needle comes back to 0.00. No permanent set, so the arm stayed below yield, as the hand check said it would.',
            },
          ],
          record: 'In your own words: why does the real arm bend a little more than the formula says?',
          after: 'About 9 percent more than predicted, and explained. That is a model you can trust, and a support you now know to stiffen.',
        },
      },
      { say: 'Your turn. The arm bends more than we like. What does a thicker bar buy us? Remember that thickness is cubed in I.' },
      {
        solve: {
          title: 'Deflection of a thicker arm',
          prompt: 'Same steel arm: L = 150 mm, b = 25 mm, F = 150 N, E = 200,000 MPa. The thickness goes from 6 mm to 8 mm. What is the new tip deflection, in mm? Use `I = b h³ / 12` and `δ = F L³ / (3 E I)`.',
          answer: 0.791,
          tolerance: 0.01,
          unit: 'mm',
          hints: [
            'I = 25 × 8³ / 12 = 25 × 512 / 12 = 1,066.7 mm⁴.',
            'F L³ = 150 × 3,375,000 = 506,250,000. Divide by 3 × 200,000 × 1,066.7 = 640,000,000.',
          ],
          solution: 'I = 25 × 512 / 12 = 1,066.7 mm⁴. δ = 150 × 150³ / (3 × 200,000 × 1,066.7) = 506,250,000 / 640,000,000 = 0.79 mm.',
          after: '0.79 mm, down from 1.88. A third more steel, and well over twice as stiff. That is the cube at work.',
        },
      },
      { say: 'Write down both numbers, hand and computer, side by side in your design notes. A reviewer will ask, and it shows you know your part.' },
      {
        note: {
          prompt: 'Write your own checklist for trusting a simulation: what you predict by hand first, and the five things you check when the numbers disagree.',
          example: 'Hand check σ and δ first. Then units, supports, loads, sharp corners, mesh convergence. Within 10–20% is a match.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last practice lesson: reading test data honestly, when five samples give five different numbers.' },
    ],
    recap: [
      'Predict stress and deflection by hand before you trust FEA; agreement within 10–20% is healthy.',
      'Deflection of a cantilever is F L³ / (3 E I), and I = b h³ / 12, so thickness counts three times over.',
      'Most bad simulations are wrong units, supports or loads, or a sharp corner that never converges.',
      'Real supports flex, so a real part bends a little more than the ideal formula says.',
    ],
    words: [
      { term: 'FEA', means: 'finite element analysis: a part split into small elements and solved by computer' },
      { term: 'hand check', means: 'a quick calculation done before simulation, to know what answer to expect' },
      { term: 'mesh convergence', means: 'refining the elements until the result stops changing' },
      { term: 'singularity', means: 'a spot, like a perfectly sharp corner, where the computed stress grows without limit' },
      { term: 'second moment of area', means: 'I: how much a cross-section’s shape resists bending; b h³ / 12 for a rectangle' },
      { term: 'boundary condition', means: 'how a model is held and loaded; most simulation errors are here' },
    ],
    homework: {
      deed: 'Predict and measure a ruler’s tip deflection, then explain the gap',
      how: '1. Clamp or pin a wooden or plastic ruler under a heavy book so 20 cm sticks out past the table edge.\n2. Measure its width and thickness. Look up its stiffness E (pine about 9,000 MPa, acrylic about 3,000 MPa).\n3. Hang a light, known weight at the tip in a small bag: ten U.S. nickels are 50 g, about 0.49 N. Keep the drop small, under a tenth of the overhang. Predict δ = F L³ / (3 E I).\n4. Measure the real drop against a ruler held upright.\n5. Write both numbers and one sentence on why they differ. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'me305-8',
    title: 'Practice: Reading Test Data Honestly',
    minutes: 13,
    goals: [
      'Find the mean and standard deviation of a set of test results',
      'Judge a design by its margin in standard deviations, not by one lucky part',
      'Handle an outlier honestly: look for a cause before you drop it',
    ],
    steps: [
      {
        say: 'Five parts, five different numbers. That is not a mistake; it is how real things are made. Today we learn to read a spread of results.',
        board: {
          title: 'ME 305 · Lesson 8: Practice — test data',
          lines: [
            'Mean: the average result',
            'Standard deviation: how widely they spread',
            'Margin: how many deviations above the requirement',
            'Outliers: find the cause before you decide',
          ],
        },
      },
      { say: 'One part passing tells you very little. The question a manager really asks is: if we make ten thousand, how many will fail?' },
      {
        say: 'Worked case. Five bike hangers are loaded until they fail. The requirement: none may fail below 450 lb.',
        board: {
          title: 'Worked: five failure loads (lb)',
          lines: [
            '610, 640, 590, 625, 635 → mean = 3,100 ÷ 5 = 620',
            'From the mean: −10, +20, −30, +5, +15',
            'Squares: 100, 400, 900, 25, 225 → sum 1,650',
            's = √(1,650 ÷ (5 − 1)) = √412.5 = 20.3 lb',
            'Margin = (620 − 450) ÷ 20.3 = 8.4 deviations',
          ],
        },
      },
      { say: 'Notice we divide by n minus one, four, not five. With a small sample, that corrects for the mean being estimated from the same data.' },
      {
        say: 'In a normal spread, about 99.7 percent of parts land within three standard deviations of the mean. Eight is a very comfortable margin.',
        board: {
          title: 'The spread of a normal process',
          lines: [
            '±1 s holds about 68% of parts',
            '±2 s holds about 95%',
            '±3 s holds about 99.7%',
            'Report it as: 620 ± 20 lb (mean ± s), n = 5',
          ],
        },
      },
      { say: 'Always say n, the number tested. From only five parts even s is rough, so a small sample needs more margin than three deviations.' },
      {
        check: {
          ask: 'Design A’s failures average 520 lb with a standard deviation of 40. Design B’s average 490 with a deviation of 8. The need is 450 lb. Which is safer?',
          replies: [
            'A, because its average is higher',
            'B, because it sits 5 deviations above 450, against A’s 1.75',
            'They are the same',
            'Neither can be judged without twenty more tests',
          ],
          right: 1,
          why: 'A: (520 − 450) ÷ 40 = 1.75 deviations, so some parts will fail low. B: (490 − 450) ÷ 8 = 5. A consistent design can beat a strong but scattered one.',
        },
      },
      { say: 'Your turn: one sample set, step by step. Write every number down. Most errors here are arithmetic, not ideas.' },
      {
        solve: {
          title: 'The average of five tests',
          prompt: 'A revised hanger is tested five times. It fails at 480, 510, 495, 520 and 505 lb. What is the mean failure load, in lb?',
          answer: 502,
          unit: 'lb',
          hints: [
            'Add the five loads together.',
            '480 + 510 + 495 + 520 + 505 = 2,510. Divide by 5.',
          ],
          solution: 'Sum = 2,510 lb. Mean = 2,510 ÷ 5 = 502 lb.',
        },
      },
      {
        solve: {
          title: 'How many deviations of margin?',
          prompt: 'That set has a mean of 502 lb and a standard deviation of 15.2 lb. The requirement is 450 lb. How many standard deviations does the mean sit above the requirement?',
          answer: 3.42,
          tolerance: 0.03,
          hints: [
            'Margin in lb first: 502 − 450.',
            '52 ÷ 15.2.',
          ],
          solution: '502 − 450 = 52 lb. 52 ÷ 15.2 = 3.42 standard deviations.',
          after: '3.4 is thin for a part someone hangs a bike from over their car. Worth a design change, or many more tests.',
        },
      },
      { say: 'Log the conditions with every result: the date, the setup, the machine and its calibration. A number without its conditions cannot be checked.' },
      { say: 'Now the hardest part of honest testing: the outlier. One part fails at 300 lb when the rest are near 500.' },
      {
        say: 'It is tempting to delete it. Do not, until you know why it failed. An outlier is often the only part telling the truth.',
        board: {
          title: 'An outlier: what to do',
          lines: [
            'Keep it in the record, always',
            'Look at the broken part: a void, a crack, a bad weld?',
            'Check the test: wrong setup, slipped grip, bad gauge?',
            'Test cause → note and retest; part cause → it counts',
          ],
        },
      },
      {
        lab: {
          title: 'Five welded brackets, one surprise',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has pulled five welded brackets apart. Four broke near 900 lb. One let go at 610.',
          steps: [
            {
              do: 'Read the five results',
              see: 'Her log reads 905, 880, 610, 915 and 895 lb, each with the date, the grip setting and the machine’s calibration sticker number.',
            },
            {
              do: 'Look at the low bracket’s break with a magnifier',
              see: 'The weld is full of tiny bubbles, porosity, and the metal under it was never melted in. A shiny, unfused line runs along the root.',
            },
            {
              do: 'Decide what the result means',
              ask: 'The low part failed through a bad weld, not a bad test. What do you do with the 610?',
              replies: [
                'Delete it; the other four agree',
                'Keep it: it shows the welding process can make weak parts',
                'Average it in and say the design holds 841 lb',
              ],
              right: 1,
              why: 'A part made by your process failed low. That is real. It points to the welding: inspect welds, or qualify the welder and the procedure before release.',
            },
            {
              do: 'Write the finding in the test log',
              see: 'Priyanka writes: “Sample 3: 610 lb, porosity and lack of fusion at the root. Weld process to be qualified. Retest after.”',
            },
          ],
          record: 'In your own words: when may a test result be set aside, and when must it count?',
          after: 'That one low bracket is worth more than the four good ones. It found the weak step in how the part is made.',
        },
      },
      {
        check: {
          ask: 'A test result is far below the rest. You find the grip slipped during that test. What is the honest thing to do?',
          replies: [
            'Delete it and say nothing',
            'Keep it in the log, note the slipped grip, and run a replacement test',
            'Count it as a design failure',
            'Average it with the others',
          ],
          right: 1,
          why: 'A cause in the test, found and written down, justifies a retest. The log still shows what happened, so anyone reviewing can see why that point was set aside.',
        },
      },
      {
        explain: {
          ask: 'Explain why a design with a lower average strength can be safer than one with a higher average.',
          look: ['spread', 'standard deviation', 'requirement', 'margin'],
          model: 'What matters is how many parts fall below the requirement. A design whose results are tightly grouped can sit many standard deviations above the requirement even with a lower average, while a strong but scattered design has a tail of weak parts that fail.',
        },
      },
      { pause: PAUSE },
      { say: 'A spreadsheet does the arithmetic: =AVERAGE() for the mean and =STDEV.S() for the sample deviation. Your job is the judgment.' },
      { say: 'That ends practice. Next unit, the job itself: how engineers paid to do this run a real project for a real client.' },
    ],
    recap: [
      'Report the mean and the standard deviation, with n − 1 in the sample formula, not one part’s result.',
      'Judge margin in standard deviations above the requirement: (mean − requirement) ÷ s.',
      'A consistent design can be safer than a stronger but scattered one.',
      'Never delete an outlier without a cause; a weak part made by your process is a real result.',
    ],
    words: [
      { term: 'mean', means: 'the average of a set of results' },
      { term: 'standard deviation', means: 'a measure of how widely results spread around their mean' },
      { term: 'sample', means: 'the parts actually tested, standing in for all the parts that will be made' },
      { term: 'outlier', means: 'a result far from the rest, to be explained before it is set aside' },
      { term: 'porosity', means: 'small gas bubbles trapped in a weld or casting that weaken it' },
      { term: 'test log', means: 'the dated record of every test, its setup, its result and anything odd' },
    ],
    homework: {
      deed: 'Run a ten-trial test, then report its mean and standard deviation',
      how: '1. Pick a repeatable test at home: how far a paper airplane flies, how many seconds a spinning coin spins, how many paper clips a sticky note holds on a wall.\n2. Run it ten times the same way, and log each result with anything odd you notice.\n3. In a spreadsheet use =AVERAGE() and =STDEV.S() on the ten numbers.\n4. Set yourself a requirement and work out the margin in standard deviations.\n5. Change one thing, run ten more and compare the two sets. About 30 minutes.',
    },
  },

  // ═════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'me305-9',
    title: 'On the Job: Charter, Schedule and Budget',
    minutes: 14,
    goals: [
      'Write a project charter a sponsor will sign',
      'Find a project’s critical path and know which tasks can slip',
      'Build a bill of materials and send a clear weekly status email',
    ],
    steps: [
      {
        say: 'Most capstones have a sponsor, a real company with a real problem. From today we work like engineers paid to deliver for one.',
        board: {
          title: 'ME 305 · Lesson 9: Charter, schedule, budget',
          lines: [
            'The case: a bakery’s flour-sack lift',
            'The charter: what is in, what is out, who decides',
            'The schedule: tasks, links, the critical path',
            'The budget: a bill of materials',
          ],
        },
      },
      { say: 'The case. A bakery’s staff lift 50 lb flour sacks from the floor to a mixer, many times a shift. Two have hurt their backs. The owner wants a fix.' },
      { say: 'That is a real need. In the U.S., NIOSH publishes a lifting equation that shows why lifting from the floor, often, is risky even at 50 lb.' },
      {
        say: 'Before any design, a one-page charter, signed by the sponsor. It stops the project growing quietly until it cannot be finished.',
        board: {
          title: 'A project charter',
          lines: [
            'Problem: sacks lifted floor to mixer, injuries',
            'Scope in: a lift aid; out: a new mixer, a new floor',
            'Deliverables: prototype, drawings, test report',
            'Budget $1,500 · 14 weeks · decisions by the owner',
            'Success: no hand lift above knee height',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through, the owner asks you to also automate the dough divider. What does the charter tell you to do?',
          replies: [
            'Add it quietly; the customer is always right',
            'Say no and stop answering emails',
            'Raise it as a change of scope, with what it adds in time and cost, for the owner to decide',
            'Start on it and drop the sack lift',
          ],
          right: 2,
          why: 'Scope creep sinks more projects than bad math. You do not refuse; you show the trade: more scope means more time or money, or something else leaves.',
        },
      },
      {
        say: 'Next, the schedule. List the tasks, how long each takes, and what each must wait for. The longest chain through them is the critical path.',
        board: {
          title: 'Tasks (weeks) and what they wait for',
          lines: [
            'A Requirements 2 · B Concepts 3 (after A)',
            'C CAD and drawings 4 (after B)',
            'D Order long-lead parts 5 (after B)',
            'E Build 2 (after C and D) · F Test 2 (after E)',
          ],
        },
      },
      { say: 'A Gantt chart draws these as bars on a calendar. Teams build them in a spreadsheet or tools like Microsoft Project, Smartsheet or Jira.' },
      {
        solve: {
          title: 'The critical path',
          prompt: 'Using the tasks on the board: A 2, B 3 after A, C 4 after B, D 5 after B, E 2 after both C and D, F 2 after E. How many weeks is the shortest the whole project can take?',
          answer: 14,
          unit: 'weeks',
          hints: [
            'Two chains run from A to F: A-B-C-E-F and A-B-D-E-F. Add each.',
            'A-B-C-E-F = 2 + 3 + 4 + 2 + 2 = 13. A-B-D-E-F = 2 + 3 + 5 + 2 + 2. The longer one sets the date.',
          ],
          solution: 'A-B-C-E-F = 13 weeks. A-B-D-E-F = 14 weeks. The project takes the longer: 14 weeks. The critical path runs through D, the long-lead order.',
          after: 'Fourteen weeks, and the ordering task is on the critical path. CAD has one week of slack; the order has none. Order early.',
        },
      },
      { say: 'Slack, or float, is how long a task can slip without moving the end date. CAD has one week. The parts order has zero. Watch zero-slack tasks daily.' },
      {
        say: 'Then the budget. A bill of materials, a BOM, lists every part: number, name, quantity, source and cost. It is also how the shop knows what to buy.',
        board: {
          title: 'A bill of materials (start)',
          lines: [
            'Item · Part no. · Description · Qty · Unit $ · Total',
            '1 · SL-101 · Frame weldment · 1 · $240 · $240',
            '2 · CA-104 · Caster, 4 in, locking · 4 · $18 · $72',
            '3 · SL-201 · Lift arm · 1 · $95 · $95',
            'Keep 10–15% contingency for what you forgot',
          ],
        },
      },
      { say: 'Price each line from a real quote or catalog, with the date. A BOM full of guesses is how a $1,500 budget becomes $2,400.' },
      { say: 'Ask suppliers early for anything with a long lead time: a gearmotor, a custom spring, a casting. Lead time, not cost, is what usually hurts.' },
      { say: 'Last, communication. Sponsors hate surprises more than bad news. A short email every week, at the same time, keeps their trust.' },
      {
        check: {
          ask: 'Your parts order will arrive two weeks late, and it is on the critical path. When should the sponsor hear about it?',
          replies: [
            'In this week’s update, with what you are doing about it',
            'At the final review',
            'Only if they ask',
            'Never, if you can make up the time',
          ],
          right: 0,
          why: 'Tell them early, with a plan: a faster supplier, a temporary part, or a new date. Early bad news gives the sponsor choices; late bad news takes them away.',
        },
      },
      {
        code: {
          title: 'A weekly status email to the sponsor',
          kind: 'write',
          prompt: 'Write this week’s status email to the bakery owner. Say what was done, what comes next, and one risk with what you are doing about it. Keep it short.',
          starter: 'Hi, things are going fine.',
          tests: [
            { name: '50 to 160 words', words: [50, 160] },
            { name: 'Says what was done', uses: '\\b(done|finished|completed)\\b', flags: 'i' },
            { name: 'Says what comes next', uses: '\\bnext\\b', flags: 'i' },
            { name: 'Names a risk or delay', uses: '\\b(risk|late|delay|delayed|behind)\\b', flags: 'i' },
            { name: 'Has at least one number (a date, a week, a cost)', uses: '\\d' },
          ],
          hints: [
            'Three short parts: Done this week. Next week. Risk, and what we are doing about it.',
            'Name a real number: “the casters will arrive in week 7, two weeks late; we have ordered a backup set.”',
          ],
          solution: 'Hi Maria,\n\nDone this week: we finished the CAD model of the lift and checked the frame by hand; it holds 150 lb with a factor of safety of 3.\n\nNext week: drawings to the welding shop on Tuesday, and a cardboard mock-up for your staff to try.\n\nRisk: the gearmotor is now quoted at 6 weeks, which would delay the build by two weeks. We have asked a second supplier and will confirm by Friday.\n\nThanks,\nSam',
          review: 'Short, specific, honest about the risk, and with a plan for it.',
          after: 'That is an email a busy owner reads in thirty seconds and trusts.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain what the critical path is, and why the task with zero slack deserves the most attention.',
          look: ['longest', 'slack', 'end date', 'delay'],
          model: 'The critical path is the longest chain of dependent tasks; its length is the shortest the project can take. Tasks on it have zero slack, so any delay in them moves the end date. Other tasks can slip by their slack without hurting the deadline.',
        },
      },
      { say: 'Next time: what happens after the design is “done” and still has to change. Reviews, revisions and change orders.' },
    ],
    recap: [
      'A one-page charter, signed by the sponsor, fixes the problem, the scope, the deliverables, the budget and who decides.',
      'The critical path is the longest chain of tasks; anything on it with zero slack moves the end date.',
      'A bill of materials lists every part, its quantity, source and cost; keep a contingency.',
      'Send a short status email every week: done, next, and risks with a plan. Bad news early.',
    ],
    words: [
      { term: 'project charter', means: 'a one-page agreement on a project’s problem, scope, deliverables, budget and decision-maker' },
      { term: 'scope creep', means: 'a project quietly growing beyond what was agreed' },
      { term: 'critical path', means: 'the longest chain of dependent tasks, which sets the shortest finish date' },
      { term: 'slack', means: 'how long a task can slip without moving the project’s end date; also called float' },
      { term: 'Gantt chart', means: 'a chart of tasks as bars on a calendar' },
      { term: 'bill of materials', means: 'the BOM: a list of every part, its quantity, source and cost' },
      { term: 'lead time', means: 'how long between ordering a part and having it in hand' },
    ],
    homework: {
      deed: 'Write a one-page charter and a task schedule for a real project of yours',
      how: '1. Pick a real project you mean to do this season: fix a bike, build a shelf, plan a trip, a school project.\n2. Write a charter: the problem, what is in scope and out, the deliverables, a budget, a deadline, and what success looks like.\n3. List six to ten tasks with how long each takes and what each waits for.\n4. Find the critical path by hand, or draw the bars in a spreadsheet as a Gantt chart.\n5. Mark the zero-slack tasks. Keep the page. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'me305-10',
    title: 'On the Job: Reviews, Revisions and Change Orders',
    minutes: 13,
    goals: [
      'Name the design reviews of a project and what each one decides',
      'Control drawings with revision letters and release',
      'Write and cost an engineering change order',
    ],
    steps: [
      {
        say: 'A design is never finished; it is released. Today: how companies decide a design is ready, and how they change it safely afterward.',
        board: {
          title: 'ME 305 · Lesson 10: Reviews and changes',
          lines: [
            'Gates: concept, preliminary and critical reviews',
            'Release: the drawing becomes the law',
            'Revisions: A, B, C, each one recorded',
            'Change orders: what, why, cost and who approves',
          ],
        },
      },
      {
        say: 'Most companies review a design at gates. Each gate has a question it answers, and the team may not pass until it is answered.',
        board: {
          title: 'The common design reviews',
          lines: [
            'Concept review: the right problem, the right concept?',
            'PDR, preliminary: does the layout meet the requirements?',
            'CDR, critical: drawings complete, analysis done, buy?',
            'Production readiness: can we make it every time?',
          ],
        },
      },
      { say: 'Back to the bakery lift. At its critical design review the welding shop, the owner and a second engineer read every drawing before parts are bought.' },
      { say: 'The reviewer’s job is to find problems, not to be polite. The presenter’s job is to bring the evidence and to write down every action item.' },
      {
        check: {
          ask: 'At the CDR a reviewer asks for a fatigue check you have not done. What is the right response?',
          replies: [
            'Argue that fatigue does not matter for a lift',
            'Record it as an action item, with an owner and a due date, and close it before release',
            'Promise to do it after the parts are made',
            'Remove the reviewer from the meeting',
          ],
          right: 1,
          why: 'A lift is loaded and unloaded thousands of times, so fatigue is real. An action item with an owner and a date is how a review’s findings get done.',
        },
      },
      {
        say: 'Once a drawing is released, it is the contract with the shop. It may not be edited quietly. Each change gets a new revision letter.',
        board: {
          title: 'Revision control on a drawing',
          lines: [
            'Rev A: first release, the date, who approved it',
            'Rev B: hole moved 5 mm; ECO 0142',
            'Revision block on the drawing lists every change',
            'The shop builds only from the current released rev',
          ],
        },
      },
      { say: 'Companies keep drawings in a PDM or PLM system: product data or product lifecycle management. It tracks versions, approvals and who has what.' },
      { say: 'The worst shop-floor error is a part built to an old revision. Mark printed copies “uncontrolled”, and always check the rev before you cut metal.' },
      {
        say: 'A change to a released design goes through an engineering change order, an ECO. It says what changes, why, what it costs and who signed.',
        board: {
          title: 'An engineering change order',
          lines: [
            'What: lift arm wall 3 mm → 4 mm (drawing SL-201)',
            'Why: test showed 2 mm deflection; target 1 mm',
            'Effect: parts in stock, on order, in the field',
            'Disposition: rework, use as is, or scrap',
            'Cost, schedule, and the approvers’ signatures',
          ],
        },
      },
      { say: 'Every ECO is reviewed by the people it touches: design, the shop, purchasing, quality. One person’s small change is another’s scrapped batch.' },
      { say: 'Disposition is the money question. Ten arms in stock: can they be reworked, used as they are for the prototype, or must they be scrapped?' },
      {
        solve: {
          title: 'Cost an engineering change',
          prompt: 'The ECO needs 6 hours of engineering at $85 an hour to update the model and drawings, and 120 arms already made must each be reworked at $3.50 a part. What does the change cost, in dollars?',
          answer: 930,
          unit: 'dollars',
          hints: [
            'Engineering: 6 × $85. Rework: 120 × $3.50.',
            '$510 + $420.',
          ],
          solution: 'Engineering = 6 × 85 = $510. Rework = 120 × 3.50 = $420. Total = $930.',
          after: '$930 now. The same change after a thousand units shipped would mean a recall. That is why changes get cheaper the earlier you make them.',
        },
      },
      { say: 'A rough rule many companies quote: a change costs about ten times more at each later stage. Found in CAD, minutes. Found in the field, a recall.' },
      {
        check: {
          ask: 'You find a better radius for a corner the day after the drawing is released. The part is not made yet. What do you do?',
          replies: [
            'Edit the released drawing quietly; nothing is made yet',
            'Raise an ECO and release Rev B, even though it is small',
            'Tell the machinist by phone to use the new radius',
            'Leave it; a released drawing can never change',
          ],
          right: 1,
          why: 'Every change to a released drawing gets an ECO and a new revision, however small. A phone call leaves the drawing wrong and the next batch wrong too.',
        },
      },
      {
        note: {
          prompt: 'Write the parts of an engineering change order, as you would fill them in for a change to something you own.',
          example: 'What changes, why, what it affects (stock, orders, field), disposition (rework, use as is, scrap), cost and who approves.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the rules of the trade itself. Standards, liability, and the ethics of an engineer whose name is on the drawing.' },
    ],
    recap: [
      'Design reviews are gates — concept, preliminary, critical, production — each answering one question.',
      'A released drawing is the contract with the shop; each change gets a new revision letter.',
      'An engineering change order records what, why, the effect on parts, the disposition, the cost and the approvals.',
      'A change costs far more the later it is made, so find it in review, not in the field.',
    ],
    words: [
      { term: 'design review', means: 'a gate where others judge whether a design may move to the next stage' },
      { term: 'CDR', means: 'critical design review: the last review before parts are bought or made' },
      { term: 'release', means: 'approving a drawing so it can be used to make parts' },
      { term: 'revision', means: 'a lettered version of a released drawing, each change recorded' },
      { term: 'ECO', means: 'engineering change order: the formal request and record of a change to a released design' },
      { term: 'disposition', means: 'what happens to parts already made after a change: rework, use as is, or scrap' },
      { term: 'PLM', means: 'product lifecycle management: software that controls a product’s files, versions and approvals' },
    ],
    homework: {
      deed: 'Write a real engineering change order for something you own',
      how: '1. Pick something you have made or set up that should change: a shelf, a desk layout, a bike fit, a document template.\n2. Fill in a one-page ECO: what changes, why (with a number if you can), what it affects, the disposition of anything existing, the cost in money and hours, and who approves (you, or a family member).\n3. Give the old version Rev A and the new one Rev B, with the date.\n4. Make the change if it is safe and simple, and note the result on the ECO. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'me305-11',
    title: 'On the Job: Standards, Liability and Ethics',
    minutes: 14,
    goals: [
      'Name the standards and agencies that govern a machine’s design in the U.S.',
      'Recognize design, manufacturing and warning defects in product liability',
      'Apply an engineering code of ethics to a real pressure to cut a corner',
    ],
    steps: [
      {
        say: 'Your name will go on drawings that other people trust with their bodies. Today: the rules that come with that, and the pressure to bend them.',
        board: {
          title: 'ME 305 · Lesson 11: Standards and ethics',
          lines: [
            'Standards: the shared rules of the trade',
            'Liability: when a product hurts someone',
            'Ethics: safety of the public comes first',
            'The case: a cheaper bolt, swapped in quietly',
          ],
        },
      },
      { say: 'Standards are written by bodies like ASME, ASTM, SAE and ISO. They let a bolt from one maker fit a nut from another, and a drawing mean one thing.' },
      {
        say: 'Some standards you have met. Others matter on the bakery lift: what its fasteners are, and the safety rules of the place it is used.',
        board: {
          title: 'Rules a U.S. machine designer meets',
          lines: [
            'ASME Y14.5: what the drawing means',
            'SAE J429: inch bolt grades and their strengths',
            'OSHA: safety in the workplace (the bakery)',
            'CPSC: safety of products sold to consumers',
            'Codes for special kit: lifts, pressure vessels',
          ],
        },
      },
      { say: 'Standards are a floor, not a ceiling. Meeting one does not prove a design safe. It proves you did at least what the trade agreed on.' },
      {
        say: 'Now the case. Purchasing finds bolts at half the price and swaps them in. Your drawing calls for grade 5. These heads have no marks at all.',
        board: {
          title: 'SAE J429 bolt grades (inch bolts)',
          lines: [
            'Grade 2: no head marks · proof 55 ksi (¼–¾ in)',
            'Grade 5: 3 radial lines · proof 85 ksi (¼–1 in)',
            'Grade 8: 6 radial lines · proof 120 ksi',
            'Proof strength: the stress it takes without set',
          ],
        },
      },
      {
        check: {
          ask: 'A bolt head shows three short radial lines. What grade is it, under SAE J429?',
          replies: ['Grade 2', 'Grade 5', 'Grade 8', 'It cannot be told from the head'],
          right: 1,
          why: 'Three radial lines mark grade 5; six mark grade 8; no lines usually means grade 2. Metric bolts are marked with numbers instead, like 8.8 or 10.9.',
        },
      },
      { say: 'The bolts in the lift arm carry 40 ksi of tensile stress at the design load. Work out what the swap does to the factor of safety.' },
      {
        solve: {
          title: 'The cheaper bolt’s factor of safety',
          prompt: 'A bolt carries 40 ksi at the design load. Grade 5’s proof strength is 85 ksi, a factor of safety of about 2.1. The unmarked bolts are grade 2, proof 55 ksi. What is their factor of safety against proof strength?',
          answer: 1.375,
          tolerance: 0.01,
          hints: [
            'Factor of safety = proof strength ÷ working stress.',
            '55 ÷ 40.',
          ],
          solution: 'Grade 2: 55 ÷ 40 = 1.375. Grade 5 was 85 ÷ 40 = 2.125. The swap takes away more than a third of the margin, on a lift used by people.',
          after: '1.4 against 2.1. The drawing said grade 5 for a reason. A cheaper part is a design change, and it needs an ECO and your analysis.',
        },
      },
      {
        lab: {
          title: 'Pulling a grade 5 and an unmarked bolt',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has two 3/8 in bolts in the tensile grips: a grade 5 with three lines, and one with a blank head.',
          steps: [
            {
              do: 'Compare the heads with a magnifier',
              see: 'The grade 5 head has three raised lines and the maker’s mark. The other is smooth: no grade, no maker. You cannot trace it to anyone.',
            },
            {
              do: 'Pull the blank-headed bolt to failure',
              see: 'It stretches early, necks a long way, and breaks at about 5,400 lb. The threads near the break are visibly stretched.',
            },
            {
              do: 'Pull the grade 5 bolt',
              see: 'It holds much longer and lets go with a bang at about 9,500 lb, with far less stretch before it breaks.',
            },
            {
              do: 'Decide what the result means',
              ask: 'The blank bolt broke at about 57% of the grade 5’s load. What do you tell purchasing?',
              replies: [
                'The swap is fine; both broke well above the working load',
                'The swap is a design change: it needs analysis and an ECO, and these bolts fail it',
                'Use the blank bolts only on Fridays',
              ],
              right: 1,
              why: 'Strength sits in the margin you designed. A part that cannot be traced to a grade or a maker cannot be trusted on a lift. Say so in writing, with the test data.',
            },
          ],
          record: 'In your own words: why is a part with no markings a risk, even if one sample tests well?',
          after: 'Counterfeit and unmarked fasteners turn up in real supply chains. Engineers who check heads and certificates catch them.',
        },
      },
      { say: 'Now liability. In the U.S., a maker can be held liable when a product with a defect injures someone. Courts look for three kinds of defect.' },
      {
        say: 'A design defect is in every unit. A manufacturing defect is in the ones made wrong. A warning defect is a hazard nobody was told about.',
        board: {
          title: 'Three kinds of product defect',
          lines: [
            'Design: every unit is unsafe as drawn',
            'Manufacturing: some units differ from the drawing',
            'Warning: a hazard with no adequate instruction',
            'Your best defense: records — analysis, tests, reviews',
          ],
        },
      },
      { say: 'Ethics ties it together. The NSPE Code of Ethics begins: hold paramount the safety, health and welfare of the public.' },
      { say: 'If you are overruled where lives are at risk, the code says to notify your employer or client, and other authority if needed. In writing, with facts.' },
      {
        check: {
          ask: 'Your manager says ship the lift with the cheaper bolts, since the sponsor will never know. What does the NSPE code ask of you?',
          replies: [
            'Do as you are told; it is the manager’s decision',
            'Ship it and keep quiet',
            'Object in writing with the test data, and refuse to approve it while the public is at risk',
            'Quietly swap the bolts back at night',
          ],
          right: 2,
          why: 'Public safety comes first. State your objection clearly, in writing, with the evidence, and do not sign off. Escalate if needed. A secret fix leaves no record.',
        },
      },
      { say: 'In the U.S. an engineer who seals drawings for the public is licensed: pass the FE exam, gain experience, pass the PE exam. Rules vary by state.' },
      {
        explain: {
          ask: 'Explain why swapping a cheaper bolt is an engineering decision, not only a purchasing one.',
          look: ['factor of safety', 'grade', 'ECO', 'safety'],
          model: 'The bolt’s grade sets its strength, so it sets the factor of safety the design was analyzed for. A cheaper grade changes that margin, so it is a design change: it needs analysis, an ECO and an engineer’s approval, because people’s safety depends on it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last case of the unit: buying the parts. Quotes, suppliers, and checking the first part off the line.' },
    ],
    recap: [
      'Standards from ASME, ASTM, SAE and ISO are the trade’s shared floor, not proof that a design is safe.',
      'SAE J429 bolt grades are read from the head: no lines grade 2, three lines grade 5, six lines grade 8.',
      'U.S. product liability looks for design, manufacturing and warning defects; records are your best defense.',
      'Engineers hold the public’s safety paramount: object in writing, with evidence, and do not sign off.',
    ],
    words: [
      { term: 'standard', means: 'a published, agreed rule for how something is made, tested or drawn' },
      { term: 'proof strength', means: 'the stress a fastener can carry without taking a permanent set' },
      { term: 'product liability', means: 'a maker’s legal responsibility for injuries caused by a defective product' },
      { term: 'design defect', means: 'a flaw in the design itself, present in every unit made' },
      { term: 'code of ethics', means: 'a profession’s written duties; the NSPE code puts public safety first' },
      { term: 'PE', means: 'professional engineer: a state license to seal engineering work for the public' },
    ],
    homework: {
      deed: 'Read the NSPE Code of Ethics and write how you would handle one hard case',
      how: '1. Read the NSPE Code of Ethics (the link), at least the Fundamental Canons and section II.1.\n2. Pick a real product you own and find one standard or safety mark on it (UL, a bolt grade, a CPSC warning label). Write what it tells you.\n3. Write half a page: your manager wants to ship something you believe is unsafe. What do you say, to whom, and in what order? Quote the code. About 30 minutes.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'me305-12',
    title: 'On the Job: Suppliers, Quotes and the First Article',
    minutes: 13,
    goals: [
      'Send a request for quote and compare quotes on more than price',
      'Find the break-even quantity between two ways of making a part',
      'Run a first article inspection and decide what to do with a bad part',
    ],
    steps: [
      {
        say: 'Few companies make every part themselves. Today the bakery lift goes out for quotes, and the first part comes back to be checked.',
        board: {
          title: 'ME 305 · Lesson 12: Buying the parts',
          lines: [
            'RFQ: ask several shops to quote',
            'Compare: price, tooling, lead time, quality',
            'Break-even between two processes',
            'First article: check part one against the drawing',
          ],
        },
      },
      { say: 'A request for quote, an RFQ, sends the released drawing, the quantity, the material, any finish and the date you need it by, to three or so shops.' },
      { say: 'A vague RFQ gets a vague price. Say the revision letter, the quantity breaks you might buy, the inspection you expect and the delivery address.' },
      {
        say: 'The quotes come back. The lowest unit price is rarely the whole story.',
        board: {
          title: 'Comparing quotes',
          lines: [
            'Unit price, at each quantity break',
            'Tooling or NRE: one-time costs (a die, a fixture)',
            'Lead time, and minimum order quantity',
            'Quality: their inspection, certifications, history',
            'Their DFM notes: changes that would save money',
          ],
        },
      },
      { say: 'NRE means non-recurring engineering: paid once, however many parts you buy. A stamping die is NRE. It makes each part cheap, but you pay for it first.' },
      {
        check: {
          ask: 'Shop A quotes $4.10 a part and 3 weeks. Shop B quotes $3.95 and 11 weeks. The parts are on your critical path. Which is likely better?',
          replies: [
            'B, because it is cheaper',
            'A: eight weeks on the critical path costs far more than 15 cents a part',
            'Neither; build them yourself',
            'Split the order evenly',
          ],
          right: 1,
          why: 'Price is one line. Lead time on the critical path delays the whole project, and that costs more than a few cents a part on a small order.',
        },
      },
      {
        say: 'Now the hanger arm in volume: laser-cut and bent, or stamped? Laser cutting has no tooling but costs more per part. Stamping is the reverse.',
        board: {
          title: 'Two ways to make the arm',
          lines: [
            'Laser cut and bend: $0 tooling · $4.20 a part',
            'Stamping: $3,000 die · $0.90 a part',
            'Total cost = tooling + quantity × unit cost',
            'Break-even: where the two totals are equal',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even quantity',
          prompt: 'Laser: $0 tooling and $4.20 a part. Stamping: a $3,000 die and $0.90 a part. At how many parts do the two cost the same? (Round to the nearest whole part.)',
          answer: 909,
          tolerance: 1,
          unit: 'parts',
          hints: [
            'Set them equal: 4.20 n = 3,000 + 0.90 n.',
            '3.30 n = 3,000, so n = 3,000 ÷ 3.30.',
          ],
          solution: '4.20 n = 3,000 + 0.90 n → 3.30 n = 3,000 → n = 909.1. Below about 909 parts the laser is cheaper; above it, the die pays for itself.',
          after: 'About 910. For a hundred prototypes, laser. For ten thousand a year, the die: every part past 910 saves money.',
        },
      },
      { say: 'Check the first part off the line against all the drawing says: a first article inspection, or FAI. Aerospace uses the AS9102 form.' },
      { say: 'The inspector numbers every dimension and note on the drawing with a balloon, then records a measured value against each balloon.' },
      {
        lab: {
          title: 'First article inspection of a turned pin',
          at: 1,
          intro: 'Come over to the lathe. Hollis has the first pin of an order of 200. The drawing has six ballooned dimensions. Let us check them all.',
          steps: [
            {
              do: 'Check the drawing’s revision against the order',
              see: 'The order says Rev C. The drawing in the folder says Rev C. Good: we are checking against the right drawing.',
            },
            {
              do: 'Measure balloons 1 to 5',
              see: 'Diameter 12.00/11.97: 11.985. Length 40 ±0.1: 40.04. Chamfer, groove width and groove depth all inside their limits. Each value goes on the FAI sheet.',
            },
            {
              do: 'Measure balloon 6, the groove’s position',
              see: 'Called 25.0 ±0.1 mm from the end. It measures 25.3 mm.',
            },
            {
              do: 'Decide what happens next',
              ask: 'One dimension is out. What should happen to the order?',
              replies: [
                'Run all 200; one dimension does not matter',
                'Stop: write an NCR, fix the setup, then inspect a new first piece',
                'Change the drawing to 25.3 so it passes',
              ],
              right: 1,
              why: 'A first article failure means the setup is wrong, and every part after it will be too. Record it, fix the cause, and re-inspect before the run.',
            },
          ],
          record: 'In your own words: why check the first part so carefully, instead of checking a few at the end?',
          after: 'Hollis finds the stop on his lathe set 0.3 mm off. One part is scrap instead of two hundred. That is what an FAI is for.',
        },
      },
      {
        say: 'A part that does not meet the drawing gets a nonconformance report, an NCR. A review board then decides its disposition.',
        board: {
          title: 'When parts do not conform',
          lines: [
            'NCR: what is wrong, how many, how found',
            'Disposition: rework, use as is, return or scrap',
            '“Use as is” needs engineering to sign: it still works',
            'Corrective action: fix the cause, not only the part',
          ],
        },
      },
      { say: 'Rework means fixing the part to meet the drawing. Return means sending it back to the supplier. Scrap means it is thrown away.' },
      { say: 'Corrective action is the step teams skip. Sorting out the bad parts fixes today. Finding why the stop moved fixes next month too.' },
      {
        check: {
          ask: 'A batch of brackets has a hole 0.5 mm off. Engineering checks and finds it still fits and is strong enough. What is the right disposition?',
          replies: [
            'Use as is, with an engineer’s signed NCR, and fix the cause',
            'Scrap them all',
            'Ship them and say nothing',
            'Change the drawing so the parts pass',
          ],
          right: 0,
          why: '“Use as is” is legitimate when engineering shows the part still meets its function, and signs for it. The cause still gets fixed so the next batch is right.',
        },
      },
      {
        note: {
          prompt: 'List what you would put in a request for quote, and the five things you would compare on the quotes that come back.',
          example: 'RFQ: drawing and rev, quantity breaks, material, finish, inspection, date, address. Compare: unit price, tooling, lead time, quality, their DFM notes.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the job unit. Next, your own project: one real design of yours, from the plan to the finished thing.' },
    ],
    recap: [
      'An RFQ sends the released drawing and its revision, quantities, material, finish, inspection and a date.',
      'Compare quotes on unit price, tooling, lead time, quality and their suggestions, not price alone.',
      'Break-even quantity = tooling ÷ the difference in unit cost; past it, the tooling pays for itself.',
      'Inspect the first article against every ballooned dimension; a failure stops the run until the cause is fixed.',
    ],
    words: [
      { term: 'RFQ', means: 'request for quote: a request to suppliers to price a part from its drawing' },
      { term: 'NRE', means: 'non-recurring engineering: one-time costs such as tooling, paid however many parts are made' },
      { term: 'break-even quantity', means: 'the number of parts at which two ways of making them cost the same' },
      { term: 'first article inspection', means: 'checking the first part made against every requirement of the drawing' },
      { term: 'ballooned drawing', means: 'a drawing with every dimension numbered for inspection' },
      { term: 'NCR', means: 'nonconformance report: the record of a part that does not meet its drawing' },
      { term: 'corrective action', means: 'a fix to the cause of a problem, so it does not happen again' },
    ],
    homework: {
      deed: 'Compare three real quotes for one product and find a break-even',
      how: '1. Pick something you could buy or have made: custom T-shirts, printed stickers, a 3D print, business cards.\n2. Get three real prices online (an online quote tool or a price list — no purchase needed), for two quantities, with setup fees and delivery time.\n3. Put them in a table: unit price, one-time cost, lead time, minimum order and anything about quality.\n4. Work out the break-even quantity between the two cheapest, and write which you would choose and why in three sentences. About 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'me305-13',
    title: 'Your Project: Plan a Stand, a Holder or a Hook',
    minutes: 14,
    goals: [
      'Choose one small, real design project of your own and write its need',
      'Turn the need into requirements and pick a concept with a decision matrix',
      'Run a tip-over check on paper and plan the parts, cost and schedule',
    ],
    steps: [
      {
        say: 'Welcome to your project. In four lessons you will design, build, test and show one small thing of your own. Everything from this class goes in.',
        board: {
          title: 'ME 305 · Lesson 13: Plan your project',
          lines: [
            '13 Plan: need, requirements, concept, schedule',
            '14 Do: model it in CAD, then build Rev A',
            '15 Check: test every requirement, improve to Rev B',
            '16 Finish and show: report, review, portfolio',
          ],
        },
      },
      { say: 'Pick a real annoyance in your own home: a phone or tablet stand, a cable holder, a desk organizer, a headphone hook that sits on a desk.' },
      { say: 'Keep it small and hand-built: cardboard, foam board or scrap wood, with a ruler, a craft knife, glue and tape. Aim to spend under $15.' },
      { say: 'Keep it safe. No power tools, no drilling into walls, no wiring, and nothing that holds a person or a heavy load overhead. Those need a pro.' },
      {
        say: 'My sample: I follow recipes on a tablet in the kitchen. It lies flat, I bend my neck, and flour gets on it. That is the need, with no solution in it.',
        board: {
          title: 'Sample requirements: a tablet stand',
          lines: [
            'Holds a 0.7 kg tablet at 60–70° from the counter',
            'Does not tip under a 3 N push at the top of the screen',
            'Folds to 25 mm thick or less, to fit a drawer',
            'Materials under $10; built in 2 hours or less',
            'Each one tested: weigh, push, measure, time',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a good requirement for your stand?',
          replies: [
            'The stand shall be sturdy',
            'The stand shall use a hinge',
            'The stand shall not tip under a 3 N push at the screen’s top, 3 trials',
            'The stand shall look modern',
          ],
          right: 2,
          why: 'It has a number, a unit and a test, and names no solution. “Sturdy” and “modern” cannot be tested, and “a hinge” is a solution, the fault from lesson 5.',
        },
      },
      { say: 'Now three concepts. Sketch each by hand: an easel with a back leg, a folded triangle, and two slotted pieces that cross. Then score them.' },
      {
        say: 'Here is my decision matrix, built the way you learned in lesson 1. Then move a weight by 0.1, as in lesson 5, to see if the winner holds.',
        board: {
          title: 'Decision matrix: three concepts',
          lines: [
            'Weights: Stable 0.4 · Folds flat 0.3 · Easy build 0.3',
            'Easel: 4, 4, 3 → 1.6 + 1.2 + 0.9 = 3.7',
            'Triangle: 5, 2, 5 → 2.0 + 0.6 + 1.5 = 4.1',
            'Slotted cross: 3, 5, 4 → 1.2 + 1.5 + 1.2 = 3.9',
          ],
        },
      },
      { say: 'The triangle wins, but the slotted cross is close. Close scores mean you should keep the runner-up in your notes in case the winner fails a test.' },
      {
        say: 'One check decides a stand early: will it tip when you tap the screen? It tips about its back edge, so compare the two turning moments there.',
        board: {
          title: 'The tip check',
          lines: [
            'W = weight of stand + tablet, in N',
            'd = from the back edge to the center of gravity',
            'F = the push, applied at height h',
            'Stays put if W × d ≥ F × h',
            'So d ≥ F × h ÷ W',
          ],
        },
      },
      {
        solve: {
          title: 'How far forward must the weight sit?',
          prompt: 'Stand plus tablet weigh 8 N. A finger pushes level, toward the back, with 3 N at the top of the screen, 180 mm above the counter. How far in front of the back edge must the combined center of gravity sit so the stand does not tip, in mm?',
          answer: 67.5,
          tolerance: 0.5,
          unit: 'mm',
          hints: [
            'Take moments about the back edge: W × d must be at least F × h.',
            'd = F × h ÷ W = 3 × 180 ÷ 8.',
          ],
          solution: 'Moments about the back edge: 8 × d ≥ 3 × 180 = 540 N·mm. d ≥ 540 ÷ 8 = 67.5 mm. The back leg must reach at least 67.5 mm behind the center of gravity.',
          after: 'About 68 mm. Now you know how long the back leg must be before you cut a single piece of cardboard.',
        },
      },
      { say: 'Last, the plan. A bill of materials with prices, as in lesson 9, and five or six tasks with dates. Even a small project needs a deadline.' },
      { say: 'And a short risk list, like the FMEA of lesson 3: the three likeliest ways it could fail, how bad each would be, and how you will check for it.' },
      {
        check: {
          ask: 'Halfway through planning, you want to add a built-in phone charger wired to the wall. What does a good plan do with it?',
          replies: [
            'Add it; more features score better',
            'Leave it out of scope: mains wiring is not a safe home build',
            'Wire it in after the deadline',
            'Swap the whole project for it',
          ],
          right: 1,
          why: 'Scope stays fixed unless there is a good reason, as the charter taught in lesson 9. Wiring to the mains is also work for a qualified electrician, not a home project.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s need in two sentences, with no solution in it, and three requirements with a number and a test each.',
          example: 'Need: my tablet lies flat while I cook and I crane my neck. Requirements: holds 0.7 kg at 60–70°; no tip under 3 N; folds under 25 mm.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this plan, done in real life. Choose your own project. It does not have to be a stand, as long as it is small, useful and safe.' },
    ],
    recap: [
      'Pick one small, real, hand-built project, safe to make at home, and write its need with no solution in it.',
      'Write requirements with a number, a unit and a test; score three concepts and check the winner holds.',
      'Tip check: the stand stays put if W × d ≥ F × h, so the base must reach far enough behind the weight.',
      'Plan the parts and cost, the tasks and dates, and the three likeliest failures before you build.',
    ],
    words: [
      { term: 'need statement', means: 'one or two sentences on the problem and who has it, with no solution in it' },
      { term: 'center of gravity', means: 'the point where the whole weight of an object can be taken to act' },
      { term: 'tipping moment', means: 'a force times its height above the edge a body would tip about' },
      { term: 'runner-up concept', means: 'the second-best concept, kept in case the winner fails' },
    ],
    homework: {
      deed: 'Write a one-page plan for your own small design project',
      how: '1. Pick a real annoyance at home that a small hand-built object could fix: a stand, a holder, an organizer, a desk hook. No power tools, wall drilling or wiring.\n2. Write the need in two sentences with no solution in it.\n3. Write four or five requirements, each with a number, a unit and a test.\n4. Sketch three concepts and score them in a decision matrix with weights that add to 1.\n5. Do one quick hand check, such as the tip check, with your own numbers.\n6. List materials with prices, five or six tasks with dates, and the three likeliest failures. Keep the page. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'me305-14',
    title: 'Your Project: Model It and Build Rev A',
    minutes: 14,
    goals: [
      'Model your design in free CAD and make a simple drawing of it',
      'Build a first prototype, Rev A, safely with hand tools',
      'Work out the force a part carries and keep a log of every change',
    ],
    steps: [
      {
        say: 'Today you make it real. First in CAD, so you can measure it before you cut. Then in cardboard, so you can hold it and learn from it.',
        board: {
          title: 'ME 305 · Lesson 14: Model it, build Rev A',
          lines: [
            'Model it in free CAD, in the units you build in',
            'A drawing someone else could build from',
            'Cut, fold and glue Rev A, safely',
            'Log every change you make on the way',
          ],
        },
      },
      { say: 'Free CAD tools are good today. Onshape has a free plan whose files are public. FreeCAD is free and open source. Either does this job.' },
      { say: 'Model it as in lesson 2: a sketch, fully constrained, then extrude. Use your real board thickness, about 4 mm for common box cardboard.' },
      {
        say: 'For a part folded from one sheet, draw the flat pattern: the shape unfolded on the table before you fold it.',
        board: {
          title: 'A flat pattern for cardboard',
          lines: [
            'Solid lines: cut all the way through',
            'Dashed lines: score and fold',
            'An arrow for the flute direction',
            'Add glue tabs about 15 mm wide',
          ],
        },
      },
      { say: 'Then the drawing: a title block, Rev A, the units, the scale, and the key sizes. Put tolerances that match a craft knife.' },
      {
        check: {
          ask: 'What general tolerance fits a part cut by hand from cardboard?',
          replies: [
            '±0.01 mm',
            '±0.1 mm',
            'About ±1 mm',
            'No tolerance at all',
          ],
          right: 2,
          why: 'A knife and a steel ruler hold about a millimeter. Asking for ±0.01 mm is the gold-plating fault from lesson 5, and no tolerance at all leaves the fit to luck.',
        },
      },
      {
        say: 'Now build it, safely. Most home workshop cuts come from a knife that slips. These rules stop that.',
        board: {
          title: 'Cutting safely',
          lines: [
            'A cutting mat or scrap board under the work',
            'A steel ruler, your fingers behind its edge',
            'Cut away from your hand and body',
            'Several light passes, not one hard one',
            'Retract the blade every time you put it down',
          ],
        },
      },
      { say: 'For glue, white craft glue or tape works well. A hot glue gun can burn: use a low-temperature one and keep your fingers off the bead.' },
      {
        lab: {
          title: 'Building a cardboard prototype',
          at: 0,
          intro: 'Come over to the demonstration table. Here are cardboard sheets, a mat, a steel ruler and a knife. Let us learn the board before we build.',
          steps: [
            {
              do: 'Look at the cut edge of a sheet',
              see: 'Between two flat skins runs a wavy layer, the flutes, like tiny tunnels all running one way. The board is about 4 mm thick.',
            },
            {
              do: 'Bend two strips, one cut along the flutes, one across',
              ask: 'Held at one end, which strip sags less?',
              replies: [
                'The one with the flutes running along its length',
                'The one with the flutes running across it',
                'They sag the same',
              ],
              right: 0,
              why: 'Flutes running along the strip act like little tubes along the span, so it bends far less. Across the flutes, it folds easily between them. Put long parts with the flutes along them.',
            },
            {
              do: 'Score a fold line with a blunt pen, then fold',
              see: 'The fold is crisp and straight, right on the line. An unscored fold wanders and crushes the board.',
            },
            {
              do: 'Dry-fit the lip before gluing',
              ask: 'The lip comes out 4 mm short of the CAD model. What is the likely cause?',
              replies: [
                'The knife was dull',
                'The model ignored the board’s thickness at the fold',
                'Cardboard shrinks overnight',
              ],
              right: 1,
              why: 'Every fold eats about one board thickness. Real sheet metal shops allow for it with a bend allowance. Fix the model, and the next one fits.',
            },
          ],
          record: 'In your own words: why dry-fit a part before you glue it?',
          after: 'Two lessons learned for the cost of one sheet of cardboard. That is what Rev A is for.',
        },
      },
      { say: 'Mark each change on the drawing by hand, in red, as you go. That is a redline. In lesson 10 it became an ECO; at home, a dated note will do.' },
      {
        say: 'Now one force. The tablet leans back on the stand, and its weight tries to slide it down the slope. The lip at the bottom stops it.',
        board: {
          title: 'The force on the lip',
          lines: [
            'Back face at θ from the counter',
            'Down the slope: W × sin θ, taken by the lip',
            'Into the back face: W × cos θ',
            'Leave out friction; it only helps',
          ],
        },
      },
      {
        solve: {
          title: 'The load on the lip',
          prompt: 'A 0.7 kg tablet rests on a back face tilted 65° from the counter (g = 9.81 m/s²). Leaving out friction, what force does the lip carry, in newtons? (Two decimal places.)',
          answer: 6.22,
          tolerance: 0.05,
          unit: 'N',
          hints: [
            'The weight is W = 0.7 × 9.81 N.',
            'The lip takes the part along the slope: W × sin 65°, and sin 65° ≈ 0.906.',
          ],
          solution: 'W = 0.7 × 9.81 = 6.87 N. Along the slope: 6.87 × sin 65° = 6.87 × 0.906 = 6.22 N. Into the back face: 6.87 × cos 65° = 2.90 N.',
          after: 'About 6.2 N, roughly the weight of the whole tablet. The lip carries nearly all of it, so glue it with tabs on both faces.',
        },
      },
      { say: 'Rev A is a works-like prototype: it tests the function, not the looks. It may be ugly. It has to hold, fold and not tip.' },
      {
        check: {
          ask: 'Why build Rev A in cardboard before making a final one in wood?',
          replies: [
            'Cardboard is stronger than wood',
            'It is fast and cheap, so mistakes cost minutes, not days',
            'Reviewers prefer cardboard',
            'Wood cannot be modeled in CAD',
          ],
          right: 1,
          why: 'A cheap first prototype finds the mistakes, like the short lip, while they are cheap to fix. Teams use foam, cardboard and 3D prints the same way.',
        },
      },
      {
        note: {
          prompt: 'List each change you made between your CAD model and the Rev A you built, and why each one was needed.',
          example: 'Lip 4 mm longer: the fold ate one board thickness. Back leg flutes turned lengthwise: it sagged. Glue tabs widened to 15 mm: they peeled.',
        },
      },
      { pause: PAUSE },
      { say: 'Take photos at every stage: the sketch, the CAD, the flat pattern, the build. Later they become your portfolio page.' },
      { say: 'Your homework is to model and build your Rev A, in real life. Keep the log. It does not need to be pretty. It needs to be honest.' },
    ],
    recap: [
      'Model in free CAD with the real material thickness; draw the flat pattern with cut lines, fold lines and flute direction.',
      'Give hand-made parts honest tolerances, about ±1 mm, and log every change in red as you go.',
      'Cut on a mat with a steel ruler, away from your body, in light passes; retract the blade.',
      'On a tilted back face the lip carries W × sin θ; dry-fit first, then glue.',
    ],
    words: [
      { term: 'flat pattern', means: 'a folded part drawn unfolded, with its cut and fold lines' },
      { term: 'flutes', means: 'the wavy middle layer of corrugated cardboard' },
      { term: 'redline', means: 'a change marked by hand on a drawing, before it is formally updated' },
      { term: 'works-like prototype', means: 'an early model built to test how a design works, not how it looks' },
      { term: 'dry-fit', means: 'assembling parts without glue or fasteners to check they fit' },
    ],
    homework: {
      deed: 'Model your project in free CAD and build its first prototype, Rev A',
      how: '1. Model your design in a free CAD tool such as FreeCAD or Onshape’s free plan, with your real material thickness.\n2. Make a one-page drawing: title block, Rev A, units, key sizes and a ±1 mm general tolerance. Export it as a PDF.\n3. Build Rev A from cardboard, foam board or scrap wood with hand tools: a mat, a steel ruler, a knife or scissors, glue and tape. Cut away from your body. No power tools.\n4. Dry-fit before you glue, and log every change with the date.\n5. Photograph each stage. About 45 minutes.',
      link: 'https://www.freecad.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'me305-15',
    title: 'Your Project: Test It, Find the Cause, Build Rev B',
    minutes: 14,
    goals: [
      'Test your prototype against every requirement with a written plan and log',
      'Find the root cause of a failure and change one thing to fix it',
      'Build Rev B and retest every requirement, not only the one that failed',
    ],
    steps: [
      {
        say: 'Rev A is built. Now we find out if it meets the requirements you wrote. Not whether it looks right: whether it passes.',
        board: {
          title: 'ME 305 · Lesson 15: Test and improve',
          lines: [
            'A test plan: one line per requirement',
            'Test with a stand-in weight, not the real tablet',
            'Log every trial; judge pass or fail',
            'Find the cause, change one thing, retest all',
          ],
        },
      },
      { say: 'Write the plan first, as in lesson 4: for each requirement, the test, how many trials, and the pass mark. At least three trials each.' },
      {
        say: 'Here is my plan for the tablet stand.',
        board: {
          title: 'Sample test plan',
          lines: [
            'Load: 0.7 kg stand-in for 10 min; no sag, no slip',
            'Tip: level push at screen top; pass at 3 N, 3 trials',
            'Angle: phone level app on the back face; 60–70°',
            'Fold: thickness with a ruler; 25 mm or less',
            'Cost and time: from receipts and the log',
          ],
        },
      },
      { say: 'Test with a stand-in first: a book or a bag of rice weighed to the tablet’s mass. Never trust a real tablet to a stand that has not passed.' },
      { say: 'To measure a tip force at home, pull level at the top with a string and a luggage scale. Or hang a cup on the string over the desk edge and add coins.' },
      { say: 'A U.S. nickel weighs 5.0 grams, so twenty of them weigh 100 grams, about 1 N. Count the coins in the cup at the moment it tips.' },
      {
        lab: {
          title: 'Testing a cardboard tablet stand',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has my Rev A stand, a 0.7 kg steel stand-in plate and a small push gauge. Let us run the plan.',
          steps: [
            {
              do: 'Set the stand-in on the stand for 10 minutes',
              see: 'The angle reads 64° at the start and 63° at the end. The lip holds and nothing slips. Load test: pass.',
            },
            {
              do: 'Push level at the top of the plate, three times',
              see: 'It tips back at 2.1 N, 2.3 N and 2.2 N. Priyanka writes each one in the log, with the time.',
            },
            {
              do: 'Judge the tip test',
              ask: 'The requirement is no tip under 3 N. What does the log say?',
              replies: [
                'Pass: the average is close enough',
                'Fail: every trial tipped below 3 N',
                'Pass: one more trial might reach 3 N',
              ],
              right: 1,
              why: 'All three trials tipped near 2.2 N, well under 3 N. A requirement is passed or failed by the data, not by hope. Record the failure honestly.',
            },
            {
              do: 'Fold it flat and measure',
              see: 'Folded, it is 18 mm thick. Fold test: pass. Three of four tests pass; one fails.',
            },
          ],
          record: 'In your own words: why log each trial, and not just the average?',
          after: 'A failed test is not a failed project. It is the most useful line in the log, because now we know exactly what to fix.',
        },
      },
      {
        check: {
          ask: 'Your stand fails the tip test. What is the right next step?',
          replies: [
            'Lower the requirement to 2 N so it passes',
            'Test a few more times until one trial passes',
            'Change three things at once to be sure it is fixed',
            'Find the cause, change one thing, and retest',
          ],
          right: 3,
          why: 'Moving the target hides the problem, and re-testing until one passes is cherry-picking. Changing several things at once leaves you not knowing which one worked.',
        },
      },
      {
        say: 'Find the root cause by asking why, again and again, until you reach something you can change. It is called the five whys.',
        board: {
          title: 'Five whys: the tip test',
          lines: [
            'Why did it tip? The weight sat close to the back edge',
            'Why? The back leg is short',
            'Why? I cut it short so the stand would fold flat',
            'Root cause: the leg length was set by folding',
            'Fix: a longer leg that folds along the base',
          ],
        },
      },
      { say: 'From the tip check in lesson 13, the tip force grows in step with d, the distance from the weight to the back edge. That tells you how much to add.' },
      {
        solve: {
          title: 'How long must the leg be?',
          prompt: 'In Rev A the center of gravity sits 50 mm in front of the back edge, and the stand tips at 2.2 N. You want it to hold 3.3 N, the 3 N requirement plus 10% margin. Everything else stays the same. What distance d is needed, in mm?',
          answer: 75,
          tolerance: 0.5,
          unit: 'mm',
          hints: [
            'F × h = W × d, and h and W do not change, so F is proportional to d.',
            'd = 50 × 3.3 ÷ 2.2.',
          ],
          solution: 'F is proportional to d. d = 50 × (3.3 ÷ 2.2) = 50 × 1.5 = 75 mm. The back leg must reach 25 mm farther back.',
          after: 'Seventy-five millimeters. Your measured 2.2 N calibrated the model, so this prediction rests on a real test, not a guess.',
        },
      },
      {
        say: 'Change one thing: the leg. Then record it as a change, as in lesson 10: what changed, why, and the new revision letter.',
        board: {
          title: 'Rev B change note',
          lines: [
            'Change: back leg longer, d from 50 to 75 mm',
            'Why: Rev A tipped at 2.2 N; requirement 3 N',
            'Effect expected: tips at about 3.3 N',
            'Retest: all four tests, three trials each',
          ],
        },
      },
      { say: 'Then retest everything. A longer leg may now stop it folding flat. A fix that breaks something else is called a regression.' },
      {
        check: {
          ask: 'Rev B now tips at 3.4, 3.3 and 3.5 N. Why still rerun the load, angle and fold tests?',
          replies: [
            'The change may have broken a test that used to pass',
            'Tests must always be run twice',
            'It is not needed; only the tip test changed',
          ],
          right: 0,
          why: 'A longer leg can change the fold thickness or the angle. Rerunning every test catches a regression before it reaches the user.',
        },
      },
      { say: 'Write down the disappointing results too. As lesson 8 said, an honest log is worth more than a pretty one. Your reviewers will trust it.' },
      {
        explain: {
          ask: 'Explain how you found the root cause of your failure, and why you changed only one thing before retesting.',
          look: ['cause', 'why', 'one change', 'retest'],
          model: 'I asked why it failed until I reached a cause I could change: the leg was too short because I sized it for folding. I changed only the leg, so if the result moved I would know the leg did it. Then I reran every test to catch anything the change broke.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is to test your own Rev A, find one cause, build Rev B and retest. That is the loop every engineering team runs.' },
    ],
    recap: [
      'Test every requirement with a written plan, at least three trials each, using a stand-in before the real thing.',
      'A failure is judged by the data. Never lower the target or cherry-pick a trial to pass.',
      'Ask why until you reach a cause you can change; change one thing and record it as a new revision.',
      'Retest every requirement after a change, to catch a regression.',
    ],
    words: [
      { term: 'test plan', means: 'for each requirement: the test, the number of trials and the pass mark' },
      { term: 'stand-in', means: 'a weight or dummy used in testing in place of the real, valuable object' },
      { term: 'five whys', means: 'asking why again and again to get from a symptom to a root cause' },
      { term: 'root cause', means: 'the underlying reason a failure happened, which a fix must address' },
      { term: 'regression', means: 'something that used to work and is broken by a change' },
    ],
    homework: {
      deed: 'Test your prototype against every requirement, fix one cause, build Rev B',
      how: '1. Write a test plan: one line per requirement, the test, three trials, the pass mark.\n2. Test Rev A with a stand-in of the same weight (a book, a bag of rice), not your real phone or tablet. Log every trial in a spreadsheet.\n3. For anything that fails, ask why until you reach a cause you can change.\n4. Change one thing, mark the drawing Rev B with a short change note, and rebuild that part.\n5. Rerun every test, not only the failed one, and log the results. Photograph both revisions. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'me305-16',
    title: 'Your Project: Finish, Present and Name It',
    minutes: 14,
    goals: [
      'Write a one-page project report that leads with the result',
      'Turn the project into a portfolio page, résumé lines and an interview story',
      'Know the next steps in a mechanical engineering career in the U.S.',
    ],
    steps: [
      {
        say: 'Last lesson. Your design works and you have the numbers to prove it. Now finish it, and learn to show it to the people who will hire you.',
        board: {
          title: 'ME 305 · Lesson 16: Finish and show',
          lines: [
            'A one-page report that leads with the result',
            'A two-minute design review',
            'A portfolio page and résumé lines',
            'An interview story, and what to learn next',
          ],
        },
      },
      { say: 'Finish the loose ends first: the final drawing at its last revision, clean photos of Rev B, and the test table with every result.' },
      {
        say: 'Then a one-page report. Lead with the answer, as in lesson 4, and put the evidence right under it.',
        board: {
          title: 'The one-page report',
          lines: [
            'Result: what it does, and every requirement passed',
            'Need and requirements, with numbers',
            'Concept chosen, and why it beat the others',
            'Rev A → Rev B: what failed, the cause, the fix',
            'Test table, then what you would do next',
          ],
        },
      },
      { say: 'Turn that page into a two-minute design review. Practice it out loud and time it. Two minutes is about 250 to 300 spoken words.' },
      { say: 'Next, a portfolio page. Hiring managers skim, so put the best photo first, then the problem in one line, your role, the process and the results.' },
      { say: 'It can be a PDF, a page on a free site, or a post in the featured section of a professional profile. Keep the CAD files to show if asked.' },
      {
        say: 'Then a résumé line. A strong bullet has an action verb, what you did, and a number for the result.',
        board: {
          title: 'A strong résumé bullet',
          lines: [
            'Verb + what you did + a number for the result',
            'Weak: “Responsible for a stand project”',
            'Strong: “Designed, built and tested a folding',
            'tablet stand; raised tip resistance 50%',
            '(2.2 to 3.3 N) in one design revision”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line would a hiring manager value most?',
          replies: [
            'Worked on a capstone project with a team',
            'Modeled a part in CAD and cut it from 4 mm cardboard to ±1 mm',
            'Passionate about design and building things',
            'Responsible for testing',
          ],
          right: 1,
          why: 'It names a tool, an action and a measurable result. The others say nothing a manager can check, and “responsible for” hides what you actually did.',
        },
      },
      {
        code: {
          title: 'Two résumé bullets for your project',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project, one per paragraph. Start each with an action verb, and give each a number.',
          starter: 'Responsible for a design project. It went well and I learned a lot.',
          tests: [
            { name: 'Two bullets, one per paragraph', paragraphs: [2, 2] },
            { name: 'At least two numbers', count: '\\d+', min: 2 },
            { name: 'An action verb', uses: '\\b(designed|built|tested|modeled|modelled|measured|improved|raised|reduced|cut|prototyped)\\b', flags: 'i' },
            { name: 'No “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'Between 20 and 70 words', words: [20, 70] },
          ],
          hints: [
            'Start with a verb you did: Designed, Built, Tested, Measured, Improved.',
            'Add numbers: a load, a force, a size, a cost, a time, a percent. For example: “Tested Rev A in 12 trials against 4 requirements.”',
          ],
          solution: 'Designed and built a folding cardboard tablet stand in free CAD, meeting 4 measurable requirements for under $10.\n\nTested 2 prototypes in 24 logged trials and raised tip resistance 50%, from 2.2 to 3.3 N, by redesigning one part.',
          review: 'Each bullet starts with an action verb, says what was done, and gives a measurable result.',
          after: 'Those two lines will open more interviews than a paragraph about passion. Put them on your résumé today.',
        },
      },
      {
        say: 'In an interview you will hear: tell me about a project, or about a time something failed. Answer with a STAR story.',
        board: {
          title: 'A STAR story',
          lines: [
            'Situation: tablet flat on the counter, a sore neck',
            'Task: design a stand that holds, folds and will not tip',
            'Action: CAD, Rev A, tested, found the cause',
            'Result: Rev B held 3.3 N and passed every test',
          ],
        },
      },
      { say: 'The failure is the best part of the story. It shows you test honestly, find causes and fix them. That is what engineers are paid to do.' },
      {
        check: {
          ask: 'An interviewer asks about a time your design failed. What is the strongest answer?',
          replies: [
            'Say your designs have never failed',
            'Blame the cardboard',
            'The tip test you failed, how you found the cause, and the numbers after the fix',
            'Change the subject to your grades',
          ],
          right: 2,
          why: 'Every real design fails tests. Interviewers want to hear how you find and fix problems, told with real numbers, not that you never had one.',
        },
      },
      {
        say: 'What comes next. In the U.S., most students take the FE exam near graduation; passing it lets you apply to be an engineer intern, or EIT.',
        board: {
          title: 'What to learn next',
          lines: [
            'FE exam (NCEES) near graduation → EIT',
            'PE license: usually 4 years’ experience + PE exam',
            'GD&T to ASME Y14.5; a CAD certificate',
            'FEA, always with a hand check beside it',
          ],
        },
      },
      { say: 'The PE license usually follows about four years of supervised experience and a second exam. The rules differ, so check your state’s board.' },
      { say: 'You took a design from a blank page to a tested, working thing, and you can prove it. That is what a capstone is. Well done.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own STAR story about this project in four lines: situation, task, action and result, with at least one number.',
          example: 'S: tablet flat while cooking. T: a stand that holds, folds and will not tip. A: CAD, Rev A, tip test failed, longer leg. R: Rev B held 3.3 N.',
        },
      },
      { say: 'Your last homework is to finish your project and show it to someone. Then put it on your résumé. It is yours to keep.' },
    ],
    recap: [
      'Finish with the final drawing, clean photos and the full test table.',
      'A one-page report and a two-minute review lead with the result, then the evidence, including what failed.',
      'Résumé bullets: an action verb, what you did and a number; tell the project as a STAR story.',
      'In the U.S., the FE exam leads to EIT, and the PE license follows experience and a second exam; check your state.',
    ],
    words: [
      { term: 'portfolio page', means: 'a page showing one project: a photo, the problem, your role, the process and results' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a U.S. engineering license' },
      { term: 'EIT', means: 'engineer in training (or engineer intern): someone who has passed the FE exam' },
      { term: 'PE', means: 'professional engineer: a state-licensed engineer who may sign and seal designs' },
    ],
    homework: {
      deed: 'Finish your project: a one-page report, a portfolio page and résumé lines',
      how: '1. Write a one-page report that leads with the result, then the need, requirements, concept, Rev A to Rev B, and the test table.\n2. Make a portfolio page (a PDF or a free web page) with your best photo first, the problem in one line, your role, the process and the numbers.\n3. Write two résumé bullets with action verbs and numbers, and add them to your résumé.\n4. Record yourself giving a two-minute design review on your phone, then show the project to one real person and note what they ask. About 45 minutes.',
      link: 'https://ncees.org/exams/fe-exam/',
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
  {
    ask: 'Three parts stack end to end, each ±0.10 mm, from a stable process centered on nominal. What is the root-sum-square tolerance of the stack?',
    replies: ['±0.30 mm', '±0.10 mm', '±0.17 mm', '±0.03 mm'],
    right: 2,
    why: 'RSS = √(3 × 0.10²) = √0.03 = ±0.17 mm. Worst case would add them to ±0.30 mm; RSS is smaller because the extremes rarely line up.',
  },
  {
    ask: 'Your hand check gives a bracket stress of 40 MPa. The FEA plot shows 40,000 MPa across the whole part. What is the most likely cause?',
    replies: [
      'The hand check is wrong; trust the software',
      'A units or load mistake in the model; check its units and its support reactions',
      'The steel is weaker than its data sheet says',
      'A stress concentration at one corner',
    ],
    right: 1,
    why: 'A factor of a thousand everywhere is the mark of a units slip, such as a load typed in kilonewtons, not newtons. A corner raises stress locally, not across the whole part.',
  },
  {
    ask: 'Three test pieces fail at 10, 12 and 14 kN. What are the mean and the sample standard deviation (n − 1)?',
    replies: [
      'Mean 36 kN, standard deviation 2 kN',
      'Mean 12 kN, standard deviation 4 kN',
      'Mean 14 kN, standard deviation 2 kN',
      'Mean 12 kN, standard deviation 2 kN',
    ],
    right: 3,
    why: 'Mean = 36 ÷ 3 = 12. Deviations −2, 0, 2; squares add to 8; 8 ÷ (3 − 1) = 4, the variance. The standard deviation is √4 = 2 kN.',
  },
  {
    ask: 'Task A (3 weeks) comes before B (4 weeks). Task C (2 weeks) runs alongside A and B. Task D (1 week) waits for both B and C. How long is the project?',
    replies: ['10 weeks', '8 weeks', '3 weeks', '6 weeks'],
    right: 1,
    why: 'The longest chain is A, B, D: 3 + 4 + 1 = 8 weeks. C, D is only 3 weeks, so C has slack. Adding every task to 10 weeks forgets that C runs in parallel.',
  },
  {
    ask: 'A released drawing needs one hole moved 2 mm. The shop has not cut any parts yet. What is the right way to make the change?',
    replies: [
      'Phone the machinist with the new size',
      'Edit the CAD file quietly and keep the same revision',
      'Mark it on the shop’s copy only',
      'An engineering change order, reviewed, and a new revision letter on the drawing',
    ],
    right: 3,
    why: 'Every change to a released drawing goes through an ECO and a new revision, however small. Otherwise the next batch, or the next supplier, is built to the wrong drawing.',
  },
  {
    ask: 'Your manager asks you to sign off a lifting fixture before its load test, to meet a ship date. What does the NSPE Code of Ethics put first?',
    replies: [
      'The safety, health and welfare of the public',
      'The manager’s deadline',
      'The client’s budget',
      'Keeping the matter quiet',
    ],
    right: 0,
    why: 'The NSPE Code’s first canon says engineers shall hold paramount the safety, health and welfare of the public. Run the test, or say plainly why you cannot sign.',
  },
  {
    ask: 'Process A has no tooling and costs $3.00 a part. Process B needs a $2,000 die and costs $1.00 a part. At what quantity do they cost the same?',
    replies: ['500 parts', '667 parts', '1,000 parts', '2,000 parts'],
    right: 2,
    why: '3.00 n = 2,000 + 1.00 n, so 2.00 n = 2,000 and n = 1,000. Above 1,000 parts the die pays for itself.',
  },
  {
    ask: 'A stand and tablet weigh 10 N. A 4 N level push lands 200 mm above the table. How far in front of the back edge must the center of gravity sit so it does not tip?',
    replies: ['At least 80 mm', 'At least 50 mm', 'At least 20 mm', 'At least 500 mm'],
    right: 0,
    why: 'Moments about the back edge: 10 × d ≥ 4 × 200 = 800 N·mm, so d ≥ 80 mm. Mixing up the force and the weight gives 500 mm.',
  },
  {
    ask: 'Your prototype fails one test. You lengthen a leg and it now passes. What should you do before calling it done?',
    replies: [
      'Nothing: the failed test now passes',
      'Lower the other requirements to match',
      'Change two more things to add margin',
      'Rerun every test, since the change may have broken one that passed',
    ],
    right: 3,
    why: 'A change can cause a regression: a longer leg may stop the stand folding flat. Rerun every test, and change one thing at a time so you know what did what.',
  },
  {
    ask: 'Which résumé bullet best describes a capstone project?',
    replies: [
      'Responsible for a design project',
      'Designed and tested a folding stand; raised tip resistance 50% (2.2 to 3.3 N) in one revision',
      'Passionate about engineering and hands-on work',
      'Worked hard on many parts of a team project',
    ],
    right: 1,
    why: 'A strong bullet starts with an action verb, says what you did, and gives a number a reader can check. The others tell a hiring manager nothing measurable.',
  },
];
