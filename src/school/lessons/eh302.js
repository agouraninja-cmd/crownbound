// EH 302 — Water, Air & Waste. Professor Nikos Karamanlis, the Water Room
// (the Commonweal Hall). How drinking water is treated and held to standards, how a
// sample is taken and read, outdoor and indoor air quality, and solid and hazardous
// waste. Its stations: 0 the demonstration table (a jar test; a radon kit; sorting a
// garage), 1 the testing bench (Bettina), 2 the sampling station (Cal: taking a
// sample). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eh302-1',
    title: 'Drinking water: sources, treatment and standards',
    minutes: 14,
    goals: [
      'Put the steps of a treatment plant in order and say what each does',
      'Explain what an MCL is and how it differs from a secondary standard',
      'Calculate how much chlorine a plant needs to feed in a day',
    ],
    steps: [
      {
        say: "Welcome back to the Water Room. We turn to the three things a community shares most, water, air and waste, and we start with the tap.",
        board: {
          title: 'EH 302 · Lesson 1: Drinking water',
          lines: [
            'Source: where the water comes from',
            'Treatment: what the plant does to it',
            'Standards: what the law says it must meet',
            'Today: a glass of water, from rain to tap',
          ],
        },
      },
      { say: 'In the U.S., a tap that runs safe water is a public health success. It is also work, done every hour of every day by people you never meet.' },
      {
        say: 'Water starts as either surface water, from rivers and lakes, or groundwater, from wells. Each has its own troubles.',
        board: {
          title: 'Two kinds of source',
          lines: [
            'surface water: exposed to runoff, animals, spills',
            '  → needs full treatment, every day',
            'groundwater: filtered by soil, usually clearer',
            '  → can carry nitrate, arsenic, radon, bacteria',
          ],
        },
      },
      { say: 'Rain on a river picks up soil, bacteria and fertilizer. Rain that soaks into the ground is cleaned some by the soil, but it can pick up minerals too.' },
      {
        say: 'A surface-water plant treats it in steps, called a treatment train. Memorize the order.',
        board: {
          title: 'The treatment train',
          lines: [
            '1. Coagulation: add alum so particles clump',
            '2. Flocculation: slow stirring grows the clumps (floc)',
            '3. Sedimentation: the floc settles out',
            '4. Filtration: sand and gravel catch what is left',
            '5. Disinfection: chlorine kills germs',
          ],
        },
      },
      { say: 'Tiny particles in water carry the same electric charge, so they repel each other and stay cloudy. Alum, aluminum sulfate, cancels that charge.' },
      {
        check: {
          ask: 'A plant skips coagulation and flocculation and sends cloudy water straight to the filters. What most likely happens?',
          replies: ['The filters clog quickly and let fine particles through', 'The chlorine works better on cloudy water', 'Nothing, since filters remove everything anyway'],
          right: 0,
          why: 'Without clumping, fine particles stay tiny. They slip through or clog the sand. The earlier steps do the heavy lifting so the filters can finish the job.',
        },
      },
      { say: 'Filtration matters for more than clarity. Some germs, like Cryptosporidium, resist chlorine. A good filter physically removes them.' },
      {
        say: 'Last comes disinfection. Chlorine is the most common choice. It kills germs, and a little stays in the water to protect it in the pipes.',
        board: {
          title: 'Chlorine dose',
          lines: [
            'chlorine demand: what the water uses up right away',
            'residual: what is left to protect the pipes',
            'dose = demand + residual',
            'lb/day = dose (mg/L) × flow (MGD) × 8.34',
          ],
        },
      },
      { say: 'MGD is million gallons a day. And 8.34 is the pounds in a gallon of water. So feeding 1 mg/L into 1 MGD takes 8.34 pounds of chlorine a day.' },
      { say: 'Chlorine can also react with natural organic matter and form byproducts. Those are regulated too, which is why plants try to remove that matter first.' },
      {
        lab: {
          title: 'The jar test',
          at: 0,
          intro: 'Come to the demonstration table. Six jars of cloudy river water, each with more alum. Operators run this test to pick a dose.',
          steps: [
            {
              do: 'Add alum: 5 to 30 mg/L',
              see: 'Six jars, each with a bit more alum than the one before: 5, 10, 15, 20, 25 and 30 mg/L. All six start the same cloudy brown.',
            },
            {
              do: 'Mix fast, then slow, then wait',
              see: 'One minute of fast stirring, twenty of slow, thirty to settle. Jar 1 stays cloudy. Jar 2 has tiny specks. Jar 3 shows large floc settled to the bottom, clear water above.',
            },
            {
              do: 'Check jars 4 to 6',
              see: 'Jars 4, 5 and 6 are also clear, with large floc. They look no better than jar 3, but they used more alum and so cost more.',
            },
            {
              do: 'Choose the dose',
              ask: 'Which jar shows the dose the plant should use?',
              replies: ['Jar 1, the least alum', 'Jar 3, the lowest dose that gives clear water and big floc', 'Jar 6, the most alum'],
              right: 1,
              why: 'Jar 3 clears the water with the least chemical. Jar 1 is too little. Jars 4 to 6 add cost and extra aluminum in the sludge without a better result.',
            },
          ],
          record: 'In your own words: why do operators repeat a jar test when the river turns muddy after a storm?',
          after: 'Water changes with the weather, so the dose does too. That is operator judgment, backed by a test.',
        },
      },
      {
        say: 'Now the law. The Safe Drinking Water Act of 1974 has the EPA set limits for contaminants in public water systems.',
        board: {
          title: 'Standards',
          lines: [
            'MCLG: the health goal (not enforceable)',
            'MCL: the enforceable limit, as close to the goal as feasible',
            'secondary standards: taste, color, odor (e.g. pH 6.5–8.5)',
            'Example: nitrate MCL = 10 mg/L as nitrogen',
          ],
        },
      },
      { say: 'MCL: maximum contaminant level. Utilities must test, report and tell customers if they break it. Secondary standards are advice, not federal law.' },
      { say: 'Private wells are not covered. If your water comes from your own well, you are the utility. Test it, at least yearly for bacteria and nitrate.' },
      {
        check: {
          ask: 'What is the difference between an MCL and a secondary standard?',
          replies: ['They are the same, one for each state', 'An MCL is an enforceable health limit; a secondary standard covers taste, odor and color', 'A secondary standard is stricter than an MCL', 'An MCL applies to private wells only'],
          right: 1,
          why: 'MCLs are legally enforceable limits for public water systems. Secondary standards are guidelines for things like taste, odor and pipe-friendly pH.',
        },
      },
      {
        solve: {
          title: 'How much chlorine in a day',
          prompt: 'A plant treats 4 MGD with a chlorine dose of 2.5 mg/L. How many pounds of chlorine does it feed per day? Use lb/day = mg/L × MGD × 8.34.',
          answer: 83.4,
          tolerance: 0.5,
          unit: 'lb/day',
          accept: ['83.4 lb', '83.4 lb/day'],
          hints: [
            'Use the formula from the board. Dose is 2.5 and flow is 4.',
            'Multiply dose by flow first: 2.5 × 4 = 10.',
            '10 × 8.34 = ?',
          ],
          solution: 'lb/day = dose × flow × 8.34 = 2.5 mg/L × 4 MGD × 8.34 = 83.4 pounds of chlorine per day. (Check: 1 mg/L at 1 MGD is 8.34 lb, so 10 times that is 83.4.)',
          after: 'Plants run this arithmetic every shift, and again whenever the flow or dose changes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe the five steps of a treatment train as if telling a friend where their tap water has been.',
          example: 'River water gets alum, so the dirt clumps, then it settles, passes through sand, and gets chlorine before it goes to the pipes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Surface water and groundwater have different risks; surface water gets the full treatment train.',
      'Treatment order: coagulation, flocculation, sedimentation, filtration, disinfection.',
      'Chlorine dose is demand plus residual, and pounds per day equals mg/L × MGD × 8.34.',
      'MCLs are enforceable limits for public systems; secondary standards cover taste and odor; private wells are the owner’s job.',
    ],
    words: [
      { term: 'coagulation', means: 'adding a chemical such as alum so tiny particles clump together' },
      { term: 'floc', means: 'the fluffy clumps formed in water treatment that then settle out' },
      { term: 'chlorine residual', means: 'the chlorine left in the water after treatment to protect it in the pipes' },
      { term: 'MCL', means: 'maximum contaminant level: the enforceable limit for a contaminant in public water' },
      { term: 'secondary standard', means: 'a guideline for taste, odor or color, not enforceable by the EPA' },
      { term: 'MGD', means: 'million gallons per day, the usual unit of a plant’s flow' },
    ],
    homework: {
      deed: 'Find out where your tap water comes from and how it is treated',
      how: 'Search your water utility’s website for its annual water quality report. Write down: the source (river, lake or well), the treatment steps, and one contaminant it reports, with its MCL.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eh302-2',
    title: 'Testing water in the field and the lab',
    minutes: 14,
    goals: [
      'Collect a water sample the way a sampler does, step by step',
      'Say what coliform and E. coli results mean and what to do next',
      'Read a lab result, including units and "not detected"',
    ],
    steps: [
      {
        say: "A test is only as good as its sample. Today we learn to collect one, and to read what comes back. Cal will help.",
        board: {
          title: 'EH 302 · Lesson 2: Testing water',
          lines: [
            'In the field: chlorine, pH, temperature, turbidity',
            'In the lab: bacteria, nitrate, lead, more',
            'A sample must be clean, cold, labeled and fast',
            'Then read the result: number, unit, limit',
          ],
        },
      },
      { say: 'You cannot smell or taste most of the dangers in water. Germs, nitrate and lead can all be in a crystal-clear glass. Only testing tells you.' },
      {
        say: 'Some things are measured on the spot, because they change as the sample sits. Others are bottled and sent to a lab.',
        board: {
          title: 'What gets tested',
          lines: [
            'Field: chlorine residual, pH, temperature, turbidity',
            'Bacteria: total coliform and E. coli',
            'Chemicals: nitrate, lead, arsenic and others',
            'Each test has its own bottle and its own rule',
          ],
        },
      },
      { say: 'We do not test for every germ. We test for coliform bacteria, which live in soil and in guts. They are easy to detect and signal a way in for others.' },
      { say: 'E. coli is the coliform that means fecal contamination. If it is in a drinking water sample, someone could get sick, and fast.' },
      { say: 'A system whose sample shows coliform resamples and hunts for the way in. If it shows E. coli, it must act and warn customers within 24 hours.' },
      {
        check: {
          ask: 'A private well sample comes back positive for E. coli. What is the best next step?',
          replies: ['Keep drinking it, since a single test could be a fluke', 'Stop drinking it untreated; use safe water, disinfect the well, retest', 'Add a splash of bleach to the glass and drink it'],
          right: 1,
          why: 'E. coli says fecal bacteria got in. Use a safe source until the well is disinfected and a follow-up test is clean. Contact your health department for the right steps.',
        },
      },
      {
        say: 'Now the bottle. A bacteria bottle is sterile and often holds sodium thiosulfate, which cancels chlorine so germs are not killed after sampling.',
        board: {
          title: 'Taking a bacteria sample',
          lines: [
            '1. Wash hands, take the aerator or screen off the tap',
            '2. Run cold water 2–3 minutes (flush the line)',
            '3. Open the bottle, never touch the lid’s inside or the rim',
            '4. Fill to the line, cap, label, write time and place',
            '5. Chill and get it to the lab fast',
          ],
        },
      },
      {
        lab: {
          title: 'Taking a sample properly',
          at: 2,
          intro: 'Come over to the sampling station. Cal is going to take a bacteria sample from a kitchen tap, and you are going to catch his mistakes.',
          steps: [
            {
              do: 'Check the tap before filling',
              see: 'Cal pulls the aerator off the faucet. There is some grit and a white crust inside. A dirty screen can put its own bacteria in your bottle.',
            },
            {
              do: 'Decide about the water running',
              ask: 'Cal turns on the cold tap. How long should it run before he fills the bottle?',
              replies: ['Not at all, since a fresh tap is cleaner', 'Two or three minutes, to flush what sat in the line', 'Ten seconds is plenty'],
              right: 1,
              why: 'Water standing in the plumbing is not what the system delivers. A good flush brings in fresh water from the main, so the sample represents what you drink.',
            },
            {
              do: 'Fill the bottle',
              ask: 'The bottle slips from Cal’s fingers and the lid touches the counter. What does he do?',
              replies: ['Wipe the lid on his shirt and carry on', 'Use a new sterile bottle; this one is spoiled', 'Rinse the lid with tap water'],
              right: 1,
              why: 'A sterile bottle is only sterile until something touches the inside. A contaminated bottle gives a false positive, and then someone worries over nothing.',
            },
            {
              do: 'Take the chlorine reading',
              see: 'Cal measures the free chlorine with a handheld kit: 0.6 mg/L. He writes it down at once, with the time, 7:42 AM, and the address.',
            },
            {
              do: 'Pack the sample',
              see: 'The labeled bottle goes into a cooler with ice packs. Cal fills the chain-of-custody form: who took it, when, where, and who has it next. The clock is running.',
            },
          ],
          record: 'In your own words: name two mistakes in sampling that could make a result wrong, and say which way each would push it.',
          after: 'A perfect lab cannot rescue a bad sample. Good sampling is half of good testing.',
        },
      },
      {
        say: 'Two more field tests. Turbidity is cloudiness, measured in NTU. A well-run filter plant keeps it very low, around 0.3 NTU or less most of the time.',
        board: {
          title: 'pH and turbidity',
          lines: [
            'pH 7 is neutral; below 7 is acidic, above is basic',
            'Log scale: each pH unit is 10 times more or less acidic',
            'pH 6 is 10× more acidic than 7; pH 5 is 100×',
            'Turbidity: cloudiness in NTU; lower is clearer',
          ],
        },
      },
      { say: 'Turbidity matters for health too. Cloudy water can hide germs, and clumps of particles can shield them from chlorine.' },
      { say: 'Why watch pH? Water that is too acidic eats pipes and can pull lead and copper out of them. That is why the range is 6.5 to 8.5.' },
      {
        check: {
          ask: 'Water at pH 6.0 is how much more acidic than water at pH 8.0?',
          replies: ['2 times', '20 times', '100 times', '1,000 times'],
          right: 2,
          why: 'Each pH unit is a factor of 10. Two units is 10 × 10 = 100 times. The scale is logarithmic, so small numbers hide big changes.',
        },
      },
      {
        say: 'Reading a lab report: find the number, unit, limit and detection limit. "ND" means not detected, below what the test can see. It is not zero.',
        board: {
          title: 'Reading a result',
          lines: [
            'Result · unit · limit (MCL) · detection limit',
            'ND = not detected (below the detection limit)',
            'Nitrate: "as N" and "as nitrate" differ by 4.43',
            'nitrate (NO₃⁻) ÷ 4.43 = nitrate-nitrogen (NO₃-N)',
          ],
        },
      },
      { say: 'Here is a trap that catches people. The nitrate limit of 10 mg/L is "as nitrogen." Some labs report "as nitrate," a bigger number for the same water.' },
      {
        solve: {
          title: 'Nitrate: which units?',
          prompt: 'A lab reports a well’s nitrate as 22 mg/L as nitrate (NO₃⁻). Convert it to mg/L as nitrogen (NO₃-N) by dividing by 4.43. Round to one decimal.',
          answer: 5,
          tolerance: 0.1,
          unit: 'mg/L as N',
          hints: [
            'The conversion factor is given: 4.43.',
            'Divide the nitrate number by 4.43.',
            '22 ÷ 4.43 ≈ ?',
          ],
          solution: '22 ÷ 4.43 = 4.97, about 5.0 mg/L as nitrogen. The MCL is 10 mg/L as N, so this well is under it, about half the limit.',
          after: 'Had the lab sheet said 44 as nitrate, you would know that is 10 as N, right at the limit.',
        },
      },
      { say: 'And if it is not written down, it did not happen. Time, place, method, chlorine, who handled it: the record is part of the result.' },
      {
        explain: {
          ask: 'Explain why a sample must be flushed, sterile, labeled, chilled and delivered quickly. Say what goes wrong if one is skipped.',
          look: ['flush', 'sterile', 'contaminat', 'label', 'cold', 'bacteria', 'record'],
          model: 'Flushing makes it represent the water supplied; sterile bottles prevent false positives; labels and records tie the result to a place and time; cold and quick delivery stop bacteria from growing or dying in the bottle before the lab counts.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Chlorine, pH, temperature and turbidity are measured on the spot; bacteria and chemicals go to a lab.',
      'Coliform signals a way for germs in; E. coli signals fecal contamination and calls for action the same day.',
      'A good sample is flushed, collected in a sterile bottle, labeled, chilled and quick to the lab.',
      'Read number, unit, limit and detection limit; ND is not zero; check whether nitrate is "as N" or "as nitrate."',
    ],
    words: [
      { term: 'coliform', means: 'a group of bacteria used as an indicator that germs may be getting into water' },
      { term: 'E. coli', means: 'a coliform bacterium that signals fecal contamination' },
      { term: 'turbidity', means: 'the cloudiness of water, measured in NTU' },
      { term: 'pH', means: 'a log scale of acidity from 0 to 14; 7 is neutral' },
      { term: 'chain of custody', means: 'a written record of who handled a sample, and when' },
      { term: 'ND', means: 'not detected: below the lab’s detection limit' },
      { term: 'detection limit', means: 'the smallest amount a test can reliably see' },
    ],
    homework: {
      deed: 'Test your tap water for chlorine and pH with a cheap kit, or read your report',
      how: 'Buy pool test strips (free chlorine and pH) or a home water kit. Run the cold tap two minutes, fill a clean cup, and read the strip by its directions. Write down the numbers and the time. If you have a well, call your health department about a bacteria test.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eh302-3',
    title: 'Outdoor and indoor air quality',
    minutes: 13,
    goals: [
      'Name the main outdoor air pollutants and read the Air Quality Index',
      'Explain the dangers of carbon monoxide and radon and how to test for each',
      'Say what to do when indoor air is a concern',
    ],
    steps: [
      {
        say: "From water to air. You breathe about ten thousand liters of air a day, and you have no say in what's in it. Environmental health does.",
        board: {
          title: 'EH 302 · Lesson 3: Air quality',
          lines: [
            'Outdoor air: the Air Quality Index (AQI)',
            'Indoor air: we spend about 90% of our time there',
            'Two silent killers: carbon monoxide and radon',
            'Today: what is in the air, and what to do',
          ],
        },
      },
      {
        say: 'Outdoors, the Clean Air Act has EPA set national standards for six common pollutants. They are called the criteria pollutants.',
        board: {
          title: 'The six criteria pollutants',
          lines: [
            'ground-level ozone · particulate matter (PM2.5, PM10)',
            'carbon monoxide · nitrogen dioxide',
            'sulfur dioxide · lead',
            'Each has a national air quality standard',
          ],
        },
      },
      { say: 'Ozone high in the sky shields us from ultraviolet light. At ground level it is smog, made when sunlight acts on exhaust gases. It irritates lungs.' },
      { say: 'That is why smog peaks on hot, sunny afternoons, and why asthma is worse then. Mornings are often cleaner.' },
      { say: 'PM2.5 means particles smaller than 2.5 micrometers, about thirty times narrower than a hair. They go deep in the lungs, and from there into the blood.' },
      { say: 'Wildfire smoke is full of PM2.5. So is exhaust. Long exposure raises the risk of heart and lung disease.' },
      {
        say: 'To make it simple, agencies turn the numbers into the Air Quality Index. It is a scale of 0 up, and 100 matches the national standard.',
        board: {
          title: 'The Air Quality Index',
          lines: [
            '0–50 Good · 51–100 Moderate',
            '101–150 Unhealthy for sensitive groups',
            '151–200 Unhealthy · 201–300 Very unhealthy',
            '301 and up: Hazardous',
          ],
        },
      },
      {
        check: {
          ask: 'Today’s AQI is 120 for PM2.5. A friend with asthma wants to run a long race outside. What is the best advice?',
          replies: ['AQI 120 is fine for everyone', 'Everyone must stay indoors', 'Sensitive people should cut back on hard outdoor effort', 'It is only a concern if the AQI passes 300'],
          right: 2,
          why: '101–150 is "unhealthy for sensitive groups": children, older adults, and people with asthma or heart or lung disease. They should reduce long or heavy outdoor exertion.',
        },
      },
      { say: 'Indoors, the story changes. The air in a house can hold more of some pollutants than the air outside, and people are inside most of the time.' },
      {
        say: 'Two indoor hazards you cannot see or smell. Carbon monoxide comes from burning fuel. Radon comes from the ground.',
        board: {
          title: 'Carbon monoxide and radon',
          lines: [
            'CO: gas from furnaces, stoves, generators, cars',
            'Symptoms: headache, dizziness, nausea; it can kill',
            'Radon: radioactive gas from uranium in soil and rock',
            'Radon: the second leading cause of lung cancer in the U.S.',
          ],
        },
      },
      { say: 'For carbon monoxide: alarms on every floor and by bedrooms, appliances serviced, no generator or grill indoors. Alarm sounds? Get out, call 911.' },
      { say: 'Radon seeps up through cracks in foundations. EPA suggests fixing a home at 4 picocuries per liter or more, and says to consider it between 2 and 4.' },
      {
        check: {
          ask: 'A home test shows 5.1 pCi/L of radon. What is the best next step?',
          replies: ['Do nothing, since radon is natural', 'Fix it: a radon mitigation system is advised at 4 pCi/L or more', 'Open the windows once and forget it', 'Buy a carbon monoxide alarm'],
          right: 1,
          why: 'At or above 4 pCi/L the EPA recommends mitigation. A fan vents soil gas from under the slab. CO alarms do not detect radon.',
        },
      },
      {
        lab: {
          title: 'Reading a radon test',
          at: 0,
          intro: 'Come to the demonstration table. Here is a short-term radon kit and a result from a real-looking house. Let us read it together.',
          steps: [
            {
              do: 'Set up the kit',
              see: 'The kit sits in the lowest lived-in room, two to three feet off the floor, away from drafts, with windows and outside doors kept closed. It runs for about three days.',
            },
            {
              do: 'Choose the room',
              ask: 'The house has a basement bedroom and an attic. Where should the kit go?',
              replies: ['The attic, where air is warmest', 'The basement bedroom, the lowest room people use', 'Next to an open window for fresh air'],
              right: 1,
              why: 'Radon enters from the ground, so the lowest lived-in level reads highest. An open window would spoil the result.',
            },
            {
              do: 'Seal it and mail it',
              see: 'After three days, the kit is sealed and mailed to the lab the same day. The lab returns: 6.0 pCi/L average.',
            },
            {
              do: 'Compare with 4 pCi/L',
              ask: 'The result is 6.0 pCi/L. Compared with EPA’s 4.0 action level, it is:',
              replies: ['Under it', 'Over it, so the house should be fixed', 'Exactly at it'],
              right: 1,
              why: '6.0 is above 4.0. EPA advises fixing. It is worth a second test for confirmation if the first was a short one, then a mitigation contractor.',
            },
          ],
          record: 'In your own words: why is the radon kit placed in the lowest lived-in room with windows closed?',
          after: 'Testing is cheap and takes minutes to set up. Fixing it, when needed, is a routine job for a certified radon contractor.',
        },
      },
      {
        solve: {
          title: 'After the radon fix',
          prompt: 'A home tests at 6.0 pCi/L. A mitigation system cuts radon by 80%. What should the home read afterward, in pCi/L?',
          answer: 1.2,
          tolerance: 0.05,
          unit: 'pCi/L',
          hints: [
            'An 80% cut leaves 20% of the radon.',
            '20% as a decimal is 0.20.',
            '6.0 × 0.20 = ?',
          ],
          solution: 'An 80% cut leaves 20%. 6.0 × 0.20 = 1.2 pCi/L, well under the 2.0 level where EPA says to consider action.',
          after: 'Mitigation systems often do better than 80%, but the follow-up test is what proves it.',
        },
      },
      { say: 'Mold, the third thing: it needs moisture. Fix leaks and dry wet material within a day or two, and mold has little chance to grow.' },
      {
        note: {
          prompt: 'In your own words: pick one indoor air hazard from today. Write what causes it, why you cannot sense it, and what protects you.',
          example: 'Carbon monoxide: from burning fuel, odorless, so alarms and servicing the furnace protect you.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'EPA sets standards for six criteria pollutants; ground-level ozone and PM2.5 drive most unhealthy air days.',
      'The AQI turns measurements into a scale: 100 matches the standard; above it, sensitive people cut back.',
      'Carbon monoxide and radon cannot be seen or smelled: use CO alarms, and test for radon.',
      'Radon: fix at 4 pCi/L or more; moisture control keeps mold away.',
    ],
    words: [
      { term: 'criteria pollutant', means: 'one of six common air pollutants for which EPA sets a national standard' },
      { term: 'PM2.5', means: 'particles smaller than 2.5 micrometers, small enough to reach deep into the lungs' },
      { term: 'ground-level ozone', means: 'smog; a lung irritant formed from exhaust gases and sunlight' },
      { term: 'AQI', means: 'Air Quality Index: a 0-and-up scale of how unhealthy outdoor air is' },
      { term: 'carbon monoxide', means: 'an odorless, poisonous gas from burning fuel' },
      { term: 'radon', means: 'a radioactive gas from soil that can build up in buildings' },
      { term: 'pCi/L', means: 'picocuries per liter, the unit radon is measured in' },
    ],
    homework: {
      deed: 'Check your home’s CO alarms and look up your area’s radon zone',
      how: 'Press the test button on every carbon monoxide alarm and note the date on each. Then search your state’s radon information page (or EPA’s map of radon zones) and write down your county’s zone and whether test kits are sold locally.',
      link: 'https://www.epa.gov/radon',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eh302-4',
    title: 'Solid and hazardous waste',
    minutes: 13,
    goals: [
      'Put the waste hierarchy in order and describe how a modern landfill works',
      'Say what makes a waste hazardous and what the generator categories mean',
      'Sort common household items into trash, recycling and special handling',
    ],
    steps: [
      {
        say: "Last topic: what we throw away. Trash is just as much a public health matter as water. Think of rats, fires, leaking poisons and methane.",
        board: {
          title: 'EH 302 · Lesson 4: Waste',
          lines: [
            'Solid waste: everyday trash and recycling',
            'Hazardous waste: dangerous enough for special rules',
            'The goal: make less, and handle the rest safely',
            'Today: from the curb to the landfill, and beyond',
          ],
        },
      },
      {
        say: 'Start with the order of preference. The best waste is the waste never made. Disposal is the last resort.',
        board: {
          title: 'The waste hierarchy',
          lines: [
            '1. Reduce (and prevent)',
            '2. Reuse',
            '3. Recycle and compost',
            '4. Recover energy (burn it for power)',
            '5. Dispose (landfill)',
          ],
        },
      },
      { say: 'About half of the trash in the U.S. still goes to a landfill. Open dumps are illegal in this country. A modern landfill is an engineered site.' },
      {
        say: 'A sanitary landfill has a liner under it, a system that collects the liquid that drains through, and a daily soil cover.',
        board: {
          title: 'A sanitary landfill',
          lines: [
            'liner: clay and plastic sheeting under the waste',
            'leachate: the liquid that seeps through; collected, treated',
            'daily cover: soil over each day’s waste (pests, odor, fire)',
            'gas collection: methane piped off and burned or used',
          ],
        },
      },
      { say: 'Recycling works only when the material is clean and sorted. A greasy pizza box or a bottle full of soda can spoil a whole bale.' },
      { say: 'Food scraps buried without air make methane. It is a strong greenhouse gas and it can burn. Composting food scraps cuts that, and makes soil.' },
      {
        check: {
          ask: 'Which step of the waste hierarchy is MOST preferred?',
          replies: ['Recycle the item', 'Burn it for energy', 'Reduce: avoid making the waste in the first place', 'Dispose of it in a landfill'],
          right: 2,
          why: 'The top of the hierarchy is prevention. Every item never bought is an item that never has to be collected, sorted, trucked or buried.',
        },
      },
      {
        say: 'Now hazardous waste. A federal law, RCRA (1976), tracks it from "cradle to grave." A waste is hazardous if it is listed or has a characteristic.',
        board: {
          title: 'The four characteristics',
          lines: [
            'ignitable: flash point under 140 °F (60 °C)',
            'corrosive: pH 2 or lower, or 12.5 or higher',
            'reactive: unstable, explosive, or gives off toxic gas',
            'toxic: poisons leach out of it in a lab test',
          ],
        },
      },
      {
        check: {
          ask: 'A spent cleaning fluid has a flash point of 100 °F and is otherwise harmless. Under RCRA’s characteristics, it is:',
          replies: ['Ignitable, since 100 °F is under 140 °F', 'Corrosive, since it is a cleaner', 'Not hazardous, because the flash point is above 77 °F', 'Reactive, since it can burn'],
          right: 0,
          why: 'Flash point is the lowest temperature at which vapors can ignite. Under 140 °F counts as ignitable. A lower flash point means it catches fire more easily.',
        },
      },
      {
        say: 'A business that makes hazardous waste is a generator, and the rules scale with the amount it makes in a month.',
        board: {
          title: 'Generator categories (per month)',
          lines: [
            'VSQG, very small: 100 kg or less',
            'SQG, small: more than 100, under 1,000 kg',
            'LQG, large: 1,000 kg or more',
            'A manifest follows every shipment to a licensed site',
          ],
        },
      },
      { say: 'RCRA is the Resource Conservation and Recovery Act. Its idea: whoever makes the waste is responsible for it until it is safely gone.' },
      { say: 'A kilogram is about 2.2 pounds, and a full 55-gallon drum of solvent weighs roughly 150 to 300 kilograms. One drum can change a shop’s category.' },
      { say: 'Your home is different. Household waste is exempt from the federal hazardous waste rules. Even so, a cup of old pesticide is not trash.' },
      {
        lab: {
          title: 'Sorting the garage',
          at: 0,
          intro: 'Come to the demonstration table. I laid out items from a typical garage. Decide where each belongs. Remember, check your local rules.',
          steps: [
            {
              do: 'Pick up the old latex paint can',
              ask: 'A can of water-based latex paint, dried hard. Where does it go?',
              replies: ['Household hazardous waste drop-off, always', 'The regular trash, once it is fully dried (check local rules)', 'Down the storm drain'],
              right: 1,
              why: 'Fully dried latex paint is usually allowed in the trash; liquid paint is not. Many places recycle or accept it. Never pour paint down a storm drain.',
            },
            {
              do: 'Pick up the oil-based stain and cleaner',
              ask: 'A half can of oil-based stain and a bottle of drain cleaner. Where do they go?',
              replies: ['In the trash, wrapped in newspaper', 'Poured out on the lawn', 'A household hazardous waste collection'],
              right: 2,
              why: 'Oil-based stain is ignitable; drain cleaner is corrosive. Keep each in its own container and never mix them. Counties run household hazardous waste (HHW) drop-offs.',
            },
            {
              do: 'Pick up the old power-tool battery',
              ask: 'A swollen lithium-ion battery from a drill. Where does it go?',
              replies: ['Battery recycling drop-off; never in curbside trash or recycling', 'The curbside recycling bin', 'The trash, once it is taped'],
              right: 0,
              why: 'Damaged lithium-ion batteries can start fires in trucks and plants. Tape the terminals and take them to a battery recycling drop-off.',
            },
            {
              do: 'Pick up the fluorescent tube',
              see: 'It holds a little mercury, so it is a "universal waste": a federal category with easier rules for batteries, lamps and some pesticides. Your county’s drop-off site takes it.',
            },
          ],
          record: 'In your own words: why is it unsafe to mix leftover household chemicals together in one container?',
          after: 'Most of this is a phone call or a web search away: your county’s waste page lists what to do with each item.',
        },
      },
      {
        solve: {
          title: 'Which generator category?',
          prompt: 'A shop produces 40 kg of hazardous waste each week. Over a 30-day month, about how much is that, and which category: VSQG (100 kg or less), SQG (over 100, under 1,000 kg) or LQG (1,000 kg or more)? Type the category letters.',
          answer: 'SQG',
          accept: ['small quantity generator', 'small'],
          hints: [
            'Weeks in a 30-day month: 30 ÷ 7 is about 4.3.',
            '40 kg × 4.3 weeks is about 171 kg for the month.',
            '171 kg is over 100 and under 1,000. Which category is that?',
          ],
          solution: '40 kg/week × (30 ÷ 7) ≈ 171 kg a month. That is more than 100 kg and less than 1,000 kg, so the shop is a small quantity generator (SQG).',
          after: 'The category sets how long it may store waste on site, and what training and paperwork it needs.',
        },
      },
      { say: 'When waste is dumped and forgotten, the law has another tool: Superfund, passed in 1980. It lets EPA clean up and bill the parties responsible.' },
      {
        explain: {
          ask: 'Explain in your own words how the waste hierarchy and a landfill’s design each protect public health.',
          look: ['reduce', 'liner', 'leachate', 'groundwater', 'methane', 'prevent', 'hazardous'],
          model: 'The hierarchy cuts the amount of waste at its source, so there is less to dispose of. A landfill liner and leachate collection keep contaminated liquid out of groundwater, daily cover limits pests, and gas collection controls methane.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The waste hierarchy: reduce, reuse, recycle and compost, recover energy, then dispose.',
      'A sanitary landfill uses a liner, leachate collection, daily cover and gas collection.',
      'A waste is hazardous if it is listed or is ignitable, corrosive, reactive or toxic; generators are VSQG, SQG or LQG by monthly amount.',
      'Household chemicals go to household hazardous waste programs; batteries and lamps have their own recycling.',
    ],
    words: [
      { term: 'waste hierarchy', means: 'the order of preference: reduce, reuse, recycle, recover energy, dispose' },
      { term: 'leachate', means: 'liquid that drains through waste and picks up contaminants' },
      { term: 'RCRA', means: 'the federal law that regulates hazardous waste from creation to disposal' },
      { term: 'generator', means: 'a business or site that produces hazardous waste' },
      { term: 'manifest', means: 'a paper trail that follows hazardous waste to its disposal site' },
      { term: 'universal waste', means: 'common hazardous items, such as batteries and lamps, with easier handling rules' },
      { term: 'Superfund', means: 'the 1980 law that funds cleanup of abandoned contaminated sites' },
    ],
    homework: {
      deed: 'Look up your county’s hazardous waste drop-off and clear one item',
      how: 'Search your county or city’s name and "household hazardous waste." Write down the site, hours and what it accepts. Then take one old item (paint, batteries, bulbs, chemicals) there, or note the next collection day on your calendar.',
      link: 'https://www.epa.gov/hw/household-hazardous-waste-hhw',
    },
  },
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'eh302-5',
    title: 'Treatment math: dose, demand and detention time',
    minutes: 13,
    goals: [
      'Work out a chlorine dose from demand and residual, and the pounds fed a day',
      'Find how long water stays in a basin, in hours',
      'Catch the unit mistakes that spoil plant math',
    ],
    steps: [
      {
        say: "Lesson one gave you the formulas. Today you use them until they feel like second nature, because operators do this math every single shift.",
        board: {
          title: 'EH 302 · Lesson 5: Treatment math',
          lines: [
            'dose = demand + residual',
            'lb/day = dose (mg/L) × flow (MGD) × 8.34',
            'detention time = volume ÷ flow',
            'Then: the unit mistakes that bite',
          ],
        },
      },
      { say: 'First, a worked case. Water demands 1.5 mg/L of chlorine, and the plant wants 0.7 mg/L left over. What dose does it feed?' },
      { say: 'Demand is what the water uses up. Residual is what stays behind. So dose is 1.5 plus 0.7, which is 2.2 mg/L.' },
      {
        say: 'Now pounds. At a flow of 3 MGD, multiply dose by flow by 8.34. Always write the units next to the numbers as you go.',
        board: {
          title: 'Worked case',
          lines: [
            'dose = 1.5 + 0.7 = 2.2 mg/L',
            'lb/day = 2.2 × 3 × 8.34',
            '2.2 × 3 = 6.6;  6.6 × 8.34 = 55.0 lb/day',
            'Check: 1 mg/L at 1 MGD is 8.34 lb, so 6.6× that',
          ],
        },
      },
      {
        say: 'Why 8.34? A gallon of water weighs 8.34 pounds, so a million gallons weighs 8.34 million pounds. One part per million of that is 8.34 pounds.',
        board: {
          title: 'Where 8.34 comes from',
          lines: [
            '1 gallon of water weighs 8.34 lb',
            '1 million gallons weighs 8,340,000 lb',
            '1 mg/L is 1 part per million: 8.34 lb in that water',
            'So pounds = mg/L × MGD × 8.34',
          ],
        },
      },
      { say: 'See the check on the last line? Operators estimate before they calculate. If your answer is far from the estimate, something slipped.' },
      {
        check: {
          ask: 'A plant treats 2,500,000 gallons a day. What flow do you put into the formula?',
          replies: ['2,500,000 MGD', '2.5 MGD', '25 MGD', '0.25 MGD'],
          right: 1,
          why: 'MGD means million gallons a day, so 2,500,000 gallons a day is 2.5 MGD. Putting the full number in is the classic mistake, and it gives an answer a million times too big.',
        },
      },
      {
        lab: {
          title: 'A chlorine demand test',
          at: 1,
          intro: 'Come to the testing bench. Bettina is measuring chlorine demand on river water, the way operators do before they set a feed rate.',
          steps: [
            {
              do: 'Dose the sample',
              see: 'Bettina adds enough chlorine to one liter of filtered water to make 2.0 mg/L, then caps it and sets a timer for 30 minutes.',
            },
            {
              do: 'Read the residual',
              ask: 'After 30 minutes the test kit reads 0.5 mg/L chlorine left. What is the demand?',
              replies: ['2.5 mg/L', '1.5 mg/L', '0.5 mg/L', '4.0 mg/L'],
              right: 1,
              why: 'Demand is what was used up: the dose minus what is left. 2.0 − 0.5 = 1.5 mg/L.',
            },
            {
              do: 'Repeat after the storm',
              see: 'The river is muddy now. The same 2.0 mg/L dose leaves only 0.1 mg/L after 30 minutes. The water is eating chlorine faster.',
            },
            {
              do: 'Decide what to do',
              ask: 'The residual is far below the plant’s target. What is the sound next move?',
              replies: ['Leave the dose alone and hope', 'Raise the dose, retest, and stay under the 4.0 mg/L legal limit', 'Stop disinfecting until the river clears'],
              right: 1,
              why: 'More demand means more dose is needed to leave the same residual. The limit for chlorine in drinking water is 4.0 mg/L, so the operator adjusts in steps and tests again.',
            },
          ],
          record: 'In your own words: why does the right chlorine dose change from day to day?',
          after: 'Demand moves with the weather, the season and the river. Testing it is how operators stay ahead.',
        },
      },
      { say: 'A real plant sets its chlorine pump in pounds a day. The operator adjusts it as flow and demand change, and checks the residual in the pipes.' },
      { say: 'Now you try one on paper. This is the same arithmetic, with new numbers.' },
      {
        solve: {
          title: 'Pounds of chlorine a day',
          prompt: 'Chlorine demand is 1.6 mg/L and the plant wants a residual of 0.8 mg/L. The flow is 5 MGD. How many pounds of chlorine does it feed per day? Round to the nearest tenth.',
          answer: 100.1,
          tolerance: 0.5,
          unit: 'lb/day',
          accept: ['100 lb', '100.08', '100.1 lb/day'],
          hints: [
            'First find the dose: demand plus residual.',
            'Dose = 1.6 + 0.8 = 2.4 mg/L.',
            'lb/day = 2.4 × 5 × 8.34 = ?',
          ],
          solution: 'Dose = 1.6 + 0.8 = 2.4 mg/L. Pounds per day = 2.4 × 5 MGD × 8.34 = 100.08, about 100.1 lb/day. (Estimate: 2.4 × 5 = 12, and 12 × 8 is about 96. Close.)',
          after: 'Good. Estimate first, calculate second, and compare the two.',
        },
      },
      {
        say: 'Detention time is the second kind of problem. It is how long water sits in a basin: volume divided by flow.',
        board: {
          title: 'Detention time',
          lines: [
            'detention time = volume ÷ flow',
            'Put both in the same units: gallons and gallons/day',
            'Result is in days. Multiply by 24 for hours.',
            'Settling basins often hold water a few hours',
          ],
        },
      },
      { say: 'Why does it matter? Too short, and floc has no time to settle. Too long, and the water can go stale. Operators keep it in a design range.' },
      { say: 'Say a basin holds 400,000 gallons and the flow is 2 MGD. Flow is 2,000,000 gallons a day. Volume over flow is 0.2 day, which is 4.8 hours.' },
      {
        solve: {
          title: 'How long in the basin?',
          prompt: 'A sedimentation basin holds 600,000 gallons. The plant flow is 4 MGD. What is the detention time in hours?',
          answer: 3.6,
          tolerance: 0.05,
          unit: 'hours',
          accept: ['3.6 hours', '3.6 hr'],
          hints: [
            'Turn 4 MGD into gallons per day: 4,000,000.',
            '600,000 ÷ 4,000,000 = 0.15 day.',
            'Multiply 0.15 day by 24 hours.',
          ],
          solution: '4 MGD = 4,000,000 gallons/day. 600,000 ÷ 4,000,000 = 0.15 day. 0.15 × 24 = 3.6 hours.',
          after: 'If a storm doubles the flow, the same basin gives half the time. Think about what that does to settling.',
        },
      },
      {
        check: {
          ask: 'A storm doubles the plant’s flow. What happens to the detention time in the same basin?',
          replies: ['It doubles', 'It stays the same', 'It is cut in half', 'It drops to zero'],
          right: 2,
          why: 'Detention time is volume divided by flow. Double the flow and the time is halved, so floc has less time to settle. That is why operators watch the basins closely in storms.',
        },
      },
      { say: 'Three habits catch most mistakes. Write units with every number. Estimate first. And ask whether the answer makes sense for a real plant.' },
      {
        note: {
          prompt: 'In your own words: write the three formulas from today and one unit mistake you will watch for.',
          example: 'dose = demand + residual; lb/day = dose × MGD × 8.34; time = volume ÷ flow. Watch: gallons versus million gallons.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Dose is demand plus residual; pounds per day is dose in mg/L times flow in MGD times 8.34.',
      'Detention time is volume divided by flow, in matching units; times 24 turns days into hours.',
      'Estimate first, write units with every number, and ask whether the answer is believable.',
      'A storm raises both flow and chlorine demand, so operators retest and adjust.',
    ],
    words: [
      { term: 'chlorine demand', means: 'the chlorine the water uses up right away' },
      { term: 'dose', means: 'the amount of chemical added, in mg/L' },
      { term: 'detention time', means: 'how long water stays in a tank or basin: volume divided by flow' },
      { term: 'feed rate', means: 'the weight of chemical added per day, such as pounds per day' },
    ],
    homework: {
      deed: 'Do five treatment-math problems and check each by estimating',
      how: '1. Make up or find five problems like today’s (a dose, a flow in MGD, a basin volume). 2. For each, write the formula, put in the numbers with units, and estimate first. 3. Solve, then compare with your estimate. 4. Keep the page as your worked-problem sheet.',
    },
  },

  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'eh302-6',
    title: 'Reading results: units, limits and bad samples',
    minutes: 13,
    goals: [
      'Convert between mg/L, µg/L, ppm and ppb',
      'Compare a lab result with its limit and say what follows',
      'Spot the mistakes in a sampling log that make a result unreliable',
    ],
    steps: [
      {
        say: "A result is only useful if you read it right. Today we practice units, limits and the errors that make a number untrustworthy.",
        board: {
          title: 'EH 302 · Lesson 6: Reading results',
          lines: [
            '1 mg/L = 1 ppm (in water)',
            '1 µg/L = 1 ppb (in water)',
            '1 mg/L = 1,000 µg/L',
            'Then: is the sample itself believable?',
          ],
        },
      },
      { say: 'Labs use different units for different contaminants. Lead and arsenic usually come in micrograms per liter, and nitrate in milligrams.' },
      { say: 'A microgram is a thousandth of a milligram. So 10 micrograms per liter is the same as 0.010 milligrams per liter. Same water, different clothes.' },
      {
        say: 'In water, parts per million is about the same as mg/L, and parts per billion is about the same as µg/L. Keep this table handy.',
        board: {
          title: 'Unit table',
          lines: [
            'mg/L × 1,000 = µg/L',
            'µg/L ÷ 1,000 = mg/L',
            'Arsenic limit: 10 µg/L = 0.010 mg/L',
            'Nitrate limit: 10 mg/L as nitrogen',
          ],
        },
      },
      {
        check: {
          ask: 'A lab reports arsenic in a well at 0.008 mg/L. The arsenic limit is 10 µg/L. Is the well under the limit?',
          replies: ['No, 0.008 is bigger than 10 once you account for decimals', 'Yes, 0.008 mg/L is 8 µg/L, under 10', 'You cannot compare them', 'No, 8 is more than 0.010'],
          right: 1,
          why: 'Multiply milligrams by 1,000 to get micrograms: 0.008 × 1,000 = 8 µg/L. That is under the 10 µg/L limit. Always bring both numbers to the same unit first.',
        },
      },
      { say: 'Now limits. Most contaminants have an MCL. Lead uses an action level: 15 µg/L for years, and EPA’s newer rule lowers it to 10 from 2027.' },
      { say: 'The lead action level works on a group of homes. If more than 10 percent of tested taps are over it, the system must act. Check your state.' },
      {
        say: 'A lab report reads left to right: the contaminant, the result, the unit, the limit and the detection limit. Read all five before you judge a number.',
        board: {
          title: 'One row of a lab report',
          lines: [
            'Contaminant: nitrate (as N)',
            'Result: 4.2 · Unit: mg/L',
            'Limit (MCL): 10 · Detection limit: 0.1',
            'Verdict: under the limit, with room to spare',
          ],
        },
      },
      { say: 'Lead’s health goal is zero. There is no known safe level in a child’s blood. That is why labs, schools and utilities take lead results seriously.' },
      {
        solve: {
          title: 'Nitrate and the limit',
          prompt: 'A lab reports a well’s nitrate as 38 mg/L as nitrate (NO₃⁻). Convert to mg/L as nitrogen by dividing by 4.43. Round to one decimal. What is it?',
          answer: 8.6,
          tolerance: 0.1,
          unit: 'mg/L as N',
          hints: [
            'Divide by the factor from lesson 2: 4.43.',
            '38 ÷ 4.43 ≈ ?',
            'About 8.58, which rounds to 8.6.',
          ],
          solution: '38 ÷ 4.43 = 8.58, so 8.6 mg/L as nitrogen. The limit is 10 mg/L as N, so the well is under it, but close enough to retest and to avoid giving this water to infants.',
          after: 'Infants are the concern with nitrate: it can keep their blood from carrying oxygen. A number near the limit is worth acting on.',
        },
      },
      {
        say: 'Now the sample itself. A perfect result from a bad sample is still bad. Here are the things a reviewer checks first.',
        board: {
          title: 'Is the sample believable?',
          lines: [
            'Right bottle, filled to the line, rim untouched',
            'Cold (under 10 °C, 50 °F) and to the lab in time',
            'Time, place and who took it, all written down',
            'A blank or duplicate sample agrees with it',
          ],
        },
      },
      { say: 'Labs use blanks and duplicates as quality tools. A blank is clean water put through the same steps. A duplicate is a second sample from one tap.' },
      { say: 'For bacteria, the lab wants the sample within 30 hours at most, and sooner is better. Past that, germs can die or grow, and the count is meaningless.' },
      {
        lab: {
          title: 'Review a sampling log',
          at: 2,
          intro: 'Come to the sampling station. Cal has handed you three logs from this week. Your job is to say which results you would trust.',
          steps: [
            {
              do: 'Read log A',
              ask: 'Log A: bacteria sample, 8 AM Monday, arrived at the lab Wednesday 4 PM, in a warm car. Do you trust it?',
              replies: ['Yes, the lab ran it', 'No: it was over 30 hours old and not kept cold', 'Yes, if the number is zero'],
              right: 1,
              why: 'Monday 8 AM to Wednesday 4 PM is 56 hours, and it rode warm. A "no coliform" result from that sample could be a germ that died on the way.',
            },
            {
              do: 'Read log B',
              see: 'Log B: tap sampled at 9:10 AM after a 3-minute flush, bottle capped, labeled, iced. Chain-of-custody signed at pickup and at the lab. The duplicate matches within a few percent.',
            },
            {
              do: 'Read log C',
              ask: 'Log C has no time of collection and no address, only "kitchen". What is the best action?',
              replies: ['Use it, since the kitchen is a fine place', 'Treat it as unusable and resample, writing everything down', 'Fill in a likely time afterward'],
              right: 1,
              why: 'If it is not written down, it did not happen. Guessing a time afterward is falsifying a record. The honest fix is to go back and take it again.',
            },
          ],
          record: 'In your own words: list three things you would check in any log before trusting a water result.',
          after: 'You just did quality control, the quiet job that makes every number worth something.',
        },
      },
      { say: 'Last, "ND" on a report means not detected, below what the test can see. A report of "less than 1.0" says the same thing. Neither means zero.' },
      {
        check: {
          ask: 'A report says "Lead: ND (detection limit 1 µg/L)". What is the best way to say that in plain words?',
          replies: ['There is exactly zero lead in the water', 'Lead was not found at or above 1 µg/L', 'The lab forgot to test for lead', 'Lead is above the limit'],
          right: 1,
          why: 'The test can only see down to its detection limit. ND means nothing was found at or above it. There could be less than that, so the honest wording is "not detected".',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a trustworthy sample matters as much as an accurate lab.',
          look: ['sample', 'time', 'cold', 'labeled', 'contaminated', 'false', 'record'],
          model: 'A lab can only measure what is in the bottle. If the bottle was touched, held too long or warm, or not labeled, the number may not describe the tap at all. So the log and the handling are part of the result, and a result without them cannot be trusted.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'mg/L equals ppm and µg/L equals ppb in water; multiply mg/L by 1,000 for µg/L.',
      'Bring the result and the limit to the same unit before you compare them, and watch "as N" versus "as nitrate".',
      'A result is only as good as its sample: right bottle, cold, on time, labeled, with a record.',
      'ND means not detected, not zero; lead has an action level on a group of homes, not a plain MCL.',
    ],
    words: [
      { term: 'µg/L', means: 'micrograms per liter; a thousandth of a milligram per liter, the same as ppb' },
      { term: 'ppm', means: 'parts per million; in water, about the same as mg/L' },
      { term: 'action level', means: 'a result that triggers required steps, such as the lead action level' },
      { term: 'detection limit', means: 'the lowest amount a test can reliably see' },
      { term: 'chain of custody', means: 'the signed record of who held a sample, and when, from collection to lab' },
    ],
    homework: {
      deed: 'Convert and judge six water results from a real report',
      how: '1. Open your water utility’s annual report (a consumer confidence report; epa.gov/ccr helps you find yours). 2. Pick six results with different units. 3. Convert each to the unit of its limit. 4. Write "under", "over" or "near" the limit beside each, and keep the page.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'eh302-7',
    title: 'Air practice: averages, exposure and a house walk-through',
    minutes: 13,
    goals: [
      'Average radon tests and decide what the result calls for',
      'Calculate an 8-hour time-weighted average exposure',
      'Spot indoor air problems on a walk-through and rank them',
    ],
    steps: [
      {
        say: "Air has the same rule as water: the number only matters if you read it right. Today, three skills, all with real arithmetic.",
        board: {
          title: 'EH 302 · Lesson 7: Air practice',
          lines: [
            'Average more than one radon test',
            'Time-weighted average exposure over 8 hours',
            'Walk a house and rank what you find',
            'Action levels tell you what to do next',
          ],
        },
      },
      { say: 'Radon is a gas made when uranium in soil and rock decays. It enters through cracks and sumps, and homes hold more in winter, windows shut.' },
      { say: 'Radon varies day to day with weather and how the house is used. So one short test is a snapshot, and EPA wants a second test before a big decision.' },
      {
        say: 'If the first short-term test is 4 pCi/L or more, take a second. Average the two. If the average is 4 or more, fix the home.',
        board: {
          title: 'Radon decisions',
          lines: [
            '2 short tests: average them',
            'Average 4.0 pCi/L or more: fix the home',
            '2.0 to 3.9: consider fixing',
            'Long-term test (90+ days) is the best picture',
          ],
        },
      },
      {
        solve: {
          title: 'Average two radon tests',
          prompt: 'Two short-term radon tests were run in a basement and read 3.2 pCi/L and 5.0 pCi/L. What is the average, in pCi/L?',
          answer: 4.1,
          tolerance: 0.05,
          unit: 'pCi/L',
          accept: ['4.1 pCi/L'],
          hints: [
            'Add the two results.',
            '3.2 + 5.0 = 8.2.',
            'Divide the total by 2.',
          ],
          solution: '(3.2 + 5.0) ÷ 2 = 4.1 pCi/L. That is above the 4.0 action level, so the home should be fixed by a certified radon contractor.',
          after: 'Notice that one test was under 4 and still the average called for a fix. One short test is only a snapshot.',
        },
      },
      { say: 'A certified radon contractor usually fixes a home with a pipe and a fan. They pull the gas from under the floor and vent it above the roofline.' },
      { say: 'Now workplace air. A worker’s exposure changes through the day, so the standard is an average: the 8-hour time-weighted average, or TWA.' },
      {
        say: 'For each time period, multiply the level by the hours, add them up, then divide by 8. Longer periods weigh more.',
        board: {
          title: '8-hour TWA',
          lines: [
            'TWA = (level₁ × hours₁ + level₂ × hours₂ + …) ÷ 8',
            'Carbon monoxide limit for workers: 50 ppm (8-hr TWA)',
            'Example: 2 h at 100 ppm, 6 h at 10 ppm',
            '(200 + 60) ÷ 8 = 32.5 ppm',
          ],
        },
      },
      {
        solve: {
          title: 'A forklift driver’s CO',
          prompt: 'In a warehouse, a worker’s CO monitor shows 80 ppm for 2 hours and 20 ppm for 6 hours. What is the 8-hour time-weighted average, in ppm?',
          answer: 35,
          tolerance: 0.5,
          unit: 'ppm',
          accept: ['35 ppm'],
          hints: [
            'Multiply each level by its hours: 80 × 2 and 20 × 6.',
            '160 plus 120 is 280.',
            'Divide 280 by 8 hours.',
          ],
          solution: '(80 × 2 + 20 × 6) ÷ 8 = (160 + 120) ÷ 8 = 280 ÷ 8 = 35 ppm. That is under the 50 ppm limit, but a hygienist would still ask why the first two hours run so high.',
          after: 'The average passes, but the peak is the lead to follow. Fixing the cause is better than living under the limit.',
        },
      },
      {
        check: {
          ask: 'A worker spends 4 hours at 60 ppm CO and 4 hours at 20 ppm. What is the 8-hour TWA, and is it over the 50 ppm limit?',
          replies: ['40 ppm, under the limit', '60 ppm, over the limit', '80 ppm, over the limit', '20 ppm, under the limit'],
          right: 0,
          why: '(60 × 4 + 20 × 4) ÷ 8 = 320 ÷ 8 = 40 ppm. It is under 50, even though part of the shift was above it. The limit is on the average.',
        },
      },
      {
        check: {
          ask: 'A first short-term radon test reads 2.6 pCi/L. What is the best reading of that?',
          replies: ['Fix it at once; anything above zero is an emergency', 'Under 4, so no fix is advised, but 2.0 to 3.9 merits a long-term test', 'Radon at that level cannot be real', 'Retest only if the house is more than 50 years old'],
          right: 1,
          why: 'EPA advises fixing at 4.0 or more and says to consider action between 2.0 and 3.9. A long-term test gives the clearest picture of a number in that range.',
        },
      },
      { say: 'Why average over a shift? Your body responds to the total dose, so the average matters. But a short, high peak can hurt too, so hygienists watch both.' },
      { say: 'Indoors there is no single number for a whole house, so inspectors use a walk-through. They look, smell, and ask, then rank what they find.' },
      {
        say: 'A walk-through has an order. Go outside first, then inside, lowest floor to highest, noting smell, moisture, staining, vents and alarms.',
        board: {
          title: 'Walk-through order',
          lines: [
            'Outside: vents, gutters, soil slope',
            'Lowest floor: basement, garage, utility room',
            'Living floors: kitchen, baths, bedrooms',
            'Write what you see, not what you guess',
          ],
        },
      },
      { say: 'Write "stained ceiling, soft to touch", never "toxic mold". An inspector records what can be seen and measured, and leaves the guessing to the lab.' },
      {
        lab: {
          title: 'Walking a house for air problems',
          at: 0,
          intro: 'Come to the demonstration table. I have set out photos of one house, room by room. Decide what matters most.',
          steps: [
            {
              do: 'Look at the furnace closet',
              see: 'The water heater’s vent pipe is loose at the joint, with brown staining and soot on the wall. The closet door is louvered, and a CO alarm sits in the hall.',
            },
            {
              do: 'Look at the attached garage',
              ask: 'A car is warmed up in the garage with the door shut, and the door into the house leaks. What is the concern?',
              replies: ['Dust only', 'Carbon monoxide from the exhaust entering the house', 'Radon from the tires'],
              right: 1,
              why: 'Exhaust is rich in carbon monoxide. Cars should be driven out before warming up, and the door between garage and house should be sealed.',
            },
            {
              do: 'Look at the bathroom',
              see: 'No exhaust fan. The ceiling has a dark patch, and a towel rack is on a wall that feels damp. Mold likes moisture that lingers.',
            },
            {
              do: 'Rank the three',
              ask: 'Which should be fixed first?',
              replies: ['The bathroom’s dark patch', 'The loose vent and soot at the water heater, a possible CO source', 'The louvered closet door'],
              right: 1,
              why: 'Rank by how fast something can hurt people. Soot and a loose vent can mean CO leaking into the home, and CO can kill. Moisture is next, since mold takes days.',
            },
          ],
          record: 'In your own words: how did you decide which problem came first?',
          after: 'Ranking by speed and size of harm is how professionals decide what to do first with limited time and money.',
        },
      },
      { say: 'On a smoky day, the same logic helps at home. Close windows, set the air conditioner to recirculate, and use a MERV 13 filter or a HEPA purifier.' },
      {
        note: {
          prompt: 'In your own words: write one rule for ranking air problems, and one example where it changes the order.',
          example: 'Rank by how fast it can hurt people. A leaking furnace vent comes before a damp wall.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Average two radon tests; a 4.0 pCi/L average or more means the home should be fixed.',
      'A TWA multiplies each level by its hours, adds, and divides by 8.',
      'Rank indoor air problems by how fast they can hurt people: combustion gases first, then moisture and mold.',
      'On smoky days: windows shut, recirculate, filter with MERV 13 or HEPA.',
    ],
    words: [
      { term: 'TWA', means: 'time-weighted average: an exposure averaged over a shift, usually 8 hours' },
      { term: 'ppm', means: 'parts per million of a gas in air' },
      { term: 'short-term test', means: 'a radon test of 2 to 90 days; a snapshot, usually 2 to 7' },
      { term: 'MERV', means: 'a rating of how well an air filter traps particles; higher is finer' },
    ],
    homework: {
      deed: 'Do a 20-minute air walk-through of your home and rank three findings',
      how: '1. Walk every room with a notebook. 2. Check: CO alarm dates, any fuel-burning appliance and its vent, bathroom and kitchen fans, damp spots, the garage door. 3. List three findings and rank them by how fast each could hurt someone. 4. Do not touch gas or electrical parts; if something looks wrong, call a professional.',
      link: 'https://www.epa.gov/indoor-air-quality-iaq',
    },
  },

  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'eh302-8',
    title: 'Waste practice: audits, diversion and incompatible mixes',
    minutes: 13,
    goals: [
      'Calculate a diversion rate from tonnage',
      'Decide whether a waste is corrosive from its pH',
      'Keep incompatible chemicals apart and label a container correctly',
    ],
    steps: [
      {
        say: "Waste practice means measuring what you throw away and handling hazards without making them worse. Three skills today.",
        board: {
          title: 'EH 302 · Lesson 8: Waste practice',
          lines: [
            'A waste audit and the diversion rate',
            'Reading pH for a corrosive waste',
            'Incompatible chemicals: never mix',
            'Labels that keep people safe',
          ],
        },
      },
      { say: 'Audits in many places find that food scraps, paper and packaging are most of a home’s trash. A few swaps in those three can cut a lot.' },
      { say: 'You cannot reduce what you do not measure. A waste audit weighs what a home, shop or town throws away, split by kind.' },
      {
        say: 'The headline number is the diversion rate: the share of waste kept out of the landfill by recycling and composting.',
        board: {
          title: 'Diversion rate',
          lines: [
            'total = landfill + recycled + composted',
            'diverted = recycled + composted',
            'diversion rate = diverted ÷ total × 100',
            'Example: 2 tons diverted of 10 total = 20%',
          ],
        },
      },
      {
        solve: {
          title: 'A town’s diversion rate',
          prompt: 'In a year a town sent 6,500 tons to the landfill, recycled 2,500 tons and composted 1,000 tons. What is its diversion rate, in percent?',
          answer: 35,
          tolerance: 0.5,
          unit: '%',
          accept: ['35%', '35 percent'],
          hints: [
            'Total = 6,500 + 2,500 + 1,000.',
            'Total is 10,000 tons; diverted is 2,500 + 1,000 = 3,500.',
            '3,500 ÷ 10,000 × 100 = ?',
          ],
          solution: 'Total = 10,000 tons. Diverted = 2,500 + 1,000 = 3,500 tons. 3,500 ÷ 10,000 = 0.35, so 35%.',
          after: 'The easy error is dividing by the landfill tons alone. The denominator is everything the town handled.',
        },
      },
      {
        check: {
          ask: 'A diversion rate goes from 20% to 30%, but total waste also grows a lot. Which statement is fair?',
          replies: ['The town made less waste', 'A bigger share avoids landfill, but reducing waste, the top step, still matters', 'Landfilling fell by half', 'Recycling is now perfect'],
          right: 1,
          why: 'Diversion is a share, not a total. Recycling more helps, but reduce comes first on the hierarchy: the least waste is waste never made.',
        },
      },
      { say: 'Recycling pays only when it is clean. A rinsed can and flat cardboard help; a greasy box or a bag of mixed items can send the whole load to landfill.' },
      { say: 'Now a hazard. Corrosive waste is judged by pH: 2 or lower, or 12.5 or higher. Recall the scale is logarithmic. Each unit is a tenfold change.' },
      {
        solve: {
          title: 'Is it corrosive?',
          prompt: 'A shop’s used degreaser has a pH of 12.8 and nothing else is wrong with it. By the pH rule, is it corrosive? Type yes or no.',
          answer: 'yes',
          accept: ['Yes', 'corrosive', 'yes, corrosive'],
          hints: [
            'The corrosive range is pH 2 or lower, or 12.5 or higher.',
            'Compare 12.8 with 12.5.',
            '12.8 is higher than 12.5.',
          ],
          solution: '12.8 is at or above 12.5, so the waste is corrosive and counts as hazardous waste under the pH rule. A pH of 7 would be neutral; 11 would not be corrosive by this rule.',
          after: 'It is not only acids. Strong cleaners, drain openers and degreasers are bases, and they burn skin just as acids do.',
        },
      },
      { say: 'Never test an unknown liquid by smelling or tasting it. Treat it as hazardous, leave it sealed, and call your county’s waste program for advice.' },
      { say: 'Next, a rule that has hurt many people: never mix chemicals to "clean up" or "make a stronger cleaner". Some pairs release toxic gas.' },
      {
        say: 'The classic pair is bleach with ammonia, which makes chloramine vapor. Bleach with acids, such as some toilet cleaners, can release chlorine gas.',
        board: {
          title: 'Never mix',
          lines: [
            'bleach + ammonia: chloramine gas',
            'bleach + acid cleaner: chlorine gas',
            'oxidizers + fuels or solvents: fire risk',
            'Keep each in its own labeled container',
          ],
        },
      },
      { say: 'If you smell something sharp after chemicals mix, leave at once, get fresh air and call Poison Control at 1-800-222-1222 in the U.S.' },
      {
        say: 'Safe storage follows a few rules. Keep products apart by type, put a tray under liquids, and keep containers closed and off the floor.',
        board: {
          title: 'Safe storage',
          lines: [
            'Group by hazard: oxidizers, acids, bases, fuels',
            'A tray or tub catches any leak',
            'Keep lids closed, labels facing out',
            'Heavy items low; nothing stacked over a leaker',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting a shop’s waste shelf',
          at: 0,
          intro: 'Come to the demonstration table. A small shop’s back room is laid out here. Decide what may sit side by side.',
          steps: [
            {
              do: 'Read the shelf',
              see: 'On one shelf: a jug of bleach, a bottle of ammonia cleaner, a can of mineral spirits, a bag of pool shock, and a gas can. The jug has a small leak.',
            },
            {
              do: 'Separate the pair',
              ask: 'Which two items must be kept apart most urgently, and why?',
              replies: ['The gas can and the bag, because both are heavy', 'Bleach and ammonia cleaner, because a leak could make toxic gas', 'The mineral spirits and the gas can, because they match'],
              right: 1,
              why: 'A leaking bleach jug beside ammonia is the dangerous pair. Move them to different shelves, with the leaking one in a tray, and fix the leak before anything else.',
            },
            {
              do: 'Look at the waste container',
              see: 'A drum for spent solvent has a handwritten tag: "waste." The lid is off, and there is no date and no description.',
            },
            {
              do: 'Fix the label',
              ask: 'What should a hazardous waste container show?',
              replies: ['Nothing, as long as it is full', 'The words "Hazardous Waste", what it is, and the date it began collecting; kept closed', 'Only the owner’s name'],
              right: 1,
              why: 'Containers must be closed, labeled "Hazardous Waste" with what is in them, and dated as the rules require for the shop’s category. Check your state, because details vary.',
            },
          ],
          record: 'In your own words: why is an open, unlabeled container a safety problem and not only a paperwork one?',
          after: 'Labels tell the next person what they are holding. That person might be you, in a hurry, or a firefighter.',
        },
      },
      {
        check: {
          ask: 'Why must a hazardous waste container stay closed except when waste is being added?',
          replies: ['It keeps the label clean', 'It keeps vapors in and prevents spills and fires', 'It makes the waste weigh more', 'It is only a paperwork rule'],
          right: 1,
          why: 'An open container lets vapors escape into the room and spills reach the floor. Closed lids prevent exposure and fire, which is why the rule exists.',
        },
      },
      { say: 'Used oil, car batteries and fluorescent lamps have their own recycling paths. Many places take them free, often outside the hazardous rules.' },
      {
        explain: {
          ask: 'Explain in your own words why you should never mix leftover cleaners in one container.',
          look: ['gas', 'toxic', 'react', 'label', 'separate', 'fire', 'unknown'],
          model: 'Some chemicals react with each other and give off toxic gas, heat or fire. A mixed container is also unlabeled in effect, so nobody knows what is in it. Keep each product in its own labeled container and take it to a hazardous waste program.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Diversion rate is recycled plus composted tons divided by the total, times 100; reduce still comes first.',
      'A waste with pH 2 or lower, or 12.5 or higher, is corrosive and so hazardous.',
      'Never mix chemicals: bleach with ammonia or acids makes toxic gas.',
      'Hazardous waste containers stay closed and carry a "Hazardous Waste" label, a description and a date.',
    ],
    words: [
      { term: 'diversion rate', means: 'the share of waste kept out of the landfill by recycling and composting' },
      { term: 'waste audit', means: 'weighing and sorting waste to see what is thrown away' },
      { term: 'corrosive', means: 'having a pH of 2 or lower, or 12.5 or higher; it eats metal and burns skin' },
      { term: 'incompatible', means: 'chemicals that react dangerously when mixed' },
    ],
    homework: {
      deed: 'Run a one-week home waste audit and work out your diversion rate',
      how: '1. For seven days, weigh your trash bag and your recycling and compost separately on a bathroom scale (stand on it with and without the bag). 2. Add up each. 3. Work out diversion = (recycling + compost) ÷ total × 100. 4. Write one change that would reduce waste, not just divert it. Use gloves for dirty items and never open sealed hazardous containers.',
      link: 'https://www.epa.gov/recycle',
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'eh302-9',
    title: 'On the job: a water plant operator’s shift',
    minutes: 14,
    goals: [
      'Read an operating log and spot the trend that needs action',
      'Check turbidity readings against the filter standard',
      'Write a shift handoff note the next operator can act on',
    ],
    steps: [
      {
        say: "Now we go to work. Picture 6 AM: you are the operator arriving at a small surface-water plant after a night of heavy rain.",
        board: {
          title: 'EH 302 · Lesson 9: The operator’s shift',
          lines: [
            'The case: a plant after a night of rain',
            'The tools: the log, the bench tests, SCADA',
            'The standard: filtered turbidity limits',
            'The result: a handoff note to the next shift',
          ],
        },
      },
      { say: 'Operators are licensed. In the U.S. the state certifies them in grades by system size, and they keep learning to keep the license.' },
      {
        say: 'Your tools are simple. A daily operating log, bench tests you run yourself, and a computer screen called SCADA that shows the plant live.',
        board: {
          title: 'The operator’s tools',
          lines: [
            'Operating log: flow, turbidity, chlorine, pH, by the hour',
            'Bench tests: turbidimeter, chlorine kit, pH meter',
            'SCADA: live screens, trends and alarms',
            'Monthly operating report: sent to the state',
          ],
        },
      },
      { say: 'SCADA means supervisory control and data acquisition: a live dashboard with alarms. It never replaces the operator’s own bench test.' },
      { say: "The log is a legal record. Entries carry a time and your initials, and they are never erased or overwritten; a mistake gets one line through it." },
      {
        say: "Here is the standard. With conventional filtration, filtered water must be 0.3 NTU or less in 95 percent of readings, and never over 1 NTU.",
        board: {
          title: 'Filtered water turbidity',
          lines: [
            '0.3 NTU or less in 95% of monthly readings',
            'Never above 1 NTU, at any time',
            'Each filter is watched on its own',
            'Rising turbidity can hide germs like Cryptosporidium',
          ],
        },
      },
      {
        solve: {
          title: 'How many readings may exceed?',
          prompt: 'A filter was read 240 times this month. The standard is 0.3 NTU or less in 95% of readings. At most how many readings may be over 0.3 NTU and still meet it?',
          answer: 12,
          tolerance: 0,
          unit: 'readings',
          accept: ['12 readings'],
          hints: [
            '5% of readings may be over.',
            '5% of 240 is 0.05 × 240.',
            '0.05 × 240 = ?',
          ],
          solution: '95% must be at or under 0.3 NTU, so 5% may be over. 0.05 × 240 = 12 readings. None may ever top 1 NTU, so one reading at 1.2 would be a violation by itself.',
          after: 'Operators track this count through the month, not at the end of it.',
        },
      },
      { say: "Your first job each morning is a round. Read the log, walk each unit, take your own readings and compare them with what the screen says." },
      {
        lab: {
          title: 'Reading the overnight log',
          at: 1,
          intro: 'Come to the testing bench. Bettina has the overnight log from the plant on her slate. Tell me what you see.',
          steps: [
            {
              do: 'Read the turbidity column',
              see: 'Filter 2’s filtered-water turbidity by the hour: 0.08, 0.09, 0.11, 0.18, 0.26, 0.41. The river’s raw turbidity climbed from 12 to 85 NTU.',
            },
            {
              do: 'Judge the trend',
              ask: 'Filter 2 now reads 0.41 NTU and is rising. What is the right reading of that?',
              replies: ['Fine, since it is under 1 NTU', 'A problem developing: over 0.3 and climbing; act now, before it reaches 1', 'Instrument error, so ignore it'],
              right: 1,
              why: 'The standard is 0.3 for 95% of readings, and 1 NTU is a hard ceiling. A steady climb after a storm means something needs a change now, not at the limit.',
            },
            {
              do: 'Check the chlorine column',
              see: 'Plant residual is 1.1 mg/L, but the tap at the end of the system read 0.2 mg/L at midnight. The log note says only: "dosed up a bit."',
            },
            {
              do: 'Pick the first action',
              ask: 'Which action fits first?',
              replies: ['Take filter 2 out of service or lower its rate, then rerun a jar test for alum', 'Do nothing until the report is due', 'Turn off the chlorine to save money'],
              right: 0,
              why: 'A filter with rising turbidity may be breaking through. Take it off line or slow it, retune the coagulant dose for the muddy river, and tell the manager. Document every move.',
            },
          ],
          record: 'In your own words: why is a trend more useful than a single reading?',
          after: 'Anyone can read a number. Operators read the direction of the numbers.',
        },
      },
      { say: "A trend can call for a change. If raw turbidity jumps, the coagulant dose may need to rise within the hour, and a jar test picks the new dose." },
      { say: 'Notice the log said only "dosed up a bit." That is a poor entry. A good entry says what changed, by how much, when and why.' },
      {
        check: {
          ask: 'Which log entry is the most useful?',
          replies: ['Chlorine up some', '2:15 AM: raised chlorine dose 2.0 to 2.6 mg/L because end-of-system residual fell to 0.2', 'Handled it', 'Chlorine OK, I think'],
          right: 1,
          why: 'It has a time, the before and after numbers, and the reason. The next operator can follow it, and an inspector can too.',
        },
      },
      {
        check: {
          ask: 'SCADA shows chlorine at 1.1 mg/L, but your bench kit reads 0.4. What do you do?',
          replies: ['Trust the screen, since it is automatic', 'Trust the bench check for now, tell maintenance, and have the sensor checked', 'Average the two numbers', 'Ignore both until morning'],
          right: 1,
          why: 'A hand test by a trained operator is the check on the sensor. When they disagree, act on the safer reading, keep testing and get the instrument looked at.',
        },
      },
      { say: 'Ethics is plain here. Never change a number in a log to look better. A falsified record is a crime, and it buries the problem.' },
      { say: 'If a limit is broken, the system must tell the state and, for serious cases, its customers. That is how the public stays protected.' },
      {
        say: 'The end of your shift is a handoff. The next operator walks in cold. Give the facts first: what happened, what you did, what to watch.',
        board: {
          title: 'A handoff note',
          lines: [
            'What happened: the numbers, with times',
            'What you did: changes made and why',
            'What to watch: the next check and its limit',
            'Who was told: manager, state, others',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a handoff note of 40 to 110 words for the next operator. Include: filter 2’s turbidity rising to 0.41 NTU, your action, the end-of-system chlorine of 0.2 mg/L, and what to check next.',
          starter: 'Everything is fine, nothing to report.',
          tests: [
            { name: 'between 40 and 110 words', words: [40, 110] },
            { name: 'names turbidity', uses: 'turbidity', flags: 'i' },
            { name: 'names chlorine', uses: 'chlorine', flags: 'i' },
            { name: 'includes numbers', count: '\\d', min: 3 },
            { name: 'says what to watch or check next', uses: 'watch|check|recheck|next', flags: 'i' },
            { name: 'avoids vague words', lacks: '\\b(stuff|things)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what happened: filter 2 turbidity rose from 0.08 to 0.41 NTU overnight after the storm.',
            'Then what you did, and then what the next operator should check, and when.',
          ],
          solution: 'Handoff, 6 AM. Raw turbidity rose from 12 to 85 NTU overnight with the storm. Filter 2 filtered turbidity climbed from 0.08 to 0.41 NTU, so I lowered its rate and raised the alum dose. End-of-system chlorine fell to 0.2 mg/L at midnight, and I raised the dose from 2.0 to 2.6 mg/L. Please recheck filter 2 every hour and the system tap at noon. Call the manager if turbidity passes 0.5 NTU.',
          review: 'Look for specific numbers with times, what action was taken and why, and a clear next check with a limit.',
          after: 'That is a note an employer would be glad to receive. It is short and the next person can act on it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what makes a good operating log entry and a good handoff.',
          look: ['time', 'numbers', 'reason', 'next', 'watch', 'specific', 'record'],
          model: 'A good entry says when, what changed, by how much and why. A good handoff gives the facts, what was done and what to check next, so the next operator can act without guessing. Both are honest records.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Operators use a log, bench tests and SCADA, and read trends, not single numbers.',
      'Conventional filters must stay at or under 0.3 NTU in 95% of readings and never exceed 1 NTU.',
      'A log entry has a time, numbers and a reason; falsifying a record is never acceptable.',
      'A handoff note gives what happened, what you did, what to watch and who was told.',
    ],
    words: [
      { term: 'SCADA', means: 'supervisory control and data acquisition: live plant screens with alarms' },
      { term: 'NTU', means: 'nephelometric turbidity unit: the measure of cloudiness in water' },
      { term: 'operating log', means: 'the record of readings and actions an operator keeps each shift' },
      { term: 'handoff', means: 'the notes passed from one shift to the next' },
    ],
    homework: {
      deed: 'Write a shift-style summary of your utility’s water quality report',
      how: '1. Open your utility’s latest annual water quality report. 2. Pick turbidity or chlorine data. 3. Write a handoff-style note of 5 to 8 lines: what was measured, the limit, the result, and one thing to watch. 4. Keep it, and send it to a friend or family member to read.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'eh302-10',
    title: 'On the job: a private well after a flood',
    minutes: 14,
    goals: [
      'Walk a well site and spot the ways surface water gets in',
      'Read a well-water lab report and decide what the family should do',
      'Write a plain-language results letter that stays within the job',
    ],
    steps: [
      {
        say: "A county health department gets a call. A family with a private well had water in their yard after a flood, and they want to know if it is safe.",
        board: {
          title: 'EH 302 · Lesson 10: A well after a flood',
          lines: [
            'The case: a flooded well and a worried family',
            'The tools: well record, sample form, lab report',
            'The standard: no coliform or E. coli in drinking water',
            'The result: a letter the family can use',
          ],
        },
      },
      { say: 'You are the sanitarian: an environmental health professional who checks water, food and housing. You work on the water, not on illness.' },
      {
        say: 'You start with questions before a bottle. Where is the well, how deep, how old, where is the septic tank, and what did the flood reach?',
        board: {
          title: 'The well record',
          lines: [
            'Depth, age, casing and cap type',
            'Distance to septic tank and animal pens',
            'Did floodwater cover the wellhead?',
            'Past test results, if any',
          ],
        },
      },
      { say: 'A sound well has a sealed cap, a casing that rises above ground and soil sloped away from it. Floodwater over a cracked casing can carry in germs.' },
      {
        lab: {
          title: 'Walking the wellhead',
          at: 2,
          intro: 'Come to the sampling station. This is the family’s yard. I want you to walk the wellhead the way a sanitarian would.',
          steps: [
            {
              do: 'Look at the casing and cap',
              see: 'The steel casing rises about a foot above the ground. The cap is cracked at one bolt, and a muddy line on the casing sits above the cap’s height.',
            },
            {
              do: 'Read the water line',
              ask: 'The mud line is higher than the cap. What does that tell you?',
              replies: ['Floodwater covered the cap, so contaminated water may have entered', 'Nothing, since mud is only dirt', 'The well is deeper than thought'],
              right: 0,
              why: 'Floodwater above the cap could have run into the well through the crack. That is a likely way for bacteria to get in, so the well needs testing and disinfection.',
            },
            {
              do: 'Check the surroundings',
              see: 'The septic tank is about 60 feet away, uphill. A pasture fence stands 30 feet off, and horse manure lies in the mud near the wellhead.',
            },
            {
              do: 'Take the sample',
              ask: 'What is the right way to take a bacteria sample at the kitchen tap?',
              replies: ['Fill any clean jar from the tap right away', 'Remove the aerator, flush 2–3 minutes, fill the sterile bottle, label, chill', 'Dip a bottle in the well from the top'],
              right: 1,
              why: 'This is lesson 2’s method. A rushed or dirty sample can give a false result in either direction, and the family will act on what you report.',
            },
          ],
          record: 'In your own words: name two things you saw at the well that could let germs in.',
          after: 'A site visit explains the lab result before it arrives. The two together tell the story.',
        },
      },
      { say: 'Three days later the lab report comes back. Total coliform: present. E. coli: absent. Nitrate: 3.1 mg/L as nitrogen. Read each against its limit.' },
      {
        say: 'Here is how to read it. For a drinking water sample, the goal is no coliform at all. Any coliform means a way in exists, even without E. coli.',
        board: {
          title: 'The result, line by line',
          lines: [
            'Total coliform: PRESENT. Goal: none. Action needed.',
            'E. coli: absent. Good, but not the whole story.',
            'Nitrate: 3.1 mg/L as N. Limit 10. Fine.',
            'Verdict: unsafe to drink untreated until fixed and retested',
          ],
        },
      },
      {
        check: {
          ask: 'The report shows coliform present and E. coli absent. What is the best advice for the family?',
          replies: ['The water is fine, since E. coli is absent', 'Boil or use bottled water, disinfect the well, retest', 'Drink it, but only the cold tap', 'Move out of the house'],
          right: 1,
          why: 'Coliform present means the well is open to the surface. Use safe water now, disinfect, fix the cap, and retest after. E. coli absent is good luck, not clearance.',
        },
      },
      {
        say: 'Safe water now means a rolling boil for one minute, or three above 6,500 feet, cooled covered in a clean container. Or bottled water.',
        board: {
          title: 'Safe water for the family now',
          lines: [
            'Boil: rolling boil 1 minute (3 above 6,500 ft)',
            'Or use bottled water',
            'For drinking, teeth, food, dishes, ice and hands',
            'Bathing: keep it out of the mouth; skip it with cuts',
          ],
        },
      },
      { say: 'Disinfecting a well means chlorinating it by the health department’s steps, flushing it, then testing again. Follow your state’s steps.' },
      { say: "Families ask the hard question: did the flood hurt us? Say what the sample showed, and say you cannot tell what any illness came from." },
      { say: "Keep a file: the well record, chain of custody, lab report and your letter. If the case is questioned later, the file is your proof." },
      { say: 'Stay in your role. You advise on the water. If someone is sick, say to call a doctor, and do not guess a diagnosis.' },
      {
        check: {
          ask: 'A neighbor’s well shows nitrate at 12 mg/L as N, and an infant drinks formula there. What is the best advice?',
          replies: ['It is about the limit, so it is fine', 'Over the limit of 10: use bottled water for formula, and ask the baby’s doctor', 'Boiling fixes it, so boil it', 'Add chlorine to the formula water'],
          right: 1,
          why: 'Nitrate is over its limit of 10 mg/L as N. Boiling concentrates it. Safe water is needed for the baby now, and the doctor, not the sanitarian, advises on the infant.',
        },
      },
      { say: 'Be honest about what is not known. Say "this sample showed", not "your water is poisoned". Say what you will do next and by when.' },
      {
        code: {
          title: 'Write the results letter',
          kind: 'write',
          prompt: 'Write a letter paragraph of 60 to 130 words to the family: say the total coliform result, what they should do now about drinking water, and when to retest. Use plain words.',
          starter: 'Your water has problems.',
          tests: [
            { name: 'between 60 and 130 words', words: [60, 130] },
            { name: 'says coliform', uses: 'coliform', flags: 'i' },
            { name: 'tells them to boil or use bottled water', uses: 'boil|bottled', flags: 'i' },
            { name: 'says to retest', uses: 'retest|test again|another test|new test', flags: 'i' },
            { name: 'plain words, no "MCL"', lacks: '\\bMCL\\b' },
            { name: 'does not guess a diagnosis', lacks: 'diagnos|you have|you caught', flags: 'i' },
          ],
          hints: [
            'Start with the finding: the sample showed coliform bacteria, which means germs can get into the well.',
            'Then the action: boil for one minute or use bottled water, disinfect the well, and retest afterward.',
          ],
          solution: 'Dear Mr. and Mrs. Ortiz: The sample taken from your kitchen tap on Tuesday showed coliform bacteria. This means germs can get into your well, likely through the cracked cap after the flood. E. coli was not found, and your nitrate level is well under the limit. Until the problem is fixed, please boil your water at a rolling boil for one minute, or use bottled water. Replace the cracked cap, disinfect the well using the steps enclosed, and then we will retest. If anyone feels ill, please call your doctor.',
          review: 'Look for the result in plain words, a clear safe-water step, a retest, and no overreach into diagnosis.',
          after: 'Plain, kind and specific. A family can act on that letter tonight.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write what the sanitarian does and does not do for the family.',
          example: 'Checks the well, takes the sample, explains the result and the next steps. Does not diagnose illness; sends sick people to a doctor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A site visit and a lab report together explain a water problem: where it could get in, and what is in it.',
      'Any coliform in a drinking water sample means the well is open to the surface; E. coli absent is not clearance.',
      'Safe water meanwhile: a rolling boil for one minute (three above 6,500 ft) or bottled water.',
      'A results letter uses plain words, gives clear steps and stays within the job; sick people see a doctor.',
    ],
    words: [
      { term: 'sanitarian', means: 'an environmental health professional who inspects water, food and housing' },
      { term: 'wellhead', means: 'the top of a well: the casing, cap and ground around it' },
      { term: 'casing', means: 'the pipe lining a well to keep out surface water and soil' },
      { term: 'rolling boil', means: 'a boil with large bubbles that cannot be stirred away' },
    ],
    homework: {
      deed: 'Draft a plain-language results letter from a sample water report',
      how: '1. Use your utility’s report, or invent a result such as "total coliform present, E. coli absent, nitrate 3.1 mg/L as N". 2. Write a 100-word letter to a made-up family explaining one result, what to do and when to retest. 3. Use no jargon. 4. Read it aloud to someone and fix what confused them.',
      link: 'https://www.epa.gov/privatewells',
    },
  },

  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'eh302-11',
    title: 'On the job: a school’s indoor air complaint',
    minutes: 14,
    goals: [
      'Run the steps of an indoor air investigation, from interview to report',
      'Use carbon dioxide as a clue to ventilation',
      'Write findings and recommendations a facility manager can act on',
    ],
    steps: [
      {
        say: "A school’s facility manager emails you. Teachers in Room 12 say headaches and stuffy air come on every cold morning. What do you do first?",
        board: {
          title: 'EH 302 · Lesson 11: A school’s air',
          lines: [
            'The case: complaints from one classroom',
            'The tools: checklist, CO and CO₂ meter, moisture meter',
            'The standard: ventilation and no combustion gases',
            'The result: a short report with recommendations',
          ],
        },
      },
      { say: 'You start by listening, not measuring. Ask when the symptoms start, who has them, whether they ease on weekends, and what changed recently.' },
      {
        say: 'Patterns are your first data. Symptoms that start at school and fade at home point to the building. Then you walk and measure.',
        board: {
          title: 'The investigation',
          lines: [
            '1. Interview: who, where, when, what changed',
            '2. Walk-through with a checklist (EPA’s Tools for Schools)',
            '3. Measure: CO, CO₂, temperature, humidity, moisture',
            '4. Report: findings, likely causes, actions',
          ],
        },
      },
      { say: 'EPA publishes a free program, Indoor Air Quality Tools for Schools. Its checklists are what many districts use, so you need not invent your own.' },
      { say: 'A handheld meter reads carbon dioxide. People breathe it out, so it rises in a full room with too little fresh air. It is a clue, not a poison.' },
      {
        say: 'Outdoor air holds about 420 ppm of CO₂. A common rule of thumb is that a classroom well above 1,000 ppm is not getting enough fresh air.',
        board: {
          title: 'CO₂ as a clue',
          lines: [
            'Outdoors: about 420 ppm',
            'Rule of thumb: over 1,000 ppm = weak ventilation',
            'CO₂ rise = indoor reading − outdoor reading',
            'It points to air supply, not to a specific poison',
          ],
        },
      },
      {
        solve: {
          title: 'How far above outdoors?',
          prompt: 'At 9:30 AM, Room 12 reads 1,350 ppm of CO₂ with students present. Outdoors it reads 420 ppm. By how many ppm is the room above outdoors?',
          answer: 930,
          tolerance: 0,
          unit: 'ppm',
          accept: ['930 ppm'],
          hints: [
            'Subtract the outdoor reading from the room reading.',
            '1,350 − 420 = ?',
            'The answer is in the 900s.',
          ],
          solution: '1,350 − 420 = 930 ppm above outdoors. The room is well past the 1,000 ppm rule of thumb, so the air supply is likely too low for the number of people.',
          after: 'Next: find out why. A closed damper, a stopped fan or a blocked vent are the usual suspects.',
        },
      },
      { say: "Measure temperature and humidity too. A room that is too hot, too cold or too dry can cause headaches and sore throats with no pollutant at all." },
      { say: "A moisture meter finds wet drywall behind paint. Mold needs water, so fix the leak first and dry the wet material within a day or two." },
      {
        lab: {
          title: 'Measuring Room 12',
          at: 0,
          intro: 'Come to the demonstration table. This is Room 12, set out as a plan with the readings. Let us read them together.',
          steps: [
            {
              do: 'Read the CO₂ trend',
              see: 'At 7:30 AM, empty, CO₂ is 480 ppm. By 10 AM, with 28 students, it is 1,500. The supply vent is covered with a paper sign.',
            },
            {
              do: 'Read the CO reading',
              see: 'Carbon monoxide in the room reads 0 ppm. In the boiler room next door, a hallway sensor reads 12 ppm, and the boiler flue shows soot.',
            },
            {
              do: 'Choose the urgent item',
              ask: 'Which finding needs action the same day?',
              replies: ['The covered supply vent', 'CO and soot near the boiler, a possible combustion leak', 'The 480 ppm morning reading'],
              right: 1,
              why: 'CO can kill. Any CO near fuel equipment needs the boiler contractor or the gas utility now, and a building check. Ventilation is a fix for this week.',
            },
            {
              do: 'Choose the cheap fix',
              ask: 'What simple fix probably helps the stuffy air?',
              replies: ['Open the vent by removing the sign, and check the fan and damper', 'Add air freshener', 'Close the door tighter'],
              right: 0,
              why: 'A blocked supply vent cuts the fresh air. Uncovering it and having maintenance check the fan and damper is cheap, and the CO₂ reading will show whether it worked.',
            },
          ],
          record: 'In your own words: why did you handle the boiler finding before the vent?',
          after: 'Rank by speed of harm, as in lesson 7. Then recheck after every fix. The meter tells you if it worked.',
        },
      },
      {
        say: 'When you recommend actions, rank them. Same-day items first, then this week, then longer jobs, and recheck after each fix.',
        board: {
          title: 'Rank the recommendations',
          lines: [
            'Same day: combustion gases, a sounding CO alarm',
            'This week: blocked vents, leaks, broken fans',
            'This term: filter schedules, training, duct work',
            'Recheck with new readings after each fix',
          ],
        },
      },
      { say: 'After a fix, you go back. A second visit with new readings shows whether it worked, or shows you were wrong. Both results are useful.' },
      { say: 'If a CO alarm sounds in a school, it is not a mystery to solve first. Evacuate, call 911 and the gas utility, and re-enter only when cleared.' },
      {
        check: {
          ask: 'At what point do you stop measuring and send everyone out?',
          replies: ['When any CO alarm sounds in the building', 'When CO₂ passes 600 ppm', 'Only after a teacher complains twice', 'When humidity reads 40%'],
          right: 0,
          why: 'A sounding CO alarm is an emergency: evacuate, call 911 and the gas utility, and re-enter only when cleared. Measuring comes after everyone is safe.',
        },
      },
      { say: 'Safe handling of people matters. A complaint is private health information. Share the findings with the manager, not names of who is ill.' },
      { say: 'Be careful with causes. Say "likely", and give the evidence. Never promise that a fix will end every symptom, because many things cause headaches.' },
      {
        check: {
          ask: 'The report says "Mold is making teachers sick." What is wrong with that sentence?',
          replies: ['Nothing; it is clear', 'It claims a cause and a harm the data did not show; say what was seen and measured', 'It is too short', 'It should name the teachers'],
          right: 1,
          why: 'An investigator reports what was seen and measured, and calls causes likely or unlikely. "Mold is making teachers sick" claims more than a walk-through can prove.',
        },
      },
      {
        code: {
          title: 'Write the findings',
          kind: 'write',
          prompt: 'Write a short report of 60 to 140 words to the facility manager. Give the CO₂ readings, the covered vent, the boiler CO finding and soot, and what you recommend, in order of urgency.',
          starter: 'The air is bad in Room 12. Please fix it.',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'mentions carbon dioxide or CO₂', uses: 'carbon dioxide|CO2|CO₂', flags: 'i' },
            { name: 'mentions carbon monoxide or CO', uses: 'carbon monoxide|\\bCO\\b', flags: 'i' },
            { name: 'includes numbers', count: '\\d', min: 3 },
            { name: 'makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'says likely, not certain', uses: 'likely|probably|appears', flags: 'i' },
          ],
          hints: [
            'Findings first: CO₂ rose from 480 to 1,500 ppm during class, and the supply vent was covered.',
            'Then the urgent one: CO at 12 ppm and soot near the boiler. Recommend the boiler be checked the same day.',
          ],
          solution: 'Findings, Room 12: Carbon dioxide rose from 480 ppm at 7:30 to 1,500 ppm by 10:00 with 28 students, and the supply vent was covered by a sign. This likely means weak ventilation. Separately, a sensor near the boiler read 12 ppm of carbon monoxide, and the flue shows soot. I recommend, first, that the boiler contractor and gas utility inspect it today. Second, uncover the vent and have maintenance check the fan and damper. Third, I will recheck CO₂ on Thursday.',
          review: 'Look for numbers, urgency in the right order, cautious wording about cause, and a clear recommendation.',
          after: 'That is a report a manager can act on within the hour, which is the test of a good one.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the four steps of an indoor air investigation and which one you would not skip.',
          example: 'Interview, walk-through, measure, report. I would not skip the interview, because the pattern of who gets sick points to where to look.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An investigation runs interview, walk-through with a checklist, measurement, then a report.',
      'CO₂ well above outdoors, over about 1,000 ppm, is a clue that fresh air supply is weak.',
      'Combustion gases come first: CO near fuel equipment means act the same day.',
      'Reports state what was seen and measured, say "likely", keep health details private and give ranked actions.',
    ],
    words: [
      { term: 'ventilation', means: 'the supply of fresh outdoor air to a building' },
      { term: 'CO₂', means: 'carbon dioxide: breathed out by people; a clue to ventilation indoors' },
      { term: 'walk-through', means: 'an inspection on foot with a checklist, noting what is seen and smelled' },
      { term: 'damper', means: 'an adjustable plate in a duct that sets the air flow' },
    ],
    homework: {
      deed: 'Do a checklist walk-through of one room and write three findings',
      how: '1. Choose a classroom, office or room at home. 2. Look for: blocked vents, damp stains, visible dust, odors, whether windows open, and whether a fan runs. 3. Write three findings, stating only what you saw. 4. Add one recommendation per finding. Skip any gas, electrical or roof work.',
      link: 'https://www.epa.gov/iaq-schools',
    },
  },

  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'eh302-12',
    title: 'On the job: an auto shop’s waste, labels and SDS',
    minutes: 14,
    goals: [
      'Read a safety data sheet and find the hazards, protection and disposal advice',
      'Work out a small shop’s generator category',
      'Write a clear action list for a business owner',
    ],
    steps: [
      {
        say: "A small auto repair shop owner asks you: what am I supposed to do with all this stuff in the back room? Waste work is mostly answering that.",
        board: {
          title: 'EH 302 · Lesson 12: The shop’s waste',
          lines: [
            'The case: oil, solvent, batteries, towels, antifreeze',
            'The tools: SDS, labels, manifest, EPA ID number',
            'The standard: RCRA, plus workplace hazard rules',
            'The result: an action list for the owner',
          ],
        },
      },
      { say: 'Start with a list of everything that leaves the shop: used oil, antifreeze, brake cleaner, solvent, oily rags, old batteries and aerosol cans.' },
      {
        say: 'Each product comes with a safety data sheet, an SDS. It has sixteen sections, always in the same order. You learn which three matter most.',
        board: {
          title: 'The SDS, three key sections',
          lines: [
            'Section 2: hazards (the pictograms and warnings)',
            'Section 8: protection (gloves, goggles, ventilation)',
            'Section 13: disposal considerations',
            'The maker must give it; workers must be able to find it',
          ],
        },
      },
      { say: 'Bottle labels use standard pictograms: a flame for fire, a skull for poison, a corrosion symbol for burns. Learn them once, read them everywhere.' },
      {
        lab: {
          title: 'Reading a brake cleaner SDS',
          at: 0,
          intro: 'Come to the demonstration table. I have a brake cleaner’s safety data sheet laid open. Find three things on it for me.',
          steps: [
            {
              do: 'Read Section 2',
              see: 'A flame pictogram and an exclamation mark. "Extremely flammable aerosol. Causes skin irritation. May cause drowsiness or dizziness."',
            },
            {
              do: 'Find the protection',
              ask: 'Which section tells you which gloves and ventilation to use?',
              replies: ['Section 8, exposure controls and personal protection', 'Section 1, the product name', 'Section 16, other information'],
              right: 0,
              why: 'Section 8 is the one for protection: gloves, eye protection and ventilation. Section 2 says what the danger is; Section 8 says how to be protected from it.',
            },
            {
              do: 'Find the disposal advice',
              ask: 'Where would you look for how to dispose of the empty and leftover product?',
              replies: ['Section 13, disposal considerations', 'Section 9, physical properties', 'Section 4, first aid'],
              right: 0,
              why: 'Section 13 gives disposal guidance, usually "dispose according to local, state and federal rules". It tells you to check; it does not replace your county’s program.',
            },
          ],
          record: 'In your own words: which three SDS sections would you read first, and why?',
          after: 'An SDS is long, but you only need three parts to start. Nobody memorizes sixteen sections.',
        },
      },
      {
        say: 'Now the legal side. A shop that makes hazardous waste is a generator, and the category depends on kilograms a month, as you learned in lesson 4.',
        board: {
          title: 'The generator category',
          lines: [
            'Add up ALL hazardous waste made in a month',
            'VSQG: 100 kg or less · SQG: over 100, under 1,000',
            'LQG: 1,000 kg or more',
            'Weight: pounds ÷ 2.2 = kilograms',
          ],
        },
      },
      {
        solve: {
          title: 'Which category is the shop?',
          prompt: 'A shop makes 15 gallons of spent parts-washer solvent a month that is hazardous waste (solvent weighs 6.7 lb per gallon), plus 10 kg of other hazardous waste. Which category: VSQG, SQG or LQG? Type the letters.',
          answer: 'VSQG',
          accept: ['vsqg', 'very small quantity generator', 'very small'],
          hints: [
            'First, pounds of solvent: 15 × 6.7.',
            '15 × 6.7 = 100.5 lb, which is about 45.7 kg. Add 10 kg.',
            'About 55.7 kg is under 100.',
          ],
          solution: '15 gal × 6.7 lb = 100.5 lb. 100.5 ÷ 2.2 = 45.7 kg. Add 10 kg of other waste: about 55.7 kg a month. That is 100 kg or less, so the shop is a very small quantity generator (VSQG). Check your state, as some states have stricter rules.',
          after: 'Small shops are often VSQG. The category still does not let anyone pour things down a drain.',
        },
      },
      { say: 'In the U.S., used oil has its own rules. It is usually recycled, not thrown out; many shops send it out with a hauler.' },
      { say: 'Batteries, antifreeze and oily towels each have a standard path. Lead-acid batteries go back to the seller, and many shops launder their rags.' },
      { say: "Shops that ship hazardous waste off site may need an EPA ID number. Rules on who needs one vary by state, so the owner should ask the state agency." },
      { say: "Storage has time limits too. A large generator must ship within 90 days and a small one within 180. Very small ones follow their state’s rules." },
      { say: "Workers need training before they touch any of it: what each label means, where the SDS binder is, and what to do in a spill. Record who, and when." },
      { say: 'Ethics matters as much as the rules. Pouring solvent on the ground or down a drain is illegal and poisons water. If a shop does it, you report it.' },
      {
        check: {
          ask: 'The owner says "It is only a little solvent, so I will pour it down the floor drain." What is the right response?',
          replies: ['That is fine in small amounts', 'It is not allowed; collect it in a labeled closed container for proper disposal', 'Dilute it with water first', 'Pour it outside instead'],
          right: 1,
          why: 'Floor drains often lead to the sewer or the ground. Solvent damages treatment plants and groundwater. Collect it in a labeled, closed container and send it out properly.',
        },
      },
      {
        check: {
          ask: 'Which SDS section tells a worker what first aid to give after exposure?',
          replies: ['Section 4, first-aid measures', 'Section 13, disposal', 'Section 9, physical properties', 'Section 1, identification'],
          right: 0,
          why: 'Section 4 is the first-aid section: what to do for eyes, skin, swallowing and breathing. Workers should know where it is before an accident, not after.',
        },
      },
      {
        say: 'Last, tell the owner what to do. A good message is short, in plain words, with the steps in order and the reason for each.',
        board: {
          title: 'The owner’s action list',
          lines: [
            '1. Label every container; keep the lids closed',
            '2. Keep an SDS binder where workers can reach it',
            '3. Recycle oil, batteries and antifreeze',
            '4. Use a licensed hauler; keep every receipt',
          ],
        },
      },
      {
        code: {
          title: 'Write to the owner',
          kind: 'write',
          prompt: 'Write an email body of 70 to 150 words to the shop owner with four actions: labels, SDS, recycling, and keeping receipts. Give a reason for at least one.',
          starter: 'Just throw it out.',
          tests: [
            { name: 'between 70 and 150 words', words: [70, 150] },
            { name: 'mentions labels', uses: 'label', flags: 'i' },
            { name: 'mentions the SDS', uses: 'SDS|safety data sheet', flags: 'i' },
            { name: 'mentions recycling', uses: 'recycl', flags: 'i' },
            { name: 'mentions receipts or records', uses: 'receipt|record|manifest', flags: 'i' },
            { name: 'gives a reason', uses: 'because|so that|so you', flags: 'i' },
          ],
          hints: [
            'Number the steps: 1. label and close every container. 2. keep an SDS for each product within reach.',
            'Then 3. recycle used oil, batteries and antifreeze, and 4. keep receipts from the hauler. Add "because".',
          ],
          solution: 'Hi Dan, thanks for showing me the back room. Here is what I suggest. First, label every container with what is in it and keep lids closed, because a clear label protects the next person who reaches for it. Second, keep a safety data sheet for each product in a binder where workers can find it. Third, recycle used oil, batteries and antifreeze through a recycler or hauler. Fourth, keep the receipts and any manifests for three years, so you can prove where waste went. Call me with any questions.',
          review: 'Look for four clear steps in order, plain words, and at least one reason given.',
          after: 'Clear and kind. An owner will actually do what that email asks.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a shop owner needs both labels and a safety data sheet binder.',
          look: ['label', 'SDS', 'hazard', 'worker', 'protect', 'emergency', 'disposal'],
          model: 'The label warns anyone who picks up the container, and the SDS gives the full details: the hazards, protection and disposal. Together they tell workers and emergency crews what they are dealing with before something goes wrong.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'List everything that leaves the shop, then read the SDS: Section 2 hazards, 8 protection, 13 disposal.',
      'Generator category comes from the total kilograms of hazardous waste a month; pounds ÷ 2.2 gives kilograms.',
      'Used oil, batteries and antifreeze have standard recycling paths; nothing goes down a drain or on the ground.',
      'Tell the owner in a short, plain, numbered list with reasons; keep receipts and records.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: a sixteen-section document on a product’s hazards and handling' },
      { term: 'pictogram', means: 'a standard hazard symbol on a label, such as a flame or skull' },
      { term: 'generator', means: 'a business that produces hazardous waste' },
      { term: 'VSQG', means: 'very small quantity generator: 100 kg or less of hazardous waste a month' },
      { term: 'manifest', means: 'the paper that follows hazardous waste to a licensed site' },
    ],
    homework: {
      deed: 'Find the SDS for two household products and summarize each in five lines',
      how: '1. Pick two products from under your sink or in the garage. 2. Search "[product name] SDS" and open the maker’s sheet. 3. For each, write: the hazards (Section 2), the protection (Section 8) and the disposal advice (Section 13). 4. Do not open, mix or sniff any container.',
      link: 'https://www.osha.gov/hazcom',
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'eh302-13',
    title: 'Project: plan your home environmental health check',
    minutes: 13,
    goals: [
      'Set the scope of a home environmental health check and its safety limits',
      'Turn three questions, on water, air and waste, into things you can measure',
      'Write a plan another person could follow',
    ],
    steps: [
      {
        say: "For the last four lessons you build something real and keep it: a home environmental health check. Water, air and waste, in your own home.",
        board: {
          title: 'EH 302 · Lesson 13: Plan the project',
          lines: [
            'The project: a home environmental health check',
            'Output: a short report and a ranked action plan',
            'Four sittings: plan, collect, check, finish',
            'Today: scope, questions, safety rules, schedule',
          ],
        },
      },
      { say: "This is a real job in miniature. Health departments and consultants do these checks, and your report is the same kind of document." },
      {
        say: 'The report has four parts. Each answers one plain question about your home, and each uses what you learned in this class.',
        board: {
          title: 'The three questions',
          lines: [
            'Water: what is in my tap water, and does it meet standards?',
            'Air: is my home’s air safe: CO, radon, moisture, fresh air?',
            'Waste: what hazardous items do I hold, and where do they go?',
            'Then: a ranked action plan, worst first',
          ],
        },
      },
      { say: 'Scope means deciding what is in and what is out. Your own home or room is in. A neighbor’s house, a workplace or a pond you pass are out.' },
      { say: 'If you rent, ask your landlord before you change anything. Looking, testing alarms and filling in a log are fine. Repairs are not yours to do.' },
      {
        say: 'Safety rules come before data. This project never asks you to do anything risky, and these limits are part of the plan.',
        board: {
          title: 'Safety limits for the project',
          lines: [
            'Look, read and log; never open or mix chemicals',
            'No gas, electrical or roof work: call a professional',
            'Test only your own home and water',
            'Report, do not treat: no advice about anyone’s health',
          ],
        },
      },
      { say: 'Each question must become something you can measure or see. "Is my water okay?" is a feeling. "Is nitrate under 10 mg/L as N?" is a check.' },
      {
        check: {
          ask: 'Which of these is a good, checkable water question for the project?',
          replies: ['Is my water good?', 'Does my utility’s report show each contaminant under its limit?', 'Is water healthy?', 'Does my water seem fine to me?'],
          right: 1,
          why: 'A checkable question names the standard and the number to compare. You can answer it with a report and a result, and someone else can verify your answer.',
        },
      },
      {
        say: 'Plan your data in a sheet. For each item: what you measure, how, when, the limit you compare to, and where the result goes.',
        board: {
          title: 'The data plan (one row each)',
          lines: [
            'What: nitrate · How: utility report or lab test',
            'When: this week · Limit: 10 mg/L as N',
            'What: radon · How: short-term kit, 3 days',
            'Limit: 4.0 pCi/L · Result: ____',
          ],
        },
      },
      { say: "Cheap items first: the utility report is free, so is a CO alarm check, and a radon kit costs little. A lab water test is optional." },
      { say: "Only a state-certified lab’s water test counts. Your health department can name one. Skip cheap test strips, which are rough at best." },
      { say: "Plan four sittings of about 30 minutes over two weeks. Start the radon kit and any lab sample early, since they take days." },
      {
        check: {
          ask: 'Why start the radon kit and the lab water sample early in the project?',
          replies: ['They are the most fun', 'They take days to run or return, and waiting would block the rest', 'The rules require it first', 'They must be done on Monday'],
          right: 1,
          why: 'A short-term radon test runs for days, and labs take days more to return results. Start the slow parts first and do the quick ones while you wait.',
        },
      },
      { say: "Decide how you will know you are done: all three questions answered with data, a ranked action list, and a report someone else has read." },
      {
        code: {
          title: 'Write the project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 130 words: the three questions (water, air, waste), at least two things you will measure with numbers, and the date you will finish.',
          starter: 'I will check everything at home.',
          tests: [
            { name: 'between 60 and 130 words', words: [60, 130] },
            { name: 'covers water', uses: 'water', flags: 'i' },
            { name: 'covers air', uses: '\\bair\\b|radon|carbon monoxide', flags: 'i' },
            { name: 'covers waste', uses: 'waste|chemical|trash', flags: 'i' },
            { name: 'includes numbers', count: '\\d', min: 2 },
            { name: 'names a finish date or time', uses: '\\bby\\b|before|on [A-Z]|within|weeks?|days?', flags: '' },
          ],
          hints: [
            'Name each question: what is in my tap water, is my air safe, and what hazardous items do I keep.',
            'Add two measurements with their limits, such as radon against 4.0 pCi/L, and a finish date.',
          ],
          solution: 'My project is a home environmental health check, finished by December 20. For water, I will compare my utility’s annual report with its limits and, if I can, test my tap at a certified lab for nitrate and lead. For air, I will test every carbon monoxide alarm and run a 3-day radon kit, comparing the result with 4.0 pCi/L. For waste, I will list every hazardous product at home and find where each one goes. I will rank the findings by how fast they could hurt someone and write one page of actions.',
          review: 'Look for the three questions, at least two measurable items with limits, and a date.',
          after: 'That is a plan. If you cannot finish it, a plan this specific tells you exactly which part slipped.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the safety limits of this project, and the one you most need to remember.',
          example: 'Look and log, never open or mix chemicals, no gas or electrical work, only my own home, report and do not treat.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: a home environmental health check on water, air and waste, ending in a ranked action plan.',
      'Turn each question into something checkable: a number, its limit and how you will get it.',
      'Safety limits are part of the plan: look and log, no chemicals opened, no gas or electrical work, only your own home.',
      'Start the slow items, a radon kit and a lab sample, first, and fix a finish date.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'data plan', means: 'a list of what you will measure, how, when and against what limit' },
      { term: 'baseline', means: 'a first measurement to compare later results against' },
      { term: 'certified lab', means: 'a laboratory approved by the state to test drinking water' },
    ],
    homework: {
      deed: 'Write the plan and data sheet for your home environmental health check',
      how: '1. Write your three questions and your safety limits. 2. Make a data sheet with one row per item: what, how, when, limit. 3. Order any radon kit you need and find your utility’s water report. 4. Pick a finish date and write it at the top. If you rent, tell your landlord what you plan to do.',
      link: 'https://www.epa.gov/radon',
    },
  },

  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'eh302-14',
    title: 'Project: collect your data like a professional',
    minutes: 14,
    goals: [
      'Take a tap sample and run the radon and alarm checks correctly',
      'Record every measurement with its time, place and unit',
      'Inventory household chemicals without opening or mixing anything',
    ],
    steps: [
      {
        say: "Collect your data today, and collect it so that someone else would believe it. Everything you learned about samples applies at your own kitchen tap.",
        board: {
          title: 'EH 302 · Lesson 14: Collect the data',
          lines: [
            'Water: report first, then an optional lab sample',
            'Air: CO alarms and a radon kit',
            'Waste: an inventory by reading labels only',
            'Every number: time, place, unit, who',
          ],
        },
      },
      { say: "Start with water, from paper. Your utility’s annual report is free: find the source, the treatment and the detected contaminants with limits." },
      { say: "For lead, your home’s plumbing matters more than the plant. A house built before the late 1980s may have lead pipe or solder." },
      {
        say: 'A lead test uses a first-draw sample: water that sat in the pipes at least six hours, with no tap used overnight, taken first thing.',
        board: {
          title: 'First-draw lead sample',
          lines: [
            'No water used for at least 6 hours (overnight)',
            'Use the lab’s bottle; do not rinse it',
            'Fill from the cold kitchen tap; do not flush first',
            'Label, note the time, and send it in',
          ],
        },
      },
      { say: "Notice the difference from a bacteria sample, where you flush first. Different test, different rule: follow the lab’s own instructions." },
      {
        lab: {
          title: 'A tap sample, done right',
          at: 2,
          intro: 'Come to the sampling station. Cal will set up a kitchen tap, and you decide each step for a bacteria sample and then a lead sample.',
          steps: [
            {
              do: 'Prepare for bacteria',
              ask: 'For a bacteria sample, what do you do with the tap before filling?',
              replies: ['Flush it for two or three minutes', 'Let it drip all night', 'Fill right away with the first water'],
              right: 0,
              why: 'Bacteria samples use flushed water so they represent the water in the main. The lead sample is different: it wants water that sat in the pipes.',
            },
            {
              do: 'Prepare for lead',
              ask: 'For a first-draw lead sample, when is the sample taken?',
              replies: ['After running the tap 5 minutes', 'First thing in the morning, before any water has been used, after 6 hours or more', 'Right after a shower'],
              right: 1,
              why: 'Lead comes from plumbing, so the test wants water that sat in contact with it. That is why nobody uses the tap overnight.',
            },
            {
              do: 'Fill and label',
              see: 'Cal fills the bottle to the line without touching the rim, caps it, and writes on the label: kitchen tap, 6:52 AM, date, first draw. He puts the lab’s form in the box.',
            },
            {
              do: 'Check the record',
              ask: 'Which detail would make the result unusable if it were missing?',
              replies: ['The brand of the faucet', 'The time of collection and the place', 'The color of the cap'],
              right: 1,
              why: 'Without a time and place, the lab cannot tell how long the water stood or where it came from. You learned this in lesson 6.',
            },
          ],
          record: 'In your own words: how does a first-draw lead sample differ from a bacteria sample?',
          after: 'The lab’s instructions on the bottle are the rule. Follow them exactly, even if they differ from what you remember.',
        },
      },
      { say: 'Next, air. Test every carbon monoxide alarm with its test button, and write down the date on each and the replace-by date printed on the back.' },
      {
        say: 'For radon, a short-term kit goes in the lowest lived-in room, two to three feet off the floor, windows closed, for the days the kit says.',
        board: {
          title: 'Radon kit rules',
          lines: [
            'Lowest lived-in level; not a bathroom or kitchen',
            '2–3 ft off the floor, away from drafts and walls',
            'Closed windows and doors as the kit directs',
            'Write start and end times; seal and mail at once',
          ],
        },
      },
      {
        check: {
          ask: 'You put a radon kit in a room, then open the windows to air it out on day two. What is the effect?',
          replies: ['No effect, since radon is in the soil', 'The reading may be falsely low, so the test is not reliable', 'The reading will be falsely high', 'The kit will turn off'],
          right: 1,
          why: 'Open windows dilute the radon in the room, so the number is lower than the house’s normal level. Keep to the kit’s closed-house conditions, or the test is wasted.',
        },
      },
      { say: "Walk the house as in lesson 7. Note any fuel-burning appliance, whether its vent looks tight, damp spots, and whether the fans work." },
      { say: 'For waste, make an inventory by reading labels only. List each product, its hazard words (danger or warning), where it is kept and how much is left.' },
      {
        solve: {
          title: 'Convert your lead result',
          prompt: 'Your lab returns a first-draw lead result of 4 µg/L, and the lead action level is 15 µg/L. To compare in milligrams, write the action level in mg/L.',
          answer: 0.015,
          tolerance: 0.0005,
          unit: 'mg/L',
          accept: ['0.015 mg/L', '.015'],
          hints: [
            'Divide micrograms per liter by 1,000 to get milligrams per liter.',
            'Do it for 15 µg/L.',
            '15 ÷ 1,000 = ?',
          ],
          solution: '15 µg/L ÷ 1,000 = 0.015 mg/L. Your 4 µg/L is 0.004 mg/L. Either way the 4 is well under the 15 action level, though there is no known safe level of lead, so lower is always better.',
          after: 'Keep the unit the same all through your data sheet, so nobody misreads a row.',
        },
      },
      {
        say: 'Your data sheet needs the same fields on every row, so a stranger can read it. Set them up before you start.',
        board: {
          title: 'Every row of the sheet',
          lines: [
            'Item and what was measured',
            'Value and unit',
            'Date, time and place',
            'Method, and who took it',
          ],
        },
      },
      { say: "Handle your inventory safely: never open a container, sniff it or shake it. If one leaks, leave it, ventilate, and call your county waste program." },
      {
        check: {
          ask: 'While doing the inventory you find an unlabeled jar of liquid. What do you do?',
          replies: ['Open it and sniff to identify it', 'Leave it sealed, note where it is, and ask the county waste program', 'Pour it down the drain', 'Mix it with water to dilute it'],
          right: 1,
          why: 'Unknown liquids are treated as hazardous. Never open, sniff or mix them. Write down where it is and ask the county program how to handle it.',
        },
      },
      { say: 'Record as you go, not afterward. A phone photo of each label, alarm and kit setup, with the time stamp, makes your report easy to believe.' },
      {
        explain: {
          ask: 'Explain in your own words why a first-draw lead sample and a bacteria sample are taken differently.',
          look: ['lead', 'plumbing', 'six hours', 'stood', 'flush', 'bacteria', 'main'],
          model: 'Lead comes from the plumbing, so the lead sample uses water that sat in the pipes for at least six hours. Bacteria samples flush first, so the water represents what comes from the main and not what sat in a dirty tap.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Water: read the utility report first; a lead sample is first-draw after 6 hours, a bacteria sample is flushed.',
      'Air: test each CO alarm and note its replace-by date; run a radon kit in the lowest lived-in room with windows closed.',
      'Waste: inventory by reading labels only; never open, mix or sniff.',
      'Record the time, place, unit and who, as you go, with photos.',
    ],
    words: [
      { term: 'first-draw sample', means: 'water taken first thing after sitting in the pipes at least six hours' },
      { term: 'replace-by date', means: 'the date printed on an alarm after which it should be replaced' },
      { term: 'inventory', means: 'a written list of what you have, where, and how much' },
    ],
    homework: {
      deed: 'Collect the data for your home environmental health check',
      how: '1. Read your utility’s report and fill your water rows. 2. If you choose, order a certified-lab lead and bacteria test and follow the bottle’s instructions. 3. Test each CO alarm, note dates, and run your radon kit. 4. Inventory household products by reading labels only. Photograph and time-stamp each.',
      link: 'https://www.epa.gov/ground-water-and-drinking-water',
    },
  },

  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'eh302-15',
    title: 'Project: check your data and rank what you find',
    minutes: 14,
    goals: [
      'Audit a data sheet for unit, sample and judgment mistakes',
      'Compare each result with its standard and say what it calls for',
      'Rank findings by risk and decide what needs a professional',
    ],
    steps: [
      {
        say: "Now you play reviewer on your own work. Professionals check their data twice, because an unchecked number can send someone the wrong way.",
        board: {
          title: 'EH 302 · Lesson 15: Check and rank',
          lines: [
            'Audit: units, samples, records, judgments',
            'Compare: each result against its standard',
            'Rank: severity times likelihood',
            'Refer: what needs a professional',
          ],
        },
      },
      { say: 'Run the audit in four passes. Units first, then the samples, then the records, then your judgments. Do each pass on its own.' },
      {
        say: 'Here are the usual faults, one per pass. Almost every beginner’s sheet has at least one.',
        board: {
          title: 'The four audit passes',
          lines: [
            'Units: mg/L vs µg/L; "as N" vs "as nitrate"',
            'Samples: right bottle, time held, rim untouched',
            'Records: time, place and who written for each',
            'Judgments: one test treated as final; "ND" read as zero',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing a student’s data sheet',
          at: 1,
          intro: 'Come to the testing bench. Bettina has a student’s home check sheet on her slate. Find the faults before it goes out.',
          steps: [
            {
              do: 'Read the water rows',
              see: 'Nitrate: "38 mg/L, limit 10, OVER!" The lab note says the result is "as nitrate (NO₃⁻)". The student compared it with the limit for nitrogen.',
            },
            {
              do: 'Fix the nitrate',
              ask: 'What is the correct comparison?',
              replies: ['Divide by 4.43 first: about 8.6 mg/L as N, under 10', 'It is over, since 38 is more than 10', 'Multiply by 4.43 first'],
              right: 0,
              why: '38 as nitrate is 38 ÷ 4.43 = 8.6 as nitrogen, under the 10 mg/L limit. The student sounded an alarm that the data do not support.',
            },
            {
              do: 'Read the air rows',
              see: 'Radon: one 3-day test, 4.6 pCi/L, "house is safe." The CO alarm in the hall was tested; its back says replace by 2019, and the sheet does not mention it.',
            },
            {
              do: 'Judge the air rows',
              ask: 'What is wrong with "4.6 pCi/L, house is safe"?',
              replies: ['Nothing; it is a fine result', 'It is over the 4.0 level, and one test calls for a second test before deciding', 'Radon is always safe'],
              right: 1,
              why: 'At or above 4.0 the EPA advises follow-up and, if confirmed, a fix. "Safe" is the opposite of what the number suggests, and the expired alarm is a finding too.',
            },
          ],
          record: 'In your own words: which of the four audit passes would you have used to catch each fault?',
          after: 'Every fault here was avoidable with a second look. That second look is the job.',
        },
      },
      { say: 'Next, compare each result with its standard and write the verdict in a short, fixed form: result, limit, under or over, and what that calls for.' },
      {
        say: 'Write every verdict in the same fixed form so a reader can scan them. Here is one finished example from a water row.',
        board: {
          title: 'A finished verdict',
          lines: [
            'Result: nitrate 8.6 mg/L as N',
            'Limit: 10 mg/L as N',
            'Under the limit by 1.4',
            'Calls for: nothing now; read next year’s report',
          ],
        },
      },
      { say: 'Do not round in your favor. If a lab writes 4.0 or 3.96, copy what it wrote, and say how close the number is to the limit.' },
      { say: 'Be careful with two verdicts. "Under the limit" is not "perfectly safe", and "over the action level" is not "emergency". Say what the number supports.' },
      {
        check: {
          ask: 'A home’s radon averages 4.1 pCi/L over two short tests. Which verdict is best?',
          replies: ['Safe, since it is close to 4', 'Above the 4.0 action level: mitigation by a certified contractor is advised, then retest', 'An emergency; leave the house tonight', 'Meaningless, since radon varies'],
          right: 1,
          why: 'The average is over 4.0, so a fix is advised. It is not an emergency, because radon is a long-term risk, and it is not meaningless. Calm and specific is the right tone.',
        },
      },
      {
        say: 'Now rank. Give each finding a severity score and a likelihood score, each from 1 to 5, and multiply them. The biggest product goes first.',
        board: {
          title: 'Risk = severity × likelihood',
          lines: [
            'Severity 1–5: how bad could it be?',
            'Likelihood 1–5: how likely, in this home?',
            'Example: CO leak from a vent: 5 × 3 = 15',
            'Example: old paint can, dry: 2 × 2 = 4',
          ],
        },
      },
      {
        solve: {
          title: 'Score a finding',
          prompt: 'Rank the findings. A loose water heater vent with soot scores severity 5 and likelihood 3. An expired CO alarm scores severity 4 and likelihood 3. What is the vent’s risk score minus the alarm’s?',
          answer: 3,
          tolerance: 0,
          accept: ['3 points'],
          hints: [
            'Multiply each pair: severity × likelihood.',
            'Vent: 5 × 3 = 15. Alarm: 4 × 3 = 12.',
            '15 − 12 = ?',
          ],
          solution: 'Vent: 5 × 3 = 15. Alarm: 4 × 3 = 12. The difference is 3, so the vent ranks first, but the alarm is close behind. Fixing the alarm is cheap and quick, so do both this week.',
          after: 'Scores guide the order; they do not replace judgment. A cheap fix can go first even if it ranks second.',
        },
      },
      { say: "Keep a changes list. Each time you fix a fault in your sheet, write what it was and what you changed, so the history stays honest." },
      { say: "Cheap and quick can jump the queue. Replacing an expired alarm takes minutes, so do it even if a bigger item ranks higher." },
      { say: "Decide what needs a professional: gas appliances, vents, electrical work, large mold and high radon. Your report names them and stops there." },
      { say: 'Improve the weak spots. If one test is thin, plan a second. If a number looks odd, ask the utility or health department. Say what you do not know.' },
      {
        check: {
          ask: 'Which finding should the report hand to a professional rather than the homeowner fixing it?',
          replies: ['A loose and sooty gas water heater vent', 'A dry old can of latex paint', 'A recycling bin with dirty cans', 'An unlabeled jar of screws'],
          right: 0,
          why: 'Gas vents are safety-critical: a mistake can mean CO in the home. A licensed technician must inspect and repair it. The others are tidy-ups the homeowner can handle.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list your own project’s three highest-risk findings and the score you gave each.',
          example: 'Expired CO alarm: 4 × 3 = 12. Radon one test 4.6: 3 × 3 = 9. Old pesticide in garage: 3 × 2 = 6.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Audit in four passes: units, samples, records, then judgments.',
      'Write each verdict as result, limit, under or over, and what it calls for; do not overstate.',
      'Rank findings by severity times likelihood, then let cost and speed shape the order.',
      'Gas, vents, electrical, big mold and high radon go to a professional; say what you do not know.',
    ],
    words: [
      { term: 'audit', means: 'a careful second check of data or a record for faults' },
      { term: 'risk score', means: 'severity times likelihood, used to rank findings' },
      { term: 'verdict', means: 'a short statement of what a result means against its standard' },
      { term: 'referral', means: 'sending a problem to the professional who should handle it' },
    ],
    homework: {
      deed: 'Audit your data sheet, compare to standards, and rank your findings',
      how: '1. Do the four audit passes on your sheet and list each fault you find and fix. 2. For every result, write: result, limit, under or over, what it calls for. 3. Give each finding a severity and likelihood from 1 to 5, multiply, and rank them. 4. Mark any finding that needs a professional.',
    },
  },

  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'eh302-16',
    title: 'Project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Assemble a clear report with a one-page summary and an action plan',
      'Share it with the person who can act on it',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: "Your data is checked and your findings ranked. Today you finish, hand the report to someone, and learn how to talk about it in your career.",
        board: {
          title: 'EH 302 · Lesson 16: Finish and show',
          lines: [
            'The report: summary, findings, action plan',
            'The handoff: give it to someone who can act',
            'The story: a résumé line and an interview answer',
            'The road: what to learn next',
          ],
        },
      },
      { say: 'A report is for a reader who is busy. Put the answer first. If your reader stops after one page, they should still know what to do.' },
      {
        say: 'Here is a layout that works for a home report of three or four pages. The first page stands alone.',
        board: {
          title: 'The report layout',
          lines: [
            'Page 1: summary, the top three actions, who should act',
            'Then: water, air, waste, one section each',
            'Each section: what you measured, the result, the limit',
            'Last: the full ranked action list and what you do not know',
          ],
        },
      },
      { say: 'Write the summary last, though it comes first. Three or four sentences: what you checked, what you found, what to do first, and by when.' },
      { say: 'Use tables for numbers and plain sentences for meaning. A reader should find any result in five seconds, and understand what it means in ten.' },
      {
        check: {
          ask: 'Which opening line for the summary is best?',
          replies: ['I did a project for class and learned many things about my home.', 'Two air items need action this week: an expired CO alarm and radon at 4.1 pCi/L', 'There were some results.', 'Please see the data tables below for more information.'],
          right: 1,
          why: 'It gives the answer, the numbers and the timing in one line. A reader who stops there still knows what to do.',
        },
      },
      { say: "Keep a portfolio folder with the report, your photos and the one-page summary. Remove your address and any names before showing it to a stranger." },
      { say: 'Give the report to someone who can act: a family member, your roommates or your landlord. A report in a drawer protects no one.' },
      { say: 'When you hand it over, say what you want. "I would like us to replace the alarm this week and retest radon next month" is a request. Silence is not.' },
      {
        say: 'Now the career side. A project is evidence. On a résumé, a good line starts with a strong verb, says what you did, and gives a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: tested, measured, compared, ranked',
            'Say what and how many: "4 CO alarms, 3 water results"',
            'Say the outcome: "recommended 3 actions"',
            'Avoid: "responsible for", "worked on", "helped with"',
          ],
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 20 to 60 words about your project. Start with a verb, include at least two numbers and one result, and do not use "responsible for".',
          starter: 'Responsible for checking my home.',
          tests: [
            { name: 'between 20 and 60 words', words: [20, 60] },
            { name: 'includes at least two numbers', count: '\\d+', min: 2 },
            { name: 'starts with an action verb', uses: '^(Tested|Measured|Inspected|Analyzed|Compared|Reviewed|Ranked|Audited|Assessed|Evaluated|Checked|Documented|Designed|Wrote)\\b', flags: 'i' },
            { name: 'avoids "responsible for"', lacks: 'responsible for|helped with|worked on', flags: 'i' },
            { name: 'states a result or action', uses: 'recommend|identified|found|prioritized|reduced|replaced|ranked', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Assessed, Measured or Audited.',
            'Add what and how many (alarms, results, findings) and end with what came of it.',
          ],
          solution: 'Assessed a home’s water, air and waste against EPA standards: compared 6 water results with their limits, tested 4 CO alarms, ran a 3-day radon test, and ranked 8 findings by risk, then recommended 3 actions for the landlord.',
          review: 'Look for a strong verb first, two or more numbers, a concrete result, and no filler phrases.',
          after: 'That one line tells an employer what you can do. Put the full report in a portfolio so they can see it.',
        },
      },
      { say: "In an interview, use four beats: the situation, your task, what you did and the result. Practice it aloud until it takes under a minute." },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a project you did." Which answer fits the four beats best?',
          replies: ['Home check: my task was finding risks; I tested against EPA limits; my landlord fixed two', 'I like environmental health and I am a hard worker.', 'It was for a class, and I got an A.', 'I would rather talk about my other experience.'],
          right: 0,
          why: 'It has a situation, a task, actions and a result, with specifics. The other answers say nothing an interviewer can check.',
        },
      },
      {
        say: 'Here is where real careers start. Each of these is a real path, and your project is a first step on each.',
        board: {
          title: 'What to learn next',
          lines: [
            'Water: state operator certification (entry grade; names vary)',
            'Environmental health: sanitarian licensing in your state',
            'Safety: OSHA 10-hour card; HAZWOPER 40-hour for waste sites',
            'Entry: internships at county health departments and utilities',
          ],
        },
      },
      { say: 'Check what your own state requires. Requirements and titles differ, and the health department or state environmental agency posts the details.' },
      {
        explain: {
          ask: 'Explain in your own words how you would tell an interviewer about this project in under a minute.',
          look: ['situation', 'task', 'did', 'result', 'measured', 'standards', 'ranked'],
          model: 'I checked the water, air and waste in my own home against real standards. I tested alarms and radon, read my utility report and inventoried chemicals. I ranked what I found by risk, gave the report to my landlord, and a failing alarm was replaced.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A report puts the answer first: a one-page summary with the top actions, then sections and the full ranked list.',
      'Give the report to someone who can act, and ask for what you want.',
      'A résumé line starts with a verb, has numbers and states a result; an interview answer has situation, task, action and result.',
      'Next steps: operator certification, sanitarian licensing, OSHA training and internships; check your state.',
    ],
    words: [
      { term: 'executive summary', means: 'a short first page that gives the main finding and the actions' },
      { term: 'portfolio', means: 'a collection of your work that shows what you can do' },
      { term: 'HAZWOPER', means: 'a federal training standard for people who work at hazardous waste sites' },
      { term: 'certification', means: 'an official credential showing you passed an exam or training' },
    ],
    homework: {
      deed: 'Finish your report, share it with someone and write your résumé line',
      how: '1. Write the one-page summary and assemble the report (summary, water, air, waste, ranked actions). 2. Give or send it to a family member, roommate or landlord and ask for one change you want. 3. Write one résumé line and a one-minute spoken answer. 4. Save the report as a PDF in a folder named "portfolio".',
      link: 'https://www.epa.gov/ground-water-and-drinking-water',
    },
  },
];

export const EXAM = [
  {
    ask: 'In a surface-water plant, which order of steps is correct?',
    replies: [
      'Coagulation, flocculation, sedimentation, filtration, disinfection',
      'Filtration, coagulation, disinfection, sedimentation, flocculation',
      'Disinfection, filtration, coagulation, sedimentation, flocculation',
      'Sedimentation, disinfection, coagulation, filtration, flocculation',
    ],
    right: 0,
    why: 'Particles are clumped first (coagulation, flocculation), settled out, filtered, and the water is disinfected last, leaving a chlorine residual for the pipes.',
  },
  {
    ask: 'A plant feeds 3 MGD at a chlorine dose of 2.0 mg/L. About how many pounds per day is that? (lb/day = mg/L × MGD × 8.34)',
    replies: ['6 lb/day', '25 lb/day', '50 lb/day', '500 lb/day'],
    right: 2,
    why: '2.0 × 3 × 8.34 = 50.04, about 50 lb/day.',
  },
  {
    ask: 'A utility is over an MCL for a contaminant. What does that mean?',
    replies: ['It broke a taste guideline only', 'It broke an enforceable limit and must notify customers', 'Nothing, since an MCL is a health goal', 'Only private wells are affected'],
    right: 1,
    why: 'An MCL is an enforceable limit for public systems. A system over it has to act and tell the people it serves. The non-enforceable health goal is the MCLG.',
  },
  {
    ask: 'Why does a bacteria sample bottle often contain sodium thiosulfate?',
    replies: ['To keep the sample cold', 'To neutralize chlorine so germs are not killed after sampling', 'To raise the pH to neutral', 'To make bacteria easier to count'],
    right: 1,
    why: 'Chlorinated tap water would keep killing bacteria inside the bottle on the way to the lab. Thiosulfate cancels the chlorine, so the result matches what was in the tap.',
  },
  {
    ask: 'A lab reports nitrate as 44 mg/L as nitrate (NO₃⁻). Dividing by 4.43, what is it as nitrogen, and how does it compare with the 10 mg/L MCL?',
    replies: ['About 10, right at the limit', 'About 4.4, well under the limit', 'About 195, far over the limit', 'About 44, over the limit'],
    right: 0,
    why: '44 ÷ 4.43 ≈ 9.9 mg/L as N, right at the 10 mg/L limit. The units matter: 44 as nitrate is not 44 as nitrogen.',
  },
  {
    ask: 'Water at pH 5 is how many times more acidic than water at pH 7?',
    replies: ['2 times', '10 times', '20 times', '100 times'],
    right: 3,
    why: 'Two pH units apart is 10 × 10 = 100. Each pH unit is a tenfold change.',
  },
  {
    ask: 'On a hot summer afternoon, a city’s smog is at its worst. Which pollutant is mostly responsible?',
    replies: ['Ground-level ozone', 'Lead', 'Radon', 'Sulfur dioxide from a volcano'],
    right: 0,
    why: 'Ozone forms when sunlight acts on exhaust gases, so it peaks on hot, sunny afternoons.',
  },
  {
    ask: 'A basement radon test, taken properly over three days, comes back at 3.0 pCi/L. What does EPA’s guidance say?',
    replies: ['Nothing, since any level under 10 is fine', 'Fix at once, since it is above 4', 'Consider fixing, since it is between 2 and 4', 'Test only the attic next'],
    right: 2,
    why: 'EPA advises fixing at 4 pCi/L or higher and to consider fixing between 2 and 4, since no level is known to be risk-free.',
  },
  {
    ask: 'Which item should NOT go in a regular garbage can?',
    replies: ['A fully dried can of latex paint', 'A swollen lithium-ion battery', 'A pizza box with a few crumbs', 'A broken coffee mug'],
    right: 1,
    why: 'Lithium-ion batteries can ignite when crushed in trucks and plants. They go to battery recycling. The others are ordinary trash or recycling, subject to local rules.',
  },
  {
    ask: 'A shop makes 600 kg of hazardous waste a month. Under the federal generator categories (VSQG 100 kg or less, SQG over 100 and under 1,000, LQG 1,000 or more), it is a:',
    replies: ['Very small quantity generator', 'Large quantity generator', 'Household generator, exempt from rules', 'Small quantity generator'],
    right: 3,
    why: '600 kg is more than 100 and less than 1,000, which is the small quantity generator range.',
  },
  {
    ask: 'A basin holds 300,000 gallons and the plant flow is 3 MGD. What is the detention time?',
    replies: ['1.2 hours', '4.8 hours', '2.4 hours', '10 hours'],
    right: 2,
    why: '3 MGD is 3,000,000 gallons a day. 300,000 ÷ 3,000,000 = 0.1 day, and 0.1 × 24 = 2.4 hours.',
  },
  {
    ask: 'A lab reports lead in a tap as 12 µg/L. How is that written in mg/L?',
    replies: ['0.012 mg/L', '12,000 mg/L', '1.2 mg/L', '0.00012 mg/L'],
    right: 0,
    why: 'Divide micrograms by 1,000 to get milligrams: 12 ÷ 1,000 = 0.012 mg/L.',
  },
  {
    ask: 'A bacteria sample taken Monday at 8 AM reaches the lab Wednesday afternoon, kept warm. What is the right call?',
    replies: ['Trust it if no coliform is found', 'Average it with a second sample', 'Use it, but only for nitrate', 'Do not trust it; it was too old and warm, so resample'],
    right: 3,
    why: 'It is well past the 30-hour limit and was not kept cold, so a clean result could be germs that died on the way. The honest fix is to resample.',
  },
  {
    ask: 'Two short-term radon tests in a basement read 3.6 and 4.8 pCi/L. What do they call for?',
    replies: ['Nothing, since the first was under 4', 'Fixing the home: the average is 4.2, over the 4.0 level', 'A third test at once', 'Only a CO alarm'],
    right: 1,
    why: 'Average the two: (3.6 + 4.8) ÷ 2 = 4.2 pCi/L. That is above the EPA’s 4.0 action level, so mitigation is advised.',
  },
  {
    ask: 'A worker spends 3 hours at 90 ppm CO and 5 hours at 10 ppm. What is the 8-hour average, against a 50 ppm limit?',
    replies: ['40 ppm, under the limit', '50 ppm, just over', '90 ppm, over the limit', '10 ppm, under the limit'],
    right: 0,
    why: '(90 × 3 + 10 × 5) ÷ 8 = (270 + 50) ÷ 8 = 40 ppm. It is under 50. The 90 ppm peak is still worth fixing.',
  },
  {
    ask: 'A town handled 4,000 tons of waste: 2,800 landfilled, 900 recycled and 300 composted. What is the diversion rate?',
    replies: ['22.5%', '7.5%', '30%', '70%'],
    right: 2,
    why: 'Diverted = 900 + 300 = 1,200 tons. 1,200 ÷ 4,000 = 0.30, so 30%. The denominator is all the waste, not just the landfill’s.',
  },
  {
    ask: 'A private well sample shows total coliform present and E. coli absent. What should the sanitarian advise?',
    replies: ['The water is fine since E. coli is absent', 'Drink only the cold tap water', 'Add bleach to each glass', 'Boil or use bottled water, disinfect the well and retest'],
    right: 3,
    why: 'Any coliform means the well is open to the surface. Use safe water now, find and fix the way in, disinfect, and retest.',
  },
  {
    ask: 'A worker needs to know which gloves to wear for a solvent. Which SDS section should they read?',
    replies: ['Section 13, disposal considerations', 'Section 8, exposure controls and personal protection', 'Section 1, identification', 'Section 16, other information'],
    right: 1,
    why: 'Section 8 covers protection: gloves, eye protection and ventilation. Section 2 names the hazards, and Section 13 covers disposal.',
  },
  {
    ask: 'An investigator finds a blocked supply vent in a classroom and 12 ppm of CO with soot near the school’s boiler. What comes first?',
    replies: ['Uncover the vent and recheck CO₂', 'Write the report before doing anything', 'Call the boiler contractor and gas utility now about the CO, then handle the vent', 'Wait for another teacher to complain'],
    right: 2,
    why: 'CO near fuel equipment can kill, so it is same-day. The vent is a quick fix that follows. Rank by how fast something can hurt people.',
  },
  {
    ask: 'In a home check project, which résumé bullet is the strongest?',
    replies: ['Assessed a home’s water, air and waste: tested 4 CO alarms, ranked 8 findings, recommended 3 actions', 'Responsible for looking at my house', 'Worked on environmental health project', 'Helped with water and air stuff'],
    right: 0,
    why: 'It starts with a verb, has numbers and ends in a result. The others are vague and give an employer nothing to check.',
  },
];
