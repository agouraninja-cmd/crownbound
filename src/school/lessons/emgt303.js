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
];
