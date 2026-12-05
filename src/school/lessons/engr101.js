// ENGR 101 — Intro to Engineering & Design. Professor Dariusz Pelczar, the
// Statics Lab, in the Forge Hall. Four lessons and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr101-1',
    title: 'What engineers do and how they think',
    minutes: 13,
    goals: [
      'Say what engineers do, and how that differs from guessing or tinkering',
      'Name the steps of the design process and explain why they loop',
      'Use a test, not an opinion, to choose between two designs',
    ],
    steps: [
      {
        say: 'Welcome to Engineering. I inspected bridges for twenty years. Every one of them began as somebody\'s problem that had to be solved.',
        board: {
          title: 'What Engineers Do',
          lines: [
            'Engineers make things that meet a need',
            'They work within limits: cost, time, safety',
            'They test before they trust',
            'The design process is a loop, not a line',
          ],
        },
      },
      { say: 'A scientist asks why the world works as it does. An engineer asks how to build something that does a job. Good engineers use both.' },
      { say: 'Here is the part people miss. Anyone can build a bridge with unlimited money. An engineer builds one that stands with the money you actually have.' },
      {
        say: 'Engineers follow a loop. Versions of it differ from book to book, but the bones are the same. Copy this one down.',
        board: {
          title: 'The design process',
          lines: [
            '1. Define the problem',
            '2. Imagine several ideas',
            '3. Choose one, using criteria',
            '4. Prototype it: build a cheap version',
            '5. Test it, then improve it, then loop back',
          ],
        },
      },
      { say: 'Notice the arrow at the end. Testing does not finish the job. It sends you back to an earlier step with something you did not know before.' },
      {
        check: {
          ask: 'A first prototype fails its test. In the design process, what does that mean?',
          replies: [
            'The team did the job badly and should stop',
            'The idea was wrong, so go back to step one with a new team',
            'You learned something: go back and improve the design',
            'Skip testing next time and trust your judgment',
          ],
          right: 2,
          why: 'A failed test is information. It tells you what to fix. Engineers plan to fail early, when it is cheap, so they do not fail late, when it is not.',
        },
      },
      { say: 'Let\'s try a tiny version of the loop right now. Come over to the demonstration table. I have a sheet of paper and two stacks of books.' },
      {
        lab: {
          title: 'Same paper, stiffer shape',
          at: 0,
          intro: 'Come to the demonstration table. We will bridge a gap with one sheet of ordinary paper, and then change only its shape.',
          steps: [
            { do: 'Lay a flat sheet across the gap', see: 'It sags in the middle and droops between the books. Add a few coins and the sheet folds down through the gap.' },
            { do: 'Fold the same sheet into accordion pleats', see: 'The pleated sheet spans the gap with a flat top and does not sag. You add coins one at a time and it carries a whole stack before it gives way.' },
            {
              do: 'Compare the two sheets',
              ask: 'Same paper, same weight. Why is the pleated one so much stiffer?',
              replies: [
                'Folding made the paper itself a stronger material',
                'The folds put paper farther from the middle, which resists bending',
                'The pleated sheet has more paper in it',
              ],
              right: 1,
              why: 'The material did not change; the shape did. Paper far from the middle of a beam resists bending best. That is why I-beams have wide flanges and floors have deep joists.',
            },
            { do: 'Weigh both sheets on the scale', see: 'They read the same, within a gram. Nothing was added. A better design carried more load with the same material.' },
          ],
          record: 'In your own words: what changed between the two sheets, and what did not?',
          after: 'That was a full loop in two minutes: try, test, change one thing, test again. Real design is the same loop, slower.',
        },
      },
      {
        say: 'Engineers think in tradeoffs. Make a beam deeper and it is stiffer, but heavier and costlier. Nothing is free.',
        board: {
          title: 'Tradeoffs',
          lines: [
            'Stronger usually means heavier or costlier',
            'Lighter usually means weaker or costlier',
            'There is no "best" design, only best for the job',
            'Say what you gave up, as well as what you got',
          ],
        },
      },
      {
        check: {
          ask: 'A team picks the cheapest bridge design and says it is simply the best one. What is missing?',
          replies: [
            'Nothing, because cost is the only thing that matters',
            'The tradeoff: what did the cheap design give up, and does the job allow that?',
            'A more expensive design, to prove it is worse',
            'A vote of the whole town',
          ],
          right: 1,
          why: '"Best" only means something against the job\'s needs. Cheap may cost strength, lifespan or safety. An engineer names the tradeoff and checks it against the requirements.',
        },
      },
      { say: 'Four habits mark an engineer. Use numbers, not adjectives. Test, do not trust. Ask what could go wrong. Write down what you did.' },
      {
        say: 'That last habit is the notebook. It is not homework for a teacher. It is how you remember why you made a choice.',
        board: {
          title: 'A design notebook entry',
          lines: [
            'Date and what I was trying to find out',
            'What I did (enough to repeat it)',
            'What I saw, with numbers and units',
            'What it means, and what I will try next',
          ],
        },
      },
      { say: 'Jonah, over by the truss, keeps his notebook in pencil and numbers every page. He once saved a team a week by finding an old test they had forgotten.' },
      { pause: 'Any questions so far? The design loop is the spine of everything else in this course, so ask now.' },
      { say: 'One more demonstration. This one is at the truss, where Jonah is waiting. It shows why bridges are made of triangles.' },
      {
        lab: {
          title: 'Why bridges are full of triangles',
          at: 1,
          intro: 'Come over to the truss. Jonah has two small frames of steel bars pinned at the corners. Push each one sideways.',
          steps: [
            { do: 'Push the four-bar square sideways', see: 'It folds flat into a leaning parallelogram. The pinned corners let it change shape with almost no push at all.' },
            { do: 'Push the three-bar triangle sideways', see: 'It does not move. Three bars pinned together cannot change shape unless a bar itself stretches or shrinks.' },
            {
              do: 'Decide how to fix the square',
              ask: 'You add one diagonal bar across the square. What do you expect?',
              replies: [
                'It stays floppy, because one bar is too few',
                'It becomes two triangles and stops folding',
                'It folds the other way',
              ],
              right: 1,
              why: 'A diagonal splits the square into two triangles, and triangles are rigid. That one extra bar is why a gate has a diagonal brace.',
            },
            { do: 'Add the diagonal and push again', see: 'The frame holds its shape. The new bar is stretched when you push one way and squeezed when you push the other. That is the working life of a truss bar.' },
          ],
          after: 'Look at any bridge or crane or roof truss with this in mind. You will see triangles everywhere.',
        },
      },
      {
        solve: {
          title: 'How much stiffer?',
          prompt: 'Suppose the flat sheet carried 40 g before it failed, and the pleated sheet of the same paper carried 760 g. How many times as much load did the pleated sheet carry?',
          answer: 19,
          unit: 'times',
          hints: [
            'To compare two numbers, divide one by the other.',
            'Divide the pleated sheet\'s load by the flat sheet\'s: 760 ÷ 40.',
          ],
          solution: 'Compare with a ratio: 760 g ÷ 40 g = 19. The pleated sheet carried 19 times the load, with the same paper and the same weight.',
          after: 'Nineteen times, with no extra material. When an engineer says a design is better, this is the kind of number to ask for.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps of the design process, and why testing sends you back instead of ending the job.',
          example: 'Define, imagine, choose, prototype, test, improve. A test shows what is wrong, so I use it to go back and fix the design.',
        },
      },
      { say: 'Next time we will begin at the start of the loop, where most projects go wrong: saying exactly what the problem is.' },
    ],
    recap: [
      'Engineers make things that meet a need within limits of cost, time and safety, and they test before they trust.',
      'The design process: define, imagine, choose, prototype, test, improve. It is a loop: a test sends you back.',
      'Shape matters as much as material: the pleated sheet carried far more than the flat one with the same paper.',
      'Triangles are rigid and four-bar squares are not, which is why bridges and braces are built of triangles.',
    ],
    words: [
      { term: 'engineer', means: 'a person who designs things that meet a need, within limits of cost, time and safety' },
      { term: 'design process', means: 'the loop of define, imagine, choose, prototype, test and improve' },
      { term: 'prototype', means: 'a quick, cheap version of a design, built to be tested' },
      { term: 'tradeoff', means: 'what you give up to gain something else, such as strength for weight' },
      { term: 'iteration', means: 'one trip around the design loop; each one should improve the design' },
      { term: 'design notebook', means: 'a dated record of what you tried, saw and decided' },
    ],
    homework: {
      deed: 'Run the paper-beam test at home and log it in a notebook',
      how: 'Rest a sheet of printer paper across two stacks of books about 20 cm apart. Add coins one at a time to the middle until it sags through, and write down the number. Pleat a second sheet into an accordion and test it the same way. Log both runs: date, what you did, what you saw, what you will try next.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr101-2',
    title: 'Defining a problem and its requirements',
    minutes: 13,
    goals: [
      'Tell a need from a proposed solution, and write a problem statement',
      'Turn a vague wish into a measurable requirement',
      'Compare designs with a weighted decision matrix',
    ],
    steps: [
      {
        say: 'Most projects that fail did not fail at building. They solved the wrong problem, or an unclear one, very well.',
        board: {
          title: 'Defining the Problem',
          lines: [
            'Start from the need, not the answer',
            'Ask everyone the design touches',
            'Requirements must be measurable',
            'Rank the criteria, then compare designs',
          ],
        },
      },
      { say: 'People say "I need a better lock." That is a solution. The need underneath is "I need my bike to still be there in four hours."' },
      {
        say: 'Why does it matter? A need leaves room for ideas. A solution closes the door. Maybe the best answer is a bike cage, not a lock.',
        board: {
          title: 'A problem statement',
          lines: [
            'WHO has the problem?',
            'WHAT do they need to do or avoid?',
            'WHY does it matter?',
            'HOW will we know we solved it?',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these states a NEED, rather than a solution?',
          replies: [
            'Build a lighter hinge for the gate',
            'Add a motor to open the gate',
            'Kids with small arms must be able to open the gate alone',
            'Use aluminum for the gate',
          ],
          right: 2,
          why: 'The first, second and fourth already name a design. The third says who needs what, so many designs could answer it: a lighter latch, a lower handle, a motor.',
        },
      },
      { say: 'Next, ask the people the design touches. Those are the stakeholders: users, buyers, builders, neighbors, and anyone who has to approve it.' },
      { say: 'Stakeholders want different things. The builder wants easy assembly, the owner wants cheap, the inspector wants safe. Ask early to find the conflicts.' },
      {
        say: 'Now sort what you learned. A requirement is something the design must do. A constraint is a limit it must stay inside. A wish is nice, not necessary.',
        board: {
          title: 'Three kinds of "must"',
          lines: [
            'Requirement: what it must DO (carry 200 kg)',
            'Constraint: a limit it must STAY WITHIN ($300, 2 m wide)',
            'Wish: nice to have (looks good, quiet)',
            'Safety and law are always requirements',
          ],
        },
      },
      {
        say: 'The test of a good requirement: could two strangers run a test and agree on pass or fail? "Strong" fails that test. A number passes it.',
        board: {
          title: 'Measurable requirements',
          lines: [
            'Vague: "The shelf must be strong"',
            'Better: "The shelf must carry 25 kg without sagging',
            '   more than 2 mm"',
            'Parts: what + number + unit + how it is checked',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best requirement for a bike rack?',
          replies: [
            'It must hold a bike securely',
            'It must hold a 15 kg bike upright against a 100 N sideways push',
            'It must be strong and look nice',
            'It must be better than the old one',
          ],
          right: 1,
          why: 'Only the second has a number, a unit and a way to check it: hang a 15 kg bike, push with 100 N, see whether it stays up. The others cannot be tested.',
        },
      },
      { say: 'You cannot write that number from imagination. It comes from asking: how heavy are bikes? How hard do people lean on them? That is research.' },
      { say: 'Let me show you what a number like "strong enough" really means. Maribel is at the testing machine with a steel bar already gripped.' },
      {
        lab: {
          title: 'What does "strong enough" mean?',
          at: 2,
          intro: 'Come to the testing machine. Maribel has a steel test bar in the grips and the screen ready. We will find out what "strong" can mean.',
          steps: [
            { do: 'Start the pull and watch the screen', see: 'A line climbs steadily as the bar stretches. Force goes up evenly with stretch, like a very stiff spring.' },
            { do: 'Stop while the line is still straight and release', see: 'The force falls back down the same line and the bar returns to exactly its original length. Nothing is damaged.' },
            {
              do: 'Pull past the bend and release',
              ask: 'Where the line bends and flattens, the bar yields. When you release past that point, what happens?',
              replies: [
                'It springs back to its exact original length',
                'It stays a little longer: the stretch is permanent',
                'It snaps at once',
              ],
              right: 1,
              why: 'Past the yield point the metal is permanently stretched. For a beam, that bend is usually the end of its useful life, even though it has not broken.',
            },
            {
              do: 'Write the requirement for the bar',
              ask: 'Which requirement is best for this bar?',
              replies: [
                'The bar must be very strong',
                'The bar must be as strong as possible',
                'The bar must carry 12 kN without permanent stretch',
              ],
              right: 2,
              why: '"Without permanent stretch" tells you where the limit is, the yield. The number and unit tell the builder what to test. The other two cannot be checked.',
            },
          ],
          record: 'In your own words: why is "carry 12 kN without permanent stretch" better than "strong"?',
          after: 'Strong is not one thing. Yielding and breaking are different, so a good requirement names which one it means.',
        },
      },
      { pause: 'Questions? Writing requirements is a skill that takes practice, so ask for another example if you want one.' },
      {
        say: 'Often several designs meet every requirement. To choose, list the criteria, give each a weight for how much it matters, score each design, and add up.',
        board: {
          title: 'Weighted decision matrix',
          lines: [
            'Weights: Cost 0.5, Weight 0.3, Looks 0.2 (sum = 1)',
            'Design X scores: 7, 4, 9 (out of 10)',
            'X = 0.5(7) + 0.3(4) + 0.2(9) = 3.5 + 1.2 + 1.8 = 6.5',
            'Design Y scores: 5, 8, 6',
            'Y = 2.5 + 2.4 + 1.2 = 6.1, so X wins',
          ],
        },
      },
      { say: 'A matrix does not find the truth. It shows your reasoning so others can argue with it. Change the weights: if the winner flips, learn more.' },
      {
        check: {
          ask: 'You change the weights slightly and the winning design flips. What does that tell you?',
          replies: [
            'The matrix is broken and should be thrown out',
            'The designs are close, so find out more before deciding',
            'The second result is always the right one',
            'Weights do not matter in an engineering decision',
          ],
          right: 1,
          why: 'When a small change in the weights changes the winner, the designs are nearly tied on your criteria. Gather facts or test prototypes rather than trusting a tiny gap.',
        },
      },
      {
        solve: {
          title: 'Score Design A',
          prompt: 'Same weights: Cost 0.5, Weight 0.3, Looks 0.2. Design A scores 8 on cost, 6 on weight and 5 on looks (out of 10). What is its total weighted score?',
          answer: 6.8,
          tolerance: 0.05,
          hints: [
            'Multiply each score by its weight: 0.5 × 8, 0.3 × 6, 0.2 × 5.',
            '4.0 + 1.8 + 1.0. Add them up.',
          ],
          solution: 'Cost: 0.5 × 8 = 4.0. Weight: 0.3 × 6 = 1.8. Looks: 0.2 × 5 = 1.0. Total = 4.0 + 1.8 + 1.0 = 6.8.',
          after: 'Design A at 6.8 beats X at 6.5 and Y at 6.1. Now ask why before you believe it: which weight drove that win?',
        },
      },
      {
        note: {
          prompt: 'Take one vague wish from your own life and rewrite it as a measurable requirement with a number and a unit.',
          example: 'Vague: "my backpack should be comfortable." Measurable: "it must carry 8 kg for 30 minutes of walking with no pain."',
        },
      },
      { say: 'Good requirements make later steps easy. Next we practice the engineer\'s other superpower: getting the right answer roughly, and fast.' },
    ],
    recap: [
      'State the need, not the solution: who needs what, why, and how you will know it is solved.',
      'A requirement is a must-do, a constraint is a limit, a wish is optional. Requirements are measurable and testable.',
      'A good requirement has what, a number, a unit and a way to check it. "Strong" is not one.',
      'A weighted decision matrix scores designs against weighted criteria. If a small change flips the winner, learn more.',
    ],
    words: [
      { term: 'requirement', means: 'something a design must do, stated so a test can show pass or fail' },
      { term: 'constraint', means: 'a limit a design must stay within, like cost, size or time' },
      { term: 'stakeholder', means: 'anyone affected by a design: users, buyers, builders, neighbors, approvers' },
      { term: 'criteria', means: 'the things you judge designs by, such as cost, weight and safety' },
      { term: 'decision matrix', means: 'a table that scores each design on weighted criteria and adds up a total' },
      { term: 'yield', means: 'the point where a material starts to stretch or bend permanently' },
    ],
    homework: {
      deed: 'Write a problem statement and 5 requirements for a real object',
      how: 'Choose a small thing that bothers you: a cluttered desk, a bike on a hallway wall, a leaking mug. Write a one-paragraph problem statement (who, what, why, how you will know). Then write five requirements, each with a number and a unit. Ask one other person what they would add.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr101-3',
    title: 'Estimating, units and sanity checks',
    minutes: 13,
    goals: [
      'Estimate a quantity quickly by breaking it into pieces you can guess',
      'Convert units by cancelling them, and check a formula\'s units',
      'Sanity-check an answer for size, units and direction',
    ],
    steps: [
      {
        say: 'Early in my career I read a number off a calculator and a senior engineer asked, does that sound right? I had no answer. I never let it happen again.',
        board: {
          title: 'Estimating and Sanity Checks',
          lines: [
            'A rough answer you can check beats a precise one you cannot',
            'Break the problem into pieces you can guess',
            'Units multiply, divide and cancel',
            'Always ask: right size, right units, right direction?',
          ],
        },
      },
      { say: 'An estimate means getting within a factor of two or ten, fast, with no calculator. It protects you from typing mistakes and wrong formulas.' },
      {
        say: 'The method is simple. Break the question into pieces you can guess, round to easy numbers, multiply, and keep the units attached.',
        board: {
          title: 'Example: seconds in a year',
          lines: [
            '365 days × 24 hours/day × 3600 seconds/hour',
            '≈ 400 × 25 × 3600  (rounded up to easy numbers)',
            '≈ 10,000 × 3600 = 3.6 × 10⁷ s: a bit high, as expected',
            'Exact: 31,536,000 s ≈ 3.15 × 10⁷',
          ],
        },
      },
      {
        say: 'Keep a few numbers in your head. They are your anchors. With them you can size almost anything.',
        board: {
          title: 'Anchors worth memorizing',
          lines: [
            'A person ≈ 70 kg · walks ≈ 1.4 m/s',
            'Water: 1000 kg/m³ (1 liter = 1 kg)',
            'Steel ≈ 7850 kg/m³ · aluminum ≈ 2700 kg/m³',
            'Gravity: g = 9.81 m/s², so 1 kg weighs about 9.8 N',
          ],
        },
      },
      {
        check: {
          ask: 'A steel cube is 10 cm on each side. About how much does it weigh?',
          replies: ['About 0.8 kg', 'About 8 kg', 'About 80 kg', 'About 800 kg'],
          right: 1,
          why: 'Its volume is 10 cm × 10 cm × 10 cm = 1000 cm³, which is 1 liter. Steel is about 7.85 times as dense as water, so 1 liter of steel is about 7.85 kg.',
        },
      },
      {
        say: 'Now units. A number without a unit is not an answer. And units are a free error check, because they must cancel the way numbers do.',
        board: {
          title: 'Convert by cancelling',
          lines: [
            'Multiply by fractions equal to 1',
            '60 mi/h × (5280 ft / 1 mi) × (1 h / 3600 s)',
            '= 60 × 5280 / 3600 ft/s',
            '= 88 ft/s',
            'mi cancels with mi, h cancels with h',
          ],
        },
      },
      { say: 'Units have wrecked spacecraft. In 1999 NASA lost the Mars Climate Orbiter: one team\'s thruster data was in pound-force seconds, not newton-seconds.' },
      { say: 'The two systems differ by a factor of about 4.45. Nobody checked the units at the handoff. A very expensive spacecraft was lost to a missing label.' },
      {
        check: {
          ask: 'Someone claims distance = speed × time². Speed is in m/s and time in s. Is the formula plausible?',
          replies: [
            'Yes, the answer comes out in meters',
            'No, the units give meters times seconds, which is not a distance',
            'Yes, because squares always appear in physics',
            'No, because speed cannot be in meters',
          ],
          right: 1,
          why: '(m/s) × s² = m·s. That is not a length. Distance needs speed × time, giving (m/s) × s = m. A formula with the wrong units is wrong.',
        },
      },
      { say: 'Splitting a big question into small ones works for counting, too: sample a few, then scale up. Come to the table and I will show you.' },
      {
        lab: {
          title: 'Count a box without counting',
          at: 0,
          intro: 'Come to the demonstration table. There is a box of washers on the scale. Instead of counting them all, we will weigh a small sample and scale up.',
          steps: [
            { do: 'Weigh a sample of 20 washers', see: 'The scale reads 62 g for 20 washers, so each washer weighs about 3.1 g.' },
            { do: 'Weigh the full box, then the empty box', see: 'Full: 1,550 g. Empty: 50 g. The washers alone weigh 1,500 g.' },
            {
              do: 'Estimate the count',
              ask: 'About how many washers are in the box?',
              replies: ['About 24', 'About 480', 'About 4,800'],
              right: 1,
              why: 'Divide the total mass by one washer\'s mass: 1,500 g ÷ 3.1 g ≈ 484. The other two answers are off by a factor of 20 and 10, which a sanity check would catch.',
            },
            { do: 'Count the box by hand', see: 'You count 478 washers. The estimate of 484 was within two percent, and it took one minute instead of ten.' },
          ],
          record: 'In your own words: why did weighing a small sample let you count a big pile?',
          after: 'Measure a few, scale to many. Factories count screws and coins this way every day.',
        },
      },
      {
        say: 'Before you trust any answer, run three sanity checks. They take ten seconds and catch most mistakes.',
        board: {
          title: 'Three sanity checks',
          lines: [
            'SIZE: is it about the size I expected?',
            'UNITS: are they the units the answer should have?',
            'DIRECTION: if I add load, does the answer go the right way?',
            'Digits: report no more than your inputs justify',
          ],
        },
      },
      { say: 'About digits: if you measured 3.1 g, do not report 484.3871 washers. A calculator does not know how well you measured. Keep two or three digits.' },
      { say: 'Let\'s use all of it on two quick problems. Work each on paper first, then type the answer.' },
      { pause: 'Questions? Units catch more errors than any other habit I know, so ask if the cancelling is unclear.' },
      {
        solve: {
          title: 'Kilometers per hour to meters per second',
          prompt: 'A truck drives at 90 km/h. How fast is that in meters per second? (1 km = 1000 m, 1 h = 3600 s.)',
          answer: 25,
          unit: 'm/s',
          hints: [
            'Multiply by (1000 m / 1 km) and by (1 h / 3600 s) so the units cancel.',
            '90 × 1000 / 3600 = 90000 / 3600.',
          ],
          solution: '90 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 90,000 / 3,600 m/s = 25 m/s. Sanity check: 25 m/s is much faster than a person\'s 1.4 m/s walk, as it should be.',
          after: 'A handy shortcut: divide km/h by 3.6 to get m/s. Now you know why.',
        },
      },
      {
        solve: {
          title: 'The full bathtub',
          prompt: 'A bathtub holds water 1.5 m long, 0.7 m wide and 0.3 m deep. Water is 1000 kg/m³. About how many kilograms of water is that?',
          answer: 315,
          unit: 'kg',
          tolerance: 2,
          hints: [
            'Volume = length × width × depth, in cubic meters.',
            '1.5 × 0.7 × 0.3 = 0.315 m³. Multiply by 1000 kg/m³.',
          ],
          solution: 'Volume = 1.5 × 0.7 × 0.3 = 0.315 m³. Mass = 0.315 m³ × 1000 kg/m³ = 315 kg. Sanity check: that is about the weight of four or five people, so a full tub is a real load on a floor.',
          after: 'Over three hundred kilograms. An estimate like this tells you right away whether a floor, a cart or a rope can cope.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check that an answer of 45 meters per second for a walking person is wrong.',
          look: ['1.4', 'walk', 'size', 'units', 'anchor'],
          model: 'A person walks about 1.4 m/s, so 45 m/s is far too fast: it is about 160 km/h, faster than a car on a highway. Comparing an answer with a known anchor is a size check, and it would catch the error.',
        },
      },
      { say: 'You now have the three quick tools: an estimate before you start, units tracked all the way, and a sanity check at the end. Use them every time.' },
    ],
    recap: [
      'An estimate breaks a question into guessable pieces, rounds to easy numbers and keeps units attached.',
      'Convert units by multiplying by fractions equal to 1, so the units cancel. Check a formula by checking its units.',
      'Sample, then scale: weigh a few to count many.',
      'Before trusting an answer, check its size, its units and its direction. Report only the digits your measurements justify.',
    ],
    words: [
      { term: 'estimate', means: 'a quick rough answer, good to within a factor of two or ten' },
      { term: 'unit conversion', means: 'changing units by multiplying by fractions equal to 1 so the units cancel' },
      { term: 'dimensional analysis', means: 'checking a formula by checking that its units work out' },
      { term: 'sanity check', means: 'a quick test of whether an answer is the right size, units and direction' },
      { term: 'anchor', means: 'a number you remember, such as water at 1000 kg/m³, to size other things' },
      { term: 'significant digits', means: 'the digits of a number that your measurement can really support' },
    ],
    homework: {
      deed: 'Estimate three real quantities, then check one with a measurement',
      how: 'Estimate, without looking anything up, the mass of water in a full kitchen sink, the seconds in your school term, and the number of steps from your door to the nearest store. Show each as a product of pieces with units. Check one with a real measurement (a measuring cup, a calendar, a step counter). Write down how far off you were.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr101-4',
    title: 'Prototype, test, improve: a design sprint',
    minutes: 14,
    goals: [
      'Plan a short design sprint, with a test written before the build',
      'Improve a design by changing one thing at a time',
      'Defend a design choice with numbers and name team roles and deadlines',
    ],
    steps: [
      {
        say: 'Today we put it all together. A design sprint is a short, time-boxed trip around the whole loop, from problem to a tested prototype.',
        board: {
          title: 'A Design Sprint',
          lines: [
            'Define and write requirements (15 min)',
            'Sketch three ideas, choose one (20 min)',
            'Build version 1 (30 min)',
            'Test, record, change one thing (20 min)',
            'Build and test version 2, then present',
          ],
        },
      },
      { say: 'The time box matters. A sprint ends with something you can test. A project with no deadline tends to end with a beautiful plan and no prototype.' },
      { say: 'Imagine ideas by quantity first. Sketch at least three different ones. Your first idea is rarely your best, and you will love it too much.' },
      { say: 'A prototype is the cheapest thing that answers your question. Cardboard, tape, paper, craft sticks. It is supposed to be thrown away.' },
      {
        check: {
          ask: 'You want to know if a handle is comfortable to hold. What is the best first prototype?',
          replies: [
            'A finished metal handle machined to exact size',
            'A handle-shaped lump of foam or clay you can hold in your hand',
            'A computer model with no physical part',
            'A written paragraph describing the handle',
          ],
          right: 1,
          why: 'Match the prototype to the question. Comfort is about touch and size, so a quick foam or clay shape answers it in minutes and costs almost nothing.',
        },
      },
      {
        say: 'Now testing. Write the test before you build, not after. Decide what you will measure, how, and what number counts as a pass.',
        board: {
          title: 'A good test plan',
          lines: [
            'What am I measuring? (with a unit)',
            'How, exactly? (so someone else could repeat it)',
            'What number counts as a pass?',
            'Change ONE thing between versions, so you know why it changed',
          ],
        },
      },
      { say: 'Why one thing at a time? If you change the glue, the shape and the wood all at once and it improves, you will never know which change did it.' },
      {
        say: 'Almost every project is a team. Teams do not fail from bad ideas. They fail because nobody is sure who owns what, or by when.',
        board: {
          title: 'A team plan',
          lines: [
            'Task            Owner          Due',
            'Requirements    Sam            Mon',
            'Build v1        Lee, Sam       Wed',
            'Test + notes    Priya          Thu',
            'Roles: lead, builder, tester, recorder (share and rotate)',
          ],
        },
      },
      {
        check: {
          ask: 'A team meets and everyone agrees to "work on the bridge this week." What is missing?',
          replies: [
            'A bigger team',
            'Tasks, a named owner for each, and a due date',
            'A more expensive material',
            'A longer deadline',
          ],
          right: 1,
          why: 'Agreeing is not planning. A plan says who does what by when, so everyone can see what is late and what is blocked.',
        },
      },
      { say: 'Let me show you an improvement loop on a real prototype. Jonah\'s team built a craft-stick truss and tested it here. Come over to the truss.' },
      {
        lab: {
          title: 'Test it, find the weak joint, improve it',
          at: 1,
          intro: 'Come to the truss. Jonah\'s craft-stick bridge is clamped across the gap, and a hanger waits for weights. Let us test version 1.',
          steps: [
            { do: 'Hang weights one at a time', see: 'The bridge sags a little more with each weight. At 6 kg there is a crack and it drops. Version 1 failed at a load of 6 kg.' },
            { do: 'Look at where it broke', see: 'The sticks are fine. One glued joint at the middle of the bottom chord has pulled apart. The failure started at a single weak joint.' },
            {
              do: 'Plan version 2',
              ask: 'The team wants a stronger bridge. What is the best next step?',
              replies: [
                'Rebuild the entire bridge twice as big',
                'Reinforce that one joint, then test again the same way',
                'Glue every joint much thicker and change the design too',
              ],
              right: 1,
              why: 'The test showed where the problem is. Fix that one thing and repeat the same test, so you know the fix helped. Changing everything teaches you nothing.',
            },
            { do: 'Test version 2 with the joint reinforced', see: 'It holds 8 kg before failing, now at a different place. Version 2 improved on version 1, and the test found the next weakest spot.' },
          ],
          record: 'In your own words: what did the test tell the team, and what single change did they make?',
          after: 'That is the loop at work. Each trial gave the team a number and a clue. This is why engineers test.',
        },
      },
      {
        solve: {
          title: 'How much better is version 2?',
          prompt: 'Version 1 carried 6 kg before failing. Version 2 carried 8 kg. By what percent did the carrying load improve?',
          answer: 33.3,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Percent improvement = (new − old) ÷ old × 100.',
            '(8 − 6) ÷ 6 = 2 ÷ 6 = 0.333. Multiply by 100.',
          ],
          solution: 'Improvement = (8 − 6) / 6 × 100 = 2/6 × 100 = 33.3 percent. Version 2 carried one third more than version 1.',
          after: 'Thirty-three percent. That is a number you can show a customer, and a number the team can try to beat.',
        },
      },
      {
        say: 'When you present a choice, defend it with numbers. Not "I think version 2 is better," but what changed, by how much, and what it cost.',
        board: {
          title: 'Defend it with numbers',
          lines: [
            '"We chose V2 because it carried 8 kg, up from 6 kg',
            ' (+33%), and added only a dab of glue and one stick.',
            ' It still failed at a joint, so V3 will brace the',
            ' next weakest point."',
          ],
        },
      },
      { say: 'Notice that the best sentence admits what is still wrong. That is not weakness. It is how other engineers learn to trust your numbers.' },
      {
        explain: {
          ask: 'Explain in your own words why engineers change one thing at a time between prototypes and keep notes.',
          look: ['one thing', 'test', 'know', 'why', 'notes'],
          model: 'If I change only one thing and the result improves, I know that change caused it. Notes let me and my team repeat the test and remember why we chose a design.',
        },
      },
      { say: 'One last point about teams. Disagreements will happen. Settle them with a test, not a louder voice. A number ends an argument faster than an opinion.' },
      { pause: 'Any questions? Next, you take this loop home. Your homework is a small sprint of your own, with real notebook entries.' },
      { say: 'You now have the whole loop: define, imagine, choose, prototype, test, improve, with numbers and a team plan. Every course in this hall builds on it.' },
    ],
    recap: [
      'A design sprint is a time-boxed trip around the loop: define, sketch several ideas, choose, prototype, test, improve.',
      'Write the test before you build, and change one thing at a time so you know which change worked.',
      'A prototype is the cheapest thing that answers your question. Match the prototype to the question.',
      'A team plan names tasks, owners and due dates. Defend a choice with numbers and admit what is still weak.',
    ],
    words: [
      { term: 'sprint', means: 'a short, time-boxed run through the design loop that ends with something testable' },
      { term: 'test plan', means: 'what you will measure, how, and what number counts as a pass, written before the build' },
      { term: 'iteration', means: 'one pass of build, test and improve; each one should teach you something' },
      { term: 'failure mode', means: 'the way a design fails, such as a joint pulling apart or a bar bending' },
      { term: 'role', means: 'a team job such as lead, builder, tester or recorder, with a named owner' },
      { term: 'deadline', means: 'the date a task is due; without one a plan is only a wish' },
    ],
    homework: {
      deed: 'Run a mini design sprint: a paper bridge, two versions, notebook entries',
      how: 'Span a 20 cm gap between two stacks of books with two sheets of paper and tape or glue; it must hold as many coins as possible. Write a test plan first. Build v1 and record the coin count and where it failed. Change one thing, build v2, test and record. Finish with two sentences defending v2 with numbers.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr101-5',
    title: `Estimating bigger things: loads, flows and costs`,
    minutes: 12,
    goals: [
      `Estimate a load on a structure from an area, a crowd and an anchor mass`,
      `Report an estimate as a range, with your assumptions written down`,
      `Check an estimate by a second route before you trust it`,
    ],
    steps: [
      {
        say: `In Lesson 3 you estimated a bathtub of water. Today the numbers carry weight: a bridge deck, a floor, a budget. Same method, stricter habits.`,
        board: {
          title: `Estimating with Stakes`,
          lines: [
            `Write every assumption down`,
            `Give a range, not one false-precise number`,
            `Check by a second, different route`,
            `Convert mass to force: weight = mass × 9.81`,
          ],
        },
      },
      { say: `Habit one: write your guesses down. An estimate is only as good as its assumptions, and a written guess can be argued with and improved.` },
      {
        say: `Take a footbridge, 30 meters long and 3 wide, crowded for a festival. How much people-weight is on it? Follow the pieces.`,
        board: {
          title: `Route 1: area × crowd`,
          lines: [
            `Deck area = 30 m × 3 m = 90 m²`,
            `Dense crowd: assume 2 people per m²`,
            `Mass per m² = 2 × 70 kg = 140 kg`,
            `Total ≈ 90 × 140 = 12,600 kg ≈ 12.6 tonnes`,
          ],
        },
      },
      { say: `Structures feel weight as force, so convert: 12,600 kg × 9.81 m/s² is about 124,000 N, or 124 kN. That is the load the deck must carry.` },
      { say: `Habit two: give a range. At 1 person per square meter the load halves to about 6 tonnes. At 3 per square meter it is about 19. Say that.` },
      {
        check: {
          ask: `Which report of the footbridge estimate is the most useful to the next engineer?`,
          replies: [
            `Exactly 12,634.2 kg`,
            `Quite heavy`,
            `About 6 to 19 tonnes, assuming 1 to 3 people per m² at 70 kg each`,
            `About 12 tonnes, trust me`,
          ],
          right: 2,
          why: `A range with the assumptions shows how much you know and what to improve. The exact number claims precision you cannot have, and the others cannot be checked.`,
        },
      },
      {
        say: `Now check it a second way. Different route, same bridge. If both land in the same ballpark, you can trust the estimate more.`,
        board: {
          title: `Route 2: people in rows`,
          lines: [
            `A row across 3 m: 3 ÷ 0.75 m each = 4 people`,
            `Rows about 0.5 m apart: 2 rows per meter`,
            `30 m × 2 rows × 4 people = 240 people`,
            `240 × 70 kg ≈ 16,800 kg. Route 1 gave 12,600. Close.`,
          ],
        },
      },
      { say: `Two routes within about a third of each other is good. If they differ by a factor of ten, one of them has a mistake, and you hunt for it.` },
      {
        check: {
          ask: `Route 1 says a floor carries 14 tonnes. Route 2 says 140 tonnes. What is the right move?`,
          replies: [
            `Average them and use 77 tonnes`,
            `Use the bigger number to be safe, without looking further`,
            `Hunt for the mistake: a factor of ten means one route has an error`,
            `Use the first, because you did it first`,
          ],
          right: 2,
          why: `A tenfold gap is a signal, not a range. Recheck units, areas and each assumption. Averaging two answers when one is wrong gives a third wrong answer.`,
        },
      },
      { say: `Flows and costs work the same way. A rate times a time gives an amount: liters a minute times minutes, dollars an hour times hours.` },
      {
        say: `Here are anchors for sizing loads. You will lean on them for the rest of the course, so copy them down.`,
        board: {
          title: `Anchors for loads`,
          lines: [
            `Person ≈ 70 kg; a dense crowd is 1 to 3 people per m²`,
            `Water 1,000 kg/m³ · steel 7,850 kg/m³`,
            `Concrete ≈ 2,400 kg/m³ · gravel ≈ 1,600 kg/m³`,
            `Weight in newtons = mass in kg × 9.81`,
          ],
        },
      },
      { say: `Come to the demonstration table. Steel plates make good practice, because a plate's mass is just volume times a density you already know.` },
      {
        lab: {
          title: `Estimate a steel plate, then weigh it`,
          at: 0,
          intro: `Come to the demonstration table. A steel plate lies beside the scale. We will estimate its mass first, and only then weigh it.`,
          steps: [
            { do: `Measure the plate with a ruler`, see: `It is 40 cm long, 30 cm wide and 1 cm thick.` },
            {
              do: `Work out its volume`,
              ask: `What is the volume of the plate?`,
              replies: [`1,200 cm³`, `71 cm³`, `12,000 cm³`],
              right: 0,
              why: `40 × 30 × 1 = 1,200 cm³. Keep the units attached: cm × cm × cm is cm³.`,
            },
            {
              do: `Estimate the mass from steel's density`,
              ask: `Steel is about 7.85 g per cm³. About what mass is the plate?`,
              replies: [`About 94 kg`, `About 9.4 kg`, `About 0.94 kg`],
              right: 1,
              why: `1,200 cm³ × 7.85 g/cm³ ≈ 9,400 g, which is 9.4 kg. Dividing by 1,000 turns grams into kilograms.`,
            },
            { do: `Weigh the plate`, see: `The scale reads 9.5 kg. The estimate was within about one percent. Real plates vary a little in thickness and alloy.` },
          ],
          record: `In your own words: which numbers did you measure, which did you look up, and which did you assume?`,
          after: `Measured, looked up, assumed. Label each one in your notes and you can always say how much to trust the answer.`,
        },
      },
      { say: `Notice the pattern: measure what you can, look up what is standard, and write down what you guessed. The guesses are where the risk hides.` },
      { pause: `Questions so far? Estimating is a muscle, and the next two problems are the workout.` },
      {
        solve: {
          title: `The crowded footbridge`,
          prompt: `A footbridge deck is 40 m long and 2.5 m wide. Assume a dense crowd of 2 people per square meter, each 70 kg. About how many kilograms of people is that?`,
          answer: 14000,
          tolerance: 100,
          unit: `kg`,
          hints: [
            `Area first: 40 m × 2.5 m. Then people: area × 2.`,
            `100 m² × 2 = 200 people. Multiply by 70 kg each.`,
          ],
          solution: `Area = 40 × 2.5 = 100 m². People = 100 × 2 = 200. Mass = 200 × 70 kg = 14,000 kg, about 14 tonnes.`,
          after: `Fourteen tonnes. Now you know why bridges are checked for a festival crowd and not only for traffic.`,
        },
      },
      {
        solve: {
          title: `Gravel for a garden path`,
          prompt: `A path is 50 m long, 1.2 m wide, with gravel 0.1 m deep. Gravel is about 1,600 kg per cubic meter. About how many kilograms of gravel do you need?`,
          answer: 9600,
          tolerance: 50,
          unit: `kg`,
          hints: [
            `Volume = length × width × depth, in cubic meters.`,
            `50 × 1.2 × 0.1 = 6 m³. Multiply by 1,600 kg/m³.`,
          ],
          solution: `Volume = 50 × 1.2 × 0.1 = 6 m³. Mass = 6 × 1,600 = 9,600 kg. Sanity check: nearly ten tonnes is several truck trips, and that matches a path this long.`,
          after: `Nearly ten tonnes. A quick estimate like this tells you whether to order by the truckload or the bag.`,
        },
      },
      {
        explain: {
          ask: `Explain why an estimate with a range and written assumptions is more honest than one exact number.`,
          look: [`range`, `assumption`, `guess`, `uncertain`, `check`],
          model: `My inputs are guesses, so the answer is uncertain. A range shows how uncertain it is, and written assumptions let someone else check or improve each guess. One exact number hides all that.`,
        },
      },
      { say: `Next time we look at units again, but where they bite hardest: force, energy and power. Bring your anchors.` },
    ],
    recap: [
      `Write each assumption down, and say which numbers you measured, looked up or guessed.`,
      `Give an estimate as a range. One exact-looking number claims precision you do not have.`,
      `Check by a second, different route. A tenfold gap means a mistake; a small gap is good confidence.`,
      `Structures feel weight as force: multiply mass in kilograms by 9.81 to get newtons.`,
    ],
    words: [
      { term: `assumption`, means: `a guess you build an estimate on, written down so it can be checked` },
      { term: `range`, means: `a low and high value that an estimate probably falls between` },
      { term: `ballpark`, means: `close enough to be believable, within a factor of two or so` },
      { term: `load`, means: `the weight or force a structure has to carry` },
      { term: `newton`, means: `the unit of force: the pull of gravity on about 0.1 kg is 1 N` },
      { term: `second route`, means: `a different way to get the same answer, used to catch mistakes` },
    ],
    homework: {
      deed: `Estimate the weight of a shelf of books two ways, then weigh them`,
      how: `Pick one bookshelf. 1) Count the books and guess one book's mass; multiply. 2) Measure the shelf length in cm, divide by 2.5 cm a book, multiply by the same mass. Write both as ranges with your assumptions. Then check in small batches on a bathroom scale (stand on it with and without the books and subtract); lift only what is easy. Note how far off each route was.`,
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr101-6',
    title: `Unit traps: force, energy, power and cost`,
    minutes: 13,
    goals: [
      `Tell mass from weight and convert kilograms to newtons`,
      `Carry units through energy, power and a utility bill`,
      `Catch a unit mistake before it reaches the answer`,
    ],
    steps: [
      {
        say: `You can cancel units now. Today we use that on harder ground, where engineers really slip: force, energy, power, and area and volume conversions.`,
        board: {
          title: `Unit Traps`,
          lines: [
            `Mass (kg) is stuff; weight (N) is gravity's pull on it`,
            `Force: 1 N = 1 kg·m/s²`,
            `Energy: 1 J = 1 N·m. Power: 1 W = 1 J/s`,
            `1 kWh = 1,000 W × 3,600 s = 3.6 million J`,
          ],
        },
      },
      { say: `Trap one: mass and weight. A 50 kg motor has a mass of 50 kg. Its weight, the pull on its mounts, is 50 × 9.81, about 490 N.` },
      { say: `Everyday speech mixes them. A scale in kilograms really measures weight and divides by 9.81. Engineers keep the two apart, because formulas do.` },
      { say: `A quick feel for it: a 1 kg bag of flour pulls down on your hand with about 10 newtons. So 100 N is roughly a 10 kg load.` },
      {
        say: `Trap two: power versus energy. Power is how fast you use energy. A heater is rated in watts. Your bill is in kilowatt-hours, which is energy.`,
        board: {
          title: `A heater and its bill`,
          lines: [
            `Heater: 1,500 W = 1.5 kW, runs 4 hours`,
            `Energy = 1.5 kW × 4 h = 6 kWh`,
            `At 16 cents per kWh (an assumed rate)`,
            `Cost = 6 × $0.16 = $0.96`,
          ],
        },
      },
      {
        check: {
          ask: `A 3 kW oven runs for 2 hours. How much energy does it use?`,
          replies: [`1.5 kWh`, `5 kWh`, `6 kWh`, `6 kW`],
          right: 2,
          why: `Energy = power × time = 3 kW × 2 h = 6 kWh. Option four has the right number but the wrong unit: kW is power, not energy.`,
        },
      },
      { say: `Notice what the units did. They told us the answer was energy, and they ruled out option four before any arithmetic. Units are a free check.` },
      {
        say: `Trap three: squares and cubes. One meter is 100 centimeters. So a square meter is 100 × 100, not 100. A cubic meter is a million cubic centimeters.`,
        board: {
          title: `Areas and volumes`,
          lines: [
            `1 m = 100 cm`,
            `1 m² = 100 × 100 = 10,000 cm²`,
            `1 m³ = 100 × 100 × 100 = 1,000,000 cm³`,
            `Square the factor for area, cube it for volume`,
          ],
        },
      },
      {
        check: {
          ask: `A room is 2 m by 3 m. A student says its area is 600 cm². What went wrong?`,
          replies: [
            `Nothing; 2 × 3 = 6 and then × 100`,
            `They converted each side but forgot area uses the factor squared`,
            `The room should be measured in feet`,
            `They multiplied instead of adding`,
          ],
          right: 1,
          why: `200 cm × 300 cm = 60,000 cm². The student used 100 once instead of 100 twice. The size check helps: 600 cm² is about the size of a large book, and a room is much bigger.`,
        },
      },
      { say: `Trap four: in the U.S. a pound can be mass or force. Mixing pound-force and newtons is what lost the Mars Climate Orbiter. Write your units down.` },
      { say: `Maribel has the testing machine set to read newtons. We will use it to practice units on a real number. Come over to her.` },
      {
        lab: {
          title: `Read the testing machine in the right units`,
          at: 2,
          intro: `Come to the testing machine. Maribel has a steel bar in the grips. We will read the screen and keep every unit straight.`,
          steps: [
            { do: `Read the force on the screen`, see: `The screen reads 24,000 N and the bar is still straight on the curve. The bar's cross-section is 100 mm².` },
            {
              do: `Convert the force to kilonewtons`,
              ask: `24,000 N is how many kilonewtons?`,
              replies: [`2.4 kN`, `24 kN`, `240 kN`],
              right: 1,
              why: `Kilo means a thousand, so divide by 1,000: 24,000 N ÷ 1,000 = 24 kN.`,
            },
            {
              do: `Find the force on each square millimeter`,
              ask: `24,000 N over 100 mm² gives how much force per mm²?`,
              replies: [`24 N/mm²`, `240 N/mm²`, `2,400,000 N/mm²`],
              right: 1,
              why: `24,000 ÷ 100 = 240 N per square millimeter. Dividing force by area is stress; one N/mm² is also called a megapascal, so this is 240 MPa.`,
            },
            { do: `Compare with steel's yield strength`, see: `Mild structural steel starts to yield near 250 MPa. At 240 MPa the bar is close to its limit. Stress and its limits are ENGR 204's subject.` },
          ],
          record: `In your own words: why does dividing force by area tell you more than the force alone?`,
          after: `Same force, thinner bar, higher stress. Keeping N and mm² in your notes is how that kind of answer stays honest.`,
        },
      },
      { say: `Each conversion there was a multiplication by a fraction equal to 1. None needs memory, only care and written units.` },
      {
        say: `Keep this checklist beside your work. It takes thirty seconds and it has saved real projects.`,
        board: {
          title: `Unit checklist`,
          lines: [
            `Is it mass (kg) or force (N)?`,
            `Is it power (W) or energy (J, kWh)?`,
            `Length factor squared for area, cubed for volume`,
            `Do the units of my answer match what I asked for?`,
          ],
        },
      },
      { pause: `Questions on mass versus weight, or power versus energy? Those two cause most real unit mistakes.` },
      {
        solve: {
          title: `A heater all month`,
          prompt: `A 1,500 W heater runs 4 hours a day for 30 days. At 16 cents per kWh, what does it cost for the month, in dollars?`,
          answer: 28.8,
          tolerance: 0.1,
          unit: `dollars`,
          hints: [
            `Convert 1,500 W to 1.5 kW, then multiply by the hours: 4 × 30.`,
            `1.5 × 120 = 180 kWh. Multiply by $0.16.`,
          ],
          solution: `Energy = 1.5 kW × 4 h × 30 days = 180 kWh. Cost = 180 × $0.16 = $28.80.`,
          after: `Twenty-eight eighty. A watt rating on a label is a bill in disguise.`,
        },
      },
      {
        solve: {
          title: `Weight of a hanging crate`,
          prompt: `A 250 kg crate hangs from a cable. Use g = 9.81 m/s². What force does the cable carry, in kilonewtons?`,
          answer: 2.45,
          tolerance: 0.02,
          unit: `kN`,
          hints: [
            `Force = mass × 9.81, which gives newtons first.`,
            `250 × 9.81 = 2,452.5 N. Now divide by 1,000 for kN.`,
          ],
          solution: `Weight = 250 kg × 9.81 m/s² = 2,452.5 N = 2.45 kN. The cable must carry at least that, plus a margin we will study soon.`,
          after: `About 2.45 kN. Notice the unit changed twice, kilograms to newtons to kilonewtons, and you tracked both.`,
        },
      },
      {
        note: {
          prompt: `In your own words: pick one unit trap from today and write the rule that would have caught it.`,
          example: `Trap: area in cm² from meters. Rule: if a length factor is 100, then an area factor is 100 × 100, so I write the squared units out.`,
        },
      },
      { say: `Write units on every line of your work. It costs nothing and it catches the mistake that would have cost something.` },
    ],
    recap: [
      `Mass is kilograms; weight is a force in newtons: multiply mass by 9.81. Never swap them in a formula.`,
      `Power is how fast energy is used; a bill counts energy. Energy in kWh = kilowatts × hours.`,
      `Convert areas with the length factor squared and volumes with it cubed.`,
      `Write units on every line, so a wrong answer shows itself by its units.`,
    ],
    words: [
      { term: `weight`, means: `the force of gravity on an object, in newtons` },
      { term: `joule`, means: `the unit of energy: one newton pushing through one meter` },
      { term: `watt`, means: `the unit of power: one joule per second` },
      { term: `kilowatt-hour`, means: `the energy of 1,000 watts running for one hour, 3.6 million joules` },
      { term: `stress`, means: `force divided by the area it acts on, for example in N/mm²` },
    ],
    homework: {
      deed: `Estimate the monthly energy cost of three devices at home`,
      how: `Pick three plugged-in devices. Read each one's watts from its label (or look up the model's rating). Estimate hours used per day, then work out kWh a month and cost, using the rate printed on your bill, or 16 cents per kWh. Show the units on every line in a table. Do not open any device; read only the label.`,
      link: `https://www.eia.gov/energyexplained/`,
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr101-7',
    title: `Choosing between designs: screens, matrices, sensitivity`,
    minutes: 13,
    goals: [
      `Screen out designs that fail a must-have before you score the rest`,
      `Score designs from stated rules, then total them with weights`,
      `Test a decision by changing the weights to see if the winner flips`,
    ],
    steps: [
      {
        say: `A decision matrix looks like arithmetic, but the real skill is judgment. Today we use one on a real choice, then try to break our own answer.`,
        board: {
          title: `Choosing a Design`,
          lines: [
            `1. Screen: drop any design that fails a must-have`,
            `2. Score the rest from a rule, not a mood`,
            `3. Weight and total`,
            `4. Change the weights: does the winner flip?`,
          ],
        },
      },
      { say: `Here is the case. A school needs a rack for six bikes. Three ideas: wall hooks, a floor rack, and a two-level stacked rack.` },
      { say: `First the screen. Must-haves are not weighed, they are gates. If a design cannot hold a 15 kg bike, it is out, however cheap or pretty.` },
      {
        say: `The three survive the screen. Criteria and weights: cost 0.4, space used 0.35, ease of use 0.25. Scores are out of 10, higher is better.`,
        board: {
          title: `Bike rack matrix`,
          lines: [
            `Weights:  Cost .40  Space .35  Ease .25`,
            `Wall hooks:  8, 9, 4 → 3.2 + 3.15 + 1.0 = 7.35`,
            `Floor rack:  6, 4, 9 → 2.4 + 1.4 + 2.25 = 6.05`,
            `Stacked:     5, 8, 6 → 2.0 + 2.8 + 1.5 = 6.30`,
          ],
        },
      },
      { say: `Wall hooks win, 7.35. Before anyone cheers, remember a matrix is only a record of your reasoning. Now we try to break it.` },
      {
        say: `Sensitivity test: suppose the people who use the racks say ease matters most. Make ease 0.5, and cost and space 0.25 each. Recompute.`,
        board: {
          title: `Same scores, new weights`,
          lines: [
            `Weights:  Cost .25  Space .25  Ease .50`,
            `Wall hooks:  2.0 + 2.25 + 2.0 = 6.25`,
            `Floor rack:  1.5 + 1.0 + 4.5 = 7.0`,
            `Stacked:     1.25 + 2.0 + 3.0 = 6.25`,
            `The winner flips: floor rack`,
          ],
        },
      },
      { say: `That flip is the most useful thing the matrix told us. The decision depends on who is asked about ease. Find out before you build anything.` },
      { say: `Notice who chose the weights. The weights are the client's values, not the engineer's. Ask the people the rack serves, and write down what they said.` },
      {
        check: {
          ask: `Design Z scores the highest total, but it cannot carry the required 15 kg bike. What do you do?`,
          replies: [
            `Choose it, because the total is highest`,
            `Raise the weight on strength until it wins`,
            `Drop it: it fails a must-have, so the score does not count`,
            `Average its score with the next design`,
          ],
          right: 2,
          why: `A requirement is a gate. Totals only compare designs that already pass. Pushing weights to rescue a failed design is exactly how bad decisions get documented.`,
        },
      },
      { say: `Scores need rules. For cost, a good rule is: 10 times the lowest price divided by this design's price. Anyone can repeat it.` },
      {
        check: {
          ask: `Which is the best way to give each design its cost score?`,
          replies: [
            `Give the one you like best a 10`,
            `Use a written rule, like 10 × lowest price ÷ this price`,
            `Ask each stakeholder for a number and average them`,
            `Score everything 5 to stay neutral`,
          ],
          right: 1,
          why: `A rule turns a measurement into a score the same way every time, so anyone can check it. Feelings give scores nobody can reproduce.`,
        },
      },
      { say: `Jonah has two truss frames set up for a test like that. A real comparison starts with real numbers, so come to the truss with me.` },
      {
        lab: {
          title: `Which truss frame? Screen, then score`,
          at: 1,
          intro: `Come to the truss. Jonah has two frames to compare. The job needs a frame that carries at least 100 kg, and lighter is better.`,
          steps: [
            { do: `Load Frame A until it fails`, see: `Frame A has a mass of 4 kg. It carries 90 kg and then a joint lets go.` },
            { do: `Load Frame B until it fails`, see: `Frame B has a mass of 7 kg. It carries 110 kg before it fails.` },
            {
              do: `Screen both frames`,
              ask: `The requirement is at least 100 kg. Which frames pass the screen?`,
              replies: [`Both, because both carry a lot`, `Only Frame A, since it is lighter`, `Only Frame B`],
              right: 2,
              why: `Frame A failed at 90 kg, under the 100 kg requirement, so it is out before scoring. Frame B carries 110 kg and passes the gate.`,
            },
            {
              do: `Compute carrying load per kilogram of frame`,
              ask: `Frame A carried 90 kg at 4 kg. What is its load per kg of frame?`,
              replies: [`22.5 kg per kg`, `360 kg per kg`, `0.044 kg per kg`],
              right: 0,
              why: `90 ÷ 4 = 22.5. Frame B is 110 ÷ 7 ≈ 15.7. A has the better ratio, yet it fails the requirement: a good ratio never rescues a failed must-have.`,
            },
          ],
          record: `In your own words: why did the frame with the better ratio still lose?`,
          after: `Gate first, then compare. That order keeps a clever score from hiding a failed requirement.`,
        },
      },
      { pause: `Questions? If the screen-then-score order is new to you, ask me for a second example.` },
      {
        solve: {
          title: `Score a cost from a rule`,
          prompt: `Rule: cost score = 10 × (lowest quote ÷ this quote). Quotes are $60, $75 and $120. What does the $75 design score?`,
          answer: 8,
          tolerance: 0.05,
          hints: [
            `The lowest quote is $60. Divide it by 75.`,
            `60 ÷ 75 = 0.8. Multiply by 10.`,
          ],
          solution: `Score = 10 × 60 ÷ 75 = 10 × 0.8 = 8. The $60 quote scores 10 and the $120 quote scores 5.`,
          after: `Eight. Because the rule is written down, anyone can check the score. That is what makes a matrix defensible.`,
        },
      },
      {
        solve: {
          title: `Total a design`,
          prompt: `Weights: cost 0.4, space 0.35, ease 0.25. A design scores 7 on cost, 6 on space and 8 on ease. What is its weighted total?`,
          answer: 6.9,
          tolerance: 0.05,
          hints: [
            `Multiply each score by its weight: 0.4 × 7, 0.35 × 6, 0.25 × 8.`,
            `2.8 + 2.1 + 2.0.`,
          ],
          solution: `Cost 0.4 × 7 = 2.8. Space 0.35 × 6 = 2.1. Ease 0.25 × 8 = 2.0. Total = 6.9.`,
          after: `6.9: a decent score. Compare it with the other designs' totals, then ask what would have to change in the weights for it to win.`,
        },
      },
      {
        say: `When you hand over a decision, record the parts. A reader should be able to redo it and see how fragile it is.`,
        board: {
          title: `Record the decision`,
          lines: [
            `Must-haves and which options failed them`,
            `Criteria, weights and the scoring rules`,
            `The score table and the totals`,
            `The weight changes tried and whether the winner flipped`,
          ],
        },
      },
      {
        explain: {
          ask: `Explain why you screen designs against must-haves before scoring, and what a flipped winner tells you.`,
          look: [`screen`, `must`, `requirement`, `flip`, `weights`, `close`],
          model: `A must-have is a gate, so a design that fails it is out whatever its score. If a small change in the weights flips the winner, the options are close and the decision hangs on the weights, so I should find out more.`,
        },
      },
      { say: `Next we leave the classroom behind and do this the way people paid to do it do. First, how a job starts: with a client.` },
    ],
    recap: [
      `Screen first: a design that fails a must-have is out, whatever its total.`,
      `Score from written rules, such as cost score = 10 × lowest price ÷ this price, so anyone can repeat the scores.`,
      `Total with weights, then change the weights. If the winner flips, the designs are close and the weights matter.`,
      `A matrix records your reasoning for others to challenge. It does not find the truth.`,
    ],
    words: [
      { term: `screen`, means: `a pass or fail test on a must-have, done before any scoring` },
      { term: `weight`, means: `a number saying how much one criterion matters; all the weights add to 1` },
      { term: `sensitivity`, means: `how much a result changes when an input changes` },
      { term: `scoring rule`, means: `a written formula that turns a measurement into a score` },
      { term: `tie`, means: `designs so close that the choice depends on small changes in the weights` },
    ],
    homework: {
      deed: `Make a decision matrix for a real choice and test it`,
      how: `Pick a real choice you face: a laptop stand, a backpack, a bike lock, a study spot. 1) List two must-haves and screen out options that fail. 2) List three criteria, give weights that add to 1, and write a scoring rule for each. 3) Score three options and total them. 4) Change the weights and note whether the winner flips. Save it as a spreadsheet or a page.`,
      link: `https://sheets.google.com`,
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr101-8',
    title: `Fair tests: repeat, average and trust your data`,
    minutes: 13,
    goals: [
      `Design a fair test: one change, same conditions, several trials`,
      `Find a mean and a range, and say whether a difference is real`,
      `Handle a surprising result without hiding it`,
    ],
    steps: [
      {
        say: `You know to write the test first and change one thing. Today: how to make a test fair, and how to read results that are never exactly the same twice.`,
        board: {
          title: `Fair Tests`,
          lines: [
            `Change ONE thing; hold everything else the same`,
            `Repeat: at least 3 to 5 trials each`,
            `Report the mean and the range`,
            `Overlapping ranges: more testing before a claim`,
          ],
        },
      },
      { say: `Here is why one trial is not enough. Run a paper bridge test five times with the same bridge and you will not get the same answer five times.` },
      { say: `A rule of thumb: three trials is the least, five is better. More trials narrow the doubt, but each costs time, so match the number to the stakes.` },
      {
        say: `Say a paper bridge holds this many coins in five trials. Look at the numbers. The spread is information, not a nuisance.`,
        board: {
          title: `Version 1: five trials`,
          lines: [
            `Coins held: 38, 41, 36, 40, 45`,
            `Mean = (38+41+36+40+45) ÷ 5 = 200 ÷ 5 = 40`,
            `Range: 36 to 45`,
            `Version 2: 44, 47, 43, 49, 46. Mean 45.8, range 43 to 49`,
          ],
        },
      },
      { say: `Version 2 averages 45.8 against 40, about 14 percent better. But the ranges overlap a little: 43 to 45. Promising, not proven. Test more.` },
      {
        check: {
          ask: `Version A's trials range 30 to 34. Version B's range 41 to 47. What can you say?`,
          replies: [
            `Nothing, because every trial is different`,
            `B is better, because the ranges do not overlap`,
            `They are equal, since both have a spread`,
            `A is better, because its range is narrower`,
          ],
          right: 1,
          why: `The worst trial of B beats the best trial of A, so the gap is bigger than the scatter. When ranges overlap a lot, you cannot be sure; when they do not, you can say B is better.`,
        },
      },
      { say: `Report the mean and the range together. A mean alone hides the scatter, and a range alone hides where most of the results sit.` },
      {
        say: `The measurement tool counts too. A ruler good to 1 millimeter cannot show a 1 millimeter change. Pick a tool finer than the difference you hunt.`,
        board: {
          title: `Matching the tool`,
          lines: [
            `Sag is 3 mm, ruler reads to ±1 mm`,
            `That is a 33% uncertainty: too coarse`,
            `Better: the same ruler laid against a straight edge`,
            `or a bigger load so the sag is 10 mm or more`,
          ],
        },
      },
      { say: `Now the lab, on the demonstration table: a rubber band, a weight, and a ruler. Five readings, same band, same weight. Watch the scatter.` },
      {
        lab: {
          title: `How much do repeat readings differ?`,
          at: 0,
          intro: `Come to the demonstration table. A rubber band hangs from a hook with a 200 g weight on it. We will read its length five times.`,
          steps: [
            { do: `Read the band's length once`, see: `You read 14.1 cm.` },
            { do: `Take four more readings`, see: `The readings are 14.3, 14.0, 14.2 and 14.4 cm. Same band, same weight, five different readings.` },
            {
              do: `Find the mean of the five readings`,
              ask: `Readings: 14.1, 14.3, 14.0, 14.2, 14.4. What is the mean?`,
              replies: [`14.0 cm`, `14.2 cm`, `14.4 cm`],
              right: 1,
              why: `The sum is 71.0, and 71.0 ÷ 5 = 14.2 cm. The range is 14.0 to 14.4.`,
            },
            { do: `Swap in a second band and read it five times`, see: `The second band reads between 14.9 and 15.3 cm, mean 15.1 cm. None of its readings fall inside the first band's range.` },
            {
              do: `Compare the two bands`,
              ask: `What can you say about the bands?`,
              replies: [
                `They are different: the readings do not overlap`,
                `Nothing, because the readings vary`,
                `The first band is broken`,
              ],
              right: 0,
              why: `The gap between the means, 0.9 cm, is bigger than the scatter within each band, 0.4 cm. That is what a real difference looks like.`,
            },
          ],
          record: `In your own words: how did repeating the reading help you trust the comparison?`,
          after: `A single reading would have fooled you either way. Five let you say what is real and what is noise.`,
        },
      },
      {
        say: `What about a trial that looks wrong? Say a team sees 36, 41, 40, 39 and then 95. Never delete it quietly, and never trust it blindly.`,
        board: {
          title: `A surprising result`,
          lines: [
            `1. Look for a cause: miscount, wrong setup, a flaw`,
            `2. Cause found? Fix it, redo the trial, note why`,
            `3. No cause? Keep it, and say it was odd`,
            `4. Report all the trials, not only the nice ones`,
          ],
        },
      },
      {
        check: {
          ask: `Four trials give 36, 41, 40 and 39, and the fifth gives 95. What should the team do first?`,
          replies: [
            `Delete the 95, since it spoils the average`,
            `Use only the 95, since it is the most impressive`,
            `Look for a cause such as a miscount, then redo the trial and note why`,
            `Average all five and say nothing`,
          ],
          right: 2,
          why: `Odd results are clues. Check the setup first. Quietly dropping data you dislike is how honest tests turn into wishful ones.`,
        },
      },
      { say: `This is an ethics point as well. A report that shows only the best trials misleads the next engineer, and sometimes the public.` },
      { pause: `Questions? Next the two practice problems. Take your time with the arithmetic and keep the units attached.` },
      {
        solve: {
          title: `Mean of five trials`,
          prompt: `Version 1 of a paper bridge held 22, 25, 21, 24 and 23 coins in five trials. What is the mean number of coins held?`,
          answer: 23,
          tolerance: 0.05,
          unit: `coins`,
          hints: [
            `Add the five numbers, then divide by 5.`,
            `22 + 25 + 21 + 24 + 23 = 115. Divide by 5.`,
          ],
          solution: `Sum = 22 + 25 + 21 + 24 + 23 = 115. Mean = 115 ÷ 5 = 23 coins. The range is 21 to 25.`,
          after: `Twenty-three. Now you have a baseline to beat, which is the point of testing version 1.`,
        },
      },
      {
        solve: {
          title: `Is version 2 really better?`,
          prompt: `Version 2's five-trial mean is 27.6 coins, against 23 for version 1. By what percent did the mean improve?`,
          answer: 20,
          tolerance: 0.5,
          unit: `percent`,
          hints: [
            `Percent improvement = (new − old) ÷ old × 100.`,
            `(27.6 − 23) ÷ 23 = 4.6 ÷ 23 = 0.2.`,
          ],
          solution: `Improvement = (27.6 − 23) ÷ 23 × 100 = 4.6 ÷ 23 × 100 = 20 percent.`,
          after: `Twenty percent. Before you boast, check that the version 2 trials sit clear of version 1's range.`,
        },
      },
      { say: `Here is how a good report line reads: Version 2 held 45.8 coins on average, range 43 to 49, against 40, range 36 to 45, for version 1.` },
      {
        note: {
          prompt: `In your own words: how would you set up a fair test of two brands of tape? Name what you hold the same.`,
          example: `Same paper strips, same length of tape, same hanging weights added the same way, five strips per brand, one person reading.`,
        },
      },
      { say: `That finishes Practice. Next unit is On the Job: how the people who do this for a living start, where they meet a client.` },
    ],
    recap: [
      `A fair test changes one thing, holds the rest the same, and repeats each trial several times.`,
      `Report the mean and the range. If the ranges do not overlap, the difference is probably real; if they overlap, test more.`,
      `Choose a measuring tool finer than the difference you want to see.`,
      `Investigate a surprising result and report every trial. Never quietly delete data.`,
    ],
    words: [
      { term: `trial`, means: `one run of a test; a fair test uses several` },
      { term: `mean`, means: `the average: the sum of the trials divided by how many there are` },
      { term: `scatter`, means: `how much repeated readings differ from each other` },
      { term: `control`, means: `something you hold the same between tests so only one thing changes` },
      { term: `baseline`, means: `the first version's result, the number later versions must beat` },
    ],
    homework: {
      deed: `Run a fair test comparing two things, five trials each`,
      how: `Pick two similar items: two rubber bands, two brands of paper towel, two kinds of tape. Decide what you will hold the same and what you will measure (stretch in cm, or coins held). Run five trials of each, writing every number down. Find each mean and range, and say in one sentence whether the difference is real. Keep the table.`,
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr101-9',
    title: `The client interview: from request to requirements`,
    minutes: 13,
    goals: [
      `Interview a client and find the need under the request`,
      `Record what you learn in a requirements table`,
      `Confirm it in writing before any design work begins`,
    ],
    steps: [
      {
        say: `This unit is how people paid to engineer actually work. A job starts when someone brings a problem. Today she is Ms. Okoro, a food bank manager.`,
        board: {
          title: `Starting with a Client`,
          lines: [
            `A client brings a wish, not a specification`,
            `Interview: ask, watch, and ask why`,
            `Record the answers in a requirements table`,
            `Send it back in writing to confirm`,
          ],
        },
      },
      { say: `Ms. Okoro says, "I need a cart for the crates." That is a solution, not a need. Our first job is to find the need under it.` },
      {
        say: `You know the questions from Unit 1. Here they are in a client's chair. Keep them on a card in your pocket.`,
        board: {
          title: `Interview questions`,
          lines: [
            `What are you trying to do, and what goes wrong now?`,
            `Can you show me? Watching beats describing`,
            `Who else uses it, and where is it kept?`,
            `What would make this a failure for you?`,
          ],
        },
      },
      { say: `Watching is the most underrated tool. People forget to mention the steep ramp or the heavy door. They show you without knowing it.` },
      { say: `Listen for numbers and for limits: crate weights, door widths, budgets, dates. Write each one down with its unit as she says it.` },
      {
        check: {
          ask: `A client says, "I need a cart." What is the best first thing to ask?`,
          replies: [
            `What brand of wheels do you want?`,
            `What are you moving, from where to where, and what goes wrong now?`,
            `How much money do you have?`,
            `Can it be done by Friday?`,
          ],
          right: 1,
          why: `Start with the job, not the answer. The first question about wheels or money already assumes a cart. Questions about the job let you find the real need.`,
        },
      },
      { say: `Next you sort what you heard into a requirements table. Engineers keep it in a spreadsheet, Excel or Google Sheets, one row per requirement.` },
      {
        say: `Every row says what, how much, how it is checked, and where it came from. Add a priority column: must, should or wish.`,
        board: {
          title: `Requirements table`,
          lines: [
            `ID | Requirement | Number | How checked | Source`,
            `R1 | Carry 6 crates of 12 kg | 72 kg | load test | client`,
            `R2 | Pass the back door | ≤ 70 cm wide | tape | site`,
            `R3 | Fit storage corner | ≤ 1.0 × 1.0 m | tape | manager`,
            `Priority per row: must, should, wish`,
          ],
        },
      },
      { say: `The Source column matters. When two people disagree later, you can show who asked for what. It also shows any requirement that nobody owns.` },
      { say: `Come to the demonstration table. We have a crate, a ramp and Ms. Okoro's back doorway taped out on the floor. Let us do the site visit.` },
      {
        lab: {
          title: `A site visit with Ms. Okoro`,
          at: 0,
          intro: `Come to the demonstration table. Ms. Okoro is here with a crate and a taped-out ramp and doorway. Let us find what she did not say.`,
          steps: [
            { do: `Ask her to show you the crate moving up the ramp`, see: `She carries one crate up. It is 40 cm × 30 cm, and she says a full one weighs 12 kg. Halfway up, she stops, out of breath.` },
            { do: `Measure the narrowest doorway on the route`, see: `The back door is 80 cm wide. The ramp is 1.2 m wide.` },
            {
              do: `Write the requirement for the cart's width`,
              ask: `Which requirement is the best?`,
              replies: [
                `The cart should be narrow`,
                `Overall width at most 70 cm, to pass the 80 cm door with room for hands`,
                `Width exactly 80 cm`,
              ],
              right: 1,
              why: `It has a number, a unit and a check, and it leaves clearance. A cart exactly as wide as the door would scrape and jam every time.`,
            },
            { do: `Ask who else will use the cart`, see: `A volunteer in her sixties will push it, and the manager wants it stored in a 1 m by 1 m corner. Neither came up in the first request.` },
            {
              do: `Classify the storage corner`,
              ask: `The cart must fit a 1.0 m by 1.0 m corner. What kind of statement is that?`,
              replies: [`A wish`, `A constraint: a limit it must stay within`, `A solution`],
              right: 1,
              why: `It is a limit the design must stay inside, so it is a constraint. It goes in the table with its number and its source, the manager.`,
            },
          ],
          record: `In your own words: what did watching teach you that asking alone would have missed?`,
          after: `One visit found three numbers and two people nobody had mentioned. A site visit is never wasted time.`,
        },
      },
      { say: `Notice how the interview changed the problem. It started as a cart. It is now a way to move 72 kilograms safely past an 80 centimeter door.` },
      { pause: `Questions? If a client ever contradicts earlier answers, write both down and ask. Do not quietly pick one.` },
      {
        solve: {
          title: `What do the wheels support?`,
          prompt: `The cart must carry 6 crates of 12 kg each. The empty cart itself has a mass of 15 kg. What total mass do the wheels support, in kilograms?`,
          answer: 87,
          unit: `kg`,
          hints: [
            `Crates first: 6 × 12 kg.`,
            `72 kg of crates, plus the cart's own 15 kg.`,
          ],
          solution: `Crates: 6 × 12 = 72 kg. Add the cart's own mass: 72 + 15 = 87 kg. In newtons that is about 87 × 9.81 ≈ 853 N.`,
          after: `87 kilograms. The cart's own weight counts, and the requirement table is where that gets written down.`,
        },
      },
      {
        say: `The last step is the confirming email. It is short, and it can save a whole project. It says what you understood, in her own numbers.`,
        board: {
          title: `The confirming email`,
          lines: [
            `Thank her, and say what you learned in one line`,
            `List the requirements with numbers and units`,
            `Say what is NOT included yet`,
            `Ask: is this right? Reply by a named date`,
          ],
        },
      },
      {
        check: {
          ask: `Ms. Okoro wants a cart under $150 that carries 300 kg up a flight of stairs. You think it cannot be done. What do you do?`,
          replies: [
            `Say yes now and work it out later`,
            `Quietly build something smaller and hope`,
            `Tell her honestly what the numbers show, and offer options that fit the budget`,
            `Refuse the job without explaining`,
          ],
          right: 2,
          why: `Honest engineering means saying what you cannot promise and why. Offering options, such as a ramp, a lighter load or a bigger budget, keeps her problem moving.`,
        },
      },
      {
        note: {
          prompt: `In your own words: why do you send the client a confirming email, and what should it never leave out?`,
          example: `It catches a misunderstanding while it is cheap. It should list the numbers with units, what is not included, and a date to reply by.`,
        },
      },
      { say: `Next time we meet the idea that keeps people safe: how much stronger than the load a design must be.` },
    ],
    recap: [
      `Start with the job, not the answer. Ask what goes wrong now, and ask to be shown.`,
      `Record each requirement in a table: what, number, unit, how checked, source and priority.`,
      `A limit the design must stay inside, such as a doorway or a storage corner, is a constraint, and it goes in the table too.`,
      `Confirm in writing what you understood, what is not included, and a date to reply by. Be honest about what cannot be done.`,
    ],
    words: [
      { term: `client`, means: `the person or group you are designing for` },
      { term: `requirements table`, means: `a spreadsheet listing each requirement, its number, how it is checked and its source` },
      { term: `site visit`, means: `going to where the thing will be used, to measure and watch` },
      { term: `scope`, means: `what is included in the job, and what is not` },
      { term: `source`, means: `who asked for a requirement, written beside it` },
    ],
    homework: {
      deed: `Interview someone about a real problem and write a requirements table`,
      how: `Pick a friend, family member or neighbor with a small, real problem (a cluttered garage, a clumsy chore). 1) Ask the four interview questions, and watch them do the task if you can. 2) Measure anything that matters. 3) Write five rows in a spreadsheet: requirement, number, unit, how checked, source, priority. 4) Message them the table and ask if it is right. Keep their reply.`,
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr101-10',
    title: `Safety factors, standards and the engineer's duty`,
    minutes: 13,
    goals: [
      `Compute a safety factor and a safe working load`,
      `Tell a standard from a code, and say why engineers follow both`,
      `Say what to do when a deadline meets a safety doubt`,
    ],
    steps: [
      {
        say: `Once requirements are on paper, the next question of the trade is a hard one: how strong must it be? Today is the idea that protects people.`,
        board: {
          title: `Safety Factors and Standards`,
          lines: [
            `Safety factor = failure load ÷ working load`,
            `Never design to the load that breaks it`,
            `Standards and codes set minimums`,
            `Public safety comes first`,
          ],
        },
      },
      { say: `A bar on the testing machine breaks at some load. You must never let it work near that load. The gap is called the safety factor.` },
      {
        say: `Take a rope that breaks at 6,000 newtons. You decide it may only carry 1,500. How large is the gap? Work it with me.`,
        board: {
          title: `The safety factor`,
          lines: [
            `Rope breaks at 6,000 N`,
            `Allowed working load: 1,500 N`,
            `Safety factor = 6,000 ÷ 1,500 = 4`,
            `Working load = failure load ÷ safety factor`,
          ],
        },
      },
      { say: `Why leave a gap? Four reasons. Materials vary. Loads are sometimes larger than you assumed. Parts wear and crack. And people make mistakes.` },
      { say: `The tray of broken bolts here shows the third reason. They cracked slowly under loads far below what a single pull would need. That is fatigue.` },
      {
        check: {
          ask: `Why do engineers design with a safety factor instead of loading a part to its breaking point?`,
          replies: [
            `To make the part heavier on purpose`,
            `Materials, loads and wear are uncertain, and a failure can hurt people`,
            `Because breaking loads cannot be measured`,
            `Because standards forbid tests`,
          ],
          right: 1,
          why: `Real parts differ from the test bar, real loads surprise us, and parts wear. The gap covers what we do not know, in proportion to the harm a failure would do.`,
        },
      },
      { say: `How large should it be? Not a number to memorize. It depends on the harm if it fails, how well you know the loads, and what a standard requires.` },
      {
        say: `The word to know is standard. Standards are written by expert bodies, often after a failure taught everyone a hard lesson.`,
        board: {
          title: `Standards and codes`,
          lines: [
            `Standard: rules from an expert body (ASTM, ISO, ANSI, ASME)`,
            `Code: rules a government adopts into law`,
            `A standard becomes law when a code adopts it`,
            `Check which edition your area has adopted`,
          ],
        },
      },
      { say: `Follow a standard and you inherit decades of lessons for free. Ignore one and you may repeat them, at someone else's cost.` },
      {
        check: {
          ask: `What is the difference between a standard and a code?`,
          replies: [
            `They are the same thing under two names`,
            `A code is law; a standard is an expert body's rules, made law by a code`,
            `A standard is a law; a code is advice`,
            `A code covers only electrical work`,
          ],
          right: 1,
          why: `Standards come from expert bodies such as ASTM. A building code is a law that adopts some of them, and the code says which edition applies where you build.`,
        },
      },
      {
        say: `Now the duty. Engineering societies agree on one rule above the rest: the safety, health and welfare of the public come first. It beats a deadline.`,
        board: {
          title: `When a deadline meets a doubt`,
          lines: [
            `1. Stop. Write down what you doubt and why`,
            `2. Tell your supervisor first, in writing`,
            `3. Offer a way to check it`,
            `4. Keep records of what you said and when`,
          ],
        },
      },
      { say: `In the U.S., plans for buildings and bridges are sealed by a licensed Professional Engineer. A student cannot sign them. Know where your skills end.` },
      {
        check: {
          ask: `Your manager asks you to approve a design you have not finished checking, to meet a deadline. What is your first duty?`,
          replies: [
            `Approve it, because the manager is responsible`,
            `Say what you have not checked and why, in writing, and offer a way to finish the check`,
            `Quit on the spot`,
            `Approve it and hope nothing breaks`,
          ],
          right: 1,
          why: `Public safety comes before the schedule. Stating the unchecked part in writing protects people and you, and offering a way to finish keeps the project moving.`,
        },
      },
      { say: `Maribel has three bars cut from the same rod. Let us see how an engineer picks a failure load from real tests. Come to the testing machine.` },
      {
        lab: {
          title: `Three bars, one failure load`,
          at: 2,
          intro: `Come to the testing machine. Three bars from the same rod are ready, and the safety shield is down. Stand back when it cracks.`,
          steps: [
            { do: `Pull bar 1 until it breaks`, see: `Bar 1 breaks at 30 kN with a loud crack behind the shield.` },
            { do: `Pull bars 2 and 3`, see: `Bar 2 breaks at 33 kN and bar 3 at 27 kN. Bars from the same rod do not break at the same load.` },
            {
              do: `Choose the failure load to design from`,
              ask: `Which failure load should a designer use for this batch of bars?`,
              replies: [
                `33 kN, the strongest`,
                `27 kN, the weakest tested, or lower`,
                `The first one, 30 kN`,
              ],
              right: 1,
              why: `Design from the weak end. Using the best result would assume every bar is as strong as your luckiest one. More tests justify more confidence.`,
            },
            {
              do: `Apply a safety factor of 3`,
              ask: `With a safety factor of 3, what working load is allowed?`,
              replies: [`81 kN`, `9 kN`, `30 kN`],
              right: 1,
              why: `Working load = failure load ÷ safety factor = 27 ÷ 3 = 9 kN. Multiplying instead of dividing gives 81, which would be a dangerous mistake.`,
            },
          ],
          record: `In your own words: why do you design from the weakest bar and not the average?`,
          after: `Three tests showed a spread of six kilonewtons. That spread is exactly why the gap exists.`,
        },
      },
      { pause: `Questions? This idea comes up in every field of engineering, so ask now.` },
      {
        solve: {
          title: `The rope's safety factor`,
          prompt: `A rope breaks at 6,000 N. Its working load is limited to 1,500 N. What is its safety factor?`,
          answer: 4,
          hints: [
            `Safety factor = failure load ÷ working load.`,
            `6,000 ÷ 1,500.`,
          ],
          solution: `Safety factor = 6,000 N ÷ 1,500 N = 4. The rope may carry a quarter of what would break it.`,
          after: `Four. Remember the units cancel, so a safety factor has no unit at all.`,
        },
      },
      {
        solve: {
          title: `Allowed working load`,
          prompt: `In a practice problem, a chain breaks at 24 kN, and the standard asks for a safety factor of 5. What working load is allowed, in kilonewtons?`,
          answer: 4.8,
          tolerance: 0.05,
          unit: `kN`,
          hints: [
            `Working load = failure load ÷ safety factor.`,
            `24 ÷ 5.`,
          ],
          solution: `Working load = 24 kN ÷ 5 = 4.8 kN. Real chain, rope and hoist ratings come from the maker's tag, never from your own arithmetic.`,
          after: `4.8 kilonewtons. Never lift people with gear you made yourself. Rated, tagged equipment only.`,
        },
      },
      {
        note: {
          prompt: `In your own words: say what a safety factor is, and one real thing around you that has a rating on it.`,
          example: `It is how many times stronger than its working load something is. A ladder's label gives the most weight it should carry.`,
        },
      },
      { say: `Next we price a design: parts, quotes and a budget that tells the truth.` },
    ],
    recap: [
      `Safety factor = failure load ÷ working load, and working load = failure load ÷ safety factor.`,
      `Design from the weak end of your test results, not the best. Materials vary and loads surprise.`,
      `Standards come from expert bodies; codes put them into law. Check which edition applies where you build.`,
      `Public safety comes first. If you doubt a design, say so in writing, early, and offer a way to check it.`,
    ],
    words: [
      { term: `safety factor`, means: `failure load divided by working load; how many times stronger than needed` },
      { term: `working load`, means: `the largest load a part is allowed to carry in use` },
      { term: `standard`, means: `rules written by an expert body, such as ASTM or ISO` },
      { term: `code`, means: `rules a government adopts into law, such as a building code` },
      { term: `fatigue`, means: `damage that builds from repeated loads far below the breaking load` },
      { term: `Professional Engineer`, means: `a licensed engineer in the U.S. who may seal plans for the public` },
    ],
    homework: {
      deed: `Find three rated-capacity labels at home and log what they say`,
      how: `Look at labels only; do not test anything. Find three: a stepladder's duty rating, a shelf bracket or hook, a backpack, a car's load sticker (with an adult), a cable. For each write what it is rated for (with units), what could go wrong if it were exceeded, and, if the maker states one, its safety factor. Photograph each label and put it in a one-page log.`,
      link: `https://www.nspe.org/resources/ethics/code-ethics`,
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr101-11',
    title: `Bills of materials, quotes and a budget that tells the truth`,
    minutes: 13,
    goals: [
      `Build a bill of materials in a spreadsheet with formulas`,
      `Add waste and a contingency, and compare quotes by total cost`,
      `Keep a budget honest for a client`,
    ],
    steps: [
      {
        say: `Ms. Okoro approved the requirements. Her next question is always the same: what will it cost? The honest answer is a bill of materials.`,
        board: {
          title: `Bill of Materials and Budget`,
          lines: [
            `A BOM lists every part, quantity and unit cost`,
            `Line total = quantity × unit cost`,
            `Add waste, shipping, tax and a contingency`,
            `Compare quotes on total cost, not unit price`,
          ],
        },
      },
      { say: `A BOM is a spreadsheet. One row per part, with quantity, unit cost, supplier and a link to where you found the price, so anyone can check it.` },
      {
        say: `Here is the cart's BOM so far. Prices are examples for practice. Real work uses a real catalog or a written quote.`,
        board: {
          title: `BOM for the cart`,
          lines: [
            `Item | Qty | Unit $ | Line $`,
            `Caster, 75 mm | 4 | 9.50 | 38.00`,
            `Plywood sheet | 1 | 48.00 | 48.00`,
            `Handle | 1 | 14.00 | 14.00`,
            `Screws | 20 | 0.15 | 3.00`,
          ],
        },
      },
      { say: `In the sheet, line total is a formula: if quantity is in column B and unit price in C, then D2 is B2 times C2. The total is a SUM of the column.` },
      { say: `Never type a total by hand. Change one price and a typed total is wrong without a sign. A formula updates itself and shows its work.` },
      { say: `Name the columns and freeze the top row. Plain labels and units in the header make a sheet that a stranger can read in ten seconds.` },
      {
        check: {
          ask: `Quantity is in cell B2 and unit cost in C2. Which formula in D2 gives the line total?`,
          replies: [`=B2+C2`, `=B2/C2`, `=B2*C2`, `=B2*B2`],
          right: 2,
          why: `Line total is quantity times unit cost, so =B2*C2. Adding or dividing the cells gives a number that is not a cost at all, and the units would show it.`,
        },
      },
      {
        say: `Now add what people forget. A subtotal is not a budget. Waste, shipping, tax and surprises are all real.`,
        board: {
          title: `Add what people forget`,
          lines: [
            `Subtotal = 38 + 48 + 14 + 3 = $103.00`,
            `Waste and mistakes: add about 10% of materials`,
            `Shipping and sales tax are real costs`,
            `Contingency: money for what you did not foresee`,
            `103 × 1.10 = $113.30, before shipping and tax`,
          ],
        },
      },
      { say: `Contingency is not padding, it is honesty. Early estimates are rough, and the client remembers the early number. Ten percent or more is common.` },
      { say: `Quotes need care too. A low unit price can hide a minimum order, shipping or a long wait. Compare landed cost: everything to get the part to you.` },
      {
        check: {
          ask: `Supplier P: $5 a part, minimum order of 50. You need 10. Supplier Q: $9 a part, no minimum. Which costs less?`,
          replies: [
            `P, because $5 is less than $9`,
            `Q: $90 against $250, since P makes you buy 50`,
            `They are equal`,
            `P, since the minimum shows it is a better supplier`,
          ],
          right: 1,
          why: `P's minimum forces a $250 order for parts you do not need. Q's $90 is the real cost of ten. Compare what you pay for what you need, not the unit price.`,
        },
      },
      { say: `Come to the demonstration table. A tray of the cart's parts is out beside two caster quotes. Let us price them like a buyer.` },
      {
        lab: {
          title: `Cost the parts on the tray`,
          at: 0,
          intro: `Come to the demonstration table. The cart's parts are on a tray, and two suppliers' quotes lie beside it. Let us price the casters.`,
          steps: [
            { do: `Count the parts on the tray`, see: `Four casters, twenty screws, one handle and a sheet of plywood. The catalog sheet lists supplier prices.` },
            { do: `Read the two caster quotes`, see: `Supplier A: $9.50 each, plus $12 shipping. Supplier B: $11.00 each, shipping free.` },
            {
              do: `Total each supplier for four casters`,
              ask: `Which supplier is cheaper for four casters in all?`,
              replies: [
                `Supplier A, because its unit price is lower`,
                `Supplier B, at $44 against $50 for A`,
                `They cost the same`,
              ],
              right: 1,
              why: `A: 4 × 9.50 = 38, plus 12 shipping = 50. B: 4 × 11 = 44. The lower unit price lost once shipping counted.`,
            },
            {
              do: `Add a 10 percent contingency to the cheaper total`,
              ask: `What is $44 plus 10 percent?`,
              replies: [`$44.10`, `$48.40`, `$54.00`],
              right: 1,
              why: `10 percent of 44 is 4.40, and 44 + 4.40 = 48.40. Multiplying by 1.10 does it in one step.`,
            },
            { do: `Record where each price came from`, see: `You write the supplier, the date of the quote and the link. Prices change, so a BOM with no date goes stale.` },
          ],
          record: `In your own words: why did the supplier with the lower unit price lose?`,
          after: `Shipping decided it. This is why buyers always ask for the landed cost and never the sticker price.`,
        },
      },
      {
        say: `One more matter, ethics. Choose suppliers by criteria you can write down. Do not lowball a quote to win the job and then raise it.`,
        board: {
          title: `Honest costs`,
          lines: [
            `Choose suppliers on written criteria`,
            `Never lowball to win, then raise the price`,
            `Accept no gifts that could sway a choice`,
            `Show the client the assumptions behind the number`,
          ],
        },
      },
      { pause: `Questions? Spreadsheets feel small until a budget depends on one. Ask about any formula you are unsure of.` },
      {
        solve: {
          title: `Total the cart's BOM`,
          prompt: `Parts: 4 casters at $9.50, 20 screws at $0.15, 1 plywood sheet at $48 and 1 handle at $14. Add a 10 percent contingency to the subtotal. What is the total, in dollars?`,
          answer: 113.3,
          tolerance: 0.05,
          unit: `dollars`,
          hints: [
            `Line totals: 4 × 9.50, 20 × 0.15, 48, 14. Add them.`,
            `38 + 3 + 48 + 14 = 103. Multiply by 1.10.`,
          ],
          solution: `Subtotal = 38 + 3 + 48 + 14 = $103.00. With 10 percent contingency: 103 × 1.10 = $113.30.`,
          after: `$113.30, and every figure behind it can be checked. That is what a client trusts.`,
        },
      },
      {
        solve: {
          title: `The minimum-order trap`,
          prompt: `Supplier X sells bolts at $0.42 each with a minimum order of 100. Supplier Y sells them at $0.55 each with no minimum. You need 24 bolts. How much cheaper is Y, in dollars?`,
          answer: 28.8,
          tolerance: 0.05,
          unit: `dollars`,
          hints: [
            `X makes you buy 100. What is 100 × 0.42?`,
            `X costs $42.00. Y costs 24 × 0.55 = $13.20.`,
          ],
          solution: `X: you must buy 100 × $0.42 = $42.00. Y: 24 × $0.55 = $13.20. Y is cheaper by 42.00 − 13.20 = $28.80.`,
          after: `$28.80 saved, by paying more per bolt. Unit price is only part of cost.`,
        },
      },
      {
        explain: {
          ask: `Explain why a bill of materials uses formulas and carries a contingency line.`,
          look: [`formula`, `change`, `update`, `contingency`, `unknown`, `honest`],
          model: `Formulas keep the totals right when a price or quantity changes, and they show how the number was made. A contingency line admits that early estimates miss things, which is more honest than a number that looks exact.`,
        },
      },
      { say: `Next time, the other half of a job: handing the design to someone else to build.` },
    ],
    recap: [
      `A bill of materials lists each part with quantity, unit cost, supplier and source; line total = quantity × unit cost, in a formula.`,
      `A subtotal is not a budget: add waste, shipping, tax and a contingency, and say so.`,
      `Compare quotes by landed cost for the quantity you need; minimum orders and shipping can reverse a unit-price win.`,
      `Choose suppliers on written criteria, do not lowball, and show the assumptions behind the number.`,
    ],
    words: [
      { term: `bill of materials`, means: `a list of every part in a design with quantity, cost and source (a BOM)` },
      { term: `unit cost`, means: `the price of one part` },
      { term: `contingency`, means: `extra money held for things you could not foresee` },
      { term: `landed cost`, means: `the full cost of a part delivered to you, including shipping and fees` },
      { term: `quote`, means: `a supplier's written price for a given quantity and date` },
    ],
    homework: {
      deed: `Build a bill of materials for a real project, with formulas`,
      how: `Pick something you could build or buy parts for (a shelf, a planter, a cable organizer). In Excel or Google Sheets, list every part with quantity, unit cost, supplier, link and date. Use formulas for line totals and the sum. Add rows for 10 percent contingency, shipping and tax. Get prices from store websites; do not buy anything. Save the sheet.`,
      link: `https://sheets.google.com`,
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr101-12',
    title: `Design reviews, change control and the handoff`,
    minutes: 13,
    goals: [
      `Run a design review with a checklist and spot a mismatch`,
      `Track a design with revision letters and a change log`,
      `Write a handoff note someone else can act on`,
    ],
    steps: [
      {
        say: `A design is not finished when you stop drawing. It is finished when someone else can build it right without calling you. Reviews and handoffs do that.`,
        board: {
          title: `Review and Handoff`,
          lines: [
            `Someone else reviews a design before it is built`,
            `Every drawing carries a revision letter`,
            `Every change is logged: what, why, who approved`,
            `A handoff note says what is attached and what is open`,
          ],
        },
      },
      { say: `A design review is a meeting where people who did not make the design hunt for flaws. It is no attack, and it is the cheapest test there is.` },
      {
        say: `Reviewers read the documents first and come with a checklist. Here is a plain one that works for almost any project.`,
        board: {
          title: `Review checklist`,
          lines: [
            `Does it meet every row of the requirements table?`,
            `Do the drawing, the BOM and the notes agree?`,
            `Can it be built, tested and repaired?`,
            `Are safety and the standards covered?`,
            `What is risky, and who owns each action?`,
          ],
        },
      },
      { say: `A good review often finds a mismatch between the drawing and the parts list. Those two documents disagree more often than you would guess.` },
      { say: `The person whose design it is does not run the review. Someone else keeps the notes. That keeps it honest, and it keeps the designer listening.` },
      {
        check: {
          ask: `A reviewer finds a flaw in your design at the review. What is the best way to take it?`,
          replies: [
            `Defend the design, since you spent time on it`,
            `Thank them, write it down and decide an action and an owner`,
            `Ignore it unless the boss agrees`,
            `Hide the flaw in the next version`,
          ],
          right: 1,
          why: `A flaw found in a review costs almost nothing. The same flaw found in the field can cost a lot. Writing the finding, an action and an owner is how it gets fixed.`,
        },
      },
      { say: `Every drawing has a title block: part name, units, scale, date, who drew it and a revision letter. Rev A is the first release, then Rev B, and on.` },
      {
        say: `Never overwrite a released drawing. Issue a new revision and record the change in a log. The log is the design's memory.`,
        board: {
          title: `A change log`,
          lines: [
            `Rev | Date | What changed | Why | OK'd by`,
            `A | Mar 3 | First release | start | Lead`,
            `B | Mar 9 | Handle up 40 mm | test | Lead`,
            `C | Mar 12 | Bolts 10 → 12 mm | BOM error | Lead`,
            `Never overwrite: issue a new revision`,
          ],
        },
      },
      { say: `Why a letter and a log? Because the builder is working from some version. If everyone can see which one is current, nobody builds from an old one.` },
      { say: `Name files the same way every time: project, part, revision, date. A folder full of final_v2_really_final files is how mistakes ship.` },
      {
        check: {
          ask: `The builder has Rev B. You have changed the design to Rev C. What should you do?`,
          replies: [
            `Edit Rev B in place and tell no one`,
            `Send Rev C with a note of what changed, and ask the builder to confirm they have it`,
            `Wait for the builder to ask`,
            `Rename Rev B to Rev C`,
          ],
          right: 1,
          why: `Changes only help when the builder has them. Sending the new revision, naming the change and asking for confirmation keeps both of you on the same version.`,
        },
      },
      { say: `Come to the truss, where Jonah has laid out a drawing, a parts list and a tray of bolts. We will do a short mock review. Look for the mismatch.` },
      {
        lab: {
          title: `A mock design review`,
          at: 1,
          intro: `Come to the truss. Jonah has a drawing and a bill of materials for the truss's brackets. Your job as reviewer is to find what disagrees.`,
          steps: [
            { do: `Read the drawing's title block`, see: `The title block shows the part name, Rev B, the date, scale 1:2, units in mm and the drafter's initials. Rev A is listed in the change log.` },
            { do: `Compare the drawing with the bill of materials`, see: `The drawing calls for four 12 mm bolts at each joint. The bill of materials lists 10 mm bolts.` },
            {
              do: `Decide how to respond`,
              ask: `What is the right response to the mismatch?`,
              replies: [
                `Order the cheaper bolts and say nothing`,
                `Raise it, find which is intended, correct the wrong document and issue a new revision`,
                `Cross one out in pen and hope the builder guesses`,
              ],
              right: 1,
              why: `The two documents cannot both be right. Find out which was intended, fix the wrong one, issue a new revision and tell everyone, so nobody builds from an old copy.`,
            },
            { do: `Log the change`, see: `Change log: Rev C, bolts corrected to 12 mm in the BOM, reason: the drawing was checked against the load, approved by the lead, dated.` },
          ],
          record: `In your own words: why must the drawing and the parts list always agree?`,
          after: `A mismatch caught at a review costs a note. The same mismatch at assembly costs a day, and in service it can cost a failure.`,
        },
      },
      {
        say: `Now the handoff. A handoff note is a short message. It gives the files, what changed, what is open, and the date you need an answer.`,
        board: {
          title: `A handoff note`,
          lines: [
            `What is attached (files and their revision)`,
            `What changed since the last version`,
            `What is still open or risky`,
            `What I need from you, and by when`,
          ],
        },
      },
      { pause: `Questions? Next you write one. A handoff note is a skill, and most people are bad at it until they practice.` },
      {
        code: {
          title: `Write the handoff note`,
          kind: 'write',
          prompt: `Write a handoff note to a fabricator named Sam, 70 to 130 words. Say the drawing (Rev C) and parts list are attached, that the bolts changed from 10 mm to 12 mm in Rev C, one thing still open, and a reply-by date.`,
          starter: `Hi, here are the files. Please build it and let me know if there are any problems.`,
          tests: [
            { name: `70 to 130 words`, words: [70, 130] },
            { name: `Names the revision: Rev C`, uses: `Rev C` },
            { name: `Says what changed: 12 mm`, uses: `12 mm` },
            { name: `Says what is attached`, uses: `attach`, flags: `i` },
            { name: `Names something still open`, uses: `\\b(open|unsure|unconfirmed|not yet confirmed)\\b`, flags: `i` },
            { name: `Gives a reply-by date, like "by Friday"`, uses: `\\bby\\s+(monday|tuesday|wednesday|thursday|friday|[a-z]+\\s+\\d{1,2})\\b`, flags: `i` },
          ],
          hints: [
            `Open with who it is for, and what is attached by name and revision.`,
            `Then say what changed in Rev C, one open item, and the date, such as "by Friday".`,
          ],
          solution: `Hello Sam, attached are the drawing (Rev C) and the parts list for the support frame. The only change since Rev B is the bolts, which are now 12 mm instead of 10 mm; the parts list is corrected to match. One thing is still open: I have not confirmed the paint color, so please hold the finishing step. Please check the drawing against the parts you have and tell me about any mismatch. I need your reply by Friday so we keep the delivery date. Thank you.`,
          review: `Look for the files and revision named, the one change stated plainly with its numbers, an honest open item and a reply-by date. The note should be usable by a stranger.`,
          after: `That note can be acted on with no meeting. That is what a good handoff does.`,
        },
      },
      {
        note: {
          prompt: `In your own words: what could go wrong if two people build from different revisions of the same drawing?`,
          example: `Parts will not fit. One person might use 10 mm bolts and the other 12 mm, and the joint is weaker or the parts are wasted.`,
        },
      },
      { say: `That closes On the Job. Next, your own project: one real design, planned, built, tested and shown, with everything you learned here.` },
    ],
    recap: [
      `A design review is a checklist read by people who did not make the design; it is the cheapest test there is.`,
      `Drawing, parts list and notes must agree. Find the mismatch, fix the wrong one and issue a new revision.`,
      `Never overwrite a released drawing: use revision letters and a change log (what, why, who approved).`,
      `A handoff note names what is attached, what changed, what is open, and what you need by when.`,
    ],
    words: [
      { term: `design review`, means: `a meeting where others look for flaws in a design before it is built` },
      { term: `revision`, means: `a numbered or lettered version of a drawing or document` },
      { term: `title block`, means: `the box on a drawing giving its name, units, scale, date, author and revision` },
      { term: `change log`, means: `a list of each change: what, why and who approved it` },
      { term: `handoff`, means: `passing a design to the people who will build or use it, with clear notes` },
    ],
    homework: {
      deed: `Make a one-page design with a title block and have a friend review it`,
      how: `Draw something small you could build (a shelf, a tray) on paper or in a spreadsheet with a title block: name, units, scale, date, your initials, Rev A. List its parts. Make one change, mark it Rev B, and add a change log. Write a four-line handoff note. Send everything to a friend and ask them to find one thing that disagrees or is unclear.`,
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr101-13',
    title: `Your project, step 1: plan a load-rated desk riser`,
    minutes: 14,
    goals: [
      `Write a problem statement and measurable requirements for your own project`,
      `Choose between three ideas with a matrix, and test the choice`,
      `Write the test plan and a schedule before you build anything`,
    ],
    steps: [
      {
        say: `Welcome to your project. Everything in this course goes into one real thing you will finish, test and keep: a load-rated desk riser made of cardboard.`,
        board: {
          title: `Your Project: A Desk Riser`,
          lines: [
            `You will design, build and test a cardboard riser`,
            `It lifts a laptop or monitor and carries a stated load`,
            `Four sittings: plan, build, improve, show`,
            `You keep the riser, the notebook and a one-page report`,
          ],
        },
      },
      { say: `A riser is small enough to finish, yet real enough to need requirements, tests and honest numbers. Pick your reason: a low laptop, a monitor, a mess.` },
      {
        say: `Safety first. This project needs only scissors, tape or white glue, a ruler and some books. Here are the rules for all four sittings.`,
        board: {
          title: `Safe working rules`,
          lines: [
            `Cut with scissors; ask an adult before any blade`,
            `Test with books, never your laptop or monitor`,
            `Never stand or sit on it`,
            `Load in small steps and keep fingers clear underneath`,
            `Lift only weights you handle easily`,
          ],
        },
      },
      { say: `Start with the problem statement: who, what, why and how you will know. Do not name the solution in it. The word cardboard belongs later.` },
      {
        check: {
          ask: `Which sentence is the best start for a problem statement?`,
          replies: [
            `I will build a cardboard riser`,
            `My laptop screen is too low, so I hunch for hours and my neck hurts`,
            `Cardboard is cheap and strong`,
            `Everyone should have a riser`,
          ],
          right: 1,
          why: `It names who, what goes wrong and why it matters, and leaves the design open. The other three start from a solution or a slogan.`,
        },
      },
      {
        say: `Now the requirements. Here is an example set. Yours will have your own numbers, because you will measure your own laptop and desk.`,
        board: {
          title: `Example requirements`,
          lines: [
            `R1 Raise the screen base 10 cm above the desk`,
            `R2 Carry a 6 kg test load with sag ≤ 3 mm`,
            `R3 Footprint ≤ 35 cm × 25 cm`,
            `R4 New materials cost ≤ $5`,
            `R5 Built in ≤ 2 hours`,
          ],
        },
      },
      { say: `Weigh your real load first: hold the laptop and books on a bathroom scale and subtract your own weight. Then pick a test load above the real load.` },
      { say: `Next, three different ideas, as sketches. Folded columns, stacked layers, a triangle-braced frame. Quantity first, and you may borrow from the truss.` },
      { say: `Do not fall in love with the first sketch. Draw all three at about the same effort, so the matrix compares ideas, not how pretty the pictures are.` },
      { say: `Choose with a decision matrix. Screen first, write a scoring rule for each criterion, then change the weights and see whether the winner flips.` },
      {
        check: {
          ask: `Which pass rule is the best for your riser's load test?`,
          replies: [
            `It looks like it can hold the books`,
            `At the full test load, sag at the middle is at most 3 mm`,
            `It does not fall down in the first minute`,
            `My friend thinks it is strong`,
          ],
          right: 1,
          why: `It has a load, a measurement, a number and a unit, so a stranger could run the test and agree. The others are opinions.`,
        },
      },
      {
        say: `Write the test plan before you build. Then you cannot bend the test to fit a result you already know.`,
        board: {
          title: `The test plan`,
          lines: [
            `Load: stack books in steps of 1 kg up to the test load`,
            `Measure: sag at the middle with a ruler and straight edge`,
            `Pass: sag ≤ 3 mm at the full test load`,
            `Record every step in a table; repeat 3 times`,
            `Change one thing between versions`,
          ],
        },
      },
      { say: `Last, a schedule. You are the whole team, so you hold every role: lead, builder, tester and recorder. Give each sitting a date and something to show.` },
      { pause: `Questions? The plan is the part people rush. Take the time now, and the build will go quickly.` },
      {
        solve: {
          title: `Choose the test load`,
          prompt: `Your real load is a 2 kg laptop plus a 3.6 kg stack of books. You want the test load to be 1.5 times the real load. What test load, in kilograms?`,
          answer: 8.4,
          tolerance: 0.05,
          unit: `kg`,
          hints: [
            `Add the real load first: 2 + 3.6.`,
            `5.6 kg times 1.5.`,
          ],
          solution: `Real load = 2 + 3.6 = 5.6 kg. Test load = 5.6 × 1.5 = 8.4 kg. That is the safety factor idea from Lesson 10, used on your own project.`,
          after: `8.4 kilograms. If it carries that with sag under 3 mm, you can honestly rate it for the real load.`,
        },
      },
      {
        code: {
          title: `Write your problem statement`,
          kind: 'write',
          prompt: `Write a problem statement of 45 to 100 words: who has the problem, what they need, why it matters and how you will know it is solved. Use at least one number. Do not name a solution.`,
          starter: `I need a cardboard riser for my desk.`,
          tests: [
            { name: `45 to 100 words`, words: [45, 100] },
            { name: `At least three sentences`, sentences: [3, 8] },
            { name: `Uses at least one number`, uses: `\\d` },
            { name: `Says what is needed`, uses: `\\b(need|needs|must|has to|have to)\\b`, flags: `i` },
            { name: `Says why it matters`, uses: `\\b(because|so that|so I)\\b`, flags: `i` },
            { name: `Says how you will know`, uses: `\\b(know|measure|test|check)\\b`, flags: `i` },
            { name: `Does not name a solution`, lacks: `\\b(riser|stand|shelf|box|cardboard|bracket)\\b`, flags: `i` },
          ],
          hints: [
            `Open with the person and what goes wrong now, in a sentence or two.`,
            `Then what is needed, with a number, and how you will measure that it works.`,
          ],
          solution: `My laptop sits flat on my desk, so I look down at it for hours and my neck aches by evening. I need the screen raised about 10 cm so that I can read it with my head level. Whatever holds it must carry my 2 kg laptop and a 3.6 kg stack of books with no more than 3 mm of sag, because I keep my books on top. It has to fit a 35 cm by 25 cm space. I will know it works when I load it to 8.4 kg and measure the sag.`,
          review: `Look for who, what, why and how you will know, with at least one number, and no solution named. Each sentence should be one a stranger could test.`,
          after: `That statement leaves room for a column, a stack or a frame. The best design is still open.`,
        },
      },
      {
        note: {
          prompt: `In your own words: which of your requirements are you least sure how to test, and how will you find out?`,
          example: `Sag. I will lay a ruler across the top as a straight edge and measure the gap at the middle with a second ruler.`,
        },
      },
      { say: `Your homework is the plan itself. Next time you build version 1, and you will be glad you wrote the test first.` },
    ],
    recap: [
      `A problem statement says who, what, why and how you will know. It does not name the solution.`,
      `Write measurable requirements with numbers and units, and choose a test load above the real load.`,
      `Sketch three ideas, screen them, score them with written rules and change the weights to test the result.`,
      `Write the test plan and a dated schedule before you build. You hold every role on a one-person team.`,
    ],
    words: [
      { term: `problem statement`, means: `who has the problem, what they need, why it matters and how you will know it is solved` },
      { term: `test load`, means: `the weight you put on a design to test it, set above the real load` },
      { term: `sag`, means: `how far the middle of a beam or top dips under a load` },
      { term: `schedule`, means: `a list of tasks with a date and an owner for each` },
      { term: `deliverable`, means: `something finished that you can show at the end of a step` },
    ],
    homework: {
      deed: `Project plan: problem, requirements, 3 sketches, matrix, test plan`,
      how: `Make one plan page. 1) Weigh your real load and write a problem statement. 2) Write five requirements with numbers and units, and a test load. 3) Sketch three different designs and photograph them. 4) Score them in a matrix, screen first, then try new weights. 5) Write the test plan. 6) List four sittings with dates. 7) List your materials from things you already have, and any cost. Save it as Riser Plan.`,
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr101-14',
    title: `Your project, step 2: build version 1 and test it`,
    minutes: 14,
    goals: [
      `Build a prototype to your plan and record it as built`,
      `Predict the result before you load it`,
      `Run a stepped load test and read the data`,
    ],
    steps: [
      {
        say: `Today you make something. Keep your plan beside you and your notebook open. Start the entry before you cut: the date, the goal, the plan.`,
        board: {
          title: `Build and Test Version 1`,
          lines: [
            `Build to your plan; record what you really made`,
            `Predict the result BEFORE you load it`,
            `Load in steps and record every step`,
            `Note HOW it fails, not only when`,
          ],
        },
      },
      { say: `Build the simplest version that could meet your requirements. It is a prototype. It exists to teach you something, and it may be thrown away.` },
      { say: `Corrugated cardboard has flutes, tiny tunnels inside. Upright, they stiffen a column; running along its span, a flat top. Test scraps both ways.` },
      { say: `Make joints from overlap and glue or tape, not from a single thin edge. Most cardboard failures start at a joint or a free edge, as the bolts did.` },
      {
        say: `Record what you actually made, not what you planned. As-built numbers are data, and you will need them for the report.`,
        board: {
          title: `As-built record`,
          lines: [
            `Mass (g), height (cm), footprint (cm × cm)`,
            `Build time (min) and cost of new materials ($)`,
            `A photo with a ruler in the picture`,
            `Anything that went wrong while building`,
          ],
        },
      },
      { say: `Safety again: scissors only, books stacked low and centered, never stand on it, and stop at once if it starts to lean.` },
      {
        check: {
          ask: `Which is the best way to measure the sag at the middle of the riser's top?`,
          replies: [
            `Judge it by eye`,
            `Lay a straight edge across the top and measure the gap at the middle with a ruler`,
            `Weigh the riser`,
            `Measure the height from the floor only`,
          ],
          right: 1,
          why: `The straight edge gives a flat reference, and the gap under it is the sag in millimeters. Eyeballing cannot see 3 mm.`,
        },
      },
      {
        say: `Before you load it, predict. It takes thirty seconds, and it is where the learning happens.`,
        board: {
          title: `Predict first`,
          lines: [
            `Write the load you expect it to carry`,
            `Say where you expect it to fail first`,
            `Then test, and compare the result with your guess`,
            `A wrong guess is where the learning is`,
          ],
        },
      },
      { say: `When your guess is wrong by a lot, you have found something you did not understand. That is worth more than a lucky pass.` },
      { say: `Keep the books centered and low. A load placed off to one side twists the riser, and then your test measures the twist, not the sag.` },
      {
        say: `Now the test. Set the riser on a flat surface, lay the straight edge across, and read the gap at the middle with nothing on it. That is your zero.`,
        board: {
          title: `Stepped load test`,
          lines: [
            `Add 1 kg of books at a time, centered, on the middle`,
            `Wait 10 seconds, then measure the sag; write it down`,
            `Stop at the test load or at the first sign of trouble`,
            `Note how it failed: crushed, buckled, folded, torn`,
          ],
        },
      },
      { say: `Come to the demonstration table. Here is the data from a rig like yours. Your job is to read it the way a tester does.` },
      {
        check: {
          ask: `Why is it better to write a prediction before you load the riser?`,
          replies: [
            `It makes the riser stronger`,
            `It lets you cheat if the result is bad`,
            `It shows how well you understand it, and where the surprise is`,
            `It is a rule for graded work only`,
          ],
          right: 2,
          why: `A written guess cannot be adjusted afterward. The gap between guess and result shows what you misjudged, and that is what version 2 should fix.`,
        },
      },
      {
        lab: {
          title: `Read a stepped load test`,
          at: 0,
          intro: `Come to the demonstration table. A cardboard riser sits on the rig beside a stack of 1 kg weights and a record sheet. Let us read its data.`,
          steps: [
            { do: `Read the record sheet`, see: `0 kg: 0 mm. 2 kg: 0.5 mm. 4 kg: 1.2 mm. 6 kg: 2.4 mm. 8 kg: 5.0 mm. The pass limit is a sag of 3 mm.` },
            {
              do: `Find the last step that passed`,
              ask: `Which was the last load step at or under the 3 mm limit?`,
              replies: [`4 kg`, `6 kg`, `8 kg`],
              right: 1,
              why: `At 6 kg the sag was 2.4 mm, under 3. At 8 kg it was 5.0 mm, over the limit. The last passing step is 6 kg.`,
            },
            { do: `Look at how it failed`, see: `At 8 kg the front edge of the top folds down and the lower fold crushes. The sag jumped from 2.4 to 5.0 mm in one step.` },
            {
              do: `Read the trend`,
              ask: `The load rose by a third from 6 to 8 kg, but the sag doubled. What does that suggest?`,
              replies: [
                `The riser is near its limit and stiffening no more`,
                `The ruler slipped`,
                `The books were mislabeled`,
              ],
              right: 0,
              why: `When the sag grows faster than the load, the structure is nearing failure. Early steps climbed gently, and the last one bent a fold.`,
            },
            { do: `State the rated load`, see: `The note reads: rated load 6 kg, for sag at most 3 mm. The 8 kg result and the failure photo go in the notebook too.` },
          ],
          record: `In your own words: what would you change to make this riser pass at 8 kg?`,
          after: `Rated load 6 kilograms. A rating always names its limit and how it was measured, never a vague "strong."`,
        },
      },
      { pause: `Questions about the test, or the building? Do your own build next, and write down every surprise.` },
      {
        solve: {
          title: `Stiffness: load per millimeter`,
          prompt: `A riser sagged 1.2 mm under 4 kg. How many kilograms of load did it carry for each millimeter of sag?`,
          answer: 3.33,
          tolerance: 0.02,
          unit: `kg per mm`,
          hints: [
            `Divide the load by the sag.`,
            `4 ÷ 1.2.`,
          ],
          solution: `Load per millimeter = 4 kg ÷ 1.2 mm ≈ 3.33 kg per mm. A larger number means a stiffer riser.`,
          after: `About 3.3 kilograms per millimeter. Stiffness is a number you can compare between versions.`,
        },
      },
      {
        note: {
          prompt: `In your own words: before you test version 1, write your prediction: the load it will carry, and where it will fail first.`,
          example: `I predict 5 kg. I think the front edge of the top will fold first, because it is not supported underneath.`,
        },
      },
      { say: `Next time we use your data to find the weak spot, improve it, and prove the improvement with numbers.` },
    ],
    recap: [
      `Build the simplest prototype that could meet the requirements, and record it as built: mass, size, time and cost.`,
      `Predict before you load. The gap between your guess and the result shows what you misjudged.`,
      `Test in steps with a straight edge and a ruler, wait for the cardboard to settle, and write down every step.`,
      `Rate it at the last passing step, say how it failed, and always name the limit the rating is for.`,
    ],
    words: [
      { term: `as-built`, means: `the real measurements of what you made, as opposed to the plan` },
      { term: `flutes`, means: `the little tunnels inside corrugated cardboard` },
      { term: `prediction`, means: `a number you write down before a test, to compare with the result` },
      { term: `rated load`, means: `the largest load a design passed its test at, with the limit named` },
      { term: `failure mode`, means: `the way a design gives out: crushing, buckling, folding or tearing` },
    ],
    homework: {
      deed: `Build riser version 1, predict, and run the stepped load test`,
      how: `1) Start a notebook entry with your plan. 2) Build version 1 with scissors and tape or glue. 3) Record it as built: mass, height, footprint, time, cost, and a photo with a ruler. 4) Write your prediction. 5) Run the stepped load test from your plan, adding 1 kg of books at a time, and record the sag after each. 6) Note how it failed, and photograph it. Keep your hands clear and never stand on it.`,
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr101-15',
    title: `Your project, step 3: find the weak spot and improve it`,
    minutes: 14,
    goals: [
      `Find the weak spot from your test and make one targeted change`,
      `Run the same test on version 2 and compare with numbers`,
      `Check every requirement pass or fail, and report the tradeoff`,
    ],
    steps: [
      {
        say: `Version 1 either passed or it failed, and either way it taught you something. Today you turn that into version 2 and prove it is better with numbers.`,
        board: {
          title: `Check and Improve`,
          lines: [
            `Find where it failed, and why`,
            `Change ONE thing, aimed at that weak spot`,
            `Build version 2 and repeat the same test`,
            `Check every requirement: pass or fail, with numbers`,
          ],
        },
      },
      { say: `Start with the failure mode. Where did it bend or crush first, and at what load? The weak spot is nearly always one place, not the whole thing.` },
      { say: `Jonah's truss has strain gauges for exactly this: they show which bar works hardest. You have no gauges, but your eyes and sag numbers do the job.` },
      {
        check: {
          ask: `Version 1's top folded down at its front edge. Which is the best change for version 2?`,
          replies: [
            `Rebuild everything bigger and change the design`,
            `Add a second layer to the front edge, and change nothing else`,
            `Add tape everywhere`,
            `Lower the test load until it passes`,
          ],
          right: 1,
          why: `One change aimed at the weak spot lets you tell whether it worked. Rebuilding everything or lowering the test load teaches you nothing, and the second would hide the problem.`,
        },
      },
      {
        say: `Write the change as a prediction. This is the notebook entry that makes a design iteration worth something.`,
        board: {
          title: `Choose the change`,
          lines: [
            `Weak spot: top folds at the front edge at 8 kg`,
            `Change: add a second layer there, flutes crosswise`,
            `Prediction: carries about 25% more`,
            `Same test, same steps, same ruler, same reader`,
          ],
        },
      },
      { say: `Run the identical test, three times if you can, and keep all three numbers. Lesson 8's rule holds: compare means and ranges, not single runs.` },
      {
        check: {
          ask: `Version 1 held 5.5, 6.0 and 6.5 kg in three runs. Version 2 held 7.0, 7.5 and 8.0 kg. What can you say?`,
          replies: [
            `Nothing, because every run differs`,
            `Version 2 is better: its worst run beats version 1's best`,
            `They are equal, since both vary by a kilogram`,
            `Version 1 is better, because it varies less`,
          ],
          right: 1,
          why: `The ranges do not overlap, 5.5 to 6.5 and 7.0 to 8.0, so the gap is bigger than the scatter. That is evidence the improvement is real.`,
        },
      },
      {
        say: `Now compare the versions in one place, with their costs. Here is the whole picture for an example riser.`,
        board: {
          title: `Compare the versions`,
          lines: [
            `V1: rated 6 kg, mass 420 g, cost $2.10`,
            `V2: rated 7.5 kg, mass 520 g, cost $2.60`,
            `Gain = (7.5 − 6) ÷ 6 = 25%`,
            `Cost: +$0.50 and +100 g`,
            `Say what you gave up as well as what you got`,
          ],
        },
      },
      { say: `Always report the tradeoff. A riser that carries 25 percent more but weighs 24 percent more may or may not be a win. The requirements decide.` },
      {
        say: `Then check every requirement, one row at a time. Use your own numbers. This is the table that tells the client whether the job is done.`,
        board: {
          title: `Requirements check`,
          lines: [
            `R1 Height ≥ 10 cm: 10.5 cm. PASS`,
            `R2 Rated ≥ 6 kg at sag ≤ 3 mm: 7.5 kg. PASS`,
            `R3 Footprint ≤ 35 × 25 cm: 34 × 24. PASS`,
            `R4 Cost ≤ $5: $2.60. PASS`,
            `R5 Built in ≤ 2 h: 2 h 20 min. FAIL`,
          ],
        },
      },
      { say: `A failed row is not shameful. It is honest. Never change a requirement afterward to make a row pass. Report the miss and say what you would do.` },
      { say: `Run the sanity checks from Lesson 3. Is 7.5 kilograms plausible for this much cardboard? Does the sag grow with the load? Are the units written?` },
      { say: `Come to the truss. Jonah has gauge readings on it, and this is the same thinking you just did, on steel.` },
      {
        lab: {
          title: `Read the gauges and find the weak link`,
          at: 1,
          intro: `Come to the truss. Four bars carry a load of 100 kg, and each has a gauge that reads as a percent of its limit. Find the weak link.`,
          steps: [
            { do: `Read the four gauges under 100 kg`, see: `Bar A reads 35 percent of its limit, bar B 92 percent, bar C 40 percent and bar D 30 percent.` },
            {
              do: `Choose what to reinforce first`,
              ask: `Which bar should be reinforced first?`,
              replies: [`Bar A`, `Bar B`, `Bar D`],
              right: 1,
              why: `Bar B is at 92 percent of its limit, the closest to failing. The weakest link governs the whole truss.`,
            },
            { do: `Reinforce bar B and load again`, see: `With a thicker bar B, the gauges read: A 35 percent, B 38 percent, C 40 percent, D 30 percent.` },
            {
              do: `Find the new weakest bar`,
              ask: `Which bar is now closest to its limit, and what does that mean?`,
              replies: [
                `Bar C at 40 percent: the weak spot moved, so test again before changing more`,
                `Bar B, since it was just reinforced`,
                `None: the truss is now perfect`,
              ],
              right: 0,
              why: `Fixing one weak link reveals the next. That is normal, and it is why you change one thing and test again instead of guessing at several.`,
            },
            { do: `Watch Jonah log it`, see: `He writes the change, the readings before and after, and the next target, bar C. The next iteration waits for the next test.` },
          ],
          record: `In your own words: how is reinforcing bar B like adding a layer to your riser's front edge?`,
          after: `Same loop on steel and on cardboard: find the weak point, change one thing, test again.`,
        },
      },
      { pause: `Questions? Next sitting is the last, and the one that makes the project count. Ask about anything still shaky.` },
      {
        solve: {
          title: `Percent gain in rated load`,
          prompt: `Version 1 was rated at 6 kg. Version 2 is rated at 7.5 kg. By what percent did the rated load improve?`,
          answer: 25,
          tolerance: 0.5,
          unit: `percent`,
          hints: [
            `Percent gain = (new − old) ÷ old × 100.`,
            `(7.5 − 6) ÷ 6 = 1.5 ÷ 6.`,
          ],
          solution: `Gain = (7.5 − 6) ÷ 6 × 100 = 1.5 ÷ 6 × 100 = 25 percent.`,
          after: `Twenty-five percent. Put your own gain in your report, with the three runs behind it.`,
        },
      },
      {
        solve: {
          title: `The price of the improvement`,
          prompt: `Version 2 weighs 520 g, up from 420 g for version 1. By what percent did the mass increase? Round to one decimal place.`,
          answer: 23.8,
          tolerance: 0.1,
          unit: `percent`,
          hints: [
            `Percent increase = (new − old) ÷ old × 100.`,
            `(520 − 420) ÷ 420 = 100 ÷ 420.`,
          ],
          solution: `Increase = (520 − 420) ÷ 420 × 100 = 100 ÷ 420 × 100 ≈ 23.8 percent. The load gain was 25 percent, so it is only a little better per gram.`,
          after: `Almost the same as the load gain. The tradeoff is real, and an honest report states both numbers.`,
        },
      },
      {
        explain: {
          ask: `Explain why you change only one thing between versions and run the identical test again.`,
          look: [`one`, `change`, `same`, `test`, `cause`, `know`],
          model: `If I change one thing and keep the test identical, any difference in the result is due to that change. If I changed several things or the test, I could not tell what helped, or I might fix one thing and break another.`,
        },
      },
      { say: `Finish version 2 and your requirements check, and bring all your numbers to the last sitting.` },
    ],
    recap: [
      `Start from the failure mode: find where and at what load it failed, then make one change aimed at that spot.`,
      `Run the identical test three times and compare means and ranges. If the ranges do not overlap, the gain is real.`,
      `Report the gain and the price: percent more load, percent more mass, and what it cost.`,
      `Check each requirement pass or fail with its number. Never change a requirement to make it pass.`,
    ],
    words: [
      { term: `weak link`, means: `the part closest to its limit, which decides when the whole design fails` },
      { term: `targeted change`, means: `a change aimed at the weak spot a test found` },
      { term: `iteration`, means: `one more trip around the loop of build, test and improve` },
      { term: `compliance check`, means: `going through every requirement and marking it pass or fail with numbers` },
      { term: `tradeoff`, means: `what an improvement costs, such as more mass or money` },
    ],
    homework: {
      deed: `Build riser version 2, test it three times, and check each requirement`,
      how: `1) From your version 1 data, write the weak spot, one change and a prediction. 2) Build version 2 with just that change. 3) Repeat the same stepped load test three times, recording every sag and the rated load. 4) Work out the percent gain and the percent change in mass and cost. 5) Fill a requirements check table, pass or fail for each row, with numbers. 6) Photograph both versions side by side. Never stand on it.`,
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr101-16',
    title: `Your project, step 4: finish, show it and name your work`,
    minutes: 13,
    goals: [
      `Write a one-page design report that tells the whole story honestly`,
      `Name your project in a résumé line and a portfolio entry`,
      `Tell it in a minute in an interview, and plan what to learn next`,
    ],
    steps: [
      {
        say: `You have a riser, a notebook, test data and two versions. The last step is the one many people skip: telling someone what you did, so that it counts.`,
        board: {
          title: `Finish and Show`,
          lines: [
            `One page tells the whole story`,
            `A photo and a table beat a paragraph`,
            `Name your work for a résumé or a portfolio`,
            `Tell it in about a minute for an interview`,
          ],
        },
      },
      {
        say: `Engineers write short reports, and they write them for busy readers. Here is a one-page design report you can use now and later.`,
        board: {
          title: `The one-page design report`,
          lines: [
            `Title, your name, the date`,
            `Problem and the requirements table`,
            `Design: a photo, key dimensions, materials, cost`,
            `Results: V1 against V2 in a table or chart`,
            `What failed, what changed, what you would do next`,
          ],
        },
      },
      { say: `Keep it to one page. A busy reader should get the story from the title, the photo and the results table, and read the rest only if curious.` },
      { say: `Show the data honestly. Give units, show every trial, and say what failed. A report that admits a failed row is believed more, not less.` },
      { say: `A chart helps too. Two bars, version 1 and version 2, with the rated load on the side, say in two seconds what a paragraph says in ten.` },
      {
        check: {
          ask: `Your version 2 failed the 2-hour build-time requirement. What should the report do?`,
          replies: [
            `Leave that row out`,
            `Change the requirement to 3 hours`,
            `Show the row as a fail, with the real time, and say what you would change`,
            `Say the build was fast without a number`,
          ],
          right: 2,
          why: `A report is only useful if it is true. Showing the miss and a fix shows judgment. Hiding it or changing the requirement afterward ruins your credibility.`,
        },
      },
      {
        say: `Now name it for the world. A résumé line has an action verb, what you built, and a number that shows the result.`,
        board: {
          title: `A résumé line`,
          lines: [
            `Action verb + what you made + numbers + what it shows`,
            `Designed, built and load-tested a cardboard desk riser;`,
            `V2 carried 25% more load (7.5 vs 6 kg) for $0.50 more`,
            `Weak: "Worked on a riser project for a class"`,
            `Never claim more than you did or measured`,
          ],
        },
      },
      {
        check: {
          ask: `Which is the strongest résumé line for this project?`,
          replies: [
            `Worked on a class project about desks`,
            `Good at engineering and design`,
            `Designed, built and load-tested a cardboard riser; V2 carried 25% more (7.5 vs 6 kg)`,
            `Responsible for a riser`,
          ],
          right: 2,
          why: `It opens with action verbs, says what was made, and gives numbers a reader can check. The others are vague, and "worked on" hides what you did.`,
        },
      },
      { say: `In an interview, tell the project as a story in about a minute. Here is the shape that works for almost any project.` },
      {
        say: `Practice it out loud, once, before a real interview. Your phone's voice recorder is enough.`,
        board: {
          title: `The 60-second story`,
          lines: [
            `Problem: who needed what, with a number`,
            `Action: three ideas, one chosen with a matrix`,
            `Result: tested, found the weak spot, improved 25%`,
            `Lesson: what you would do differently next time`,
          ],
        },
      },
      { say: `Expect the question, "What went wrong?" Interviewers like it. A specific failure and what you did next shows more skill than a flawless story.` },
      { say: `Keep it all in one folder: the report, photos, notebook scans and the spreadsheets. Share only what you are happy to show, and no private details.` },
      { say: `Where next? ENGR 102 teaches drawing and CAD, so you can model a part before you cut it. ENGR 201 Statics explains the forces behind your sag.` },
      { pause: `Questions? This is the end of the project, so ask about any part of it you want to do better.` },
      {
        code: {
          title: `Write one résumé line`,
          kind: 'write',
          prompt: `Write one résumé line of 20 to 45 words about your riser. Begin with an action verb, say what you built, and include at least two numbers. Do not use "I" or "my."`,
          starter: `Worked on a riser project for school and learned a lot.`,
          tests: [
            { name: `20 to 45 words`, words: [20, 45] },
            { name: `One or two sentences`, sentences: [1, 2] },
            { name: `Starts with an action verb like Designed or Built`, uses: `^\\s*(designed|built|engineered|tested|prototyped|developed|created|improved|planned|measured)\\b`, flags: `i` },
            { name: `Has at least two numbers`, count: `\\d+(\\.\\d+)?`, min: 2 },
            { name: `Avoids "worked on" and "helped"`, lacks: `\\b(worked on|helped|responsible for|involved in)\\b`, flags: `i` },
            { name: `Does not use "I" or "my"`, lacks: `\\b(I|my)\\b`, flags: `i` },
          ],
          hints: [
            `Open with a verb in the past tense: Designed, built and load-tested a …`,
            `Finish with the result in numbers, such as the load, the gain and the cost.`,
          ],
          solution: `Designed, built and load-tested a cardboard desk riser; the second prototype carried 25% more load (7.5 kg versus 6 kg) for $0.50 more material.`,
          review: `Look for an action verb first, what was built, and real numbers from the student's own tests. No claim should be larger than what was measured.`,
          after: `That one line says what you did and proves it with numbers. Yours will use your own data.`,
        },
      },
      {
        solve: {
          title: `Cost per kilogram of rated load`,
          prompt: `Your final riser is rated at 7.5 kg and used $2.60 of new materials. What is the cost per kilogram of rated load, in dollars? Round to the nearest cent.`,
          answer: 0.35,
          tolerance: 0.01,
          unit: `dollars per kg`,
          hints: [
            `Divide the cost by the rated load.`,
            `2.60 ÷ 7.5.`,
          ],
          solution: `Cost per kg = $2.60 ÷ 7.5 kg ≈ $0.35 per kg of rated load.`,
          after: `Thirty-five cents per kilogram. A number like that lets anyone compare your design with a bought one.`,
        },
      },
      {
        explain: {
          ask: `Explain your project in your own words, as if to an interviewer: the problem, your test and what you found.`,
          look: [`problem`, `test`, `load`, `version`, `improved`, `learned`],
          model: `My laptop was too low, so I built a cardboard riser. I tested it with books in steps, found where it folded, strengthened that spot, and the second version carried 25 percent more. I learned to change one thing at a time.`,
        },
      },
      { say: `Finish your report, résumé line and recording. You have done what engineers do: define, design, test, improve and tell. That is a real start.` },
    ],
    recap: [
      `A one-page report has the title, problem and requirements, a photo, a results table, and what failed and what you would do next.`,
      `Report honestly: show every row, even a failed one, and keep claims within what you measured.`,
      `A résumé line is an action verb, what you built, and numbers that show the result.`,
      `Tell it in a minute: problem, action, result, lesson. Be ready to say what went wrong and what you did next.`,
    ],
    words: [
      { term: `design report`, means: `a short written account of a design: problem, design, test results and next steps` },
      { term: `portfolio`, means: `a folder or page of work you can show someone` },
      { term: `action verb`, means: `a strong verb that opens a résumé line, such as designed, built or tested` },
      { term: `credibility`, means: `how much others trust your numbers and claims` },
      { term: `CAD`, means: `computer-aided design: drawing and modeling parts on a computer` },
    ],
    homework: {
      deed: `Finish the riser: one-page report, résumé line, 60-second recording`,
      how: `1) Write the one-page report: title, problem and requirements table, a photo, a table comparing version 1 and version 2, what failed and what you would do next. 2) Write one résumé line with an action verb and at least two numbers. 3) Record yourself telling the project in about a minute on your phone. 4) Show the report to one person and ask what question they would ask. 5) Put everything in one folder. Keep your riser.`,
    },
  },
];

export const EXAM = [
  {
    ask: 'A first prototype fails its test. What is the most useful thing a design team can do with that result?',
    replies: [
      'Treat it as information about where to improve, and loop back',
      'Hide it and build a different prototype',
      'Stop the project, because the idea was clearly wrong',
      'Test it again until it passes by luck',
    ],
    right: 0,
    why: 'A failed test shows where the design is weak. The design loop exists to turn those failures into improvements while they are still cheap to fix.',
  },
  {
    ask: 'Two sheets of the same paper weigh the same. One is flat; one is pleated. The pleated sheet carries far more load. What explains it?',
    replies: [
      'Pleating makes the paper stronger material',
      'The pleated sheet has more paper in it',
      'Its shape puts paper farther from the middle, which resists bending',
      'The flat sheet was a different type of paper',
    ],
    right: 2,
    why: 'Same material, same weight; only the shape changed. Material far from the middle of a beam resists bending best, so shape can matter as much as the material.',
  },
  {
    ask: 'Which statement describes a NEED rather than a solution?',
    replies: [
      'Add a second handle to the cart',
      'A person with one hand must be able to pull the cart up a ramp',
      'Use rubber wheels on the cart',
      'Replace the cart with a robot',
    ],
    right: 1,
    why: 'Three of these already pick a design. The need says who must do what, and leaves many designs open: a lighter cart, a better handle, a motor.',
  },
  {
    ask: 'Which requirement can be tested with a pass or fail result?',
    replies: [
      'The ladder must be sturdy',
      'The ladder must feel safe',
      'The ladder must be as good as the old one',
      'The ladder must hold a 120 kg person with no permanent bending',
    ],
    right: 3,
    why: 'Only the last one has a number, a unit and a clear way to check it. "Sturdy," "safe" and "as good" mean different things to different people.',
  },
  {
    ask: 'Weights: Cost 0.6, Speed 0.4. Design P scores 5 on cost and 10 on speed. Design Q scores 8 and 5. Which total is larger?',
    replies: [
      'P at 7.0 beats Q at 6.8',
      'Q at 7.0 beats P at 6.8',
      'They tie at 6.9',
      'P at 8.0 beats Q at 7.0',
    ],
    right: 0,
    why: 'P = 0.6 × 5 + 0.4 × 10 = 3 + 4 = 7.0. Q = 0.6 × 8 + 0.4 × 5 = 4.8 + 2 = 6.8. P wins, narrowly, so check the weights before trusting it.',
  },
  {
    ask: 'You compute the speed of a walking hiker in m/s and your calculator shows 4,300. What is the quickest sanity check?',
    replies: [
      'Trust it, because the calculator did the arithmetic',
      'Compare with the anchor: a person walks about 1.4 m/s, so 4,300 is absurd',
      'Round it to 4,000 and move on',
      'Multiply it by 1000 to see if it improves',
    ],
    right: 1,
    why: 'A walker moves about 1.4 m/s. An answer of 4,300 m/s is faster than a rifle bullet, so something went wrong, likely a unit or a typing slip. Size checks catch it.',
  },
  {
    ask: 'Convert 30 m/s to kilometers per hour.',
    replies: ['8.3 km/h', '30 km/h', '1,080 km/h', '108 km/h'],
    right: 3,
    why: '30 m/s × (1 km / 1000 m) × (3600 s / 1 h) = 30 × 3.6 = 108 km/h. Each unit cancels the way a number would, which is how you keep the factors straight.',
  },
  {
    ask: 'You weigh 20 bolts at 150 g. A bag of the same bolts weighs 3,000 g. About how many bolts are in the bag?',
    replies: ['About 40', 'About 300', 'About 400', 'About 4,000'],
    right: 2,
    why: 'One bolt weighs 150 g ÷ 20 = 7.5 g. Then 3,000 g ÷ 7.5 g = 400. So the answer is about 400. Check: 400 bolts is 20 times as many as 20 bolts, so 20 × 150 g = 3,000 g.',
  },
  {
    ask: 'After a test, a team changes the glue, the shape and the wood all at once, and the bridge gets stronger. What problem does this cause?',
    replies: [
      'None; a stronger bridge is all that matters',
      'They cannot tell which change helped, so they cannot repeat or build on it',
      'It makes the test invalid because the load changed',
      'The team has broken a safety law',
    ],
    right: 1,
    why: 'Changing one thing at a time lets you link cause to effect. Change three at once and the improvement could come from any of them, or one could even be hurting.',
  },
  {
    ask: 'A team agrees to "finish the prototype soon." What should the plan say to make this actually work?',
    replies: [
      'Nothing; goodwill is enough',
      'Only the final grade',
      'The tasks, a named owner for each, and a due date',
      'The names of everyone who might help',
    ],
    right: 2,
    why: 'A plan answers who does what by when. Without owners and dates, nobody knows what is late, and tasks fall between people.',
  },
  {
    ask: `A walkway is 20 m long and 4 m wide. Assume a dense crowd of 2 people per m² at 70 kg each. About how much mass of people is on it?`,
    replies: [`About 1,120 kg`, `About 5,600 kg`, `About 11,200 kg`, `About 22,400 kg`],
    right: 2,
    why: `Area = 20 × 4 = 80 m². People = 80 × 2 = 160. Mass = 160 × 70 = 11,200 kg. Reporting it as a range with the crowd density written down would be better still.`,
  },
  {
    ask: `A 2 kW heater runs for 5 hours. Electricity costs $0.20 per kWh. What does the run cost?`,
    replies: [`$2.00`, `$0.40`, `$20.00`, `$10.00`],
    right: 0,
    why: `Energy = 2 kW × 5 h = 10 kWh. Cost = 10 × $0.20 = $2.00. Mixing up kW and kWh is the usual trap; writing the units shows it.`,
  },
  {
    ask: `In a decision matrix, Design Z has the highest total but fails a must-have requirement. What should happen to Design Z?`,
    replies: [
      `It wins, because totals decide`,
      `Its weights are raised until it passes`,
      `Its score is averaged with the runner-up's`,
      `It is screened out before the scores count`,
    ],
    right: 3,
    why: `A must-have is a gate. Only designs that pass the gate are compared by their weighted totals. Changing weights to rescue it hides a failed requirement.`,
  },
  {
    ask: `Five trials of a paper bridge hold 12, 15, 14, 13 and 16 coins. What is the mean?`,
    replies: [`13 coins`, `14 coins`, `15 coins`, `16 coins`],
    right: 1,
    why: `The sum is 12 + 15 + 14 + 13 + 16 = 70, and 70 ÷ 5 = 14 coins. Report the range, 12 to 16, with it.`,
  },
  {
    ask: `Which row of a requirements table is complete and testable?`,
    replies: [
      `R1: The cart should be sturdy`,
      `R2: The cart must be easy to use`,
      `R3: Overall width at most 70 cm, checked with a tape measure; source: site visit`,
      `R4: The cart must look professional`,
    ],
    right: 2,
    why: `Only R3 has a number, a unit, a way to check it and a source. The others cannot be tested, and nobody can say who asked for them.`,
  },
  {
    ask: `A part fails at 18 kN in tests. The design requires a safety factor of 3. What is the largest working load allowed?`,
    replies: [`6 kN`, `54 kN`, `15 kN`, `21 kN`],
    right: 0,
    why: `Working load = failure load ÷ safety factor = 18 ÷ 3 = 6 kN. Multiplying by 3 would give 54 kN, far past the failure load.`,
  },
  {
    ask: `A BOM has 12 brackets at $2.75 each and a flat $9 shipping charge. What is the landed cost of the brackets?`,
    replies: [`$33.00`, `$24.75`, `$45.00`, `$42.00`],
    right: 3,
    why: `12 × $2.75 = $33.00, plus $9.00 shipping = $42.00. The unit price alone leaves out the shipping.`,
  },
  {
    ask: `The builder already has Rev B of your drawing. You find a wrong dimension and fix it. What should you send?`,
    replies: [
      `A new copy still named Rev B`,
      `Rev C, a note of what changed and why, and a request for the builder to confirm`,
      `Nothing, since the builder will notice`,
      `A phone call only, with no new drawing`,
    ],
    right: 1,
    why: `A new revision letter and a change note keep everyone on the same version, and the confirmation proves the builder has it.`,
  },
  {
    ask: `A riser's sag is 0.4, 1.1, 2.8 and 6.0 mm at 2, 4, 6 and 8 kg. The limit is 3 mm. What load is it rated for?`,
    replies: [`8 kg`, `4 kg`, `6 kg`, `2.8 kg`],
    right: 2,
    why: `At 6 kg the sag is 2.8 mm, within 3 mm. At 8 kg it is 6.0 mm, over. The last passing step is 6 kg, and the rating names that limit. Option four mixes up sag and load.`,
  },
  {
    ask: `Version 1 of a project carried 5 kg. After one targeted change, version 2 carried 6.5 kg. What is the percent gain?`,
    replies: [`30 percent`, `23 percent`, `1.5 percent`, `130 percent`],
    right: 0,
    why: `Gain = (6.5 − 5) ÷ 5 × 100 = 1.5 ÷ 5 × 100 = 30 percent. Dividing by the new number instead of the old gives the wrong 23.`,
  },
];
