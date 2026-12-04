// EH 303 — Occupational Health & Industrial Hygiene. Professor Nikos Karamanlis, the Water Room
// (the Commonweal Hall). The hierarchy of controls, measuring noise, dust and chemical exposure,
// OSHA standards and injury records, and ergonomics and heat stress. Its stations: 0 the
// demonstration table (a model workbench and a lifting demonstration), 1 the testing bench,
// 2 the sampling station (the worker’s air sampler — Cal’s). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eh303-1',
    title: 'The hierarchy of controls',
    minutes: 12,
    goals: [
      'Name the five levels of the hierarchy of controls, most effective first',
      'Sort a real fix for a workplace hazard into its level',
      'Explain why personal protective equipment comes last',
    ],
    steps: [
      {
        say: 'Welcome back to the Water Room. Today we leave the tap water and go to the factory floor. This is industrial hygiene.',
        board: {
          title: 'EH 303 · Lesson 1: The hierarchy of controls',
          lines: [
            'Industrial hygiene: keeping work from harming workers',
            'Anticipate · Recognize · Evaluate · Control · Confirm',
            'Today: how to choose a control that actually works',
          ],
        },
      },
      { say: 'After my years as a county sanitarian, I spent a long stretch as an industrial hygienist. I walked plants with a clipboard and a pump on my belt.' },
      { say: 'The first thing I learned: the easy fix is almost never the best one. Ask a manager about noise and you hear, “We’ll buy earplugs.”' },
      {
        say: 'Safety professionals rank fixes on a ladder called the hierarchy of controls. The top is the most effective and the bottom is the least.',
        board: {
          title: 'The hierarchy of controls (NIOSH)',
          lines: [
            '1. Elimination: physically remove the hazard',
            '2. Substitution: replace it with something less hazardous',
            '3. Engineering controls: isolate people from it',
            '4. Administrative controls: change how people work',
            '5. PPE: protect the person with equipment',
          ],
        },
      },
      {
        say: 'Elimination means the hazard is simply gone. Redesign the job so nobody climbs a ladder, and no one can fall off it.',
        board: {
          title: 'Eliminate and substitute',
          lines: [
            'Eliminate: remove it (a job done at ground level, no ladder)',
            'Substitute: a milder material or process',
            'Best done early, in the design: “prevention through design”',
            'Check what the swap brings with it',
          ],
        },
      },
      { say: 'Substitution swaps in a milder hazard: a water-based cleaner for a solvent degreaser. Read its data sheet, though: a swap can bring its own hazard.' },
      {
        check: {
          ask: 'A shop stops using a toxic solvent cleaner and buys a water-based cleaner. Which level of the hierarchy is that?',
          replies: ['Elimination', 'Substitution', 'Engineering control', 'Administrative control'],
          right: 1,
          why: 'The hazard is still a cleaner, so it is not eliminated. It was replaced with a less hazardous one. That is substitution.',
        },
      },
      {
        say: 'Engineering controls leave the hazard in place but put something between it and the worker. This is where most of my old job lived.',
        board: {
          title: 'Engineering controls',
          lines: [
            'Local exhaust ventilation: a hood that captures fumes and dust',
            'Enclosure: a sound booth around a loud machine',
            'Guards and interlocks on moving parts',
            'Works whether or not the worker remembers anything',
          ],
        },
      },
      { say: 'Administrative controls change the work, not the machine. Rotate people off the loud press. Train them. Post signs. Do dusty jobs after hours.' },
      { say: 'They can help, but the hazard is still there. They depend on people following the plan every day, even on the busiest one.' },
      { say: 'PPE is last: earplugs, respirators, gloves, goggles. It protects only the wearer, and only if it fits and is worn the whole time.' },
      { say: 'A respirator also needs a program: a medical evaluation and a fit test, because a mask that leaks around the face does little.' },
      {
        lab: {
          title: 'Dust, a mask and a hood',
          at: 0,
          intro: 'Come over to the demonstration table. I’ve built a model workbench with a puff of fine chalk dust, a desk fan and a small exhaust hood.',
          steps: [
            {
              do: 'Release a puff of chalk dust at the bench',
              see: 'The cloud lifts toward the model worker’s face and hangs in the lamp light. It takes a long time to settle.',
            },
            {
              do: 'Fit the model with a paper mask and puff again',
              see: 'The mask catches much of the dust, but some slips in around the edges. The rest of the cloud still drifts through the room and reaches the next person.',
            },
            {
              do: 'Switch on the exhaust hood beside the bench',
              ask: 'You puff the dust again with the hood running. What happens?',
              replies: ['The hood draws the dust sideways, away from the worker', 'The dust rises faster', 'Nothing changes'],
              right: 0,
              why: 'The hood captures the dust at its source, before it reaches anyone’s face. It protects every worker in the room with no effort from them.',
            },
            {
              do: 'Slide the hood a long arm’s length away',
              see: 'Same puff, but now a good share of the dust escapes past the hood. Capture falls off quickly with distance, so a hood has to sit close to the source.',
            },
            {
              do: 'Name the control you just tested',
              ask: 'Which level of the hierarchy is the exhaust hood?',
              replies: ['Elimination', 'Engineering control', 'Administrative control', 'PPE'],
              right: 1,
              why: 'The hood is a device that isolates the hazard from the worker. Engineering control: higher than the mask, which is PPE.',
            },
          ],
          record: 'In your own words: why did the hood protect the whole room better than the mask protected one person?',
          after: 'That is the logic of the whole ladder: fix the source first, and the worker second.',
        },
      },
      {
        check: {
          ask: 'A grinder is dangerously loud and nothing can replace it. Which fix sits highest on the hierarchy?',
          replies: ['Give every worker earplugs', 'Rotate workers every hour', 'Build a sound-damping enclosure around it', 'Post a “hearing protection required” sign'],
          right: 2,
          why: 'An enclosure is an engineering control: it cuts the noise at the source. Rotation and signs are administrative, and earplugs are PPE, the bottom rung.',
        },
      },
      { say: 'Real plants layer them, with earplugs as the last line. For many OSHA limits, the law expects feasible engineering and administrative controls first.' },
      {
        solve: {
          title: 'Which level is this fix?',
          prompt: 'A stamping press is loud. Management has three workers take turns on it, two hours each, instead of one worker all day. Which level? Answer in one word: elimination, substitution, engineering, administrative or ppe.',
          answer: 'administrative',
          accept: ['administrative control', 'administrative controls', 'admin'],
          hints: [
            'Did anyone remove the press, replace it, or build anything around it?',
            'Nothing physical changed. Only the way people take turns changed. That is a change to how work is done.',
          ],
          solution: 'The press is as loud as ever. Nothing was removed, replaced or enclosed, and no one’s ears got equipment. Only the schedule changed, so it is an administrative control.',
          after: 'And notice the weakness: the noise is still there for every worker. They just get it in smaller doses.',
        },
      },
      {
        note: {
          prompt: 'Pick a hazard from your own life or job (a chain saw, a hot kitchen). Write one possible control at each of the five levels.',
          example: 'Hazard: a loud lawn mower. Eliminate: let the grass grow wild. Substitute: electric mower. Engineer: a mower with a muffler. Admin: mow in short sessions. PPE: ear muffs.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the order, and ask the question managers skip: can we get rid of the hazard instead of managing it?' },
    ],
    recap: [
      'The hierarchy ranks fixes: elimination, substitution, engineering, administrative, then PPE.',
      'Higher controls remove, replace or isolate the hazard, and work without anyone remembering to do anything.',
      'Administrative controls and PPE depend on people’s behavior, so they sit lower.',
      'Real programs layer several controls, with PPE as the last line of defense.',
    ],
    words: [
      { term: 'industrial hygiene', means: 'the science of recognizing, evaluating and controlling workplace health hazards' },
      { term: 'hierarchy of controls', means: 'a ranking of fixes from most effective (eliminate the hazard) to least (PPE)' },
      { term: 'engineering control', means: 'a physical change that isolates workers from a hazard, such as a hood or enclosure' },
      { term: 'administrative control', means: 'a change in work practices, such as rotation, training or scheduling' },
      { term: 'PPE', means: 'personal protective equipment: earplugs, respirators, gloves, goggles' },
      { term: 'local exhaust ventilation', means: 'a hood and duct that capture fumes or dust at the source' },
    ],
    homework: {
      deed: 'Sort the safety fixes in a place you work or study',
      how: 'Walk through one real workplace (a kitchen, shop, lab or garage). Find three hazards. For each, write the control in use today, its level on the hierarchy, and one idea one level higher. 20 minutes.',
      link: 'https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eh303-2',
    title: 'Measuring noise, dust and chemical exposure',
    minutes: 14,
    goals: [
      'Compute a noise dose from the OSHA time table',
      'Turn a pump’s flow, run time and filter result into an air concentration',
      'Compare an exposure with a permissible limit, an action level and a time-weighted average',
    ],
    steps: [
      {
        say: 'Last time we chose controls. But before you choose, you have to know how bad it is. Today is measurement.',
        board: {
          title: 'EH 303 · Lesson 2: Measuring exposure',
          lines: [
            'Exposure = how much, for how long, at the worker',
            'Noise: decibels, TWA and dose',
            'Dust and vapors: a pump, a filter, a lab',
            'Compare with the limit',
          ],
        },
      },
      { say: 'A room can feel dusty and be fine, or look clean and be dangerous. Your nose is not an instrument. We use real ones.' },
      {
        say: 'Noise first. Sound level is measured in decibels, and the scale is logarithmic. An A-weighted reading, written dBA, mimics how the ear hears.',
        board: {
          title: 'Decibels in brief',
          lines: [
            '+3 dB = twice the sound energy',
            '+10 dB sounds about twice as loud',
            'Normal talk about 60 dBA · lawn mower around 90',
            'A chain saw is over 100 dBA',
          ],
        },
      },
      { say: 'Noise damage is gradual and painless. The tiny hair cells of the inner ear are destroyed and do not grow back. Ringing often comes first.' },
      {
        say: 'OSHA’s noise limit is 90 dBA as an eight-hour average. At 85 dBA, the action level, an employer must start a hearing conservation program.',
        board: {
          title: 'OSHA noise: the 5 dB rule',
          lines: [
            '90 dBA → 8 hours allowed',
            '95 dBA → 4 hours',
            '100 dBA → 2 hours',
            '105 dBA → 1 hour',
            '110 dBA → 30 minutes',
          ],
        },
      },
      { say: 'Every 5 dB more halves the time allowed. NIOSH is stricter in its advice: 85 dBA for eight hours, trading 3 dB. NIOSH advises. OSHA enforces.' },
      { say: 'Real days are mixed. So a worker wears a dosimeter, a small meter on the shoulder with a microphone near the ear, and it adds up the whole shift.' },
      {
        say: 'The dose adds each exposure’s time as a fraction of the time allowed at that level. 100 percent is 90 dBA for eight hours. 50 percent is 85 dBA.',
        board: {
          title: 'Noise dose',
          lines: [
            'Dose % = 100 × (C₁/T₁ + C₂/T₂ + …)',
            'C = hours actually spent at a level',
            'T = hours allowed at that level (table)',
            '100% = the limit · 50% = the action level',
          ],
        },
      },
      {
        check: {
          ask: 'By OSHA’s table, how long may a worker stay at 105 dBA before reaching a full 100 percent dose?',
          replies: ['30 minutes', '1 hour', '2 hours', '4 hours'],
          right: 1,
          why: '90 dBA allows 8 hours. Each 5 dB halves it: 95 → 4, 100 → 2, 105 → 1 hour.',
        },
      },
      {
        solve: {
          title: 'One worker’s noise dose',
          prompt: 'A worker spends 2 hours at 100 dBA, 4 hours at 90 dBA, and 2 hours in a quiet break room. Using the table, what is the shift’s noise dose, in percent?',
          answer: 150,
          unit: '%',
          hints: [
            'From the table: 100 dBA allows 2 hours. 90 dBA allows 8 hours. The quiet time adds nothing.',
            '2 hours of 2 allowed is 1.00. 4 hours of 8 allowed is 0.50. Add them and multiply by 100.',
          ],
          solution: '100 dBA: 2 h ÷ 2 h allowed = 1.00. 90 dBA: 4 h ÷ 8 h allowed = 0.50. Sum = 1.50. Dose = 100 × 1.50 = 150 percent, well over the limit.',
          after: '150 percent means the controls from Lesson 1 are overdue, and hearing protection is only the stopgap.',
        },
      },
      {
        say: 'Now dust. We measure mass in a volume of air: milligrams per cubic meter, mg/m³. For silica the unit is micrograms per cubic meter, µg/m³.',
        board: {
          title: 'Measuring dust',
          lines: [
            'Pump pulls air through a filter at a set flow',
            'Respirable dust: the fine part that reaches the lungs',
            'volume = flow × time (1000 L = 1 m³)',
            'concentration = mass collected ÷ volume',
          ],
        },
      },
      { say: 'The pump rides on the worker’s belt all shift, the filter near the face, in the breathing zone. A sample on the worker, not a wall, is what counts.' },
      { say: 'We calibrate the pump before and after the shift. If the flow drifted, the volume is wrong, and so is the answer.' },
      {
        lab: {
          title: 'From filter to concentration',
          at: 2,
          intro: 'Come to the sampling station. Cal has a pump on the stand and a filter from a worker who cuts concrete block all day.',
          steps: [
            {
              do: 'Calibrate the pump to its 2.0 liters a minute',
              see: 'A soap bubble rises through a clear tube. You time it and adjust the pump until the air it moves is exactly 2.0 L/min. You check again after the shift.',
            },
            {
              do: 'Clip the pump on, the filter at the collar',
              see: 'The inlet sits in the breathing zone, within about a foot of the nose and mouth. The tubing runs up the back of the shirt.',
            },
            {
              do: 'Read the pump log',
              ask: 'The pump ran 8 hours (480 minutes) at 2.0 L/min. How much air passed through the filter?',
              replies: ['0.96 m³', '9.6 m³', '96 m³'],
              right: 0,
              why: '2.0 L/min × 480 min = 960 L. Divide by 1000 L per cubic meter: 0.96 m³.',
            },
            {
              do: 'Read the lab’s report',
              see: 'The lab found 38.4 µg of respirable crystalline silica on the filter. The concentration is mass ÷ volume.',
            },
            {
              do: 'Compute the concentration',
              ask: 'What is 38.4 µg ÷ 0.96 m³?',
              replies: ['4 µg/m³', '40 µg/m³', '400 µg/m³'],
              right: 1,
              why: '38.4 ÷ 0.96 = 40. The worker breathed an average of 40 µg/m³ over the shift.',
            },
            {
              do: 'Compare with the silica rule',
              ask: 'OSHA’s limit is 50 µg/m³ with an action level of 25. What does 40 mean?',
              replies: ['Under the limit, over the action level: keep controlling and sample again', 'Over the limit: a citation for sure', 'Safe, nothing more to do'],
              right: 0,
              why: 'It is under the 50 limit but over the 25 action level. The silica standard then calls for repeat sampling, and the controls should keep improving.',
            },
          ],
          record: 'In your own words: why do we sample on the worker’s belt rather than on a shelf?',
          after: 'Silica dust causes silicosis, a permanent lung disease. That small number on a lab report is what prevents it.',
        },
      },
      {
        say: 'Vapors are caught on a charcoal tube or read by a meter. Limits come as an eight-hour average, a 15-minute short-term limit, or a ceiling.',
        board: {
          title: 'Chemical limits',
          lines: [
            'TWA = Σ(concentration × hours) ÷ 8',
            'STEL: 15-minute average not to be exceeded',
            'Ceiling: never exceed, even for an instant',
            'OSHA PEL is law · NIOSH REL and ACGIH TLV are advice',
            'Look up a chemical’s limit in OSHA’s tables and NIOSH’s guide',
          ],
        },
      },
      {
        check: {
          ask: 'A worker breathes 60 ppm of a solvent for 4 hours and 20 ppm for 4 hours. What is the 8-hour TWA?',
          replies: ['80 ppm', '60 ppm', '40 ppm', '20 ppm'],
          right: 2,
          why: '(60 × 4 + 20 × 4) ÷ 8 = 320 ÷ 8 = 40 ppm. A time-weighted average counts every hour, quiet ones too.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a sample worn by the worker more useful than a sample from a stand in the middle of the room?',
          look: ['breathing zone', 'moves', 'exposure', 'worker'],
          model: 'The air a worker breathes can differ from the air across the room, and workers move around. A sample on the worker, near the face, measures the exposure the lungs actually get.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure, compare, then decide. The numbers tell you where the hierarchy has to go to work.' },
    ],
    recap: [
      'OSHA noise: 90 dBA over 8 hours, halving the time for every 5 dB; 85 dBA is the action level.',
      'Noise dose adds each exposure’s hours over the hours allowed. 100 percent is the limit.',
      'Air concentration is mass collected divided by the air volume pulled through, flow × time.',
      'A TWA averages over eight hours; STEL and ceiling cap short peaks. Check the limit your rule uses.',
    ],
    words: [
      { term: 'dBA', means: 'decibels on the A scale, which weights sound the way the ear hears it' },
      { term: 'action level', means: 'the exposure at which an employer must begin monitoring or a program' },
      { term: 'time-weighted average (TWA)', means: 'an exposure averaged over a shift, usually eight hours' },
      { term: 'dosimeter', means: 'a small meter worn by a worker that totals noise exposure for a shift' },
      { term: 'permissible exposure limit (PEL)', means: 'the legal limit set by OSHA for an airborne exposure' },
      { term: 'breathing zone', means: 'the air within about a foot of a worker’s nose and mouth' },
      { term: 'respirable dust', means: 'dust fine enough to reach the deep lungs' },
    ],
    homework: {
      deed: 'Measure the noise around you with a phone meter, 5 spots',
      how: 'Download a free sound-level app (a phone is rough, but good enough to practice). Take readings in five places: a quiet room, a street, a kitchen appliance, a vehicle, a loud place you know. Write each in dBA, then look up the OSHA time allowed at each level.',
      link: 'https://www.cdc.gov/niosh/noise/about/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eh303-3',
    title: 'OSHA standards and recordkeeping',
    minutes: 13,
    goals: [
      'Say what OSHA and NIOSH each do and what a worker may ask for',
      'Decide whether a case is recordable and what must be reported',
      'Calculate a total recordable case rate',
    ],
    steps: [
      {
        say: 'Today is the paper side of safety: the law, the labels, and the log. It is less exciting than the hood and the pump, and it matters just as much.',
        board: {
          title: 'EH 303 · Lesson 3: OSHA and the records',
          lines: [
            'Who sets and enforces the rules',
            'Labels and safety data sheets',
            'Inspections and citations',
            'The injury log and the case rate',
          ],
        },
      },
      {
        say: 'The Occupational Safety and Health Act of 1970 created OSHA, in the Department of Labor. NIOSH, in the CDC, studies hazards and recommends limits.',
      },
      { say: 'The rules are in Title 29 of the federal regulations: general industry is Part 1910, construction Part 1926. The general duty clause covers the rest.' },
      { say: 'Public employees are covered by OSHA only in states with their own plans, and the self-employed are not covered. Check your state.' },
      {
        say: 'The Hazard Communication Standard is the rule you will meet most. A worker has the right to know what chemicals are in the workplace.',
        board: {
          title: 'Hazard communication',
          lines: [
            'Labels on every container: product, hazards, pictograms',
            'Safety data sheet (SDS): 16 sections, one per chemical',
            'Section 8: exposure limits and PPE',
            'Training in a language the worker understands',
          ],
        },
      },
      {
        check: {
          ask: 'A worker is handed an unlabeled bottle of cleaner by a supervisor. What does the hazard communication rule support?',
          replies: ['Use it carefully, since the supervisor gave it', 'Pour it into a labeled bottle yourself', 'Ask for its label and SDS before using it', 'Smell it to find out what it is'],
          right: 2,
          why: 'Containers must be labeled, and workers have a right to the SDS. Smelling an unknown chemical is itself unsafe.',
        },
      },
      { say: 'Workers may ask for an inspection, file a complaint, and see records of their own exposure and injuries. Punishing them for it is illegal.' },
      { say: 'OSHA usually inspects without warning. First come imminent danger, then deaths and serious injuries, complaints, referrals, and planned visits.' },
      {
        say: 'After a walk-through, the inspector may issue citations. The category depends on how serious the hazard was and what the employer knew.',
        board: {
          title: 'Citations',
          lines: [
            'Other-than-serious: unlikely to cause serious harm',
            'Serious: serious harm likely, employer knew or should have',
            'Willful: knew and did nothing, or showed plain disregard',
            'Repeat: same violation found again',
            'Contest within 15 working days · penalties adjust yearly',
          ],
        },
      },
      {
        say: 'Now the records. Most employers with over 10 workers keep three forms: the Log (300), the incident report (301) and the annual summary (300A).',
        board: {
          title: 'The injury and illness log',
          lines: [
            'Recordable: death · days away · restricted work or transfer',
            'Medical treatment beyond first aid',
            'Loss of consciousness · significant diagnosed illness',
            'The summary (300A) is posted Feb 1 through Apr 30',
          ],
        },
      },
      { say: 'First aid versus medical treatment decides most cases. Cleaning, a bandage, a tetanus shot, an over-the-counter pill: first aid. Stitches: treatment.' },
      {
        lab: {
          title: 'Is it recordable?',
          at: 0,
          intro: 'Come to the demonstration table. I laid out case cards, the kind a safety officer reads on a Monday morning. Decide each one.',
          steps: [
            {
              do: 'Read card 1: a splinter',
              ask: 'A worker’s splinter is pulled with tweezers and covered with a bandage. Recordable?',
              replies: ['Yes', 'No'],
              right: 1,
              why: 'Removing a splinter and bandaging it are first aid, so it is not recordable.',
            },
            {
              do: 'Read card 2: a deep cut',
              ask: 'A cut is closed with stitches at urgent care. She is back at her station the next shift. Recordable?',
              replies: ['No, she lost no work time', 'Yes, stitches are medical treatment', 'Only if she asks for it'],
              right: 1,
              why: 'Stitches are medical treatment beyond first aid. Lost time does not matter for this test. It goes on the log.',
            },
            {
              do: 'Read card 3: a strained back',
              ask: 'A doctor puts a worker on light duty for 3 days. What kind of case is it?',
              replies: ['Not recordable: no days away', 'A restricted-work case: recordable', 'First aid only'],
              right: 1,
              why: 'Work restriction is its own category. The case is recordable even though the worker never left the building.',
            },
            {
              do: 'Read card 4: a death',
              see: 'A worker is killed in a fall from a ladder. It goes on the log, and it also must be reported straight to OSHA.',
            },
          ],
          record: 'In your own words: what is the difference between first aid and medical treatment?',
          after: 'Honest records are the point. A log that hides injuries hides the hazards that caused them.',
        },
      },
      {
        say: 'Some events go straight to OSHA, not just the log. A death: report within 8 hours. A hospital admission, an amputation or loss of an eye: within 24.',
        board: {
          title: 'Report to OSHA',
          lines: [
            'Death: within 8 hours',
            'In-patient hospitalization: within 24 hours',
            'Amputation or loss of an eye: within 24 hours',
            'By phone, 1-800-321-OSHA, or the OSHA website',
          ],
        },
      },
      {
        check: {
          ask: 'A worker is admitted to a hospital overnight after an accident. When must the employer report it to OSHA?',
          replies: ['Within 8 hours', 'Within 72 hours', 'On the annual 300A form', 'Within 24 hours'],
          right: 3,
          why: 'A hospital admission must be reported within 24 hours. Only a death has the 8-hour deadline.',
        },
      },
      {
        say: 'To compare plants of different sizes you need a rate, not a count: cases per 100 full-time workers a year, which is 200,000 hours.',
        board: {
          title: 'Total recordable case rate (TRIR)',
          lines: [
            'TRIR = recordable cases × 200,000 ÷ hours worked',
            '200,000 = 100 workers × 40 h × 50 weeks',
            'Same method on days-away or restricted cases: the DART rate',
          ],
        },
      },
      {
        solve: {
          title: 'A shop’s case rate',
          prompt: 'A machine shop had 6 recordable cases in a year. All its workers together worked 240,000 hours. What is its total recordable case rate?',
          answer: 5,
          tolerance: 0.05,
          hints: [
            'Use the formula: cases × 200,000, then divide by the hours.',
            '6 × 200,000 = 1,200,000. Now divide by 240,000.',
          ],
          solution: 'TRIR = 6 × 200,000 ÷ 240,000 = 1,200,000 ÷ 240,000 = 5.0. That is five recordable cases per 100 full-time workers.',
          after: 'It lets a shop of 20 compare itself with a plant of 2,000 on equal terms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do safety professionals compare plants by a rate per 200,000 hours, not by a number of injuries?',
          look: ['size', 'hours', 'compare', 'rate'],
          model: 'A big plant has more injuries just from having more workers and hours. A rate divides out the hours, so a small shop and a large one can be compared fairly.',
        },
      },
      { pause: PAUSE },
      { say: 'Know the rule, keep the log honest, and report on time. Next time: the body itself, from awkward lifts to heat.' },
    ],
    recap: [
      'OSHA sets and enforces standards; NIOSH researches and recommends. Workers can ask, complain and see records, with no retaliation.',
      'Hazard communication: labels, safety data sheets and training for every chemical.',
      'A case is recordable beyond first aid. Deaths are reported in 8 hours; admissions, amputations and eye loss in 24.',
      'TRIR = recordable cases × 200,000 ÷ hours worked, so shops can be compared fairly.',
    ],
    words: [
      { term: 'OSHA', means: 'the Occupational Safety and Health Administration, which sets and enforces workplace rules' },
      { term: 'NIOSH', means: 'the National Institute for Occupational Safety and Health; it researches and recommends but does not enforce' },
      { term: 'safety data sheet (SDS)', means: 'a 16-section document describing a chemical’s hazards, limits and first aid' },
      { term: 'recordable', means: 'an injury or illness that must go on the OSHA log' },
      { term: 'first aid', means: 'simple care such as cleaning, bandaging or an over-the-counter pill; not recordable on its own' },
      { term: 'TRIR', means: 'total recordable incident (case) rate: recordable cases per 100 full-time workers a year' },
      { term: 'general duty clause', means: 'the law’s requirement to keep the workplace free of recognized serious hazards' },
    ],
    homework: {
      deed: 'Read one real SDS, sections 2, 4 and 8, and write a summary',
      how: 'Find a chemical product at home (a cleaner or paint thinner). Search for its safety data sheet online. Read sections 2, 4 and 8. Write three lines: its hazards, first aid, and any exposure limit or PPE listed.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eh303-4',
    title: 'Ergonomics and heat stress',
    minutes: 14,
    goals: [
      'Name the main ergonomic risk factors and redesign a task to reduce them',
      'Compute a recommended weight limit and a lifting index',
      'Compute a WBGT and name heat-illness signs and controls',
    ],
    steps: [
      {
        say: 'Two last hazards, and both come from the work itself: how the body is used, and how hot the job gets.',
        board: {
          title: 'EH 303 · Lesson 4: Ergonomics and heat',
          lines: [
            'Fit the job to the worker, not the worker to the job',
            'Lifting: the NIOSH equation',
            'Heat: WBGT, illness and control',
          ],
        },
      },
      {
        say: 'Ergonomics is fitting the work to the person. Poor fit causes musculoskeletal disorders: strains, inflamed tendons, pinched nerves like carpal tunnel.',
        board: {
          title: 'Ergonomic risk factors',
          lines: [
            'Force: heavy lifts, hard grips',
            'Repetition: the same motion over and over',
            'Awkward posture: twisting, reaching overhead, kneeling',
            'Static posture, contact stress, vibration, cold',
            'Risk grows with how long and how often',
          ],
        },
      },
      { say: 'Take a minute and think of the last time your wrists, neck or back ached after a long task. That ache was an early warning, not a nuisance.' },
      { say: 'It is rarely one big event. A package sorter lifts from the floor a few hundred times a shift, and that slowly wears the back.' },
      { say: 'Apply the hierarchy. Engineering: a lift table, a waist-high conveyor. Administrative: rotation, breaks. PPE is weak: NIOSH doesn’t advise back belts.' },
      {
        check: {
          ask: 'A packer reaches overhead for boxes all day. Which fix is best?',
          replies: ['Tell her to lift with her legs', 'Move the boxes to between waist and shoulder height', 'Give her a wrist brace', 'Switch her to a different shelf each week'],
          right: 1,
          why: 'Keeping the work between waist and shoulder height removes the awkward posture. A brace or a lecture leaves the reach in place.',
        },
      },
      {
        say: 'NIOSH gives lifting a number. In ideal conditions, close to the body at a good height, the limit is 51 pounds. Every bad condition cuts it.',
        board: {
          title: 'NIOSH lifting equation',
          lines: [
            'RWL = 51 lb × HM × VM × DM × AM × FM × CM',
            'HM = 10 ÷ H (H = hands’ distance from the body, inches)',
            'Other factors: height, distance moved, twist, frequency, grip',
            'Lifting index (LI) = load ÷ RWL · over 1.0 means more risk',
          ],
        },
      },
      {
        lab: {
          title: 'How far from the body?',
          at: 0,
          intro: 'Come to the demonstration table. A weighted crate sits on it, with a tape measure and a chalk line on the floor.',
          steps: [
            {
              do: 'Hold the crate against your belly and measure',
              see: 'Hands are about 10 inches from the midpoint between your ankles. The crate feels light, and the back stays upright. HM = 10 ÷ 10 = 1.0.',
            },
            {
              do: 'Hold it at arm’s length and measure',
              see: 'The tape reads about 20 inches. The same crate now feels much heavier, and your lower back has to work to hold you upright.',
            },
            {
              do: 'Work out the horizontal factor',
              ask: 'With hands 20 inches out, what is HM = 10 ÷ H?',
              replies: ['0.5', '2.0', '0.2'],
              right: 0,
              why: '10 ÷ 20 = 0.5. Doubling the distance halves the recommended limit.',
            },
            {
              do: 'Choose a fix',
              ask: 'How would you cut the risk in this task?',
              replies: ['Make the worker stronger', 'Slide the crate closer, or put the shelf by the body', 'Lift it twice as fast'],
              right: 1,
              why: 'Bringing the load close is the engineering fix. Strength and speed leave the leverage on the back, and speed makes it worse.',
            },
          ],
          record: 'In your own words: why does holding a load farther from the body make it so much harder on the back?',
          after: 'The horizontal distance is one of the biggest levers. Moving a load closer costs nothing and helps at once.',
        },
      },
      {
        solve: {
          title: 'The recommended weight limit',
          prompt: 'A worker lifts a crate with her hands 20 inches from her body. Treat every other factor as 1.0. What is the recommended weight limit, in pounds? Use RWL = 51 × (10 ÷ H).',
          answer: 25.5,
          tolerance: 0.1,
          unit: 'lb',
          hints: [
            'H is 20 inches, so HM = 10 ÷ 20.',
            'HM = 0.5. Now 51 × 0.5.',
          ],
          solution: 'HM = 10 ÷ 20 = 0.5. All other factors are 1.0, so RWL = 51 × 0.5 = 25.5 lb. A 30-pound crate would give a lifting index of 30 ÷ 25.5 = 1.18.',
          after: 'A lifting index over 1.0 is the signal to redesign the task.',
        },
      },
      {
        say: 'On to heat. Working makes heat, and sweat sheds it, but only if it evaporates. Humid air and heavy clothing make a hot day dangerous.',
        board: {
          title: 'Heat illness: warning signs',
          lines: [
            'Heat rash and cramps: the mild end',
            'Heat exhaustion: heavy sweat, weakness, nausea, headache',
            'Heat stroke: confusion, collapse, body temp ≥ 103°F',
            'Heat stroke is an emergency: call 911',
          ],
        },
      },
      { say: 'Stroke comes on fast. A worker who is confused or acting strange in the heat is an emergency. Cool them with cold water or ice, and call 911.' },
      {
        say: 'Heat controls follow the ladder. Fans, shade and air conditioning are engineering. Water, rest, schedules and acclimatization are administrative.',
        board: {
          title: 'Controlling heat stress',
          lines: [
            'Acclimatize: new workers 20% day 1, add 20% a day (NIOSH)',
            'Water: about a cup every 15–20 minutes',
            'Shade, fans, rest breaks, work in the cool hours',
            'Buddy system: watch each other for signs',
          ],
        },
      },
      {
        check: {
          ask: 'Maria starts on a roofing crew in July, with no recent heat work. Her usual shift is 8 hours. By NIOSH’s 20 percent rule, how long on day 1?',
          replies: ['About 1.6 hours', '4 hours', '6.4 hours', '8 hours with extra water'],
          right: 0,
          why: '20 percent of 8 hours is 1.6 hours. Each day adds another 20 percent, so she reaches a full day on day 5.',
        },
      },
      {
        say: 'The standard heat measure is the WBGT, wet bulb globe temperature. It blends humidity, radiant heat and air temperature into one weighted sum.',
        board: {
          title: 'WBGT',
          lines: [
            'Outdoors in sun: 0.7 Tnwb + 0.2 Tg + 0.1 Tdb',
            'Indoors or no sun: 0.7 Tnwb + 0.3 Tg',
            'Tnwb: natural wet bulb · Tg: globe · Tdb: ordinary air',
            'Compare it with a limit chart for workload and acclimatization',
          ],
        },
      },
      {
        solve: {
          title: 'A WBGT in the sun',
          prompt: 'On a sunny yard: natural wet bulb 26°C, globe 38°C, air 32°C. Using the outdoor formula, what is the WBGT in °C?',
          answer: 29,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            'Outdoors in sun: 0.7 × 26 + 0.2 × 38 + 0.1 × 32.',
            '18.2 + 7.6 + 3.2.',
          ],
          solution: '0.7 × 26 = 18.2. 0.2 × 38 = 7.6. 0.1 × 32 = 3.2. Sum = 29.0°C. Compare with the limit for the work and acclimatization.',
          after: 'The wet bulb counts most: it carries the humidity, which is what stops sweat from cooling.',
        },
      },
      {
        check: {
          ask: 'A worker in the heat is confused, hot to the touch, and stumbles. What is right?',
          replies: ['Let him sit in the sun and rest', 'Give him salt tablets and wait', 'Send him home, and check on him later', 'Call 911, move him to shade and cool him with cold water'],
          right: 3,
          why: 'Confusion in the heat suggests heat stroke, a life-threatening emergency. Cool the body fast while help is on its way.',
        },
      },
      {
        note: {
          prompt: 'Think of one job you have done or seen that was hot or physically awkward. Write one engineering fix and one administrative fix for it.',
          example: 'A hot kitchen line: engineering, a hood fan and a floor fan at the station. Administrative: water breaks every 20 minutes and a prep job in a cooler spot.',
        },
      },
      { say: 'Heat and strain have a common cure: design the work so that the body is never the part that has to give.' },
      { pause: PAUSE },
      { say: 'Close, and remember: controls first, measure the result, and keep the body in the design.' },
    ],
    recap: [
      'Ergonomic risk comes from force, repetition, awkward posture, static posture, vibration and contact stress, for long periods.',
      'The NIOSH lifting equation starts at 51 pounds and shrinks with every bad condition. Load ÷ RWL over 1.0 means more risk.',
      'Heat stroke is an emergency: confusion or collapse means call 911 and cool fast. Acclimatize new workers gradually.',
      'WBGT combines wet bulb, globe and air temperature into one heat-stress number.',
    ],
    words: [
      { term: 'ergonomics', means: 'fitting the job to the worker to reduce strain and injury' },
      { term: 'musculoskeletal disorder', means: 'an injury to muscles, tendons, joints or nerves from work' },
      { term: 'recommended weight limit (RWL)', means: 'the load most healthy workers can lift under a task’s conditions without added risk' },
      { term: 'lifting index', means: 'the load lifted divided by the RWL' },
      { term: 'acclimatization', means: 'the body’s gradual adjustment to working in heat' },
      { term: 'heat stroke', means: 'a life-threatening heat illness with confusion and a very high body temperature' },
      { term: 'WBGT', means: 'wet bulb globe temperature, a heat-stress index' },
    ],
    homework: {
      deed: 'Set up your desk or work spot to fit you, using a checklist',
      how: 'Use the OSHA computer workstation checklist on your own desk. Adjust screen height, chair, keyboard and feet. Take a before-and-after note on how it feels after two work hours.',
      link: 'https://www.osha.gov/etools/computer-workstations',
    },
  },
];

export const EXAM = [
  {
    ask: 'A plant installs a local exhaust hood at a welding bench. Which level of the hierarchy of controls is that?',
    replies: ['Elimination', 'Substitution', 'Engineering control', 'Administrative control'],
    right: 2,
    why: 'The hood is a physical device that isolates the worker from fumes. That is an engineering control. The hazard is still there, only captured.',
  },
  {
    ask: 'Which sits at the bottom of the hierarchy of controls, as the least reliable fix?',
    replies: ['PPE', 'Elimination', 'Substitution', 'Engineering controls'],
    right: 0,
    why: 'PPE protects only the wearer and depends on fit and use every time. It is the last line of defense, not the first.',
  },
  {
    ask: 'By OSHA’s noise table, how long is a worker allowed at 100 dBA in a day?',
    replies: ['1 hour', '2 hours', '4 hours', '8 hours'],
    right: 1,
    why: '90 dBA allows 8 hours. Each 5 dB halves it: 95 is 4 hours, and 100 is 2 hours.',
  },
  {
    ask: 'A dosimeter shows a 50 percent noise dose over a full shift. What 8-hour average level is that?',
    replies: ['80 dBA', '90 dBA', '95 dBA', '85 dBA'],
    right: 3,
    why: '100 percent is 90 dBA. Each 5 dB halves the time, so 50 percent is 85 dBA, the action level that starts a hearing conservation program.',
  },
  {
    ask: 'A pump runs at 2.0 L/min for 250 minutes and the filter gains 0.50 mg of dust. What is the concentration?',
    replies: ['1.0 mg/m³', '0.25 mg/m³', '2.0 mg/m³', '10 mg/m³'],
    right: 0,
    why: '2.0 × 250 = 500 L, which is 0.5 m³. Concentration = 0.50 mg ÷ 0.5 m³ = 1.0 mg/m³.',
  },
  {
    ask: 'Which of these exposure limits is legally enforceable on an employer?',
    replies: ['NIOSH’s recommended limit', 'ACGIH’s guideline value', 'OSHA’s permissible exposure limit', 'A maker’s advice on the label'],
    right: 2,
    why: 'OSHA’s PELs are law. NIOSH and ACGIH publish recommendations, which are often stricter but not enforceable.',
  },
  {
    ask: 'Which of these injuries must go on the OSHA log?',
    replies: ['A cut cleaned and bandaged', 'A cut closed with stitches', 'A tetanus shot after a scrape', 'A headache treated with an over-the-counter pill'],
    right: 1,
    why: 'Stitches are medical treatment beyond first aid. Cleaning, bandages, tetanus shots and over-the-counter medicine are all first aid.',
  },
  {
    ask: 'A plant has 4 recordable cases and 100,000 hours worked in a year. What is its TRIR?',
    replies: ['2.0', '0.8', '4.0', '8.0'],
    right: 3,
    why: 'TRIR = 4 × 200,000 ÷ 100,000 = 8.0 cases per 100 full-time workers.',
  },
  {
    ask: 'A lift has a recommended weight limit of 30 lb and the worker lifts 45 lb. What is the lifting index?',
    replies: ['1.5', '0.67', '15', '0.5'],
    right: 0,
    why: 'LI = load ÷ RWL = 45 ÷ 30 = 1.5. Anything over 1.0 means more risk and a task worth redesigning.',
  },
  {
    ask: 'A worker in a hot yard is confused and has stopped making sense. What is the right response?',
    replies: ['Let him rest a while in the sun', 'Give him extra salt and wait', 'Have him sit, and check back in an hour', 'Call 911, move him to shade and cool him quickly'],
    right: 3,
    why: 'Confusion in the heat points to heat stroke, a life-threatening emergency. Cool the body fast with cold water or ice and call 911.',
  },
];
