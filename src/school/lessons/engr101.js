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
];
