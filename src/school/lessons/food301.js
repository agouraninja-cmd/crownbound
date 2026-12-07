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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'food301-5',
    title: 'Practice: the thermometer and the clock',
    minutes: 13,
    goals: [
      'Check a probe thermometer against ice water and place it correctly',
      'Work out the clock times of a two-stage cooling log',
      'Decide what to do when a reading misses its limit',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the limits. Now you use them, with a thermometer in your hand and a clock on the wall.',
        board: {
          title: 'FOOD 301 · Lesson 5: Thermometer and clock',
          lines: [
            'Unit 2 is practice: harder cases, your hands on them',
            'Today: a thermometer you can trust, a probe in the right spot',
            'And a clock you read the same way every time',
            'A number you cannot trust is worse than no number',
          ],
        },
      },
      { say: 'Start with the tool. A probe that reads five degrees low will tell you a chicken breast is safe when it is not.' },
      { say: 'So you calibrate. The easy check is the ice-point test: a cup packed with ice, topped up with water, and stirred. That slurry sits at 32°F, or 0°C.' },
      {
        lab: {
          title: 'The ice-point test',
          at: 1,
          intro: 'Come to the canning bench. Joon has a cup, a bag of ice and a probe that gets used all day. Let us find out if it tells the truth.',
          steps: [
            {
              do: 'Pack a cup with ice, add water, stir',
              see: 'Joon fills the cup to the top with ice, then adds cold water until it just covers the ice. He stirs for about thirty seconds.',
            },
            {
              do: 'Hold the probe in the middle of the slurry',
              see: 'The probe sits in the slurry, off the bottom and the sides. After the number stops moving it reads 35.5°F. The true value is 32°F.',
            },
            {
              do: 'Decide what the reading means',
              ask: 'The probe reads 35.5°F in a true 32°F slurry. What do you do?',
              replies: ['Adjust it to read 32°F, or take it out of use if it cannot be adjusted', 'Keep using it and subtract nothing, since 3.5°F is close', 'Use it only for hot foods, where it does not matter'],
              right: 0,
              why: 'A probe that is off is fixed with its calibration nut or button, or retired. A 3.5 degree error matters at every limit: it could hide a cold food that is too warm.',
            },
            {
              do: 'Probe a chicken breast with the fixed probe',
              ask: 'Where does the tip go, to find the coldest spot?',
              replies: ['Into the thickest part, away from bone', 'Just under the skin, near the surface', 'Against the bone, where it is hottest'],
              right: 0,
              why: 'The center of the thickest part cooks last, so it is the coldest spot. Bone, fat and a hot pan all read warmer than the meat itself.',
            },
          ],
          record: 'In your own words: how would you check a probe, and when?',
          after: 'Good. In a real kitchen the check happens at the start of a shift, after a drop, and after a big change in temperature.',
        },
      },
      { say: "Joon's rule: check a probe at the start of a shift, after any drop, and after a big swing in temperature. A probe that hit the floor is suspect." },
      { say: 'Digital probes settle in a few seconds. Dial probes can take half a minute. Wait until the number stops moving before you write it down.' },
      {
        say: 'Where you put the tip matters as much as the tool. Here is the routine, whether you are cooking a roast or checking a cooler.',
        board: {
          title: 'Probing well',
          lines: [
            'Thickest part, away from bone, fat and the pan',
            'Thin food like a patty: slide the probe in from the side',
            'Soup or stew: the middle, away from the pot wall',
            'Wait until the reading settles, then log it',
            'Wipe and sanitize the probe between foods',
          ],
        },
      },
      {
        check: {
          ask: 'A hamburger patty is half an inch thick. How do you take its temperature?',
          replies: ['Push the probe down through the top until it hits the pan', 'Slide the probe in from the side, to the center of the patty', 'Touch the probe to the surface for a second', 'Measure the grill instead of the patty'],
          right: 1,
          why: 'A patty is too thin for a top-down probe: the tip would pass through into the pan. Going in from the side puts the sensing tip in the center.',
        },
      },
      { say: 'Now the clock. In lesson 2 you met two-stage cooling: 135°F to 70°F within two hours, then down to 41°F within four more. Let me show it on a log.' },
      {
        say: 'The clock starts when the food is at 135°F, not when it leaves the heat. Write the start time and both deadlines first.',
        board: {
          title: 'A cooling log, worked',
          lines: [
            'Start: soup at 135°F at 1:00 PM',
            'Stage 1: 70°F or lower by 3:00 PM',
            'Stage 2: 41°F or lower by 7:00 PM',
            'Check every 30 minutes: time, temperature, initials',
          ],
        },
      },
      {
        solve: {
          title: 'Your own cooling clock',
          prompt: 'A pot of soup is at 135°F at 11:40 AM. By what clock time must it be at 41°F or lower? Type it like 9:30 PM.',
          answer: '5:40 PM',
          accept: ['5:40PM', '5:40 p.m.', '17:40', '5:40'],
          hints: ['Both stages together give six hours.', 'Add 6 hours to 11:40 AM. Noon is 20 minutes away, so count from there.'],
          solution: 'Stage 1: 11:40 AM + 2 hr = 1:40 PM, soup at 70°F or lower. Stage 2: 1:40 PM + 4 hr = 5:40 PM, soup at 41°F or lower.',
          after: 'Write both times on the log before you start. Then the clock runs the checking, not your memory.',
        },
      },
      { say: 'Every log line has the same three parts: the time you probed, the number you read, and your initials. A reading with no time is almost useless.' },
      { say: 'Suppose you probe that soup at the end of stage one and it reads 82°F. You missed the limit. That is a deviation, and your plan names the fix.' },
      {
        check: {
          ask: 'At the two-hour check the soup reads 82°F, not 70°F or less. What is the usual corrective action?',
          replies: ['Wait: it still has four hours to reach 41°F', 'Add ice and write down that it passed', 'Reheat it to 165°F and cool it again the right way, or discard it', 'Put the lid on it and refrigerate it overnight'],
          right: 2,
          why: 'Missing stage one means too long in the fastest-growing range. The usual plan: reheat to 165°F and cool again a better way, or throw it out. Always record it.',
        },
      },
      {
        say: 'Why is the clock so strict? Some bacteria can double every 20 minutes when conditions are ideal. Doubling adds up fast.',
        board: {
          title: 'Doubling adds up',
          lines: [
            'Best case: one doubling every 20 minutes',
            '3 doublings an hour, so 6 in two hours',
            '10 cells x 2 x 2 x 2 x 2 x 2 x 2 = 640 cells',
            'Real growth is usually slower, but it never waits',
          ],
        },
      },
      {
        solve: {
          title: 'Doubling in the danger zone',
          prompt: 'Start with 10 cells that double every 20 minutes. How many are there after 3 hours? (The best case: real growth is usually slower.)',
          answer: 5120,
          hints: ['3 hours is 180 minutes. How many 20-minute doublings is that?', 'That is 9 doublings. Multiply 10 by 2, nine times (10 x 512).'],
          solution: '180 min ÷ 20 min = 9 doublings. 2 to the 9th power is 512. 10 x 512 = 5,120 cells. A few hours of neglect turns a small number into an infective dose.',
          after: 'That is the fastest case. But it shows why a slow cool is a risk even when no one sees anything wrong.',
        },
      },
      { say: 'Hot food has its own limit. A hot buffet must stay at 135°F or above. Check it with a probe at the start and every couple of hours, and write it down.' },
      {
        check: {
          ask: 'A pan on the buffet reads 128°F. What is wrong, and what is the first fix?',
          replies: ['Nothing: 128°F is hot enough', 'It is too hot, so add cold water', 'Throw out the pan automatically, without checking how long it has been that low', 'It is below 135°F, so reheat it to 165°F quickly and check the hot-holding unit'],
          right: 3,
          why: 'Hot food must stay at 135°F or above. At 128°F it is in the danger zone. Reheat quickly to 165°F and fix the equipment. How long it was low decides if it can stay.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-step routine for taking a food temperature, from checking the probe to writing it down.',
          example: '1 Check the probe in ice water. 2 Probe the thickest part. 3 Wait until it settles. 4 Log time, number, initials.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Check a probe in an ice slurry: it should read 32°F. Fix it or retire it if it does not.',
      'Probe the coldest spot: the thickest part, away from bone, or in from the side for a thin patty.',
      'Write the cooling start time and both deadlines first, then log every check.',
      'A missed limit means a corrective action and a record: reheat and cool again, or discard.',
    ],
    words: [
      { term: 'calibrate', means: 'to check a thermometer against a known value and fix it if it is off' },
      { term: 'ice-point test', means: 'a check in a slurry of ice and water, which sits at 32°F' },
      { term: 'deviation', means: 'a reading or step that missed its critical limit' },
      { term: 'two-stage cooling', means: '135°F to 70°F in 2 hours, then to 41°F in 4 more' },
      { term: 'slurry', means: 'a thick mix of ice and a little water' },
    ],
    homework: {
      deed: 'Calibrate a thermometer in ice water and log five food temperatures',
      how: '1. Use a digital probe thermometer (a basic one is cheap at a grocery or hardware store). 2. Fill a glass with ice, add water to just cover it, stir, and hold the probe in the middle for 30 seconds. Write down the reading; it should be 32°F (plus or minus 2). 3. Take five readings of foods you already have: the fridge, the freezer, a leftover, something you cook, a glass of tap water. 4. Write time, food, number and what the limit is for each. Keep the page.',
      link: 'https://www.foodsafety.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'food301-6',
    title: 'Practice: build a HACCP plan for a new food',
    minutes: 14,
    goals: [
      'Draw a flow diagram and mark where the hazards enter',
      'Pick a CCP for a food with no kill step',
      'Write a measurable limit, a monitor and a corrective action',
    ],
    steps: [
      {
        say: 'Last time you handled numbers. Today you build a whole plan for a food you have not seen in this class: fresh-cut melon cups, sold cold.',
        board: {
          title: 'FOOD 301 · Lesson 6: A plan for melon cups',
          lines: [
            'The product: fresh-cut melon cups for a deli case',
            'It is eaten raw: no cooking step ever',
            'So where is the control? That is today\'s puzzle',
            'Plan: flow diagram, hazards, CCP, limit, monitor, fix',
          ],
        },
      },
      { say: 'Step one is a flow diagram: every step from receiving to the case, in order, in boxes. You cannot find a hazard in a step you forgot.' },
      {
        say: 'For melon cups the steps run like this: receive, store, wash and scrub the rind, cut, pack, chill, hold cold, sell.',
        board: {
          title: 'Flow diagram: melon cups',
          lines: [
            '1 Receive whole melons    2 Store',
            '3 Wash and scrub the rind    4 Cut',
            '5 Pack into cups    6 Chill',
            '7 Hold cold in the case    8 Sell',
          ],
        },
      },
      { say: 'Draw it as boxes and arrows on paper. Mistakes hide in the steps people forget, like cut fruit sitting out while cups are packed.' },
      { say: 'Cut melon has been behind real outbreaks. Now ask at each step what could go wrong. Rough rind can carry Listeria or Salmonella from the field.' },
      {
        lab: {
          title: 'Hazard analysis, step by step',
          at: 0,
          intro: 'Come to the demonstration table. The eight steps of the melon cups are laid out in a row. We will mark the hazard at each one.',
          steps: [
            {
              do: 'Look at receiving and washing',
              see: 'Whole melons arrive with soil on the rind. A cantaloupe\'s rough netting holds germs from the field, so washing and scrubbing matters. But no wash removes every germ.',
            },
            {
              do: 'Look at the cutting step',
              ask: 'Why is cutting a food safety step, and not only a prep step?',
              replies: ['The knife can carry germs from the rind into the flesh, which will not be cooked', 'Cutting kills the germs on the melon', 'Cut melon cannot grow germs because it is acidic'],
              right: 0,
              why: 'The knife drags rind germs into the fruit. And cut melon is not acidic enough to stop growth: it is a food that needs cold control, with no cooking step to save it.',
            },
            {
              do: 'Look for a kill step',
              see: 'There is none. Nothing in the eight boxes destroys germs, so the plan has to keep them from entering and from growing.',
            },
            {
              do: 'Pick the CCP',
              ask: 'Which step controls GROWTH of whatever got through, and so is a CCP?',
              replies: ['Holding cold in the case at 41°F or below', 'Packing into cups', 'Receiving, since melons are heavy'],
              right: 0,
              why: 'With no kill step, the control that matters most is cold: 41°F or colder in chilling and in the case. Washing and clean knives are prerequisite programs that lower the starting load.',
            },
          ],
          record: 'In your own words: why is cold holding the CCP when there is no cooking step?',
          after: 'Right. A plan always works with what the food allows. Here the food allows only prevention and cold.',
        },
      },
      {
        say: 'Notice what we did not do. We did not call handwashing or wash water a CCP. Those are prerequisite programs, the basics under every plan.',
        board: {
          title: 'Prerequisite program or CCP?',
          lines: [
            'Prerequisite: handwashing, clean knives, approved suppliers',
            'CCP: a step where one failure can make the food unsafe',
            'Too many CCPs and nobody watches any of them',
            'Melon cups: one CCP, cold holding, plus the basics',
          ],
        },
      },
      {
        say: 'Plans go wrong in familiar ways. Learn the four, and you will catch them in your own work.',
        board: {
          title: 'Four common plan mistakes',
          lines: [
            'A dozen CCPs: nobody can watch that many',
            'A limit with no number, like "cold enough"',
            'Monitoring with no who, how or how often',
            'No word on what happens to the food on a bad day',
          ],
        },
      },
      {
        check: {
          ask: 'A draft lists these CCPs for melon cups: receiving, washing, cutting, packing, chilling, holding. What is the likely problem?',
          replies: ['Too many CCPs: most of those are covered by prerequisite programs', 'There are not enough CCPs: it should list the sink', 'Nothing: more CCPs always make a safer plan', 'It lists steps that are in the wrong order'],
          right: 0,
          why: 'A CCP is a step where control is essential. Listing every step buries the one that matters. Washing and cutting are covered by sanitation and handwashing programs, so cold holding can be the CCP.',
        },
      },
      { say: 'Now write the CCP row, which has three parts. Here they are.' },
      {
        say: 'The CCP row is a small table you will write again and again. Each part answers one plain question.',
        board: {
          title: 'The CCP row',
          lines: [
            'Limit: what number must hold? 41°F or colder',
            'Monitor: who checks, with what, how often?',
            'Action: what happens to the food if it fails?',
            'Record: where does it get written down?',
          ],
        },
      },
      {
        check: {
          ask: 'Which monitoring entry is best for the deli case?',
          replies: ['Staff look at the cups for freshness', 'Staff probe a cup in the case with a calibrated thermometer every 4 hours and log it', 'The manager checks when she has time', 'The thermostat dial is trusted without checking'],
          right: 1,
          why: 'Good monitoring names who, how and how often: a probe, a set time, a record. The dial on the case can drift, and freshness cannot be judged by eye.',
        },
      },
      { say: 'If a cup reads 46°F, the action depends on time. Known to be warm only briefly: chill it fast. No way to know: discard it.' },
      {
        code: {
          title: 'Write the CCP row',
          kind: 'write',
          prompt: 'Write the CCP row for holding the melon cups cold: a critical limit with a number, how and how often it is monitored, and the corrective action. Fix the vague draft.',
          starter: 'Keep the melon cups cold enough. Check them sometimes. If they get warm, deal with it.',
          tests: [
            { name: 'The critical limit is a number: 41°F', uses: '41\\s*°?\\s*F' },
            { name: 'Names the tool: a probe or thermometer', uses: 'probe|thermometer', flags: 'i' },
            { name: 'Says how often it is checked', uses: '(every|each)\\s+(\\d+\\s+)?(hours?|shift|batch|delivery)|hourly|twice a (day|shift)', flags: 'i' },
            { name: 'Gives a corrective action for food that missed it', uses: 'discard|throw out|chill|move|hold', flags: 'i' },
            { name: 'Uses no vague words like "enough" or "sometimes"', lacks: 'enough|sometimes|deal with it', flags: 'i' },
            { name: 'Is 35 to 90 words', words: [35, 90] },
          ],
          hints: [
            'Put the number first: "Critical limit: 41°F or colder."',
            'Then monitoring: who, with what, how often. For example: staff probe one cup with a calibrated thermometer every 4 hours and log the reading.',
            'Last, the corrective action: if a cup reads above 41°F, move it to a working cooler, chill it fast, and discard any cup you cannot show was warm only briefly.',
          ],
          solution: 'Critical limit: 41°F or colder in the case. Monitoring: a staff member probes one cup with a calibrated thermometer every 4 hours and writes the time, reading and initials on the log. Corrective action: if a cup reads above 41°F, move the product to a working cooler, chill it quickly, and discard any cup that cannot be shown to have been warm only briefly. The manager reviews the log each day.',
          review: 'A good answer has a measurable limit, names the tool and the interval, says what happens to the food, and avoids vague words.',
          after: 'That is a real CCP row. An inspector can read it, a cook can follow it, and nobody has to guess.',
        },
      },
      { say: 'Read your row aloud as if you were a new cook on a busy night. If you would have to guess anywhere, rewrite that part.' },
      { say: 'One last step is verification: calibrating that thermometer, and having the manager review the log each day. That tells you the plan is working.' },
      {
        explain: {
          ask: 'Explain in your own words why a food with no cooking step still needs a HACCP plan, and what the plan leans on instead.',
          look: ['prevent', 'cold', 'prerequisite', 'wash', 'CCP', 'growth'],
          model: 'With no kill step, the plan cannot destroy germs, so it keeps them from getting in, with approved suppliers, washing and clean knives, and keeps them from growing, with a measured cold CCP at 41°F or below, plus records.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Start with a flow diagram of every step, then ask what could go wrong at each.',
      'A food with no kill step leans on prevention and a measured cold-holding CCP at 41°F or below.',
      'Keep CCPs few. Handwashing and clean knives are prerequisite programs.',
      'Every CCP row needs a numeric limit, a monitor with who and how often, and a corrective action.',
    ],
    words: [
      { term: 'flow diagram', means: 'a chart of every step in a process, in order' },
      { term: 'kill step', means: 'a step that destroys germs, such as cooking' },
      { term: 'prerequisite program', means: 'basic practices under a HACCP plan, like handwashing and pest control' },
      { term: 'critical limit', means: 'the measurable line that separates safe from unsafe at a CCP' },
      { term: 'verification', means: 'checking that the plan works, for example calibrating and reviewing logs' },
    ],
    homework: {
      deed: 'Draw a flow diagram of a food you make and mark the hazards',
      how: '1. Pick one dish you make at home: soup, a chicken dinner, a salad, anything. 2. On paper or in a document, list every step in order from buying the ingredients to eating or storing the leftovers (aim for 6 to 10 steps). 3. Beside each step, write what could go wrong: germs from raw food, time out of the fridge, a knife or board used twice. 4. Circle the one or two steps that matter most. Keep the page; you will use it in the project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'food301-7',
    title: 'Practice: cleaning, sanitizer math and allergen labels',
    minutes: 13,
    goals: [
      'Test and fix a sanitizer bucket that has gone weak',
      'Work the dilution math for a sanitizer solution',
      'Read a label for allergens and plan a safe changeover',
    ],
    steps: [
      {
        say: 'Practice day for cleaning. Two problems come up on every job: a sanitizer that quietly stopped working, and an allergen that moved.',
        board: {
          title: 'FOOD 301 · Lesson 7: Cleaning in practice',
          lines: [
            'Clean first, then sanitize: sanitizer cannot work through soil',
            'Test the bucket with a strip, every time',
            'Allergens move on hands, tools, air and rework',
            'Today: the numbers and the labels',
          ],
        },
      },
      { say: 'Sanitizer gets used up. Food soil eats chlorine. A bucket that was right at 9 AM can be useless by noon if you keep rinsing dirty cloths in it.' },
      {
        lab: {
          title: 'Reading the sanitizer bucket',
          at: 1,
          intro: 'Come to the canning bench. Joon has a bucket that has been in use since breakfast, and a roll of chlorine test strips.',
          steps: [
            {
              do: 'Dip a test strip for ten seconds',
              see: 'The strip turns a pale tan. Against the chart on the vial it reads about 20 ppm. The target on the label is 50 to 100 ppm.',
            },
            {
              do: 'Look at the water',
              see: 'The water is cloudy, with crumbs and a film of grease floating on it. Chlorine has been reacting with all that soil.',
            },
            {
              do: 'Decide what to do',
              ask: 'The strip reads 20 ppm and the bucket is dirty. What is the right move?',
              replies: ['Dump it, wash the bucket, and mix a fresh solution to the right strength', 'Add a splash of extra bleach and keep going', 'Leave it: sanitizer still works at any level'],
              right: 0,
              why: 'A dirty, weak bucket is a false comfort. Top-ups with a splash of bleach are guesses. Dump it, rinse the bucket, remake it to the label and test again.',
            },
            {
              do: 'Check the new bucket',
              see: 'The fresh solution reads 100 ppm on the strip. Joon writes the time and the reading on the sanitizer log and initials it.',
            },
          ],
          record: 'In your own words: why does a sanitizer bucket have to be tested and replaced?',
          after: 'Right. A log with real readings is evidence. A bucket that nobody tests is just a hope.',
        },
      },
      { say: 'A safety word. Never mix bleach with ammonia or with acidic cleaners. The mix gives off dangerous gas. Use one product at a time.' },
      { say: 'Now the math. Real labels give exact amounts, and you follow them. But you should know where the numbers come from. It is the math of lesson 3.' },
      {
        solve: {
          title: 'Mix a sanitizer',
          prompt: 'A chlorine concentrate is 50,000 ppm. You need 4 liters (4,000 mL) of sanitizer at 100 ppm. How many mL of concentrate do you add? (Real labels differ: this is the math.)',
          answer: 8,
          unit: 'mL',
          hints: ['Strength times volume stays equal: C1 × V1 = C2 × V2.', '50,000 × V1 = 100 × 4,000. Solve for V1.'],
          solution: 'C1V1 = C2V2: 50,000 × V1 = 100 × 4,000 = 400,000. V1 = 400,000 ÷ 50,000 = 8 mL, topped up with water to 4,000 mL. Then test with a strip.',
          after: 'Eight milliliters in four liters: a small amount. That is why a splash is far too much.',
        },
      },
      { say: 'Always follow the product label first. Quat sanitizers and others have their own strengths and contact times, and a strip made for that product.' },
      {
        say: 'Now allergens. Cleaning does not remove an allergen just because the surface looks clean. A trace of peanut protein can stay behind in a corner.',
        board: {
          title: 'How allergens move',
          lines: [
            'Hands and gloves     Shared tools and boards',
            'Shared fryer oil     Rework: leftover dough or batter',
            'Dust and splatter     Wrong wrapper or label',
            'Control: separate, schedule, clean, label, verify',
          ],
        },
      },
      {
        say: 'Plants plan around it. The allergen-free product runs first, and the allergen product gets its own tools and its own cleanup.',
        board: {
          title: 'A changeover plan',
          lines: [
            'Run allergen-free products first when you can',
            'Dedicated or color-coded tools for the allergen',
            'Remove rework, then wash, rinse, sanitize',
            'Verify with a test made for that allergen',
          ],
        },
      },
      { say: 'Cleaning is not proof. A line can look spotless and still hold a trace, so plants test after cleaning with a test made for that one allergen.' },
      {
        check: {
          ask: 'A bakery makes walnut brownies and plain brownies on one table. What is the safest plan?',
          replies: ['Make the plain batch first, then the walnut batch, then do a full wash', 'Make the walnut batch first, then wipe the table and make plain', 'Make both at once and label both "may contain"', 'Sniff the table to check for walnuts'],
          right: 0,
          why: 'Run the allergen-free product first, so there is nothing to carry over. Allergens do not wipe off reliably and cannot be smelled, and a "may contain" label does not replace a changeover.',
        },
      },
      { say: 'Many plants use color-coded tools, with one color just for the allergen. A cook grabbing the wrong spoon is a cause of allergen reactions.' },
      { say: 'Labels are the last line of defense. In the U.S. a major allergen is declared in plain words in the ingredient list or in a "Contains:" line.' },
      {
        say: 'A "may contain" line is voluntary. It means the maker could not rule out cross-contact. Treat it as a real warning.',
        board: {
          title: 'Reading an allergen label',
          lines: [
            'Ingredient list: look for the nine major allergens',
            'Must be in plain words: in the list or a "Contains:" line',
            '"May contain peanuts" is voluntary and means a risk',
            'Not listed does not mean not there: read it every time',
          ],
        },
      },
      {
        check: {
          ask: 'A label says "Contains: milk, wheat. May contain sesame." Which is true for someone allergic to sesame?',
          replies: ['It is safe, since sesame is not in the ingredients', 'Sesame is a real risk, since the maker flagged cross-contact', 'A "may contain" line is required by law, so sesame is in the recipe', 'Heat in baking removes sesame protein'],
          right: 1,
          why: 'The "may contain" line is voluntary but a real warning: the product may have sesame from shared equipment. A careful buyer treats it as a risk. Heat does not remove allergen protein.',
        },
      },
      { say: 'At home the habit is the same. Read the label every time, because recipes and factories change, and the last box said nothing about the next one.' },
      {
        note: {
          prompt: 'In your own words: write the order of a changeover from a peanut product to a peanut-free product on one line.',
          example: 'Finish peanut run, remove rework, wash, rinse, sanitize, test for peanut, then switch tools and labels and begin.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Sanitizer is used up by soil: test it with a strip, dump a weak or dirty bucket, and remake it to the label.',
      'Dilution is strength times volume: C1 × V1 = C2 × V2. Tiny amounts of concentrate make a full bucket.',
      'Run allergen-free products first, use separate tools, clean, and verify with a test, not your eyes.',
      'A major allergen must be declared in plain words (in the list or a "Contains" line); "may contain" is voluntary but worth heeding.',
    ],
    words: [
      { term: 'ppm', means: 'parts per million: a measure of how strong a solution is' },
      { term: 'test strip', means: 'a paper strip that changes color to show sanitizer strength' },
      { term: 'changeover', means: 'cleaning and resetting a line between two different products' },
      { term: 'rework', means: 'leftover product put back into a later batch' },
      { term: 'cross-contact', means: 'an allergen getting into a food that should not have it' },
    ],
    homework: {
      deed: 'Read eight labels at home and list each allergen statement',
      how: '1. Pick eight packaged foods from your kitchen. 2. For each, write the product, the "Contains:" line if there is one, and any "may contain" or "made in a facility with" line. 3. Mark which of the nine major allergens each declares: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame. 4. Write one sentence: what surprised you? Keep the list.',
      link: 'https://www.foodallergy.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'food301-8',
    title: 'Practice: reading outbreak evidence by the numbers',
    minutes: 13,
    goals: [
      'Compare sick and well people to point to a food',
      'Work out a risk ratio from two attack rates',
      'Explain why nearly everyone eating a dish weakens the evidence',
    ],
    steps: [
      {
        say: 'Last time, safe cleaning. Today you play investigator again, with more care than in lesson 1: not just which dish, but how strong the evidence is.',
        board: {
          title: 'FOOD 301 · Lesson 8: Outbreak evidence',
          lines: [
            'Outbreak: two or more people sick from a common food',
            'Step 1: list the sick, their meals, when they got ill',
            'Step 2: compare the people who ate a food with those who did not',
            'Step 3: a big gap points to the food',
          ],
        },
      },
      { say: 'When illness is reported, health departments interview the sick and list who, what they ate and when symptoms began: a line list.' },
      {
        lab: {
          title: 'Read the line list',
          at: 0,
          intro: 'Come to the demonstration table. A staff lunch has gone wrong. There is a line list for fifty people and three dishes: chicken salad, rolls and fruit.',
          steps: [
            {
              do: 'Count who ate what',
              see: 'Thirty people ate the chicken salad. Twenty did not. All fifty ate the rolls, and forty-five ate the fruit.',
            },
            {
              do: 'Count who got sick',
              see: 'Twenty-three people got sick: 21 of the 30 who ate chicken salad and 2 of the 20 who did not. Illness began about four to six hours after lunch.',
            },
            {
              do: 'Think about the rolls',
              ask: 'Everyone ate the rolls. Why can the rolls not be picked out as the cause?',
              replies: ['No one skipped them, so there is no comparison group', 'Rolls cannot carry germs', 'The rolls were eaten last'],
              right: 0,
              why: 'To blame a food you need people who did NOT eat it for comparison. If everyone ate the rolls, the rolls cannot explain why only some got sick.',
            },
            {
              do: 'Think about the timing',
              ask: 'Sickness four to six hours after lunch fits which kind of cause best?',
              replies: ['A preformed toxin, like Staph aureus from a food handler\'s hands', 'A slow germ like Listeria that takes weeks', 'A spore former that needs 24 hours'],
              right: 0,
              why: 'Staph toxin works fast, usually in 30 minutes to 8 hours. A chicken salad that was handled a lot and held warm is a classic setting for it.',
            },
          ],
          record: 'In your own words: which food do the numbers point to, and why?',
          after: 'Good. Notice we used two things together: the comparison to find the dish, and the timing to guess the germ.',
        },
      },
      { say: 'Look at what the list did. It turned fifty stories into a few numbers you can compare. That is most of the skill: making the facts comparable.' },
      {
        say: 'You know the attack rate: people sick divided by people who ate it. Now work it for both groups, the eaters and the others.',
        board: {
          title: 'The lunch, in numbers',
          lines: [
            'Chicken salad: 21 sick of 30 ate it = 70%',
            'No chicken salad: 2 sick of 20 = 10%',
            'Rolls: everyone ate them, so no one to compare',
            'Fruit: 20 sick of 45 ate it = 44%',
          ],
        },
      },
      {
        say: 'The ratio of the two rates is the risk ratio. A risk ratio near 1 means the food makes no difference. A big number points hard at the food.',
        board: {
          title: 'Risk ratio',
          lines: [
            'Attack rate, ate it = sick eaters ÷ all eaters',
            'Attack rate, did not = sick non-eaters ÷ all non-eaters',
            'Risk ratio = first rate ÷ second rate',
            'Near 1: no link.   Much above 1: the food is suspect',
          ],
        },
      },
      {
        solve: {
          title: 'Risk ratio for the chicken salad',
          prompt: '21 of the 30 people who ate the chicken salad got sick. 2 of the 20 who did not eat it got sick. What is the risk ratio (the eaters\' attack rate divided by the others\')?',
          answer: 7,
          tolerance: 0.1,
          hints: ['Eaters: 21 ÷ 30 = 0.70. Non-eaters: 2 ÷ 20 = 0.10.', 'Divide the first rate by the second: 0.70 ÷ 0.10.'],
          solution: 'Eaters: 21 ÷ 30 = 70%. Non-eaters: 2 ÷ 20 = 10%. Risk ratio = 70% ÷ 10% = 7. People who ate the chicken salad were seven times as likely to be ill.',
          after: 'Seven is a strong signal. It does not prove the cause, but it says where to look in the kitchen first.',
        },
      },
      { say: 'A ratio near 1 is as useful as a large one. It clears a food. The fruit looked guilty at 44%, until you set it beside the people who skipped it.' },
      { say: 'The rolls: 23 of 50 eaters got sick, with no non-eaters at all. There is no second group to divide by, so the comparison fails there.' },
      { say: 'Timing helps too. A spike of illness within a few hours suggests one meal. A slow trickle over weeks suggests a source that was spread out.' },
      { say: 'Real outbreaks are messier than this lunch. People forget what they ate and groups are small. The logic is the same, but investigators stay careful.' },
      {
        check: {
          ask: 'The fruit: 20 of 45 who ate it got sick (44%), 3 of 5 who skipped it got sick (60%). What does that tell you?',
          replies: ['The fruit is strongly linked: 44% is high', 'The fruit is not the cause: those who skipped it were not better off', 'The fruit must be recalled', 'The groups are too different to compare anything'],
          right: 1,
          why: 'If skipping the fruit did not protect people, the fruit is not the suspect. Groups as small as 5 are noisy, so the chicken salad numbers tell the story.',
        },
      },
      {
        say: 'Numbers point. Samples prove. Evidence builds in layers, and each layer answers a different question.',
        board: {
          title: 'The evidence ladder',
          lines: [
            'Line list and attack rates: a suspect food',
            'Tests of leftovers and of the sick: the germ',
            'Matching germ DNA: far-apart cases, one source',
            'Records: the supplier and lot behind the food',
          ],
        },
      },
      { say: 'Matching germ DNA from sick people in different places can link them to one product. A national lab network shares those results.' },
      {
        check: {
          ask: 'Why do investigators care that 10 people in three different states have the same germ DNA?',
          replies: ['It suggests one shared source, such as one product or one supplier', 'It proves each person ate at the same restaurant', 'It means the germ cannot be treated', 'It means the cases are not linked'],
          right: 0,
          why: 'A matching DNA fingerprint across places suggests a common source. Interviews and shopping records then help find the product. It is a lead, not yet the proof.',
        },
      },
      { say: 'The last piece is the kitchen. Investigators ask how the food was handled, who touched it, and whether any worker was ill.' },
      {
        explain: {
          ask: 'Explain in your own words how you would use two groups of people, those who ate a food and those who did not, to point at a suspect food.',
          look: ['attack rate', 'compare', 'did not eat', 'ratio', 'sick', 'food'],
          model: 'I work out the attack rate in people who ate the food and in people who did not. If the eaters are much more often sick, the ratio is big, and that food is the suspect. A food that everyone ate cannot be compared this way.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'An outbreak is two or more people sick from a common food. Start with a line list of who ate what and when they got sick.',
      'Compare the attack rate in eaters to the rate in non-eaters. The ratio of the two is the risk ratio.',
      'A food that everyone ate cannot be compared, so it cannot be singled out by these numbers.',
      'Numbers point to a suspect. Lab tests and matching germ DNA give the proof and link far-apart cases.',
    ],
    words: [
      { term: 'outbreak', means: 'two or more people with the same illness from a common source' },
      { term: 'line list', means: 'a table of each sick person, what they ate and when they got ill' },
      { term: 'risk ratio', means: 'the attack rate in people exposed divided by the rate in people not exposed' },
      { term: 'comparison group', means: 'people who did not eat the food, used to test it' },
    ],
    homework: {
      deed: 'Read a real recall notice and write what you learn from it',
      how: '1. Open the FDA recalls page (link below) or the USDA FSIS recalls page and pick one recent food recall. 2. Write four lines: the product, the hazard named (germ, allergen or object), what the notice tells people to do, and the lot codes or dates if any. 3. Check your own pantry and fridge for that product by name and lot code. Do not eat it if it matches. 4. Write one question the notice leaves unanswered. Save the page.',
      link: 'https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'food301-9',
    title: 'On the job: the café opening check and the cooler problem',
    minutes: 14,
    goals: [
      'Run an opening food safety check and log it honestly',
      'Handle a cooler that is too warm, and an unlabeled food',
      'Report a problem to a manager in a short, clear message',
    ],
    steps: [
      {
        say: 'Unit three is the working world. Each lesson has one real case, the real papers, and a message at the end you could actually send.',
        board: {
          title: 'FOOD 301 · Lesson 9: The café opening',
          lines: [
            'Your case: you open a small café at 6 AM',
            'Papers: a temperature log, date labels, the Food Code',
            'The routine is the same every day, on purpose',
            'Routine is what catches a problem before a customer does',
          ],
        },
      },
      { say: 'Every shift needs a person in charge: someone who knows the rules and can answer an inspector. Today that is you.' },
      {
        say: 'Before the first customer, you walk the same checklist every morning. The order matters less than doing all of it.',
        board: {
          title: 'The opening check',
          lines: [
            '1 Staff: anyone sick with vomiting or diarrhea?',
            '2 Handwash sink: soap, paper towels, warm water',
            '3 Coolers and freezer: read, then log',
            '4 Sanitizer: test strip. Probe: ice-point check',
            '5 Date labels: nothing past its day, nothing unlabeled',
          ],
        },
      },
      { say: 'Start with people. The Food Code names six germs that a food worker must report to the person in charge if diagnosed, or if exposed at an outbreak.' },
      {
        say: 'They are called the Big 6. Each spreads easily from a sick worker through food, and a few cases can make many people ill.',
        board: {
          title: 'The Big 6',
          lines: [
            'Norovirus',
            'Hepatitis A virus',
            'Shigella',
            'Shiga toxin-producing E. coli (STEC)',
            'Salmonella: Typhi, and the non-typhoidal kinds',
          ],
        },
      },
      {
        check: {
          ask: 'A line cook tells you he was vomiting last night and feels better this morning. What do you do?',
          replies: ['Let him work, since he feels better', 'Keep him out until your local rule allows, often 24 hours symptom-free', 'Put him on dishes, which is not food work', 'Have him wear a mask and glove and work as usual'],
          right: 1,
          why: 'Vomiting or diarrhea means exclusion, and many places require at least 24 hours symptom-free before return. Gloves and masks do not stop norovirus. Check your local rule.',
        },
      },
      { say: 'Many places also need a certified food protection manager on staff, with a card from an accredited exam. Check what your local code requires.' },
      { say: 'Next, the coolers. Reading them is quick. Reading them honestly, and acting on what you see, is the job.' },
      {
        lab: {
          title: 'The walk-in reads 46°F',
          at: 1,
          intro: 'Come to the canning bench, where we have set up a walk-in cooler. It is 6:10 AM and the door thermometer is not where it should be.',
          steps: [
            {
              do: 'Read the cooler thermometer',
              see: 'The door thermometer reads 46°F. The limit is 41°F or colder.',
            },
            {
              do: 'Probe a carton of milk and a tub of cut fruit',
              see: 'The milk probes at 44°F. The cut fruit reads 45°F. The door thermometer was right: the whole room is warm.',
            },
            {
              do: 'Check last night\'s closing log',
              see: 'The log shows 38°F at 9 PM, nothing since. The compressor could have failed at 10 PM or at 5 AM. You cannot tell how long it ran warm.',
            },
            {
              do: 'Decide what to do with the cut fruit',
              ask: 'You cannot show how long the milk and the fruit were above 41°F. What is the standard answer?',
              replies: ['Discard both, since you cannot prove they were warm only briefly', 'Serve them, since they only read 45°F', 'Put them in the freezer to be safe'],
              right: 0,
              why: 'When you cannot show how long food was above 41°F, plans usually say discard. Cut fruit is a food germs can grow on. Freezing does not make unsafe food safe.',
            },
            {
              do: 'Move the rest',
              see: 'You discard the milk and the cut fruit, move the whole produce and sealed items to a working reach-in cooler, tag the walk-in "do not use," and write each step on the log with the time.',
            },
          ],
          record: 'In your own words: what could you not know about the cooler, and how did that decide your action?',
          after: 'Good. Probe, check the record, decide, move, write it down. That order is your whole routine.',
        },
      },
      {
        say: 'That log is a record. In a café it may be a paper binder, or a spreadsheet in Excel or Google Sheets. Either way, it has the same columns.',
        board: {
          title: 'The temperature log',
          lines: [
            'Date and time    Unit (walk-in, reach-in, freezer)',
            'Reading    Limit (41°F or colder; 0°F or colder)',
            'Initials of whoever read it',
            'Action taken, if the reading missed the limit',
          ],
        },
      },
      { say: 'One firm rule about logs: write what you measured, when you measured it. Never fill one in later from memory, or write a number you did not read.' },
      { say: 'Making up a log is not a paperwork problem. It is lying about food safety, and it can hurt a customer. If you missed a check, write that.' },
      {
        say: 'Date marking is the other daily check. Ready-to-eat food kept cold over a day needs a label with a discard date, seven days at most.',
        board: {
          title: 'Date marking',
          lines: [
            'Ready-to-eat food kept at 41°F or colder for over 24 hours',
            'Label it with the discard date: at most 7 days',
            'The day you prepared it counts as day 1',
            'Unlabeled or past its date: throw it out',
          ],
        },
      },
      {
        solve: {
          title: 'The discard date',
          prompt: 'You make a big batch of potato salad on Monday. Count Monday as day 1 and allow seven days. On which day of the week must it be thrown out or finished?',
          answer: 'Sunday',
          accept: ['sun', 'Sun.', 'sunday'],
          hints: ['Monday is day 1. What day is day 2? Keep counting.', 'Day 7 is the last day you may sell it.'],
          solution: 'Monday is day 1, Tuesday 2, Wednesday 3, Thursday 4, Friday 5, Saturday 6, Sunday 7. Sunday is the last day, so it is gone at the end of Sunday. Some places allow fewer days: check your local code.',
          after: 'Counting the prep day as day one is the part people forget.',
        },
      },
      {
        check: {
          ask: 'You find a tub of cooked rice in the walk-in with no label and no date. What do you do?',
          replies: ['Smell it, and keep it if it smells fine', 'Keep it, since cold food is safe for a week', 'Discard it, since there is no way to know how old it is', 'Date it today and serve it'],
          right: 2,
          why: 'A food with no date cannot be shown to be within its limit, and germs that are dangerous do not smell. Rice is a classic food for spore growth. Discard it and label things next time.',
        },
      },
      { say: 'Last, the message. After a cooler failure the manager needs three things in a short note: what you found, what you did, and what you need from her.' },
      {
        code: {
          title: 'Write to your manager',
          kind: 'write',
          prompt: 'The walk-in read 46°F at 6:10 AM and you moved and discarded food. Write a short message to your manager: what you found, what you did, and what you need.',
          starter: 'Hi, the cooler is broken. Please fix it.',
          tests: [
            { name: 'Gives the reading: 46°F', uses: '46\\s*°?\\s*F' },
            { name: 'Names the cooler', uses: 'cooler|walk-in', flags: 'i' },
            { name: 'Says what you did with the food', uses: 'discard|threw out|throw out', flags: 'i' },
            { name: 'Says you moved the food somewhere safe', uses: 'moved|move|transferred', flags: 'i' },
            { name: 'Mentions the log', uses: '\\blog\\b', flags: 'i' },
            { name: 'Asks for something: repair, a call or a decision', uses: 'repair|call|please|can you', flags: 'i' },
            { name: 'Is 50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Open with what you found: the time, the place, the number.',
            'Then what you did: moved the safe food, discarded what you could not prove safe, tagged the cooler, wrote it in the log.',
            'End with what you need: a repair call, and whether to open as usual.',
          ],
          solution: 'Hi Dana, at 6:10 AM the walk-in read 46°F, and I probed the milk at 44°F. Last night\'s log shows 38°F at 9 PM, so I cannot tell how long it ran warm. I moved the whole produce and sealed items to the reach-in cooler, discarded the milk and the cut fruit, and wrote every step on the log with the time. I tagged the walk-in "do not use." Can you call the repair service today? I will recheck the reach-in every hour until then.',
          review: 'A good message states the number, the actions, the reasons and one clear request. It is short, calm and honest.',
          after: 'That message is exactly what a manager wants to see: facts, actions and one clear ask.',
        },
      },
      {
        note: {
          prompt: 'Write the five items of an opening check for a kitchen you know, in the order you would do them.',
          example: '1 Ask if anyone is sick. 2 Check the hand sink. 3 Read and log the fridge. 4 Check sanitizer. 5 Look at date labels.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The opening check covers staff health, the hand sink, cooler readings, sanitizer, probe and date labels, every day.',
      'A food worker with vomiting or diarrhea stays out of the kitchen until your local rule says they may return.',
      'When you cannot show how long food was above 41°F, the standard answer is to discard it. Log everything.',
      'Write only what you measured. A short message to the manager says what you found, did and need.',
    ],
    words: [
      { term: 'person in charge', means: 'the person on shift responsible for food safety and for answering the inspector' },
      { term: 'Big 6', means: 'the six germs a food worker must report: norovirus, hepatitis A, Shigella, STEC and two kinds of Salmonella' },
      { term: 'exclusion', means: 'keeping a sick worker out of the workplace until safe' },
      { term: 'date marking', means: 'labeling ready-to-eat food with a discard date' },
      { term: 'temperature log', means: 'the record of readings, with time, reading and initials' },
    ],
    homework: {
      deed: 'Make a temperature log sheet and fill it in for three days',
      how: '1. In a spreadsheet or on paper, make a log with columns: date, time, place (fridge, freezer), reading, limit, initials, action. 2. Put a thermometer in your fridge and one in your freezer (appliance thermometers cost a few dollars). 3. Read both at about the same time each day for three days and log them. The limits are 40°F or colder (USDA home advice) and 0°F or colder. 4. If a reading misses, write what you did about it. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'food301-10',
    title: 'On the job: the plant technician and the metal detector',
    minutes: 14,
    goals: [
      'Explain how a metal detector CCP is monitored and verified',
      'Handle a failed check by holding product since the last good one',
      'Write a deviation record that another person could act on',
    ],
    steps: [
      {
        say: 'Today you work in a plant. You are the quality technician on line 2 of a granola bar factory, and you own one CCP: the metal detector.',
        board: {
          title: 'FOOD 301 · Lesson 10: The plant',
          lines: [
            'Your case: a granola bar line making 120 cases an hour',
            'Your CCP: the metal detector before the wrapper',
            'Papers: the HACCP plan, the CCP log, a hold tag',
            'And the deviation record when a check fails',
          ],
        },
      },
      { say: 'Metal fragments are a physical hazard. Bits of wire, screws and machine parts can break off and get into food. A hard sharp piece can injure someone.' },
      {
        say: 'The plan sets the critical limit: the detector must find test pieces of set sizes. They are tested at the start, at set intervals, and at the end.',
        board: {
          title: 'CCP: the metal detector',
          lines: [
            'Hazard: metal fragments in the product',
            'Limit: the detector finds the test pieces, each type',
            'Monitor: start, every 2 hours, end, and after a changeover',
            'Action: stop the line and hold product since the last pass',
          ],
        },
      },
      { say: 'Test pieces come on a card in three kinds: ferrous, which is iron and steel, non-ferrous, like aluminum or brass, and stainless steel.' },
      {
        check: {
          ask: 'Which test piece is usually the hardest for a metal detector to find, at the same size?',
          replies: ['Ferrous (iron), because it is magnetic', 'Non-ferrous (aluminum)', 'Stainless steel, because it is non-magnetic and conducts poorly', 'They are all found equally well'],
          right: 2,
          why: 'Stainless steel is non-magnetic and a poor conductor, so it is the hardest of the three to detect. That is why plants test all three kinds, and why a pass on one does not prove the others.',
        },
      },
      {
        lab: {
          title: 'The 10:00 check fails',
          at: 0,
          intro: 'Come to the demonstration table, where line 2 is running. It is 10:00 AM. The last passing check was at 8:00. You run the test card.',
          steps: [
            {
              do: 'Run the ferrous test piece',
              see: 'The detector beeps and the reject arm pushes the card off the belt. Good: it caught the iron piece.',
            },
            {
              do: 'Run the stainless steel test piece',
              see: 'The stainless piece rides straight through. No beep, no reject. Run again: same result. The detector has failed its check.',
            },
            {
              do: 'Decide the first action',
              ask: 'The detector missed the stainless piece twice. What is your first move?',
              replies: ['Stop the line and tag the product made since 8:00 on hold', 'Let the line run and recheck at 11:00', 'Turn the sensitivity down to stop false rejects'],
              right: 0,
              why: 'You cannot know when the failure began, only that 8:00 was the last time the check passed. Everything made since is suspect, so stop and hold it.',
            },
            {
              do: 'Count the cases to hold',
              see: 'The line ran from 8:00 to 10:00 at 120 cases an hour. All of it sits on pallets, wrapped and tagged with a hold tag.',
            },
          ],
          record: 'In your own words: why do you hold everything since the last good check, and not just the last case?',
          after: 'Right. Your proof of safety only reaches back to the last pass. After that, you have nothing.',
        },
      },
      {
        say: 'The steps after a failure are always the same: stop, hold, fix, recheck, run the held product through again, and record. Order matters.',
        board: {
          title: 'When a CCP check fails',
          lines: [
            '1 Stop the line    2 Tag product made since the last pass',
            '3 Find and fix the cause (call maintenance)',
            '4 Recheck: all three test pieces must pass',
            '5 Run held product through the working detector',
            '6 Write the deviation record. QA releases the product',
          ],
        },
      },
      {
        solve: {
          title: 'How much to hold',
          prompt: 'Line 2 makes 120 cases an hour. The last passing check was 8:00 AM and the failure was found at 10:00 AM. How many cases are on hold?',
          answer: 240,
          unit: 'cases',
          hints: ['How many hours of production are suspect?', 'Two hours at 120 cases an hour.'],
          solution: 'From 8:00 to 10:00 is 2 hours. 2 × 120 = 240 cases. If the line had run a few minutes past 10:00 before stopping, those cases join the hold.',
          after: 'Two hours of product on hold. That is the price of a check that fails, and why plants test often.',
        },
      },
      { say: 'Held product goes back through a working detector. Any case it rejects is opened and checked. Only QA can release product, never the line lead.' },
      { say: 'Keep a copy of every test card result, even the passes. A line of passes is the proof that the detector worked the whole shift.' },
      { say: 'The pressure to just ship it is real. A pallet on hold is money. That is the exact moment when a good technician holds the line and writes it down.' },
      {
        check: {
          ask: 'The detector rejects a lot of good bars and the line lead asks you to lower its sensitivity. What do you do?',
          replies: ['Do not change it on your own: any change goes through QA and gets documented', 'Lower it a little, since the line is behind', 'Lower it and not tell anyone', 'Switch the detector off and inspect by eye'],
          right: 0,
          why: 'Sensitivity is part of the critical limit. Lowering it to avoid rejects turns the safety check off. Settings change only through a documented, approved process.',
        },
      },
      {
        say: 'Now the paper. A deviation record is what an auditor reads a year later. It has to stand on its own, so write it so that a stranger could act on it.',
        board: {
          title: 'A deviation record',
          lines: [
            'What failed, when and who found it',
            'Product and lot, and how much is held',
            'What you did, step by step',
            'Cause, if known, and what stops it recurring',
            'Disposition of the product, and who signed',
          ],
        },
      },
      {
        code: {
          title: 'Write the deviation record',
          kind: 'write',
          prompt: 'Write the record for the 10:00 AM failure on line 2: what failed, how much is held, what you did, and the next steps. Fix the draft below.',
          starter: 'Detector broke. Held some product. Fixed it.',
          tests: [
            { name: 'Says what failed: the stainless steel test piece', uses: 'stainless', flags: 'i' },
            { name: 'Gives the times: 8:00 and 10:00', uses: '8:00.*10:00|10:00.*8:00', flags: 'i' },
            { name: 'Gives the amount held: 240 cases', uses: '240' },
            { name: 'Says the product was held', uses: 'held|hold|on hold', flags: 'i' },
            { name: 'Says what was done to the detector: repair or recheck', uses: 'repair|recalibrat|retest|re-test|recheck', flags: 'i' },
            { name: 'Says who decides on release: QA', uses: '\\bQA\\b|quality', flags: 'i' },
            { name: 'Is 50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Start with the facts: the time, line 2, the stainless test piece, no reject.',
            'Then the amount held, 240 cases, and the two times that frame it.',
            'End with the actions and the decision: maintenance repaired it, all three pieces passed, held product is rerun, and QA decides on release.',
          ],
          solution: 'At 10:00 AM on line 2 the metal detector failed to reject the stainless steel test piece in two runs. The last passing check was 8:00 AM, so 240 cases made between 8:00 and 10:00 were placed on hold. The line was stopped and maintenance repaired the detector. All three test pieces then passed. The held product will be rerun through the detector, and QA will decide on release. Cause under review.',
          review: 'A good record has the time, the line, the failure, the amount held, the actions and who decides release.',
          after: 'That record stands on its own. An auditor can read it and see exactly what happened and what you did.',
        },
      },
      { say: 'Then verification: a supervisor reviews your records. FDA\'s preventive controls rule expects that within seven working days.' },
      { say: 'A near miss is data too. If a check passes but only barely, write that down and ask maintenance to look before it fails.' },
      { say: 'Last, look for the cause. A loose cable? A worn belt? A failure with no cause found will happen again, and the plan should change.' },
      {
        explain: {
          ask: 'Explain in your own words why a failed CCP check holds all product since the last good check, and who decides what happens to it.',
          look: ['last good', 'hold', 'QA', 'released', 'rerun', 'record'],
          model: 'The last passing check is the last time I can prove the line was safe. Everything since is suspect, so I stop and hold it. The product is rerun and checked, and QA, not the line, decides on release. All of it goes in the record.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The metal detector CCP is tested with ferrous, non-ferrous and stainless test pieces at the start, at set intervals, and at the end.',
      'A failed check means stop and hold everything made since the last pass, then fix, recheck and rerun.',
      'Never lower a detector\'s sensitivity to avoid rejects. Settings change only through approved, documented steps.',
      'A deviation record states the failure, the amount held, the actions and who releases. A supervisor reviews it.',
    ],
    words: [
      { term: 'deviation record', means: 'the written account of a missed critical limit and what was done' },
      { term: 'hold tag', means: 'a tag that marks product as not to be used or shipped' },
      { term: 'ferrous', means: 'containing iron, so magnetic' },
      { term: 'disposition', means: 'the decision on held product: release, rework or destroy' },
      { term: 'QA', means: 'quality assurance, the group that checks and releases product' },
    ],
    homework: {
      deed: 'Write a deviation record for a made-up kitchen failure',
      how: '1. Imagine a failure in a kitchen you know: a fridge found warm, a probe that failed its ice-point test, a sanitizer bucket at zero. 2. Write a one-page deviation record with these lines: what failed, when and who found it, what was affected and how much, what was done step by step, the cause, what will stop it happening again, and who decides what happens to the food. 3. Put the times in. 4. Read it as a stranger: could they act on it? Fix what is unclear. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'food301-11',
    title: 'On the job: when the health inspector walks in',
    minutes: 13,
    goals: [
      'Sort a violation as priority, priority foundation or core',
      'Behave during an inspection in a way that is honest and useful',
      'Write a short plan of correction for a violation',
    ],
    steps: [
      {
        say: 'It is 2 PM at the café. A county health inspector walks in with a clipboard and a thermometer. No notice. Today you learn what happens next.',
        board: {
          title: 'FOOD 301 · Lesson 11: The inspector',
          lines: [
            'Inspections are usually unannounced',
            'You are the person in charge: greet her, and go along',
            'She checks food, tools, people, and your records',
            'Then she writes a report that you read and sign',
          ],
        },
      },
      { say: 'Her checks are not a trap. Her job is to stop illness before it starts, and a clean, honest kitchen makes the visit short.' },
      { say: 'Be ready, polite and honest. Greet her by name, offer to walk with her, take notes, and ask questions. An inspector is a source of free advice.' },
      {
        say: 'Papers she may ask for are close at hand: the permit posted for customers, the manager\'s certificate, the logs, and any special HACCP plan.',
        board: {
          title: 'What she may ask to see',
          lines: [
            'Permit on display, and a certified food manager',
            'Temperature, cooling and sanitizer logs',
            'Employee illness policy, and handwashing',
            'A HACCP plan for a special process (check your rules)',
          ],
        },
      },
      { say: 'Special processes, like curing meat, smoking food to preserve it, or vacuum-packing, often need a HACCP plan or approval. Ask your local department.' },
      {
        say: 'Violations are sorted by how directly they affect safety. The Food Code uses three groups. Learn them and a report is easy to read.',
        board: {
          title: 'Three kinds of violation',
          lines: [
            'Priority (P): directly prevents or removes a hazard',
            '   like cooking, cooling, hot and cold holding, sanitizing',
            'Priority foundation (Pf): supports a priority item',
            '   like tools, training, records, written plans',
            'Core (C): general cleanliness and upkeep',
          ],
        },
      },
      {
        lab: {
          title: 'Walk the line with the inspector',
          at: 1,
          intro: 'Come to the canning bench. We have set the kitchen up as the inspector finds it at 2 PM. Name each finding as she would.',
          steps: [
            {
              do: 'Probe the chicken on the steam table',
              see: 'The chicken reads 128°F. Hot food must be held at 135°F or above.',
            },
            {
              do: 'Name the category',
              ask: 'Hot food held at 128°F. Which kind of violation is that?',
              replies: ['Priority: it directly affects growth of germs', 'Core: it is a small upkeep matter', 'Priority foundation: it is about a missing record'],
              right: 0,
              why: 'Hot holding is a direct control on germ growth, so it is a priority item. Priority foundation items support controls with tools, training or records. Core items are general upkeep.',
            },
            {
              do: 'Test the sanitizer bucket',
              see: 'There are no test strips on the shelf. The bucket might be fine, but nobody can prove it.',
            },
            {
              do: 'Name the category',
              ask: 'A sanitizer bucket and no test strips to check it. Which kind of violation?',
              replies: ['Priority: the sanitizer itself is a hazard', 'Priority foundation: the strips are the tool that supports a priority control', 'Core: strips are optional'],
              right: 1,
              why: 'Test strips are the tool that lets you verify sanitizing, which is itself a priority control. A missing tool or record that supports a priority item is a priority foundation violation.',
            },
            {
              do: 'Fix what you can on the spot',
              see: 'You reheat the chicken to 165°F and hold it above 135°F. You borrow strips from the café next door. The inspector notes both as corrected on site.',
            },
          ],
          record: 'In your own words: what does "corrected on site" mean, and why does it matter?',
          after: 'Good. Fixing a problem while the inspector watches does not erase it, but it shows that you take it seriously.',
        },
      },
      {
        check: {
          ask: 'Which of these is most likely to be marked as a core item?',
          replies: ['Raw chicken stored over ready-to-eat lettuce', 'A burned-out light bulb over the storage shelf', 'Cold soup held at 52°F', 'Cooked rice with no cooling record'],
          right: 1,
          why: 'A bulb is general upkeep. Raw over ready-to-eat and cold soup at 52°F are direct hazard controls, so priority. A missing cooling record supports a priority control, so priority foundation.',
        },
      },
      { say: 'Some findings are more than a note. An imminent health hazard, like a sewage backup, a fire or a long loss of water, can close a place on the spot.' },
      {
        check: {
          ask: 'Sewage is backing up through a floor drain in the kitchen. What does the inspector most likely require?',
          replies: ['A note on the report and a re-check next month', 'That you wipe the floor and carry on', 'That you stop food service until the problem is fixed and she approves reopening', 'Nothing, since drains are not food'],
          right: 2,
          why: 'Sewage backup is a classic imminent health hazard. Operations stop until it is fixed and the inspector says you may reopen. Your own safety call can be to stop before she arrives.',
        },
      },
      { say: 'She may take a temperature, swab a surface or ask a cook how he cools soup. Answer simply, in your own words, and show the log if there is one.' },
      { say: 'Never hide a problem, change a log before she reads it, or argue about what you both see. If you disagree, say so politely and ask about the rule.' },
      {
        say: 'After the walk, the report. You will be asked to sign it. Signing means you got it, not that you agree. If you want to appeal, ask how.',
        board: {
          title: 'After the inspection',
          lines: [
            'Read every line. Ask about any you do not understand',
            'Fix what can be fixed now; note what you did',
            'Write a plan of correction for the rest, with dates',
            'Follow up, and check that it holds a month later',
          ],
        },
      },
      {
        code: {
          title: 'Write a plan of correction',
          kind: 'write',
          prompt: 'The inspector found raw chicken stored above lettuce in the walk-in. Write a short plan of correction: what you did, why it happened, and how you will prevent it.',
          starter: 'We fixed it. It will not happen again.',
          tests: [
            { name: 'Names the violation: raw chicken stored above lettuce', uses: 'chicken', flags: 'i' },
            { name: 'Says it was corrected: moved, fixed or re-shelved', uses: 'moved|corrected|re-?shelved|rearranged', flags: 'i' },
            { name: 'Gives a cause or reason it happened', uses: 'because|cause|reason|happened', flags: 'i' },
            { name: 'Includes training or retraining', uses: 'train', flags: 'i' },
            { name: 'Says how often it will be checked', uses: '(every|each|daily|weekly)', flags: 'i' },
            { name: 'Does not blame or argue', lacks: 'not our fault|unfair|exaggerat|ridiculous', flags: 'i' },
            { name: 'Is 50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Start with what you did right away: the chicken was moved to the bottom shelf during the inspection.',
            'Say why it happened: for example, a delivery was shelved in a hurry and the shelf guide was not followed.',
            'End with prevention: retrain the staff, post a shelf-order chart, and have the manager check the walk-in each day.',
          ],
          solution: 'The raw chicken was moved to the bottom shelf, below all ready-to-eat food, while the inspector was on site. It happened because a delivery was put away in a hurry and the shelf order chart was not followed. We retrained all staff on storage order this week and posted a chart on the walk-in door. The manager will check shelf order every day and record it on the opening log. We will review the log monthly.',
          review: 'A good plan says what was done, the cause, the prevention and who checks it and how often, without blame.',
          after: 'That plan has a fix, a cause, a prevention and a check. That is what an inspector wants to read.',
        },
      },
      { say: 'Most places publish inspection results. Customers can read them, so a report is also a mirror of how a place works day to day.' },
      { say: 'The best habit is a self-inspection. Walk your own place every week with the same checklist the inspector uses. Then her visit is nothing new.' },
      {
        note: {
          prompt: 'Write the three questions you would ask the inspector at the end of a visit.',
          example: 'Which of these is the most urgent? How should I word my plan of correction? When will you come back?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Inspectors are usually unannounced. Greet her, walk along, take notes, ask questions, and never hide anything.',
      'Priority items directly control hazards. Priority foundation items support them. Core items are general upkeep.',
      'Fix what you can on the spot; it is noted as corrected on site. An imminent health hazard stops service.',
      'A plan of correction states the fix, the cause, the prevention, and who checks it and how often.',
    ],
    words: [
      { term: 'priority item', means: 'a Food Code item that directly prevents or removes a hazard' },
      { term: 'priority foundation', means: 'an item that supports a priority control, like a tool or a record' },
      { term: 'core item', means: 'a general cleanliness or upkeep item' },
      { term: 'plan of correction', means: 'a written plan for fixing a violation and preventing it' },
      { term: 'imminent health hazard', means: 'a danger that may require stopping service at once' },
    ],
    homework: {
      deed: 'Do a ten-point self-inspection of your kitchen and fix one item',
      how: '1. Write ten checks for your own kitchen: fridge at 40°F or colder, raw meat on the bottom shelf, a hand-washing sink with soap, clean cutting boards, no food left out over two hours, leftovers labeled with a date, and so on. 2. Walk the kitchen and mark each pass or fail, as an inspector would. 3. Pick one failure and fix it. 4. Write what you found and what you fixed. Optional: many county health departments post real inspection reports online; find one for a place you know and read the violations.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'food301-12',
    title: 'On the job: suppliers, a complaint and the recall call',
    minutes: 14,
    goals: [
      'Score a supplier against a standard',
      'Trace a complaint to a lot and decide how far it reaches',
      'Reply to a customer with care and without blame',
    ],
    steps: [
      {
        say: 'Last case. You work in quality at a cookie plant. Food safety starts before your door, with the people who sell you flour, nuts and chocolate.',
        board: {
          title: 'FOOD 301 · Lesson 12: A complaint arrives',
          lines: [
            'Your case: a cookie plant, and a customer email',
            'First, the front door: approved suppliers',
            'Then the complaint log, and the trace to a lot',
            'Then the decision, and the reply to the customer',
          ],
        },
      },
      { say: 'A supplier program has three parts: approving a supplier, checking what arrives, and scoring them over time. Each leaves a record.' },
      {
        say: 'Receiving is where you check what came. Look at the truck, the temperature, the seals and the paperwork, and reject what does not fit.',
        board: {
          title: 'Receiving check',
          lines: [
            'Clean truck, sealed doors, no pests or damage',
            'Cold foods at 41°F or colder, frozen foods frozen solid',
            'Lot codes and dates on the cases match the paperwork',
            'Certificates from the supplier on file',
            'Reject, tag and log anything that fails',
          ],
        },
      },
      {
        solve: {
          title: 'The supplier scorecard',
          prompt: 'Last quarter a supplier made 40 deliveries. 34 arrived on time, sealed and at the right temperature. What percent of deliveries met the standard?',
          answer: 85,
          tolerance: 0.1,
          unit: '%',
          hints: ['Percent meeting the standard = deliveries that met it ÷ all deliveries.', '34 ÷ 40, then multiply by 100.'],
          solution: '34 ÷ 40 = 0.85, so 85%. If your plant requires 95%, this supplier is below it. A typical response is a written corrective action request and closer checks.',
          after: 'Eighty-five percent looks fine until you remember what the other 15 percent means.',
        },
      },
      { say: 'Most complaints are not dangerous: a stale cracker, a broken box. But you treat each one as a possible clue until a record says otherwise.' },
      { say: 'Now the email. Maria bought a box of your oatmeal cookies. She found a hard blue piece of plastic in one and sent a photo. The lot code is on the box.' },
      { say: 'The log comes first. Every complaint gets a spreadsheet row: date, product, lot, what was found, who called, and what was done. Even a dull one.' },
      {
        lab: {
          title: 'Trace the complaint to a lot',
          at: 0,
          intro: 'Come to the demonstration table. Maria\'s box says lot 2412B. We have the production records and the plant\'s tool list open.',
          steps: [
            {
              do: 'Read the production record for lot 2412B',
              see: 'Lot 2412B ran on Tuesday on line 1: 4,800 boxes. Every metal detector check passed that day. A detector does not reliably find plastic.',
            },
            {
              do: 'Check the tool list for line 1',
              see: 'The blue dough scraper has a corner missing, noted at the end of the shift on Tuesday. The piece is the same shade of blue as Maria\'s.',
            },
            {
              do: 'Decide how far it reaches',
              ask: 'The scraper broke at some point on Tuesday. Which product should you treat as at risk?',
              replies: ['Everything made on line 1 since the scraper was last known to be whole', 'Only the box Maria opened', 'Only lot 2412B, and no other lot'],
              right: 0,
              why: 'You do not know when the corner broke. The honest scope is every lot made since the last time the scraper was checked whole, which may include more than one lot.',
            },
            {
              do: 'Find where it went',
              see: 'The affected lots shipped to two distributors and are in 310 stores. You phone the distributors, put the unsold stock on hold, and open a recall team meeting.',
            },
          ],
          record: 'In your own words: why did you widen the scope beyond the one lot?',
          after: 'Right. A complaint is a clue about a process, not just about one box. The trace tells you how far the clue reaches.',
        },
      },
      { say: 'Your plant keeps a written recall plan, with names and phone numbers. Having it before the bad day is what makes the bad day manageable.' },
      {
        say: 'Deciding on a recall is a team call, not one person\'s. It weighs the health risk, how far the product went, and what regulators need to know.',
        board: {
          title: 'The recall call',
          lines: [
            'Health hazard: how likely and how serious?',
            'Scope: which lots, which customers, how much is left?',
            'Tell FDA and customers; use the recall plan on file',
            'Check effectiveness: did the stock actually come back?',
          ],
        },
      },
      { say: 'Under FDA\'s Reportable Food Registry, a registered facility must report within 24 hours when a food may cause serious harm or death.' },
      {
        check: {
          ask: 'Maria says she will throw out the plastic piece and the box. What do you say?',
          replies: ['Fine, that is the safest thing to do', 'Please send us only the photo', 'Ask her to eat another cookie to be sure', 'Please keep both, the piece and the box with its lot code, so we can look at them'],
          right: 3,
          why: 'The piece and the box with its lot code are the evidence. Without them, the trace and the cause are guesswork. Ask her to keep both and offer to collect them.',
        },
      },
      {
        say: 'Replies to customers follow a pattern. Warm first, then useful, and never defensive.',
        board: {
          title: 'Replying to a complaint',
          lines: [
            'Say sorry for what happened to them',
            'Ask them to keep the item and the package',
            'Say what you will do next, and when',
            'Offer a refund or replacement; never blame them',
          ],
        },
      },
      { say: 'Now the reply to Maria. A good reply is warm, specific, honest and short. It says sorry, says what happens next, and never blames her.' },
      {
        code: {
          title: 'Write to the customer',
          kind: 'write',
          prompt: 'Write a short reply to Maria. Say you are sorry, ask her to keep the piece and the box, say what you will do next, and offer a refund.',
          starter: 'Thanks for the email. We will look into it.',
          tests: [
            { name: 'Says sorry', uses: 'sorry|apolog', flags: 'i' },
            { name: 'Asks her to keep the piece and box', uses: 'keep|save', flags: 'i' },
            { name: 'Mentions the lot code', uses: 'lot|code', flags: 'i' },
            { name: 'Offers a refund or replacement', uses: 'refund|replace|reimburse', flags: 'i' },
            { name: 'Says what happens next, for example a call', uses: 'call|contact|collect|pick up|follow', flags: 'i' },
            { name: 'Does not blame the customer', lacks: 'your fault|not our|probably nothing|no way', flags: 'i' },
            { name: 'Is 60 to 130 words', words: [60, 130] },
          ],
          hints: [
            'Open with a sorry that is about her experience.',
            'Ask her to keep the plastic piece, the box and its lot code, and say you will arrange to collect them.',
            'Say what you will do: a call within a day, a refund, and a promise to tell her what you find.',
          ],
          solution: 'Dear Maria, I am so sorry you found plastic in your cookie. That should never happen, and I am glad you told us. Please keep the piece and the box with its lot code on it, and do not eat any more from that box. We will arrange to collect both. I will call you tomorrow to hear more, and we will refund the box in full. We are checking our line now, and I will let you know what we find.',
          review: 'A good reply is warm and specific, asks for the evidence, says what happens next and never blames the customer.',
          after: 'That reply is kind and useful. Maria feels heard, and you have the evidence you need.',
        },
      },
      { say: 'Trends matter. Three complaints about plastic in a month is a signal even if each one alone looks small. The log lets you see the pattern.' },
      { say: 'Last, close the loop. Record the cause, replace the scraper with a detectable one, check other tools, and write the summary in the complaint log.' },
      {
        check: {
          ask: 'After this, which change best prevents a repeat?',
          replies: ['Tell staff to be more careful', 'Switch to detectable blue tools, check them at every shift start and end, and log it', 'Stop complaint emails going to quality', 'Add a warning on the box'],
          right: 1,
          why: 'A preventive change must be concrete and checkable: tools that metal or X-ray can find, a check at each shift and a record. "Be more careful" is not a control.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how one customer complaint can lead to checking more than one lot.',
          look: ['lot', 'trace', 'cause', 'scope', 'hold', 'records'],
          model: 'A complaint points to one box. I trace its lot code to the production record and the tools used, then ask when the problem could have begun. Every lot made since then is at risk, so I hold stock, widen the scope and decide on a recall with the team.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A supplier program approves suppliers, checks each delivery at receiving, and scores them over time.',
      'Log every complaint. Trace its lot code to production records and tools, and ask when the problem began.',
      'Scope a recall by when the problem could have started, not just the one box. A team makes the call.',
      'Reply to a customer warmly: sorry, keep the evidence, what happens next, a refund, and no blame.',
    ],
    words: [
      { term: 'receiving', means: 'checking what a supplier delivers before accepting it' },
      { term: 'scorecard', means: 'a record of how well a supplier meets the standard over time' },
      { term: 'complaint log', means: 'a record of each customer complaint and what was done' },
      { term: 'scope', means: 'which lots, customers and amounts a recall must reach' },
      { term: 'effectiveness check', means: 'confirming that recalled product was actually found and removed' },
    ],
    homework: {
      deed: 'Run a mock recall drill on five items in your pantry',
      how: '1. Pick five packaged foods you own. 2. Set a timer, and for each one find the brand, product name, size, and the lot code or best-by date on the package. Write them in a table. 3. Stop the timer: how long did it take? Which codes were hard to find? 4. Write two sentences you would send a housemate if one of the five were recalled. 5. Compare one item to a current recall page; do not eat it if it matches. Save the table.',
      link: 'https://www.fsis.usda.gov/recalls',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'food301-13',
    title: 'Your project: plan a food safety plan for a dish you make',
    minutes: 14,
    goals: [
      'Choose a dish and draw its flow diagram',
      'Pick the CCPs and set home limits with real numbers',
      'Lay out the one-page plan and a blank log to fill in',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and it is yours to keep: a one-page food safety plan for a dish you really cook, with a week of real logs behind it.',
        board: {
          title: 'FOOD 301 · Lesson 13: Plan it',
          lines: [
            'The project: a HACCP-style plan for one batch-cooked dish',
            '13 Plan it    14 Cook it and log it',
            '15 Check it and improve it    16 Finish and show it',
            'Each lesson\'s homework is that step, done in real life',
          ],
        },
      },
      { say: 'It is the same method a plant uses, shrunk to a kitchen counter. Employers like to hear that you have done it, not only read about it.' },
      {
        say: 'First choose the dish. You want something you cook in a batch, cool, store and reheat. That is where the interesting hazards live.',
        board: {
          title: 'Good dishes for this project',
          lines: [
            'Chili, soup, stew, or a pot of beans',
            'Chicken and rice, a pasta bake, or a curry',
            'Cooked and then kept: that is the point',
            'Avoid: home canning, fermenting, raw eggs, raw fish',
          ],
        },
      },
      { say: 'Why avoid those? Home canning and fermenting carry hazards that need training and tested recipes. This project uses ordinary cooking.' },
      { say: 'Pick a dish you can cook twice in one week. Lesson 15 asks you to run it again with one change, so leftovers you will actually eat help.' },
      { say: 'Next, the flow diagram you drew in lesson 6, only for your dish. Every step from the shop to the leftovers, in boxes, in order.' },
      {
        say: 'Then a hazard table. For each step, ask what could go wrong and write one line. Four columns are enough for a home plan.',
        board: {
          title: 'The hazard table',
          lines: [
            'Step: for example, raw chicken from the fridge',
            'Hazard: germs on the raw meat, cross-contact with a board',
            'Control: a separate board, cook to 165°F',
            'CCP? Yes if one miss could make someone ill',
          ],
        },
      },
      { say: 'Keep the table short. Seven or eight rows will do. A short table you use beats a long one you never read.' },
      { say: 'Most batch dishes land on four CCPs: cooking, cooling, storing, and reheating. Everything else stays a basic habit, like washing hands.' },
      {
        say: 'Each CCP needs a number you can measure in a home kitchen. Use official home advice. Here are the usual ones for a batch dish.',
        board: {
          title: 'Home limits (USDA advice)',
          lines: [
            'Cook: chicken and leftovers 165°F; ground meat 160°F',
            'Cool: refrigerate within 2 hours, in shallow containers',
            'Store: fridge at 40°F or colder; eat within 3 to 4 days',
            'Reheat leftovers to 165°F, measured in the middle',
          ],
        },
      },
      { say: 'These home numbers differ a little from the restaurant Food Code in class. At home we follow USDA advice. A café or plant follows its own code.' },
      {
        lab: {
          title: 'Build the plan for chicken and rice soup',
          at: 0,
          intro: 'Come to the demonstration table. We will build a sample plan for chicken and rice soup. You will build your own the same way.',
          steps: [
            {
              do: 'Read the sample flow diagram',
              see: 'Buy chicken, store raw chicken, cook the soup, cool it, store it in the fridge, reheat a portion, eat. Seven boxes, in order.',
            },
            {
              do: 'Choose the CCPs',
              ask: 'Which set of steps is the best list of CCPs for this soup?',
              replies: ['Cook, cool, store and reheat', 'Buying the chicken and washing the pot', 'All seven steps', 'Only cooking'],
              right: 0,
              why: 'Those four are the steps where one miss can make someone ill: undercooking, slow cooling, wrong storage, or weak reheating. The rest are basic habits, not CCPs.',
            },
            {
              do: 'Set the cooling limit',
              ask: 'What is the best way to write the cooling limit for a home cook?',
              replies: ['Cool it fast', 'In containers 2 inches deep or less, in the fridge within 2 hours of cooking', 'When it stops steaming', 'Overnight, covered, on the counter'],
              right: 1,
              why: 'A shallow container cools quickly, and the 2-hour limit is a number you can check against the clock. "Fast" and "steaming" cannot be measured, and the counter is the danger zone.',
            },
            {
              do: 'Open the blank log',
              see: 'The log has columns: date, step, time, temperature, limit, initials, action. One row for each reading of each CCP.',
            },
          ],
          record: 'In your own words: which step of your own dish do you think is the riskiest, and why?',
          after: 'Good. That is a plan: a diagram, a hazard line for each step, four CCPs with numbers, and a log.',
        },
      },
      {
        check: {
          ask: 'You plan "reheat leftovers until hot." What is wrong with that as a critical limit?',
          replies: ['It has no number, so you cannot tell if it was met', 'Nothing: hot is hot', 'It should say to microwave only', 'Leftovers should never be reheated'],
          right: 0,
          why: 'A limit must be measurable. "Hot" depends on the person. Writing "165°F in the middle, measured with a probe" lets anyone check it.',
        },
      },
      {
        solve: {
          title: 'The cooling deadlines at home',
          prompt: 'Your pot of chili reaches 135°F at 6:45 PM when you turn the heat off. By what clock time should it be at 70°F or lower? Type it like 9:30 PM.',
          answer: '8:45 PM',
          accept: ['8:45PM', '8:45 p.m.', '20:45', '8:45'],
          hints: ['Stage one allows 2 hours.', 'Add 2 hours to 6:45 PM.'],
          solution: 'Stage 1 is 2 hours: 6:45 PM + 2 hr = 8:45 PM at 70°F or lower. Stage 2 gives 4 more hours: by 12:45 AM at 41°F or lower. At home, most people aim to have it in the fridge, divided, by the end of stage one.',
          after: 'Write both times on your log before you start. Then the clock watches for you.',
        },
      },
      {
        check: {
          ask: 'Where does the first reading of your plan go on the log?',
          replies: ['At the end, when the dish is eaten', 'Only if something goes wrong', 'When it reaches temperature on the stove: time, number and initials', 'On the label of the leftovers'],
          right: 2,
          why: 'A log is written as you measure. Each CCP reading gets its time, number and initials at that moment. Missing the limit also gets a line, with the action you took.',
        },
      },
      {
        code: {
          title: 'Write your project statement',
          kind: 'write',
          prompt: 'Write your project statement: which dish, which four CCPs, and the numbers you will check. Replace the vague draft below with your own.',
          starter: 'I will make a plan to keep my food safe.',
          tests: [
            { name: 'Names a dish', uses: 'chili|soup|stew|chicken|rice|beans|curry|pasta|dish', flags: 'i' },
            { name: 'Names the cooking temperature: 165°F or 160°F', uses: '16[05]\\s*°?\\s*F' },
            { name: 'Mentions cooling with a time limit', uses: '2 hours|two hours', flags: 'i' },
            { name: 'Mentions the fridge temperature', uses: '4[01]\\s*°?\\s*F' },
            { name: 'Says the plan will be logged', uses: '\\blog', flags: 'i' },
            { name: 'Is 40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the dish: "I will write a food safety plan for my turkey chili."',
            'Then the four CCPs with a number each: cook to 165°F, cool within 2 hours in shallow containers, store at 40°F or colder, reheat to 165°F.',
            'End with the proof: you will probe each step and write it in a log for a week.',
          ],
          solution: 'I will write a one-page food safety plan for my turkey chili. It has four CCPs. I will cook it to 165°F, measured in the middle. I will cool it in shallow containers and get it in the fridge within 2 hours. I will store it at 40°F or colder and eat it within 3 to 4 days. I will reheat leftovers to 165°F. I will probe each step with a calibrated thermometer and write every reading in a log.',
          review: 'A good statement names the dish, the four CCPs with measurable limits, and the proof: the probe and the log.',
          after: 'That is your project in one paragraph. Everything else this unit is doing it, checking it and showing it.',
        },
      },
      { say: 'Gather your kit before lesson 14: a probe thermometer, ice, shallow containers, tape and a pen for labels, and your log.' },
      {
        note: {
          prompt: 'Name your dish and write the four CCPs of your plan in your own words, each with its number.',
          example: 'Turkey chili. Cook to 165°F. Cool in shallow tubs within 2 hours. Store at 40°F or colder. Reheat to 165°F.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Choose a dish you cook in a batch and keep, like chili or soup. Avoid canning, fermenting and raw foods.',
      'A flow diagram, a hazard table and four CCPs (cook, cool, store, reheat) make a plan.',
      'Every CCP needs a number you can measure at home, from USDA advice, and a log row for each reading.',
      'Write your project statement: the dish, the four CCPs, the numbers, and the proof.',
    ],
    words: [
      { term: 'project statement', means: 'a short paragraph saying what you will do and how you will prove it' },
      { term: 'hazard table', means: 'a list of each step, its hazard and its control' },
      { term: 'home limit', means: 'a measurable limit taken from official home food safety advice' },
      { term: 'log row', means: 'one recorded reading, with time, number, limit and initials' },
    ],
    homework: {
      deed: 'Choose your dish and make the plan sheet: diagram, hazards, CCPs, log',
      how: '1. Choose a batch dish you will really cook this week. 2. On one page, draw the flow diagram from shop to leftovers. 3. Make a hazard table with four columns: step, hazard, control, CCP yes or no. 4. Write four CCPs, each with a number (cook, cool, store, reheat) taken from USDA home advice. 5. Make a blank log with columns: date, step, time, temperature, limit, initials, action. 6. Write your project statement at the top. Keep it; it is your project.',
      link: 'https://www.foodsafety.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'food301-14',
    title: 'Your project: cook it, cool it and log it',
    minutes: 14,
    goals: [
      'Cook, cool and store a batch while taking real temperature readings',
      'Check your cooling pace and fix it before the deadline',
      'Keep a log you would be glad to show an inspector',
    ],
    steps: [
      {
        say: 'Today the plan meets the stove. You cook your dish, probe it at every CCP, and write each reading as you take it.',
        board: {
          title: 'FOOD 301 · Lesson 14: Do it',
          lines: [
            'Kit: probe thermometer, ice, shallow containers, labels',
            'Check the probe in ice water first',
            'Read at every CCP; write time, number, initials',
            'A miss is not failure: write it, then fix it',
          ],
        },
      },
      { say: 'Set up before you light the stove. A clean counter, a clean board for raw meat only, a clean one for everything else, soap, a towel and your log open.' },
      { say: 'Wash your hands with soap for 20 seconds before you start, and again after touching raw meat. Keep a timer or the clock where you can see it.' },
      { say: 'Calibrate the probe first, in ice water, as you did in lesson 5. Write the reading on the log. If it is off, fix it or use another probe.' },
      {
        say: 'Cooking is your first CCP. Probe at the end of cooking, in the thickest part or the center of the pot, and wait for the number to settle.',
        board: {
          title: 'CCP 1: cook',
          lines: [
            'Probe the center, away from the pot wall',
            'Poultry, leftovers: 165°F. Ground meat: 160°F',
            'Wait for the number to settle, then log it',
            'Below the limit: keep cooking, probe again',
          ],
        },
      },
      {
        lab: {
          title: 'A dry run with the chili',
          at: 1,
          intro: 'Come to the canning bench. Joon has a pot of chili off the heat at 190°F and a log sheet. He is taking you through the cooling step.',
          steps: [
            {
              do: 'Probe the center of the pot and log it',
              see: 'The center reads 190°F, well above the limit of 160°F for ground beef. Joon writes the time, 6:30, the reading and his initials.',
            },
            {
              do: 'Choose how to cool it',
              ask: 'Which way will cool this big pot fastest and safest?',
              replies: ['Ladle it into shallow pans and set them in ice water, stirring now and then', 'Put the lid on the whole pot and place it in the fridge', 'Leave the pot on the counter overnight', 'Pour it into one deep bucket'],
              right: 0,
              why: 'Shallow pans give heat more surface to leave. A lidded deep pot in the fridge can stay warm in the middle for hours, and the counter is the danger zone. Stir to even it out.',
            },
            {
              do: 'Probe again after one hour',
              see: 'At 7:45 the chili reads 95°F: 135°F at 6:45 has dropped 40 degrees in one hour. The first deadline, 70°F by 8:45, is the next test.',
            },
            {
              do: 'Predict the pace',
              ask: 'It dropped 40 degrees in an hour. Will it reach 70°F by 8:45 at this pace?',
              replies: ['Yes: another 40 degrees by 8:45 puts it near 55°F', 'No: it will stop cooling', 'Impossible to tell'],
              right: 0,
              why: 'At 40 degrees an hour, it is near 70°F within about 40 more minutes, well before 8:45. You can extrapolate from two readings to see if you are on track.',
            },
          ],
          record: 'In your own words: how will you cool your own dish, and what will you probe?',
          after: 'Good. Pace is something you can check while it is happening, not only afterward.',
        },
      },
      {
        say: 'You can work out your own pace from any two readings. A pace check halfway through gives time to change course if you are late.',
        board: {
          title: 'Check your cooling pace',
          lines: [
            'Pace = degrees lost ÷ hours between two readings',
            'Time to 70°F = (temperature now minus 70) ÷ pace',
            'Too slow? Split into more pans, add ice, stir more',
            'Write the new method on the log, with the time',
          ],
        },
      },
      {
        solve: {
          title: 'Will it make the deadline?',
          prompt: 'Your chili was 135°F at 6:45 PM and is 95°F one hour later. At that pace, about how many minutes after 6:45 PM does it reach 70°F? (Round to the nearest minute.)',
          answer: 98,
          tolerance: 2,
          unit: 'minutes',
          hints: ['The pace is 40°F an hour. How far is 135°F from 70°F?', 'The drop needed is 65°F. Divide 65 by 40 for hours, then times 60 for minutes.'],
          solution: 'Pace = 135 − 95 = 40°F in 1 hour. Drop needed = 135 − 70 = 65°F. 65 ÷ 40 = 1.625 hours, about 98 minutes. That is before the 120-minute deadline, so you are on track. In practice, cooling slows as food nears room temperature, so keep checking.',
          after: 'Ninety-eight minutes is under two hours, with a margin. Real cooling slows down, so check again.',
        },
      },
      { say: 'If your dish starts from frozen meat, thaw it in the fridge, in cold water changed every 30 minutes, or in the microwave. Never on the counter.' },
      { say: 'Next the storing step. Put cooled food in shallow containers with lids and put them in the fridge. Label each with the dish and the date it was made.' },
      {
        check: {
          ask: 'A pot of hot chili is 135°F. A friend says to put the whole lidded pot straight into the fridge. What is the problem?',
          replies: ['The fridge will break', 'The center stays warm for hours, and the pot warms the other food', 'Chili cannot be refrigerated', 'Nothing, the fridge cools food quickly'],
          right: 1,
          why: 'A big, deep, lidded pot holds its heat in the middle. Divide hot food into shallow containers and cool it quickly, then store it. A fridge is built to keep cold, not to cool a big hot mass.',
        },
      },
      { say: 'Reheating is your fourth CCP. Take one portion, heat it in a pot or microwave, stir, and probe the middle. Stop when it is 165°F, and write it down.' },
      { say: 'Reheat only the portion you will eat, and only once. Heating and cooling the same food again and again gives germs more chances.' },
      { say: 'In a microwave, stir halfway and let it stand for a minute, because it heats unevenly. Probe in a few places. The coldest spot decides.' },
      {
        say: 'When a limit is missed, the log needs two things beyond the reading: what you did about it, and what happened to the food. Here is an example.',
        board: {
          title: 'A deviation on a home log',
          lines: [
            'Reading: 82°F at 8:45 PM. Limit: 70°F by 8:45 PM',
            'Action: moved to shallow pans on ice at 8:50',
            'Food: reheated to 165°F, recooled; reached 41°F at 11:30',
            'Initials and time, written then, not later',
          ],
        },
      },
      {
        check: {
          ask: 'You forgot to probe the pot at the 8:45 deadline and remembered at 10 PM. What goes on the log?',
          replies: ['Nothing, since the time has passed', 'A reading made up to fit 8:45', 'The truth: the check was missed, the reading you took now, and what you did with the food', 'A note that the dish was fine because it looked fine'],
          right: 2,
          why: 'A log records what happened, not what should have. Write that the check was missed, add the reading you took, and decide about the food. An honest miss teaches you; a false entry teaches nothing.',
        },
      },
      {
        note: {
          prompt: 'Write the order you will follow on cooking day, from calibrating the probe to labeling the leftovers, in your own words.',
          example: 'Calibrate probe, cook and probe, divide into shallow pans on ice, check pace, label and fridge, reheat one portion, log all.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Calibrate the probe first, then probe every CCP at the center and write time, number and initials as you go.',
      'Cool in shallow pans on ice, stir, and check your pace. Time to 70°F is the drop needed divided by the pace.',
      'Store in shallow labeled containers with the date, and reheat leftovers to 165°F in the middle.',
      'When you miss a limit, log the miss, the fix and what happened to the food. Never invent a reading.',
    ],
    words: [
      { term: 'pace', means: 'how many degrees a food loses per hour as it cools' },
      { term: 'shallow pan', means: 'a container about 2 inches deep or less, so heat leaves quickly' },
      { term: 'ice bath', means: 'a sink or tub of ice and water used to cool food fast' },
      { term: 'extrapolate', means: 'to use two readings to guess where a trend will go' },
    ],
    homework: {
      deed: 'Cook your dish and log every CCP reading as you take it',
      how: '1. Calibrate your probe in ice water and log it. 2. Cook your dish and probe the center at the end of cooking; log the time, number and initials. 3. Divide it into shallow containers, cool it in an ice bath or the fridge, and probe at 30-minute intervals until it is cold; log each reading. 4. Label containers with the dish and date. 5. The next day, reheat one portion to 165°F, probe the middle and log it. 6. If any limit is missed, write what you did. Keep the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'food301-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Review a log against its limits and spot the misses',
      'Find the cause of a miss with repeated "why" questions',
      'Change one thing, test it, and compare the two runs',
    ],
    steps: [
      {
        say: 'You have a log. Now comes the principle most home cooks skip, and the one plants never skip: verification. Did the plan work? Show me.',
        board: {
          title: 'FOOD 301 · Lesson 15: Check and improve',
          lines: [
            'Verification asks: did the plan work?',
            'Read your log against each limit, line by line',
            'Find the misses and ask why they happened',
            'Change one thing, run again, compare',
          ],
        },
      },
      { say: 'Verification is not monitoring. Monitoring is the probe in the pot. Verification is stepping back later and asking if the whole system holds.' },
      {
        say: 'Three verification checks suit your project. Each takes a few minutes and tells you something different.',
        board: {
          title: 'Three checks for your project',
          lines: [
            'Re-check the probe in ice water: still 32°F?',
            'Read the log: any reading past its limit?',
            'Check the fridge: still 40°F or colder?',
          ],
        },
      },
      { say: 'Review with a calm mind. You are looking for facts, not someone to blame. The person who wrote the log was you, and you wrote it honestly.' },
      {
        say: 'Now read the log the way an auditor would. Go line by line. Put a tick where the reading met the limit and a circle where it did not.',
        board: {
          title: 'A sample log to read',
          lines: [
            '6:45 PM  135°F start     9:05 PM  69°F (due 8:45)',
            '7:45 PM  104°F     9:30 PM  64°F',
            '11:00 PM  44°F (limit 41 by 12:45 AM)',
            'Next day reheat: 158°F (limit 165)',
          ],
        },
      },
      {
        solve: {
          title: 'How late was stage one?',
          prompt: 'The chili was 135°F at 6:45 PM and first read 70°F or lower at 9:05 PM. The limit is 2 hours. How many minutes late was stage one?',
          answer: 20,
          unit: 'minutes',
          hints: ['The deadline was 6:45 PM plus 2 hours.', 'From 8:45 PM to 9:05 PM is how many minutes?'],
          solution: 'Stage one deadline: 6:45 PM + 2 hr = 8:45 PM. It reached 70°F at 9:05 PM, which is 20 minutes late. That is a deviation. The corrective action for a missed stage one is to reheat to 165°F and cool again, or discard.',
          after: 'Twenty minutes late. Small, but it counts, and it tells you what to change.',
        },
      },
      { say: 'Look at stage two in the sample: 44°F at 11:00 PM, with until 12:45 AM to reach 41°F. That is on track, so no miss there. Not every line is a problem.' },
      {
        check: {
          ask: 'The reheat reading was 158°F, and the limit is 165°F. What is the right response?',
          replies: ['Eat it: 158°F is close', 'Throw the whole batch out', 'Write 165°F on the log so it looks right', 'Keep heating, stir, probe again, and eat when it reaches 165°F'],
          right: 3,
          why: 'The corrective action for a reheat under 165°F is simple: keep heating, stir and probe again. It is not a reason to discard, nor to write a false number.',
        },
      },
      { say: 'Many misses come from setup: the wrong container, too much food at once, or a fridge so full that cold air cannot move.' },
      { say: 'Now find the cause of a miss. A helpful method is to ask why, five times if you need. Stop when you reach something you can change.' },
      {
        say: 'Here is the chili that was 20 minutes late, asked through. Notice that each answer moves from the symptom to something you can change.',
        board: {
          title: 'Asking why: the late chili',
          lines: [
            'Why late? The center was still 85°F at the 2-hour mark',
            'Why? The pans were 4 inches deep, not 2',
            'Why? I used the pans I had; one was a roasting pan',
            'Fix: portion into more, shallower containers with ice',
          ],
        },
      },
      { say: 'Notice we did not stop at "I was slow" or "I will be more careful." Those are not controls. A deeper pan is a thing you can change and test.' },
      {
        lab: {
          title: 'Safe and still good to eat',
          at: 2,
          intro: 'Come to the tasting table. Beatriz has two bowls of chili: one fresh, one that was cooled in shallow pans, stored, and reheated to 165°F.',
          steps: [
            {
              do: 'Taste the fresh chili',
              see: 'It is thick, bright and well balanced. This is the standard you are comparing against.',
            },
            {
              do: 'Taste the reheated chili',
              see: 'It is thicker and a bit dull. Some water cooked off and the flavors are flatter. It is safe: the log shows 165°F in the middle.',
            },
            {
              do: 'Choose an improvement',
              ask: 'Which change improves taste and keeps the safety limit?',
              replies: ['Add a splash of water while reheating, stir, and still reach 165°F', 'Serve it at 120°F so it does not dry out', 'Skip reheating and eat it cold from the fridge', 'Reheat it only to 100°F'],
              right: 0,
              why: 'A little water or stock restores the texture, and the dish still reaches 165°F. Serving at 120°F or reheating to 100°F breaks the limit for the sake of taste, which is the wrong trade.',
            },
          ],
          record: 'In your own words: how did you make the dish better without giving up safety?',
          after: 'Good. A food safety plan that ruins the food does not get followed. Aim for both.',
        },
      },
      {
        check: {
          ask: 'You change the pan depth AND the ice bath AND the stirring in your second run. Why is that a weaker test?',
          replies: ['You cannot tell which change made the difference', 'It is not weaker, more changes are better', 'Ice baths do not work', 'Stirring is never useful'],
          right: 0,
          why: 'Change one thing at a time when you can, so you learn which change worked. If you change three and it improves, you do not know what to keep.',
        },
      },
      { say: 'Do not skip the fridge check. A fridge that has drifted to 45°F spoils every plan, however carefully you cooled the food.' },
      { say: 'Your second run is the proof. Same dish, same probe, same log, one change. If the numbers improved, the plan got better, and you can say how much.' },
      {
        code: {
          title: 'Write the improvement',
          kind: 'write',
          prompt: 'Write what you will change after your first run and why, and what you will measure in the second run. Replace the vague draft with your own.',
          starter: 'Next time I will be more careful and do better.',
          tests: [
            { name: 'Names one specific change', uses: 'pan|container|ice|stir|portion|shallow|smaller|split|divide', flags: 'i' },
            { name: 'Gives a cause: because, since or why', uses: 'because|since|reason|cause', flags: 'i' },
            { name: 'Says what will be measured, with a number', uses: '\\d' },
            { name: 'Mentions comparing the two runs', uses: 'compare|second run|run 2|next run|again', flags: 'i' },
            { name: 'Does not rely on "be more careful"', lacks: 'more careful|try harder|do better', flags: 'i' },
            { name: 'Is 40 to 100 words', words: [40, 100] },
          ],
          hints: [
            'Name the one change, for example using shallower containers.',
            'Say why: the center of the pot was still warm at the two-hour mark.',
            'Say what you will measure in run two: the time to reach 70°F, and compare it with run one.',
          ],
          solution: 'In the second run I will change one thing: I will divide the chili into five shallow containers, about 2 inches deep, and put them in an ice bath. I am changing it because the roasting pan I used last time was 4 inches deep and the center was still 85°F at the two-hour mark. I will measure the time to reach 70°F and compare it with the 140 minutes of the first run.',
          review: 'A good answer names one change, its cause from the log, and a number to measure and compare.',
          after: 'That is a testable improvement: one change, one reason and one number.',
        },
      },
      {
        note: {
          prompt: 'Ask why three times about one miss in your own log. Write each question and each answer.',
          example: 'Late? Pan too deep. Why? Only had a big pan. Why? I did not plan containers. Fix: buy shallow tubs.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Verification asks if the plan worked: re-check the probe, read the log against each limit, and check the fridge.',
      'Compute how far a reading missed its limit, for example 20 minutes late, and apply the corrective action.',
      'Ask why until you reach a cause you can change. "Be more careful" is not a control.',
      'Change one thing at a time, run again, and compare. Keep the safety limit when you fix taste.',
    ],
    words: [
      { term: 'verification', means: 'checking that the whole plan worked, not only each reading' },
      { term: 'root cause', means: 'the underlying reason a miss happened, which can be changed' },
      { term: 'five whys', means: 'asking why again and again to move from a symptom to a cause' },
      { term: 'corrective action', means: 'what you do when a limit is missed, to the food and to the process' },
    ],
    homework: {
      deed: 'Review your log, change one thing, and cook the dish a second time',
      how: '1. Re-check your probe in ice water and log it. 2. Read your first log line by line; tick every reading that met its limit and circle each one that did not. 3. For one circled reading, ask why three times and write the answers. 4. Choose one change and write what you will measure. 5. Cook your dish again with that change, probing and logging as before. 6. Compare the two runs in a short table: the numbers that changed. If nothing missed its limit, pick the closest call and improve it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'food301-16',
    title: 'Your project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Pull your plan, logs and comparison into a one-page summary',
      'Describe the project on a résumé and in an interview',
      'Name your next steps for food safety training and work',
    ],
    steps: [
      {
        say: 'You planned it, cooked it, logged it and improved it. Today you finish it, and learn to talk about it so someone who hires or teaches will care.',
        board: {
          title: 'FOOD 301 · Lesson 16: Finish and show',
          lines: [
            'A one-page summary: plan, logs, change, result',
            'A line for your résumé, and a story for an interview',
            'What to learn next: cards, courses, work',
            'Show it to a real person this week',
          ],
        },
      },
      {
        say: 'Your one page has five parts. Keep it to a single sheet so someone can read it in two minutes and see that you know what you are doing.',
        board: {
          title: 'Your one-page summary',
          lines: [
            '1 The dish, and your project statement',
            '2 Flow diagram and the four CCPs, each with its number',
            '3 Your log: a few real rows, including a miss',
            '4 The one change you made, and why',
            '5 The result: run one against run two, in numbers',
          ],
        },
      },
      { say: 'Be honest about what it was: a home kitchen project, not a licensed plant. Saying so plainly makes the rest of your page easier to believe.' },
      { say: 'Include a miss. A log with no misses looks too good to believe. A miss you found, explained and fixed is the best thing on the page.' },
      {
        check: {
          ask: 'Your log shows a cooling step 20 minutes late in run one, and on time in run two. How should you show it?',
          replies: ['Leave out run one, since it was worse', 'Show only run two and say it was always on time', 'Show both runs and explain the change that fixed it', "Change run one's time to match"],
          right: 2,
          why: 'The comparison is the proof. Showing both runs, and the change between them, tells a reader you can find a problem and fix it. Hiding or changing a log is dishonest.',
        },
      },
      { say: 'Ask one person to read your page before anyone else does. In two minutes they will find the parts that confuse a reader, and you will not.' },
      { say: 'Now name it for a résumé. A good line starts with a verb, says what you did, and gives a number. It avoids "responsible for" and "helped with."' },
      {
        say: 'Here is the pattern. Compare the weak line with the strong one, and notice where the numbers are.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: Learned about food safety at home',
            'Strong: Wrote a four-CCP food safety plan for a batch',
            'dish and logged temperatures for two cooking runs,',
            'cutting cooling time from 140 to 95 minutes',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines for your project. Start with a verb, name the plan, and include a number from your own logs. Replace the weak draft.',
          starter: 'Responsible for learning about food safety at home.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^\\s*(wrote|built|created|designed|developed|planned|monitored|logged|tested|improved|cut|reduced)', flags: 'i' },
            { name: 'Names the plan or HACCP', uses: 'HACCP|food safety plan|CCP|critical control', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions logging or temperatures', uses: 'log|temperature|probe|thermometer', flags: 'i' },
            { name: 'Avoids "responsible for" and "helped with"', lacks: 'responsible for|helped with|learned about', flags: 'i' },
            { name: 'Is 20 to 60 words', words: [20, 60] },
          ],
          hints: [
            'Begin with a verb: "Wrote," "Built," or "Developed."',
            'Name what you made: a HACCP-style food safety plan with four CCPs for a batch dish.',
            'Add a number from your logs: temperatures logged, runs, or the minutes you saved.',
          ],
          solution: 'Wrote a HACCP-style food safety plan with four CCPs for a batch dish and logged cooking, cooling and reheating temperatures over two runs. Found a late cooling step through a log review and cut cooling time to 70°F from 140 to 95 minutes by using shallower containers.',
          review: 'A good line opens with a verb, names the plan, shows measured evidence and has no vague phrases.',
          after: 'That line says what you did and proves it with a number. A hiring manager will read it.',
        },
      },
      { say: 'Interviews ask for a story: "Tell me about a time you found and fixed a problem." Your project is a ready answer in four short beats.' },
      {
        say: 'Use situation, task, action, result. It is easy to remember, and it keeps the answer short, under two minutes.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: I cook batches and wanted to be sure they were safe',
            'Task: build and test a plan with limits and logs',
            'Action: probed every CCP, found a late cooling step, changed it',
            'Result: run two cooled in 95 minutes, inside the 2-hour limit',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "What would you do if a cooler read 46°F?" Which answer is strongest?',
          replies: ['I would tell my manager and wait', 'Probe, check the log, move safe food, discard the rest, and report it', 'I would turn the cooler up and keep working', 'I would throw out everything, whatever it was'],
          right: 1,
          why: 'The strongest answer shows a method: probe, check the record, protect the food, discard what cannot be shown safe, and report in writing. It is what you practiced in lesson 9.',
        },
      },
      { say: 'Real credentials open doors. Many places require a food handler card for anyone who works with food, and a certified manager on staff.' },
      {
        say: 'Know the ladder. Each rung is a short course and an exam, and each one is more than a project, because someone else checked you.',
        board: {
          title: 'What to learn next',
          lines: [
            'Food handler card: for food workers (rules vary by state)',
            'Certified food protection manager: for the person in charge',
            'HACCP training: a short course in writing and running plans',
            'Preventive Controls training: for work in a food plant',
            'Then: FOOD 302, and a job or internship in a kitchen or plant',
          ],
        },
      },
      { say: 'Check what your state or county requires, and use an accredited provider. Prices vary, and some employers or health departments offer courses free.' },
      {
        explain: {
          ask: 'Explain in your own words what your project showed, in the four beats: the situation, the task, the action and the result.',
          look: ['situation', 'task', 'action', 'result', 'log', 'cooling'],
          model: 'I wanted my batch cooking to be safe, so I built a four-CCP plan with limits and logs. I probed every step, found cooling that ran 20 minutes late, and fixed it with shallower pans. In run two it reached 70°F in 95 minutes, inside the limit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Finish with a one-page summary: dish, plan, a few real log rows including a miss, the change, and the result in numbers.',
      'A résumé line starts with a verb, names the plan, and gives a number from your own logs.',
      'Tell the interview story in four beats: situation, task, action, result, in under two minutes.',
      'Next steps are a food handler card, a certified manager exam, HACCP training and Preventive Controls training.',
    ],
    words: [
      { term: 'résumé line', means: 'a short, verb-first statement of what you did, with a number' },
      { term: 'STAR story', means: 'an answer in four beats: situation, task, action, result' },
      { term: 'food handler card', means: 'a short certificate for people who work with food, often required by a state or county' },
      { term: 'certified food protection manager', means: 'a person who passed an accredited exam on food safety management' },
    ],
    homework: {
      deed: 'Finish your one-page summary and show it to a real person',
      how: '1. Put your project on a single page with five parts: the dish and project statement, the flow diagram and four CCPs with numbers, a few real log rows (include one miss), the one change you made and why, and the result of run one against run two. 2. Write a résumé line for it, starting with a verb and including a number. 3. Practice the four-beat interview story out loud once. 4. Show the page to a friend, family member or teacher and ask what is unclear. 5. Look up what your state or county requires for a food handler card and write down one course you could take. Keep the page.',
      link: 'https://www.servsafe.com/',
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
  {
    ask: 'A probe thermometer reads 35°F in a well-stirred slurry of ice and water. What is the right step?',
    replies: ['Keep using it, since 3 degrees is close', 'Adjust it to read 32°F, or take it out of use if it cannot be adjusted', 'Use it only for foods over 135°F', 'Write a note on it and keep using it as is'],
    right: 1,
    why: 'Ice water should read 32°F. A probe that is off is adjusted or retired, since even a few degrees can hide a food that is too warm or not cooked enough.',
  },
  {
    ask: 'Soup reaches 135°F at 3:15 PM. Under the two-stage rule, by what time must it be at 41°F or colder?',
    replies: ['5:15 PM', '7:15 PM', '9:15 PM', '3:15 AM'],
    right: 2,
    why: 'Stage one gives 2 hours to 70°F and stage two gives 4 more, six hours in all. 3:15 PM plus 6 hours is 9:15 PM.',
  },
  {
    ask: 'Pre-cut melon cups have no cooking step. Which control is the best CCP for them?',
    replies: ['Cutting the melon into small pieces', 'Rinsing the knife before use', 'Receiving whole melons from a supplier', 'Holding at 41°F or colder, checked with a probe and logged'],
    right: 3,
    why: 'With no kill step, the main control is stopping growth: cold holding at 41°F or below, with a monitor and a record. Washing and clean knives are basic programs under the plan.',
  },
  {
    ask: 'A sanitizer bucket reads 20 ppm on a test strip, and the water is cloudy with crumbs. The label target is 50 to 100 ppm. What now?',
    replies: ['Dump it, wash the bucket and mix a fresh solution to the label strength', 'Add a splash of extra bleach and keep working', 'Leave it, since any sanitizer helps', 'Wipe the counters faster'],
    right: 0,
    why: 'Food soil uses up chlorine, so a dirty, weak bucket gives false comfort. Remake it to the label strength and test it again with a strip.',
  },
  {
    ask: 'For your home chili plan, which is a proper critical limit for the cooling step?',
    replies: ['Cool it down fast', 'In containers about 2 inches deep or less, in the fridge within 2 hours', 'Leave it out until it stops steaming', 'Refrigerate it when you remember'],
    right: 1,
    why: 'A critical limit is measurable. A shallow container and a 2-hour clock can be checked by anyone. The other three are vague or unsafe.',
  },
  {
    ask: 'At a staff lunch, 18 of 24 who ate the taco salad got sick, and 2 of 16 who did not eat it got sick. What is the risk ratio?',
    replies: ['6', '3', '12', '0.17'],
    right: 0,
    why: 'Eaters: 18 ÷ 24 = 75%. Non-eaters: 2 ÷ 16 = 12.5%. 75 ÷ 12.5 = 6. The taco salad eaters were six times as likely to be sick.',
  },
  {
    ask: 'Chili was made on Thursday. Count Thursday as day 1 and allow seven days. On which day must it be discarded or finished?',
    replies: ['Tuesday', 'Thursday of next week', 'Sunday', 'Wednesday'],
    right: 3,
    why: 'Thursday is day 1, Friday 2, Saturday 3, Sunday 4, Monday 5, Tuesday 6, Wednesday 7. The prep day counts as day one.',
  },
  {
    ask: 'A line\'s last passing metal-detector check was 1:00 PM. At 3:00 PM it fails to catch a stainless test piece. What is the first move?',
    replies: ['Recheck at 4:00 PM and keep running', 'Stop the line and hold the product made since 1:00 PM', 'Turn the sensitivity down and rerun the test', 'Hold only the last pallet'],
    right: 1,
    why: 'Safety is proven only back to the last passing check. Everything made since is suspect, so stop and hold it, then fix, recheck and rerun it.',
  },
  {
    ask: 'Which of these would a health inspector most likely mark as a priority violation?',
    replies: ['A burned-out bulb over dry storage', 'A stained ceiling tile in the office', 'Sliced turkey held cold at 50°F', 'A missing sign by the back door'],
    right: 2,
    why: 'Cold holding above 41°F is a direct control on germ growth, so it is a priority item. The others are general upkeep, so core items.',
  },
  {
    ask: 'A customer finds hard plastic in a cookie. Later you find a scraper with a corner broken sometime this shift. How should you set the scope?',
    replies: ['Only the box the customer opened', 'Only the lot code on that box', 'Whatever the customer asks for', 'Every lot made since the scraper was last known to be whole'],
    right: 3,
    why: 'You cannot tell when the corner broke, so the honest scope runs back to the last time the tool was checked whole. That may cover more than one lot.',
  },
];
