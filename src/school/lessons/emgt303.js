// EMGT 303 — Risk & Decision Analysis. Professor Ruth Wojtasik, the Burn Room
// (the Beacon Hall). Hazards and failure modes (FMEA), probability and expected
// loss, decision trees and cost-benefit, and safety culture and the lessons of
// real accidents — how engineers choose well when outcomes are uncertain. Its
// stations: 0 the demonstration table (the risk board, the Swiss-cheese slices,
// the decision tree), 1 the burn table (a hazard walk with Hollis), 2 the
// sprinkler rig (reliability trials with Amara). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'emgt303-1',
    title: 'Identifying hazards and failure modes',
    minutes: 13,
    goals: [
      'Tell a hazard from a risk, and a failure mode from both',
      'List the ways a part can fail and what each would cause',
      'Rank failure modes with severity, occurrence and detection',
    ],
    steps: [
      {
        say: "Welcome to the Burn Room. I'm Professor Wojtasik. Before we start: find the nearest exit. I always do. It's a habit.",
        board: {
          title: 'EMGT 303 · Lesson 1: Hazards and failure modes',
          lines: [
            'Hazard: a source of possible harm',
            'Risk: how likely, and how bad',
            'Failure mode: a way a part stops doing its job',
            'FMEA: list them, score them, rank them',
          ],
        },
      },
      { say: 'I spent years investigating fires after they happened. This class is the other direction: finding what could go wrong while it still can be fixed.' },
      {
        say: 'Two words people mix up. A hazard is a thing that could hurt someone. Risk is how likely that is, and how badly.',
        board: {
          title: 'Hazard and risk',
          lines: [
            'Hazard: a can of gasoline in a garage',
            'Risk: the chance it ignites × how bad the fire is',
            'Remove the gasoline and the hazard is gone',
            'Lock it in a cabinet and the risk drops, the hazard stays',
          ],
        },
      },
      { say: 'Cliffs are hazards. A cliff with a fence, a sign and nobody near it is a small risk. The same cliff at a crowded overlook with no fence is not.' },
      {
        check: {
          ask: 'A tall ladder leans against a shed. One person says, "The ladder is a hazard." Another says, "Falling is the risk." Who is right?',
          replies: ['Both: the ladder is the source, and the risk is how likely and how bad a fall is', 'Only the first: the risk is the ladder itself', 'Neither: a hazard must be a fire or explosion'],
          right: 0,
          why: 'A hazard is the source of harm: the ladder, the height. Risk puts a likelihood and a severity on the harm. Hazards come in every kind, not only fires.',
        },
      },
      {
        say: 'How do you find hazards before something happens? Several ways. Good teams use more than one, because each one misses things.',
        board: {
          title: 'Ways to find hazards',
          lines: [
            'Walk-through with a checklist',
            'What-if: "What if this valve sticks open?"',
            'Incident history: what already went wrong, here and elsewhere',
            'FMEA: go through every part and every way it can fail',
            'Ask the people who do the work every day',
          ],
        },
      },
      { say: 'A failure mode is the way something stops doing its job. A valve has more than one: it sticks open, sticks closed, leaks, or opens late.' },
      { say: 'You find modes by asking the people who run the machine. The operator who hears a new rattle knows more than the drawings do.' },
      { say: 'Each mode has its own effect. A valve stuck open might flood a room. The same valve stuck closed might starve a pump. Same part, different trouble.' },
      {
        lab: {
          title: 'A hazard walk of the burn table',
          at: 1,
          intro: 'Come over to the burn table. Hollis and I will walk it the way an analyst walks a plant, looking for what could go wrong.',
          steps: [
            {
              do: 'Walk the table and list what you see',
              see: 'A propane cylinder with a hose and regulator, a tray of fuel for a pool fire, a foam cushion on a scale, a hood fan, and an exit door at the far end propped open with a chair.',
            },
            {
              do: 'Name a hazard',
              ask: 'Which of these is a hazard, a source of possible harm?',
              replies: ['The propane cylinder', 'The chance the hose leaks this week', 'The dollar cost of a fire'],
              right: 0,
              why: 'The cylinder is the thing that could hurt someone. The chance of a leak and the cost of a fire are the two halves of the risk it creates.',
            },
            {
              do: 'Ask what the hose could do wrong',
              ask: 'Which one is a failure mode of the hose?',
              replies: ['It cracks and leaks gas', 'Propane is flammable', 'The operator is careful'],
              right: 0,
              why: 'A failure mode is a way a part stops doing its job. Cracking and leaking is one. Flammability is a property of the fuel, so that is the hazard, not the failure.',
            },
            {
              do: 'Look at the propped door',
              see: 'Hollis says nobody meant any harm. A chair was handy and the door stuck. Months on, everyone steps around it. It is a failure of the exit that nobody wrote down.',
            },
            {
              do: 'Rank two failure modes',
              ask: 'Hose leak beside the burner, or a missing label on a spare extinguisher. Which gets fixed first?',
              replies: ['The hose leak: fuel beside a flame can turn severe fast', 'The label: it is more likely to happen', 'Neither until one actually happens'],
              right: 0,
              why: 'Both matter, but a leak next to an ignition source has a far worse outcome. Severity breaks the tie when the likelihoods are close.',
            },
          ],
          record: 'In your own words: what is the difference between a hazard and a failure mode?',
          after: 'Good walk. Now we put numbers on what we found, so a team can agree on what to fix first.',
        },
      },
      {
        say: 'The standard tool is FMEA: failure modes and effects analysis. A table with a row for each failure mode, and three scores from 1 to 10.',
        board: {
          title: 'FMEA scores (1 to 10)',
          lines: [
            'Severity S: 10 = worst outcome (a death)',
            'Occurrence O: 10 = happens most often',
            'Detection D: 10 = hardest to catch before harm',
            'RPN = S × O × D (risk priority number)',
            'Example: S 7 × O 3 × D 2 = 42',
          ],
        },
      },
      { say: 'Detection trips people up. A high detection score is bad: it means the failure would go unnoticed. A flame sensor that always warns you scores low.' },
      {
        say: 'Rank by RPN, fix the top rows first, then score again. The scores are judgment, not measurement, so argue them out as a team.',
        board: {
          title: 'A caution about RPN',
          lines: [
            'S 10 × O 1 × D 1 = 10  (rare but deadly)',
            'S 3 × O 4 × D 2 = 24  (minor and common)',
            'The deadly one scores lower. Look at severity first.',
          ],
        },
      },
      { say: 'Carmakers saw this problem. Their 2019 AIAG-VDA handbook dropped RPN for Action Priority, a table that looks at severity first.' },
      {
        check: {
          ask: 'A failure would be caught by an alarm every single time, long before it hurts anyone. What detection score fits?',
          replies: ['A high one, near 10', 'A low one, near 1', 'It has no detection score'],
          right: 1,
          why: 'Detection is scored by how likely the failure escapes notice. Always caught means a score of 1. A hidden failure gets a 10.',
        },
      },
      {
        solve: {
          title: 'Dead detector battery',
          prompt: 'A smoke detector battery dies and nobody notices. Severity 9, occurrence 4, detection 6. What is the RPN? (RPN = S × O × D.)',
          answer: 216,
          hints: [
            'Multiply the three scores: 9 × 4 × 6.',
            '9 × 4 = 36. Now multiply 36 by 6.',
          ],
          solution: 'RPN = S × O × D = 9 × 4 × 6 = 36 × 6 = 216. Detection is high because a dead battery gives no sign until the day it matters.',
          after: 'Two hundred sixteen out of 1,000. Compare that with other rows and you know what to fix first.',
        },
      },
      {
        check: {
          ask: 'Row A scores S 5, O 4, D 3. Row B scores S 9, O 2, D 2. Which RPN is bigger, and what should you also notice?',
          replies: ['A is 60 and B is 36, but B is far more severe', 'B is bigger because 9 is the largest score', 'They are equal, so the order does not matter'],
          right: 0,
          why: 'A: 5 × 4 × 3 = 60. B: 9 × 2 × 2 = 36. B ranks lower, yet its severity is much higher. Never read an RPN without looking at S.',
        },
      },
      {
        note: {
          prompt: 'Pick something you use daily, like a bike or a space heater. Name one failure mode and its effect.',
          example: 'Bike brake cable snaps. Effect: the front brake gives no stopping power.',
        },
      },
      { pause: PAUSE },
      { say: 'Today: a hazard is the source, a failure mode is the way it fails, and an FMEA ranks the ways. Next, real probabilities behind the ranking.' },
    ],
    recap: [
      'A hazard is a source of possible harm. Risk is how likely and how bad. A failure mode is a way a part stops doing its job.',
      'Find hazards with walk-throughs, what-if questions, past incidents, FMEA and the people who do the work.',
      'FMEA scores severity, occurrence and detection from 1 to 10. RPN is S × O × D. High detection means hard to catch.',
      'RPN is a guide, not a verdict. A rare, deadly failure can score low, so always read severity first.',
    ],
    words: [
      { term: 'hazard', means: 'a source of possible harm' },
      { term: 'risk', means: 'how likely a harm is and how severe it would be' },
      { term: 'failure mode', means: 'a way a part or process can stop doing its job' },
      { term: 'FMEA', means: 'failure modes and effects analysis: a table of how things fail, scored and ranked' },
      { term: 'severity', means: 'how bad the outcome would be if the failure happened' },
      { term: 'RPN', means: 'risk priority number: severity × occurrence × detection' },
    ],
    homework: {
      deed: 'Run a five-row FMEA on something in your home',
      how: 'Pick a bike, a space heater, a car or a kitchen. In a table, write five failure modes with the effect of each. Score S, O and D from 1 to 10, multiply for the RPN and rank them. Which one would you fix first, and why?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'emgt303-2',
    title: 'Probability and expected loss',
    minutes: 13,
    goals: [
      'Turn a yearly chance into the chance over many years',
      'Compute expected loss: probability times consequence',
      'Combine reliabilities for parts in series and in parallel',
    ],
    steps: [
      {
        say: "Last time we found what could go wrong. Today we ask how often, and what it costs. Numbers, but nothing you can't do on paper.",
        board: {
          title: 'EMGT 303 · Lesson 2: Probability and expected loss',
          lines: [
            'Probability: a number from 0 to 1',
            'Chance over several years',
            'Expected loss = probability × consequence',
            'Parts in series and in parallel',
          ],
        },
      },
      { say: 'Probability runs from 0, never, to 1, always. A 2% chance is 0.02. One in fifty years is 0.02 per year.' },
      {
        say: 'Three rules cover most of what you need, if the events are independent. Independent means one happening does not change the odds of the other.',
        board: {
          title: 'Three rules of probability',
          lines: [
            'Not happening: 1 − p',
            'Both of two independent events: p × q',
            'At least one in n years: 1 − (1 − p)ⁿ',
          ],
        },
      },
      { say: 'The third rule surprises people. A 1% chance a year sounds tiny. But it keeps coming back every year, and the chances pile up.' },
      {
        say: 'Take a home in a "100-year" flood zone: a 1% chance each year. Over a 30-year mortgage, what is the chance of at least one flood?',
        board: {
          title: 'The 100-year flood, over 30 years',
          lines: [
            'p = 0.01 each year, n = 30',
            'No flood in one year: 0.99',
            'No flood in 30 years: 0.99³⁰ = 0.74',
            'At least one: 1 − 0.74 = 0.26',
          ],
        },
      },
      { say: 'Twenty-six percent. More than one in four. And "100-year" never meant once in a hundred years. It meant 1% in any single year.' },
      {
        check: {
          ask: 'A town had a "100-year" flood last year. Can it have another next year?',
          replies: ['No, it is safe for another century', 'Yes: next year still has a 1% chance, as every year does', 'Only if the first flood was small'],
          right: 1,
          why: 'Each year is a fresh 1% chance. The label is a yearly probability, not a schedule. The past flood does not use up the risk.',
        },
      },
      {
        say: 'Now put the two halves of risk together. Expected loss is the probability times the consequence. It is the average loss per year over a long run.',
        board: {
          title: 'Expected loss',
          lines: [
            'Expected loss = probability × consequence',
            'Fire: 0.005 a year × $400,000 = $2,000 a year',
            'Flood: 0.01 a year × $50,000 = $500 a year',
            'Rank by expected loss to compare unlike hazards',
          ],
        },
      },
      { say: 'Notice, in any single year you lose either nothing or all $400,000. The $2,000 is an average over many years, or over many buildings.' },
      {
        lab: {
          title: 'Reliability trials at the sprinkler rig',
          at: 2,
          intro: 'Come over to the sprinkler rig. Amara has run this valve many times. Let us turn her trial log into a number.',
          steps: [
            {
              do: 'Read the log for the main control valve',
              see: 'One hundred trials of the valve opening on command. It opened 97 times. It stuck 3 times.',
            },
            {
              do: 'Estimate the chance one trial fails',
              ask: 'About what is the probability the valve fails on a given demand?',
              replies: ['0.03', '0.97', '3'],
              right: 0,
              why: 'Failures divided by trials: 3 ÷ 100 = 0.03. A probability is never more than 1, so 3 cannot be right.',
            },
            {
              do: 'Read the log for the backup valve',
              see: 'A second valve on its own line, tested the same way: 97 of 100 open.',
            },
            {
              do: 'Compute the chance both fail',
              ask: 'If the two valves fail independently, what is the chance both fail on one demand?',
              replies: ['0.0009', '0.06', '0.03'],
              right: 0,
              why: 'Both fail: 0.03 × 0.03 = 0.0009, about 1 in 1,100. Adding would give 0.06, which is close to the chance that one or the other fails (about 0.059), not both.',
            },
            {
              do: 'Check what the two share',
              see: 'Amara traces the lines. Both valves are opened by the same compressed-air line. One cut line, and both stay shut.',
            },
            {
              do: 'Judge the number',
              ask: 'So how far should you trust 0.0009?',
              replies: ['Not far: a shared air line means they can fail together', 'Fully: two valves are always independent', 'Not at all: redundancy never helps'],
              right: 0,
              why: 'The multiplication assumed independence, and the shared air line breaks it. This is a common-cause failure. Redundancy helps only as much as the parts are truly separate.',
            },
          ],
          record: 'In your own words: why can two backup parts still fail together?',
          after: 'That is the weak spot of most redundant designs: the thing the copies share.',
        },
      },
      {
        say: 'Two ways to join parts. In series, every part must work. In parallel, any one working is enough.',
        board: {
          title: 'Series and parallel reliability',
          lines: [
            'Series (all needed): R = r₁ × r₂',
            'Parallel (any one): R = 1 − (1 − r₁)(1 − r₂)',
            'Two pumps, each 0.90',
            'Series: 0.90 × 0.90 = 0.81',
            'Parallel: 1 − 0.10 × 0.10 = 0.99',
          ],
        },
      },
      { say: 'In series, more parts means less reliable, like a string of old holiday lights. In parallel, more parts means more reliable, if they are independent.' },
      {
        check: {
          ask: 'A signal passes through three relays in a row. Each works 0.99 of the time. Do all three work about how often?',
          replies: ['About 0.97: they are in series, so the reliabilities multiply', 'About 0.99: the weakest link sets it', 'About 1.00: three relays are plenty'],
          right: 0,
          why: 'In series every part must work: 0.99 × 0.99 × 0.99 = 0.97. Each part you add in series gives one more way to fail.',
        },
      },
      { say: 'One warning. Expected loss treats $1,000 lost every year like $1 million lost once in a thousand years. Real people and regulators do not.' },
      {
        solve: {
          title: 'The warehouse fire',
          prompt: 'A warehouse has a 1-in-250 chance of a damaging fire in a year, which is 0.004. A fire would cost $500,000. What is the expected annual loss?',
          answer: 2000,
          unit: 'dollars a year',
          accept: ['$2,000', '2000 dollars'],
          hints: [
            'Expected loss = probability × consequence.',
            '0.004 × 500,000 = ?',
          ],
          solution: 'Expected annual loss = 0.004 × $500,000 = $2,000 per year. In any one year it is $0 or $500,000, but over a long run it averages $2,000.',
          after: 'On these numbers, a measure that removed this risk completely would be worth up to about $2,000 a year.',
        },
      },
      {
        solve: {
          title: 'Two pumps for the sprinkler tank',
          prompt: 'Two independent pumps each work 95% of the time when called on (0.95). The system needs at least one. What is the chance that at least one works? Give it as a decimal.',
          answer: 0.9975,
          tolerance: 0.0005,
          accept: ['99.75', '99.75%'],
          hints: [
            'Easier to find the chance both fail, then subtract from 1.',
            'Each fails with probability 0.05, so both fail with 0.05 × 0.05 = 0.0025.',
          ],
          solution: 'Both fail: 0.05 × 0.05 = 0.0025. At least one works: 1 − 0.0025 = 0.9975, or 99.75%. This assumes independence, so check for a shared power supply.',
          after: 'Good. And always ask what the two pumps share.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does "expected loss" tell you, and what does it hide?',
          look: ['average', 'probability', 'consequence', 'rare', 'catastrophic'],
          model: 'Expected loss is probability times consequence, an average over many years. It lets you compare unlike hazards. It hides rare but catastrophic events: one huge loss in a thousand years looks small on average.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now turn a log of trials into a probability, and a probability into dollars. Next, we use those numbers to make choices.' },
    ],
    recap: [
      'Probability runs from 0 to 1. For independent events, both happening is p × q, and at least one in n years is 1 − (1 − p)ⁿ.',
      'A 1% yearly chance becomes about 26% over 30 years. "100-year flood" is a yearly probability, not a schedule.',
      'Expected loss is probability times consequence, an average over many years. It can hide rare, severe events.',
      'In series, reliabilities multiply. In parallel, multiply the failure chances. Shared causes break independence.',
    ],
    words: [
      { term: 'probability', means: 'a number from 0 to 1 for how likely something is' },
      { term: 'independent', means: 'two events where one happening does not change the odds of the other' },
      { term: 'expected loss', means: 'probability × consequence; the average loss over many years' },
      { term: 'reliability', means: 'the probability a part works when it is called on' },
      { term: 'redundancy', means: 'a spare part so that one failure does not stop the system' },
      { term: 'common-cause failure', means: 'one shared cause that makes several parts fail together' },
    ],
    homework: {
      deed: 'Find your flood zone and work out the 30-year chance',
      how: "Look up your home address on FEMA's Flood Map Service Center. Write down your zone. If it is a 1%-a-year zone, compute 1 − 0.99³⁰. Then pick a different yearly chance you find (like 0.2%) and compute its 30-year chance too.",
      link: 'https://msc.fema.gov/portal/home',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'emgt303-3',
    title: 'Decision trees and cost-benefit',
    minutes: 14,
    goals: [
      'Draw a decision tree and fold it back to the best choice',
      'Compare options by expected cost and by benefit-cost ratio',
      'Find the break-even probability where the best choice flips',
    ],
    steps: [
      {
        say: 'You can now say how likely and how costly. Today you use the numbers to choose. The tool is a tree.',
        board: {
          title: 'EMGT 303 · Lesson 3: Decision trees and cost-benefit',
          lines: [
            'Squares: choices you control',
            'Circles: chances you do not',
            'Fold back from the tips to the root',
            'Benefit-cost ratio and break-even',
          ],
        },
      },
      { say: 'A decision tree draws the choices, and then what might happen after each one. Seeing it on one page beats arguing in a meeting.' },
      {
        say: "Here is a real kind of choice. A warehouse owner can spend $30,000 on a sprinkler retrofit, or not. Let's take a 10-year view.",
        board: {
          title: 'Sprinkler retrofit: the tree',
          lines: [
            'Choice: Install ($30,000) or Do not install',
            'Chance of a fire in 10 years: 0.05',
            'Fire with no sprinklers: $1,000,000 loss',
            'Fire with sprinklers: $100,000 loss',
          ],
        },
      },
      { say: 'To solve it, fold back. Start at the tips and move left. At a circle, compute the expected value. At a square, pick the better branch.' },
      {
        say: 'Do not install: a 5% chance of a million. Install: you spend $30,000 for sure, then a 5% chance of a hundred thousand.',
        board: {
          title: 'Folding back',
          lines: [
            'Do not install: 0.05 × $1,000,000 = $50,000',
            'Install: $30,000 + 0.05 × $100,000 = $35,000',
            'At the square, pick the lower cost: Install',
            'Saving: $50,000 − $35,000 = $15,000',
          ],
        },
      },
      {
        check: {
          ask: 'Option A: pay $10,000 for sure. Option B: pay nothing now, with a 0.2 chance of a $60,000 loss. Which has the lower expected cost?',
          replies: ['A: $10,000 against $12,000 for B', 'B: $0 now beats $10,000', 'They tie at $10,000'],
          right: 0,
          why: 'B costs 0.2 × 60,000 = $12,000 on average. A is $10,000. A is cheaper in expectation, though B has a chance to cost nothing.',
        },
      },
      { say: 'Cost-benefit says the same thing a second way. The benefit of a safety measure is the expected loss it avoids. Compare that with its cost.' },
      {
        say: 'Here, the sprinklers cut the expected loss from $50,000 to $5,000. The benefit is $45,000 against a cost of $30,000.',
        board: {
          title: 'Benefit-cost ratio',
          lines: [
            'Benefit = expected loss avoided = $50,000 − $5,000 = $45,000',
            'Cost = $30,000',
            'BCR = benefit ÷ cost = 1.5',
            'Net benefit = $45,000 − $30,000 = $15,000',
            'BCR above 1 means worth doing, on these numbers',
          ],
        },
      },
      { say: 'I ignored the time value of money. A real study discounts future dollars to today, as in engineering economics. The tree itself stays the same.' },
      {
        lab: {
          title: 'Fold back a tree on the risk board',
          at: 0,
          intro: 'Come to the demonstration table, where the risk board stands. Hollis has chalked the sprinkler tree. You do the folding.',
          steps: [
            {
              do: 'Read the tree on the board',
              see: 'A square: Install a $30,000 retrofit? Two branches, each ending in a circle for fire (0.05) or no fire (0.95). Payoffs sit at the tips.',
            },
            {
              do: 'Fold back the "No" branch',
              ask: 'What is the expected cost of not installing?',
              replies: ['$50,000', '$950,000', '$1,000,000'],
              right: 0,
              why: 'A 0.05 chance of a $1,000,000 loss: 0.05 × 1,000,000 = $50,000. The million itself is only the outcome if the fire happens.',
            },
            {
              do: 'Fold back the "Yes" branch',
              ask: 'You pay $30,000 for sure, then face a 0.05 chance of a $100,000 fire. Expected total?',
              replies: ['$35,000', '$5,000', '$130,000'],
              right: 0,
              why: 'The $30,000 is certain. Add 0.05 × 100,000 = $5,000. The total is $35,000. Leaving the $30,000 out is the common slip.',
            },
            {
              do: 'Choose at the square',
              see: 'Hollis chalks a tick on Yes: $35,000 beats $50,000 in expected cost, a saving of $15,000.',
            },
            {
              do: 'Move the fire chance down to 0.02',
              ask: 'Now No costs 0.02 × $1,000,000 = $20,000 and Yes costs $30,000 + 0.02 × $100,000 = $32,000. Which wins?',
              replies: ['No: installing no longer pays', 'Yes: it always wins', 'They tie'],
              right: 0,
              why: 'At 0.02 the avoided loss is smaller than the $30,000 price. The best choice flipped. That is why we test the numbers we are least sure of.',
            },
          ],
          record: 'In your own words: what made the best choice change when the fire chance dropped?',
          after: 'You just ran a sensitivity check. A good analyst does it before presenting any tree.',
        },
      },
      {
        say: 'There is a clean way to find the flip point: the break-even probability. Set the two expected costs equal and solve for p.',
        board: {
          title: 'Break-even probability',
          lines: [
            'Install costs 30,000 + p × 100,000',
            'No install costs p × 1,000,000',
            'Set equal: 30,000 = p × 900,000',
            'p = 0.033, a 3.3% chance in 10 years',
          ],
        },
      },
      { say: 'Above 3.3% the retrofit pays. Below it, it does not. Now the question is no longer a guess at p, only whether p is above or below 0.033.' },
      {
        say: 'Safety options rank too. Engineers list controls strongest first: remove the hazard, swap it, engineer around it, write procedures, hand out gear.',
        board: {
          title: 'The hierarchy of controls',
          lines: [
            '1. Eliminate the hazard',
            '2. Substitute something safer',
            '3. Engineering controls (sprinklers, guards)',
            '4. Administrative (procedures, training)',
            '5. Protective equipment (PPE)',
          ],
        },
      },
      {
        check: {
          ask: 'A plant swaps a flammable solvent for a water-based one. Where does this sit on the hierarchy of controls?',
          replies: ['Eliminate or substitute, the top two: it changes the hazard itself', 'Protective equipment, the bottom', 'Administrative: it is a new procedure'],
          right: 0,
          why: 'Swapping the solvent removes or reduces the hazard at its source. That is the strongest kind of control. Gear and procedures only manage a hazard that is still there.',
        },
      },
      { say: 'One honest limit. Money cannot weigh everything. Codes and law set a minimum for life safety. Cost-benefit decides how far above that floor to go.' },
      {
        solve: {
          title: 'Repair or replace the boiler',
          prompt: 'Repair: $15,000 now, and a 0.30 chance of a $100,000 failure. Replace: $40,000 now, and a 0.02 chance of a $100,000 failure. What is the expected total cost of the better option?',
          answer: 42000,
          unit: 'dollars',
          accept: ['$42,000', '42000 dollars'],
          hints: [
            'Expected total for each = what you pay now + probability × failure cost.',
            'Repair: 15,000 + 0.30 × 100,000 = 45,000. Now work out Replace.',
          ],
          solution: 'Repair: 15,000 + 0.30 × 100,000 = $45,000. Replace: 40,000 + 0.02 × 100,000 = $42,000. Replace is cheaper in expectation, so the better option costs $42,000.',
          after: 'The expensive choice wins here, because it cuts the chance of failure so far.',
        },
      },
      {
        solve: {
          title: 'The machine guard',
          prompt: 'A $20,000 guard cuts the expected annual loss from $9,000 to $4,000, and lasts 5 years. Ignore discounting. What is the benefit-cost ratio?',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'Benefit per year = 9,000 − 4,000. Then multiply by the years.',
            'Benefit = 5,000 × 5 = 25,000. Divide by the cost.',
          ],
          solution: 'Loss avoided per year: 9,000 − 4,000 = $5,000. Over 5 years: $25,000. BCR = 25,000 ÷ 20,000 = 1.25. Above 1, so worth doing on these numbers.',
          after: 'A ratio of 1.25 is a modest win, so check how sure those loss numbers are.',
        },
      },
      {
        note: {
          prompt: 'Think of a choice you face with a cost now and an uncertain loss later. Sketch its tree in words: the choice, the chance, the payoffs.',
          example: 'Buy a $60 extended warranty or not. Chance the phone breaks: 0.2. Repair costs $200.',
        },
      },
      { pause: PAUSE },
      { say: 'Fold back, compare, then test the number you trust least. That is how a tree earns its place in a decision.' },
    ],
    recap: [
      'A decision tree has squares for choices and circles for chances. Fold it back from the tips: expected value at circles, best option at squares.',
      'Benefit is the expected loss avoided. Benefit-cost ratio is benefit divided by cost; net benefit is benefit minus cost.',
      'Find the break-even probability by setting two expected costs equal. If p lands on the other side, the choice flips.',
      'The hierarchy of controls ranks options: eliminate, substitute, engineer, administer, protect. Law sets a floor.',
    ],
    words: [
      { term: 'decision tree', means: 'a diagram of choices and chances, with a payoff at each end' },
      { term: 'fold back', means: 'work a tree from its tips toward its root, taking averages and best choices' },
      { term: 'benefit-cost ratio', means: 'the benefit of a measure divided by its cost' },
      { term: 'break-even probability', means: 'the chance at which two options cost the same' },
      { term: 'sensitivity analysis', means: 'changing the uncertain numbers to see whether the best choice changes' },
      { term: 'hierarchy of controls', means: 'the ranking of ways to reduce a hazard, strongest first' },
    ],
    homework: {
      deed: 'Draw and solve a decision tree for a real choice',
      how: 'Pick a real choice: an extended warranty, an insurance deductible, a bike lock. Draw the tree with your own estimates, fold it back, then find the break-even probability. Would your estimate have to be badly wrong to change the answer?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'emgt303-4',
    title: 'Safety culture and learning from failures',
    minutes: 14,
    goals: [
      'Explain how accidents happen when layers of defense line up',
      'Describe normalization of deviance with a real accident',
      'Run a blameless review that asks why, not who',
    ],
    steps: [
      {
        say: 'Numbers take you far. But behind most big accidents is not a bad calculation. It is a warning that someone saw, and nothing happened.',
        board: {
          title: 'EMGT 303 · Lesson 4: Safety culture',
          lines: [
            'Layers of defense with holes',
            'Latent conditions and active failures',
            'Normalization of deviance',
            'Just culture, blameless reviews, near misses',
          ],
        },
      },
      {
        say: 'Psychologist James Reason pictured defenses as slices of Swiss cheese, each with holes. An accident gets through when the holes line up.',
        board: {
          title: 'The Swiss cheese model',
          lines: [
            'Each layer of defense has holes',
            'Most hazards are stopped by some layer',
            'An accident passes all layers at once',
            'More layers help, if the holes do not line up',
          ],
        },
      },
      { say: 'Reason split the holes into two kinds. Active failures are the slips and mistakes of people at the front, right at the moment.' },
      { say: 'Latent conditions are older and quieter: a bad design, a skipped inspection, too few staff. They sit there for months until the day they matter.' },
      {
        lab: {
          title: 'Stacking the slices',
          at: 0,
          intro: 'Come to the demonstration table. Hollis has laid out slices of foam board with holes cut in them. Let us build some defenses.',
          steps: [
            {
              do: 'Push a rod through one slice',
              see: 'The holes cover about a tenth of the slice. About one push in ten finds a hole. This layer stops 90 percent of tries.',
            },
            {
              do: 'Stack three slices, shuffled at random',
              ask: 'If each slice stops 90 percent, independently, how often does a rod pass all three?',
              replies: ['About 1 in 1,000', 'About 1 in 30', 'About 1 in 10'],
              right: 0,
              why: 'Each layer lets 0.1 through. All three: 0.1 × 0.1 × 0.1 = 0.001, one in a thousand. Layers multiply the odds in your favor.',
            },
            {
              do: 'Slide the slices so the big holes line up',
              see: 'Now the rod slides through almost every time. The layers did not fail separately. Something they all share lined their holes up.',
            },
            {
              do: 'Ask what could line them up',
              ask: 'Which of these is a latent condition?',
              replies: ['Staff cut by half months ago, so no one checks the interlocks', 'An operator typing a wrong number today', 'A one-time lightning strike'],
              right: 0,
              why: 'A latent condition is built into the system and waits. The staff cut has quietly weakened several layers at once. The typo is an active failure.',
            },
            {
              do: 'Add a fourth independent slice',
              ask: 'With a fourth slice, also 90 percent, what is the new pass rate?',
              replies: ['About 1 in 10,000', 'About 1 in 4,000', 'About 1 in 100'],
              right: 0,
              why: 'Four layers: 0.1⁴ = 0.0001. Every independent layer cuts the pass rate by another factor of ten.',
            },
          ],
          record: 'In your own words: why do many defenses still fail together?',
          after: 'Defenses fail together when they share something, usually a latent condition. That is where to look first.',
        },
      },
      {
        say: 'January 28, 1986. The shuttle Challenger broke apart 73 seconds after launch. Seven crew were lost. The morning was cold, in the 30s Fahrenheit.',
        board: {
          title: 'Challenger, 1986',
          lines: [
            'Rubber O-ring seals sat in the booster joints',
            'Earlier flights showed O-ring damage, and survived',
            'Engineers warned the cold would stiffen the seals',
            'The launch went ahead',
          ],
        },
      },
      { say: 'Earlier flights had O-ring damage and came home, so the damage seemed normal. Sociologist Diane Vaughan named it normalization of deviance.' },
      { say: 'Columbia, in 2003, had the same shape. Foam had struck shuttles before without a loss. This time it damaged the wing. Seven crew were lost.' },
      {
        check: {
          ask: 'A crew sees a small leak on each test. Each time the plant keeps running, so they stop writing the leak up. What is happening?',
          replies: ['A normal piece of machinery, no action needed', 'Normalization of deviance: a warning sign is becoming routine', 'An active failure by one operator'],
          right: 1,
          why: 'The leak has not hurt anyone yet, so it came to feel normal. That is the pattern behind Challenger and Columbia. Surviving a warning sign is not proof it is safe.',
        },
      },
      {
        say: 'How does an organization learn? Aviation built a system: a NASA reporting program, begun in the 1970s. Reports are voluntary and confidential.',
        board: {
          title: 'Learning before the crash',
          lines: [
            'Near miss: it almost happened. Report it.',
            'Aviation: confidential reports, shared lessons',
            'Checklists and crew resource management',
            'Zero reports is not a good sign',
          ],
        },
      },
      { say: 'People report near misses only if they will not be punished for it. That is the heart of what is called a just culture.' },
      {
        say: 'A just culture separates an honest mistake from a reckless act. Honest mistakes are fixed in the system. Reckless acts are disciplined.',
        board: {
          title: 'Just culture',
          lines: [
            'Honest error: console, then fix the system',
            'At-risk habit: coach, and find why it felt fine',
            'Reckless choice: discipline',
            'Ask "why", not "who"',
          ],
        },
      },
      { say: 'After an event, hold a blameless review. Ask how the action made sense to the person at the time, and what let it happen. Ask "why" more than once.' },
      {
        say: 'The five whys is a simple way to dig. Stop when you reach something the organization can change.',
        board: {
          title: 'Five whys: a pump failure',
          lines: [
            'Why did it stop? The bearing seized.',
            'Why? It ran without oil.',
            'Why? The oiling check was skipped.',
            'Why? The crew was cut and the check dropped off the list.',
            'Fix: staffing and the checklist, not the technician.',
          ],
        },
      },
      {
        check: {
          ask: 'After a fire, a manager says, "Fire the technician who forgot the check." What does a blameless review say?',
          replies: ['Agree: one person caused it', 'Ask why the check could be forgotten, and fix that', 'Ignore it: accidents just happen'],
          right: 1,
          why: 'If the system lets one forgotten check cause a fire, the next person will forget too. Firing someone removes the person and keeps the weakness.',
        },
      },
      { say: 'How do you tell if a culture is healthy? Lagging measures count harm after it happens. Leading ones show how well the defenses are doing now.' },
      {
        solve: {
          title: 'Three layers, a busy year',
          prompt: 'A hazard shows up 300 times a year. Three independent layers of defense each stop 90% of what reaches them. On average, how many get through per year?',
          answer: 0.3,
          tolerance: 0.01,
          hints: [
            'Each layer lets 10% through, so three layers let through 0.1 × 0.1 × 0.1.',
            '0.1 × 0.1 × 0.1 = 0.001. Multiply by 300.',
          ],
          solution: 'The fraction that passes all three: 0.1 × 0.1 × 0.1 = 0.001. Times 300 a year = 0.3, about one every three years. A fourth layer would cut it to 0.03.',
          after: 'And if the layers share a cause, this number is too good to believe.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is surviving a warning sign a bad reason to ignore it?',
          look: ['normal', 'deviance', 'luck', 'margin', 'Challenger'],
          model: 'A warning sign that has not caused harm yet can be luck, not safety. If it is ignored, it becomes normal and the safety margin shrinks quietly until one day it fails, as the O-rings did on Challenger.',
        },
      },
      { pause: PAUSE },
      { say: 'Find the holes, ask why, and make it safe to speak up. That is what keeps the layers from lining up.' },
    ],
    recap: [
      'In the Swiss cheese model, an accident passes every layer at once. Independent layers multiply your odds, but shared causes line the holes up.',
      'Active failures are slips at the front. Latent conditions are quiet weaknesses in the system, and they matter most.',
      'Normalization of deviance: a warning that causes no harm becomes routine, as with Challenger and Columbia.',
      'A just culture and blameless reviews ask why, not who. Near-miss reports, not silence, show a healthy culture.',
    ],
    words: [
      { term: 'latent condition', means: 'a hidden weakness in a system that waits until the day it matters' },
      { term: 'active failure', means: 'a slip or mistake by a person at the front line, at the moment' },
      { term: 'normalization of deviance', means: 'warning signs becoming routine because nothing bad has happened yet' },
      { term: 'near miss', means: 'an event that could have caused harm but did not' },
      { term: 'just culture', means: 'a workplace that fixes systems after honest errors and reserves discipline for reckless acts' },
      { term: 'five whys', means: 'asking why repeatedly to get from an event to its cause in the system' },
    ],
    homework: {
      deed: 'Read five near-miss reports and name the hidden condition',
      how: "Open NASA's Aviation Safety Reporting System site and read five reports from its database or its Callback newsletter. For each, write one sentence on the latent condition behind it. Which was normalization of deviance?",
      link: 'https://asrs.arc.nasa.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'emgt303-5',
    title: 'FMEA in practice: a basement sump pump',
    minutes: 13,
    goals: [
      'Separate the cause, the failure mode and the effect in each row',
      'Avoid the mistakes that make an FMEA look busy but useless',
      'Re-score a row after an action and say what really changed',
    ],
    steps: [
      {
        say: 'Unit 2 starts today. Same tools as unit 1, but harder cases, and more of the work is yours. First up: an FMEA done properly, row by row.',
        board: {
          title: 'EMGT 303 · Lesson 5: FMEA in practice',
          lines: [
            'A worked FMEA: a basement sump pump',
            'Cause → failure mode → effect, one per row',
            'The mistakes that ruin an FMEA',
            'Act, then score again',
          ],
        },
      },
      { say: 'Our system is a sump pump. It sits in a pit in a basement floor and pumps out rising groundwater before it floods the room.' },
      {
        say: 'Here are four rows a careful homeowner wrote. Read the scores and ask yourself whether you agree with each one.',
        board: {
          title: 'Worked rows: a sump pump',
          lines: [
            'Float switch sticks: pump never starts · S8 O4 D7 = 224',
            'Power out in a storm: no pumping · S8 O3 D3 = 72',
            'Discharge line freezes: water backs up · S7 O2 D6 = 84',
            'Check valve fails: water runs back · S3 O3 D5 = 45',
          ],
        },
      },
      { say: 'Why is the float switch D7? Nothing warns you. The first sign is a wet floor. A storm outage scores D3 because you notice the lights go out.' },
      {
        say: 'Each row is a chain. A cause starts it, the failure mode is what the part does wrong, and the effect is what happens to the system and the people.',
        board: {
          title: 'One row, three links',
          lines: [
            'Cause: the float catches on the power cord',
            'Failure mode: the switch sticks in the off position',
            'Effect: the pit overflows and the basement floods',
            'Occurrence scores the cause; severity scores the effect',
          ],
        },
      },
      {
        check: {
          ask: 'In the row "Float catches on the cord, switch stuck off, basement floods", which part is the failure mode?',
          replies: ['The float catching on the cord', 'The switch stuck in the off position', 'The flooded basement'],
          right: 1,
          why: 'The switch stuck off is what the part does wrong. The tangled float is the cause, and the flood is the effect. Keep the three apart or your scores get muddled.',
        },
      },
      { say: 'Who writes it matters. A good FMEA team is four to six people: the designer, someone who runs the thing, someone who fixes it, and a facilitator.' },
      { say: 'Start from the drawing or a sketch. Draw the system as boxes, then take each box in turn and ask how it can fail. That keeps the rows from wandering.' },
      {
        say: 'Now the mistakes. I see these in real FMEAs from real companies every year, so watch for them in your own.',
        board: {
          title: 'Mistakes that ruin an FMEA',
          lines: [
            'Cause, mode and effect jumbled in one box',
            'One row hiding three different failures',
            'Every score a safe 5, so nothing stands out',
            'Detection scored by hope, not by a real check',
            'Actions listed but never scored again',
          ],
        },
      },
      { say: 'Write your scoring scale down before you score. For example, severity 9 or 10 means someone could be hurt. Anchors stop the team arguing in circles.' },
      {
        lab: {
          title: 'An FMEA of the sprinkler riser',
          at: 2,
          intro: 'Come to the sprinkler rig. Amara will walk you down the riser, the pipe that feeds the heads. You write the rows.',
          steps: [
            {
              do: 'Follow the riser from the main valve up',
              see: 'A main control valve with a chain and padlock, a pressure gauge, a flow switch that rings the alarm when water moves, and the pipe up to six heads.',
            },
            {
              do: 'Name the effect of a closed main valve',
              ask: 'Someone shuts the main valve for a repair and forgets to reopen it. What is the effect?',
              replies: ['No water reaches the heads in a fire', 'The alarm rings all night', 'The gauge reads too high'],
              right: 0,
              why: 'A closed valve means the heads open but nothing comes out. Shut valves are among the most common reasons a sprinkler system fails in a real fire.',
            },
            {
              do: 'Score detection for the closed valve',
              ask: 'The valve has a tamper switch wired to a monitored alarm panel. Which detection score fits best?',
              replies: ['About 2: the panel warns as soon as it closes', 'About 9: nobody would know', 'It cannot be scored'],
              right: 0,
              why: 'A monitored tamper switch reports a closed valve right away, so the failure is very likely caught before a fire. Without it, detection would be near 9.',
            },
            {
              do: 'Look at the gauge log',
              see: 'Amara shows a weekly log with gauge readings. Three weeks in a row are blank. Nobody noticed. Your detection score assumed someone reads it.',
            },
          ],
          record: 'In your own words: what makes a detection score honest?',
          after: 'A detection score is only as good as the check behind it. If the check is skipped, the score is a wish.',
        },
      },
      {
        say: 'After you act, score the row again. Say we add a $30 high-water alarm to the pit. It sounds when the water rises past the normal level.',
        board: {
          title: 'Act, then re-score',
          lines: [
            'Action: a high-water alarm in the pit',
            'Detection drops from 7 to 2',
            'Severity stays 8: a flood is still a flood',
            'Occurrence stays 4: the switch still sticks',
            'New RPN: 8 × 4 × 2 = 64, down from 224',
          ],
        },
      },
      { say: 'Write each action with an owner and a date. An action with no name beside it is a wish, and it is still a wish a year later.' },
      { say: 'Most actions lower occurrence or detection. Only a change to the design or the setting lowers severity, because severity is about the effect.' },
      {
        check: {
          ask: 'Which action would lower the SEVERITY of a basement flood?',
          replies: ['Testing the pump every month', 'Keeping valuables and the furnace controls off the floor', 'Adding a high-water alarm'],
          right: 1,
          why: 'Testing lowers occurrence, and the alarm lowers detection. Raising what the water would ruin makes the same flood do less harm, which is what severity measures.',
        },
      },
      {
        solve: {
          title: 'A battery backup pump',
          prompt: 'The storm outage row scores S 8, O 3, D 3. A battery backup pump is installed, so an outage rarely stops the pumping: occurrence drops to 1. What is the new RPN?',
          answer: 24,
          hints: [
            'Only occurrence changed. Severity and detection stay 8 and 3.',
            'New RPN = 8 × 1 × 3.',
          ],
          solution: 'RPN = S × O × D = 8 × 1 × 3 = 24, down from 72. Severity is unchanged: if both pumps fail, the flood is just as bad.',
          after: 'Two thirds of the risk number gone, and you know exactly which score moved and why.',
        },
      },
      {
        note: {
          prompt: 'Pick a device at home. Write one FMEA row with the cause, the failure mode and the effect kept apart.',
          example: 'Cause: lint builds up in the dryer vent. Mode: the vent clogs. Effect: the dryer overheats and could start a fire.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep the chain straight, score against written anchors, and always re-score after the fix. That is an FMEA someone can trust.' },
    ],
    recap: [
      'Each FMEA row is a chain: a cause, the failure mode it triggers, and the effect on the system and on people.',
      'Common mistakes: jumbled boxes, rows hiding several failures, every score a 5, hopeful detection, actions never re-scored.',
      'Write scoring anchors before scoring, and build the team from people who design, run and fix the thing.',
      'Most actions lower occurrence or detection. Severity falls only when the design or setting changes the effect.',
    ],
    words: [
      { term: 'cause', means: 'what starts a failure, such as wear, dirt or a wrong setting' },
      { term: 'effect', means: 'what a failure does to the system and to people' },
      { term: 'scoring anchors', means: 'written descriptions of what each score means, agreed before scoring' },
      { term: 'tamper switch', means: 'a switch that signals an alarm panel when a valve is moved from open' },
      { term: 're-score', means: 'scoring a row again after an action, to see what really changed' },
    ],
    homework: {
      deed: 'Write an eight-row FMEA of one system in your home',
      how: '1. Pick one system: a water heater, a car, a sump pump, a kitchen, a bike. 2. Write scoring anchors for S, O and D on one page first. 3. Write eight rows with the cause, mode and effect in separate columns. 4. Score them and rank by RPN, reading severity too. 5. Choose two actions, then re-score those rows. Look only; do not open gas, electrical or pressure parts — that is a licensed pro’s job. Keep the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'emgt303-6',
    title: 'Real probabilities from real data',
    minutes: 13,
    goals: [
      'Turn incident counts into rates with the right units',
      'Put an honest upper bound on a failure you have never seen',
      'Use the base rate to judge what an alarm really tells you',
    ],
    steps: [
      {
        say: 'In unit 1 I handed you the probabilities. At work nobody does. Today you get them from records, and learn the three traps that catch most people.',
        board: {
          title: 'EMGT 303 · Lesson 6: Probabilities from data',
          lines: [
            'Counts become rates: divide by exposure',
            'Zero failures is not zero chance',
            'Base rates and false alarms',
            'Mistakes to catch in your own numbers',
          ],
        },
      },
      {
        say: 'A rate is a count divided by exposure. Exposure is how much chance there was: years, operating hours, miles driven, or demands on a part.',
        board: {
          title: 'From counts to rates',
          lines: [
            'Rate = events ÷ exposure',
            '6 pump trips in 4 years = 1.5 a year',
            'Per demand: failures ÷ times it was called on',
            'Always say the unit: per year, per hour, per mile',
          ],
        },
      },
      { say: 'Raw counts mislead. Plant A had 10 injuries and plant B had 4. But A worked five times the hours, so per hour A is the safer plant.' },
      { say: 'Pick the exposure that drives the hazard. Brake wear goes with miles, mold with years, a relief valve with the times it is called on.' },
      {
        check: {
          ask: 'Crew A had 8 forklift scrapes in 20,000 hours. Crew B had 3 in 5,000 hours. Which crew had the higher rate?',
          replies: ['Crew A, with more scrapes', 'Crew B: 0.6 per 1,000 hours against 0.4', 'They are the same'],
          right: 1,
          why: 'A: 8 ÷ 20 thousand hours = 0.4 per 1,000 hours. B: 3 ÷ 5 thousand = 0.6. B had fewer scrapes but far less exposure, so its rate is higher.',
        },
      },
      { say: 'Now a hard case. A new valve has been tested 300 times with no failures. Is its failure chance zero? No. You just have not seen one yet.' },
      {
        say: 'Statisticians give a quick rule. If you see zero failures in n trials, you can say with 95% confidence the chance is below about 3 divided by n.',
        board: {
          title: 'The rule of three',
          lines: [
            'Zero failures in n trials',
            '95% upper bound on p ≈ 3 ÷ n',
            '300 tests, none failed: p below about 0.01',
            'More trials give a tighter bound, never zero',
          ],
        },
      },
      {
        solve: {
          title: 'No failures yet',
          prompt: 'A relief valve passed all 600 of its bench tests. Using the rule of three, what is the 95% upper bound on its chance of failing a single test?',
          answer: 0.005,
          tolerance: 0.0002,
          accept: ['1/200', '0.5%'],
          hints: [
            'Upper bound ≈ 3 ÷ n.',
            '3 ÷ 600 = ?',
          ],
          solution: 'Upper bound ≈ 3 ÷ 600 = 0.005, or 1 in 200. You cannot claim zero; you can claim it is very likely below 0.005 per test.',
          after: 'Report it as "below about 1 in 200", and say how many tests it rests on.',
        },
      },
      { say: 'Where do the counts come from? Maintenance logs, incident reports, insurance claims, and public databases from agencies like OSHA and the NTSB.' },
      { say: 'The third trap is the base rate: how common the thing is before any test. Ignore it and a good alarm will fool you most of the time.' },
      {
        say: 'Say a gas leak happens on 1 day in 1,000. A detector catches 99% of real leaks, but also goes off on 2% of normal days. It just went off.',
        board: {
          title: 'An alarm and its base rate',
          lines: [
            'Real leak and alarm: 0.001 × 0.99 = 0.00099',
            'No leak, false alarm: 0.999 × 0.02 = 0.01998',
            'All alarms: 0.00099 + 0.01998 = 0.02097',
            'P(leak | alarm) = 0.00099 ÷ 0.02097 ≈ 0.047',
          ],
        },
      },
      { say: 'Under 5%. So about 19 alarms in 20 are false, and people stop trusting it. That is alarm fatigue, and it is how normalization of deviance starts.' },
      { say: 'The fix is not to ignore alarms. It is to cut false alarms, so a real one stands out. Good alarm management is a whole job in big plants.' },
      {
        solve: {
          title: 'The vibration monitor',
          prompt: 'Of a plant’s motors, 2% have a bearing fault. A monitor flags 90% of faulty motors, and also flags 5% of healthy ones. A motor is flagged. What is the chance it really has a fault? Give a decimal.',
          answer: 0.27,
          tolerance: 0.01,
          accept: ['27%', '26.9%'],
          hints: [
            'Faulty and flagged: 0.02 × 0.90. Healthy and flagged: 0.98 × 0.05.',
            '0.018 ÷ (0.018 + 0.049) = ?',
          ],
          solution: 'Faulty and flagged: 0.02 × 0.90 = 0.018. Healthy and flagged: 0.98 × 0.05 = 0.049. All flags: 0.067. P(fault | flag) = 0.018 ÷ 0.067 ≈ 0.27.',
          after: 'About one flag in four is real. Still worth a look, since the look is cheap and a seized motor is not.',
        },
      },
      {
        say: 'Here is your checklist for any probability before you use it. I run it on my own work, and so should you.',
        board: {
          title: 'Check every probability',
          lines: [
            'Did I divide by exposure, with a unit?',
            'Is "never failed" really an upper bound?',
            'Did I start from the base rate?',
            'Should these chances multiply, not add?',
            'Are the events truly independent?',
          ],
        },
      },
      {
        check: {
          ask: 'Two independent hazards each have a 0.3 chance this year. What is the chance at least one happens?',
          replies: ['0.6, by adding them', '0.51: one minus 0.7 × 0.7', '0.09, by multiplying them'],
          right: 1,
          why: 'Neither happens: 0.7 × 0.7 = 0.49. At least one: 1 − 0.49 = 0.51. Adding counts the years both happen twice; multiplying gives the chance both happen.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can an alarm that catches 99% of leaks still be wrong most times it sounds?',
          look: ['base rate', 'rare', 'false alarm', 'normal days'],
          model: 'Leaks are rare, so normal days far outnumber leak days. Even a small false-alarm rate on all those normal days gives more false alarms than true ones. You have to start from the base rate.',
        },
      },
      { pause: PAUSE },
      { say: 'Rates need exposure, zero is an upper bound, and base rates come first. Those three habits will save you from most bad numbers.' },
    ],
    recap: [
      'A rate is events divided by exposure. Always give the unit, and compare rates, not raw counts.',
      'Zero failures in n trials is not zero risk. The rule of three gives a 95% upper bound of about 3 ÷ n.',
      'Start from the base rate. When the thing is rare, most alarms can be false even with a good detector.',
      'Before using a probability: check exposure, the base rate, independence, and whether to add or multiply.',
    ],
    words: [
      { term: 'exposure', means: 'how much opportunity there was for an event: hours, years, miles or demands' },
      { term: 'rate', means: 'a count of events divided by the exposure' },
      { term: 'rule of three', means: 'with zero events in n trials, the 95% upper bound on the chance is about 3 ÷ n' },
      { term: 'base rate', means: 'how common something is before any test or alarm' },
      { term: 'false alarm', means: 'an alarm when nothing is wrong' },
      { term: 'alarm fatigue', means: 'people ignoring alarms because most of them have been false' },
    ],
    homework: {
      deed: 'Turn real incident counts into rates and compare them fairly',
      how: '1. Find a public table of counts with exposure: traffic deaths by state with miles driven, or injuries by industry with hours. NHTSA and the Bureau of Labor Statistics both publish them. 2. Pick three rows and compute each rate with its unit. 3. Write one sentence on how the ranking by rate differs from the ranking by raw count. 4. Note one thing the data cannot tell you. Keep the page.',
      link: 'https://www.bls.gov/iif/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'emgt303-7',
    title: 'Bigger trees and the value of information',
    minutes: 14,
    goals: [
      'Solve a decision tree with a test you can buy before choosing',
      'Compute the expected value of perfect information',
      'Explain when buying insurance makes sense though it loses on average',
    ],
    steps: [
      {
        say: 'Last unit, every tree had one choice. Real decisions often have two: first, do I find out more? Then, what do I do? Today we price the finding out.',
        board: {
          title: 'EMGT 303 · Lesson 7: The value of information',
          lines: [
            'A choice to test, then a choice to act',
            'Expected value of perfect information',
            'Risk attitude and insurance',
            'Mistakes in bigger trees',
          ],
        },
      },
      {
        say: 'A worked case. A city water main is 70 years old. Replace it now for $200,000, or wait. If it breaks in the next five years, that costs $600,000.',
        board: {
          title: 'The old water main',
          lines: [
            'Replace now: $200,000 for sure',
            'Wait: 0.30 chance of a break, costing $600,000',
            'Wait: 0.30 × $600,000 = $180,000 expected',
            'Without more information: wait ($180,000)',
          ],
        },
      },
      { say: 'Waiting wins, narrowly. But what if we could know which pipes will break? Crews really do assess pipes with cameras and sensors inside them.' },
      {
        say: 'Imagine a perfect test. If it says "will break", you replace for $200,000. If it says "will not", you do nothing. Now fold that back.',
        board: {
          title: 'With perfect information',
          lines: [
            'Will break (0.30): replace, $200,000',
            'Will not (0.70): do nothing, $0',
            'Expected: 0.30 × $200,000 = $60,000',
            'EVPI = $180,000 − $60,000 = $120,000',
          ],
        },
      },
      { say: 'That $120,000 is the expected value of perfect information. No test is worth paying more than that. A real test is imperfect, so it is worth less.' },
      { say: 'Finding the value of an imperfect test takes one more step: how often it is right in each case. The method is the same, with more branches.' },
      {
        check: {
          ask: 'For another decision, EVPI is $20,000. A test vendor quotes $25,000 for an inspection. What should you conclude?',
          replies: ['Buy it: information is always worth having', 'Do not buy it: it costs more than even perfect information is worth', 'Buy it if it is very accurate'],
          right: 1,
          why: 'EVPI is the ceiling. Even a perfect test is worth only $20,000 here, and a real one is worth less. At $25,000 the inspection cannot pay for itself.',
        },
      },
      {
        solve: {
          title: 'Overhaul or run',
          prompt: 'Overhaul a compressor for $50,000, or run it. If run, there is a 0.4 chance it fails, costing $100,000. A perfect test would tell you whether it will fail. What is the EVPI?',
          answer: 20000,
          unit: 'dollars',
          accept: ['$20,000', '20000 dollars'],
          hints: [
            'Without info: run costs 0.4 × 100,000 = 40,000; overhaul costs 50,000. Best is 40,000.',
            'With perfect info: overhaul only when it will fail: 0.4 × 50,000 = 20,000. EVPI = 40,000 − 20,000.',
          ],
          solution: 'Best without info: run, 0.4 × $100,000 = $40,000. With perfect info: overhaul on "fail" (0.4 × $50,000) and run on "no fail" ($0) = $20,000. EVPI = $40,000 − $20,000 = $20,000.',
          after: 'So a $5,000 vibration survey could be worth it, if it is reasonably good at spotting a coming failure.',
        },
      },
      {
        lab: {
          title: 'A two-stage tree on the risk board',
          at: 0,
          intro: 'Come to the demonstration table. Hollis has chalked the water main tree with a test square in front of it. You fold it back.',
          steps: [
            {
              do: 'Read the tree from left to right',
              see: 'A first square: Test or No test. After Test, a circle for the result. After each result, a second square: Replace or Wait. Each Wait ends in a circle.',
            },
            {
              do: 'Start at the far right',
              ask: 'Which part of the tree do you solve first?',
              replies: ['The circles at the tips, then back toward the left', 'The first square, Test or No test', 'Whichever branch looks cheapest'],
              right: 0,
              why: 'You fold back from the tips. You cannot judge the test until you know what you would do after each result, and that needs the tips first.',
            },
            {
              do: 'Check a circle’s branches',
              ask: 'One circle shows break 0.30 and no break 0.60. What is wrong?',
              replies: ['The chances should add to 1, and they add to 0.90', 'Nothing: they are just estimates', 'Break should always be the larger chance'],
              right: 0,
              why: 'The branches of a circle are everything that can happen, so they must add to 1. A missing 0.10 means a branch was forgotten or a number was mistyped.',
            },
            {
              do: 'Fold back the test branch',
              see: 'Hollis fills in the numbers. With a near-perfect test at $15,000, the Test branch comes to $75,000 expected; No test stays $180,000. The test pays for itself many times over.',
            },
          ],
          record: 'In your own words: why do you solve a decision tree from right to left?',
          after: 'Every analyst folds back. You decide what you would do later before you can decide what to do now.',
        },
      },
      {
        say: 'Expected value treats a sure $1,000 and a 1% chance of $100,000 as equal. Most people and most companies do not. They are risk averse.',
        board: {
          title: 'Risk attitude and insurance',
          lines: [
            'Insurance loses money on average: premiums > payouts',
            'Yet it caps a loss you could not survive',
            'Buy it for losses that would ruin you',
            'Self-insure the small ones you can absorb',
          ],
        },
      },
      { say: 'Risk managers say the same about deductibles. Take the highest deductible you could pay tomorrow without trouble, and the premium falls.' },
      { say: 'So insuring a house is wise, though it has a negative expected value. A $40 warranty on a $60 toaster usually is not: you could just buy another.' },
      {
        check: {
          ask: 'A small firm could not survive a $2 million liability claim. Insurance costs more than the expected loss. What does sound risk management say?',
          replies: ['Skip it: expected value says it loses money', 'Buy it: it caps a loss the firm could not survive', 'Wait until a claim comes in'],
          right: 1,
          why: 'Expected value is the right tool when you can absorb the swings. When one bad outcome would end the firm, paying a little over the average to remove it is rational.',
        },
      },
      {
        say: 'Bigger trees invite bigger mistakes. These are the ones I find when I check a student’s tree, and a consultant’s too.',
        board: {
          title: 'Mistakes in bigger trees',
          lines: [
            'Folding forward instead of back',
            'Dropping a sure cost on the way back',
            'Branches at a circle not adding to 1',
            'Counting one cost twice on a path',
            'Choosing at a circle: you cannot choose chance',
          ],
        },
      },
      { say: 'A habit that catches most of them: write each tip’s total cost of its whole path. Then folding back is just averages and picks.' },
      { say: 'And keep the tree small. Five to fifteen tips is plenty. A tree no one can read in a meeting will not change anyone’s mind.' },
      {
        note: {
          prompt: 'Name a choice where you could find out more before deciding. What would perfect information be worth, roughly?',
          example: 'Used car: a $150 inspection before buying. If it might reveal a $2,000 repair, it is easily worth it.',
        },
      },
      { pause: PAUSE },
      { say: 'Price the information before you buy it, fold back carefully, and remember the ruinous loss. That is how a bigger tree gets solved.' },
    ],
    recap: [
      'A tree can have a choice to test before a choice to act. Fold it back from the tips to the first square.',
      'EVPI is the best expected cost without information minus the expected cost with perfect information. No test is worth more.',
      'Risk-averse choices, like insurance, can be wise though they lose on average: cap the losses you could not survive.',
      'Check that chances at each circle add to 1, keep every sure cost, and never count a cost twice.',
    ],
    words: [
      { term: 'EVPI', means: 'expected value of perfect information: the most a perfect test could be worth' },
      { term: 'two-stage decision', means: 'a choice to gather information, followed by a choice to act' },
      { term: 'risk averse', means: 'preferring a sure outcome to a gamble with the same average' },
      { term: 'self-insure', means: 'carry a risk yourself because you can afford the loss' },
      { term: 'path cost', means: 'the total of every cost along one route from the root to a tip' },
    ],
    homework: {
      deed: 'Price an inspection before a real purchase or repair',
      how: '1. Pick a real choice where an inspection or test is offered: a used car check, a home inspection, a second quote. 2. Draw the tree with and without the test, using honest estimates. 3. Compute the expected cost each way and the EVPI. 4. Write two sentences: is the test worth its price, and how sure are you of your chances? Keep the tree.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'emgt303-8',
    title: 'Checking your analysis before you show it',
    minutes: 13,
    goals: [
      'Run five checks on an analysis before anyone else sees it',
      'Discount future savings to today and redo a benefit-cost ratio',
      'Use risk matrices and dollar values for safety with care',
    ],
    steps: [
      {
        say: 'Last lesson of practice. Today you learn to catch your own errors, because a wrong number that reaches a manager costs your credibility.',
        board: {
          title: 'EMGT 303 · Lesson 8: Checking your analysis',
          lines: [
            'Five checks before you present',
            'Discounting: a dollar later is worth less',
            'The traps in a risk matrix',
            'Putting a dollar value on safety',
          ],
        },
      },
      {
        say: 'Here is the list I tape above my desk. Every analysis passes all five before it leaves my hands.',
        board: {
          title: 'Five checks before you present',
          lines: [
            'Units: per year, per demand, or per 10 years?',
            'Size: is this plausible next to known numbers?',
            'Chances at each circle add to 1',
            'Redo one result by a second route',
            'Swing each input: does the choice change?',
          ],
        },
      },
      { say: 'The size check catches the worst errors. If your house fire chance comes out at 1 in 5 a year, something is off: real rates are far lower.' },
      {
        check: {
          ask: 'A pump fails 0.05 per demand, at $8,000 a failure. A teammate writes the expected loss as $400 a year. Which check flags this?',
          replies: ['The units check: per demand is not per year', 'The size check: $400 is too small', 'Nothing: the arithmetic is right'],
          right: 0,
          why: '0.05 × $8,000 = $400 per DEMAND. To get a yearly figure you must multiply by how many demands a year. A unit slip like this can be off by a factor of a hundred.',
        },
      },
      {
        say: 'Now the swing check, done properly. Move each uncertain input to a low and a high value and record the result. Sort by how wide each swing is.',
        board: {
          title: 'A one-way sensitivity table',
          lines: [
            'Fire chance 0.02 to 0.08 → net benefit −$12k to +$42k',
            'Loss if it burns $0.5M to $1.3M → −$5k to +$35k',
            'Retrofit price $25k to $35k → +$10k to +$20k',
            'Widest bar on top: the "tornado" chart',
          ],
        },
      },
      { say: 'The fire chance swings widest, and it and the loss can both flip the answer. Those are worth more research. The price barely matters.' },
      {
        say: 'One fix from unit 1. In lesson 3 I ignored the time value of money. A dollar saved in year five is worth less today. Discount it to present value.',
        board: {
          title: 'Present value of a yearly saving',
          lines: [
            'PV = A × [1 − (1 + i)⁻ⁿ] ÷ i',
            'A = yearly saving, i = discount rate, n = years',
            '$5,000 a year, 5 years, 5%: factor 4.3295',
            'BCR = PV of benefits ÷ cost',
          ],
        },
      },
      {
        solve: {
          title: 'The machine guard, discounted',
          prompt: 'The $20,000 machine guard from lesson 3 avoids $5,000 of expected loss a year for 5 years. Discount at 5% a year. What is the present value of the benefit? Use PV = A × [1 − 1.05⁻⁵] ÷ 0.05.',
          answer: 21647,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$21,647', '21,647.38'],
          hints: [
            '1.05⁵ = 1.2763, so 1.05⁻⁵ = 0.7835.',
            'Factor = (1 − 0.7835) ÷ 0.05 = 4.3295. Multiply by 5,000.',
          ],
          solution: '1.05⁻⁵ = 0.78353. Factor = (1 − 0.78353) ÷ 0.05 = 4.3295. PV = 5,000 × 4.3295 = $21,647. BCR = 21,647 ÷ 20,000 = 1.08, still above 1 but thinner than the 1.25 we had.',
          after: 'Discounting rarely flips a strong case, but it can flip a thin one. Always do it.',
        },
      },
      {
        say: 'Many companies rank risks on a matrix: likelihood on one side, severity on the other, colors in the cells. Handy, but it has traps.',
        board: {
          title: 'Traps in a risk matrix',
          lines: [
            'Very different risks land in the same cell',
            'A small change can jump a risk across a color',
            'Two people rate the same risk in different cells',
            'Use it to sort, then compute the top few',
          ],
        },
      },
      { say: 'Matrices still earn their place on a wall. They get a team talking, and they show at a glance which risks nobody has looked at yet.' },
      { say: 'Risk analyst Tony Cox showed these traps in 2008. A matrix is a sorting tool. For the risks at the top, do the real numbers.' },
      { say: 'Last, the hard question. To weigh a safety measure against cost, U.S. agencies use a value of a statistical life, about $13 million at the DOT lately.' },
      { say: 'It is not the price of a person. It is what people together pay to lower risk a little. And the law sets a floor no ratio can go below.' },
      {
        check: {
          ask: 'A measure costs $3 million and is expected to prevent 0.5 deaths. With a value of a statistical life near $13 million, what does cost-benefit say?',
          replies: ['Worth doing: $6.5 million in benefit against $3 million in cost', 'Not worth it: you cannot price a life', 'It depends only on the law'],
          right: 0,
          why: '0.5 × $13 million = $6.5 million of benefit, more than twice the cost. Agencies make calls like this, while code minimums apply whatever the ratio says.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you swing each uncertain input before you present a recommendation?',
          look: ['sensitivity', 'flip', 'uncertain', 'research'],
          model: 'Swinging each input shows which numbers could flip the recommendation. If none can, you can present with confidence. If one can, you say so and spend more effort pinning that number down.',
        },
      },
      { pause: PAUSE },
      { say: 'Units, size, sums, a second route, the swing. Then discount, and use a matrix only to sort. Unit 3 takes these to real jobs.' },
    ],
    recap: [
      'Before presenting: check units, plausibility, that chances add to 1, one result by a second route, and each input’s swing.',
      'A tornado chart sorts inputs by how much they move the answer. Research the ones that can flip it.',
      'Discount future savings to present value. It can turn a thin case, like a BCR of 1.25, into 1.08.',
      'Risk matrices sort, they do not decide. A statistical life value weighs safety against cost, above the legal floor.',
    ],
    words: [
      { term: 'sensitivity analysis', means: 'moving each uncertain input to see how much the result changes' },
      { term: 'tornado chart', means: 'a bar chart of each input’s swing, widest on top' },
      { term: 'present value', means: 'what a future amount is worth today, after discounting' },
      { term: 'discount rate', means: 'the yearly rate used to shrink future money to today’s value' },
      { term: 'risk matrix', means: 'a grid of likelihood against severity used to sort risks' },
      { term: 'value of a statistical life', means: 'what society pays to prevent one expected death, used to weigh safety measures' },
    ],
    homework: {
      deed: 'Check one of your earlier analyses with the five checks',
      how: '1. Take your FMEA or decision tree from an earlier homework. 2. Run the five checks: units, size, sums to 1, a second route, the swing. 3. Build a small sensitivity table for three inputs and mark which could flip the answer. 4. If there are yearly savings, discount them at 5%. 5. Write what you fixed. Keep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'emgt303-9',
    title: 'A hazard review for a refrigeration plant',
    minutes: 14,
    goals: [
      'Explain when U.S. law requires a process hazard analysis',
      'Run a HAZOP node with guide words and record what you find',
      'Check a scenario against a target with layers of protection',
    ],
    steps: [
      {
        say: 'Unit 3: on the job. Each lesson is a case like one you could be handed. Today a client calls: a cold-storage warehouse that runs on ammonia.',
        board: {
          title: 'EMGT 303 · Lesson 9: A hazard review for a client',
          lines: [
            'The client: a cold-storage warehouse',
            'The law: OSHA process safety management',
            'The method: HAZOP guide words',
            'The check: layers of protection (LOPA)',
            'The result: a table of recommendations',
          ],
        },
      },
      { say: 'Ammonia is a common, efficient refrigerant in big cold stores and food plants. It is also toxic: a large release can kill people nearby.' },
      {
        say: 'In the U.S., a site with more than 10,000 pounds of ammonia in a process falls under OSHA’s Process Safety Management rule, 29 CFR 1910.119.',
        board: {
          title: 'Process safety management, in brief',
          lines: [
            'Covers highly hazardous chemicals above a threshold',
            'Ammonia: more than 10,000 lb in a process',
            'Requires a process hazard analysis (PHA)',
            'Redo the PHA at least every five years',
            'Resolve the team’s recommendations promptly',
          ],
        },
      },
      { say: 'The EPA’s Risk Management Program covers many of the same sites. Smaller systems still owe workers a safe workplace under OSHA’s general duty clause.' },
      { say: 'The rule lets you choose the method: what-if, checklist, HAZOP, FMEA, fault tree. For pipes, tanks and valves, HAZOP is the usual choice.' },
      {
        say: 'HAZOP walks the piping drawing one section at a time, called a node. For each, the team pairs guide words with what flows through it.',
        board: {
          title: 'HAZOP guide words',
          lines: [
            'No / none: no flow at all',
            'More: more flow, pressure or temperature',
            'Less: less of any of those',
            'Reverse: flow the wrong way',
            'Other than: the wrong material, or air or water in it',
          ],
        },
      },
      { say: 'For each pairing, say "More pressure", the team asks: what could cause it, what would happen, what protects us now, and do we need more?' },
      {
        lab: {
          title: 'A HAZOP node on the propane line',
          at: 1,
          intro: 'Come to the burn table. Hollis has the drawing of its propane line. We will treat it as one node and walk the guide words.',
          steps: [
            {
              do: 'Read the node on the drawing',
              see: 'Cylinder, regulator, a manual shutoff, a solenoid valve that closes if the flame goes out, then the burner. The design pressure of the hose is written on the drawing.',
            },
            {
              do: 'Apply "More pressure"',
              ask: 'What could cause more pressure than the hose was designed for?',
              replies: ['The regulator fails open, sending cylinder pressure down the hose', 'The burner flame is too small', 'The exhaust fan is running'],
              right: 0,
              why: 'A regulator that fails open passes full cylinder pressure to a hose built for far less. That is a real cause, and the team then asks what protects against it.',
            },
            {
              do: 'Apply "Reverse flow"',
              see: 'Hollis notes the cylinder is always at higher pressure than the burner, so gas cannot flow back. The team writes "no credible cause" and moves on. That is a real HAZOP answer too.',
            },
            {
              do: 'Apply "No flow" while the burner is lit',
              ask: 'The flame goes out but gas keeps flowing. What safeguard is on the drawing?',
              replies: ['The solenoid valve that shuts when the flame is lost', 'The manual shutoff, if someone remembers', 'The cylinder’s paint'],
              right: 0,
              why: 'A flame-failure valve closes by itself. The manual shutoff depends on a person noticing, so it counts for less, and many teams count it as no layer at all.',
            },
            {
              do: 'Write the recommendation',
              see: 'The row reads: "More pressure — regulator fails open — hose bursts, fire. Safeguard: none on the line. Recommend: a relief valve after the regulator. Owner: Hollis. Due: 30 days."',
            },
          ],
          record: 'In your own words: what four questions does a HAZOP team ask for each guide word?',
          after: 'Cause, consequence, safeguards, and whether we need more. That is a HAZOP row, and you just wrote one.',
        },
      },
      {
        check: {
          ask: 'A HAZOP team applies "Other than" to a line that should carry dry ammonia. Which finding fits that guide word?',
          replies: ['Water gets into the line during maintenance', 'The pump runs at twice its normal speed', 'The line is shut by a closed valve'],
          right: 0,
          why: '"Other than" asks about the wrong material in the line. Water in ammonia is a real worry. Twice the speed is "More", and a closed valve gives "No flow".',
        },
      },
      {
        say: 'Are the safeguards enough? Teams use layer of protection analysis, LOPA: how often a cause happens, times the failure chance of each layer.',
        board: {
          title: 'Layers of protection (LOPA)',
          lines: [
            'Start: how often the cause happens, per year',
            'Each independent layer: chance it fails on demand',
            'Result = start × each layer’s failure chance',
            'Compare with the company’s target frequency',
            'A layer counts only if it is independent and tested',
          ],
        },
      },
      { say: 'Typical figures: a control loop failing, about 0.1 a year. An operator answering an alarm, failure chance about 0.1. A relief valve, about 0.01.' },
      {
        solve: {
          title: 'A LOPA scenario',
          prompt: 'A level control fails about 0.1 times a year, overfilling a vessel. Layers: a high-level alarm with operator response (fails 0.1 of the time) and a relief valve (fails 0.01). How often per year does the overfill get past both?',
          answer: 0.0001,
          tolerance: 0.000005,
          unit: 'per year',
          accept: ['1/10000', '1 in 10000'],
          hints: [
            'Multiply the starting frequency by each layer’s failure chance.',
            '0.1 × 0.1 × 0.01 = ?',
          ],
          solution: '0.1 × 0.1 × 0.01 = 0.0001 per year, about once in 10,000 years. If the company’s target for this outcome is 0.00001, the team needs one more layer of about 0.1.',
          after: 'Now you can say how much more protection is needed, not just that some is.',
        },
      },
      {
        check: {
          ask: 'The scenario comes out at 0.0001 a year, and the target is 0.00001. Which added layer would close the gap, if it is independent?',
          replies: ['An automatic shutoff that fails 1 time in 10', 'A second alarm on the same sensor', 'A sign saying "Do not overfill"'],
          right: 0,
          why: 'A layer with a failure chance of 0.1 cuts 0.0001 to 0.00001. A second alarm on the same sensor is not independent, and a sign does not count as a layer at all.',
        },
      },
      { say: 'The ethics are plain. The facilitator works for the truth, not for the schedule. If the client wants a recommendation dropped, it stays in the record.' },
      { say: 'The deliverable is a report with a table: each scenario, its safeguards, each recommendation with an owner and a due date, and how it will be closed.' },
      {
        say: 'Then you tell the client. Lead with the few findings that matter most, in plain words, and say what happens if they wait.',
        board: {
          title: 'Telling the client',
          lines: [
            'Top three findings first, in plain words',
            'Each with an owner, a date and a cost range',
            'What the law requires versus what we advise',
            'The full table attached for the engineers',
          ],
        },
      },
      {
        note: {
          prompt: 'Pick a pipe or hose you know, like a garden hose or a gas grill line. Apply "More", "No" and "Reverse". What could cause each?',
          example: 'Grill: No flow — empty tank or kinked hose. More — regulator fails. Reverse — not likely on a grill.',
        },
      },
      { pause: PAUSE },
      { say: 'Law, method, numbers, report. That is how a hazard review for a client gets done, and it is real work engineers are paid for every day.' },
    ],
    recap: [
      'In the U.S., OSHA’s PSM rule requires a process hazard analysis above a threshold, like 10,000 lb of ammonia, redone every five years.',
      'A HAZOP walks each node of a drawing with guide words: no, more, less, reverse, other than.',
      'LOPA multiplies a cause’s frequency by each independent layer’s failure chance and compares the result with a target.',
      'The report lists recommendations with owners and dates. The facilitator keeps every finding in the record.',
    ],
    words: [
      { term: 'PSM', means: 'OSHA’s Process Safety Management rule for highly hazardous chemicals' },
      { term: 'PHA', means: 'process hazard analysis: a team study of what could go wrong in a process' },
      { term: 'HAZOP', means: 'hazard and operability study: a drawing walked node by node with guide words' },
      { term: 'guide word', means: 'a word like "more" or "reverse" that prompts a HAZOP team to imagine a deviation' },
      { term: 'node', means: 'one section of a piping drawing studied at a time' },
      { term: 'LOPA', means: 'layer of protection analysis: a frequency multiplied by each layer’s failure chance' },
    ],
    homework: {
      deed: 'Run a mini HAZOP on one line in your home and write the table',
      how: '1. Pick a line you can see without opening anything: a garden hose, the water to a washing machine, a gas grill hose. 2. Sketch it from source to end. 3. Apply five guide words: no, more, less, reverse, other than. 4. For each, write a cause, the consequence, the safeguard now, and a recommendation. 5. Do not open gas or water fittings; a leak or a gas smell is a call for the utility or a licensed pro. Keep the table.',
      link: 'https://www.osha.gov/process-safety-management',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'emgt303-10',
    title: 'Fault trees for a hospital’s backup power',
    minutes: 14,
    goals: [
      'Build a fault tree with AND and OR gates from a top event down',
      'Compute the top event’s chance from its basic events',
      'Show a manager the same risk as a bow-tie diagram',
    ],
    steps: [
      {
        say: 'Today’s case: a hospital asks you how likely it is that the lights and ventilators lose power in an outage. You answer with a fault tree.',
        board: {
          title: 'EMGT 303 · Lesson 10: Fault trees',
          lines: [
            'The client: a hospital’s emergency power',
            'Top event at the top, causes below',
            'OR gates add up; AND gates multiply',
            'The bow-tie, for people who are not engineers',
          ],
        },
      },
      { say: 'Hospitals in the U.S. follow NFPA 99 and NFPA 110. Life-safety loads must get emergency power within 10 seconds of losing the utility.' },
      { say: 'NFPA 110 also requires the generators to be run under load every month. Many failures are found in a test that way, not on the night it matters.' },
      {
        say: 'A fault tree starts with one bad outcome at the top. Below it you draw its causes, joined by gates, down to basic events you can count.',
        board: {
          title: 'Fault tree gates',
          lines: [
            'OR gate: any one input causes the output',
            'OR: P = 1 − (1 − a)(1 − b)(1 − c)',
            'AND gate: all inputs must happen together',
            'AND: P = a × b × c, if independent',
            'Small chances: OR is close to a + b + c',
          ],
        },
      },
      {
        say: 'Our top event: no emergency power within 10 seconds of a utility outage. Under it, an OR gate: the generator, the transfer switch, or the fuel.',
        board: {
          title: 'The hospital’s fault tree (per outage)',
          lines: [
            'Top: no emergency power in 10 s (OR gate)',
            'Generator fails to start: 0.02',
            'Transfer switch fails to transfer: 0.005',
            'Fuel unavailable or contaminated: 0.001',
          ],
        },
      },
      {
        solve: {
          title: 'The top event',
          prompt: 'Using the OR gate, what is the chance of no emergency power on a given outage? Inputs: 0.02, 0.005 and 0.001. Use P = 1 − (1 − a)(1 − b)(1 − c). Give three decimal places.',
          answer: 0.026,
          tolerance: 0.0005,
          accept: ['2.6%'],
          hints: [
            'Chance all three are fine: 0.98 × 0.995 × 0.999.',
            '0.98 × 0.995 = 0.9751; × 0.999 = 0.9741. Subtract from 1.',
          ],
          solution: 'All fine: 0.98 × 0.995 × 0.999 = 0.9741. Top event: 1 − 0.9741 = 0.0259, about 0.026. Adding the three gives 0.026 too, because they are small.',
          after: 'About 1 outage in 40 would find no backup power. For a hospital that is far too high, so we go on.',
        },
      },
      { say: 'Most hospitals have two generators: an AND gate, both must fail. If each had its own separate system, 0.026 × 0.026 would be about 0.0007.' },
      {
        check: {
          ask: 'Two generators share one fuel tank and one transfer switch. Why is 0.026 × 0.026 too hopeful?',
          replies: ['Shared parts can fail both at once, a common cause', 'Generators never fail in pairs', 'The AND gate should add, not multiply'],
          right: 0,
          why: 'The shared tank and switch sit above the AND gate. Draw them as their own OR inputs to the top event, or the tree will promise far more safety than the hospital has.',
        },
      },
      {
        lab: {
          title: 'Why sprinklers fail: a fault tree',
          at: 2,
          intro: 'Come to the sprinkler rig. Amara has a top event for us: the sprinklers fail to control a fire. Help her build the tree beneath it.',
          steps: [
            {
              do: 'Write the top event',
              see: 'Amara chalks it on the rig’s board: "Sprinklers fail to control a fire in the room." Below it she draws an OR gate.',
            },
            {
              do: 'Name the first branch',
              ask: 'Which cause shows up most in real fires where sprinklers did not operate?',
              replies: ['The system had been shut off', 'Too many heads opened at once', 'The pipes were the wrong color'],
              right: 0,
              why: 'NFPA’s studies of U.S. fires find that a system shut off is the leading reason sprinklers fail to operate. It is why valves are locked and monitored.',
            },
            {
              do: 'Add an AND gate',
              see: 'Under "Valve closed and nobody knows" Amara draws an AND gate: the valve is closed AND the tamper alarm fails. Both must happen for that branch.',
            },
            {
              do: 'Count the gate',
              ask: 'Valve left closed: 0.01 a year. Tamper alarm fails: 0.05. Independent. Chance of the AND branch?',
              replies: ['0.0005', '0.06', '0.05'],
              right: 0,
              why: 'AND multiplies: 0.01 × 0.05 = 0.0005. Adding would be an OR gate. The monitored switch cut this branch by a factor of twenty.',
            },
          ],
          record: 'In your own words: when do you use an AND gate instead of an OR gate?',
          after: 'Good. An AND gate is where a safeguard lives: the failure has to beat it too.',
        },
      },
      { say: 'Fault trees work downward from one event. FMEA works upward from each part. Real projects use both, and each catches what the other misses.' },
      {
        say: 'Managers and boards rarely read fault trees. Show them a bow-tie: causes on the left, the event in the knot, consequences on the right.',
        board: {
          title: 'The bow-tie',
          lines: [
            'Left: threats that could cause the event',
            'Barriers on the left: stop it happening',
            'The knot: the event itself (power lost)',
            'Barriers on the right: limit the harm',
            'Right: consequences (patients harmed)',
          ],
        },
      },
      { say: 'On the right side of our bow-tie: ventilators with batteries, staff drills for hand ventilation, and a plan to move patients. Each limits the harm.' },
      {
        check: {
          ask: 'On a bow-tie for lost hospital power, where does "monthly generator test under load" belong?',
          replies: ['On the right, as a barrier that limits harm', 'On the left, as a barrier that stops the event', 'In the knot, as the event itself'],
          right: 1,
          why: 'The test finds a generator that would not start, before an outage. That stops the event happening, so it is a barrier on the left, between threat and event.',
        },
      },
      { say: 'Fault tree software exists, but a clear drawing and a spreadsheet are fine for most jobs. What matters is that every basic event has a source.' },
      { say: 'Your deliverable: the tree, a table of basic events with sources, the top-event chance, the weak points, and the bow-tie for the board.' },
      {
        explain: {
          ask: 'In your own words: how do OR gates and AND gates change the chance of the top event?',
          look: ['any', 'all', 'add', 'multiply', 'independent'],
          model: 'Under an OR gate any one input is enough, so the chances roughly add and the top gets likelier. Under an AND gate all inputs must happen, so the chances multiply and it gets rarer, if the inputs are independent.',
        },
      },
      { pause: PAUSE },
      { say: 'Top event, gates, basic events, then a bow-tie for the people who decide. Next time: turning a risk into a budget request.' },
    ],
    recap: [
      'A fault tree starts from one top event and works down through gates to basic events with known chances.',
      'OR gates: any input causes the output, so chances roughly add. AND gates: all must happen, so they multiply.',
      'Shared parts above an AND gate are common causes. Draw them as their own inputs.',
      'A bow-tie shows threats, left-side barriers, the event, right-side barriers and consequences, for non-engineers.',
    ],
    words: [
      { term: 'fault tree', means: 'a diagram from one top event down to the basic events that could cause it' },
      { term: 'top event', means: 'the one bad outcome a fault tree studies' },
      { term: 'OR gate', means: 'a gate whose output happens if any one input happens' },
      { term: 'AND gate', means: 'a gate whose output happens only if all inputs happen' },
      { term: 'basic event', means: 'a failure at the bottom of a tree, with a chance you can look up or count' },
      { term: 'bow-tie', means: 'a diagram of threats, barriers, the event, more barriers and consequences' },
    ],
    homework: {
      deed: 'Draw a fault tree and a bow-tie for a real outage you rely on',
      how: '1. Pick a top event in your life: no internet before a deadline, phone dead in an emergency, missed alarm before an exam. 2. Draw the fault tree with at least one OR and one AND gate. 3. Put a rough yearly chance on each basic event and compute the top. 4. Redraw it as a bow-tie with two barriers on each side. 5. Name the cheapest barrier to add. Keep both drawings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'emgt303-11',
    title: 'The risk register and the business case',
    minutes: 14,
    goals: [
      'Keep a risk register a team will really use',
      'Choose between avoid, reduce, transfer and accept for a risk',
      'Write a short recommendation email a manager can act on',
    ],
    steps: [
      {
        say: 'Today’s request comes from a manager by email: "Do we really need to spend $80,000 on the new fire doors? Give me a yes or no by Friday."',
        board: {
          title: 'EMGT 303 · Lesson 11: The business case',
          lines: [
            'The tool: a risk register (a spreadsheet)',
            'Four responses: avoid, reduce, transfer, accept',
            'Insurance and deductibles',
            'Your duty to the public',
            'The answer: a short email',
          ],
        },
      },
      { say: 'First, find where the risk lives. Most firms keep a risk register: one spreadsheet, a row a risk, kept up to date and read at regular meetings.' },
      {
        say: 'A good register has these columns. The owner is the most important one, because a risk nobody owns is a risk nobody manages.',
        board: {
          title: 'Risk register columns',
          lines: [
            'ID · risk · cause · consequence',
            'Likelihood · impact · score',
            'Response · actions · owner',
            'Due date · status · last reviewed',
          ],
        },
      },
      { say: 'Write a risk as cause, event, effect: "Because the stair doors do not close by themselves, smoke may enter the stair, trapping people above the fire."' },
      {
        check: {
          ask: 'Which register entry is written well?',
          replies: ['"Fire risk."', '"Because the boiler has no low-water cutoff, it may overheat and start a fire."', '"Boiler bad, fix soon."'],
          right: 1,
          why: 'It names the cause, the event and the effect, so anyone can see what to fix and why. "Fire risk" names a topic, not a risk.',
        },
      },
      {
        say: 'For each risk, you choose a response. There are four, and every risk gets one, even if the answer is to accept it.',
        board: {
          title: 'Four responses to a risk',
          lines: [
            'Avoid: stop doing the risky thing',
            'Reduce: lower the chance or the harm',
            'Transfer: insurance, a contract, a warranty',
            'Accept: live with it, watch it, plan for it',
          ],
        },
      },
      { say: 'Transfer moves the money, not the hazard. Insurance pays for the fire; it does not stop the smoke reaching the stair.' },
      { say: 'So life safety can never be transferred. No insurance policy makes smoke safe to breathe.' },
      { say: 'Back to the doors. Self-closing fire doors on stairs are required by code in many buildings. If code requires them, it is not a cost-benefit choice.' },
      {
        say: 'And above every budget sits the engineer’s first duty. The NSPE Code of Ethics opens with it.',
        board: {
          title: 'The engineer’s first duty',
          lines: [
            '"Hold paramount the safety, health, and',
            'welfare of the public." (NSPE Code, Canon 1)',
            'If overruled on safety: tell your employer,',
            'and the proper authority if needed',
          ],
        },
      },
      {
        check: {
          ask: 'Your manager asks you to call a code-required repair "optional" in your report, to save money. What do you do?',
          replies: ['Write it as optional; it is the manager’s call', 'Keep it as required, explain why, and offer cheaper ways to comply', 'Leave the item out of the report'],
          right: 1,
          why: 'You cannot misstate a code requirement. You can help find a cheaper way to meet it. Engineers who change findings under pressure can lose their licenses, and people get hurt.',
        },
      },
      { say: 'Where there is a real choice, money decides. A common one is a deductible: a lower premium in exchange for paying more yourself when you claim.' },
      {
        solve: {
          title: 'Which deductible?',
          prompt: 'Raising a building’s deductible from $5,000 to $10,000 saves $1,200 a year in premium. The chance of a claim in a year is 0.10. By expected cost, how much does the higher deductible save per year?',
          answer: 700,
          unit: 'dollars a year',
          accept: ['$700'],
          hints: [
            'The higher deductible costs you an extra $5,000, but only in a year with a claim.',
            'Expected extra cost = 0.10 × 5,000 = 500. Saving = 1,200 − 500.',
          ],
          solution: 'Extra out of pocket in a claim year: $5,000. Expected: 0.10 × 5,000 = $500 a year. Premium saved: $1,200. Net expected saving: 1,200 − 500 = $700 a year, if the firm can pay $10,000 when it happens.',
          after: 'Take the higher deductible only if paying it in a bad year would not hurt. That is the risk-averse check from lesson 7.',
        },
      },
      {
        say: 'Now answer the manager. Busy people read the first two lines. So put the answer first, then the reason, the cost, and what you need from them.',
        board: {
          title: 'A recommendation email',
          lines: [
            'Line 1: the answer ("Yes, we need the doors.")',
            'Why: code, risk, or the numbers',
            'Cost and any cheaper option',
            'What you need from them, and by when',
          ],
        },
      },
      {
        code: {
          title: 'The email about the fire doors',
          kind: 'write',
          prompt: 'Write the email to your manager, Dana. Put the recommendation first. Say why (the code and the risk), give the cost and one cheaper option if any, and ask for a decision by a date. 60 to 160 words.',
          starter: 'Hi Dana,\n\nI looked into the doors.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Says what you recommend', uses: 'recommend', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Names the code or the risk', uses: '\\bcode\\b|\\brisk\\b', flags: 'i' },
            { name: 'Asks for a decision', uses: 'decision|approve|approval|sign off', flags: 'i' },
          ],
          hints: [
            'Start with one sentence that answers her question: yes or no.',
            'Then two or three sentences: the code says what, the risk is what, the cost is how much.',
            'End with what you need: "Can you approve this by Thursday so we can order?"',
          ],
          solution: 'Hi Dana,\n\nI recommend we replace the stair doors now. The fire code requires self-closing fire doors on these stairs, so this is not optional, and today smoke could fill the stair and trap people on the upper floors.\n\nThe quote is $80,000 for twelve doors. A cheaper option is to fit closers and new seals to the six doors that are still sound, which brings it to about $52,000. I have asked the fire marshal to confirm that option meets the code.\n\nCan you give me a decision by Thursday so we can order before the inspection next month?\n\nThanks,\nSam',
          review: 'Is the answer in the first sentence? Is the reason the code and the risk, stated plainly? Is there a real cost and an honest cheaper option? Is there a clear ask with a date?',
          after: 'That email gets a decision. Answer first, reason, cost, ask. It works for every manager you will ever have.',
        },
      },
      {
        note: {
          prompt: 'Write one risk from your own life as a register row: cause, event, effect, owner, response.',
          example: 'Because my laptop is not backed up, a drop could lose my thesis. Owner: me. Response: reduce, with a weekly cloud backup.',
        },
      },
      { pause: PAUSE },
      { say: 'Register the risk, pick a response, respect the code, and answer in the first line. That is how risk work turns into a decision.' },
    ],
    recap: [
      'A risk register is a spreadsheet of risks with a cause, event and effect, a score, a response and an owner for each.',
      'The four responses are avoid, reduce, transfer and accept. Transfer moves money, not the hazard.',
      'Code requirements are not optional, and the engineer’s first duty is the public’s safety (NSPE Canon 1).',
      'A recommendation email puts the answer first, then the reason, the cost, and the decision you need by a date.',
    ],
    words: [
      { term: 'risk register', means: 'a running list of risks with scores, responses and owners' },
      { term: 'risk owner', means: 'the one person responsible for watching and managing a risk' },
      { term: 'risk transfer', means: 'moving the financial cost of a risk to another party, such as an insurer' },
      { term: 'risk acceptance', means: 'choosing to live with a risk on purpose, and watching it' },
      { term: 'deductible', means: 'the part of a loss you pay yourself before insurance pays' },
      { term: 'NSPE Code', means: 'the National Society of Professional Engineers’ Code of Ethics' },
    ],
    homework: {
      deed: 'Start a ten-row risk register for a real team, job or household',
      how: '1. Pick a real group: your household, a club, a job you hold (ask first and leave out anything private). 2. In a spreadsheet, make the columns from the lesson. 3. Write ten risks as cause, event, effect. 4. Score each, pick a response, name an owner. 5. Write a three-line email to the group: the top risk and one action. Send it if they want it, or keep it as a draft.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'emgt303-12',
    title: 'Investigating an incident and reporting it',
    minutes: 14,
    goals: [
      'Run an incident investigation from timeline to root causes',
      'Write corrective actions that fix the system, with owners and dates',
      'Know what OSHA requires you to report, and compute an injury rate',
    ],
    steps: [
      {
        say: 'Last case of the unit. Monday morning a call comes: a small fire overnight in a warehouse’s battery charging area. Nobody hurt. You lead the inquiry.',
        board: {
          title: 'EMGT 303 · Lesson 12: Investigating an incident',
          lines: [
            'Secure, preserve, then gather facts',
            'A timeline before any theory',
            'Causes: five whys and a fishbone',
            'Actions that fix the system',
            'Reports: OSHA, and your own write-up',
          ],
        },
      },
      { say: 'First: make the scene safe and keep it as it is. Photos before anything moves.' },
      { say: 'Fire investigators in the U.S. work to NFPA 921, the guide for fire and explosion investigations. Its method is the scientific method.' },
      { say: 'Then the facts: who was there, what they saw, logs, footage, maintenance records. Talk to people soon, apart, and say you are not looking for blame.' },
      {
        say: 'Build a timeline before any theory. Theories made early bend the facts to fit.',
        board: {
          title: 'The timeline',
          lines: [
            '18:40 Last shift plugs six battery packs in',
            '22:10 Camera: smoke from pack 4’s charger shelf',
            '22:13 Smoke alarm; monitoring calls the fire dept.',
            '22:24 Fire dept. arrives; fire out by 22:35',
            'Found: pack 4 dented; a charger not the maker’s',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the burn pattern',
          at: 1,
          intro: 'Come to the burn table. Hollis rebuilt the charging shelf from the photos and burned it this morning. Read it like an investigator.',
          steps: [
            {
              do: 'Look at the wall behind the shelf',
              see: 'A V-shaped char mark on the wall, narrow at the bottom and wide at the top. Its low point sits right behind the fourth charger.',
            },
            {
              do: 'Judge the origin',
              ask: 'What does the bottom of the V most likely show?',
              replies: ['Near where the fire started', 'Where the fire ended', 'Where the firefighters stood'],
              right: 0,
              why: 'Fire burns up and out, so a V pattern often points down toward its origin. Investigators treat it as one clue to test against the others, not proof alone.',
            },
            {
              do: 'Compare the chargers',
              see: 'Five chargers carry the maker’s label and a test lab mark. The fourth is a cheaper charger bought online, with no listing mark at all.',
            },
            {
              do: 'Test the hypothesis',
              ask: 'Your theory is the unlisted charger overcharged a dented pack. What should you do next?',
              replies: ['Check the evidence against it, and look for anything that does not fit', 'Write the report: the cause is found', 'Blame the worker who bought the charger'],
              right: 0,
              why: 'NFPA 921 uses the scientific method: form a hypothesis, then test it against all the evidence. A theory that survives that test is one you can stand behind.',
            },
          ],
          record: 'In your own words: why build the timeline before you choose a cause?',
          after: 'That is careful work. A good investigator tries to prove herself wrong before she writes anything down.',
        },
      },
      {
        say: 'Now dig to causes. Ask why, again and again. A fishbone diagram makes the team look in every direction, not just at the person nearest the fire.',
        board: {
          title: 'Fishbone: where causes hide',
          lines: [
            'Equipment: an unlisted charger, a dented pack',
            'Methods: no rule for damaged batteries',
            'People: nobody trained to spot a damaged pack',
            'Place: chargers on a wooden shelf, near boxes',
            'Management: buying not checked for listings',
          ],
        },
      },
      {
        check: {
          ask: 'Which corrective action fixes the system, not just the moment?',
          replies: ['Tell the worker to be more careful', 'Buy only listed chargers, check packs first, and charge in a fire-rated area', 'Throw away pack 4'],
          right: 1,
          why: 'Being careful and throwing away one pack leave every other cause in place. Rules for buying, a check before charging and a safer place fix the system, high on the hierarchy.',
        },
      },
      { say: 'Write every corrective action with one owner, a due date and a way to check it was done. Then go back in 90 days and check it is still being done.' },
      {
        say: 'Know your legal duties. In the U.S., OSHA requires an employer to report serious events quickly, by phone, online or in person.',
        board: {
          title: 'OSHA reporting (29 CFR 1904.39)',
          lines: [
            'A work-related death: within 8 hours',
            'In-patient hospitalization: within 24 hours',
            'An amputation or loss of an eye: within 24 hours',
            'Recordable injuries go on the OSHA 300 log',
          ],
        },
      },
      { say: 'Our fire hurt no one, so nothing goes to OSHA. But it goes in your own near-miss records, and the insurer and fire department may want a copy.' },
      {
        say: 'Firms track injuries with a rate called TRIR: recordable cases times 200,000, divided by hours worked. The 200,000 is 100 people working a full year.',
        board: {
          title: 'Total recordable incident rate',
          lines: [
            'TRIR = recordables × 200,000 ÷ hours worked',
            '200,000 = 100 workers × 40 h × 50 weeks',
            'A lagging measure: it counts harm done',
            'Pair it with leading ones: near misses, audits',
          ],
        },
      },
      {
        solve: {
          title: 'The warehouse’s injury rate',
          prompt: 'The warehouse had 3 recordable injuries last year, with 240,000 hours worked. What is its TRIR?',
          answer: 2.5,
          tolerance: 0.01,
          hints: [
            'TRIR = recordables × 200,000 ÷ hours.',
            '3 × 200,000 = 600,000. Divide by 240,000.',
          ],
          solution: 'TRIR = 3 × 200,000 ÷ 240,000 = 600,000 ÷ 240,000 = 2.5 recordable injuries per 100 full-time workers a year.',
          after: 'Compare it with the Bureau of Labor Statistics rate for warehousing to see where they stand.',
        },
      },
      { say: 'The write-up is short and blameless: what happened, the timeline, the causes, the actions with owners, and what others can learn.' },
      { say: 'Share the lessons widely. The next warehouse down the road charges the same batteries, and a lesson kept in a drawer protects no one.' },
      {
        check: {
          ask: 'Six weeks later the manager asks to close the report. One action, moving the chargers, is not done. What do you advise?',
          replies: ['Close it; most actions are done', 'Keep it open until the action is done and checked', 'Delete the open action'],
          right: 1,
          why: 'Open actions are how the same fire happens twice. The report stays open until each action is done and verified, or a better action replaces it on the record.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do investigators look past the person nearest the event for causes?',
          look: ['system', 'latent', 'why', 'again'],
          model: 'The person nearest the event is usually the last link, not the cause. Asking why again and again leads to latent conditions in the system, like buying rules or training. Fixing those stops the next event, whoever is there.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 is done. You can now review a plant, build a tree, make a business case and lead an investigation. Next unit, you do a project of your own.' },
    ],
    recap: [
      'Secure and preserve the scene, gather facts, and build a timeline before choosing a cause. Test the cause against all the evidence.',
      'Find system causes with five whys and a fishbone. Write actions with owners, dates and a check that they stay done.',
      'In the U.S., OSHA requires a death reported within 8 hours, and a hospitalization, amputation or eye loss within 24.',
      'TRIR = recordables × 200,000 ÷ hours. It lags; pair it with leading measures like near-miss reports.',
    ],
    words: [
      { term: 'root cause', means: 'a cause in the system which, if fixed, stops the event happening again' },
      { term: 'fishbone diagram', means: 'a diagram that sorts possible causes by category, such as equipment and methods' },
      { term: 'corrective action', means: 'a change made to stop an event happening again, with an owner and a date' },
      { term: 'NFPA 921', means: 'the guide for fire and explosion investigations, used by investigators in the U.S.' },
      { term: 'OSHA 300 log', means: 'the U.S. employer’s log of recordable work injuries and illnesses' },
      { term: 'TRIR', means: 'total recordable incident rate: recordables per 200,000 hours worked' },
    ],
    homework: {
      deed: 'Read a CSB investigation and write a one-page summary',
      how: '1. Open the U.S. Chemical Safety Board’s site and pick one investigation with a video. 2. Watch it and skim the report. 3. On one page, write the timeline in five lines, three root causes (at least one a latent condition), and three corrective actions they recommended. 4. Add one lesson you could use in a place you know. Keep the page.',
      link: 'https://www.csb.gov/investigations/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'emgt303-13',
    title: 'Your project: planning a real risk assessment',
    minutes: 13,
    goals: [
      'Choose a real system and the decision your assessment will inform',
      'Set the scope, the people to involve and where your numbers will come from',
      'Write a one-paragraph scope statement and a two-week schedule',
    ],
    steps: [
      {
        say: 'For four lessons you do one real risk assessment, start to finish, and keep it. Today you plan it. Most failed studies fail here, in a vague plan.',
        board: {
          title: 'EMGT 303 · Your Project: Plan It',
          lines: [
            '13 Plan: system, decision, scope, sources',
            '14 Do: hazard walk, register, FMEA',
            '15 Check and improve: re-score, tree, review',
            '16 Finish and show: memo, talk, résumé line',
          ],
        },
      },
      { say: 'Choose something real that you have the right to look at: your home, your car, a club event you help run, or your workplace with your manager’s yes.' },
      { say: 'Good choices can be walked in an hour and have five or more real hazards. A whole hospital is too big. A toaster is too small.' },
      {
        say: 'Start with the decision. A risk study that does not inform a choice is a list. Write the question your study will answer, in one line.',
        board: {
          title: 'Start with the decision',
          lines: [
            'Weak: "Look at the risks in my apartment."',
            'Strong: "Which three fixes, under $300, cut',
            'the most risk in my apartment this year?"',
            'A budget, a time frame, a choice to make',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question is strongest?',
          replies: ['"Study safety at the club."', '"Which two changes, under $200, most cut the risk of injury at the club’s spring 5K?"', '"Is the club dangerous?"'],
          right: 1,
          why: 'It names the system, a budget, a time and a decision. The others cannot be finished, because nothing says when the study is done or what it is for.',
        },
      },
      {
        say: 'Next, the scope: what is in and what is out. Write it down, or your study will grow until it never ends.',
        board: {
          title: 'Scope and sources',
          lines: [
            'In: the rooms, parts or steps you will study',
            'Out: what you will not, and why',
            'People: who uses it, who fixes it, who decides',
            'Sources: manuals, records, public data, your eyes',
          ],
        },
      },
      { say: 'Ask the people. A roommate, a parent, the club’s organizer or a coworker knows what has nearly gone wrong.' },
      { say: 'Ask them two things: what has nearly gone wrong here, and what worries you most? One short talk is worth an hour of guessing.' },
      { say: 'For numbers, use public data. The U.S. Fire Administration, NFPA, the CPSC and NHTSA publish rates for homes, products and roads. Note each source.' },
      {
        solve: {
          title: 'A base rate for your home',
          prompt: 'Suppose about 340,000 home fires a year are reported among about 130 million U.S. households. What is the yearly chance of a reported fire for one household? Give a decimal to two significant figures.',
          answer: 0.0026,
          tolerance: 0.0001,
          accept: ['0.26%', '1/380'],
          hints: [
            'Chance per household = fires ÷ households.',
            '340,000 ÷ 130,000,000 = ?',
          ],
          solution: '340,000 ÷ 130,000,000 = 0.0026 a year, about 1 in 380. Use it as a starting point, then adjust up or down for what you see in your own home.',
          after: 'That is a base rate. Start from it, as you learned in lesson 6, and adjust with what your walk finds.',
        },
      },
      { say: 'Safety for the project: look, ask and write. Do not open gas, electrical or pressure parts. If you find something dangerous, tell the owner today.' },
      {
        check: {
          ask: 'You want to assess the risks at your part-time job’s loading dock. What do you do first?',
          replies: ['Ask your manager’s permission and agree what you may look at', 'Go in after hours and photograph everything', 'Open the electrical panel to check the breakers'],
          right: 0,
          why: 'It is not your property, so you need permission and agreed limits. And panels are for licensed electricians. A study done without leave helps no one and can cost you the job.',
        },
      },
      { say: 'And keep private things private. Leave names, addresses and anything personal out of anything you will show to others.' },
      {
        say: 'Last, a short schedule. Two weeks is plenty, a step a few days apart. Put each step on your calendar now.',
        board: {
          title: 'A two-week schedule',
          lines: [
            'Days 1–2: plan and talk to two people',
            'Days 3–6: hazard walk, register, FMEA',
            'Days 7–10: re-score, tree, a reviewer',
            'Days 11–14: memo, talk, résumé line',
          ],
        },
      },
      {
        code: {
          title: 'Your scope statement',
          kind: 'write',
          prompt: 'Write a scope statement for your project: the system, the decision question, what is in and what is out, who you will talk to, and where your numbers will come from. 70 to 170 words.',
          starter: 'My project is about safety.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'States the question or decision', uses: 'question|decide|decision|which', flags: 'i' },
            { name: 'Says what is out of scope', uses: '\\bout of scope\\b|\\bnot include\\b|\\bleave out\\b|\\bexclude', flags: 'i' },
            { name: 'Names a source for the numbers', uses: 'data|source|records|manual|NFPA|CPSC|NHTSA|Fire Administration', flags: 'i' },
          ],
          hints: [
            'Begin with the system and the question: "I will assess … to decide which …"',
            'Then two sentences on what is in and what you will leave out.',
            'Finish with the people you will ask and the sources you will use.',
          ],
          solution: 'I will assess the fire and injury risks in my shared apartment to decide which three fixes, costing under $300 in total, cut the most risk this year. In scope are the kitchen, the two bedrooms, the hallway and our exit route down the stairs. I will leave out the building’s own systems, such as the boiler and the sprinklers, because the landlord manages them; I will report anything I notice there to the landlord. I will talk to my two roommates and the building manager about what has nearly gone wrong. For numbers, I will use U.S. Fire Administration and NFPA data on home fires, the product manuals for our appliances, and what I see on my walk.',
          review: 'Is there a clear decision with a budget and a time? Are the boundaries stated, including what is left out and why? Are real people and real data sources named?',
          after: 'That is a scope a manager would sign. Keep it on the first page of your project file.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a risk study start from a decision, not from a list of hazards?',
          look: ['decision', 'budget', 'finish', 'choice'],
          model: 'A decision tells you what the study is for, how deep to go and when it is done. Without one, the list of hazards grows forever and nobody acts. With a budget and a date, the study ends in a choice someone can make.',
        },
      },
      { pause: PAUSE },
      { say: 'Choose it, frame the decision, draw the boundary, name your sources, and set the dates. Then go and do the first step in real life.' },
    ],
    recap: [
      'Pick a real system you have the right to look at: small enough to walk, big enough to have five or more hazards.',
      'Start from a decision with a budget and a time frame. A study with no decision is only a list.',
      'Write the scope, the people to ask and the sources for your numbers, starting from public base rates.',
      'Look, ask and write only. Report anything dangerous to the owner at once. Set a two-week schedule.',
    ],
    words: [
      { term: 'scope', means: 'what a study includes and what it leaves out' },
      { term: 'decision question', means: 'the one choice a study is meant to inform' },
      { term: 'stakeholder', means: 'a person who uses, fixes, pays for or decides about the system' },
      { term: 'data source', means: 'where a number comes from, written down so others can check it' },
    ],
    homework: {
      deed: 'Write your project plan and talk to two people who know the system',
      how: '1. Choose your system and get the owner’s okay if it is not yours. 2. Write the decision question with a budget and a time. 3. Write your scope statement: in, out, people, sources. 4. Ask two people what has nearly gone wrong, and take notes. 5. Find one public base rate and note its source. 6. Put the two-week schedule on your calendar. Save it all as Project Plan.',
      link: 'https://www.usfa.fema.gov/statistics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'emgt303-14',
    title: 'Your project: the hazard walk and the register',
    minutes: 14,
    goals: [
      'Walk your system with a checklist and record what you find',
      'Fill a risk register and an FMEA for the top items',
      'Compute the expected loss of your biggest risks',
    ],
    steps: [
      {
        say: 'Today you do the work. You walk the system, fill the register and score the top rows. Bring your plan, a phone for photos, and a notebook.',
        board: {
          title: 'EMGT 303 · Your Project: Do It',
          lines: [
            'Walk it with a checklist, and photograph',
            'Write every hazard as cause, event, effect',
            'Score, then FMEA the top five',
            'Expected loss for the top two',
          ],
        },
      },
      { say: 'Walk slowly and in an order: room by room, or step by step through the event. Look up, look down, look behind things. Photograph what you write.' },
      { say: 'If your project is an event, walk it in time order instead: setting up, people arriving, the event itself, leaving, packing away.' },
      {
        say: 'If your project is a home, here are facts to check against. They come from NFPA and the U.S. Fire Administration, and they are worth knowing anyway.',
        board: {
          title: 'Home checks that matter most',
          lines: [
            'Smoke alarms: each bedroom, outside sleeping areas,',
            'every level; test monthly; replace at 10 years',
            'CO alarms near sleeping areas, if any fuel burns',
            'Space heaters: 3 feet from anything that burns',
            'Two ways out of every room, clear at night',
          ],
        },
      },
      {
        lab: {
          title: 'A practice walk of a mock kitchen',
          at: 1,
          intro: 'Come to the burn table. Hollis has dressed it as a small apartment kitchen. Walk it as you will walk your own system tonight.',
          steps: [
            {
              do: 'Walk the kitchen left to right',
              see: 'A pan on the stove, a dish towel hung on the oven handle, a smoke alarm on the ceiling with its cover off and no battery, a toaster under a cabinet, a fire extinguisher behind the trash can.',
            },
            {
              do: 'Pick the most severe finding',
              ask: 'Which finding would make a kitchen fire most likely to hurt someone?',
              replies: ['The smoke alarm with no battery', 'The toaster under a cabinet', 'The towel on the oven handle'],
              right: 0,
              why: 'All three matter, but a dead alarm removes the warning that gets people out. NFPA data show about three in five U.S. home fire deaths happen in homes with no working smoke alarm.',
            },
            {
              do: 'Write the towel as a register row',
              see: 'Hollis reads yours back: "Because towels hang on the oven handle near the burners, one may catch fire while cooking, spreading to the cabinets."',
            },
            {
              do: 'Choose the extinguisher’s fix',
              ask: 'The extinguisher is behind the trash can. Which fix is strongest?',
              replies: ['Mount it near the exit, in plain sight, and learn how to use it', 'Leave it; at least there is one', 'Buy a second one for the same spot'],
              right: 0,
              why: 'An extinguisher you cannot reach in seconds is not a layer. Near the exit, you can use it with your way out behind you, and leave if the fire grows.',
            },
          ],
          record: 'In your own words: what did you notice only because you walked slowly and in order?',
          after: 'Now do the same at home. You will find more than you expect, and most of it costs little to fix.',
        },
      },
      {
        say: 'Back in your register, write every hazard as cause, event, effect, as in lesson 11. Fifteen to twenty-five rows is normal for a home or a small event.',
        board: {
          title: 'From the walk to the register',
          lines: [
            'One row a hazard: cause, event, effect',
            'A photo named by its row number',
            'Likelihood and impact on your written scale',
            'Sort; the top five go into an FMEA',
          ],
        },
      },
      { say: 'Do not merge rows to save time. A towel and a grease pan are two causes of a kitchen fire, and they want two different fixes.' },
      { say: 'Score each on your likelihood and impact scale, then sort. Take the top five into an FMEA with severity, occurrence and detection, as in lesson 5.' },
      {
        check: {
          ask: 'Your top FMEA row is the dead smoke alarm: S 9, O 5, D 8. Why is detection so high?',
          replies: ['Nothing tells you the alarm is dead until it fails to sound', 'Fires are hard to see', 'Detection is always scored high'],
          right: 0,
          why: 'A missing battery gives no sign by itself, so the failure goes unnoticed. A monthly test, or a sealed 10-year alarm that chirps when it fails, brings it down.',
        },
      },
      {
        say: 'For your top two risks, put a dollar figure on them. Expected loss is probability times consequence, adjusted from your base rate.',
        board: {
          title: 'Expected loss for your top risks',
          lines: [
            'Start from a public base rate',
            'Adjust for what your walk found',
            'Consequence: repair, replacement, time off',
            'Expected loss = probability × consequence',
            'Write each assumption next to its number',
          ],
        },
      },
      {
        solve: {
          title: 'The kitchen’s expected loss',
          prompt: 'Your walk found a dead alarm and towels near the stove, so you raise the kitchen fire chance to 0.004 a year. A fire would cost about $25,000 in damage and moving out. What is the expected annual loss?',
          answer: 100,
          unit: 'dollars a year',
          accept: ['$100'],
          hints: [
            'Expected loss = probability × consequence.',
            '0.004 × 25,000 = ?',
          ],
          solution: 'Expected loss = 0.004 × $25,000 = $100 a year. The money is small; the real reason to act is the severity, a risk to life, which a $20 alarm and moving the towels largely remove.',
          after: 'Money alone undersells a risk to life. Your memo will say both.',
        },
      },
      { say: 'Do not fix anything dangerous yourself while you study it. Write it down, tell the owner, and leave gas, wiring and structure to licensed pros.' },
      { say: 'But do fix the simple things at once: a battery, a towel moved, a cord out of a walkway. A study is not a reason to leave a hazard in place.' },
      {
        check: {
          ask: 'On your walk you smell gas near the stove. What do you do?',
          replies: ['Note it and score it later', 'Leave the building, then call the gas utility or 911 from outside', 'Look for the leak with a lighter'],
          right: 1,
          why: 'A gas smell is an emergency, not a register row. Do not switch anything on or off. Leave, then call from outside. Write it up afterward.',
        },
      },
      { say: 'Keep your evidence: photos named by row, your notes from the two people you asked, and the sources for every number. Lesson 15 checks all of it.' },
      {
        note: {
          prompt: 'After your walk: which hazard surprised you most, and why had nobody noticed it?',
          example: 'The space heater sat a foot from the curtains. It had been there all winter, so nobody saw it any more.',
        },
      },
      { pause: PAUSE },
      { say: 'Walk, write, score, and put money on the top two. Fix the easy things now. Next lesson we try to break your numbers.' },
    ],
    recap: [
      'Walk the system slowly and in order, photograph what you find, and write each hazard as cause, event, effect.',
      'Score every row, sort, and take the top five into an FMEA. Compute expected loss for the top two, assumptions written beside.',
      'For homes: smoke alarms in every bedroom and on every level, tested monthly and replaced at 10 years; heaters 3 feet clear.',
      'Fix simple things at once; report dangerous ones and leave them to pros. A gas smell means leave and call from outside.',
    ],
    words: [
      { term: 'hazard walk', means: 'a slow, ordered walk through a system to find and record hazards' },
      { term: 'checklist', means: 'a written list of things to look for, so a walk misses less' },
      { term: 'evidence', means: 'photos, notes and sources that let someone else check your findings' },
      { term: 'assumption', means: 'a number or belief you used without proof, written down so it can be tested' },
    ],
    homework: {
      deed: 'Do your hazard walk and fill your register and top-five FMEA',
      how: '1. Walk your system with a checklist and your phone, slowly and in order. 2. Write 15 to 25 register rows as cause, event, effect, with photos. 3. Score them and sort. 4. Do an FMEA of the top five. 5. Compute the expected loss of the top two, assumptions beside each. 6. Fix the simple things (a battery, a moved cord) and tell the owner about anything dangerous. Save it all.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'emgt303-15',
    title: 'Your project: checking and improving the study',
    minutes: 13,
    goals: [
      'Have another person review your register and FMEA',
      'Choose a fix for your top risk with a decision tree and a break-even',
      'Re-score the residual risk and record what changed',
    ],
    steps: [
      {
        say: 'You have a register and numbers. Today you try to break them, before anyone else does. Then you pick the fixes and show what they buy.',
        board: {
          title: 'EMGT 303 · Your Project: Check and Improve',
          lines: [
            'Run the five checks from lesson 8',
            'A second pair of eyes',
            'A tree and a break-even for the top risk',
            'Residual risk: score again after the fix',
          ],
        },
      },
      { say: 'Start with the five checks: units, size, chances adding to 1, one result by a second route, and the swing of each uncertain input.' },
      {
        say: 'Then ask someone else to read it. Give them the register and one question. A reviewer with a clear job finds far more.',
        board: {
          title: 'Asking for a review',
          lines: [
            '"What hazard did I miss?"',
            '"Which score do you disagree with, and why?"',
            '"Is anything here dangerous right now?"',
            'Thank them, and write down what changed',
          ],
        },
      },
      { say: 'Pick a reviewer who knows the place: the roommate who cooks, the club’s veteran, the coworker on the night shift. Fresh eyes from inside see the most.' },
      {
        check: {
          ask: 'Your reviewer says your FMEA scores every detection as 3. What is the most likely problem?',
          replies: ['Detection was scored by habit, not by the real checks in place', 'Detection should always be 3', 'The reviewer does not understand FMEA'],
          right: 0,
          why: 'Identical scores are the "everything is a 5" mistake from lesson 5. Ask, row by row, what would actually warn you, and score that.',
        },
      },
      {
        say: 'Now choose a fix for your top risk. Draw a small tree: do nothing, or the fix. Fold it back, and find the break-even chance.',
        board: {
          title: 'A tree for the top risk',
          lines: [
            'Do nothing: p × loss',
            'Fix: cost + p × smaller loss',
            'Break-even: cost = p × (loss − smaller loss)',
            'Is your p above or below it?',
          ],
        },
      },
      {
        solve: {
          title: 'The break-even for a basement fix',
          prompt: 'A $400 fix (a backup sump pump and a high-water alarm) cuts the loss from a basement flood from $12,000 to $2,000. At what yearly chance of a flood does the fix exactly pay for itself in one year?',
          answer: 0.04,
          tolerance: 0.001,
          accept: ['4%', '1/25'],
          hints: [
            'Set the two costs equal: 400 + p × 2,000 = p × 12,000.',
            '400 = p × 10,000, so p = ?',
          ],
          solution: '400 + 2,000p = 12,000p, so 400 = 10,000p and p = 0.04. Above a 4% yearly chance the fix pays within a year; the fix lasts years, so it pays at lower chances too.',
          after: 'Now you only need to judge whether a flood is likelier than 1 in 25 a year. Your base rate and your walk can tell you.',
        },
      },
      { say: 'A fix lasts years, so spread its cost over its life, or discount the yearly benefit as in lesson 8. A five-year life makes the break-even far lower.' },
      { say: 'Then swing your flood chance, as in lesson 8. If the answer holds across the range you believe, recommend the fix with confidence.' },
      {
        lab: {
          title: 'Re-scoring on the risk board',
          at: 0,
          intro: 'Come to the demonstration table. Hollis has chalked a student’s top three FMEA rows on the risk board. Re-score them after the fixes.',
          steps: [
            {
              do: 'Read the three rows',
              see: 'Dead smoke alarm: S 9, O 5, D 8 = 360. Towel by the burners: S 7, O 4, D 5 = 140. Blocked back door: S 8, O 2, D 6 = 96.',
            },
            {
              do: 'Fix the alarm',
              ask: 'A sealed 10-year alarm goes in, tested monthly. Which scores change?',
              replies: ['Occurrence and detection drop; severity stays', 'Only severity drops', 'Nothing changes until there is a fire'],
              right: 0,
              why: 'A sealed alarm is far less likely to go dead, and a monthly test or its chirp shows if it does. The harm of a fire with no warning is the same, so S stays 9.',
            },
            {
              do: 'Re-score the alarm row',
              see: 'Hollis writes S 9, O 1, D 2 = 18, down from 360. He circles the 9 and writes "still read severity first" beside it.',
            },
            {
              do: 'Look at what is left',
              ask: 'After all three fixes, which row should now get attention first?',
              replies: ['The one with the highest severity that still has a real chance', 'The one with the lowest RPN', 'None: the study is finished'],
              right: 0,
              why: 'Residual risk never reaches zero. Read severity first, then the chance that remains. That is the row to watch, and perhaps fix next.',
            },
          ],
          record: 'In your own words: what is residual risk, and why do we write it down?',
          after: 'Writing the residual risk keeps everyone honest about what the fix bought, and what it did not.',
        },
      },
      {
        say: 'Record every change in a short log: what changed, why, and who suggested it. It shows a reader that your study was tested, not just written.',
        board: {
          title: 'The change log',
          lines: [
            'Date · what changed · why · on whose advice',
            'Row 4: O 3 → 5, roommate says the pan flared twice',
            'Row 9 added: icy back step, from the reviewer',
            'Row 2: accepted, owner me, review in March',
          ],
        },
      },
      { say: 'Notice the first entry: a number went UP. A good review often makes a risk look worse. That is the review working, not failing.' },
      {
        check: {
          ask: 'After your fixes, the register shows a risk you decided to accept. What should the row say?',
          replies: ['Accepted, with the reason, the owner and when it will be looked at again', 'Nothing: delete the row', 'Fixed'],
          right: 0,
          why: 'Acceptance is a decision, and decisions are written down with a reason, an owner and a review date. Deleting the row hides the risk; calling it fixed is untrue.',
        },
      },
      { say: 'Your fixes should climb the hierarchy of controls where they can: remove or swap the hazard before you lean on a rule or a reminder.' },
      { say: 'If your reviewer found something dangerous, the study waits. Tell the owner today and help get it fixed by someone qualified. Then carry on.' },
      {
        explain: {
          ask: 'In your own words: why does a fix usually lower occurrence or detection but leave severity where it was?',
          look: ['effect', 'chance', 'warning', 'design'],
          model: 'Most fixes make the failure less likely or easier to notice, so occurrence or detection drops. If the failure still happens, the harm is just as bad, so severity stays. Only a change to the design or the setting changes the effect itself.',
        },
      },
      { pause: PAUSE },
      { say: 'Checked, reviewed, decided, re-scored and logged. Your study is now one you can defend. Next time you write it up and show it.' },
    ],
    recap: [
      'Run the five checks, then have someone who knows the place review it with clear questions.',
      'For the top risk, draw a do-nothing-or-fix tree and find the break-even chance; spread the cost over the fix’s life.',
      'Re-score after each fix. Residual risk never reaches zero; read severity first, and record accepted risks with an owner.',
      'Keep a change log. If a reviewer finds danger, tell the owner today before the study goes on.',
    ],
    words: [
      { term: 'residual risk', means: 'the risk that remains after a fix is in place' },
      { term: 'peer review', means: 'another person checking your work against clear questions' },
      { term: 'change log', means: 'a short record of what changed in a study, why and on whose advice' },
      { term: 'review date', means: 'when an accepted or fixed risk will next be looked at' },
    ],
    homework: {
      deed: 'Get your study reviewed, choose your fixes and re-score them',
      how: '1. Run the five checks on your register and FMEA. 2. Ask one person who knows the system to review it with the three questions, and note their answers. 3. Draw a tree for your top risk and find the break-even chance. 4. Choose up to three fixes within your budget; do the safe, simple ones. 5. Re-score those rows and write the residual risk. 6. Keep a change log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'emgt303-16',
    title: 'Your project: the risk memo and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page risk memo the decision-maker can act on',
      'Present the study in three minutes and name it honestly on a résumé',
      'Choose a next step for learning risk and reliability work',
    ],
    steps: [
      {
        say: 'Last lesson. A study in a folder protects no one. Today you write the one page that gets the fixes done, and learn to talk about what you did.',
        board: {
          title: 'EMGT 303 · Your Project: Finish and Show',
          lines: [
            'A one-page risk memo',
            'A three-minute talk',
            'A résumé line and an interview story',
            'Where to go next',
          ],
        },
      },
      {
        say: 'The memo has the shape of the email in lesson 11, longer. The decision-maker reads the top third, so put everything they need there.',
        board: {
          title: 'The one-page risk memo',
          lines: [
            'Recommendation: the fixes, their cost, by when',
            'Why: the top risks, severity first, then money',
            'What it buys: risk before and after',
            'What remains: residual and accepted risks',
            'Method and sources: one short paragraph',
          ],
        },
      },
      { say: 'Show before and after side by side: the top rows, their scores, and expected loss. One small table says more than a page of prose.' },
      {
        solve: {
          title: 'What the fixes bought',
          prompt: 'Your top risks had a combined expected loss of $1,800 a year before the fixes and $450 a year after. By what percent did the fixes cut expected loss?',
          answer: 75,
          unit: 'percent',
          accept: ['75%'],
          hints: [
            'Reduction = before − after, then divide by before.',
            '(1,800 − 450) ÷ 1,800 = ?',
          ],
          solution: 'Reduction = 1,800 − 450 = $1,350. 1,350 ÷ 1,800 = 0.75, a 75% cut in expected loss. Say the severity side too: the life-safety rows are the reason to act.',
          after: 'A number like that belongs in the memo’s first lines, and on your résumé.',
        },
      },
      { say: 'Be honest about uncertainty. Say which numbers are estimates and how far they could move. A reader trusts a study that names its own weak spots.' },
      {
        check: {
          ask: 'Your break-even showed one fix pays only if your flood estimate is right, and you are unsure of it. What does the memo say?',
          replies: ['Hide the doubt so the recommendation looks strong', 'State the doubt, the break-even, and why you still recommend it or not', 'Drop that fix from the memo'],
          right: 1,
          why: 'The break-even lets the reader judge for themselves. Stating the doubt plainly, with your reasoning, is what makes the rest of the memo believable.',
        },
      },
      {
        say: 'Then a three-minute talk. One slide or none. Say the question, what you found, what you recommend, and what you need from them.',
        board: {
          title: 'A three-minute talk',
          lines: [
            '30 s: the question and why it matters',
            '90 s: the top three findings, worst first',
            '45 s: the fixes, the cost, what they buy',
            '15 s: the decision you need, and by when',
          ],
        },
      },
      { say: 'Give the memo or the talk to the person who decides: your landlord, the club’s board, your manager, your family. That is when the project is done.' },
      {
        say: 'Now name it on a résumé. A strong line says what you did, with which methods, and what changed. Use real numbers, and nothing you cannot explain.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Weak: "Did a safety project."',
            'Strong: "Led a risk assessment of a 40-runner',
            'club 5K (FMEA, decision tree); 3 fixes cut',
            'expected loss 75% and were adopted by the board."',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, the result. Then say what you would do differently.' },
      { say: 'Interviewers listen hardest for that last part. It shows you learn from your own work, which is the whole point of a safety culture.' },
      {
        code: {
          title: 'Your résumé line and story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short paragraph you could say in an interview: the situation, what you did, the result, and what you would do differently. 60 to 150 words in all, in two paragraphs.',
          starter: 'Did a risk project.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 3] },
            { name: 'Names a method you used', uses: 'FMEA|fault tree|decision tree|risk register|HAZOP|expected loss|break-even', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what you would do differently', uses: 'differently|next time|would have|I would', flags: 'i' },
          ],
          hints: [
            'Line: a strong verb (Led, Assessed), the system, the methods, the result with a number.',
            'Story: one sentence each for the situation, what you did, and the result.',
            'End with one honest thing you would change, like starting the interviews sooner.',
          ],
          solution: 'Assessed fire and injury risks in a three-person apartment using a risk register, FMEA and a decision tree; three fixes under $250 cut expected loss by 75%.\n\nOur apartment had never been checked, and two of us cook late. I walked it room by room, wrote 22 risks, scored the top five and found our only smoke alarm was dead. I priced the fixes with a break-even, and my roommates agreed to all three. Next time I would talk to the building manager in the first week, not the last, because he knew of two near misses I had missed.',
          review: 'Does the résumé line have a verb, the system, the methods and a number? Is the story short and real? Is the "differently" honest and specific?',
          after: 'That line and that story are yours to keep. Practice saying the story aloud until it takes under a minute.',
        },
      },
      {
        say: 'Where next? Risk and reliability work is a real career, in engineering, safety, insurance and project management. A few next steps.',
        board: {
          title: 'Where to go next',
          lines: [
            'Read: Leveson, Engineering a Safer World (free)',
            'Read: Dekker, The Field Guide to Understanding Human Error',
            'Certify: ASQ Certified Reliability Engineer; BCSP ASP/CSP',
            'Certify: PMI Risk Management Professional (PMI-RMP)',
            'Watch: U.S. Chemical Safety Board videos',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer is best?',
          replies: ['"I did a safety thing at home."', 'The situation, the methods, a real number, and what you would change', 'A list of every hazard you found'],
          right: 1,
          why: 'A short story with methods and a result shows you can do the work, and an honest change shows you learn. A list of hazards is detail they did not ask for.',
        },
      },
      { say: 'Most certificates ask for years of work first. Start with the reading and the videos now, and keep doing small studies like this one.' },
      {
        note: {
          prompt: 'Write the one thing from this class you will use first, at work or at home, and when.',
          example: 'Before my next project kickoff I will start a risk register with owners, and review it every two weeks.',
        },
      },
      { pause: PAUSE },
      { say: 'That is EMGT 303. You can find hazards, put numbers on them, choose well, and help a team learn. Use it. Someone safer will never know to thank you.' },
    ],
    recap: [
      'A one-page risk memo puts the recommendation, cost and date first, then the top risks, before and after, and what remains.',
      'Name your uncertainties and break-evens plainly; a study that admits its weak spots is trusted.',
      'Give a three-minute talk to the decision-maker, and name the project on a résumé with methods and a real number.',
      'Next steps: Leveson and Dekker, the CSB’s videos, and later ASQ CRE, BCSP or PMI-RMP certification.',
    ],
    words: [
      { term: 'risk memo', means: 'a one-page summary of a risk study that leads with the recommendation' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'CRE', means: 'Certified Reliability Engineer, a certification from ASQ' },
      { term: 'PMI-RMP', means: 'the Project Management Institute’s Risk Management Professional certification' },
    ],
    homework: {
      deed: 'Write your one-page risk memo and give it to the decision-maker',
      how: '1. Write the memo: recommendation and cost first, the top risks with severity, a before-and-after table, what remains, and one paragraph on method and sources. 2. Practice a three-minute talk once aloud. 3. Give the memo or the talk to the person who decides, and note what they say. 4. Write your résumé line and interview story. 5. Pick one next step and put it on your calendar. Keep it all in one folder.',
      link: 'https://direct.mit.edu/books/oa-monograph/2908/Engineering-a-Safer-WorldSystems-Thinking-Applied',
    },
  },

];

export const EXAM = [
  {
    ask: 'A pressure vessel holds steam at high pressure. A reviewer calls the steam a hazard and a cracked weld the failure mode. What is the risk?',
    replies: ['The steam itself', 'How likely a burst is and how bad it would be', 'The cracked weld itself', 'The cost of the vessel'],
    right: 1,
    why: 'The steam is the source of harm, the crack is the way the part fails, and risk is the likelihood and severity of the harm. A single thing is not a risk.',
  },
  {
    ask: 'A failure mode scores severity 7, occurrence 3 and detection 5. What is its RPN?',
    replies: ['15', '35', '21', '105'],
    right: 3,
    why: 'RPN = S × O × D = 7 × 3 × 5 = 105. Adding gives 15; multiplying only two of the three gives 21 or 35.',
  },
  {
    ask: 'A dam is built to a standard with a 2% chance of being overtopped in any year. About how likely is at least one overtopping in 10 years?',
    replies: ['About 18%', 'About 20%, since 2% × 10 is exact', 'About 2%', 'About 98%'],
    right: 0,
    why: '1 − 0.98¹⁰ = 1 − 0.817 = 0.18. Simply multiplying gives 20% and overstates it a little, because the chances of overtopping in different years overlap.',
  },
  {
    ask: 'A plant has a 0.004 chance a year of a chemical release that would cost $750,000. What is its expected annual loss?',
    replies: ['$300', '$187,500', '$3,000', '$750,000'],
    right: 2,
    why: 'Expected loss = probability × consequence = 0.004 × 750,000 = $3,000 a year.',
  },
  {
    ask: 'Two independent pumps each work 90% of the time, and either one is enough. What is the chance the system works?',
    replies: ['0.81', '0.99', '0.90', '0.95'],
    right: 1,
    why: 'Both fail: 0.1 × 0.1 = 0.01, so at least one works 0.99. The 0.81 is for pumps in series, where both are needed. This assumes independence, so check for shared power.',
  },
  {
    ask: 'Do nothing: 0.1 chance of a $40,000 loss. Fix it: $5,000 now, then the chance drops to 0.02. Which has the lower expected cost?',
    replies: ['Fixing it: it cuts the chance from 0.1 to 0.02', 'They tie at $5,000', 'Neither: expected costs cannot be compared', 'Doing nothing: $4,000 against $5,800 for fixing'],
    right: 3,
    why: 'Do nothing costs 0.1 × 40,000 = $4,000. Fixing costs 5,000 + 0.02 × 40,000 = $5,800. On these numbers doing nothing wins, unless the loss is bigger or likelier.',
  },
  {
    ask: 'A $60,000 safety upgrade avoids $90,000 of expected loss over its life. What is true?',
    replies: ['BCR is 0.67, so skip it', 'The net benefit is $150,000', 'The BCR is 1.5 and the net benefit is $30,000', 'BCR is 1.5, but net benefit is $90,000'],
    right: 2,
    why: 'BCR = 90,000 ÷ 60,000 = 1.5. Net benefit = 90,000 − 60,000 = $30,000. A BCR above 1 means it pays on these numbers.',
  },
  {
    ask: 'Why do accident investigators look hard for latent conditions?',
    replies: ['They cause only small accidents', 'They are the easiest to find in a log', 'They are quiet weaknesses that can weaken several defenses at once', 'They only affect operators at the front line'],
    right: 2,
    why: 'Latent conditions, such as understaffing or poor design, sit in the system and can line up the holes in many layers at the same time. Fixing them fixes many failures.',
  },
  {
    ask: 'A refinery has leaked slightly from the same valve for two years with no accident, and nobody reports it any more. This is best described as...',
    replies: ['Good safety, since nothing has happened', 'A near miss that was reported well', 'An active failure by a technician', 'Normalization of deviance'],
    right: 3,
    why: 'A deviation that has caused no harm has become routine. The lack of an accident reflects luck or margin, not safety. Challenger followed that same pattern.',
  },
  {
    ask: 'A plant had zero near-miss reports last year. A new manager asks what this likely means.',
    replies: ['Reports are probably being held back, so ask why', 'The plant is perfectly safe', 'The reporting form is too long', 'Near misses never happen at well-run plants'],
    right: 0,
    why: 'Real plants have near misses. Zero reports usually means people fear blame or see no point in reporting. A healthy culture sees many reports and acts on them.',
  },
  {
    ask: 'An FMEA row reads: "Float tangled in cord — switch stuck off — basement floods." A high-water alarm is added. Which score should drop?',
    replies: ['Detection: the alarm warns before the harm', 'Severity: the flood will be smaller', 'Occurrence: the float will tangle less', 'None: an alarm changes no score'],
    right: 0,
    why: 'The alarm does not stop the switch sticking or make a flood less harmful. It makes the failure far likelier to be noticed in time, so detection drops.',
  },
  {
    ask: 'A new pump design has passed 1,500 starts with no failure. What is a fair 95% upper bound on its chance of failing to start, by the rule of three?',
    replies: ['Zero, since it never failed', 'About 0.002', 'About 0.02', 'About 0.0002'],
    right: 1,
    why: 'Rule of three: 3 ÷ 1,500 = 0.002. Zero failures seen is not zero risk; you can only say the chance is very likely below about 1 in 500.',
  },
  {
    ask: 'A rare fault affects 1% of machines. A test catches 95% of faults and flags 10% of healthy machines. About what share of flagged machines truly have the fault?',
    replies: ['About 95%', 'About 50%', 'About 9%', 'About 1%'],
    right: 2,
    why: 'True flags: 0.01 × 0.95 = 0.0095. False flags: 0.99 × 0.10 = 0.099. 0.0095 ÷ 0.1085 ≈ 0.09. With a low base rate most flags are false.',
  },
  {
    ask: 'Without more information the best option costs $90,000 expected. With perfect information it would cost $55,000 expected. A survey is quoted at $40,000. What follows?',
    replies: ['Buy it: information always pays', 'Buy it if it is fast', 'EVPI is $55,000, so buy it', 'EVPI is $35,000, so the $40,000 survey cannot pay off'],
    right: 3,
    why: 'EVPI = 90,000 − 55,000 = $35,000, the most even a perfect survey could be worth. A real survey is worth less, so at $40,000 it cannot pay for itself.',
  },
  {
    ask: 'A safety upgrade saves $10,000 a year for 5 years and costs $45,000. Ignoring discounting, the BCR is 1.11. What happens when you discount at 5% (factor 4.33)?',
    replies: ['The BCR falls to about 0.96, so it no longer pays on these numbers', 'The BCR rises to about 1.25', 'Nothing: discounting never changes a BCR', 'The BCR becomes exactly 1'],
    right: 0,
    why: 'PV of benefits = 10,000 × 4.33 = $43,300. BCR = 43,300 ÷ 45,000 ≈ 0.96. Discounting can flip a thin case, which is why you always do it.',
  },
  {
    ask: 'In a HAZOP, the team applies a guide word and records "water enters the ammonia line during maintenance". Which guide word was it?',
    replies: ['More', 'Other than', 'Reverse', 'Less'],
    right: 1,
    why: '"Other than" asks about the wrong material in the line. More and less are about amount, pressure or temperature; reverse is about flow direction.',
  },
  {
    ask: 'In a fault tree, the top event needs the generator to fail AND the battery backup to fail. Each fails 0.05 per demand, independently. What is the top event’s chance?',
    replies: ['0.10', '0.05', '0.0025', '0.0975'],
    right: 2,
    why: 'An AND gate multiplies: 0.05 × 0.05 = 0.0025. Adding gives 0.10, and 0.0975 is an OR gate. If they share a part, the true chance is higher.',
  },
  {
    ask: 'A firm buys property insurance for a warehouse. Which risk response is this, and what does it leave in place?',
    replies: ['Avoid; it removes the hazard', 'Accept; it changes nothing', 'Reduce; it lowers the chance of fire', 'Transfer; the fire hazard and the danger to people remain'],
    right: 3,
    why: 'Insurance transfers the financial loss to the insurer. The chance of a fire and the danger to people are unchanged, so life safety must still be handled directly.',
  },
  {
    ask: 'In the U.S., a worker is admitted to a hospital as an in-patient after a work injury. How soon must the employer report it to OSHA?',
    replies: ['Within 24 hours', 'Within 8 hours', 'Within 30 days', 'Only on the yearly OSHA 300 log'],
    right: 0,
    why: 'Under 29 CFR 1904.39, an in-patient hospitalization, an amputation or loss of an eye is reported within 24 hours; a work-related death within 8 hours.',
  },
  {
    ask: 'After fixes, your top FMEA row drops from RPN 360 to 18, but its severity is still 9. What should your risk memo say?',
    replies: ['The risk is gone, so leave it out', 'It is much less likely and better watched, but if it happens it is still severe', 'Severity should have been lowered to match', 'RPN 18 means it can be ignored'],
    right: 1,
    why: 'Residual risk never reaches zero. The fix cut the chance and improved detection, but the outcome would be just as bad, so the memo names it and keeps watching it.',
  },
];
