// FOOD 301 — Food Safety & Quality. Professor Priya Nagarajan, the Test Kitchen
// (the Mill & Machine Shed). The main foodborne germs and their sources, HACCP's
// seven principles, sanitation, cleaning and allergen control, and food law,
// recalls and inspections (U.S.). Its stations: 0 the demonstration table (the
// outbreak map; the lot-code trace), 1 the canning bench (Joon, the probe
// thermometers, the cooling chili, the swab and the sanitizer bucket), 2 the
// tasting table. Builds on FOOD 201 (heat, canning, growth) and BIO 202. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'food301-1',
    title: 'Foodborne illness: the main germs and sources',
    minutes: 13,
    goals: [
      'Name the major foodborne germs and the foods they come with',
      'Match a pattern of symptoms and timing to a likely germ',
      'Explain how cross-contamination and time and temperature spread illness',
    ],
    steps: [
      {
        say: "Welcome back to the Test Kitchen. In 201 you learned how food spoils. Today is the harder question: how food can make you sick while looking perfect.",
        board: {
          title: 'FOOD 301 · Lesson 1: Foodborne illness',
          lines: [
            'Spoilage germs ruin food. Pathogens ruin you.',
            'A pathogen need not change taste, smell or look',
            'Three kinds of hazard: biological, chemical, physical',
            'Today: the germs that matter most, and where they come from',
          ],
        },
      },
      { say: 'Hazards come in three groups. Biological: germs and their toxins. Chemical: cleaners, allergens. Physical: glass, metal, bone.' },
      { say: 'Biological hazards cause most illness, so we start there. Joon, our lab tech, has a rule: if the germ cannot be smelled, it has to be measured.' },
      {
        say: 'Start with the bacteria that live in animals. Salmonella lives in the guts of poultry, and in eggs, and spreads to produce, nut butters and flour.',
        board: {
          title: 'Bacteria from animals',
          lines: [
            'Salmonella: poultry, eggs, produce. Sick in 6 hr to 6 days',
            'E. coli O157:H7 (STEC): ground beef, produce, flour',
            '   Shiga toxin can damage kidneys (HUS)',
            'Campylobacter: raw poultry, raw milk. Common cause of diarrhea',
          ],
        },
      },
      { say: 'Notice the pattern: raw meat and poultry carry these germs. Cooking is the kill step, so a burger needs cooking all the way through.' },
      { say: 'Grinding mixes surface germs into the middle of the meat. A whole steak is mostly clean inside, but ground beef has no safe raw middle.' },
      {
        say: 'Listeria is the odd one. It survives salt and cold, and it grows slowly in the fridge. It is a serious danger in pregnancy and for older adults.',
        board: {
          title: 'Listeria monocytogenes',
          lines: [
            'Grows at refrigerator temperatures, slowly',
            'Ready-to-eat foods: deli meat, soft cheese, smoked fish',
            'Illness can take days to weeks to show',
            'Highest risk: pregnancy, newborns, older adults',
          ],
        },
      },
      {
        check: {
          ask: 'A deli sliced turkey is kept cold and eaten raw, with no cooking step. Which germ is the special worry for that food?',
          replies: ['Listeria, since it grows even in the fridge', 'Campylobacter, since it only lives in cold', 'Norovirus, since it grows in meat', 'Botulism, since turkey is acidic'],
          right: 0,
          why: 'Cold stops most germs, but Listeria creeps along at fridge temperatures, and a ready-to-eat food gets no kill step before you eat it. The other answers do not fit.',
        },
      },
      {
        say: 'Some bacteria make toxins in the food itself. Staph aureus rides on skin and noses, and its toxin survives cooking. Sick in 30 minutes to 8 hours.',
        board: {
          title: 'Toxin makers and spore formers',
          lines: [
            'Staph aureus: hands, nose. Toxin survives heat',
            'Bacillus cereus: cooked rice, pasta left out',
            'C. perfringens: big pots of stew, held warm',
            'C. botulinum: low-acid, no air. Toxin paralyzes',
          ],
        },
      },
      { say: 'Spore formers survive normal cooking, then wake up as food cools slowly. The question is not only how hot it got, but how long it sat warm.' },
      { say: 'Then there are viruses. They cannot grow in food at all. They just ride along. Norovirus is the leading cause of foodborne illness in the U.S.' },
      { say: 'Norovirus mostly comes from sick food workers handling food that is not cooked afterward. Handwashing and keeping sick workers home are the controls.' },
      {
        say: 'Time and temperature tie it together. From 41 to 135°F, the FDA Food Code danger zone, some germs can double in as little as 20 minutes.',
        board: {
          title: 'The danger zone',
          lines: [
            'Cold food: 41°F or colder',
            'Hot food: 135°F or hotter',
            'Between: bacteria can grow fast',
            'At home: 2 hours out, or 1 hour if above 90°F outside',
            'USDA home advice uses 40°F to 140°F',
          ],
        },
      },
      {
        lab: {
          title: 'Who got sick at the potluck?',
          at: 0,
          intro: 'Come to the demonstration table. Here is a potluck: who came, who ate what, who got sick. Investigate it like a health department.',
          steps: [
            {
              do: 'Read the case list',
              see: 'Forty people came. Fifteen got ill, mostly with watery diarrhea and cramps, no vomiting or fever. They fell sick 10 to 16 hours after the 1 PM meal.',
            },
            {
              do: 'Think about the timing',
              ask: 'Cramps and diarrhea 10 to 16 hours after a meal. Which type of cause fits best?',
              replies: ['A spore former like C. perfringens in a held-warm dish', 'Staph toxin, which makes people ill within a few hours', 'A chemical on the plates, which makes people ill in minutes'],
              right: 0,
              why: 'About 6 to 24 hours with cramps and diarrhea but little vomiting or fever points to C. perfringens. Staph toxin works within hours, and chemicals work faster still.',
            },
            {
              do: 'Compare the two dishes',
              see: 'Of 28 people who ate the beef stew, 14 got sick. Of the 12 who skipped it, 1 got sick. Everyone else ate the same salad and rolls.',
            },
            {
              do: 'Ask how the stew was kept',
              see: 'It was made at 8 AM in one deep pot, left on the counter, and warmed lightly before serving. A big deep pot loses heat slowly, so it sat in the danger zone for hours.',
            },
          ],
          record: 'In your own words: why did the stew, and not the salad, make people sick?',
          after: 'That is how investigators work: timing points to a germ family, the food comparison points to a dish, and the kitchen tells you how.',
        },
      },
      {
        solve: {
          title: 'Attack rate among those who ate',
          prompt: 'At the potluck, 28 people ate the stew and 14 of them got sick. What percent of the people who ate the stew got sick (the food-specific attack rate)?',
          answer: 50,
          tolerance: 0.1,
          unit: '%',
          hints: ['Attack rate = people sick ÷ people who ate it.', 'Divide 14 by 28, then multiply by 100.'],
          solution: 'Attack rate = sick ÷ exposed = 14 ÷ 28 = 0.5 = 50%. Compare 1 sick of 12 who skipped it: 1 ÷ 12 is about 8%. A big gap between the two rates points to the stew.',
          after: 'Fifty percent against eight percent. That gap is the evidence.',
        },
      },
      {
        check: {
          ask: 'A cook slices raw chicken, then uses the same board and knife for salad tomatoes without washing. What happened?',
          replies: ['Nothing, tomatoes are acidic enough to kill germs', 'Cross-contamination: germs moved from a raw food to a ready-to-eat one', 'The chicken is cooked later, so the tomatoes are fine', 'Only the knife matters; the board is safe'],
          right: 1,
          why: 'Cross-contamination moves germs from raw food to food that will not be cooked. The tomatoes get no kill step. Wash, rinse and sanitize boards and knives between raw meat and ready-to-eat foods.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why cooked rice left on a counter overnight can make someone sick even if you reheat it.',
          look: ['spore', 'toxin', 'Bacillus', 'cool', 'heat', 'survive'],
          model: 'Rice carries Bacillus cereus spores that survive cooking. If the rice cools slowly, they wake up and grow, and some strains make a toxin that reheating does not destroy. So cool it fast and refrigerate within two hours.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pathogens can look, smell and taste normal, so we control them instead of judging by senses.',
      'Salmonella, E. coli and Campylobacter come from animals; Listeria grows in the fridge; norovirus comes from sick people.',
      'Timing of symptoms and the food comparison point investigators to the germ and the dish.',
      'Cross-contamination and the 41 to 135 degree danger zone spread most illness.',
    ],
    words: [
      { term: 'pathogen', means: 'a germ that can make people sick' },
      { term: 'cross-contamination', means: 'germs moving from one food or surface to another' },
      { term: 'danger zone', means: '41 to 135°F, where bacteria can grow quickly' },
      { term: 'attack rate', means: 'the share of exposed people who became ill' },
      { term: 'spore', means: 'a tough resting form some bacteria make, which survives cooking' },
      { term: 'HUS', means: 'hemolytic uremic syndrome: kidney damage from Shiga toxin' },
    ],
    homework: {
      deed: 'Check your fridge: 41°F or colder, and sort raw from ready-to-eat',
      how: 'Put an appliance thermometer in your fridge for a few hours and check it reads 41°F (5°C) or below. Then look at where raw meat sits. It should be on the bottom shelf in a container, below anything eaten raw. Write what you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'food301-2',
    title: 'HACCP: the seven principles',
    minutes: 13,
    goals: [
      'List the seven HACCP principles in order',
      'Find the critical control point in a simple process',
      'Write a critical limit, monitoring step and corrective action',
    ],
    steps: [
      {
        say: "Last time, the hazards. Today, the system the industry uses to control them: HACCP, said HASS-ip. Hazard Analysis and Critical Control Points.",
        board: {
          title: 'FOOD 301 · Lesson 2: HACCP',
          lines: [
            'Prevent hazards, do not just inspect for them',
            'Born in the 1960s with NASA food for astronauts',
            'Now required for meat, juice and seafood in the U.S.',
            'A plan with seven principles',
          ],
        },
      },
      { say: 'The big idea is simple. You cannot test every bite. So find the few steps where a hazard can be stopped, and watch those steps closely.' },
      { say: 'First come the basics, called prerequisite programs: handwashing, pest control, cleaning, approved suppliers. HACCP builds on them.' },
      {
        say: 'Here are the seven principles. Principle one is the hazard analysis. For each step of the process, ask what could go wrong, and how bad it would be.',
        board: {
          title: 'The seven HACCP principles',
          lines: [
            '1 Conduct a hazard analysis',
            '2 Determine the critical control points (CCPs)',
            '3 Set critical limits',
            '4 Set up monitoring    5 Set corrective actions',
            '6 Verify the plan works    7 Keep records',
          ],
        },
      },
      { say: 'A critical control point is a step where control is essential to stop or shrink a hazard to a safe level. If it is not essential, it is not a CCP.' },
      {
        say: 'Take cooked chicken strips for a salad. The hazard is Salmonella. The step that kills it is cooking. So cooking is the CCP.',
        board: {
          title: 'Example: cooked chicken strips',
          lines: [
            'Hazard: Salmonella in raw chicken',
            'CCP: cook step',
            'Critical limit: 165°F (74°C) internal, at the coldest spot',
            'Monitor: probe thermometer, each batch',
            'Corrective action: keep cooking; hold and test if missed',
          ],
        },
      },
      { say: 'A critical limit is a line you can measure: a temperature, a time, a pH. Not "cook well." A number, so anyone can tell if it was met.' },
      { say: 'Monitoring says who measures, how, and how often. Corrective action says what happens when a limit is missed, and what to do with that food.' },
      {
        check: {
          ask: 'A plant lists "make sure chicken is cooked thoroughly" as its critical limit. What is wrong with that?',
          replies: ['It is a goal, not a measurable limit, so nobody can prove it was met', 'Nothing, a good cook knows when it is done', 'It should list the supplier instead', 'Critical limits must be written in a different language'],
          right: 0,
          why: 'A critical limit must be measurable, such as 165°F at the coldest point. "Thoroughly" depends on who is judging, so it cannot be monitored or verified.',
        },
      },
      {
        lab: {
          title: 'Cooling the chili: a second CCP',
          at: 1,
          intro: 'Come over to the canning bench. Joon has a big pot of chili and probe thermometers. Cooking is one CCP. Cooling is the other one people forget.',
          steps: [
            {
              do: 'Probe the chili at the coldest spot',
              see: 'The center of the deep pot reads 190°F off the stove. Joon puts the probe in the middle, away from the pot wall, since the center cools last.',
            },
            {
              do: 'Cool it two ways, and probe each',
              see: 'Both start at 135°F. Two hours later the deep pot in the walk-in is still 120°F. The same chili split into shallow pans on ice is down to 68°F.',
            },
            {
              do: 'Set the critical limits',
              ask: 'The FDA Food Code cools food from 135°F to 70°F, then to 41°F. What are the time limits?',
              replies: ['2 hours to reach 70°F, then 4 more hours to reach 41°F', '6 hours to reach 70°F, then 2 more hours to reach 41°F', '30 minutes to reach 70°F, then 1 hour to reach 41°F'],
              right: 0,
              why: 'The Food Code gives 2 hours from 135°F to 70°F, then 4 more to reach 41°F, six in all. The first stretch is shorter because germs grow fastest between 70°F and 125°F.',
            },
            {
              do: 'Decide what to do with the deep pot',
              ask: 'The deep pot is still 120°F after two hours. What is the right corrective action?',
              replies: ['Move it to shallow pans and cool it faster, then decide by the rules', 'Serve it, since it was cooked well', 'Put a lid on it and leave it overnight'],
              right: 0,
              why: 'Faster cooling is the first move. Whether the food stays or goes depends on the plan: if it missed the first limit, many plans require reheating to 165°F and starting over, or discarding it.',
            },
          ],
          record: 'In your own words: why is a cooling step a control point and not just something to be done?',
          after: 'Good. Cooling is where spore formers get their chance, so it earns a limit, a monitor and a record of its own.',
        },
      },
      {
        solve: {
          title: 'The cooling clock',
          prompt: 'A pot of soup is at 135°F at 2:15 PM. Using the two-stage rule (2 hours to 70°F, then 4 more to 41°F), what is the latest clock time it may reach 41°F? Type it like 9:30 PM.',
          answer: '8:15 PM',
          accept: ['8:15PM', '8:15 p.m.', '20:15', '8:15'],
          hints: ['The clock starts the moment the soup reaches 135°F.', 'Add 2 hours and then 4 more hours: 6 hours in all.'],
          solution: 'Stage 1: 2:15 PM + 2 hr = 4:15 PM, soup at 70°F or lower. Stage 2: 4:15 PM + 4 hr = 8:15 PM, soup at 41°F or lower.',
          after: 'Plants write both times on the cooling log. That log is a record, principle seven.',
        },
      },
      { say: 'Principle six is verification. Monitoring checks each batch. Verification asks if the plan works: calibrate thermometers, review records.' },
      { say: 'Principle seven is records. If it is not written down, an inspector treats it as not done. Records also protect you by showing the limits were met.' },
      { say: 'HACCP is also flexible. A bakery, a juice plant and a sushi counter each get a different list of hazards, CCPs and limits.' },
      {
        say: 'One more point on the hazard analysis. Look for biological, chemical and physical hazards at every step, from receiving through shipping.',
        board: {
          title: 'Hazards and common CCPs',
          lines: [
            'Biological: cook, cool, pasteurize, pH, hold temperature',
            'Chemical: allergen label check, sanitizer rinse',
            'Physical: metal detector, X-ray, sieve',
            'Each CCP: limit, monitor, corrective action, record',
          ],
        },
      },
      {
        check: {
          ask: 'A wrapper with the wrong allergen label is a hazard. Which step would most likely be the CCP for it in a snack plant?',
          replies: ['Checking each label against the product at packaging', 'Cleaning the floor at night', 'Washing hands at lunch', 'Picking the paint color of the wrapper'],
          right: 0,
          why: 'The label check at packaging is the point where a wrong or missing allergen label can be stopped. Cleaning and handwashing are prerequisite programs that support it.',
        },
      },
      {
        note: {
          prompt: 'Pick a food you make at home. Name one hazard, the step that controls it, and a critical limit you could measure.',
          example: 'Hazard: Salmonella in eggs. Step: cooking scrambled eggs. Limit: 160°F in the center.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'HACCP prevents hazards by finding the few critical steps and controlling them.',
      'Seven principles: hazard analysis, CCPs, limits, monitoring, corrective actions, verification, records.',
      'A critical limit must be measurable, such as 165°F at the coldest point.',
      'Cooling is as important as cooking: 135 to 70°F in 2 hours, then to 41°F in 4 more.',
    ],
    words: [
      { term: 'HACCP', means: 'a system for finding and controlling food hazards at critical steps' },
      { term: 'CCP', means: 'a critical control point: a step that must be controlled' },
      { term: 'critical limit', means: 'a measurable line, like a temperature, that a CCP must meet' },
      { term: 'corrective action', means: 'what you do when a limit is missed' },
      { term: 'verification', means: 'checks that the whole plan works' },
      { term: 'prerequisite program', means: 'a basic like handwashing or cleaning that HACCP builds on' },
    ],
    homework: {
      deed: 'Write a one-page HACCP plan for a food you cook at home',
      how: 'Pick one recipe, like roast chicken. Draw its steps from buying to leftovers. Name the main hazard, then fill a table with CCP, critical limit, how you will monitor it, and corrective action. Use a probe thermometer and write down what you read.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'food301-3',
    title: 'Sanitation, cleaning and allergen control',
    minutes: 13,
    goals: [
      'Tell cleaning, sanitizing and disinfecting apart, and put the steps in order',
      'Name the major U.S. food allergens and explain cross-contact',
      'Plan a changeover so an allergen does not reach the next product',
    ],
    steps: [
      {
        say: "Two big words today: clean and sanitize. They are not the same. Joon is at the canning bench with a bucket and a swab to show you the difference.",
        board: {
          title: 'FOOD 301 · Lesson 3: Sanitation',
          lines: [
            'Cleaning removes soil and food residue',
            'Sanitizing cuts germs to a safe level',
            'You cannot sanitize a dirty surface',
            'Allergens need their own plan',
          ],
        },
      },
      { say: 'Soil shields germs and it uses up sanitizer. So a dirty surface cannot be sanitized. You always clean first, sanitize second.' },
      {
        say: 'Here is the order in a kitchen or a plant. Skip a step and the next one fails.',
        board: {
          title: 'The cleaning steps',
          lines: [
            '1 Scrape or pre-rinse the soil off',
            '2 Wash with detergent',
            '3 Rinse with clean water',
            '4 Sanitize, for the contact time on the label',
            '5 Air dry, and do not wipe with a cloth',
          ],
        },
      },
      { say: 'Why air dry? A towel can bring germs back onto a clean surface. A damp surface also helps microbes grow, so drying matters.' },
      { say: 'Disinfecting is stronger and is used on non-food surfaces, like restrooms. On food contact surfaces we sanitize, and rinse if the label says to.' },
      { say: 'Sanitizers work at set strengths. Chlorine is often used around 50 to 100 ppm; others follow their labels. Too strong leaves residue, too weak fails.' },
      { say: 'So we test the bucket with test strips, every time. A sanitizer bucket that is weak, dirty or old is a false comfort.' },
      {
        lab: {
          title: 'Swabbing a slicer',
          at: 1,
          intro: 'Joon has a meat slicer, a swab and a luminometer. It reads ATP, found in food residue and living cells, to show if a surface is truly clean.',
          steps: [
            {
              do: 'Swab the slicer after a quick wipe',
              see: 'It looks clean, but the meter reads 2,400 units, well above Joon\'s pass line of 150. Invisible residue is still on it.',
            },
            {
              do: 'Wash with detergent, rinse, then swab',
              see: 'The meter drops to 90. Soil is gone. The slicer passes.',
            },
            {
              do: 'Read what the meter measures',
              ask: 'The slicer passes the ATP test. Does that prove it has no allergen on it?',
              replies: ['No. ATP finds residue in general, not a specific allergen', 'Yes, ATP detects every allergen', 'Yes, because ATP only detects germs'],
              right: 0,
              why: 'ATP is a general cleanliness check. To prove an allergen is gone, plants use tests built for that allergen, such as swabs or lab tests for milk or peanut protein.',
            },
          ],
          record: 'In your own words: why is looking clean not a good enough test?',
          after: 'Right. Clean means no residue, which you check by measuring, not by looking.',
        },
      },
      {
        solve: {
          title: 'Mixing a sanitizer bucket',
          prompt: 'You have a chlorine concentrate at 5,000 ppm and need 10 gallons at 100 ppm. How many gallons of concentrate do you add? (Real labels differ: this is the math.)',
          answer: 0.2,
          tolerance: 0.001,
          unit: 'gallons',
          accept: ['1/5', '0.20'],
          hints: ['Use C1 × V1 = C2 × V2, strength times volume stays equal.', '5,000 × V1 = 100 × 10. Solve for V1.'],
          solution: 'C1V1 = C2V2: 5,000 × V1 = 100 × 10 = 1,000. V1 = 1,000 ÷ 5,000 = 0.2 gallon, about 25.6 fluid ounces. Top up with water to 10 gallons, then test with a strip.',
          after: 'That is the same math as diluting a chemistry stock solution. In practice, read your product label.',
        },
      },
      {
        say: 'Now allergens. In the U.S., nine foods are major allergens by law. Together they cause most serious reactions.',
        board: {
          title: 'The nine major U.S. allergens',
          lines: [
            'Milk, eggs, fish, crustacean shellfish',
            'Tree nuts, peanuts',
            'Wheat, soybeans',
            'Sesame (added in 2023)',
            'Cooking does not destroy an allergen',
          ],
        },
      },
      { say: 'A tiny amount can set off a life-threatening reaction in an allergic person. Allergens are proteins; heating or washing does not remove them.' },
      { say: 'Cross-contact is an allergen getting into a food that should not have it, from shared tools, hands or oil. It is cross-contamination for allergens.' },
      {
        say: 'Plants control it in layers: know every ingredient, schedule allergen runs last, and use cleaning that is proven to work. Check every label too.',
        board: {
          title: 'Allergen controls',
          lines: [
            'Know each ingredient and supplier; control rework',
            'Run allergen products last, then clean',
            'Dedicated tools, colors or lines when possible',
            'Verify cleaning with an allergen-specific test',
            'Check every label against the product',
          ],
        },
      },
      {
        check: {
          ask: 'A plant makes peanut cookies, then plain oatmeal cookies on the same line. What is the best order and cleanup?',
          replies: ['Make plain first, then peanut, then clean and verify before the next product', 'Make peanut first, wipe the belt, then plain', 'Mix them, since cooking removes allergens', 'Add a "may contain" label and skip cleaning'],
          right: 0,
          why: 'Run the allergen-free product first, then the allergen product, then do a validated cleaning. Cooking does not remove allergens, and a "may contain" label is not a substitute for control.',
        },
      },
      {
        check: {
          ask: 'A cook says, "I picked the nuts off the salad, so it is safe for the nut-allergic guest." Is it safe?',
          replies: ['Yes, the nuts are gone', 'Yes, if she washes the lettuce', 'No. Traces of the allergen remain, so the dish must be remade', 'Yes, if the guest eats quickly'],
          right: 2,
          why: 'Removing the visible piece leaves allergen protein behind. A dish for an allergic guest should be made fresh with clean hands, tools and surfaces.',
        },
      },
      { say: 'One legal point: an allergen must be declared on the label in plain words, in the ingredient list or a "Contains" statement.' },
      {
        explain: {
          ask: 'Explain in your own words why you clean before you sanitize, and why wiping a counter with a wet cloth is not enough.',
          look: ['soil', 'residue', 'sanitizer', 'germs', 'detergent', 'contact time'],
          model: 'Food soil shields germs and uses up sanitizer, so a dirty surface cannot be sanitized. You wash and rinse first, then apply sanitizer for its full contact time. A wet wipe just moves germs and soil around.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Clean first, then sanitize: wash, rinse, sanitize for the contact time, air dry.',
      'Test sanitizer strength with strips, and use measurable checks like ATP, not your eyes.',
      'Nine major U.S. allergens; cooking does not remove them, so cross-contact must be prevented.',
      'Control allergens with ingredient knowledge, scheduling, validated cleaning and label checks.',
    ],
    words: [
      { term: 'sanitize', means: 'reduce germs on a clean surface to a safe level' },
      { term: 'ppm', means: 'parts per million: a way to give the strength of a sanitizer' },
      { term: 'ATP', means: 'a molecule in residue and living cells that a meter can detect' },
      { term: 'cross-contact', means: 'an allergen getting into a food that should not have it' },
      { term: 'allergen', means: 'a food protein that can cause an allergic reaction' },
      { term: 'rework', means: 'leftover product put back into a later batch' },
    ],
    homework: {
      deed: 'Audit your own kitchen: sponge, board, and allergen habits',
      how: 'Check how you clean a cutting board: wash, rinse, sanitize (a diluted bleach solution per the bottle label, or a store sanitizer), air dry. Then read the label of three snacks, and list which of the nine major allergens each declares.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'food301-4',
    title: 'Food law, recalls and inspections',
    minutes: 13,
    goals: [
      'Say who regulates which foods in the U.S. and what the main laws require',
      'Explain how a recall works and what its classes mean',
      'Trace a lot code forward and backward',
    ],
    steps: [
      {
        say: "When something goes wrong in a food business, the law and the paperwork decide what happens next. Here is how it works in the U.S.",
        board: {
          title: 'FOOD 301 · Lesson 4: Food law',
          lines: [
            'Who is in charge of which foods',
            'What the law says is unsafe',
            'How a recall works',
            'What an inspector looks for',
          ],
        },
      },
      {
        say: 'Two federal agencies run most of it. FDA covers most foods. USDA Food Safety and Inspection Service, FSIS, covers meat, poultry and egg products.',
        board: {
          title: 'Who regulates what (U.S.)',
          lines: [
            'FDA: most foods, shell eggs, seafood, produce',
            'USDA FSIS: meat, poultry, processed egg products',
            'State and local health departments: restaurants, stores',
            'Many states adopt the FDA Food Code',
          ],
        },
      },
      { say: 'A pizza with pepperoni is split: cheese pizza is FDA, but a pizza with a meat topping is usually FSIS. Law follows the ingredient list.' },
      { say: 'The main FDA law is the Federal Food, Drug, and Cosmetic Act, from 1938. It says a food cannot be adulterated or misbranded.' },
      { say: 'Adulterated means unsafe or made in dirty conditions, like a pathogen or filth. Misbranded means the label is false or missing required parts.' },
      { say: 'In 2011 the Food Safety Modernization Act, FSMA, changed the approach. The goal moved from reacting to outbreaks to preventing them.' },
      {
        say: 'Its core rule is Preventive Controls for Human Food: a written plan, made by a trained person, covering hazards. It looks a lot like HACCP.',
        board: {
          title: 'FSMA, in short',
          lines: [
            'Signed in 2011: prevention over reaction',
            'Written food safety plan and hazard analysis',
            'Controls: process, allergen, sanitation, supply chain',
            'Rules also cover produce, imports, transport',
            'FDA can order a mandatory recall',
          ],
        },
      },
      {
        check: {
          ask: 'A plant makes beef jerky and cheese crackers. Which agency mainly inspects the jerky, and which the crackers?',
          replies: ['FSIS the jerky, FDA the crackers', 'FDA both', 'FSIS both', 'FDA the jerky, FSIS the crackers'],
          right: 0,
          why: 'Meat products fall to USDA FSIS. Crackers, which have no meat, are FDA. A plant making both is under both, each for its own products.',
        },
      },
      { say: 'Now recalls. Most are voluntary: the company pulls its own product while the agency watches. FDA can also order one, but rarely does.' },
      {
        say: 'FDA sorts recalls by risk into three classes. Class one is the most serious.',
        board: {
          title: 'FDA recall classes',
          lines: [
            'Class I: could cause serious harm or death',
            '   e.g. Listeria in ready-to-eat food, undeclared peanut',
            'Class II: could cause temporary or reversible harm',
            'Class III: not likely to cause harm',
            '   e.g. a labeling error with no health risk',
          ],
        },
      },
      { say: 'A recall works only with traceability: what lot you made, what went in it, and who bought it. That is one step back and one step forward.' },
      {
        lab: {
          title: 'Trace a lot, forward and back',
          at: 0,
          intro: 'Come to the demonstration table. Lot codes, shipping logs and a flour sack. A customer got sick from a cracker. Find how far it goes.',
          steps: [
            {
              do: 'Read the lot code on the cracker box',
              see: 'It reads "L2461B." The plant\'s log says L2461B is a 2,400-unit run made on Tuesday, line 2, with flour lot F-88.',
            },
            {
              do: 'Trace back: check the flour',
              see: 'The lab finds Salmonella in the cracker and in a kept sample of flour lot F-88. The mill says that lot also went into two other products made Monday and Wednesday.',
            },
            {
              do: 'Trace forward: check the shipping log',
              see: 'Of the 2,400 units, 1,950 were shipped to 3 distributors. The rest are still in your warehouse on hold.',
            },
            {
              do: 'Decide the scope',
              ask: 'To be safe, which lots would you include in the recall?',
              replies: ['Every lot that used flour lot F-88, not just L2461B', 'Only the one box the customer returned', 'Everything the plant has ever made'],
              right: 0,
              why: 'The common thread is the ingredient lot. Tracing back and forward lets you recall everything made with it, no more and no less, so the recall is both safe and no wider than it has to be.',
            },
          ],
          record: 'In your own words: why do lot codes and good records make a recall smaller?',
          after: 'That is why a lot code is printed on nearly every package. Without it, a company has to recall everything.',
        },
      },
      {
        solve: {
          title: 'How much came back?',
          prompt: 'In a mock recall, a plant shipped 1,950 units of a lot. After the notice, 1,170 units were accounted for as returned or destroyed. What percent of the shipped units were recovered?',
          answer: 60,
          tolerance: 0.1,
          unit: '%',
          hints: ['Recovered ÷ shipped, times 100.', '1,170 ÷ 1,950 = 0.6.'],
          solution: 'Recovery rate = 1,170 ÷ 1,950 = 0.60 = 60%. A mock recall tests whether the plant can find its product fast and account for all of it, so 60% means more work.',
          after: 'Sixty percent is a signal to improve the records, before a real recall.',
        },
      },
      { say: 'Now inspections. Visits are scheduled by risk. Inspectors check the plan, records, building and people. Restaurants get local health inspections.' },
      { say: 'Big buyers also demand third-party audits to a private standard, such as SQF, BRCGS or FSSC 22000, before they will buy.' },
      {
        say: 'An inspector is not a trap. What they want to see are written plans that match what the floor does, and records filled in at the time, not afterward.',
        board: {
          title: 'What an inspection checks',
          lines: [
            'The written plan and hazard analysis',
            'Records: temperatures, cleaning, calibration',
            'Premises: pests, drains, condition, layout',
            'People: handwashing, training, illness policy',
            'Labels and allergen control',
          ],
        },
      },
      {
        check: {
          ask: 'An inspector asks for last Tuesday cooking records. The manager says it was cooked right but not written down. What does the inspector conclude?',
          replies: ['The record is missing, so the control cannot be shown to have been done', 'The food was certainly safe', 'The inspector must take the manager\'s word', 'Records matter only for restaurants'],
          right: 0,
          why: 'In food safety, if it is not recorded, it is treated as not done. Records are how a plant shows, to inspectors and to itself, that the limits were met.',
        },
      },
      {
        note: {
          prompt: 'Look at a food label at home and find its lot code or best-by date. Write down which agency you think inspects that food, and why.',
          example: 'A box of crackers: FDA, since no meat. Lot code printed on the bottom flap.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'FDA covers most foods; USDA FSIS covers meat, poultry and processed egg products; local agencies cover restaurants.',
      'Food cannot be adulterated or misbranded, and FSMA moved the U.S. toward prevention.',
      'Recalls are classed I, II and III by risk, and traceability by lot code keeps them narrow.',
      'Inspectors check the plan, the records, the premises and the people, and unrecorded means undone.',
    ],
    words: [
      { term: 'adulterated', means: 'food that is unsafe or was made in unsanitary conditions' },
      { term: 'misbranded', means: 'food with a false or incomplete label' },
      { term: 'FSMA', means: 'the 2011 U.S. Food Safety Modernization Act' },
      { term: 'recall', means: 'removing a product from the market because of a hazard or violation' },
      { term: 'lot code', means: 'a code that identifies the batch a package came from' },
      { term: 'traceability', means: 'being able to track a food one step back and one step forward' },
    ],
    homework: {
      deed: 'Check three products you own for lot codes and recall notices',
      how: 'Find the lot code or best-by date on three packaged foods. Then open the FDA recalls page (the link) or fsis.usda.gov and look at this month\'s recalls. Write down one recall: the food, the hazard, and which class you think it is.',
      link: 'https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts',
    },
  },
];

export const EXAM = [
  {
    ask: 'A group of guests get cramps and diarrhea 10 hours after eating stew that sat warm for hours. Which germ family fits best?',
    replies: ['A spore former such as C. perfringens', 'A chemical in the cleaning spray', 'Staph toxin, which acts within an hour', 'Botulism from a boiled-water bath jar'],
    right: 0,
    why: 'Cramps and diarrhea 6 to 24 hours after a food held warm points to C. perfringens. Staph toxin is faster, and the other options do not fit the timing or the food.',
  },
  {
    ask: 'Which food has the special risk of letting a germ grow even at refrigerator temperature?',
    replies: ['Raw chicken, because of Salmonella', 'Sliced deli meat, because of Listeria', 'A boiled egg, because of norovirus', 'Rice, because of botulism'],
    right: 1,
    why: 'Listeria grows slowly in the cold, and deli meat is eaten without cooking. The others do not grow in cold, or are not the food-and-germ pair named.',
  },
  {
    ask: 'Norovirus is the leading cause of foodborne illness in the U.S. What is the best control for it in a kitchen?',
    replies: ['Colder refrigerators', 'Handwashing and keeping sick workers out of food handling', 'Cooking all food to 165°F', 'Air drying cutting boards'],
    right: 1,
    why: 'Norovirus cannot grow in food. It is spread mainly by infected people handling food that is not cooked afterward, so handwashing and exclusion of sick workers are the controls.',
  },
  {
    ask: 'Which of these is a proper, measurable critical limit?',
    replies: ['"Cook chicken thoroughly"', '"Be careful with the oven"', '"Cook to 165°F at the coldest point"', '"Make sure it looks done"'],
    right: 2,
    why: 'A critical limit must be a number anyone can check, such as 165°F at the coldest point. The others depend on judgment.',
  },
  {
    ask: 'Soup is at 135°F at noon. Using the FDA Food Code two-stage cooling rule, when must it be at 41°F or colder?',
    replies: ['1 PM', '4 PM', '9 PM', '6 PM'],
    right: 3,
    why: 'Two hours to reach 70°F (2 PM), then four more hours to reach 41°F, which is 6 PM. Total six hours.',
  },
  {
    ask: 'In HACCP, verification is best described as which of these?',
    replies: ['Measuring each batch as it is made', 'Deciding what to do when a limit is missed', 'Writing down each temperature reading', 'Checking that the whole plan works, such as calibrating thermometers and reviewing records'],
    right: 3,
    why: 'Monitoring is the batch-by-batch check. Verification steps back to ask whether the plan as a whole is working. Corrective action and records are separate principles.',
  },
  {
    ask: 'A sanitizer is applied to a cutting board still coated with dried food. Why is that a problem?',
    replies: ['Soil shields germs and uses up the sanitizer, so it cannot work properly', 'Sanitizer cannot touch wood', 'Dried food kills the sanitizer for good', 'It is not a problem if the board is sanitized twice'],
    right: 0,
    why: 'Always clean first, then sanitize. Residue shields germs and consumes the sanitizer, so a dirty surface cannot be reliably sanitized.',
  },
  {
    ask: 'A line makes cookies with sesame, then cookies without it. What should the plant do before starting the sesame-free run?',
    replies: ['Bake the line hot enough to destroy the allergen', 'Add a "may contain sesame" label and continue', 'Do a validated cleaning and verify it with a test for sesame', 'Wipe the belt and look at it'],
    right: 2,
    why: 'Heat does not destroy allergen proteins and looking does not prove they are gone. A validated cleaning checked with an allergen-specific test is the right control.',
  },
  {
    ask: 'A plant makes both frozen beef lasagna and a plain cheese sauce. Which regulator mainly oversees each?',
    replies: ['FDA for the lasagna, FSIS for the sauce', 'FSIS for the lasagna, FDA for the sauce', 'FSIS for both', 'The state only, for both'],
    right: 1,
    why: 'Products with meat are USDA FSIS. A plain cheese sauce is FDA. A plant that makes both answers to both agencies.',
  },
  {
    ask: 'A recall is announced for a lot of ready-to-eat food contaminated with Listeria. How would FDA most likely class it?',
    replies: ['Class I, since it could cause serious illness or death', 'Class II, since harm is temporary', 'Class III, since harm is unlikely', 'None, since voluntary recalls have no class'],
    right: 0,
    why: 'Listeria in a ready-to-eat food can cause serious illness, particularly for pregnant people and older adults, so it is Class I. All FDA recalls are classed by risk, voluntary or not.',
  },
];
