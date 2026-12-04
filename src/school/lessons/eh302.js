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
];
