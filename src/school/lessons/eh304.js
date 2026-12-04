// EH 304 — Retail Food Protection & Inspection. Professor Nikos Karamanlis, the Water Room
// (the Commonweal Hall). The Food Code and the risk factors, temperature control and
// cross-contamination, walking an inspection and writing it up, and permits, enforcement and
// outbreak response. Its stations: 0 the demonstration table (a model prep line), 1 the testing
// bench (Bettina’s thermometers), 2 the sampling station (Cal, with a leftover sample).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eh304-1',
    title: 'The Food Code and the main risk factors',
    minutes: 13,
    goals: [
      'Say what the Food Code is and how it ranks violations',
      'Name the five risk factors for foodborne illness in restaurants',
      'Spot a risk factor on a real prep line',
    ],
    steps: [
      {
        say: 'Welcome. For years I inspected kitchens for a county. Today you learn what an inspector looks for first, and why.',
        board: {
          title: 'EH 304 · Lesson 1: The Food Code, the risk factors',
          lines: [
            'The Food Code: the rulebook for retail food',
            'Five risk factors: where outbreaks come from',
            'Priority, priority foundation, core',
            'Sick workers and clean hands',
          ],
        },
      },
      { say: 'The CDC estimates that about 48 million Americans get sick from food each year. Most cases are mild. Some put people in the hospital.' },
      { say: 'The FDA Food Code is a model rule for restaurants, markets and food trucks. It is not law until a state or county adopts it, often with changes.' },
      { say: 'So when I say “the Food Code says,” your local rule is almost always the same. But the real answer for your town is the local code. Check it.' },
      {
        say: 'Studies of restaurant outbreaks keep finding the same five causes. They are the inspector’s map.',
        board: {
          title: 'The five risk factors',
          lines: [
            '1. Food from unsafe sources',
            '2. Inadequate cooking',
            '3. Improper holding temperatures',
            '4. Contaminated equipment (raw food touching or dripping)',
            '5. Poor personal hygiene',
          ],
        },
      },
      { say: 'Inspectors find holding temperature out of line most often. Some bacteria double in 20 minutes, so a few warm hours is a lot of doublings.' },
      { say: 'Cooking kills what is on the food. Equipment and hands carry germs from raw food to food that is not cooked again. And a bad source cannot be fixed.' },
      {
        check: {
          ask: 'A cook wipes a board that held raw chicken with a damp rag, then slices lettuce on it. Which risk factor is that?',
          replies: ['Unsafe source', 'Improper holding temperature', 'Contaminated equipment', 'Inadequate cooking'],
          right: 2,
          why: 'Lettuce is not cooked afterward, and the board still carries raw chicken’s germs. A rag wipes, not sanitizes. Contaminated equipment.',
        },
      },
      {
        say: 'The Food Code ranks every rule by how much it matters. This ranking decides how fast something must be fixed.',
        board: {
          title: 'How the Food Code ranks a rule',
          lines: [
            'Priority (P): directly prevents or reduces a hazard',
            'Priority foundation (Pf): supports a priority item',
            'Core: general cleanliness and good practice',
            'Example P: cooking temperature, handwashing',
            'Example Pf: a working thermometer, soap at the sink',
          ],
        },
      },
      { say: 'A cook washing hands properly is priority. The soap being there is a priority foundation. Clean floors are core. All three matter, but not equally.' },
      {
        check: {
          ask: 'An inspector finds a kitchen with no probe thermometer at all. Which kind of item is that?',
          replies: ['Priority', 'Core', 'Not covered by the code', 'Priority foundation'],
          right: 3,
          why: 'The thermometer supports temperature rules, which are priority items. It does not prevent a hazard by itself, so it is priority foundation.',
        },
      },
      { say: 'People are the other half. A worker with vomiting or diarrhea can contaminate a whole dinner. Those workers are excluded from the kitchen.' },
      {
        say: 'Six germs are named in the Food Code as so contagious or severe that a worker with them is kept out of food handling. Remember them as the Big 6.',
        board: {
          title: 'The Big 6',
          lines: [
            'Norovirus · Hepatitis A · Shigella',
            'Shiga toxin-producing E. coli · Salmonella Typhi',
            'Nontyphoidal Salmonella',
            'Vomiting or diarrhea: exclude, return after 24 h symptom-free',
            'Sore throat with fever: restrict, no work with exposed food',
          ],
        },
      },
      { say: 'Handwashing is a priority item: warm water, soap, about 20 seconds, a single-use towel or a dryer. Then no bare hands on ready-to-eat food.' },
      {
        lab: {
          title: 'Read the prep line',
          at: 0,
          intro: 'Come to the demonstration table. I set up a model prep line, the kind you will meet on every inspection. Look for risk factors.',
          steps: [
            {
              do: 'Scan the cold station',
              see: 'A tray of raw chicken sits above a bowl of sliced tomatoes. The thermometer in the cooler reads 47°F.',
            },
            {
              do: 'Name the risk factor behind that 47°F',
              ask: 'Which risk factor does the 47°F reading show?',
              replies: ['Improper holding temperature', 'Unsafe source', 'Poor personal hygiene'],
              right: 0,
              why: 'Cut tomatoes are held cold, at 41°F or below. At 47°F bacteria can multiply. Raw chicken above them is a second problem we will meet next lesson.',
            },
            {
              do: 'Watch the cook at the prep sink',
              see: 'A cook rinses his hands for two seconds under cool water and wipes them on his apron. Then he picks up bread for sandwiches.',
            },
            {
              do: 'Decide what he should have done',
              ask: 'What should he have done before touching the bread?',
              replies: ['Nothing: bread is not a risky food', 'Wiped his hands on a clean apron', 'Washed with soap and warm water for 20 seconds, dried on a single-use towel, gloved up'],
              right: 2,
              why: 'Bread is ready to eat: nothing later kills germs on it. Wash properly first, then gloves or tongs, never bare hands. An apron is not a towel.',
            },
            {
              do: 'Check the delivery bin by the back door',
              ask: 'Oysters sit in a mesh bag with no tag, bought from a man at the back door. Which rule is broken?',
              replies: ['Food must come from an approved, regulated source', 'Oysters must always be stored on ice', 'None: seafood is exempt'],
              right: 0,
              why: 'Shellfish must carry a tag from a certified dealer, so a problem can be traced. Food from an unknown source is a risk factor on its own.',
            },
          ],
          record: 'List the five risk factors from memory, then match one to each thing you saw at the station.',
          after: 'Three stations, four risk factors. In a real kitchen they hide in plain sight like this.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the Food Code rank some violations as priority and others as core?',
          look: ['hazard', 'illness', 'directly', 'fixed'],
          model: 'Priority items directly prevent or reduce a hazard that could make someone sick, such as cooking and handwashing. Core items are general cleanliness. A hazard has to be fixed faster than a dirty floor.',
        },
      },
      { pause: PAUSE },
      { say: 'Five risk factors, three ranks, and one rule for sick workers. That is the frame the rest of the class hangs on.' },
    ],
    recap: [
      'The Food Code is a model rule; local governments adopt it. Check your own local version.',
      'Five risk factors: unsafe source, inadequate cooking, improper holding temperatures, contaminated equipment, poor personal hygiene.',
      'Violations are priority, priority foundation or core, from most to least directly tied to illness.',
      'Workers with vomiting or diarrhea are excluded, and handwashing is a priority item.',
    ],
    words: [
      { term: 'Food Code', means: 'the FDA’s model rule for retail food safety, adopted locally in each state or county' },
      { term: 'risk factor', means: 'one of the five practices that most often cause foodborne illness outbreaks' },
      { term: 'priority item', means: 'a Food Code rule that directly prevents or reduces a hazard' },
      { term: 'priority foundation item', means: 'a rule that supports a priority item, such as having a thermometer' },
      { term: 'core item', means: 'a rule about general sanitation and good practice' },
      { term: 'exclude', means: 'to keep a sick worker out of the kitchen entirely' },
      { term: 'ready-to-eat food', means: 'food that will be eaten without further cooking, so germs on it go straight to the customer' },
    ],
    homework: {
      deed: 'Spot the five risk factors in a real kitchen, yours or a cafe',
      how: 'In your own kitchen or a cafe where you are a customer, look for each of the five risk factors: raw meat storage, fridge temperature (use a fridge thermometer), handwashing habits, boards and rags, and food sources. Write one note per risk factor. 15 minutes.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eh304-2',
    title: 'Temperature control and cross-contamination',
    minutes: 14,
    goals: [
      'Give the Food Code’s cooking, holding, reheating and cooling temperatures',
      'Check a temperature with a calibrated probe',
      'Store raw foods so they cannot drip onto ready-to-eat food',
    ],
    steps: [
      {
        say: 'An inspector’s best friend is a thermometer. Today you learn the numbers and the habits behind them.',
        board: {
          title: 'EH 304 · Lesson 2: Temperature and cross-contamination',
          lines: [
            'The danger zone: 41°F to 135°F',
            'Cook, hold, reheat and cool by the numbers',
            'Use and calibrate a probe',
            'Store raw below ready-to-eat',
          ],
        },
      },
      {
        say: 'Foods where germs grow fast are called TCS foods: time and temperature control for safety. They must be kept out of the danger zone.',
        board: {
          title: 'TCS foods and the danger zone',
          lines: [
            'TCS: milk, meat, poultry, fish, eggs, cooked rice and beans',
            'Also cut melons, cut tomatoes, cut leafy greens, sprouts',
            'Hold cold at 41°F or below',
            'Hold hot at 135°F or above',
            'Between them: bacteria can multiply',
          ],
        },
      },
      {
        say: 'Cooking temperatures depend on the food. Each is held for a short time, so the heat reaches the middle.',
        board: {
          title: 'Minimum cooking temperatures',
          lines: [
            '165°F: poultry, stuffing, stuffed foods',
            '155°F for 17 seconds: ground meat, injected meats',
            '145°F for 15 seconds: whole beef, pork, fish, eggs',
            '135°F: vegetables, grains and beans cooked for hot holding',
          ],
        },
      },
      { say: 'Why is ground beef higher than a steak? Grinding mixes surface germs all the way through. A steak’s surface gets hot, and the middle was clean.' },
      { say: 'Reheating leftovers for hot holding goes to 165°F within two hours. A steam table holds heat. It does not heat food.' },
      {
        say: 'Cooling is where kitchens fail most. Hot soup left in a deep pot can stay warm for hours. The Food Code gives two stages.',
        board: {
          title: 'Cooling cooked food',
          lines: [
            'Stage 1: from 135°F to 70°F within 2 hours',
            'Stage 2: from 70°F on down to 41°F',
            'Total: 135°F to 41°F within 6 hours',
            'Stage 1 took the full 2 hours? Stage 2 gets the other 4',
            'Shallow pans, ice baths, ice paddles, blast chillers',
          ],
        },
      },
      { say: 'Stage 1 is stricter because the warm range, about 70°F to 125°F, is where many germs multiply fastest. Get through it quickly.' },
      {
        check: {
          ask: 'A big pot of chili is at 135°F at 2:00 PM. By 3:30 PM it is only down to 100°F. What should the cook do?',
          replies: ['Nothing, it is cooling normally', 'Wait until 6:00 PM, then check it', 'Move it to the cooler and check again tomorrow', 'Act now: it is behind. Split it into shallow pans and use an ice bath'],
          right: 3,
          why: 'It must reach 70°F by 4:00 PM, and at 3:30 it is still 30 degrees away, with the slow part of cooling ahead. Shallow pans and an ice bath speed it up. Waiting runs out the clock.',
        },
      },
      { say: 'A thermometer is only as good as its calibration. The simple check is the ice point: crushed ice and water, stirred, should read 32°F.' },
      { say: 'Probe the thickest part of the food, away from bone, and wait for the reading to settle. Sanitize the probe between foods, or you spread germs.' },
      { say: 'Thaw in the refrigerator, under cool running water, in the microwave if it is cooked at once, or as part of cooking. Never on the counter.' },
      {
        lab: {
          title: 'Calibrate, then probe',
          at: 1,
          intro: 'Come to the testing bench. Bettina laid out a probe thermometer and a cup of ice slurry. Calibrate first, then cook.',
          steps: [
            {
              do: 'Make the ice-point bath',
              see: 'Fill a cup with crushed ice and add clean water until the ice floats. Stir. Put the probe 2 inches deep without touching the sides or bottom.',
            },
            {
              do: 'Read the probe',
              ask: 'The probe settles at 35°F. It should read 32°F within 2°F. What do you do?',
              replies: ['Recalibrate it to 32°F, then test again', 'Use it as it is: 35 is close', 'Add more water'],
              right: 0,
              why: 'The Food Code asks for accuracy within 2°F. It is 3°F off, so the probe needs adjusting or replacing before you trust any food reading.',
            },
            {
              do: 'Probe the thickest part of a cooked chicken breast',
              ask: 'The reading climbs and settles at 158°F. Poultry must reach 165°F. What now?',
              replies: ['Keep cooking, then probe again', 'Serve it: close enough', 'Let the chicken rest on the counter'],
              right: 0,
              why: 'Poultry must reach 165°F. 158°F is not there yet, and resting does not reliably finish the job. Cook more and re-check.',
            },
            {
              do: 'Probe a pan on the steam table',
              ask: 'Cooked rice reads 128°F and has sat there since lunch, about four hours. What is right?',
              replies: ['Turn up the table and keep serving', 'Discard it: it has been in the danger zone too long', 'Stir it and check again in an hour'],
              right: 1,
              why: 'Hot food must stay at 135°F or above. Nobody knows how long it has been below that, maybe hours, or how far bacteria grew. Discard it.',
            },
          ],
          record: 'In your own words: how does the ice-point check make a probe reading worth believing?',
          after: 'An uncalibrated thermometer is worse than none, because it makes you sure. Check it often.',
        },
      },
      {
        say: 'Cross-contamination moves germs from raw food to food not cooked later. Storage follows cooking temperature: the food needing most heat goes lowest.',
        board: {
          title: 'Storage order, top to bottom',
          lines: [
            'Top: ready-to-eat food',
            'Seafood and whole cuts of beef, pork (145°F)',
            'Ground meat and ground fish (155°F)',
            'Bottom: poultry (165°F)',
            'Raw below cooked: a drip can only fall down',
          ],
        },
      },
      {
        check: {
          ask: 'A walk-in has cooked ham, raw ground beef, raw chicken and a tray of cut melon. Which goes on the lowest shelf?',
          replies: ['The cut melon', 'The raw chicken', 'The raw ground beef', 'The cooked ham'],
          right: 1,
          why: 'Chicken needs 165°F, the highest, so it sits at the bottom. Ready-to-eat melon and ham go above it where nothing can drip on them.',
        },
      },
      {
        solve: {
          title: 'The cooling clock',
          prompt: 'A pot of soup is at 135°F at 1:00 PM. At 3:00 PM it has just reached 70°F, meeting stage 1. How many hours does it have left to reach 41°F, under the 6-hour total?',
          answer: 4,
          unit: 'hours',
          hints: [
            'The total allowed is 6 hours, counted from 135°F.',
            'Stage 1 used 2 of the 6 hours. Subtract.',
          ],
          solution: 'The soup is allowed 6 hours in total from 1:00 PM, which is until 7:00 PM. It used 2 hours for stage 1, so it has 6 − 2 = 4 hours left to reach 41°F.',
          after: 'Stage 2 is easier on paper than in a walk-in. A big pot can take most of those four hours just to drop the last 29 degrees.',
        },
      },
      {
        note: {
          prompt: 'Name three foods in your own kitchen that are TCS. For each, write how and where it is kept cold or hot.',
          example: 'Cooked rice: cooled quickly in a shallow container, then the fridge. Raw chicken: on the bottom shelf. Cut melon: covered, in the fridge.',
        },
      },
      { pause: PAUSE },
      { say: 'Forty-one, one thirty-five, one sixty-five. Know those numbers and you can read half a kitchen.' },
    ],
    recap: [
      'Cold at 41°F or below, hot at 135°F or above. In between is the danger zone for TCS foods.',
      'Cooking: poultry 165°F, ground meat 155°F, whole cuts and fish 145°F. Reheat for hot holding to 165°F within 2 hours.',
      'Cooling: 135°F to 70°F in 2 hours, and to 41°F in 6 hours in total.',
      'Calibrate probes in ice water. Store the food needing the highest cooking temperature lowest.',
    ],
    words: [
      { term: 'TCS food', means: 'food that needs time and temperature control for safety, because germs grow in it quickly' },
      { term: 'danger zone', means: 'the range between 41°F and 135°F where bacteria can multiply' },
      { term: 'cross-contamination', means: 'the spread of germs from one food or surface to another' },
      { term: 'calibration', means: 'checking and adjusting a thermometer so its reading is correct' },
      { term: 'ice-point method', means: 'calibrating a probe in a slurry of ice and water, which should read 32°F' },
      { term: 'cooling stage', means: 'one of the two timed steps of cooling: 135°F to 70°F in 2 hours, then to 41°F' },
    ],
    homework: {
      deed: 'Check your fridge temperature and your thermometer',
      how: 'Put a thermometer in your refrigerator for a few hours and read it. Home advice is 40°F or colder (restaurants use 41°F). Then calibrate any food thermometer you own with an ice-water slurry. Rearrange one shelf so raw meat is on the bottom. 15 minutes.',
      link: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperature',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eh304-3',
    title: 'Walking an inspection: scoring and writing it up',
    minutes: 14,
    goals: [
      'Walk an inspection in order, from the kitchen’s food flow',
      'Write a violation that states what, where, how much and which rule',
      'Calculate an inspection score and how soon each item must be fixed',
    ],
    steps: [
      {
        say: 'An inspection is an hour of looking and a report that has to stand up for years. Today we walk one, and write it down.',
        board: {
          title: 'EH 304 · Lesson 3: Walking an inspection',
          lines: [
            'How the walk goes, step by step',
            'Writing a violation so it holds up',
            'Scoring, and how fast each item must be fixed',
          ],
        },
      },
      { say: 'There is no national score. Some places start at 100 and take points off. Some give A, B and C cards for the window. Others pass or fail. Learn yours.' },
      {
        say: 'A routine inspection is unannounced, while food is being made, to see the real kitchen. You also see follow-ups, complaints and pre-opening checks.',
        board: {
          title: 'Walking an inspection',
          lines: [
            '1. Show credentials, meet the person in charge',
            '2. Check handwashing and sick-worker rules',
            '3. Follow the food: receive, store, prep, cook, hold, cool',
            '4. Measure: food temperatures, sanitizer, water temp',
            '5. Review records, then a closing talk and the report',
          ],
        },
      },
      { say: 'Follow the path of the food, from the delivery door to the plate. It keeps you from missing a step.' },
      { say: 'Talk to the person in charge as you go. Ask how they cool soup, who is sick, where the records are. Their answers tell you as much as the thermometer.' },
      { say: 'Do not lecture, and do not argue. You are there to find facts and to teach. Most owners want to do it right, and a calm inspector helps them.' },
      { say: 'Observe first, measure second. Do not take a thermometer to the first food you see: watch how the line works for a few minutes.' },
      {
        say: 'Violations are corrected on a schedule. The Food Code’s timetable is in line with the ranking you learned.',
        board: {
          title: 'Fix by when?',
          lines: [
            'Priority: at once, or within 72 hours',
            'Priority foundation: within 10 calendar days',
            'Core: within 90 days',
            'Corrected on site (COS): fixed while you watch',
            'Example COS: discard food held at the wrong temperature',
          ],
        },
      },
      { say: 'Many priority problems are fixed in front of you: the cook discards the pot or sanitizes the board. You still write it, marked corrected on site.' },
      {
        say: 'A good violation answers four questions: what you saw, where, how much, and which rule. Then add the fix. A vague note will lose in an appeal.',
        board: {
          title: 'Writing a violation',
          lines: [
            'WHAT: the fact, not a feeling',
            'WHERE: the unit, station or room',
            'HOW MUCH: the number you measured',
            'RULE: the Food Code requirement',
            'FIX: what was done, or what is required, and by when',
          ],
        },
      },
      {
        check: {
          ask: 'Which note would stand up best if the owner appealed?',
          replies: ['The cooler is disgustingly warm.', 'Food in the cooler is unsafe and bad.', 'Walk-in 1: sliced tomatoes measured 49°F. Cold food must be 41°F or below.', 'Kitchen has temperature problems.'],
          right: 2,
          why: 'It states what, where, how much and the rule. “Disgusting,” “bad” and “problems” are opinions. An appeal officer cannot check an opinion.',
        },
      },
      {
        code: {
          title: 'Write the violation',
          kind: 'write',
          prompt: 'The walk-in cooler’s air thermometer reads 50°F. Cooked chicken in it measured 51°F with your probe. Rewrite this weak note as a proper violation: what, where, how much, the rule, and the correction.',
          starter: 'Cooler is too warm and food is bad.',
          tests: [
            { name: '30 to 90 words', words: [30, 90] },
            { name: 'Gives the measured temperature in °F', uses: '\\b5[01]\\s?(°|degrees)\\s?F', flags: 'i' },
            { name: 'States the 41°F cold-holding rule', uses: '\\b41\\s?(°|degrees)\\s?F', flags: 'i' },
            { name: 'Says where: names the cooler or unit', uses: 'walk-in|cooler|reach-in|refrigerator', flags: 'i' },
            { name: 'Says what was done or required', uses: 'moved|moving|discard|corrected|repair|recheck|removed|thrown|transferred|re-?inspect', flags: 'i' },
            { name: 'Leaves out opinion words', lacks: '\\b(dirty|disgusting|filthy|gross|bad|terrible)\\b', flags: 'i' },
          ],
          hints: [
            'Start with where: “Walk-in cooler:” then what you found.',
            'Add the number you measured and the rule: cold-held TCS food must be 41°F or below.',
            'End with the correction: what the person in charge did, or what is required, such as discarding the food and repairing the unit.',
          ],
          solution: 'Walk-in cooler 1: cooked chicken measured 51°F with a probe, and the unit’s air thermometer read 50°F. Cold-held TCS food must be 41°F or below. No one knew how long it had been warm, so the person in charge discarded it. The walk-in must be repaired and rechecked before it holds food.',
          review: 'Look for the five parts: what, where, how much, the rule, and the correction. Reward numbers and plain facts. Point out any opinion word.',
          after: 'You wrote a fact, a number and a rule. An owner can fix that, and a hearing officer can check it.',
        },
      },
      {
        say: 'Here is a simple practice scheme. Real sheets differ by place. It starts at 100 and takes points off, more for the riskier items.',
        board: {
          title: 'A practice scoring sheet (real ones differ)',
          lines: [
            'Start at 100',
            'Priority violation: −5 each',
            'Priority foundation: −3 each',
            'Core: −1 each',
            'A 90+ · B 80–89 · C 70–79',
          ],
        },
      },
      {
        solve: {
          title: 'Score the kitchen',
          prompt: 'A kitchen is cited for 2 priority violations, 1 priority foundation violation and 4 core violations. Using the model sheet (−5, −3, −1), what is its score?',
          answer: 83,
          hints: [
            'Priority: 2 × 5 points. Priority foundation: 1 × 3. Core: 4 × 1.',
            '10 + 3 + 4 = 17 points off. Subtract from 100.',
          ],
          solution: 'Priority: 2 × 5 = 10. Priority foundation: 1 × 3 = 3. Core: 4 × 1 = 4. Total off: 17. Score = 100 − 17 = 83, a B on this sheet.',
          after: 'A B can hide a serious problem, though. That is why the report lists each violation, not just the number.',
        },
      },
      {
        check: {
          ask: 'Kitchen A has six core violations. Kitchen B has one priority violation: hot soup held at 110°F. Which is the bigger concern?',
          replies: ['A: six is more than one', 'Neither, they are the same', 'A: core items cause most illness', 'B: it is a direct illness risk'],
          right: 3,
          why: 'Soup at 110°F is in the danger zone, where bacteria multiply fast. Six general cleanliness items are a smaller risk than one that can make people sick.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an inspector write the temperature that was measured, not just “too warm”?',
          look: ['number', 'proof', 'evidence', 'repeat'],
          model: 'A number is a fact that can be checked and compared, and it shows the owner how far off they were. “Too warm” is an opinion that can be argued against.',
        },
      },
      { pause: PAUSE },
      { say: 'Walk in order, measure what you see, and write facts. Next lesson: what happens when the facts are serious.' },
    ],
    recap: [
      'Walk the food flow: credentials, hands and workers, then receive, store, prep, cook, hold, cool, and measure.',
      'Priority items: fix at once or within 72 hours. Priority foundation: 10 days. Core: 90 days.',
      'A good violation states what, where, how much, the rule and the correction, with no opinion words.',
      'Scoring varies by place; a model sheet takes points off by rank, and the report lists each violation.',
    ],
    words: [
      { term: 'routine inspection', means: 'a regular, usually unannounced, visit to check a food business against the code' },
      { term: 'person in charge (PIC)', means: 'the person responsible for the food operation during the inspection' },
      { term: 'corrected on site (COS)', means: 'a violation fixed during the inspection' },
      { term: 'violation', means: 'a failure to meet a Food Code requirement' },
      { term: 'follow-up inspection', means: 'a return visit to see that violations were fixed' },
      { term: 'food flow', means: 'the path food takes from delivery to the customer' },
    ],
    homework: {
      deed: 'Write up three real observations in a kitchen in proper form',
      how: 'In a kitchen you can look at (yours, a friend’s, or a cafe from the customer side), note three things in the what, where, how much, rule form. Use real measurements if you can, such as a fridge or water temperature. No opinion words. 20 minutes.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eh304-4',
    title: 'Permits, enforcement and outbreak response',
    minutes: 14,
    goals: [
      'Explain what a permit is and the usual steps of enforcement',
      'Name the situations that force a kitchen to close at once',
      'Follow the main steps of an outbreak investigation and compute an attack rate',
    ],
    steps: [
      {
        say: 'Last lesson ended on serious facts. Today: what the law lets you do with them, and what happens when someone has already gotten sick.',
        board: {
          title: 'EH 304 · Lesson 4: Permits, enforcement, outbreaks',
          lines: [
            'The permit and how it is earned',
            'Steps of enforcement, and closing at once',
            'Investigating an outbreak',
          ],
        },
      },
      { say: 'A food business needs a permit from the local or state health authority. Operating without one is itself a violation.' },
      { say: 'Before it opens, a new or remodeled kitchen goes through plan review, then a pre-opening inspection. A permit does not transfer to a new owner.' },
      { say: 'Special permits cover temporary events, food trucks tied to a base kitchen and farmers markets. Most states allow low-risk foods made at home.' },
      {
        say: 'Most problems are solved by teaching. Escalation is for repeated or serious ones. Here is a typical ladder, which varies by place.',
        board: {
          title: 'A typical enforcement ladder',
          lines: [
            'Education on the spot, a written report',
            'Re-inspection, a warning letter',
            'A hearing with the health authority',
            'Fines',
            'Suspension, then revocation of the permit',
          ],
        },
      },
      {
        say: 'Some things cannot wait. An imminent health hazard is a circumstance that needs the kitchen to stop operating right away, before any hearing.',
        board: {
          title: 'Imminent health hazards',
          lines: [
            'Fire or flood',
            'No water, or no power for long',
            'Sewage backing up',
            'Misuse of toxic chemicals',
            'A suspected foodborne illness outbreak',
          ],
        },
      },
      { say: 'When you close a kitchen, you tell the person in charge exactly why, in writing, and post it. It reopens only after you see the hazard fixed.' },
      { say: 'Fairness matters. The owner has a right to a hearing, so every reason must be a fact written in the report, the way you practiced.' },
      {
        check: {
          ask: 'During a visit you find sewage backing up through a floor drain in the kitchen. What is the right action?',
          replies: ['Write a core violation and re-inspect next quarter', 'Cease operations: it is an imminent health hazard', 'Ask them to mop it and keep cooking', 'Lower the score by one point'],
          right: 1,
          why: 'Sewage in a kitchen is a direct, immediate threat to food. It requires the kitchen to stop operating until the hazard is fixed and verified.',
        },
      },
      {
        say: 'Now outbreaks. An outbreak is two or more people with a similar illness after eating a common food. It is spotted by doctors, labs or a complaint.',
        board: {
          title: 'Investigating an outbreak',
          lines: [
            '1. Confirm cases; define who counts as a case',
            '2. Interview: what they ate, when they got sick',
            '3. Find the food they share',
            '4. Inspect the kitchen; sample food; check sick workers',
            '5. Control it, then report it',
          ],
        },
      },
      { say: 'Timing is a clue. The gap between eating and illness points to which germ it might be.' },
      {
        say: 'Some germs make a toxin in the food before it is eaten, so they strike within hours. Others must grow inside you first, which takes days.',
        board: {
          title: 'Rough incubation clues',
          lines: [
            'Staph aureus toxin: 30 minutes to 8 hours, vomiting first',
            'Norovirus: about 12–48 hours',
            'Salmonella: 6 hours to 6 days, often 12–72 hours',
            'Hepatitis A: weeks',
          ],
        },
      },
      {
        check: {
          ask: 'Guests at a picnic begin vomiting about three hours after eating. Which germ fits best?',
          replies: ['A preformed toxin, such as Staph aureus', 'Norovirus', 'Hepatitis A', 'Salmonella'],
          right: 0,
          why: 'Illness this fast with vomiting suggests a toxin already in the food. The others take at least 6 hours, usually a day or more.',
        },
      },
      {
        lab: {
          title: 'Collecting a food sample',
          at: 2,
          intro: 'Come to the sampling station. Cal is sorting leftovers from last night’s wedding dinner, the event we are investigating.',
          steps: [
            {
              do: 'Glove up and open a sterile bag',
              see: 'Cal uses a sterile bag and clean utensil, never the kitchen’s own spoon. Anything that touches the food could change the lab result.',
            },
            {
              do: 'Take about a cup of the potato salad',
              see: 'You take it from the pan it was served from, and close the bag, pressing the air out. The lab needs the food as it was served.',
            },
            {
              do: 'Label the sample',
              ask: 'What goes on the label?',
              replies: ['“Salad”', 'Food name, date, time and place collected, collector, and case number', 'The restaurant’s name'],
              right: 1,
              why: 'A sample that cannot be traced to a time and place is useless as evidence. Label every sample fully.',
            },
            {
              do: 'Send it off',
              ask: 'How should it travel to the lab?',
              replies: ['Warm, in the car, like the wedding', 'In a cooler with ice packs, delivered quickly', 'Left in the kitchen until the lab calls'],
              right: 1,
              why: 'Keep it cold so germs do not grow on the way, and get it to the lab fast. Follow the lab’s instructions about freezing.',
            },
            {
              do: 'Sign the chain-of-custody form',
              see: 'Everyone who handles the sample signs and times the form. If the result is ever challenged, it shows who had the sample at every moment, so no one could tamper with it.',
            },
          ],
          record: 'In your own words: why do investigators label samples so carefully, and write down who handled them?',
          after: 'A sample is only evidence if everything about it can be shown. Cal learned that the hard way.',
        },
      },
      {
        say: 'To find the food that did it, compare attack rates: the share of people who ate it and got sick, against the share of those who did not.',
        board: {
          title: 'Attack rate',
          lines: [
            'Attack rate = people ill ÷ people exposed × 100',
            'Compute it for people who ate the food',
            'And for people who did not',
            'The food with a big gap is the suspect',
          ],
        },
      },
      {
        solve: {
          title: 'Which food made them sick?',
          prompt: 'At the wedding, 24 guests ate the potato salad and 18 of them got sick. 36 guests did not eat it and 4 of them got sick. What is the attack rate among those who ate it, in percent?',
          answer: 75,
          unit: '%',
          hints: [
            'Attack rate = ill ÷ exposed × 100. Here, ill = 18 and exposed = 24.',
            '18 ÷ 24 = 0.75.',
          ],
          solution: '18 ÷ 24 = 0.75, so 75 percent. Those who did not eat it: 4 ÷ 36 = about 11 percent. A gap of 75 against 11 points to the potato salad.',
          after: 'That gap is how an investigator picks the food out of a dozen dishes.',
        },
      },
      { say: 'The response is more than a diagnosis. Sick workers are excluded, suspect food is held or discarded, and the kitchen is cleaned, or closed if need be.' },
      { say: 'Labs sequence the DNA of germs from patients and share it in national databases. That is how outbreaks across state lines are traced to one food.' },
      {
        note: {
          prompt: 'In your own words, write the steps of an outbreak investigation in order, in one line each, from the first call to the final report.',
          example: 'Confirm cases. Define a case. Interview. Find the shared food. Inspect and sample. Exclude sick workers, close if needed. Report.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the job: protect people, treat owners fairly, and let the facts decide. Thank you for working through it with me.' },
    ],
    recap: [
      'A permit is earned through plan review and inspection, and it does not transfer to a new owner.',
      'Enforcement escalates from education to hearings, fines, suspension and revocation.',
      'An imminent health hazard, such as sewage, fire or no water, means stop operating at once.',
      'An outbreak is two or more people ill from a common food. Attack rates point to the food.',
    ],
    words: [
      { term: 'permit', means: 'the license from a health authority that allows a food business to operate' },
      { term: 'plan review', means: 'the health authority’s check of a kitchen’s plans before it is built or remodeled' },
      { term: 'imminent health hazard', means: 'a danger that requires a food business to stop operating at once' },
      { term: 'outbreak', means: 'two or more people with similar illness after eating a common food' },
      { term: 'attack rate', means: 'the percentage of people exposed to something who became ill' },
      { term: 'chain of custody', means: 'a written record of everyone who handled a sample' },
    ],
    homework: {
      deed: 'Read your local health department’s inspection reports for 3 places',
      how: 'Search for your city or county’s restaurant inspection results (most are public). Read the reports for three places you know. Note each one’s violations, how serious they are, and what was corrected on the spot. 20 minutes.',
      link: 'https://www.cdc.gov/foodborne-outbreaks/about/index.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A cook wipes a board that held raw chicken with a damp rag, then slices lettuce on it. Which risk factor is that?',
    replies: ['Unsafe source', 'Improper holding temperature', 'Contaminated equipment', 'Inadequate cooking'],
    right: 2,
    why: 'Lettuce is not cooked afterward, and the board still carries the chicken’s germs. A damp rag is not sanitizing. Contaminated equipment.',
  },
  {
    ask: 'By the Food Code, what is the highest temperature at which a cold-held TCS food, such as sliced melon, may be kept?',
    replies: ['41°F', '45°F', '50°F', '55°F'],
    right: 0,
    why: 'Cold holding is 41°F or below. Anything warmer is in the danger zone, where bacteria can multiply.',
  },
  {
    ask: 'To what temperature must ground beef be cooked, for 17 seconds?',
    replies: ['135°F', '145°F', '155°F', '165°F'],
    right: 2,
    why: 'Ground meat is 155°F for 17 seconds. Grinding mixes surface germs through the middle, so it needs more than a whole steak’s 145°F.',
  },
  {
    ask: 'Hot soup at 135°F is being cooled. In how long must it reach 70°F?',
    replies: ['4 hours', '1 hour', '6 hours', '2 hours'],
    right: 3,
    why: 'Stage 1 of cooling is 135°F to 70°F within 2 hours. Then on to 41°F, within 6 hours in all.',
  },
  {
    ask: 'A walk-in holds cooked fish, a tray of cut melon, raw ground beef and raw chicken. Which goes on the lowest shelf?',
    replies: ['The cooked fish', 'The cut melon', 'The raw ground beef', 'The raw chicken'],
    right: 3,
    why: 'Raw chicken needs the highest cooking temperature, so it goes at the bottom. Ready-to-eat foods go above it, where nothing can drip on them.',
  },
  {
    ask: 'A cook has been vomiting since this morning. What does the Food Code call for?',
    replies: ['Let him work the dish pit', 'Exclude him until 24 hours after his symptoms stop', 'Let him work if he wears gloves', 'Let him work after one dose of medicine'],
    right: 1,
    why: 'Workers with vomiting or diarrhea are excluded from food work, and may return after 24 hours without symptoms. Gloves do not stop contamination.',
  },
  {
    ask: 'Which kind of violation must be corrected at the inspection or within 72 hours?',
    replies: ['A priority item', 'A priority foundation item', 'A core item', 'None of them'],
    right: 0,
    why: 'Priority items are those most directly tied to illness. Priority foundation items have 10 days, and core items 90.',
  },
  {
    ask: 'An inspector finds sewage backing up through a kitchen floor drain. What is the right action?',
    replies: ['Write a core item and return next quarter', 'Cease operations until it is fixed and checked', 'Let them mop and keep cooking', 'Raise the score by one point'],
    right: 1,
    why: 'Sewage in a kitchen is an imminent health hazard. The business must stop operating until it is fixed and verified.',
  },
  {
    ask: 'Guests start vomiting about three hours after eating at a picnic. Which cause fits best?',
    replies: ['Hepatitis A', 'A preformed toxin, such as Staph aureus', 'Norovirus', 'E. coli O157'],
    right: 1,
    why: 'Fast onset with vomiting points to a toxin already in the food. The others take at least half a day, often far longer.',
  },
  {
    ask: 'Of 40 guests who ate the chicken, 10 became ill. What is the attack rate for the chicken?',
    replies: ['25%', '10%', '40%', '4%'],
    right: 0,
    why: 'Attack rate = 10 ÷ 40 × 100 = 25 percent. Compare it with the rate for those who did not eat the chicken.',
  },
];
