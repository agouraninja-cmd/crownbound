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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eh304-5',
    title: 'Working the cooling clock',
    minutes: 13,
    goals: [
      'Run the two-stage cooling clock on a real log of readings',
      'Choose the right correction when a pot misses a deadline',
      'Reheat leftovers, in a pot or a microwave, to the right number',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the numbers. Now you practice them on messy, realistic kitchens, starting with the clock.',
        board: {
          title: 'EH 304 · Lesson 5: Working the cooling clock',
          lines: [
            'Two stages, one total clock',
            'Reading a cooling log',
            'Missed a deadline: what now?',
            'Reheating to 165°F within 2 hours',
          ],
        },
      },
      { say: 'Improper cooling turns up again and again when outbreaks are traced to restaurants. Big batches cooked ahead are the usual culprit.' },
      { say: 'The clock starts when the food is at 135°F, on the first reading you take. Cooks often start counting late, so you ask for the log and check it.' },
      {
        say: 'Here is a worked case. Beef stew is 135°F at 1:00 PM. Write down the two deadlines before you look at any other reading.',
        board: {
          title: 'Worked case: beef stew at 135°F at 1:00 PM',
          lines: [
            'Stage 1 deadline: 70°F by 3:00 PM (2 hours)',
            'Final deadline: 41°F by 7:00 PM (6 hours in all)',
            'Reading at 3:00 PM: 72°F',
            'Two degrees short: Stage 1 was missed',
          ],
        },
      },
      { say: 'Missing by two degrees still counts. The Food Code puts the line at 70°F because the range just above it is where germs grow fastest.' },
      { say: 'When a deadline is missed, the cook has two safe choices: discard the food, or reheat it to 165°F and start the cooling over.' },
      { say: 'The wrong choices are the common ones: “it’s close, put it in the walk-in,” or “check it in the morning.” A big warm pot warms the whole cooler.' },
      {
        say: 'Better still is cooling so fast the deadline never comes close. Cooks have a short list of methods that work, and a short list that fools them.',
        board: {
          title: 'Cooling methods that work, and ones that fool you',
          lines: [
            'Works: shallow pans, about 2–3 inches of food',
            'Works: ice bath, stirred, or an ice paddle',
            'Works: cut large pieces smaller, split a pot into several',
            'Fools: a deep pot straight into the walk-in',
            'Fools: a tight lid or foil over hot food',
          ],
        },
      },
      {
        check: {
          ask: 'A cook pours five gallons of hot chili into one deep pot and slides it into the walk-in. What is the problem?',
          replies: ['Chili cannot go in a cooler', 'The center stays warm for hours: the depth and the walk-in’s load work against cooling', 'The pot should be metal, not plastic', 'Nothing, a cooler always cools food in time'],
          right: 1,
          why: 'Heat leaves a deep pot slowly from the middle, and a warm pot also warms its neighbors. Split it into shallow pans and use an ice bath first.',
        },
      },
      {
        solve: {
          title: 'How much time is left?',
          prompt: 'Rice is at 135°F at 2:00 PM. It reaches 70°F at 3:50 PM, within Stage 1. The whole cooling from 135°F to 41°F must finish within 6 hours. How many minutes remain after 3:50 PM?',
          answer: 250,
          unit: 'minutes',
          hints: [
            'Six hours from 2:00 PM ends at 8:00 PM.',
            'From 3:50 PM to 8:00 PM is 4 hours and 10 minutes.',
          ],
          solution: '6 hours after 2:00 PM is 8:00 PM. From 3:50 PM to 8:00 PM is 4 hours 10 minutes = 240 + 10 = 250 minutes left to reach 41°F.',
          after: 'Notice that a quick Stage 1 does not shorten Stage 2. The total clock is still six hours from the first reading.',
        },
      },
      {
        check: {
          ask: 'A log reads: 2:00 PM, 135°F. 3:00 PM, 118°F. 4:00 PM, 96°F. What do you ask the cook?',
          replies: ['Nothing yet: the deadline is at 7:00 PM', 'To stop logging, it is clearly cooling', 'To act now: at 4:00 PM it should be at 70°F already, and it is not', 'To raise the cooler’s temperature'],
          right: 2,
          why: 'Stage 1 ends at 4:00 PM, and the food is still 26 degrees above 70°F. It has failed. The cook discards it or reheats it to 165°F and starts over.',
        },
      },
      { say: 'Your local code may word the correction a little differently. Know the exact words your agency uses, because they go in your report.' },
      { say: 'Reheating is the other half. Food that was cooled and kept is reheated to 165°F, and it should get there within two hours.' },
      {
        say: 'A steam table or a hot well keeps food hot. It does not heat it. Cold soup put in a warm well can sit in the danger zone for hours.',
        board: {
          title: 'Reheating rules, as the Food Code gives them',
          lines: [
            'Cooled leftovers: 165°F within 2 hours',
            'Packaged ready-to-eat food: 135°F is enough',
            'Microwave: 165°F; cover, stir, rotate, stand 2 minutes',
            'Hot hold afterward: 135°F or above',
            'A steam table holds heat; it never reheats',
          ],
        },
      },
      {
        lab: {
          title: 'Read the cooling log',
          at: 1,
          intro: 'Come to the testing bench. Bettina pinned up three cooling logs from three kitchens. You are the inspector. Read each one.',
          steps: [
            {
              do: 'Read the first log',
              see: 'Bean soup. 11:00 AM 138°F. 12:00 PM 104°F. 12:50 PM 69°F. 4:50 PM 41°F.',
            },
            {
              do: 'Judge the first log',
              ask: 'Is the bean soup cooled correctly?',
              replies: ['Yes: Stage 1 and the total clock were both met', 'No: it passed 70°F too late', 'No: it needed to reach 41°F in 2 hours'],
              right: 0,
              why: '69°F came at 1 hour 50 minutes, inside Stage 1. 41°F at 4:50 PM is 5 hours 50 minutes after 11:00 AM, inside the 6-hour limit. Both clocks are met.',
            },
            {
              do: 'Read the second log',
              see: 'Pulled pork. 10:00 AM 140°F. 12:00 PM 88°F. 2:00 PM 62°F. No more readings.',
            },
            {
              do: 'Judge the second log',
              ask: 'What do you write?',
              replies: ['Nothing: it fell steadily', 'Stage 1 missed: 88°F at 12:00 PM. Discard, or reheat to 165°F and restart', 'Core item: log is incomplete'],
              right: 1,
              why: 'At the two-hour mark the pork was 88°F, not 70°F. It missed Stage 1, whatever happened later. The cook must discard it or reheat it and begin again.',
            },
            {
              do: 'Read the third log',
              see: 'Rice. 3:00 PM 136°F. No reading until 9:15 PM: 58°F, in a tightly lidded pot on the counter.',
            },
            {
              do: 'Decide what happens to the rice',
              ask: 'What should the rice become?',
              replies: ['Sent to the walk-in right now', 'Reheated and served', 'Discarded: it was in the danger zone far too long'],
              right: 2,
              why: 'Six hours on the counter, and no readings to show otherwise. Reheating does not destroy toxins some bacteria leave behind, and the clock failed. It is discarded.',
            },
          ],
          record: 'In your own words: what are the two deadlines, and what are the two safe choices when one is missed?',
          after: 'Three logs, three decisions. Keep the habit: find the first reading, write the two deadlines, then compare.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “it’s close, put it in the walk-in” not a safe choice for a missed Stage 1?',
          look: ['70', 'bacteria', 'discard', 'reheat'],
          model: 'The deadline is where the Food Code draws the line for the fastest germ growth. A pot that missed it has had too much time in the danger zone, so the food must be discarded or reheated to 165°F and cooled again. Putting it in the cooler hopes and does not fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the clock, compare the readings, and pick the correction. That routine works on any pot in any kitchen, and at your own stove.' },
    ],
    recap: [
      'Start the clock at the first 135°F reading: 70°F by two hours, 41°F by six hours in all.',
      'A missed deadline means discard, or reheat to 165°F and start the cooling over.',
      'Shallow pans, ice baths and smaller pieces cool food. Deep pots and tight lids do not.',
      'Reheat cooled leftovers to 165°F within 2 hours; a steam table only holds heat.',
    ],
    words: [
      { term: 'cooling log', means: 'a written record of times and temperatures kept while hot food cools' },
      { term: 'Stage 1 cooling', means: 'the first two hours: from 135°F down to 70°F' },
      { term: 'ice bath', means: 'a sink or tub of ice and water used to cool a pot of hot food quickly, stirred as it cools' },
      { term: 'corrective action', means: 'what is done to fix a problem once it is found, such as discarding food' },
      { term: 'hot well', means: 'a heated holding unit on a serving line, built to keep food hot, not to reheat it' },
    ],
    homework: {
      deed: 'Cool a pot of soup or rice at home and keep a cooling log',
      how: '1. Cook a batch of soup, chili or rice. 2. When it is at least 135°F, note the time and temperature with a clean digital probe. 3. Split it into shallow containers about 2 inches deep and cool it in an ice bath or uncovered in the fridge. 4. Record the temperature at 1 hour, 2 hours and 6 hours. 5. Mark whether you met both deadlines. 6. Be careful with hot pots. Keep the log as your proof. 30 minutes of attention over an afternoon.',
      link: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-cooking-temperatures',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eh304-6',
    title: 'Holding, time as a control and date marking',
    minutes: 13,
    goals: [
      'Judge the holding temperature of a whole serving line',
      'Apply the four-hour rule and a discard time',
      'Count a date mark correctly and say when food must go',
    ],
    steps: [
      {
        say: 'A serving line is where good cooking can go wrong. Today you read a whole line at once, and learn two ways kitchens track time.',
        board: {
          title: 'EH 304 · Lesson 6: Holding and date marking',
          lines: [
            'Hot at 135°F or above, cold at 41°F or below',
            'Time instead of temperature: the four-hour rule',
            'Date marking: seven days at 41°F',
            'Reading a line at a glance',
          ],
        },
      },
      { say: 'You know the two holding numbers from unit 1. Now we apply them to a real line, where six different foods sit side by side.' },
      { say: 'Measure each food with a probe, not just the unit’s dial. A cold rail can read 38°F in the air while the food in the back pan is 46°F.' },
      { say: 'A temperature a degree or two off is a finding, not a verdict. Look at how long the food has been there and what the cook does about it.' },
      { say: 'Ask the cook when the pan was filled and when the hot well was turned on. The answers tell you whether the food was held or only sitting.' },
      {
        say: 'Sometimes a kitchen holds food without a temperature at all, using time as the control. It needs a written procedure, and the rule is strict.',
        board: {
          title: 'Time as a public health control',
          lines: [
            'Written procedure, kept in the kitchen and followed',
            'Food starts at 41°F or below, then is out for at most 4 hours',
            'Mark each item with the time it must be discarded',
            'After that time: discard. No re-chilling, no reheating',
            'Some codes allow 6 hours in certain cases: check yours',
          ],
        },
      },
      { say: 'You see it on buffets, bakery cases, and sushi counters. Each pan is labeled, so a worker at 4 PM knows without guessing what is out too long.' },
      { say: 'The weak spot is the label. If a pan has no discard time, the procedure is not being followed, and the food cannot be proven safe.' },
      {
        check: {
          ask: 'A pan of sliced ham is marked “discard at 3:00 PM.” At 3:20 PM you find it still on the counter. What do you write?',
          replies: ['Core item: label unclear', 'The ham may be re-chilled and sold tomorrow', 'Nothing: 20 minutes is a small margin', 'Priority item: food held past its discard time must be thrown out'],
          right: 3,
          why: 'The time is the control. Once it passes, there is no way to know how much germs grew. The ham must be discarded, and the missed time is a priority finding.',
        },
      },
      {
        say: 'The other clock is date marking. Prepared cold food that is ready to eat and held cold for more than 24 hours gets a date it must be discarded by.',
        board: {
          title: 'Date marking: how to count',
          lines: [
            'Ready-to-eat TCS food held at 41°F or below',
            'Day 1 is the day it was made or opened',
            'Discard by the end of day 7',
            'Example: made Tuesday = day 1, last day is Monday',
            'Freezing stops the count; it restarts after thawing',
          ],
        },
      },
      {
        solve: {
          title: 'Last day on the label',
          prompt: 'A tub of potato salad was made on the 3rd of the month. That is day 1. It is held at 41°F. On what date of the month is the last day it may be served?',
          answer: 9,
          hints: [
            'Day 1 is the 3rd. Count up from there: day 2 is the 4th.',
            'Day 7 is 6 days after the 3rd.',
          ],
          solution: 'Day 1 = the 3rd, so day 7 = the 3rd + 6 days = the 9th. It is discarded at the end of the 9th, not served on the 10th.',
          after: 'The usual mistake is counting the first day as zero, which gives an eighth day.',
        },
      },
      { say: 'Date marks cover the food in the container, not the container. A tub topped up from older and newer batches carries the oldest date in it.' },
      { say: 'Some foods are exempt, such as unopened packaged foods and hard cheeses. Date marking is for opened or prepared ready-to-eat food, held cold.' },
      {
        say: 'Here is one more clock, the buffet’s. Write the discard time on the pan the minute the food goes out.',
        board: {
          title: 'Pan out at 11:15 AM, time as the control',
          lines: [
            'Start temperature: 41°F or below',
            'Four hours from the minute it goes out',
            'Discard time goes on a label on the pan',
            'Nothing goes back in the cooler',
          ],
        },
      },
      {
        solve: {
          title: 'Buffet discard time',
          prompt: 'A buffet pan of rice comes out of the cooler at 41°F at 11:15 AM. It is held with time as the control: four hours. What time must it be discarded? (Write it like 3:15)',
          answer: '3:15',
          accept: ['3:15 PM', '3:15pm', '315'],
          hints: [
            'Four hours after 11:15 AM.',
            '11:15 plus 4 hours is 3:15 in the afternoon.',
          ],
          solution: '11:15 AM + 4 hours = 3:15 PM. The label on the pan should read “discard at 3:15 PM.”',
        },
      },
      {
        check: {
          ask: 'You find soup in the walk-in marked “made 12th.” Today is the 20th. It is held at 41°F. What is the finding?',
          replies: ['Fine: soup keeps for weeks cold', 'Past day 7: the soup is out of date and must be discarded', 'The date mark is a core item only', 'Reheat it and it is fine'],
          right: 1,
          why: 'Day 1 is the 12th, so day 7 was the 18th. On the 20th it is two days over. Cold storage slows germs like Listeria; it does not stop them. Discard.',
        },
      },
      {
        lab: {
          title: 'Walk the model line',
          at: 0,
          intro: 'Back to the demonstration table. I laid out a short serving line with a probe beside it. Check it as you would on a real visit.',
          steps: [
            {
              do: 'Probe the hot well',
              see: 'The sign says “chili.” The unit’s dial reads 150°F. Your probe in the pan’s corner reads 126°F.',
            },
            {
              do: 'Judge the chili',
              ask: 'What do you decide about the chili?',
              replies: ['It is fine: the dial reads 150°F', 'It is below 135°F: reheat it or discard it, and write the real reading', 'Add a lid and recheck tomorrow'],
              right: 1,
              why: 'The food is what matters, not the dial. At 126°F it is below 135°F. If the cook can show it was only a short dip, it is reheated to 165°F fast. If no one knows how long, discard it.',
            },
            {
              do: 'Probe the cold rail',
              see: 'The cold rail holds sliced tomatoes at 38°F on top and 44°F in the bottom of the pan.',
            },
            {
              do: 'Pick the reading that counts',
              ask: 'Which reading matters for the finding?',
              replies: ['The top: 38°F, the cold one', 'The warmest part of the food: 44°F', 'The average: 41°F'],
              right: 1,
              why: 'Probe where the food is least protected: in a deep pan, the middle and bottom, not the top. 44°F is over the 41°F limit, so the pan may be too deep for the rail.',
            },
            {
              do: 'Read the date mark on the container beside the line',
              see: 'A tub of coleslaw reads “opened 9/1.” Today is 9/9. It has been held at 41°F.',
            },
            {
              do: 'Decide about the coleslaw',
              ask: 'What happens to the coleslaw?',
              replies: ['Keep it: it was opened less than 10 days ago', 'Discard it: day 1 is 9/1, so day 7 was 9/7', 'Freeze it to stop the clock'],
              right: 1,
              why: 'Day 1 is 9/1, day 7 is 9/7. On 9/9 it is two days over. Freezing it now cannot undo the growth already happened.',
            },
          ],
          record: 'In your own words: why do you probe the warmest part of cold food, not the air in the unit?',
          after: 'Three foods, three findings. On a real visit you would write each one with its number and its rule.',
        },
      },
      {
        note: {
          prompt: 'Write the date-marking rule in your own words, with one example of counting a date.',
          example: 'Day 1 is the day it was made, discard by the end of day 7. Made Tuesday, last day Monday.',
        },
      },
      { pause: PAUSE },
      { say: 'Read the food, not the dial. Count the date from day one. When time is the control, the label is the proof.' },
    ],
    recap: [
      'Probe the warmest part of the food, not the unit’s dial. The food’s temperature is the finding.',
      'Time as a control needs a written procedure: four hours at most, labeled, then discard.',
      'Date marking counts the made date as day 1 and ends at day 7 for ready-to-eat food held at 41°F.',
      'Past the time or the date, the food is discarded. Re-chilling does not reset it.',
    ],
    words: [
      { term: 'time as a public health control', means: 'holding food out of temperature control for a limited time under a written procedure' },
      { term: 'date marking', means: 'labeling ready-to-eat cold food with the date it must be discarded by' },
      { term: 'hot well', means: 'a heated unit on a serving line that holds food hot, but cannot reheat it' },
      { term: 'cold rail', means: 'a chilled bar on a serving line that holds cold food in pans' },
      { term: 'discard time', means: 'the clock time written on a pan, after which food may not be served' },
    ],
    homework: {
      deed: 'Date-mark and check the leftovers in your own fridge',
      how: '1. Open your fridge and list every prepared or opened ready-to-eat food. 2. Write the date made or opened on a piece of tape on each. 3. Mark the last day by the Food Code’s day-7 count beside it, and also a 4-day mark: the USDA advises eating home leftovers within 3 to 4 days, so use whichever date comes first. 4. Put a fridge thermometer on the middle shelf, read it after a few hours, and write it down. 5. Throw out whatever is past its date (when in doubt, throw it out). 6. Take a photo of your labeled shelf. 20 minutes.',
      link: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eh304-7',
    title: 'Cleaning, sanitizing and test strips',
    minutes: 12,
    goals: [
      'Tell cleaning from sanitizing and say why both are needed',
      'Read a sanitizer test strip against a label',
      'Spot the common errors at a dish station and with wiping cloths',
    ],
    steps: [
      {
        say: 'Clean-looking is not the same as safe. Today you practice checking the one thing a naked eye cannot see: sanitizer.',
        board: {
          title: 'EH 304 · Lesson 7: Cleaning and sanitizing',
          lines: [
            'Wash, rinse, sanitize: three jobs, in order',
            'The three-compartment sink and the dish machine',
            'Test strips: is the sanitizer strong enough?',
            'Wiping cloths, chemicals, and where they live',
          ],
        },
      },
      { say: 'Cleaning removes food and dirt. Sanitizing then reduces germs on the clean surface to a safe level. Sanitizer cannot work through grease.' },
      {
        say: 'In a manual dish setup, the sequence never changes. Inspectors often find a kitchen that skipped step four.',
        board: {
          title: 'The three-compartment sink',
          lines: [
            '1. Scrape and pre-rinse, then wash in hot soapy water',
            '2. Rinse in clean water',
            '3. Sanitize: chemical, or hot water at 171°F',
            '4. Air dry. No towel drying',
            'Test the sanitizer with a strip, every time it is mixed',
          ],
        },
      },
      { say: 'Most sanitizing mistakes are a shortcut, not ignorance: skipping the rinse, wiping instead of washing, or sanitizing a dirty board.' },
      { say: 'Towels are out for a reason: even a clean towel carries germs back onto a sanitized dish. Air drying is part of the process.' },
      { say: 'A commercial dish machine does the same job by heat or chemical. A high-temperature machine must bring the surface of the dishes to at least 160°F.' },
      { say: 'Inspectors prove it with a heat-sensitive label that changes color at 160°F, run through on a plate. A gauge does not show what the dish saw.' },
      {
        say: 'Chemical sanitizers must be strong enough, and not too strong. The right range depends on the product, so the label is the final answer.',
        board: {
          title: 'Reading a sanitizer test strip',
          lines: [
            'Dip the strip for the time on its bottle, usually 10 seconds',
            'Compare its color to the chart, right away',
            'Use the strip made for that sanitizer: chlorine or quat',
            'Compare the number to the product label and the code',
            'Too weak does not sanitize. Too strong is a hazard',
          ],
        },
      },
      {
        solve: {
          title: 'In range or out?',
          prompt: 'A quat sanitizer’s label says 200 to 400 ppm. Five strips read: 150, 200, 300, 400 and 500 ppm. How many of the five are in range?',
          answer: 3,
          hints: [
            'Both ends of the label’s range count as in range.',
            '200, 300 and 400 are in. Look at the other two.',
          ],
          solution: '150 is too weak and 500 is too strong. 200, 300 and 400 are in range, so 3 pass.',
          after: 'Too strong still matters: it leaves a chemical residue on what people eat from.',
        },
      },
      {
        say: 'Here is what the three buckets in a good kitchen look like. Use it as a reference when you meet one, and compare it against a strip.',
        board: {
          title: 'Three buckets, three jobs',
          lines: [
            'Wash water: hot and soapy, changed when dirty',
            'Rinse water: clean, changed often',
            'Sanitizer: mixed to the label, tested with a strip',
            'A dirty rinse or a weak mix is a finding',
          ],
        },
      },
      {
        check: {
          ask: 'A sanitizer bucket’s strip reads zero, but the water is slightly cloudy and smells of bleach. What do you conclude?',
          replies: ['It is fine: it smells strong', 'Food soil used it up: it is not sanitizing and must be remixed', 'The strip is wrong, so ignore it', 'Add a little more water'],
          right: 1,
          why: 'Food soil uses up chlorine and quats. A smell is not a measurement. The strip says the bucket has stopped working, so it is changed.',
        },
      },
      { say: 'Wiping cloths are the other place sanitizer matters. Cloths in use should live in a bucket of sanitizer, at the right strength, between wipes.' },
      { say: 'The same bucket must not serve raw chicken and the salad station. A cloth that touches both moves germs between them, and the rinse does not stop it.' },
      { say: 'Chemicals have a storage rule too: toxic materials are kept below and away from food and food surfaces. A spray bottle over a prep shelf is a finding.' },
      {
        check: {
          ask: 'A cook wipes the slicer after cutting raw bacon, then slices tomatoes on it. The slicer looks clean. What is missing?',
          replies: ['Nothing: it was wiped', 'A sanitizing step after cleaning', 'More soap on the rag', 'A dry towel to finish'],
          right: 1,
          why: 'Wiping only removes the visible soil. Without wash, rinse and sanitize, bacon’s germs can still be on the blade and reach food that is not cooked again.',
        },
      },
      {
        lab: {
          title: 'Test the buckets',
          at: 1,
          intro: 'Come to the testing bench. Bettina set up three sanitizer buckets with strips. The label on the bottle says 200 to 400 ppm.',
          steps: [
            {
              do: 'Dip a strip in bucket one',
              see: 'The strip turns a dark color and matches the chart at 300 ppm.',
            },
            {
              do: 'Judge bucket one',
              ask: 'What do you write for bucket one?',
              replies: ['In range: no finding', 'Too weak', 'Too strong'],
              right: 0,
              why: '300 ppm sits inside 200 to 400. Note the reading, the product and the time, and move on.',
            },
            {
              do: 'Dip a strip in bucket two',
              see: 'The strip barely changes color and matches the chart at 100 ppm.',
            },
            {
              do: 'Judge bucket two',
              ask: 'What is the right action?',
              replies: ['Leave it: it still smells strong', 'Add more sanitizer and retest, or remix the bucket, before any wiping or soaking', 'Rinse the strip and try again later'],
              right: 1,
              why: 'At 100 ppm it is under the label’s 200. The cook remixes at the right strength, tests again, and the inspector writes the reading as it was.',
            },
            {
              do: 'Dip a strip in bucket three',
              see: 'The strip turns almost black: past the end of the chart, over 500 ppm.',
            },
            {
              do: 'Judge bucket three',
              ask: 'Why is this a problem?',
              replies: ['It is stronger than needed: no problem', 'Chemical residue: it is over the label, and must be diluted and tested', 'It will make dishes dirtier'],
              right: 1,
              why: 'More is not safer. Over the label strength, residue stays on surfaces that touch food, and the label is the legal limit.',
            },
          ],
          record: 'In your own words: why is “it smells strong” not a test of sanitizer strength?',
          after: 'Strong, weak, and way too strong. Your finding for each one is the number you read.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a surface be cleaned before it can be sanitized?',
          look: ['soil', 'grease', 'sanitizer', 'germs'],
          model: 'Sanitizer cannot reach the germs under food and grease, and the soil also uses up the chemical. Cleaning removes the soil first so the sanitizer can work on a clean surface.',
        },
      },
      { pause: PAUSE },
      { say: 'Wash, rinse, sanitize, air dry. And test the sanitizer with a strip, because your nose is not a test.' },
    ],
    recap: [
      'Cleaning removes soil; sanitizing then reduces germs. Both are needed, in that order.',
      'The strip is the proof: compare its number to the label and the local code, too weak or too strong.',
      'Wiping cloths live in sanitizer at the right strength and are not shared between raw and ready-to-eat areas.',
      'A high-temperature dish machine must reach 160°F on the dish surface, checked with a heat label.',
    ],
    words: [
      { term: 'sanitize', means: 'to reduce germs on a clean surface to a safe level' },
      { term: 'test strip', means: 'a small paper that changes color to show the strength of a sanitizer' },
      { term: 'ppm', means: 'parts per million: how strong a chemical is in water' },
      { term: 'quat', means: 'quaternary ammonium, a common kitchen sanitizer that follows its label’s strength' },
      { term: 'air dry', means: 'to let washed dishes dry in the open air, with no towel' },
      { term: 'food-contact surface', means: 'any surface that food touches, such as a board, a slicer or a pan' },
    ],
    homework: {
      deed: 'Audit the cleaning and sanitizing habits in a kitchen you use',
      how: '1. In your own kitchen, list what you use to clean and what you use to sanitize counters and boards. 2. Check the label of any sanitizer or bleach spray: note its strength and contact time. 3. Look at your wiping cloths: how many, where are they kept, and when are they washed? 4. Note any chemical stored above or beside food. 5. Write three changes you will make. Keep the page. Do not mix cleaning products together. 20 minutes.',
      link: 'https://www.cdc.gov/food-safety/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eh304-8',
    title: 'Follow-ups and repeat violations',
    minutes: 12,
    goals: [
      'Score an inspection that includes a repeat violation',
      'Write a follow-up finding that says what changed',
      'Explain why risky places are inspected more often',
    ],
    steps: [
      {
        say: 'One inspection is a photograph. A follow-up shows whether anything changed. Today you practice reading the story across visits.',
        board: {
          title: 'EH 304 · Lesson 8: Follow-ups and repeats',
          lines: [
            'The follow-up: did it get fixed?',
            'Repeat violations and why they weigh more',
            'Risk-based inspection frequency',
            'Writing what changed',
          ],
        },
      },
      { say: 'A follow-up visit is scheduled when priority problems were found, a score was low, or the kitchen had to be closed. It has one question: is it fixed?' },
      { say: 'You carry the last report and go straight to each cited item. You measure again. If the cooler was 49°F, probe it again and write the new number.' },
      {
        say: 'A violation can come back in a different form. Your agency’s policy sets how you treat what was fixed, what was not, and what is new.',
        board: {
          title: 'Three outcomes for each cited item',
          lines: [
            'Corrected: write the new reading and that it meets the rule',
            'Not corrected: cite it again, noted as a repeat',
            'New: cite it as a new violation on today’s report',
            'Same item twice in a row: it is a repeat violation',
            'Repeats move you up the enforcement ladder',
          ],
        },
      },
      { say: 'Before you leave a follow-up, tell the owner which items are closed, which are not, and what the next step is. Never let them guess.' },
      { say: 'Repeats matter because they show the system did not change. A one-time slip is a mistake. The same slip twice means no one fixed the cause.' },
      {
        check: {
          ask: 'Last month: cooler at 49°F. Today: cooler at 41°F, but the soap dispenser is empty. How do you record these?',
          replies: ['Cooler corrected; soap a new violation', 'Both are repeats', 'Cooler not corrected; soap corrected', 'Neither: a follow-up covers only closed kitchens'],
          right: 0,
          why: 'The cooler now meets the rule, so it is corrected. The empty soap dispenser is something new today. Only an item cited before and still wrong is a repeat.',
        },
      },
      {
        say: 'Many scored systems count a repeat more heavily, because it shows a pattern. Here is a practice rule built on the model sheet from lesson 3.',
        board: {
          title: 'Practice scoring with repeats (real sheets differ)',
          lines: [
            'Start at 100',
            'Priority −5, priority foundation −3, core −1',
            'A repeat of any item counts double',
            'A 90+ · B 80–89 · C 70–79',
          ],
        },
      },
      {
        solve: {
          title: 'Score with a repeat',
          prompt: 'On the practice sheet (−5, −3, −1, repeats double): a follow-up finds 1 repeat priority violation, 1 new priority foundation violation and 3 new core violations. What is the score?',
          answer: 84,
          hints: [
            'The repeat priority counts double: 2 × 5 points.',
            '10 + 3 + 3 = 16 points off. Subtract from 100.',
          ],
          solution: 'Repeat priority: 5 × 2 = 10. Priority foundation: 3. Core: 3 × 1 = 3. Total off: 16. Score = 100 − 16 = 84, a B.',
          after: 'Without the repeat rule it would be 89. The pattern, not just the count, moved the score.',
        },
      },
      { say: 'Also look for the cause behind a repeat. If the cooler is warm again, ask whether anyone has a service number, a schedule, or a spare unit.' },
      {
        say: 'Inspection frequency also follows risk. A kitchen that cooks, cools and reheats raw meat is inspected more often than a store selling packaged chips.',
        board: {
          title: 'Why risk sets the schedule',
          lines: [
            'High risk: cooks, cools and reheats TCS food, serves many',
            'Medium risk: some cooking, mostly simple prep',
            'Low risk: packaged foods, drinks, little handling',
            'More visits for high risk, fewer for low, in most places',
            'A bad history can raise a place’s level',
          ],
        },
      },
      { say: 'The numbers differ by state: a high-risk kitchen may be seen two or three times a year, a low-risk shop once. Your agency’s plan is the rule.' },
      {
        check: {
          ask: 'Which place would most likely be inspected most often?',
          replies: ['A newsstand selling bottled soda', 'A bakery selling only wrapped crackers', 'A buffet that cooks, cools and reheats meats for 300 guests a day', 'A coffee cart selling packaged snacks'],
          right: 2,
          why: 'The buffet does the most risky steps and serves the most people. Risk and the number of customers set how often an inspector comes.',
        },
      },
      { say: 'Now write one. A follow-up finding is short, and it must stand on its own for someone who never saw the last report.' },
      {
        code: {
          title: 'Write the follow-up finding',
          kind: 'write',
          prompt: 'Last report: the walk-in measured 49°F. Today you probed it again and it reads 40°F. The unit was repaired on the 14th. Write a follow-up note saying what changed, with both temperatures and the rule.',
          starter: 'Cooler is fixed.',
          tests: [
            { name: '25 to 80 words', words: [25, 80] },
            { name: 'Gives the old reading, 49°F', uses: '\\b49\\s?(°|degrees)\\s?F', flags: 'i' },
            { name: 'Gives the new reading, 40°F', uses: '\\b40\\s?(°|degrees)\\s?F', flags: 'i' },
            { name: 'States the 41°F rule', uses: '\\b41\\s?(°|degrees)\\s?F', flags: 'i' },
            { name: 'Says it was corrected or repaired', uses: 'correct|repair|fixed|meets', flags: 'i' },
            { name: 'Leaves out opinion words', lacks: '\\b(dirty|gross|terrible|disgusting|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the unit and the old reading: “Walk-in cooler: measured 49°F at the last inspection.”',
            'Add today’s number and the rule: 40°F, and cold-held food must be 41°F or below.',
            'End by saying it is corrected and what was done: the unit was repaired.',
          ],
          solution: 'Walk-in cooler: measured 49°F at the last inspection. Today the unit measured 40°F with a probe, meeting the requirement that cold-held TCS food be 41°F or below. The compressor was repaired on the 14th. Item corrected.',
          review: 'Look for the old number, the new number, the rule, and a plain statement that the item is corrected. Reward facts and flag any opinion word.',
          after: 'Two numbers and a rule, and a reader knows exactly what changed.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a corrected item, a repeat, and a new violation?',
          example: 'Corrected means it now meets the rule. A repeat was cited before and is still wrong. New was not cited before.',
        },
      },
      { pause: PAUSE },
      { say: 'A follow-up closes the loop. Unit 2 gave you the practice. Next unit, you take the work into a real job.' },
    ],
    recap: [
      'A follow-up checks each cited item again: corrected, not corrected (a repeat), or something new.',
      'A repeat shows nothing changed, so it weighs more and moves a place up the enforcement ladder.',
      'Riskier places, those that cook, cool and reheat for many people, are inspected more often.',
      'Write what changed with the old reading, the new reading and the rule.',
    ],
    words: [
      { term: 'follow-up inspection', means: 'a return visit to check that cited violations were fixed' },
      { term: 'repeat violation', means: 'the same item cited again on a later inspection' },
      { term: 'corrected', means: 'a cited item that now meets the rule' },
      { term: 'risk category', means: 'the level assigned to a food business by how risky its food handling is' },
    ],
    homework: {
      deed: 'Re-measure and write a follow-up on something you fixed at home',
      how: '1. Think of one food-safety problem in your home kitchen, such as a warm fridge or a missing thermometer. 2. Write the first reading or observation with the date. 3. Fix it. 4. Measure it again a few days later. 5. Write a three-sentence follow-up with both readings, the rule, and whether it is corrected. Keep the page. 15 minutes.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eh304-9',
    title: 'The complaint call: a possible illness',
    minutes: 14,
    goals: [
      'Take an illness complaint and gather the facts an inspector needs',
      'Work out a timeline and an attack rate from what people ate',
      'Answer the person who called without diagnosing anyone',
    ],
    steps: [
      {
        say: 'Welcome to unit 3, the work itself. Your first case arrives the way most real ones do: an email at 8:40 on a Wednesday morning.',
        board: {
          title: 'EH 304 · Lesson 9: The complaint call',
          lines: [
            'The complaint arrives: Casa Verde taqueria',
            'Intake: the questions that matter',
            'Timeline and attack rate',
            'Visit the kitchen, then answer the caller',
          ],
        },
      },
      { say: 'It reads: “Three of us ate lunch at Casa Verde on Tuesday. Two of us were sick all night. Please check them.” It is signed Dana Ortiz.' },
      { say: 'You write nothing down yet except the time it came in. Then you call Dana, because an email is a lead, and a conversation is data.' },
      {
        say: 'Health departments use an intake form, usually a screen or a sheet. It asks the same questions every time, so no complaint is judged by who took it.',
        board: {
          title: 'Complaint intake: what you ask',
          lines: [
            'Who: name, phone, how many ate, how many are ill',
            'What each person ate and drank, and from where',
            'When they ate, and when each became ill',
            'Symptoms, and whether anyone saw a doctor',
            'Anyone else who ate there: a party, a delivery',
          ],
        },
      },
      { say: 'You are not a doctor, and you do not diagnose. If she is still sick, or has a fever or blood in her stool, tell her to call her own doctor.' },
      { say: 'Ask whether she kept anything, such as leftovers or the receipt. A receipt dates the meal and shows exactly what was bought.' },
      { say: 'One complaint is a lead, not an outbreak. You log it, and you check the log: has anyone else complained about Casa Verde lately?' },
      {
        check: {
          ask: 'The log shows a second, unrelated group complained about Casa Verde last week with the same symptoms. What does that change?',
          replies: ['Nothing: they are separate calls', 'It shows a possible pattern, so you act sooner and tell your supervisor or epidemiologist', 'You close the first one', 'You post a warning on the door'],
          right: 1,
          why: 'Two groups with no link and the same restaurant are a cluster. That is how most outbreaks first show up, so the case is raised the same day.',
        },
      },
      {
        say: 'Next you build a timeline. The gap between the meal and the first symptoms is a clue, though never proof, about which germ it was.',
        board: {
          title: 'Dana’s timeline',
          lines: [
            'Tuesday 12:30 PM: three coworkers eat lunch',
            'Wednesday 1:00 AM: Dana and Marco ill, vomiting',
            'Gap: 12 hours 30 minutes',
            'Norovirus often starts 12 to 48 hours after eating',
            'A fit is a lead: it does not name the cause',
          ],
        },
      },
      {
        solve: {
          title: 'Attack rate on the salsa',
          prompt: 'In a larger group of 12 people, 6 ate the salsa and 5 of them got sick. Of the 6 who did not eat it, 1 got sick. What percent of the salsa eaters became ill?',
          answer: 83.3,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Attack rate = ill ÷ total in the group, then × 100.',
            '5 ÷ 6 is about 0.833.',
          ],
          solution: 'Among salsa eaters 5 of 6 were ill: 5 ÷ 6 × 100 = 83.3%. Among the others, 1 of 6 = 16.7%. The gap points toward the salsa.',
          after: 'The gap between the two rates is the clue. A high rate in both groups would point away from the salsa.',
        },
      },
      { say: 'Then you go to the kitchen, the same day if you can, looking for what fits: the foods Dana named, and the risk factors behind them.' },
      {
        say: 'A complaint visit is not a routine inspection. You go in with the story, and you check what the story points at.',
        board: {
          title: 'What you check on a complaint visit',
          lines: [
            'The named foods: how made, held, cooled, reheated',
            'Probe temperatures, and the cooling and holding logs',
            'Any worker ill now or in the last days (the Big 6)',
            'Handwashing, gloves, and bare-hand contact',
            'Leftover food or ingredients to sample, if the lab wants it',
          ],
        },
      },
      {
        check: {
          ask: 'The salsa was made Monday and held warm on the line all day, and a cook “had a stomach bug last week.” What stands out most?',
          replies: ['Only the stomach bug: the salsa is a vegetable', 'Only the salsa: the cook’s health is private', 'Neither matters until a lab confirms it', 'Both: salsa held warm all day and a recently ill food handler fit the complaint'],
          right: 3,
          why: 'Cut tomato is a TCS food held at room temperature, and a worker ill within the last days is a Big 6 matter. Neither is proof, but both fit and both are acted on.',
        },
      },
      {
        lab: {
          title: 'Compare the food histories',
          at: 0,
          intro: 'Come to the demonstration table. I laid out three food histories on cards, one for each of Dana’s coworkers. Look for what the sick ones share.',
          steps: [
            {
              do: 'Read Dana’s card',
              see: 'Dana ate a chicken taco and chips with salsa. Ill from 1:00 AM, vomiting.',
            },
            {
              do: 'Read Marco’s and Priya’s cards',
              see: 'Marco ate a chicken taco and chips with salsa, and is ill. Priya ate a bean burrito with no salsa, and is well.',
            },
            {
              do: 'Compare the cards',
              ask: 'What do the two ill people share that Priya does not?',
              replies: ['Chicken taco and salsa', 'The same table', 'The same drink'],
              right: 0,
              why: 'Both ill ate the chicken taco and the salsa. Priya ate neither. Three people is far too few to prove it, but it tells you where to probe and sample.',
            },
            {
              do: 'Decide the next step',
              ask: 'What is your best next step?',
              replies: ['Close the restaurant on this alone', 'Close the complaint: three is too few', 'Inspect the kitchen today and ask about the salsa, the chicken and any ill workers'],
              right: 2,
              why: 'Three people do not prove a source, but they give you the questions to ask. You visit, check the named foods and ask about sick workers.',
            },
          ],
          record: 'In your own words: why do you compare what ill and well people ate?',
          after: 'The comparison does the detective work. The kitchen visit then tests whether the story holds up.',
        },
      },
      { say: 'Last, you answer Dana. A reply thanks her, says what you did, protects her privacy, and accuses no one. It is also a written record.' },
      {
        say: 'Keep it short and plain. She does not need your suspicions. She needs to know that her complaint was taken seriously and what happens now.',
        board: {
          title: 'The reply to the person who called',
          lines: [
            'Thank them, in the first line',
            'Say what you did: inspected on this date',
            'Say what comes next, in plain words, without blame',
            'Remind them to see a doctor if they are still ill',
            'Give a phone number for follow-up',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'You inspected Casa Verde this afternoon and found problems that you are acting on. Write a short email reply to Dana. Thank her, say what you did, say what comes next, and suggest she see her doctor if still ill.',
          starter: 'Dear Dana, your restaurant is bad and we will shut them down.',
          tests: [
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'Says an inspection was done', uses: 'inspect', flags: 'i' },
            { name: 'Mentions a doctor', uses: 'doctor|physician|health care provider|medical', flags: 'i' },
            { name: 'Offers a way to follow up', uses: 'phone|call|contact|reply', flags: 'i' },
            { name: 'Does not blame or accuse', lacks: '\\b(bad|shut them down|guilty|poison|liars?|filthy|disgusting)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks: “Thank you for reporting.” Then say what you did.',
            'Say what comes next without blaming: “We are following up on what we found.”',
            'Suggest a doctor if she is still ill and give a way to contact you.',
          ],
          solution: 'Dear Ms. Ortiz, thank you for reporting your illness. I inspected Casa Verde this afternoon and we are following up on what we found there. I cannot share more while this is under review. If you are still unwell, please see your doctor. Call me at the number below if more of your group becomes ill.',
          review: 'Look for thanks, what was done, what happens next, a doctor reminder and a way to follow up. Flag blame, diagnoses or promises about the outcome.',
          after: 'Short, warm and accurate. A complainant who feels heard will call again if more people get sick.',
        },
      },
      {
        note: {
          prompt: 'Write the first four questions you would ask on a complaint call, in your own words.',
          example: 'Who ate, what each one ate, when they ate, and when each became sick.',
        },
      },
      { pause: PAUSE },
      { say: 'A complaint is a puzzle with a clock on it. Gather facts, build the timeline, check what the story points at, and answer the person.' },
    ],
    recap: [
      'Treat a complaint as a lead: take the facts, log it, and check the log for a cluster.',
      'Build the timeline and compare what ill and well people ate; the attack rate shows where to look.',
      'On the visit, check the named foods, temperatures, logs and any ill workers.',
      'Reply to the caller with thanks and facts, no diagnosis and no blame, and keep it on file.',
    ],
    words: [
      { term: 'complaint', means: 'a report from the public about a suspected illness or unsafe practice' },
      { term: 'cluster', means: 'two or more illnesses linked in time or place that may share a cause' },
      { term: 'attack rate', means: 'the share of a group who became ill, written as a percent' },
      { term: 'incubation period', means: 'the time between eating a germ and the first symptoms' },
      { term: 'food history', means: 'a list of what a person ate and drank before becoming ill' },
    ],
    homework: {
      deed: 'Practice an intake form on a past food illness you or a friend had',
      how: '1. Choose a time you or someone you know got sick after a meal. Ask permission before using someone else’s story, and leave out names. 2. Write the intake questions from the board and fill them in. 3. Build the timeline from eating to first symptoms. 4. Note what you would check on a visit. 5. Write a three-line reply to the person. Do not try to diagnose. Keep the page. 25 minutes.',
      link: 'https://www.cdc.gov/food-safety/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eh304-10',
    title: 'HACCP plans and special processes',
    minutes: 14,
    goals: [
      'Say why vacuum packing and similar processes need a written plan',
      'Name the seven HACCP principles and a critical limit',
      'Check a HACCP monitoring log for deviations',
    ],
    steps: [
      {
        say: 'Most kitchens work by the Food Code’s plain rules. A few do something that those rules do not cover, and then a written plan stands in.',
        board: {
          title: 'EH 304 · Lesson 10: HACCP and special processes',
          lines: [
            'Why some processes need a plan',
            'The seven HACCP principles',
            'A critical limit and its log',
            'Reviewing a plan, and checking it on site',
          ],
        },
      },
      { say: 'Your case: Chef Lin opens a ramen shop and wants to cook chicken thighs, vacuum-seal them, and keep them in the fridge for five days.' },
      { say: 'Vacuum sealing removes oxygen. Some dangerous germs, like Clostridium botulinum, grow without oxygen, and Listeria grows even when it is cold.' },
      {
        say: 'That is why the Food Code treats reduced oxygen packaging, curing, smoking for preservation and a few other processes with extra care.',
        board: {
          title: 'Processes that often need a HACCP plan',
          lines: [
            'Reduced oxygen packaging, vacuum and sous vide for storage',
            'Curing and smoking food to preserve it',
            'Sprouting seeds or beans for sale',
            'Some shellfish tanks and unpasteurized juice',
            'Your own code lists them: check it',
          ],
        },
      },
      { say: 'In many cases the owner must give you the plan before starting, and sometimes the regulator also grants an approval called a variance.' },
      { say: 'You do not need to be a food scientist for this. You need to read a plan, watch the process and ask whether the two match.' },
      { say: 'HACCP stands for hazard analysis and critical control points. It was built for astronauts’ food, and it works the same way at a ramen shop.' },
      {
        say: 'Seven principles, in order. Each answers a plain question. You read the plan by checking that all seven are there.',
        board: {
          title: 'The seven HACCP principles',
          lines: [
            '1. Hazard analysis: what could go wrong?',
            '2. Critical control points: where is it controlled?',
            '3. Critical limits: what number must be met?',
            '4. Monitoring: who checks, how, how often?',
            '5. Corrective actions: what happens if the limit is missed?',
          ],
        },
      },
      {
        say: 'The last two are the ones owners forget, and they are the ones you can actually check on a visit.',
        board: {
          title: 'The last two principles',
          lines: [
            '6. Verification: how do we know the plan works?',
            '7. Records: logs kept, readings written, dates and initials',
            'Verification: calibrating thermometers, reviewing logs',
            'No record means it cannot be shown to have happened',
          ],
        },
      },
      {
        check: {
          ask: 'Chef Lin’s plan says the chicken must reach 165°F, and the packaged chicken must be held at 41°F or below. What is “41°F or below” called?',
          replies: ['A corrective action', 'A critical limit', 'A hazard analysis', 'A verification'],
          right: 1,
          why: 'A critical limit is the number that must be met at a critical control point. If a reading falls outside it, the corrective action begins.',
        },
      },
      {
        solve: {
          title: 'Count the deviations',
          prompt: 'Chef Lin’s plan has a critical limit of 41°F or below for packaged chicken. A week of readings is 38, 40, 41, 43, 39 and 45°F. How many readings are outside the limit?',
          answer: 2,
          hints: [
            'The limit is 41°F or below. 41 itself meets it.',
            '43 and 45 are above 41. Count the others.',
          ],
          solution: '38, 39, 40 and 41 meet the limit. 43 and 45 are above 41°F, so 2 readings are deviations. Each needs a corrective action written beside it.',
          after: 'The readings alone are not enough: each deviation needs a written fix beside it.',
        },
      },
      { say: 'A good plan names the corrective action in advance. For a 43°F reading: isolate the batch, check the fridge, discard it if it cannot be proven safe.' },
      { say: 'On a visit you read the plan first, then watch the process it describes, then open the log. A plan that no one follows is only paper.' },
      {
        check: {
          ask: 'Chef Lin has a plan on paper, but the log has no entries for the last three weeks. What do you tell him?',
          replies: ['Nothing: the plan exists, so it is followed', 'Records are required: without them control cannot be shown', 'Only the plan matters; logs are optional', 'Write a core item for tidiness'],
          right: 1,
          why: 'HACCP is a system: the plan is followed and recorded. An empty log means monitoring did not happen or was not written, and the product cannot be proven safe.',
        },
      },
      {
        lab: {
          title: 'Read the HACCP log',
          at: 1,
          intro: 'Come to the testing bench. Bettina pinned a HACCP log from a ramen shop with some readings and some gaps. Read it as you would on a visit.',
          steps: [
            {
              do: 'Read Monday’s entry',
              see: 'Mon: chicken thighs, cooked to 168°F, sealed 4 PM. Cooled 135°F to 70°F in 90 minutes and to 41°F in 5 hours in all. Initials: L.',
            },
            {
              do: 'Judge Monday',
              ask: 'Does Monday meet the plan’s limits?',
              replies: ['Yes: 168°F meets 165°F and 5 hours is within 6', 'No: it should have been chilled in 2 hours', 'No: it was sealed too late'],
              right: 0,
              why: 'The cooked temperature is above 165°F, and the cooling meets both clocks: 70°F within 2 hours and 41°F within 6. The entry is initialed. It meets the limits.',
            },
            {
              do: 'Read Wednesday’s entry',
              see: 'Wed: packaged chicken measured 46°F at 10 AM. No action written. Initials: L.',
            },
            {
              do: 'Judge Wednesday',
              ask: 'What is missing?',
              replies: ['Nothing: it was measured', 'A corrective action beside the deviation', 'The cook’s signature'],
              right: 1,
              why: '46°F is over the 41°F limit. A reading alone is not control: the plan requires an action, such as isolating and checking the product. It is not written.',
            },
            {
              do: 'Read Friday’s line',
              see: 'Fri: blank. The bag of chicken dated last Saturday is on the shelf.',
            },
            {
              do: 'Decide what to do with the product',
              ask: 'What is the right call on the old bag?',
              replies: ['Leave it: it is sealed', 'Discard it: it has passed its date and its record is missing', 'Taste it'],
              right: 1,
              why: 'The bag is past its shelf life, and the missing record means no one can show it stayed cold. The product cannot be proven safe, so it is discarded.',
            },
          ],
          record: 'In your own words: why is a missing log entry treated as seriously as a missed temperature?',
          after: 'The paperwork is the process. If it is not written down, you cannot show that it happened.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a HACCP plan do that the Food Code’s plain rules cannot?',
          look: ['process', 'critical', 'limit', 'monitor'],
          model: 'The Food Code’s rules cover usual practice. A HACCP plan covers a special process by naming the hazard, the control point, the number that must be met, how it is checked, what happens if it is missed and the records that prove it.',
        },
      },
      { pause: PAUSE },
      { say: 'Your job here is not to write the plan. It is to read it, compare it to the process, and look at the records.' },
    ],
    recap: [
      'Special processes, such as vacuum packing for storage and curing, often need a written HACCP plan.',
      'The seven principles: hazard analysis, control points, limits, monitoring, corrective actions, verification, records.',
      'A critical limit is the number that must be met; a reading outside it needs a written corrective action.',
      'On a visit, read the plan, watch the process, and check the log for gaps and for deviations with no action.',
    ],
    words: [
      { term: 'HACCP', means: 'Hazard Analysis and Critical Control Points: a written system for controlling a special food process' },
      { term: 'critical control point', means: 'a step where a hazard can be controlled, such as cooking or chilling' },
      { term: 'critical limit', means: 'the number that must be met at a control point, such as 41°F or below' },
      { term: 'deviation', means: 'a reading or event outside a critical limit' },
      { term: 'variance', means: 'written approval from the regulator to use a process the Food Code does not allow outright' },
      { term: 'reduced oxygen packaging', means: 'packing food with air removed, such as vacuum sealing' },
    ],
    homework: {
      deed: 'Write a one-page HACCP-style plan for a home food process you do',
      how: '1. Choose something you really make ahead, such as meal-prep chicken or a big pot of soup. 2. Write the hazard, the control step and the critical limit with a number. 3. Say how you will check it and how often. 4. Write what you will do if the number is missed. 5. Keep a log for three days. Use a digital thermometer and keep food safe. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eh304-11',
    title: 'Food trucks, markets and pop-up events',
    minutes: 13,
    goals: [
      'Name what a food truck needs that a restaurant gets from its building',
      'Size a wastewater tank and read a temporary event permit',
      'Tell an event organizer in plain words what a vendor must have',
    ],
    steps: [
      {
        say: 'A restaurant has a building. A truck or a market tent has a trailer, a canopy and a lot of rules about where its water comes from.',
        board: {
          title: 'EH 304 · Lesson 11: Trucks, markets and pop-ups',
          lines: [
            'Mobile units and their base kitchen',
            'Water, handwashing and wastewater',
            'Temporary events and their permits',
            'Telling an organizer what a vendor needs',
          ],
        },
      },
      { say: 'Your case: Rosa wants to sell tamales from a truck and from a stall at a three-day street fair. You review her plan, then you inspect.' },
      { say: 'Before a truck is licensed, you read its plans: layout, equipment, water tanks, menu. This plan review is cheaper than fixing a truck later.' },
      {
        say: 'A truck is a kitchen without a building, so something else has to do the building’s jobs. That something is the base of operations.',
        board: {
          title: 'What a truck needs from its base',
          lines: [
            'A base kitchen or commissary: storage and food prep space',
            'A place to fill fresh water and empty wastewater',
            'A place to clean and sanitize equipment',
            'Records or an agreement showing the base is used',
            'Many places require a return to base on a schedule',
          ],
        },
      },
      { say: 'Ask for the commissary agreement in writing. A truck with no base is one that dumps wastewater in a lot, and that is the first thing neighbors report.' },
      {
        say: 'The sink and the tanks are what you check on board. Handwashing comes first, as in every kitchen, and it needs warm running water.',
        board: {
          title: 'Water on a mobile unit',
          lines: [
            'A handwashing sink with warm water, soap and paper towels',
            'Water at least 100°F at the handwash sink',
            'A fresh water tank filled from an approved source',
            'A wastewater tank, larger than the fresh tank',
            'Hand sanitizer does not replace washing',
          ],
        },
      },
      { say: 'The wastewater tank must be bigger than the fresh tank, since used water carries everything down the drain. A common rule: 15 percent bigger.' },
      {
        solve: {
          title: 'Size the waste tank',
          prompt: 'Rosa’s truck has a 40-gallon fresh water tank. Her local code says the wastewater tank must be at least 15% larger than the fresh tank. What is the smallest waste tank, in gallons?',
          answer: 46,
          unit: 'gallons',
          hints: [
            '15% of 40 is 0.15 × 40.',
            'Add that to 40 gallons.',
          ],
          solution: '15% of 40 = 6 gallons. 40 + 6 = 46 gallons at least. A 40-gallon waste tank would overflow before the fresh tank ran out.',
          after: 'Your code sets the real percent. Always read it first and use its number.',
        },
      },
      {
        check: {
          ask: 'Rosa’s truck passes plan review but has no handwashing sink, just a bottle of sanitizer on the counter. What is the finding?',
          replies: ['None: sanitizer cleans hands', 'A core item only', 'A missing handwashing sink: it is required, and sanitizer is no substitute', 'Fine for a short event'],
          right: 2,
          why: 'Handwashing with soap and warm water removes soil and germs. Hand sanitizer works only on clean hands. A mobile unit must have a working handwashing sink.',
        },
      },
      {
        say: 'Temporary events work the same way, in a smaller package. A booth that runs for a short time, up to 14 days in the Food Code, gets a temporary permit.',
        board: {
          title: 'The temporary event booth',
          lines: [
            'Permit for the event dates, often applied for ahead',
            'Overhead cover, a clean floor or ground cover',
            'Handwashing setup: a container with a spigot, soap, towels',
            'A thermometer, and a cold chain: coolers with ice',
            'Limited menu, food from approved sources',
          ],
        },
      },
      { say: 'Temporary booths often use a spigot container, soap, a wastewater bucket and paper towels instead of a sink. That is allowed, but it must be set up.' },
      { say: 'Organizers matter as much as vendors. A fair with sixty booths and one organizer who reads the rules is far easier to inspect than one with no plan.' },
      {
        check: {
          ask: 'At a fair, a vendor sells burgers from a cooler of ice-melt water with the raw patties floating beside bottled drinks. What is the most urgent issue?',
          replies: ['The sign is too small', 'The water is cold', 'Bottled drinks should never be kept on ice', 'Raw patties in melt water, touching drinks: contamination and uncontrolled temperature'],
          right: 3,
          why: 'Raw meat in standing melt water can drip and contaminate things eaten without cooking. It also may not be at 41°F. Raw foods go in a separate, drained, cold container.',
        },
      },
      {
        lab: {
          title: 'Walk the model truck',
          at: 0,
          intro: 'Come to the demonstration table. I set up a model of a food truck’s interior. Step through it as you would a real one.',
          steps: [
            {
              do: 'Check the handwashing sink',
              see: 'A small sink with soap and towels. The tap runs cold, and the water heater has not been turned on.',
            },
            {
              do: 'Judge the sink',
              ask: 'What is the finding?',
              replies: ['None: there is a sink', 'Water must be at least 100°F: the heater must be on and the water checked', 'Add more soap'],
              right: 1,
              why: 'The unit has the sink, but warm water is part of the requirement. Turn on the heater and measure it. At least 100°F is the Food Code figure.',
            },
            {
              do: 'Look under the counter',
              see: 'The fresh tank holds 40 gallons and the waste tank holds 40 gallons. The waste gauge is nearly full.',
            },
            {
              do: 'Judge the tanks',
              ask: 'What is wrong with the tanks?',
              replies: ['The waste tank is not larger than the fresh tank', 'The tanks should be empty', 'The gauges are the wrong color'],
              right: 0,
              why: 'The waste tank must hold more than the fresh tank. At equal size it overflows before the fresh water runs out. That is both a design and a drainage hazard.',
            },
            {
              do: 'Ask for the commissary letter',
              see: 'Rosa shows a signed agreement with a base kitchen for storage, prep and waste dumping.',
            },
            {
              do: 'Judge the letter',
              ask: 'What do you do with the agreement?',
              replies: ['Ignore it', 'Read it, note the base’s name and address, and keep a copy', 'Throw it away'],
              right: 1,
              why: 'The base of operations is part of the permit. You record who and where, and may phone the base to confirm.',
            },
          ],
          record: 'In your own words: why does a truck need a base kitchen even if it has a sink?',
          after: 'A truck is a kitchen on wheels, but the building’s jobs still have to be done somewhere.',
        },
      },
      { say: 'Last, you write to the organizer of the fair. Your email is a checklist in plain words, short enough for a busy volunteer to read.' },
      {
        code: {
          title: 'Email the organizer',
          kind: 'write',
          prompt: 'Write a short, friendly email to a street fair organizer telling food vendors what they must have: a permit, a handwashing setup, a thermometer and cold food kept at 41°F or below. Add a deadline and a way to ask questions.',
          starter: 'Vendors need to follow the rules or they will be shut down.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'Mentions the permit', uses: 'permit', flags: 'i' },
            { name: 'Mentions handwashing', uses: 'hand\\s?wash|wash(ing)? hands|handwashing', flags: 'i' },
            { name: 'Gives the 41°F cold rule', uses: '\\b41\\s?(°|degrees)\\s?F', flags: 'i' },
            { name: 'Mentions a thermometer', uses: 'thermometer', flags: 'i' },
            { name: 'Offers a way to ask questions', uses: 'phone|call|email|contact|question', flags: 'i' },
          ],
          hints: [
            'Open friendly: “Thank you for organizing the fair. Here is what each food vendor needs.”',
            'List the four things: a permit, a handwashing setup, a thermometer and cold food at 41°F or below.',
            'End with a deadline for permit applications and how to reach you.',
          ],
          solution: 'Thank you for organizing the fair. Each food vendor needs a temporary food permit, a handwashing setup with soap, warm water and paper towels, and a thermometer in every cooler. Cold food must stay at 41°F or below. Please send permit applications by the first of the month. Call me with any questions at the number below.',
          review: 'Look for the permit, handwashing, thermometer and 41°F rule, plus a friendly tone, a deadline and a way to ask. Flag threats.',
          after: 'Short, friendly and specific. Vendors follow a list they can actually read.',
        },
      },
      {
        note: {
          prompt: 'List the things a food truck needs that a building-based restaurant gets for free.',
          example: 'A base kitchen, fresh water tank, a larger wastewater tank, hot water at the handwashing sink.',
        },
      },
      { pause: PAUSE },
      { say: 'Wherever a kitchen goes, the same questions go with it: where do hands get washed, where does water come from, and where does it go.' },
    ],
    recap: [
      'A truck needs a base of operations for storage, water, waste and cleaning, and a written agreement to prove it.',
      'A mobile unit needs a handwashing sink with water at least 100°F; sanitizer does not replace washing.',
      'The wastewater tank must be larger than the fresh tank, often by at least 15 percent: check the code.',
      'Temporary events use a short permit, a simple handwash setup and strict cold holding; organizers need a checklist.',
    ],
    words: [
      { term: 'commissary', means: 'a base kitchen where a truck stores food, prepares it, cleans equipment and dumps waste' },
      { term: 'plan review', means: 'the regulator’s check of a design before a food business is built or licensed' },
      { term: 'temporary food establishment', means: 'a booth or stand operating at one event for a short, set time' },
      { term: 'wastewater tank', means: 'the tank that holds used water from sinks until it is emptied properly' },
      { term: 'potable water', means: 'water that is safe to drink and use for food' },
    ],
    homework: {
      deed: 'Look up your local rules for a mobile food unit and make a checklist',
      how: '1. Search your county or city health department website for “mobile food unit” or “temporary food permit”. 2. Find the permit application and what it requires: base of operations, water, handwashing, fees and dates. 3. Write a one-page checklist of the requirements in your own words. 4. Note how far ahead you must apply. Keep the page. 25 minutes.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eh304-12',
    title: 'Allergens and the closing conference',
    minutes: 13,
    goals: [
      'Name the nine major food allergens and the cross-contact risk',
      'Check a kitchen’s allergen practices and the person in charge’s knowledge',
      'Run a closing conference and put it in a clear email',
    ],
    steps: [
      {
        say: 'Last case in this unit. An allergic reaction is not like a stomach bug. It can start in minutes and it can be fatal, so you treat it as a priority.',
        board: {
          title: 'EH 304 · Lesson 12: Allergens, the closing conference',
          lines: [
            'The nine major food allergens',
            'Cross-contact, not cross-contamination',
            'What the person in charge must know',
            'The closing conference and the email',
          ],
        },
      },
      { say: 'Your case: a customer with a peanut allergy says she had a reaction after eating at a pad thai restaurant. You inspect, and then you meet the owner.' },
      {
        say: 'In the U.S., nine foods cause most serious allergic reactions. Every food worker should be able to say them without looking.',
        board: {
          title: 'The nine major food allergens',
          lines: [
            'Milk · eggs · fish · crustacean shellfish',
            'Tree nuts · peanuts',
            'Wheat · soybeans · sesame',
            'Sesame was added to the list in 2023',
            'Many more foods can cause reactions: these are the nine in law',
          ],
        },
      },
      { say: 'Peanuts are not tree nuts. They are legumes, but people with one allergy may have the other, and both are on the list.' },
      {
        say: 'The key word is cross-contact. Cross-contamination moves germs. Cross-contact moves a food’s proteins, and a few crumbs can be enough.',
        board: {
          title: 'Cross-contact: how it happens',
          lines: [
            'The same spoon, board or knife used for two foods',
            'Shared fryer oil, grill or pasta water',
            'A garnish picked off, with the food left on the plate',
            'Unwashed hands or gloves, then another dish',
            'Heat and sanitizer do not destroy it; washing removes it',
          ],
        },
      },
      { say: 'A “peanut-free” order needs clean hands, surface and utensils, and a shared fryer needs a different plan. Picking peanuts off does nothing.' },
      {
        check: {
          ask: 'A cook fries shrimp in a pot, then uses the same oil for fries sold to an allergic customer. What is the problem?',
          replies: ['None: hot oil kills shellfish protein', 'Cross-contact: shellfish protein stays in shared oil', 'Fries are always safe', 'The oil is too hot'],
          right: 1,
          why: 'Heat does not destroy the allergen. Shared oil carries shrimp protein into the fries. A separate fryer or clean oil is needed.',
        },
      },
      { say: 'The Food Code requires the person in charge to name the major allergens, explain their effects, and know what the kitchen does about them.' },
      { say: 'Test it simply: ask the manager to name the nine, show where allergens are listed, and say what happens when a guest says “I’m allergic.”' },
      {
        check: {
          ask: 'You ask the manager what happens when a guest says “I’m allergic to peanuts.” He says, “We just take the peanuts off.” What do you note?',
          replies: ['Nothing: that is enough', 'He knows the risk, so he passes', 'The person in charge does not know cross-contact, so training is needed', 'It is not covered by the Food Code'],
          right: 2,
          why: 'Removing the peanuts leaves the protein behind. The person in charge must know about allergens, so you write it and recommend training.',
        },
      },
      {
        lab: {
          title: 'Spot the cross-contact',
          at: 0,
          intro: 'Come to the demonstration table. I set up a model prep line for a pad thai kitchen. Look for ways allergen protein could move.',
          steps: [
            {
              do: 'Look at the wok station',
              see: 'One wok and one spatula are used for chicken with peanuts and for tofu dishes. They are wiped, not washed, between orders.',
            },
            {
              do: 'Judge the wok',
              ask: 'What is the concern?',
              replies: ['None: they are wiped', 'Peanut protein carried to dishes ordered without peanuts', 'The spatula is the wrong size'],
              right: 1,
              why: 'Wiping does not remove protein. Wash, rinse and sanitize the wok and spatula between an allergen dish and a dish for an allergic guest.',
            },
            {
              do: 'Look at the menu',
              see: 'The menu has no allergen notes. A staff list on the wall names only “nuts.”',
            },
            {
              do: 'Judge the information',
              ask: 'What should you recommend?',
              replies: ['Nothing: nuts covers it', 'A clear allergen list naming each major allergen in each dish, for staff and guests', 'Remove the menu'],
              right: 1,
              why: 'Guests and staff need specific information. “Nuts” hides peanuts, tree nuts, and sesame. A dish-by-dish list helps everyone.',
            },
            {
              do: 'Look at the garnish bowl',
              see: 'Crushed peanuts sit in an open bowl beside the bean sprouts, with the same scoop for both.',
            },
            {
              do: 'Judge the bowl',
              ask: 'What would you change?',
              replies: ['Nothing', 'Give the peanuts their own covered container and scoop, away from other garnishes', 'Mix them together'],
              right: 1,
              why: 'A shared scoop moves peanut pieces into other dishes. Separate, labeled containers and scoops prevent it.',
            },
          ],
          record: 'In your own words: why does a cook have to wash, not just wipe, after handling an allergen?',
          after: 'The same three habits catch most cross-contact: separate tools, clean hands and clear information.',
        },
      },
      { say: 'Now the conversation. At the end of every inspection you hold a closing conference with the person in charge, at a table if you can. Do not rush it.' },
      {
        say: 'The conference follows an order. It keeps it calm, and it makes sure no one hears about a closure from a piece of paper.',
        board: {
          title: 'The closing conference',
          lines: [
            'Start with what was done well, honestly',
            'Go through each violation: what, where, how much, the rule',
            'Say what was corrected and what is still due, and by when',
            'Say what happens next, including a re-inspection',
            'Ask for questions and sign the report together',
          ],
        },
      },
      { say: 'Stay calm if the owner is angry. Repeat the fact and the rule. If he asks about appealing, tell him how, and do not argue.' },
      {
        say: 'Afterward you email the owner a summary. It repeats what you said aloud, so nothing is lost and no one can say it was not told.',
        board: {
          title: 'The summary email to the owner',
          lines: [
            'Thank them for their time, first line',
            'The date, and that a report is attached',
            'The most important items and when they are due',
            'The re-inspection date, or when to expect it',
            'How to reach you with questions',
          ],
        },
      },
      {
        code: {
          title: 'Summary email to the owner',
          kind: 'write',
          prompt: 'You found two things at the pad thai restaurant: a shared wok and spatula used for peanut dishes and others, and no allergen list on the menu. Write a short email to the owner that thanks him, names both items, says what is due, and gives a way to reach you.',
          starter: 'Your restaurant has allergen problems. Fix them or we will close you.',
          tests: [
            { name: '55 to 130 words', words: [55, 130] },
            { name: 'Thanks him', uses: 'thank', flags: 'i' },
            { name: 'Names the wok or spatula', uses: 'wok|spatula|utensil', flags: 'i' },
            { name: 'Names the menu or allergen list', uses: 'menu|allergen list|list of allergens', flags: 'i' },
            { name: 'Says when items are due', uses: 'by |within|due|re-?inspect|follow-?up', flags: 'i' },
            { name: 'Gives a way to reach you', uses: 'phone|call|email|contact|reply', flags: 'i' },
            { name: 'Leaves out threats', lacks: '\\b(close you|shut you|fine you|lawsuit|sue)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks for the time and say the report is attached.',
            'Name the two items plainly: the shared wok and spatula, and no allergen list on the menu.',
            'Say when they are due and when you will return, then give your phone number.',
          ],
          solution: 'Thank you for your time during today’s inspection. The report is attached. Two items need attention: the wok and spatula used for peanut dishes were also used for other orders, and the menu has no allergen list. Please wash and sanitize utensils between those orders and post an allergen list by Friday. I will return next week to follow up. Call me with any questions at the number below.',
          review: 'Look for thanks, the two items, a due date or re-inspection and a way to reach the inspector. Flag threats and vague words.',
          after: 'Clear, calm and complete. The owner has the plan in writing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between cross-contamination and cross-contact?',
          look: ['germs', 'protein', 'allergen', 'wash'],
          model: 'Cross-contamination moves germs, and cooking can kill them. Cross-contact moves a food’s allergen protein, which heat and sanitizer do not destroy, so tools and hands must be washed.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 gave you four real cases. Next unit you run one of your own, in your own kitchen.' },
    ],
    recap: [
      'Nine foods are the major allergens in the U.S.: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame.',
      'Cross-contact moves allergen protein; heat and sanitizer do not remove it, so tools and hands are washed.',
      'The person in charge must know the major allergens and what the kitchen does for an allergic guest.',
      'Hold a calm closing conference and email a summary with the items, the due dates and your contact.',
    ],
    words: [
      { term: 'major food allergen', means: 'one of the nine foods most often behind serious allergic reactions in the U.S.' },
      { term: 'cross-contact', means: 'the transfer of an allergen’s protein from one food to another' },
      { term: 'person in charge', means: 'the manager on duty who is responsible for following the Food Code' },
      { term: 'closing conference', means: 'the talk at the end of an inspection where findings are explained' },
      { term: 'anaphylaxis', means: 'a severe, fast and sometimes deadly allergic reaction needing emergency care' },
    ],
    homework: {
      deed: 'Write a plain-words allergen safety plan for a kitchen you use',
      how: '1. Look at your kitchen or a place you cook for others. 2. Write the nine major allergens from memory, then check them against the list on the linked page. 3. List the shared tools, such as spoons, boards, toasters and oil. 4. Write four rules to prevent cross-contact. 5. Ask anyone you cook for about allergies before you start. Keep the page. 25 minutes.',
      link: 'https://www.foodallergy.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eh304-13',
    title: 'Project: plan your kitchen audit',
    minutes: 13,
    goals: [
      'Choose a scope for a real audit of a kitchen you may inspect',
      'Build a checklist and a scoring sheet from the five risk factors',
      'Write a one-page plan with what, when and how you will measure',
    ],
    steps: [
      {
        say: 'Welcome to unit 4, your project. Over four lessons you will inspect one real kitchen, fix what you find, and show the proof. The kitchen is yours.',
        board: {
          title: 'EH 304 · Lesson 13: Plan your kitchen audit',
          lines: [
            'The project: a food-safety audit of a home kitchen',
            'Four sittings: plan, do, check, finish',
            'Scope, checklist and scoring sheet',
            'Tools you will need',
          ],
        },
      },
      { say: 'The project is a food-safety audit and fix-it plan for a home kitchen. You will measure, score, fix and measure again, exactly as an inspector would.' },
      {
        say: 'Only a kitchen you live in, or one whose owner agrees, belongs in your audit. Never walk into someone’s kitchen or a business and play inspector.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: scope, checklist, scoring sheet, tools',
            '14 Do: walk it, measure it, write the findings',
            '15 Check: verify your readings, fix, measure again',
            '16 Finish: report, before and after, and how to show it',
          ],
        },
      },
      { say: 'Your scope says what is in and out, such as “my apartment’s kitchen, fridge and freezer, over one week.” A clear scope keeps the work doable.' },
      { say: 'Ask whoever shares the kitchen for permission, and tell them why. You are doing this to improve things, not to blame anyone for how it is now.' },
      {
        say: 'A checklist turns the five risk factors from lesson 1 into things you can look at. Build it once, then use it as an inspector uses a form.',
        board: {
          title: 'A home kitchen checklist, by risk factor',
          lines: [
            'Sources: where food is bought; nothing past date',
            'Cooking and reheating: probe results, leftovers to 165°F',
            'Holding: fridge at 41°F or below, freezer at 0°F',
            'Equipment: raw below ready-to-eat, clean boards, cloths',
            'Hygiene: handwashing, sick-person rule, cleaning',
          ],
        },
      },
      { say: 'Add the habits from unit 2: a cooling test on a pot of leftovers, date marks on opened foods, and a check on how you clean boards and cloths.' },
      {
        check: {
          ask: 'Which item belongs on your audit’s scope?',
          replies: ['The restaurant down the street', 'A neighbor’s kitchen, without telling them', 'My own kitchen and fridge for one week', 'A friend’s food truck, as a surprise'],
          right: 2,
          why: 'Only a kitchen you live in, or one whose owner agrees, belongs here. Inspecting other people’s places is the work of licensed inspectors, with the legal authority to do it.',
        },
      },
      {
        say: 'Use the practice scoring sheet from lesson 3, so a before score and an after score mean something. It is a teaching tool, not a grade for your family.',
        board: {
          title: 'Your scoring sheet',
          lines: [
            'Start at 100',
            'Priority violation: −5 each',
            'Priority foundation: −3 each',
            'Core: −1 each',
            'Write the number you measured beside every finding',
          ],
        },
      },
      {
        say: 'Gather your tools before the audit. Nothing here is costly. The thermometers are the only thing you may need to buy.',
        board: {
          title: 'Tools',
          lines: [
            'A digital probe thermometer, about the price of a lunch',
            'A fridge and freezer thermometer, even cheaper',
            'Tape and a pen for date marks, a notebook or phone',
            'A timer, and a glass of crushed ice for the ice-point check',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you write the checklist and scoring sheet before you measure anything?',
          replies: ['To make the project look longer', 'So you cannot change the rules after seeing the results', 'Because the thermometer requires it', 'To save buying a thermometer'],
          right: 1,
          why: 'Fixed rules make the before and after scores comparable and honest. An inspector does not invent a rule while looking at a kitchen.',
        },
      },
      { say: 'Keep the audit kind. Your housemates will cooperate with a project that helps them, and they will not with one that feels like a trial.' },
      { say: 'Decide when each part happens. A week is a good frame: measure the fridge across several days, run one cooling test, and walk the kitchen once.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan in one short paragraph: the kitchen you will audit, who agrees, what you will measure (the fridge, a cooling test, handwashing and storage), the scoring sheet and when you will do each part.',
          starter: 'I will audit a kitchen.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Names the kitchen', uses: 'my (own )?(kitchen|apartment|home|house)|our kitchen|household', flags: 'i' },
            { name: 'Mentions the fridge or the 41°F rule', uses: 'fridge|refrigerator|41', flags: 'i' },
            { name: 'Mentions a cooling or probe test', uses: 'cooling|cool |probe|thermometer', flags: 'i' },
            { name: 'Mentions the scoring sheet', uses: 'scor|points|100', flags: 'i' },
            { name: 'Says when', uses: 'week|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday|by ', flags: 'i' },
          ],
          hints: [
            'Start with the scope: whose kitchen and for how long.',
            'List what you will measure: the fridge at 41°F, a cooling test with a probe, handwashing and storage.',
            'Finish with the scoring sheet from 100 and a date for each part.',
          ],
          solution: 'I will audit my own apartment kitchen over one week, with the agreement of my roommate. I will check the fridge twice a day with a thermometer against the 41°F rule, run one cooling test on a pot of soup with a probe, and walk the kitchen once for storage, boards, cloths and handwashing. I will score the findings from 100 using the model sheet. I will measure Monday to Wednesday, fix by Friday and measure again Saturday.',
          review: 'Look for a clear scope, permission, what will be measured, the scoring sheet and dates. Reward specifics and flag anything that is not his own kitchen.',
          after: 'A plan this clear is half the audit done. Everything else is following it.',
        },
      },
      {
        note: {
          prompt: 'List the five checklist headings of your audit in your own words, with one thing you will look at under each.',
          example: 'Holding: the fridge is at 41°F or below, and I will read it twice a day.',
        },
      },
      { pause: PAUSE },
      { say: 'Scope, checklist, scoring sheet, tools, dates. Next lesson, you walk the kitchen with your clipboard.' },
    ],
    recap: [
      'The project is a food-safety audit of a kitchen you live in, in four sittings: plan, do, check, finish.',
      'Write the scope, the checklist from the five risk factors and the scoring sheet before measuring.',
      'Gather a probe thermometer, a fridge thermometer, tape, a notebook and a glass of ice.',
      'Never audit a place you have no right to: only a kitchen you live in, or one whose owner agrees.',
    ],
    words: [
      { term: 'scope', means: 'what an audit covers and what it leaves out' },
      { term: 'checklist', means: 'a fixed list of things to look at, used the same way every time' },
      { term: 'baseline', means: 'the first measurement, before any fixes, that later ones are compared with' },
      { term: 'audit', means: 'a planned, written check of a place against a set of rules' },
    ],
    homework: {
      deed: 'Write your audit plan, checklist and scoring sheet for your own kitchen',
      how: '1. Write one paragraph naming the kitchen, who agrees and when you will do each part. 2. Build a checklist with five headings, the five risk factors, and two or three things to look at under each. 3. Copy the scoring sheet: start at 100, take off 5, 3 or 1. 4. Buy or find a probe thermometer and a fridge thermometer. 5. Tell the other people in the kitchen what you are doing. Keep the pages. 30 minutes.',
      link: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eh304-14',
    title: 'Project: walk the kitchen and measure',
    minutes: 14,
    goals: [
      'Walk a kitchen in the order of the food’s path and record facts',
      'Take reliable fridge, cooling and reheating readings',
      'Write each finding with what, where, how much, the rule and the fix',
    ],
    steps: [
      {
        say: 'Today you do the work. You walk your kitchen the way an inspector walks one, and you write down what is there, not what you hoped was there.',
        board: {
          title: 'EH 304 · Lesson 14: Walk the kitchen and measure',
          lines: [
            'Walk the food’s path: in, store, prepare, cook, hold, cool',
            'Reliable readings: fridge, freezer, cooling, reheating',
            'Write findings with a number and a rule',
            'Photos, notes and your baseline score',
          ],
        },
      },
      { say: 'Observe first, measure second. Stand in the kitchen for a few minutes and watch how it is used, or think back on how you used it this week.' },
      {
        say: 'Walk the food’s path from the front door to the plate. Each stop has a few things to look at.',
        board: {
          title: 'The food’s path through your kitchen',
          lines: [
            'In: bags unloaded, cold food put away first',
            'Store: fridge order, freezer, shelf, date marks',
            'Prepare: boards, knives, hands, cloths',
            'Cook and reheat: probe the thickest part',
            'Hold and cool: leftovers, the cooling test',
          ],
        },
      },
      {
        say: 'A fridge’s dial or built-in display shows the air. Food is what matters, so put the thermometer in a glass of water on the middle shelf.',
        board: {
          title: 'A real fridge reading',
          lines: [
            'Put a thermometer in a glass of water, middle shelf',
            'Leave it 5 to 8 hours or overnight before reading',
            'Read at the same times for three days, write each',
            'Target: 41°F or below (home guidance: 40°F). Freezer: 0°F',
            'Do not open the door just before you read',
          ],
        },
      },
      { say: 'The glass of water changes temperature slowly, like a food does. A thermometer hanging in the air bounces up and down every time you open the door.' },
      {
        check: {
          ask: 'You read the fridge’s air thermometer right after loading groceries and it says 46°F. What is the best next step?',
          replies: ['Write 46°F as the fridge’s temperature', 'Throw all the food out', 'Ignore it', 'Check again with a thermometer in water after several hours, door closed'],
          right: 3,
          why: 'Opening the door lets warm air in, and a fresh load warms the shelf. Read in a glass of water after the fridge has settled, then write the number.',
        },
      },
      { say: 'Next the cooling test. Cook soup or rice, take its temperature when it is at least 135°F, note the time, and portion it into shallow containers.' },
      {
        solve: {
          title: 'How long did Stage 1 take?',
          prompt: 'Your soup was 140°F at 6:00 PM. You split it into shallow pans and it read 70°F at 7:35 PM. Stage 1 allows 2 hours. How many minutes did you have to spare?',
          answer: 25,
          unit: 'minutes',
          hints: [
            '6:00 PM to 7:35 PM is 1 hour 35 minutes, which is 95 minutes.',
            'Two hours is 120 minutes. Subtract.',
          ],
          solution: '6:00 to 7:35 is 95 minutes. Two hours is 120 minutes. 120 − 95 = 25 minutes to spare. Now it has until midnight (6 hours in all) to reach 41°F.',
          after: 'Write the time and the temperature on your log as you go. Memory does not count.',
        },
      },
      { say: 'Write the time you start and the time you finish. The two numbers together tell you how fast your stove and your pans really are.' },
      { say: 'Do the reheating test too, on leftovers: heat them until a probe in the middle reads 165°F, and write the time it took and the number.' },
      {
        check: {
          ask: 'Leftover lasagna reads 150°F in the center after two minutes in the microwave. What do you do?',
          replies: ['Keep heating, stirring or rotating, until it reaches 165°F, then let it stand', 'Serve it: it is hot', 'Stop: 150°F is enough for all foods', 'Put it back in the fridge'],
          right: 0,
          why: 'Reheated leftovers go to 165°F. Microwaves heat unevenly, so cover, stir or rotate it and let it stand, then probe the center again.',
        },
      },
      { say: 'Cooks and kitchens differ, so do not compare yours with anyone else’s. Compare it with the rule, and later with itself.' },
      {
        say: 'The people in the kitchen are part of the audit. Look at how hands are washed and when, not who is to blame.',
        board: {
          title: 'The human side of the audit',
          lines: [
            'Handwashing: soap, 20 seconds, a clean towel',
            'When: before cooking, after raw meat, after the bin',
            'Sick people: no cooking for others with vomiting or diarrhea',
            'Boards, cloths and sponges: when washed, how sanitized',
            'Note it as a habit, not a person',
          ],
        },
      },
      {
        lab: {
          title: 'Take a clean reading',
          at: 1,
          intro: 'Come to the testing bench. Bettina has a pot of cooked rice at the station and a probe thermometer. Practice the readings you will take at home.',
          steps: [
            {
              do: 'Pick the place for the probe',
              ask: 'Where do you put the probe in the rice?',
              replies: ['In the thickest, center part, not touching the pot', 'On the surface only', 'Against the side of the pot'],
              right: 0,
              why: 'The center of the thickest part cools or heats last, so it gives the number that matters. The pot’s side reads the pot, not the food.',
            },
            {
              do: 'Wait for the reading to settle',
              see: 'The number climbs and then holds at 142°F for about 15 seconds.',
            },
            {
              do: 'Write the reading',
              ask: 'What do you write in the log?',
              replies: ['142°F, with the time and where it was taken', 'Hot', 'About 140'],
              right: 0,
              why: 'A log needs a number, a time and a place. “Hot” cannot be checked later, and “about” hides the exact figure.',
            },
            {
              do: 'Clean the probe',
              see: 'You wipe the probe with a sanitizing wipe and let it air dry before using it on the next food.',
            },
            {
              do: 'Decide why',
              ask: 'Why do you clean the probe between foods?',
              replies: ['It looks nicer', 'So germs do not move from one food to the next', 'To keep it warm'],
              right: 1,
              why: 'A probe that touched raw chicken carries its germs to the rice. A clean probe stops that cross-contamination.',
            },
          ],
          record: 'In your own words: why do you take a reading in the center of the thickest part?',
          after: 'A clean, placed, written reading is the heart of a good audit.',
        },
      },
      {
        say: 'Last, write your findings. Each one gets the same five parts you practiced in lesson 3, with a number wherever you have one.',
        board: {
          title: 'A finding, in five parts',
          lines: [
            'WHAT: the fact, not a feeling',
            'WHERE: the shelf, unit or station',
            'HOW MUCH: the number you measured',
            'RULE: the Food Code requirement',
            'FIX: what will be done, and by when',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one real finding from your kitchen in the five parts, or an example if you have not yet found one.',
          example: 'Fridge, middle shelf: water read 44°F after 8 hours. Cold food must be 41°F or below. Turn the dial colder and recheck in 2 days.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the number, the place and the time, every time. Next lesson you check your own work and fix what you found.' },
    ],
    recap: [
      'Walk the food’s path: in, store, prepare, cook, hold and cool, and write what is there.',
      'Read the fridge with a thermometer in a glass of water after several hours, door closed, and log the number.',
      'Run a cooling test and a reheating test with a probe in the thickest part, with times and temperatures.',
      'Write each finding with what, where, how much, the rule and the fix, and score from 100.',
    ],
    words: [
      { term: 'baseline score', means: 'your first score before any fixes, used for comparing later results' },
      { term: 'food flow', means: 'the path food takes through a kitchen from delivery to the plate' },
      { term: 'log', means: 'a written record of readings with times, places and numbers' },
      { term: 'finding', means: 'one recorded fact from an inspection, written with its rule' },
    ],
    homework: {
      deed: 'Do the audit: walk your kitchen, take your readings and write findings',
      how: '1. Do the ice-point check on your probe first, as in lesson 2, and write the result. Walk the kitchen using your checklist and note what you see. 2. Put a thermometer in a glass of water on the fridge’s middle shelf. Read it at the same times for three days and write each reading. 3. Run a cooling test on a pot of soup or rice, with times and temperatures. 4. Write your findings in the five-part form: up to five, at least three, and add a “meets the rule” line for what you found right. Never invent a problem. 5. Score the kitchen from 100 and take photos. Be careful with hot pots. 45 minutes over a few days.',
      link: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-cooking-temperatures',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eh304-15',
    title: 'Project: check your work, fix and measure again',
    minutes: 13,
    goals: [
      'Verify a thermometer with the ice-point check and correct a reading',
      'Rank findings, set fix dates and carry out the fixes',
      'Re-measure and compare your before and after scores',
    ],
    steps: [
      {
        say: 'You have findings. Before you fix anything, check your own work. An inspector who has not checked the thermometer has not measured anything.',
        board: {
          title: 'EH 304 · Lesson 15: Check, fix, measure again',
          lines: [
            'Is the thermometer right? The ice-point check',
            'Rank the findings, set fix dates',
            'Fix them and write what you did',
            'Measure again, and compare scores',
          ],
        },
      },
      { say: 'Start with the ice-point check from lesson 2: a glass of crushed ice and a little water, stirred, the probe 2 inches in, away from the sides.' },
      {
        say: 'The check takes two minutes and it is the cheapest quality control there is. Do it the same way every time.',
        board: {
          title: 'The ice-point check',
          lines: [
            'Crushed ice in a glass, then cold water until it floats',
            'Stir for 30 seconds',
            'Probe 2 inches in, away from the sides and bottom',
            'Wait for the number to settle: 32°F, within 2°F',
            'Off by more? Recalibrate or replace, and redo old readings',
          ],
        },
      },
      { say: 'The reading should settle at 32°F, within 2°F either way. If it is off by more, recalibrate or replace it, and recheck every earlier reading.' },
      {
        solve: {
          title: 'Correct a reading',
          prompt: 'Your thermometer reads 35°F in the ice-water bath, which should be 32°F. Your fridge reading with that thermometer was 40°F. What was the fridge’s true temperature?',
          answer: 37,
          unit: '°F',
          hints: [
            'The thermometer reads 3 degrees too high in ice.',
            'Take 3 degrees off the fridge reading.',
          ],
          solution: 'The probe reads 3°F high (35 vs 32). The fridge reading should be corrected the same way: 40 − 3 = 37°F, within the 41°F limit.',
          after: 'A thermometer that reads high can make a good fridge look bad. A thermometer that reads low does the opposite, and that one is dangerous.',
        },
      },
      {
        check: {
          ask: 'The probe reads 29°F in your ice bath and is 3 degrees low. Your fridge reading was 43°F. What is the fridge’s true temperature?',
          replies: ['40°F', '46°F', '43°F', '41°F'],
          right: 1,
          why: 'It reads 3°F too low, so the true temperature is 3 higher: 43 + 3 = 46°F. A thermometer that reads low hides a warm fridge.',
        },
      },
      { say: 'Write down every reading you took, even the ones you do not like. Dropping a bad number is how a good-looking audit becomes a useless one.' },
      { say: 'Be fair to yourself and honest about it. It is easy to be harsh on your own kitchen, or to excuse a finding because you know why it happened.' },
      {
        say: 'Rank your findings by risk, then set a fix date for each, in the same order an inspector uses. Fix the dangerous ones first.',
        board: {
          title: 'Rank and set fix dates',
          lines: [
            'Priority: fix now, within 72 hours',
            'Priority foundation: within 10 days',
            'Core: within 90 days',
            'Write the fix and the date beside each finding',
            'Say who will do it',
          ],
        },
      },
      {
        say: 'Write each fix as a promise with a date, in the same shape as a finding, so you can see whether you kept it.',
        board: {
          title: 'A fix, written as a promise',
          lines: [
            'The finding it answers',
            'The cause behind it',
            'The change: what, by whom',
            'The date, and how you will measure it again',
          ],
        },
      },
      { say: 'A fix should change the cause, not just the symptom. A warm fridge needs a colder setting or a clearer shelf, not a note on the door.' },
      {
        check: {
          ask: 'Your audit finds the fridge at 44°F and a few dusty shelves. Which do you fix first?',
          replies: ['The dusty shelves: they are easy', 'The fridge at 44°F: it is above 41°F and affects food safety', 'Both are the same', 'Neither: it is just a home'],
          right: 1,
          why: 'The fridge is a holding temperature, a priority matter. Dusty shelves are a core item. Fix the one that can make people ill first.',
        },
      },
      { say: 'Some fixes cost nothing, like moving raw meat to the bottom shelf. Others cost a little, like a thermometer. None needs a big spend.' },
      { say: 'After the fixes, wait long enough for them to show, then measure again the same way, at the same times, with the same thermometer.' },
      {
        solve: {
          title: 'Before and after',
          prompt: 'Your first audit scored 100 minus 2 priority (−5 each), 3 priority foundation (−3 each) and 5 core (−1 each) = 76. After fixes: 0 priority, 1 priority foundation and 2 core. How many points did the score rise?',
          answer: 19,
          unit: 'points',
          hints: [
            'After: 100 − 3 − 2 = 95.',
            'The rise is the new score minus 76.',
          ],
          solution: 'After the fixes: 0 priority, 1 × 3 = 3, 2 × 1 = 2, so 100 − 5 = 95. The rise is 95 − 76 = 19 points.',
          after: 'The number matters less than the fixes behind it. Each point is a real change in how you cook.',
        },
      },
      {
        lab: {
          title: 'The ice-point check, done right',
          at: 1,
          intro: 'Back at the testing bench. Bettina has crushed ice, a cup and a probe. Run the check you will do at home, step by step.',
          steps: [
            {
              do: 'Fill the cup',
              see: 'You fill the cup to the top with crushed ice, then add cold water until the ice floats. You stir for 30 seconds.',
            },
            {
              do: 'Place the probe',
              ask: 'Where should the probe tip sit?',
              replies: ['Touching the bottom of the cup', 'About 2 inches in, in the middle of the slush', 'Resting on the ice at the top'],
              right: 1,
              why: 'The center of a well-stirred slush is 32°F. The bottom and the sides of a cup can read warmer, and the surface is not slush.',
            },
            {
              do: 'Read the thermometer',
              see: 'The reading settles at 33°F after a minute.',
            },
            {
              do: 'Decide',
              ask: 'What do you do with a 33°F reading?',
              replies: ['Throw the thermometer away', 'Accept it: within 2°F of 32°F', 'Subtract nothing and ignore it'],
              right: 1,
              why: 'The Food Code asks for accuracy within 2°F. A 1°F difference is fine, so the thermometer can be used as it is.',
            },
            {
              do: 'Write it down',
              ask: 'What goes in your log?',
              replies: ['Nothing', 'Ice point: 33°F, date, thermometer name', 'Pass'],
              right: 1,
              why: 'The result, the date and which thermometer is the proof that your other readings can be trusted.',
            },
          ],
          record: 'In your own words: why is the ice-point check done before the audit and again after?',
          after: 'A checked thermometer makes every other number in your audit worth something.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you measure again after a fix instead of just writing “fixed”?',
          look: ['measure', 'proof', 'number', 'work'],
          model: 'A new reading shows that the fix worked, and a number can be checked, but the word “fixed” cannot. A second measurement is also how you catch a fix that did not hold.',
        },
      },
      { pause: PAUSE },
      { say: 'Check the tool, rank the findings, fix the cause and measure again. Next lesson, you finish and show it.' },
    ],
    recap: [
      'Check the thermometer in an ice-water bath: 32°F within 2°F, and correct readings by the error.',
      'Rank findings by risk: priority within 72 hours, priority foundation 10 days, core 90 days.',
      'Fix the cause, not just the symptom, then measure again the same way.',
      'Compare the before and after scores, and keep every number.',
    ],
    words: [
      { term: 'ice-point check', means: 'a test of a thermometer in a stirred ice and water bath, which should read 32°F' },
      { term: 'calibrate', means: 'to adjust a measuring tool so its readings are correct' },
      { term: 'root cause', means: 'the underlying reason a problem happens, which a fix has to address' },
      { term: 're-measure', means: 'to take the same reading again after a fix to see whether it worked' },
    ],
    homework: {
      deed: 'Check your thermometer, fix your top findings and measure again',
      how: '1. Do the ice-point check on your probe and write the result. 2. Correct any earlier readings if it was off. 3. Rank your findings and write a fix and a date beside each. 4. Fix at least the top three. 5. Wait, then re-measure the fridge and any other readings the same way. 6. Re-score the kitchen and write the before and after. Keep every number. 40 minutes over a few days.',
      link: 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-chart',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eh304-16',
    title: 'Project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page audit report with before and after results',
      'Name the project on a résumé and say it in an interview',
      'Name the next steps toward a career in environmental health',
    ],
    steps: [
      {
        say: 'This is the last step: finish the project and show it. A report is the product an inspector leaves behind, so yours should be clear and honest.',
        board: {
          title: 'EH 304 · Lesson 16: Finish and show it',
          lines: [
            'The one-page audit report',
            'Before and after, in a small table',
            'The résumé line and the interview answer',
            'What to learn and earn next',
          ],
        },
      },
      {
        say: 'Keep it to one page. Whoever reads it should learn in a minute what you looked at, what you found, what you did and what changed.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, date and the kitchen audited, with permission',
            'Scope and tools: what you measured, with what',
            'Findings: top five, each with a number and the rule',
            'Fixes and dates, and what changed',
            'Before and after scores, and what is next',
          ],
        },
      },
      { say: 'A small table works better than a paragraph for the numbers: what you measured, the before reading, the after reading and the rule.' },
      {
        check: {
          ask: 'Which is the best line for a report’s findings section?',
          replies: ['The fridge was a mess and now it is nice.', 'Fridge: 44°F before, 39°F after resetting. Rule: 41°F or below.', 'Food safety improved a lot.', 'Everything was fine except a few things.'],
          right: 1,
          why: 'It has the place, the before and after numbers, the fix and the rule. The others are opinions that no reader can check.',
        },
      },
      { say: 'Be honest about what you did not fix and what you could not measure. Saying so makes the rest of your report more believable.' },
      {
        say: 'Now put it where it can help you. A project like this is evidence: it shows that you can measure, write and fix, three things employers look for.',
        board: {
          title: 'Naming the project on a résumé',
          lines: [
            'Start with a strong verb: Audited, Measured, Reduced',
            'Say what you did, with a number',
            'Say the result, with a before and after',
            'Example: Audited a home kitchen against Food Code rules,',
            'raising a practice score from 76 to 95 in two weeks',
          ],
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé bullets for your kitchen audit. Start with a strong verb, say what you did with a number, and say the result with a before and after.',
          starter: 'Did a project about food safety.',
          tests: [
            { name: '20 to 60 words', words: [20, 60] },
            { name: 'Starts with a strong verb', uses: '^\\W*(audited|measured|inspected|reviewed|reduced|improved|raised|assessed|documented|evaluated|identified|corrected)', flags: 'i' },
            { name: 'Mentions the Food Code or food safety', uses: 'food code|food safety|food-safety', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'Shows a before and after', uses: 'from .{1,40} to |before|after|reduc|rais|improv', flags: 'i' },
          ],
          hints: [
            'Begin with a verb: “Audited a home kitchen against Food Code rules.”',
            'Add numbers: readings measured, findings, or the score.',
            'Show change: “raising the score from 76 to 95” or “cutting fridge temperature from 44°F to 39°F.”',
          ],
          solution: 'Audited a home kitchen against Food Code rules, logging 12 temperature readings and 9 findings. Reduced fridge temperature from 44°F to 39°F and raised a practice inspection score from 76 to 95 in two weeks.',
          review: 'Look for a strong verb, real numbers, the Food Code or food safety named, and a before and after. Flag vague claims.',
          after: 'Numbers and change: that is the line a hiring manager remembers.',
        },
      },
      { say: 'Use only your own real numbers on a résumé. Keep your first report: next year, comparing the two will show how much you learned.' },
      { say: 'In an interview, tell it as a short story: the problem, what you measured, what you changed and what you learned. Practice it aloud, twice.' },
      {
        check: {
          ask: 'An interviewer asks, “What did you learn from your kitchen audit?” Which answer is strongest?',
          replies: ['That kitchens are gross.', 'That I should have been more careful.', 'My fridge showed 38°F on its door but 44°F in a glass of water.', 'Not much, it was easy.'],
          right: 2,
          why: 'A specific discovery with numbers shows you measured, noticed and changed how you check. Vague or negative answers give the interviewer nothing.',
        },
      },
      {
        say: 'Now the road ahead. Environmental health work has levels, and you can start climbing even before a degree.',
        board: {
          title: 'Steps toward the work',
          lines: [
            'Food handler card: a short course, often required locally',
            'Certified Food Protection Manager: a proctored exam',
            'Bachelor’s degree: environmental health or a science',
            'Then registration or licensure in many states (REHS/RS)',
            'Check your own state or county for the exact path',
          ],
        },
      },
      { say: 'A Certified Food Protection Manager credential, like ServSafe Manager, is a proctored exam. It teaches the rules you would one day enforce.' },
      { say: 'Environmental health specialists usually need a bachelor’s degree with science courses, then a state registration or license in many places.' },
      { say: 'Expect to be asked what you would do differently. Have an answer ready, like measuring more days or adding a second kitchen with permission.' },
      {
        lab: {
          title: 'Present your findings',
          at: 2,
          intro: 'Come to the sampling station. Cal asked a volunteer to practice presenting an audit in two minutes. You are the listener. What makes it work?',
          steps: [
            {
              do: 'Listen to the opening',
              see: 'The presenter says: “I audited my kitchen against the Food Code, found nine problems, and raised my score from 76 to 95.”',
            },
            {
              do: 'Judge the opening',
              ask: 'Why does this opening work?',
              replies: ['It gives the scope, the count and the result right away', 'It is the longest part', 'It avoids numbers'],
              right: 0,
              why: 'A listener learns what, how many and what changed in one sentence. The details can follow.',
            },
            {
              do: 'Listen to a middle point',
              see: 'The presenter says: “My fridge read 44°F in a glass of water, over the 41°F rule, so I lowered the dial and measured again.”',
            },
            {
              do: 'Judge the middle',
              ask: 'What makes this strong?',
              replies: ['It names the number, the rule, the fix and the re-measurement', 'It sounds confident', 'It is short'],
              right: 0,
              why: 'The number, the rule, the fix and the check are the whole shape of an inspector’s work, said in one sentence.',
            },
            {
              do: 'Listen to the ending',
              see: 'The presenter says: “Next I want to learn how outbreaks are traced, and take the food handler course.”',
            },
            {
              do: 'Judge the ending',
              ask: 'Why end with a next step?',
              replies: ['It fills time', 'It shows direction and that the work leads somewhere', 'It changes the score'],
              right: 1,
              why: 'A next step shows that the project is a beginning, not a one-off. Interviewers and teachers like that.',
            },
          ],
          record: 'In your own words: how would you open a two-minute talk about your own audit?',
          after: 'Scope, count, result. If you can say that clearly, you can show your work to anyone.',
        },
      },
      {
        note: {
          prompt: 'Write the first two sentences you would say about your audit in an interview or a class.',
          example: 'I audited my own kitchen against the Food Code, found nine problems and fixed them. My practice score rose from 76 to 95.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your report, your log and your photos in one folder. The next time someone asks what you can do, you have the proof.' },
    ],
    recap: [
      'A one-page report holds the scope, the findings with numbers and rules, the fixes, and the before and after scores.',
      'A résumé bullet starts with a strong verb, states what you did with numbers, and shows the change.',
      'In an interview tell it as a short story: problem, measurement, fix, result, lesson.',
      'The path runs from a food handler card, to a manager certificate, to a degree and often a state registration.',
    ],
    words: [
      { term: 'audit report', means: 'a short written record of what was checked, what was found and what changed' },
      { term: 'portfolio', means: 'a folder of your own work that you can show to teachers or employers' },
      { term: 'food handler card', means: 'a short course certificate for food workers, required in many places' },
      { term: 'CFPM', means: 'Certified Food Protection Manager: a person who passed an accredited exam on the Food Code' },
      { term: 'REHS/RS', means: 'Registered Environmental Health Specialist or Registered Sanitarian, a professional registration in many states' },
    ],
    homework: {
      deed: 'Finish your audit: a one-page report and a résumé line',
      how: '1. Write a one-page report: title, scope, tools, top five findings with numbers and rules, fixes, and a before-and-after table. 2. Add your two scores. 3. Write one résumé bullet from it. 4. Say your two-sentence summary aloud to someone, or record it on your phone. 5. Find your state or county’s food handler card or food manager requirements and note them. Keep it all in one folder. 40 minutes.',
      link: 'https://www.neha.org/',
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
  {
    ask: 'A pot of soup is 135°F at 4:00 PM. By what time must it have reached 41°F, if the full six-hour clock is met?',
    replies: ['8:00 PM', '10:00 PM', '9:00 PM', '11:00 PM'],
    right: 1,
    why: 'The clock starts at the first 135°F reading: 70°F by 6:00 PM, and 41°F within six hours in all, by 10:00 PM.',
  },
  {
    ask: 'Chili is 135°F at 1:00 PM and only 74°F at 3:00 PM. What does the cook do?',
    replies: ['Keep cooling and check in the morning', 'Put it in the walk-in as it is', 'Cover it tightly', 'Discard it, or reheat it to 165°F and start the cooling over'],
    right: 3,
    why: 'It should have been 70°F by 3:00 PM, so Stage 1 was missed. The food is discarded, or reheated to 165°F and the cooling started again.',
  },
  {
    ask: 'Ready-to-eat coleslaw was opened on the 14th, which counts as day 1, and is held at 41°F. What is the last date it may be served?',
    replies: ['The 20th', 'The 21st', 'The 19th', 'The 22nd'],
    right: 0,
    why: 'Day 1 is the 14th, so day 7 is the 14th + 6 days = the 20th. Counting the first day as zero gives a wrong eighth day.',
  },
  {
    ask: 'A sanitizer’s label says 200 to 400 ppm. A test strip reads 100 ppm. What is the right action?',
    replies: ['Use it: it still smells strong', 'Add water to it', 'Remix to the label’s strength and retest before wiping or soaking', 'Wait an hour and read again'],
    right: 2,
    why: 'At 100 ppm it is under the label’s range and will not sanitize reliably. The bucket is remixed and tested again, and the real reading is written down.',
  },
  {
    ask: 'On the practice sheet (−5 priority, −3 priority foundation, −1 core, repeats double), a follow-up finds 1 repeat priority violation and 2 new core violations. What is the score?',
    replies: ['85', '88', '90', '82'],
    right: 1,
    why: 'The repeat priority counts double: 10 points. Two core violations: 2 points. 100 − 12 = 88.',
  },
  {
    ask: 'A caller says two coworkers were ill after a restaurant lunch. What is the best first move?',
    replies: ['Close the restaurant right away', 'Tell her what illness it is', 'Ignore it until a second call comes', 'Take the food histories and timeline, log it, check for a cluster and inspect the named foods'],
    right: 3,
    why: 'One complaint is a lead. You gather facts, check the log for a pattern, and inspect what the story points at, without diagnosing or blaming.',
  },
  {
    ask: 'In a HACCP plan, what is a critical limit?',
    replies: ['The number that must be met at a control point', 'The written action taken after a mistake', 'The log kept by the cook', 'The regulator’s final approval'],
    right: 0,
    why: 'A critical limit is the measurable value, such as 41°F or below. A reading outside it is a deviation and starts the corrective action.',
  },
  {
    ask: 'A food truck has a 60-gallon fresh water tank. Its code says the wastewater tank must be at least 15% larger. What is the smallest waste tank?',
    replies: ['60 gallons', '66 gallons', '69 gallons', '75 gallons'],
    right: 2,
    why: '15% of 60 is 9 gallons, so the waste tank must hold at least 60 + 9 = 69 gallons.',
  },
  {
    ask: 'A cook fries shrimp, then uses the same oil for fries ordered by a guest with a shellfish allergy. What is the problem?',
    replies: ['None, the heat kills the allergen', 'The fries are too hot to eat', 'The oil is too old', 'Cross-contact: the shrimp protein stays in the oil and reaches the fries'],
    right: 3,
    why: 'Heat does not destroy an allergen’s protein. Shared oil carries it to the fries, so a separate fryer or clean oil is needed.',
  },
  {
    ask: 'In your own kitchen audit, why do you measure again after fixing a problem?',
    replies: ['To show with a new number that the fix worked', 'To raise the score without more work', 'Because the Food Code requires monthly checks', 'To change the name of the finding'],
    right: 0,
    why: 'A second measurement proves the fix worked and catches a fix that did not hold. The word “fixed” is an opinion, but a number can be checked.',
  },
];
