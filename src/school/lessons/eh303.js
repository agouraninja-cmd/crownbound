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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eh303-5',
    title: 'Choosing controls in a messy shop',
    minutes: 13,
    goals: [
      'Work through several hazards in one workplace, one at a time, from the top of the ladder down',
      'Spot the new hazard a fix can create, and the ways a control gets defeated',
      'Layer controls and say how you would confirm they work',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one gave you the ladder. Now you use it on messier material, until the order of the rungs is a habit.',
        board: {
          title: 'EH 303 · Lesson 5: Choosing controls',
          lines: [
            'Real shops have five hazards at once, not one',
            'Take them one at a time, top rung first',
            'Ask what each fix might break',
            'Then confirm it worked',
          ],
        },
      },
      {
        say: 'Our case is Ashby Furniture Refinishing, five workers in a rented building. They strip old chairs, sand them, spray a finish and haul lumber.',
        board: {
          title: 'Ashby Refinishing: the hazards',
          lines: [
            'A thickness planer: very loud',
            'Dry sanding at a bench: fine wood dust',
            'Spraying solvent lacquer: vapors and fire',
            'Hauling 60-lb boards from a low rack',
          ],
        },
      },
      { say: 'Five workers, one owner and little money. That matters: a fix has to be affordable, or it will never happen.' },
      {
        say: 'The owner wants to buy earplugs, masks and back belts, and call it done. Your job is to walk her up the ladder instead.',
        board: {
          title: 'Four questions for each hazard',
          lines: [
            '1. Can we get rid of it? (eliminate)',
            '2. Can we swap in something milder? (substitute)',
            '3. Can we wall it off or draw it away? (engineer)',
            '4. Only then: change the work, then PPE',
          ],
        },
      },
      { say: 'Take the planer. Can we eliminate it? Maybe. If Ashby buys boards already planed to thickness, nobody runs the planer, and the noise is gone.' },
      { say: 'If they must plane in house, the next rung is engineering: a sound enclosure, or a quieter spiral cutterhead. Those cut noise at the source.' },
      { say: 'Now the lacquer. Substitute first: a water-based finish gives off far less vapor. Then engineering: a spray booth with an exhaust fan.' },
      {
        say: 'Here is where practice pays off. Every fix can bring a new problem, and the good hygienist asks what it is before signing off.',
        board: {
          title: 'What did the fix bring with it?',
          lines: [
            'Water-based finish: slower drying, so racks stay in the room',
            'Spray booth fan: needs fresh air coming in to work',
            'Fan motors near vapors: a fire hazard unless rated for it',
            'Enclosure: a new job inside it, cleaning, with its own dust',
          ],
        },
      },
      {
        check: {
          ask: 'Ashby switches to a water-based finish. What should you still check?',
          replies: ['Nothing; water-based means harmless', 'Its safety data sheet, for hazards it still has', 'Only the price', 'Whether the workers like the smell'],
          right: 1,
          why: 'A substitute is milder, not magic. Its safety data sheet lists what hazards remain, and the sheet is where you check.',
        },
      },
      {
        say: 'Controls also fail in the real world. People move a hood out of the way, prop a guard open, or switch off a loud fan because it is annoying.',
        board: {
          title: 'How controls get defeated',
          lines: [
            'A hood moved a long arm away from the source',
            'A filter that is never changed',
            'A control that makes the job slower',
            'Fix: involve the workers, and design the control to be easy',
          ],
        },
      },
      { say: 'So ask the workers. The person who sands all day knows exactly why the hood keeps getting moved, and that answer is design information.' },
      {
        check: {
          ask: 'Sanding dust is thick at the bench. Which is the best first fix?',
          replies: ['Sweep with a dry broom every hour', 'Hang a sign: “Wear a mask”', 'Hook the sander to a dust collector', 'Buy every worker a paper mask'],
          right: 2,
          why: 'A collector on the tool captures the dust where it starts: an engineering control. Dry sweeping stirs dust into the air, and a sign or paper mask is a weak last rung.',
        },
      },
      {
        lab: {
          title: 'Layer controls on a sanding bench',
          at: 0,
          intro: 'Come to the demonstration table. The model bench is Ashby’s sanding station, with a chalk-dust puff and a smoke tube. We build the fix in layers.',
          steps: [
            {
              do: 'Puff dust with a bare sander and no controls',
              see: 'A cloud rises past the model worker’s face and drifts across the room. Under the lamp you can watch it for a full minute.',
            },
            {
              do: 'Hook the sander to a vacuum hose and puff again',
              see: 'Most of the dust goes down the hose. A faint haze still escapes at the edge of the pad, so the fix is good but not total.',
            },
            {
              do: 'Release smoke from the tube at the hose’s nozzle',
              ask: 'The smoke curls into the nozzle. What does this tell you?',
              replies: ['The collector is drawing air at the source', 'The dust is harmless', 'The room is too dusty to measure'],
              right: 0,
              why: 'A smoke tube is a cheap check of airflow. If smoke is pulled in, capture is happening. If it drifts past, the control isn’t working.',
            },
            {
              do: 'Add a damp mop for the floor, not a dry broom',
              see: 'The settled dust is picked up instead of thrown back into the air. This is an administrative control, a work practice, working with the hose.',
            },
            {
              do: 'Choose the last layer',
              ask: 'The haze at the pad’s edge is small but real. What is the right last layer?',
              replies: ['A fitted respirator in a respirator program', 'Take out the vacuum', 'Nothing, since the vacuum is enough'],
              right: 0,
              why: 'PPE is the last line, covering what the higher controls leave. It is not the only line, and it needs a fit test and a program.',
            },
          ],
          record: 'In your own words: which two layers did the most good at the sanding bench, and why were both needed?',
          after: 'Layers are normal. The higher you start, the less the last layer has to do.',
        },
      },
      {
        solve: {
          title: 'How much dust is left?',
          prompt: 'At Ashby’s bench the dust measures 12 mg/m³. A hood on the sander captures 75 percent of it. What concentration is left at the worker, in mg/m³?',
          answer: 3,
          tolerance: 0.05,
          unit: 'mg/m³',
          hints: [
            'If 75 percent is captured, what fraction remains?',
            'The remaining share is 25 percent, or 0.25. Multiply by 12.',
          ],
          solution: '100 − 75 = 25 percent remains. 0.25 × 12 = 3 mg/m³. If the shop’s target is 1 mg/m³, it needs another layer or a better hood.',
          after: 'And only a second measurement after the fix proves the real number.',
        },
      },
      {
        say: 'That last step has a name: confirm. After a control goes in, measure again. Do not trust the invoice, trust the pump or the meter.',
      },
      { say: 'Cost counts too. A pallet under a crate or a hose on a sander costs far less than a program of respirators, and works all day.' },
      {
        check: {
          ask: 'Ashby installs the spray booth. What is the right next step?',
          replies: ['Close the file, since the hazard is controlled', 'Measure vapor exposure again and watch airflow', 'Remove the old respirators', 'Wait for the next inspection'],
          right: 1,
          why: 'Confirmation is part of the job. A booth that is installed but not measured may be doing little, so test it with the same method you used before.',
        },
      },
      {
        note: {
          prompt: 'Pick a hazard from a place you know. Write the top-rung fix, what it might break, and how you would confirm it works.',
          example: 'Hazard: loud blender at a coffee shop. Fix: an enclosure around the blender. Might break: heat and cleaning access. Confirm: measure noise at the counter before and after.',
        },
      },
      { pause: 'Any questions about layering, or about how a fix can backfire? Ask now, before you rank some on your own.' },
      { say: 'For homework, you will do exactly this for one real hazard. Remember: from the top rung down, then confirm.' },
    ],
    recap: [
      'Take hazards one at a time and ask the four questions from the top of the ladder.',
      'Every fix can create a new hazard, so read the new material’s data sheet and check the new process.',
      'Controls are defeated when they slow the work, so design them with the people who use them.',
      'Layer controls, then confirm with a new measurement or a simple test such as a smoke tube.',
    ],
    words: [
      { term: 'layered controls', means: 'several controls on the same hazard, so that one failing does not leave people exposed' },
      { term: 'capture efficiency', means: 'the share of a contaminant a hood or collector pulls away from the worker' },
      { term: 'smoke tube', means: 'a small device that releases a puff of visible smoke so you can see which way air moves' },
      { term: 'confirmation', means: 'measuring again after a control is in to prove that it works' },
      { term: 'defeated control', means: 'a safety device that people disable or work around' },
    ],
    homework: {
      deed: 'Write a control plan for one real hazard, with a way to confirm it',
      how: '1. Pick one hazard at a workplace you can see: a kitchen, shop, lab, garage or office. 2. Write a fix for each of the five rungs. 3. Pick the best layers (two or three). 4. For each, write what new problem it could bring. 5. Write one way you would check that it works. One page, 25 minutes.',
      link: 'https://www.osha.gov/safety-management',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eh303-6',
    title: 'Noise and dust math on real shifts',
    minutes: 14,
    goals: [
      'Add up a noise dose across several levels and turn the dose back into an equivalent level',
      'Convert units correctly: ppm to mg/m³, mg to µg',
      'Catch the common sampling errors, such as drifted flow and a missing blank',
    ],
    steps: [
      {
        say: 'Last unit you ran each calculation once, with tidy numbers. Real shifts are untidy. Today we practice on the kind of numbers you will actually meet.',
        board: {
          title: 'EH 303 · Lesson 6: Real-shift math',
          lines: [
            'Dose across several noise levels',
            'Dose back to an equivalent level',
            'Units: ppm to mg/m³, mg to µg',
            'Catching errors in someone else’s sampling',
          ],
        },
      },
      { say: 'Before any math, name the question: is the number over the limit, or close enough to act on? The math serves that decision.' },
      {
        say: 'Start with noise. A forklift driver’s dosimeter log shows three stretches. Remember: dose is each time over the time allowed, summed.',
        board: {
          title: 'A noise log to work',
          lines: [
            '95 dBA for 2 hours (allowed: 4 h)',
            '90 dBA for 4 hours (allowed: 8 h)',
            '85 dBA for 2 hours (allowed: 16 h)',
            'Dose = 100 × (2/4 + 4/8 + 2/16)',
          ],
        },
      },
      { say: 'You can get the allowed time for any level by the table, or by the formula T = 8 ÷ 2^((L − 90) ÷ 5). At 85 dBA it comes to 16 hours.' },
      {
        solve: {
          title: 'The forklift driver’s dose',
          prompt: 'Using the log on the board — 2 h at 95 dBA, 4 h at 90, 2 h at 85, with 4, 8 and 16 hours allowed — what is the shift’s noise dose in percent?',
          answer: 112.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Write each fraction: 2/4, 4/8 and 2/16.',
            '0.5 + 0.5 + 0.125 = 1.125. Multiply by 100.',
          ],
          solution: '2 ÷ 4 = 0.5. 4 ÷ 8 = 0.5. 2 ÷ 16 = 0.125. Sum = 1.125, so the dose is 112.5 percent: over 100.',
          after: 'The 85 stretch counts in a hearing-program dose (80 dBA up). A PEL-setting dosimeter starts at 90 and reads 100 here. Know the setting.',
        },
      },
      {
        say: 'Now backward: what single level would give the same dose? There is a formula, but remember the anchors and you can estimate in your head.',
        board: {
          title: 'Dose to 8-hour level',
          lines: [
            '50% = 85 dBA · 100% = 90 · 200% = 95 · 400% = 100',
            'Exact: TWA = 16.61 × log10(Dose ÷ 100) + 90',
            '112.5% sits a little above 90: about 91 dBA',
          ],
        },
      },
      { say: 'Always sanity-check the answer. A dose a little over 100 percent should land a little over 90 dBA. If your calculator says 41, you slipped.' },
      {
        check: {
          ask: 'A worker’s dosimeter reads a 200 percent dose for the shift. What is the 8-hour equivalent level?',
          replies: ['85 dBA', '90 dBA', '95 dBA', '100 dBA'],
          right: 2,
          why: 'Each doubling of dose is another 5 dB. 100 percent is 90 dBA, so 200 percent is 95 dBA.',
        },
      },
      {
        say: 'On to chemicals, where unit slips are the most common mistake. Gas and vapor limits are often in ppm, but a lab may report mg/m³.',
        board: {
          title: 'ppm to mg/m³',
          lines: [
            'mg/m³ = ppm × molecular weight ÷ 24.45',
            '(at 25°C and normal air pressure)',
            'Toluene, molecular weight 92.1',
            'Always write the units next to every number',
          ],
        },
      },
      {
        solve: {
          title: 'Toluene in mg/m³',
          prompt: 'A worker breathes 50 ppm of toluene (molecular weight 92.14). Using mg/m³ = ppm × MW ÷ 24.45, what is that in mg/m³? Round to the nearest whole number.',
          answer: 188,
          tolerance: 1,
          unit: 'mg/m³',
          hints: [
            '50 × 92.14 first.',
            '4,607 ÷ 24.45.',
          ],
          solution: '50 × 92.14 = 4,607. 4,607 ÷ 24.45 = 188.4, or about 188 mg/m³.',
          after: 'Now a limit written in ppm and a result written in mg/m³ can meet on equal terms.',
        },
      },
      { say: 'Check the size, too. Toluene is much heavier than the 24.45 in the formula, so the mg/m³ number must be bigger than the ppm number. It is.' },
      { say: 'The other slip is mass. A lab reports 0.12 milligrams, but the silica limit is in micrograms. One milligram is a thousand micrograms.' },
      {
        solve: {
          title: 'A silica result in micrograms',
          prompt: 'A pump pulled 0.96 m³ of air. The lab found 0.12 mg of respirable silica on the filter. What is the concentration in µg/m³? (1 mg = 1,000 µg.)',
          answer: 125,
          tolerance: 0.5,
          unit: 'µg/m³',
          hints: [
            'First change 0.12 mg to micrograms.',
            '0.12 mg = 120 µg. Now 120 ÷ 0.96.',
          ],
          solution: '0.12 mg × 1,000 = 120 µg. 120 µg ÷ 0.96 m³ = 125 µg/m³. That is 2.5 times the 50 µg/m³ limit.',
          after: 'A missed zero would have called this a pass. Units are not decoration.',
        },
      },
      { say: 'One more habit: carry every digit until the last step and round once, at the end. Rounding early moves a result that sits near a limit.' },
      {
        say: 'Now think like the reviewer. Someone hands you a sampling report. Before you trust its number, check how the sampling was done.',
        board: {
          title: 'Checking a sample',
          lines: [
            'Pump calibrated before AND after, flow within about 5%',
            'Filter in the breathing zone, for the full task',
            'A field blank sent with the batch',
            'Time, flow and worker written down on the spot',
          ],
        },
      },
      {
        check: {
          ask: 'Where should a worker’s dust sampling filter be clipped?',
          replies: ['On a bench ten feet from the work', 'In the toolbox', 'On the truck dashboard', 'Near the collar, in the breathing zone'],
          right: 3,
          why: 'The filter must catch what the worker breathes, so it rides near the nose and mouth, not somewhere in the room.',
        },
      },
      {
        lab: {
          title: 'Review a sampling record',
          at: 2,
          intro: 'Come to the sampling station. Cal has left a worker’s sampling sheet and the pump’s log on the stand. Check them as a reviewer would.',
          steps: [
            {
              do: 'Read the calibration line',
              see: 'Before the shift the flow was 2.00 L/min. After the shift it was 1.70 L/min. The lab used 2.00 L/min for the whole day.',
            },
            {
              do: 'Judge the flow drift',
              ask: 'The flow fell about 15 percent over the shift. What does that do to the reported concentration?',
              replies: ['It makes it too low, because the real volume was smaller', 'It makes it too high', 'Nothing, since the pump ran all day'],
              right: 0,
              why: 'The lab divided by too large a volume. The real air was less, so the true concentration is higher than reported. A drift this large means the sample is suspect.',
            },
            {
              do: 'Look for the field blank',
              see: 'The batch has no blank filter. A blank travels to the site, is opened and handled like the others, but no air passes through it.',
            },
            {
              do: 'Ask why a blank matters',
              ask: 'What does a field blank show?',
              replies: ['Whether the filters were contaminated by handling or shipping', 'How heavy the pump is', 'The worker’s weight'],
              right: 0,
              why: 'If the blank gains weight or shows a trace, the contamination came from handling, not from the air. Without it, you can’t tell.',
            },
            {
              do: 'Decide what to do with the report',
              ask: 'What is the right call?',
              replies: ['Accept it, since a lab ran it', 'Treat the number as uncertain, and resample with a better record', 'Throw out the whole program'],
              right: 1,
              why: 'A single weak record does not condemn the program, but the number can’t be trusted. Resample, calibrate before and after, and add a blank.',
            },
          ],
          record: 'In your own words: which error in this record mattered most, and how would you prevent it next time?',
          after: 'This is how real reviewers read. The number is only as good as the record behind it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do hygienists calibrate the pump both before and after a shift?',
          look: ['flow', 'drift', 'volume', 'concentration'],
          model: 'The pump’s flow can drift during a shift as batteries run down or the filter loads up. Volume is flow times time, so an uncorrected drift gives a wrong volume and a wrong concentration. Checking at both ends shows how far it moved.',
        },
      },
      { pause: 'Any questions on the doses or the conversions? Ask now, before the homework does it on real numbers.' },
      { say: 'Write the units, check the record, and compare to the right limit. That is the whole discipline.' },
    ],
    recap: [
      'Noise dose adds every stretch’s time over its allowed time (a hearing-conservation dose counts sounds from 80 dBA up); each doubling of dose is +5 dB.',
      'mg/m³ = ppm × molecular weight ÷ 24.45, at room temperature and normal pressure.',
      'A milligram is 1,000 micrograms. A unit slip can turn a failure into a pass.',
      'Before trusting a sample, check calibration before and after, breathing-zone placement and a field blank.',
    ],
    words: [
      { term: 'ppm', means: 'parts per million, a way to state a gas or vapor’s concentration by volume' },
      { term: 'molecular weight', means: 'the mass of one mole of a substance, used to convert ppm to mg/m³' },
      { term: 'field blank', means: 'an unused filter handled like the real ones, to show whether handling contaminated them' },
      { term: 'calibration drift', means: 'a change in a pump’s flow over time, which makes the air volume wrong' },
      { term: 'equivalent level', means: 'the steady 8-hour sound level that would give the same dose as the real day' },
    ],
    homework: {
      deed: 'Do five exposure calculations on paper and check the units',
      how: '1. Make up a noise log of three levels and times, and compute the dose from the OSHA table. 2. Turn the dose into an 8-hour level. 3. Convert 25 ppm of toluene to mg/m³. 4. Compute a dust concentration from flow, time and mass. 5. Write the unit next to every number and have someone check one. 20 minutes.',
      link: 'https://www.osha.gov/noise',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eh303-7',
    title: 'Records, rates and labels on real cases',
    minutes: 13,
    goals: [
      'Decide whether a case is work-related and recordable, and count its days',
      'Calculate TRIR and DART from hours worked',
      'Find what you need on a safety data sheet and a label, quickly',
    ],
    steps: [
      {
        say: 'Today is practice with paper. Safety managers spend real hours on the log, the rates and the sheets, and the mistakes are small and costly.',
        board: {
          title: 'EH 303 · Lesson 7: Records in practice',
          lines: [
            'Is it work-related? Is it recordable?',
            'Counting days away and restricted days',
            'TRIR and DART from real hours',
            'Reading an SDS fast',
          ],
        },
      },
      {
        say: 'First question on any case: is it work-related? An injury at the employer’s premises is presumed to be, with a few exceptions.',
        board: {
          title: 'Work-related?',
          lines: [
            'Presumed if it happened in the work environment',
            'Not if it came from a voluntary wellness or social event',
            'Not if it came from eating or drinking your own food',
            'Not from a personal medical condition alone',
          ],
        },
      },
      { say: 'Second question: does it meet a recording rule? Death, days away, restricted work, medical treatment, or a significant diagnosis.' },
      {
        check: {
          ask: 'A worker rolls an ankle in a voluntary Saturday softball game run by the company. Is it on the OSHA log?',
          replies: ['Yes, since the company ran it', 'No, since it came from a voluntary social event', 'Yes, if she went to the doctor', 'Only if it is Monday'],
          right: 1,
          why: 'Injuries from voluntary participation in a recreational event are one of the exceptions to work-relatedness. Required participation would change the answer.',
        },
      },
      {
        say: 'Third: count the days. Days away and restricted days are counted in calendar days, not shifts, and the day of the injury is not counted.',
        board: {
          title: 'Counting days',
          lines: [
            'Start counting the day AFTER the injury',
            'Calendar days, weekends included if still away',
            'Days away and days restricted are counted apart',
            'Cap at 180 days for each',
          ],
        },
      },
      {
        solve: {
          title: 'Count the days',
          prompt: 'A worker strains her shoulder on Tuesday. A doctor keeps her off work from Wednesday through the following Monday. How many calendar days away from work should be logged?',
          answer: 6,
          hints: [
            'The day of the injury, Tuesday, is not counted.',
            'Count Wednesday, Thursday, Friday, Saturday, Sunday and Monday.',
          ],
          solution: 'Wednesday through Monday is six calendar days. The weekend counts because she was still away, and Tuesday, the injury day, does not.',
          after: 'The log counts calendar days, so a weekend inside the stretch is included.',
        },
      },
      {
        say: 'Now the rates. TRIR counts all recordable cases. DART counts only cases with days away, restricted work or transfer. Both use 200,000 hours.',
        board: {
          title: 'TRIR and DART',
          lines: [
            'TRIR = all recordable cases × 200,000 ÷ hours',
            'DART = (days away + restricted + transfer) × 200,000 ÷ hours',
            'Hours = hours actually worked by all employees',
            'No hours records? 2,000 per full-time worker is the estimate',
          ],
        },
      },
      {
        solve: {
          title: 'Rates from headcount',
          prompt: 'A plant averaged 85 full-time workers, each working 2,000 hours. It logged 5 recordable cases, 2 of them with days away or restricted work. What is the TRIR?',
          answer: 5.88,
          tolerance: 0.05,
          hints: [
            'Hours = 85 × 2,000 = 170,000.',
            'TRIR = 5 × 200,000 ÷ 170,000.',
          ],
          solution: '85 × 2,000 = 170,000 hours. 5 × 200,000 = 1,000,000. 1,000,000 ÷ 170,000 = 5.88. Its DART rate would use 2 cases: 400,000 ÷ 170,000 = 2.35.',
          after: 'Managers compare these with the industry averages the Bureau of Labor Statistics publishes each year.',
        },
      },
      { say: 'Hours means hours actually worked, overtime included. Paid vacation and sick days are not hours worked, so they stay out.' },
      {
        lab: {
          title: 'Four more case cards',
          at: 0,
          intro: 'Come to the demonstration table. A new stack of case cards is waiting. Run each through three questions: work-related, recordable, and what kind.',
          steps: [
            {
              do: 'Read card 1: the burn',
              ask: 'A cook burns her hand on a pan. The clinic cleans it and applies a bandage, nothing more. Recordable?',
              replies: ['Yes, a burn is a burn', 'No, since it was only first aid', 'Yes, since it happened in the kitchen'],
              right: 1,
              why: 'Cleaning and bandaging are first aid. The place of the injury is work-related, but the treatment did not pass the recording test.',
            },
            {
              do: 'Read card 2: the burn, a week later',
              ask: 'The same burn gets infected. A doctor prescribes an antibiotic. Now?',
              replies: ['Still not recordable', 'Recordable: prescription medication is medical treatment', 'Recordable only if she misses work'],
              right: 1,
              why: 'A prescription is medical treatment beyond first aid, so the case becomes recordable. An update to a case counts too.',
            },
            {
              do: 'Read card 3: the back strain',
              ask: 'A worker’s doctor orders light duty for 5 days. He lifts no more than 10 pounds and keeps working. What kind?',
              replies: ['Days away', 'Restricted work', 'First aid'],
              right: 1,
              why: 'He is not away from work, but his duties are restricted by a doctor’s order. It is a restricted-work case, and part of DART.',
            },
            {
              do: 'Read card 4: the lunch',
              see: 'A worker chokes on a sandwich from home at his desk, and a coworker clears it. No treatment follows. It is not work-related: it came from eating his own food.',
            },
          ],
          record: 'In your own words: which cards turned on the work-related test, and which on the treatment test?',
          after: 'Good. Notice that three questions settle almost every case.',
        },
      },
      { say: 'Entries go on the log within seven calendar days of learning of a recordable case. A late log is the first thing an inspector notices.' },
      {
        say: 'One ethics note. A zero on the log must be true. Bonuses tied to “no injuries” can pressure workers not to report.',
      },
      { say: 'OSHA treats programs that punish workers for reporting as possible retaliation. A good safety culture rewards finding hazards, not hiding injuries.' },
      { say: 'Records are kept five years after the year they cover, and workers or their representatives may ask for copies of the log.' },
      {
        check: {
          ask: 'A crew gets a pizza party if it goes a month with no reported injuries. What is the risk?',
          replies: ['None; it is just a reward', 'Workers may hide injuries, and the log may be false', 'The pizza gets cold', 'The rate goes up'],
          right: 1,
          why: 'Rewards for a low count push people to under-report. Better to reward reporting near misses and fixing hazards.',
        },
      },
      {
        say: 'Last, labels and sheets. In a hurry you do not read all 16 sections. You go to the three that answer your question.',
        board: {
          title: 'The SDS in a hurry',
          lines: [
            'Section 2: hazards, pictograms, signal word',
            'Section 4: first-aid measures',
            'Section 7: handling and storage',
            'Section 8: exposure limits and PPE',
            'Section 9: flash point and other properties',
          ],
        },
      },
      {
        check: {
          ask: 'You need to know the exposure limit and what glove to wear. Which SDS section first?',
          replies: ['Section 1', 'Section 8', 'Section 14', 'Section 16'],
          right: 1,
          why: 'Section 8 is “Exposure controls and personal protection”. It lists limits, ventilation advice and the PPE to use.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-question test for any case on the log, in your own words.',
          example: '1. Did it happen because of work? 2. Did it need more than first aid, or time off, or restricted duty? 3. What kind of case is it, and how many days?',
        },
      },
      { pause: 'Any questions on the cases or the rates? Ask now, because the homework is a stack of fresh ones.' },
      { say: 'Records feel dry, but every honest line on the log is a hazard somebody could still fix.' },
    ],
    recap: [
      'Ask three questions of any case: work-related? recordable? what kind, and how many days?',
      'Days are counted in calendar days starting the day after the injury, and capped at 180.',
      'TRIR uses all recordable cases and DART only days-away, restricted and transfer cases, both per 200,000 hours.',
      'Bonuses tied to a zero count can hide injuries. A fast read of an SDS goes to sections 2, 4, 8 and a few more.',
    ],
    words: [
      { term: 'work-related', means: 'caused or made worse by events or exposures in the work environment' },
      { term: 'DART rate', means: 'days away, restricted or transferred cases per 100 full-time workers a year' },
      { term: 'restricted work', means: 'a case where a worker cannot do all of the usual job but still works' },
      { term: 'retaliation', means: 'punishing a worker for reporting an injury or a hazard' },
      { term: 'signal word', means: 'the label word “Danger” or “Warning” that shows how serious a chemical’s hazard is' },
    ],
    homework: {
      deed: 'Judge six made-up cases on a practice log, then compute TRIR',
      how: '1. Write six short injury cases (a cut, a strain, a burn, a fall, a rash, a lunch choking). 2. For each, answer: work-related, recordable, and what kind. 3. Add days where they apply. 4. Pick 60,000 hours worked and compute TRIR and DART. 5. Say which case was hardest and why. 25 minutes.',
      link: 'https://www.osha.gov/recordkeeping',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eh303-8',
    title: 'Lifting and heat on realistic jobs',
    minutes: 14,
    goals: [
      'Compute a recommended weight limit using three factors and read the lifting index',
      'Calculate an indoor WBGT and judge a heat plan',
      'Pick controls for a strain or heat problem from the top of the ladder',
    ],
    steps: [
      {
        say: 'Last unit you used the lifting equation with one factor and the WBGT once. Today you use them on tasks that look like real jobs.',
        board: {
          title: 'EH 303 · Lesson 8: Strain and heat in practice',
          lines: [
            'Lifting: three factors, then the index',
            'Fixes: where the load starts and ends',
            'Heat: indoor WBGT and a plan',
            'Most real fixes are cheap',
          ],
        },
      },
      {
        say: 'The NIOSH equation has more factors than the horizontal one. Today we add two more: where the hands start, and how far they travel.',
        board: {
          title: 'Two more factors',
          lines: [
            'VM = 1 − 0.0075 × |V − 30|  (V = start height, inches)',
            'Best start height: 30 inches, about knuckle height',
            'DM = 0.82 + 1.8 ÷ D  (D = distance lifted, inches)',
            'Longer lifts lower the limit',
          ],
        },
      },
      { say: 'Both are simple. Lifting from the floor or from above the shoulder lowers the limit, and so does a long haul up or down.' },
      { say: 'H is measured from the midpoint between the ankles to the hands. A tape measure on the floor is all you need for it.' },
      {
        lab: {
          title: 'Raise the crate',
          at: 0,
          intro: 'Come to the demonstration table. A weighted crate rides on an adjustable stand beside a yardstick. We will change where the lift starts.',
          steps: [
            {
              do: 'Set the stand to 30 inches and lift the crate',
              see: 'Your hands start about knuckle height. The back stays straight and the crate comes up easily. VM = 1 − 0.0075 × |30 − 30| = 1.0.',
            },
            {
              do: 'Lower the stand to the floor and lift again',
              see: 'You bend deep and the lower back takes the load. V is near 0, so VM = 1 − 0.0075 × 30, which is about 0.78.',
            },
            {
              do: 'Compute the cut in the limit',
              ask: 'By how much does the floor start cut the limit?',
              replies: ['About 22 percent', 'About 2 percent', 'About 50 percent'],
              right: 0,
              why: 'VM of 0.775 means 77.5 percent of the limit is left, so a bit over 22 percent is lost, from the start height alone.',
            },
            {
              do: 'Think of the cheapest fix',
              ask: 'Which fix is cheapest and highest on the ladder?',
              replies: ['Raise the crate on a pallet or a lift table', 'Train the worker to lift faster', 'Buy a back belt'],
              right: 0,
              why: 'Raising the start height is an engineering control, and it costs little. A belt is PPE, and NIOSH does not recommend back belts.',
            },
          ],
          record: 'In your own words: why does the floor start hurt more than a start at knuckle height?',
          after: 'Most fixes in this field are not a purchase. They are a pallet, a shelf, a cart.',
        },
      },
      {
        solve: {
          title: 'RWL with three factors',
          prompt: 'Hands start 15 inches out (H = 15) and 15 inches high (V = 15). Treat every other factor as 1.0. Using HM = 10 ÷ H and VM = 1 − 0.0075 × |V − 30|, what is RWL in pounds, to the nearest tenth?',
          answer: 30.2,
          tolerance: 0.2,
          unit: 'lb',
          hints: [
            'HM = 10 ÷ 15 = 0.667. VM = 1 − 0.0075 × 15.',
            'VM = 0.8875. RWL = 51 × 0.667 × 0.8875.',
          ],
          solution: 'HM = 10 ÷ 15 = 0.667. VM = 1 − 0.0075 × 15 = 0.8875. RWL = 51 × 0.667 × 0.8875 = 30.2 lb.',
          after: 'Two modest bad conditions cost 40 percent of the 51 pounds.',
        },
      },
      { say: 'See the order of fixes: bring the load closer, raise the start, shorten the haul. All of that comes before anyone talks about lifting technique.' },
      {
        check: {
          ask: 'The worker lifts a 45-pound box in that same task, where RWL is 30.2 lb. About what is the lifting index?',
          replies: ['0.67', '1.0', '1.5', '2.5'],
          right: 2,
          why: 'LI = 45 ÷ 30.2 = 1.49. That is well over 1.0, so the task should be redesigned, not just watched.',
        },
      },
      { say: 'An index of 1.0 or less is low risk for most workers. Above 1.0 the risk rises, and above 3.0 many workers are at high risk.' },
      {
        say: 'Heat next. Indoors with no sun, the WBGT uses only two terms: 0.7 times the natural wet bulb, plus 0.3 times the globe temperature.',
        board: {
          title: 'Indoor WBGT, in practice',
          lines: [
            'WBGT = 0.7 Tnwb + 0.3 Tg',
            'Foundry, bakery, laundry, a warehouse in July',
            'Compare to a limit for the work level and acclimatization',
            'Heavier work and new workers: lower limits',
          ],
        },
      },
      {
        solve: {
          title: 'A bakery’s WBGT',
          prompt: 'Near the ovens in a bakery, natural wet bulb is 24°C and globe temperature is 33°C. Using the indoor formula, what is the WBGT in °C?',
          answer: 26.7,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            '0.7 × 24 first, then 0.3 × 33.',
            '16.8 + 9.9.',
          ],
          solution: '0.7 × 24 = 16.8. 0.3 × 33 = 9.9. WBGT = 26.7°C. Whether that is safe depends on the work level and whether workers are acclimatized.',
          after: 'And a reading of 26.7 for heavy work by a new hire may be over the line.',
        },
      },
      { say: 'The same number can be fine or not. Compare it with a limit chart from NIOSH or ACGIH, which lowers the limit for heavy work and new workers.' },
      {
        say: 'A heat plan is a short list the supervisor can follow without thinking. Here is what a good one holds.',
        board: {
          title: 'A heat plan in five lines',
          lines: [
            'Check the forecast or WBGT at the start of each shift',
            'Water within reach and the habit of drinking',
            'Shade or cool rest area, and rest breaks by heat level',
            'Gradual start for new workers',
            'Who calls 911, and what they say',
          ],
        },
      },
      { say: 'Write the plan before July, not on the hottest afternoon, and put a person’s name next to every line.' },
      {
        say: 'Rules differ. OSHA has been developing a national heat rule, so check its current status. Some states, such as California, have their own already.',
      },
      {
        check: {
          ask: 'A hot warehouse plans to “remind workers to stay hydrated.” Where does that sit on the ladder?',
          replies: ['Elimination', 'Engineering', 'Administrative or lower, so it needs more above it', 'It is a replacement for ventilation'],
          right: 2,
          why: 'Reminders are an administrative practice. They help, but a stronger plan adds fans, shade or a cooler process above them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do new workers need a slower start in the heat, even if they are fit?',
          look: ['acclimatization', 'body', 'adjusts', 'days'],
          model: 'The body adjusts to heat over days by sweating sooner, sweating more and losing less salt. Fitness helps little before that. Starting at part of a shift and building up gives time for the adjustment.',
        },
      },
      { pause: 'Any questions on the lift factors or the heat plan? Ask now, before you do both for a job of your own.' },
      { say: 'Next unit leaves the practice room and goes onto the job itself. You have the tools. Now we use them the way people are paid to.' },
    ],
    recap: [
      'VM and DM add start height and lift distance to the NIOSH equation; the best start is about knuckle height.',
      'RWL multiplies 51 pounds by every factor. A lifting index over 1.0 means the task should be redesigned.',
      'Indoor WBGT is 0.7 × natural wet bulb + 0.3 × globe temperature.',
      'A heat plan is short and concrete: monitoring, water, shade and breaks, gradual start and an emergency step.',
    ],
    words: [
      { term: 'vertical multiplier', means: 'the NIOSH factor that lowers the limit when a lift starts too low or too high' },
      { term: 'distance multiplier', means: 'the NIOSH factor that lowers the limit for longer vertical lifts' },
      { term: 'lift table', means: 'an adjustable platform that keeps loads at a good height' },
      { term: 'natural wet bulb', means: 'a temperature that reflects humidity and air movement as sweat would feel them' },
      { term: 'heat plan', means: 'a written list of steps for working safely in hot conditions' },
    ],
    homework: {
      deed: 'Analyze one lifting task you do, then write a short heat plan',
      how: '1. Pick a task you lift for (laundry, groceries, a box at work). 2. Measure H (hands from body), V (start height) and the weight. 3. Compute RWL with HM and VM, and the lifting index. 4. Write one fix. 5. Write a five-line heat plan for a hot place you know. 30 minutes.',
      link: 'https://www.osha.gov/heat-exposure',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eh303-9',
    title: 'Walking a shop: the hazard survey',
    minutes: 14,
    goals: [
      'Plan and carry out a walk-through of a workplace, following the material from door to door',
      'Break a job into steps and list the hazards and controls for each (a job hazard analysis)',
      'Rank findings by severity and likelihood and report the top few to a manager',
    ],
    steps: [
      {
        say: 'Welcome to the On the Job unit. From here every lesson is a real case, the way a working hygienist meets it. Today: the walk-through.',
        board: {
          title: 'EH 303 · Lesson 9: The hazard survey',
          lines: [
            'The case: Delgado Cabinets, 12 workers',
            'Read first, then walk, then ask, then rank',
            'Tools: JHA form, chemical inventory, risk matrix',
            'Result: a short email to the manager',
          ],
        },
      },
      { say: 'Priya Delgado owns a cabinet shop. Her workers complain of headaches and dust. She has no safety person, so she calls you. Where do you start?' },
      { say: 'Not in the shop. Start with paper: a floor plan, a list of the chemicals, the last three years of the injury log, and a description of the process.' },
      {
        say: 'Then walk, following the material. Wood comes in at the dock and cabinets leave at the dock. Everything between is where hazards live.',
        board: {
          title: 'At each station, ask',
          lines: [
            'What is done here, and with what tool or chemical?',
            'What comes off it: noise, dust, vapor, heat, force?',
            'Who is near, and for how long?',
            'What controls are in place, and are they in use?',
          ],
        },
      },
      { say: 'Take photos only if the owner agrees, and never of people’s faces. A phone camera is fine. Notes with a time and a place are better than memory.' },
      { say: 'Talk to the workers, away from the boss if you can. They know the near misses, the hood that gets moved and the saw that kicks. Ask what worries them.' },
      {
        say: 'To study one job closely, you write a job hazard analysis, a JHA. Break the job into steps, then list the hazard and the control for each step.',
        board: {
          title: 'A job hazard analysis (JHA)',
          lines: [
            'Step: Load boards onto the table saw',
            'Hazard: lifting 40 lb boards from floor level',
            'Hazard: kickback and the blade',
            'Control: rack at waist height, riving knife, push stick',
          ],
        },
      },
      {
        check: {
          ask: 'In a JHA for “sand a cabinet door,” which line is a hazard for the step, not a control?',
          replies: ['Hook the sander to the dust collector', 'Wear a fitted respirator', 'Fine wood dust in the worker’s breathing zone', 'Sweep with a damp mop'],
          right: 2,
          why: 'A hazard is what could hurt someone: the dust. The other three are controls, from engineering to administrative to PPE.',
        },
      },
      {
        say: 'Chemicals get their own list. Most shops keep it in a spreadsheet: Excel or Google Sheets is fine. The law expects every product to have its sheet.',
        board: {
          title: 'Chemical inventory columns',
          lines: [
            'Product and maker · where used · amount on hand',
            'Main hazards (from SDS section 2)',
            'Exposure limit (from SDS section 8)',
            'SDS on file? Date checked',
            'Who uses it, and how often',
          ],
        },
      },
      {
        say: 'You will find more than you can fix this month. So rank them. Score each by how bad the harm could be and how likely it is, each from one to four.',
        board: {
          title: 'A simple risk matrix',
          lines: [
            'Severity 1 first aid · 2 lost time · 3 serious · 4 permanent',
            'Likelihood 1 rare · 2 possible · 3 likely · 4 happening now',
            'Score = severity × likelihood',
            '1–4 low · 5–9 medium · 10–16 high: fix first',
          ],
        },
      },
      {
        solve: {
          title: 'Score the finding',
          prompt: 'At Delgado Cabinets a finishing worker sprays solvent lacquer without a booth. Harm could be permanent (severity 4) and exposure is happening now (likelihood 4). Using the board, is the risk low, medium or high? Answer in one word.',
          answer: 'high',
          accept: ['High', 'high risk'],
          hints: [
            'Score = severity × likelihood.',
            '4 × 4 = 16. Where does 16 fall on the scale?',
          ],
          solution: '4 × 4 = 16, which is in the 10–16 band: high. This one goes to the top of the list for a fix.',
          after: 'A matrix is crude, but it makes you say why one problem comes before another.',
        },
      },
      { say: 'How you write the finding matters. Vague notes get ignored. A good one says where, what you saw, and why it matters.' },
      {
        check: {
          ask: 'Which note about the sanding bench is the most useful?',
          replies: ['Dust is everywhere and it is bad', 'Bench 2: the orbital sander has no collector hookup; fine dust visible in the lamp light', 'Workers need to be more careful', 'The shop is a mess'],
          right: 1,
          why: 'It names the place, the tool and what you saw, so the owner can act on it. The others are opinions that give no place to begin.',
        },
      },
      {
        lab: {
          title: 'Walk the model shop',
          at: 0,
          intro: 'Come to the demonstration table. A small model of Delgado’s shop sits here, with three stations. Walk it as you would the real one.',
          steps: [
            {
              do: 'Visit the dock and the rack',
              see: 'Boards are stacked on the floor, and a worker lifts them from knee height. The rack on the wall is empty, because it is too far from the saw.',
            },
            {
              do: 'Visit the sanding bench',
              ask: 'A sander lies unhooked beside a dust collector with its hose coiled. What do you write?',
              replies: ['A dust control is present but not in use; ask why', 'Dust is under control', 'The worker is lazy'],
              right: 0,
              why: 'The collector exists but is not connected, and the useful question is why. Often the hose is too short or the fit is poor, which is a design fix.',
            },
            {
              do: 'Visit the finishing corner',
              see: 'Two cans of solvent lacquer stand open next to a space heater. There is no booth, only a window fan blowing out.',
            },
            {
              do: 'Pick the finding to report first',
              ask: 'Which finding goes first in the email?',
              replies: ['Lacquer vapors near a heater: fire and health', 'Boards on the floor', 'The empty rack'],
              right: 0,
              why: 'Flammable vapor near an ignition source can hurt many people at once, and it ranks highest. The lifting problem is real but second.',
            },
          ],
          record: 'In your own words: what did you learn at each station that you could not have learned from the paper?',
          after: 'That is the point of the walk. The paper tells you what is supposed to happen, and the floor shows you what does.',
        },
      },
      {
        say: 'Now tell her. A busy owner will read three short paragraphs. Give her the top findings, one fix for each, and a date to talk.',
      },
      {
        code: {
          title: 'Email to the owner',
          kind: 'write',
          prompt: 'Write a short email to Priya Delgado. Report your top two findings (the lacquer corner and the sanding bench), suggest a first fix for each, and ask for a time to meet.',
          starter: 'Hi Priya, the shop is dangerous and everything needs work. Please fix it all. Thanks.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'A few short paragraphs', paragraphs: [2, 6] },
            { name: 'Names the sanding bench or dust', uses: '\\b(sanding|sander|dust)\\b', flags: 'i' },
            { name: 'Names the lacquer or finishing corner', uses: '\\b(lacquer|finishing|spray|vapor)', flags: 'i' },
            { name: 'Suggests a first fix', uses: '\\b(collector|booth|hook|exhaust|ventilation|water-based)', flags: 'i' },
            { name: 'Asks for a time to meet', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|this week|next week|meet)\\b', flags: 'i' },
            { name: 'Does not call anything a legal violation', lacks: 'violat', flags: 'i' },
          ],
          hints: [
            'Open with one line that tells her what the email is: a summary of what you saw in the walk.',
            'Give each finding its own short paragraph, with the place, what you saw, and the first fix.',
            'End with a request: a day or two this week to go over the rest.',
          ],
          solution: 'Hi Priya,\n\nThank you for showing me around the shop today. Two findings need attention first.\n\nFirst, the finishing corner. Two cans of solvent lacquer stand open beside a space heater, and there is no spray booth. Vapor and fire are both risks. Please move the heater and keep lids on, and I will price a small booth with an exhaust fan.\n\nSecond, the sanding bench. The orbital sander is not connected to the dust collector, so fine dust fills the air. A longer hose may be all it needs.\n\nCan we meet Thursday for 20 minutes to go over the rest of the list?\n\nBest,\nAlex',
          review: 'Look for a clear subject, specific places and what was seen, one concrete first fix for each finding, a plain tone with no blame or legal claims, and a specific ask at the end.',
          after: 'Short, specific, one ask. That is an email an owner will actually act on.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask a worker during a walk-through, in your own words.',
          example: 'What part of the job worries you most? Is there anything you work around because it is slow? When did you last feel sick or sore after a shift?',
        },
      },
      { pause: 'Any questions about the walk, the JHA or the ranking? Ask now. The homework is a small survey of your own.' },
      { say: 'Report what you saw, and be honest about what you did not check. A walk-through screens, and measurements come after.' },
    ],
    recap: [
      'Read first (floor plan, chemical list, injury log), then walk the process in order, and talk with workers.',
      'A JHA breaks a job into steps and lists the hazard and control at each step.',
      'Keep a chemical inventory in a spreadsheet with hazards, limits and SDS status for every product.',
      'Rank findings by severity × likelihood, and report the top few in a short, specific email with one ask.',
    ],
    words: [
      { term: 'job hazard analysis (JHA)', means: 'a step-by-step breakdown of a job listing the hazards and controls for each step' },
      { term: 'walk-through survey', means: 'a planned tour of a workplace to find hazards by following the work' },
      { term: 'chemical inventory', means: 'a list of every chemical product on site with its hazards and safety data sheet' },
      { term: 'risk matrix', means: 'a table that scores a hazard by how severe the harm could be and how likely it is' },
      { term: 'near miss', means: 'an event that could have hurt someone but did not' },
    ],
    homework: {
      deed: 'Do a 20-minute walk-through of a kitchen, garage or shop you can enter',
      how: '1. Choose a space you may enter (home garage, kitchen at work, a club workshop), and ask permission. 2. Walk it in the order the work flows. 3. Write six findings with place, what you saw and a risk score. 4. Do a JHA for one job there. 5. Write the top two findings in a short email, and send it to the person in charge. 40 minutes.',
      link: 'https://www.osha.gov/safety-management',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eh303-10',
    title: 'A sampling plan and the lab report',
    minutes: 14,
    goals: [
      'Group workers by similar exposure and write a short sampling plan',
      'Fill in a chain of custody form and send the blank with the samples',
      'Read a result against the action level and the limit, and tell the workers in plain words',
    ],
    steps: [
      {
        say: 'The walk-through told you where to look. Now you need numbers. Today is the case of Okafor Masonry, and the question is silica.',
        board: {
          title: 'EH 303 · Lesson 10: Sampling and results',
          lines: [
            'The case: Okafor Masonry, three crews, one question',
            'Group, plan, collect, ship, read, tell',
            'Tools: sampling plan, chain of custody, lab report',
            'The rule: OSHA’s silica standard',
          ],
        },
      },
      { say: 'Okafor cuts concrete pavers and block. Two crews cut with a water-fed saw. One crew cuts dry, with a handheld saw. The owner asks if that matters.' },
      { say: 'Why silica? Cutting concrete throws off fine crystalline silica dust. Breathed for years, it causes silicosis, an incurable lung disease.' },
      {
        say: 'First an option you should know. For many construction tasks, OSHA’s Table 1 lists the controls to use. Follow it fully, and you needn’t measure.',
        board: {
          title: 'Silica: measure or follow Table 1',
          lines: [
            'Table 1: task by task, the required controls',
            'Example: a handheld saw with water feed',
            'Follow it fully, and exposure monitoring is not required',
            'Not on the table, or not followed? Measure.',
          ],
        },
      },
      { say: 'The dry crew is not following Table 1. So Okafor must measure. You cannot sample every worker every day, so you sample smart.' },
      {
        say: 'Group workers who do the same tasks the same way: a similar exposure group. Then sample the people likely to have the highest exposure.',
        board: {
          title: 'Similar exposure groups',
          lines: [
            'Same task, same materials, same controls',
            'Group A: wet saw cutters',
            'Group B: dry saw cutters',
            'Group C: laborers laying pavers nearby',
          ],
        },
      },
      {
        check: {
          ask: 'You can sample only two workers in Group B, the dry cutters. Which should you pick?',
          replies: ['Two with the shortest cutting time', 'Two who cut the most, the highest likely exposure', 'Two workers who are new', 'Anyone standing near the truck'],
          right: 1,
          why: 'Sample those who are likely most exposed. If the highest exposed in the group is under the limit, the group is fine.',
        },
      },
      {
        say: 'Write the plan on a page, so you and the owner agree on it. A plan sheet is simple, and it is the document that makes the data defensible.',
        board: {
          title: 'A sampling plan',
          lines: [
            'Who, which job, and which day (a normal workday)',
            'What to measure, and the method the lab uses',
            'Pump flow, filter type, planned run time',
            'Calibration, field blank, and who is responsible',
          ],
        },
      },
      { say: 'Pick a normal day, not the quietest. Run the pump for the whole shift or as long as the work goes on, and write down any unusual events.' },
      {
        say: 'The sample then goes to a lab. Use one accredited for the work, such as in the AIHA Laboratory Accreditation Programs. Paper travels with the samples.',
        board: {
          title: 'Chain of custody',
          lines: [
            'Sample ID on each cassette and on the form',
            'Date, worker, task, air volume, minutes run',
            'Signature of each person who held the samples',
            'Field blank sent in the same box',
          ],
        },
      },
      {
        lab: {
          title: 'Fill out the chain of custody',
          at: 2,
          intro: 'Come to the sampling station. Cal laid out three cassettes, a pump log and a blank form. Make the paper match what happened.',
          steps: [
            {
              do: 'Label the cassettes',
              see: 'Cassette 1 is the dry cutter, cassette 2 is the second dry cutter, and cassette 3 is the field blank. Each gets an ID in marker, and the same on the form.',
            },
            {
              do: 'Read the pump log for cassette 1',
              ask: 'The pump ran 420 minutes at 2.0 L/min. What air volume goes on the form?',
              replies: ['0.84 m³', '8.4 m³', '0.42 m³'],
              right: 0,
              why: '2.0 L/min × 420 min = 840 L, which is 0.84 m³. A wrong volume means a wrong result.',
            },
            {
              do: 'Decide about cassette 3, the blank',
              ask: 'The blank was opened in the field but no air was drawn through it. What do you write?',
              replies: ['Run time 0, volume 0, marked “field blank”', 'Leave it off the form', 'Give it a run time of 420 minutes'],
              right: 0,
              why: 'The lab needs to know it is a blank, so that any trace on it shows contamination. Hiding it defeats its purpose.',
            },
            {
              do: 'Sign and seal the box',
              see: 'You sign and date the form, and the courier signs when picking up. Now anyone can show where each sample was at each moment.',
            },
          ],
          record: 'In your own words: why does a lab sample need paper that follows it?',
          after: 'If the paper is missing or wrong, even a perfect measurement can be thrown out.',
        },
      },
      {
        say: 'The report comes back. Silica has an action level and a limit, and the results decide how often you must sample again.',
        board: {
          title: 'Silica: what the result means',
          lines: [
            'Action level: 25 µg/m³ · limit (PEL): 50 µg/m³ (8-hour TWA)',
            'Under 25 twice, 7+ days apart: may stop until work changes',
            '25 to 50: repeat sampling about every 6 months',
            'Over 50: fix it, and repeat about every 3 months',
          ],
        },
      },
      {
        solve: {
          title: 'A day’s TWA from three tasks',
          prompt: 'One cutter’s sampling shows 100 µg/m³ for 3 hours of cutting, 40 for 1 hour of cleanup and 5 for the other 4 hours. What is the 8-hour TWA in µg/m³?',
          answer: 45,
          tolerance: 0.5,
          unit: 'µg/m³',
          hints: [
            'Multiply each concentration by its hours: 100 × 3, 40 × 1, 5 × 4.',
            '300 + 40 + 20 = 360. Divide by 8.',
          ],
          solution: '100 × 3 = 300. 40 × 1 = 40. 5 × 4 = 20. Total = 360. 360 ÷ 8 = 45 µg/m³: over the 25 action level, under the 50 limit.',
          after: 'Between 25 and 50 means repeat sampling, and keep improving controls.',
        },
      },
      {
        check: {
          ask: 'A cutter’s 8-hour TWA is 62 µg/m³. What does that call for?',
          replies: ['Nothing; sample again next year', 'Controls to bring exposure under 50, then resample about every 3 months', 'A reminder to wear a mask', 'A new lab'],
          right: 1,
          why: 'Over the limit means the controls must be improved first. Resampling follows, and a respirator can protect people in the meantime.',
        },
      },
      {
        say: 'Last, tell the workers. They have a right to know their results, and the standards usually give a short deadline. Write it in plain words.',
      },
      {
        code: {
          title: 'Results note to the crew',
          kind: 'write',
          prompt: 'Write a short note to the dry-cutting crew. Give the result (45 µg/m³ against a limit of 50 and an action level of 25), say what it means, and say what happens next.',
          starter: 'The silica numbers are in. They are not great but not terrible. We will see.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'States the result of 45', uses: '\\b45\\b' },
            { name: 'Mentions the limit of 50', uses: '\\b50\\b' },
            { name: 'Mentions the action level of 25', uses: '\\b25\\b' },
            { name: 'Says what happens next', uses: '\\b(next|resample|sample again|water|controls?|retest|every)\\b', flags: 'i' },
            { name: 'Does not say the crew is safe', lacks: '\\b(perfectly safe|nothing to worry|no risk)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the number and its unit, then compare it with the two numbers that matter.',
            'Say plainly that it is under the limit but over the action level, and what that means.',
            'End with what the company will do next and when.',
          ],
          solution: 'Your silica results are in. Your 8-hour average was 45 µg/m³. The legal limit is 50, and the action level, where we must keep watching, is 25. So you are under the limit but over the action level.\n\nThat is not an emergency, but it is not good enough either. We will switch the dry saw to water feed, wear respirators until that is done, and sample again in six months. Come find me with any questions.',
          review: 'Check the number and unit, both thresholds, a plain meaning (under the limit, over the action level), no false comfort, and a clear next step with a time.',
          after: 'Plain numbers, plain meaning, and a plan. That is what workers deserve to read.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why sample the workers with the highest likely exposure, not a random worker?',
          look: ['highest', 'group', 'protect', 'others'],
          model: 'If the person likely to have the highest exposure is under the limit, then others doing the same work are probably under it too. A random choice could miss the worst case and give false comfort.',
        },
      },
      { pause: 'Any questions on groups, plans or reading the report? Ask now, because the homework is a plan of your own.' },
      { say: 'Sampling is a chain: a good plan, a clean sample, honest paper, a fair reading, and an honest note to the people involved.' },
    ],
    recap: [
      'Group workers by similar exposure and sample those likely to have the highest exposure on a normal day.',
      'A sampling plan names who, what, how long, which method, calibration and a field blank.',
      'Chain of custody paper follows every sample, with the blank sent in the same box.',
      'Compare the 8-hour TWA with the action level and limit, then tell the workers in plain words.',
    ],
    words: [
      { term: 'similar exposure group', means: 'workers who do the same tasks in the same way, so one exposure estimate fits them all' },
      { term: 'sampling plan', means: 'a written plan of who is sampled, how, for how long and by what method' },
      { term: 'chain of custody', means: 'paperwork showing who held a sample at every step from the field to the lab' },
      { term: 'accredited laboratory', means: 'a lab checked by an outside body for its methods and quality' },
      { term: 'Table 1 (silica)', means: 'OSHA’s list of controls for common construction tasks, which can replace exposure measurement if followed fully' },
    ],
    homework: {
      deed: 'Write a one-page sampling plan for a noise or dust question of your own',
      how: '1. Pick a noisy or dusty job you know (a mower, a leaf blower, a woodshop). 2. Write who would be measured, which day, which tool (a phone meter for noise) and for how long. 3. Write the groups you would use. 4. Take a rough noise reading yourself and note its limits. 5. Write a plain note telling the person what you found. 30 minutes.',
      link: 'https://www.osha.gov/silica-crystalline',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eh303-11',
    title: 'Hearing and respirator programs at work',
    minutes: 14,
    goals: [
      'Read two audiograms and spot a standard threshold shift',
      'Estimate how much a pair of earplugs really protects, using OSHA’s derating',
      'Name what a respirator program needs before anyone wears a mask',
    ],
    steps: [
      {
        say: 'Sometimes the higher controls cannot get exposure low enough, or not yet. Then you run a program. Today we cover the two big ones.',
        board: {
          title: 'EH 303 · Lesson 11: Two programs',
          lines: [
            'The case: Millbrook Bottling, a loud line',
            'Hearing conservation program',
            'Respiratory protection program',
            'Both are law, and both are more than handing out gear',
          ],
        },
      },
      { say: 'Millbrook Bottling fills glass bottles. The filling line runs at 92 dBA and quieter machinery is on order. Meanwhile the plant must protect hearing.' },
      {
        say: 'When workers reach 85 dBA as an eight-hour average, OSHA requires a hearing conservation program with five parts. Each one is a real job someone owns.',
        board: {
          title: 'Hearing conservation program',
          lines: [
            'Noise monitoring, and telling workers the results',
            'Audiograms: a baseline, then every year',
            'Hearing protectors: a choice of types, fitted',
            'Training every year',
            'Records',
          ],
        },
      },
      { say: 'Noise does more than dull hearing. It hides shouts and backup alarms, and it adds stress. That is why the program matters even before a loss shows.' },
      { say: 'An audiogram is a hearing test, taken in a quiet booth by a trained technician, and a professional reviews it. The baseline is the first one on file.' },
      {
        say: 'Each year’s test is compared with the baseline. A change big enough to matter has a name: a standard threshold shift, or STS.',
        board: {
          title: 'Standard threshold shift',
          lines: [
            'Compare at 2000, 3000 and 4000 Hz',
            'Average change of 10 dB or more, in either ear',
            'Tell the worker in writing within 21 days',
            'Refit protectors, retrain, and look at the controls',
          ],
        },
      },
      {
        solve: {
          title: 'Is it a threshold shift?',
          prompt: 'A worker’s baseline at 2000, 3000 and 4000 Hz is 10, 15 and 20 dB in the left ear. This year it is 20, 30 and 35 dB. What is the average change in dB, to one decimal?',
          answer: 13.3,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'Find the change at each frequency: 20 − 10, 30 − 15, 35 − 20.',
            'Changes are 10, 15 and 15. Add and divide by 3.',
          ],
          solution: 'Changes: 10, 15 and 15 dB. Sum = 40. 40 ÷ 3 = 13.3 dB. That is 10 dB or more, so it is a standard threshold shift.',
          after: 'The worker is told in writing, and the plant looks hard at why. A shift is a warning, not a verdict.',
        },
      },
      {
        say: 'Now the protectors. The package says NRR, the noise reduction rating, such as 29. But that number is measured in a lab, and real ears do worse.',
        board: {
          title: 'Derating an earplug',
          lines: [
            'OSHA, for dBA readings: (NRR − 7) ÷ 2',
            'The real protection is about half the label',
            'Example: NRR 29 gives (29 − 7) ÷ 2 = 11 dB',
            'Fit and training matter more than the number',
          ],
        },
      },
      {
        solve: {
          title: 'The protected level',
          prompt: 'A worker’s 8-hour level is 98 dBA. His earplugs have an NRR of 29. Using OSHA’s derating, (NRR − 7) ÷ 2, what level reaches his ear, in dBA?',
          answer: 87,
          unit: 'dBA',
          hints: [
            'First work out the reduction: (29 − 7) ÷ 2.',
            'The reduction is 11 dB. Subtract it from 98.',
          ],
          solution: '(29 − 7) ÷ 2 = 11 dB of reduction. 98 − 11 = 87 dBA at the ear. That is below 90 but still over 85, so the hearing program must go on.',
          after: 'Earplugs helped, but they did not make the problem disappear.',
        },
      },
      {
        check: {
          ask: 'Which matters most for an earplug to give the protection the label promises?',
          replies: ['The color', 'Being inserted correctly and worn all the time', 'The price', 'Having a cord'],
          right: 1,
          why: 'A plug that sits half in the ear or comes out for a minute at a time gives far less protection. Training and a check of fit are the real work.',
        },
      },
      { say: 'OSHA expects protectors to bring exposure to 90 dBA or less. Do not overprotect, either: a plug that blocks too much can hide a forklift’s horn.' },
      {
        say: 'Respirators are the other program. A mask in a drawer is not protection. OSHA’s respiratory protection standard asks for a full system.',
        board: {
          title: 'Respiratory protection program',
          lines: [
            'A written program, and someone in charge',
            'A medical evaluation before the fit test',
            'A fit test before first use, then every year',
            'A seal check each time it is put on',
            'Training, cleaning, storage and replacement',
          ],
        },
      },
      { say: 'A respirator is also the last rung. OSHA expects the plant to use controls first, and masks only where those are not enough yet.' },
      { say: 'Why the medical check? Breathing through a mask is work, and it can harm someone with heart or lung trouble. A clinician decides, not the supervisor.' },
      {
        lab: {
          title: 'Read the audiograms',
          at: 1,
          intro: 'Come to the testing bench. A technician left two printed audiograms for one Millbrook worker, last year’s and this year’s. Read them.',
          steps: [
            {
              do: 'Read last year’s printout',
              see: 'At 2000, 3000 and 4000 Hz her right ear shows 15, 20 and 25 dB. It is the baseline on her file.',
            },
            {
              do: 'Read this year’s printout',
              see: 'Now the right ear shows 20, 25 and 30 dB at the same three frequencies. Her left ear is unchanged.',
            },
            {
              do: 'Work out the change',
              ask: 'What is the average shift in her right ear across the three frequencies?',
              replies: ['5 dB', '10 dB', '15 dB'],
              right: 0,
              why: 'Each frequency changed by 5 dB, so the average is 5 dB. That is under the 10 dB rule, so it is not a standard threshold shift.',
            },
            {
              do: 'Decide what to do',
              ask: 'There is no STS. What is a sensible response?',
              replies: ['Ignore it', 'Talk with her about fit and use of her protectors, and watch the trend', 'Write her up for a poor test'],
              right: 1,
              why: 'The change is below the line but moving the wrong way, and that is the time to coach and check fit. A test is never a reason to punish a worker.',
            },
          ],
          record: 'In your own words: why do we compare with a baseline, not just with a normal range?',
          after: 'The baseline makes each worker their own control. Small, early changes are the ones you can still stop.',
        },
      },
      {
        check: {
          ask: 'A worker wants a tight-fitting respirator but has a full beard where the mask seals. What follows?',
          replies: ['Seal it with tape', 'Fit test with the beard', 'Choose a different type, or the beard must go for tight-fitting masks', 'Skip the seal check'],
          right: 2,
          why: 'Facial hair under the seal lets air leak around the mask. A loose-fitting hood or powered respirator may be an option, a tight mask is not.',
        },
      },
      {
        note: {
          prompt: 'Write how you would explain to a worker why he must wear his earplugs for the whole shift, even in the quiet moments.',
          example: 'Damage comes from the whole day added up. Half an hour without plugs in a loud room can cancel hours of good protection, and the loss is permanent.',
        },
      },
      { pause: 'Any questions about the audiograms, the derating or the respirator program? Ask now, before you do a plan of your own.' },
      { say: 'Programs are the safety net. The goal is still to bring the noise and the dust down, so that the net is rarely needed.' },
    ],
    recap: [
      'A hearing conservation program has monitoring, audiograms, protectors, training and records.',
      'A standard threshold shift is an average change of 10 dB or more at 2000, 3000 and 4000 Hz; tell the worker in writing within 21 days.',
      'OSHA’s derating for earplugs: (NRR − 7) ÷ 2. Real protection is about half the label.',
      'A respirator program needs a written plan, a medical evaluation, a fit test, a seal check and training.',
    ],
    words: [
      { term: 'audiogram', means: 'a chart from a hearing test showing the quietest sound heard at each pitch' },
      { term: 'standard threshold shift (STS)', means: 'an average hearing change of 10 dB or more at 2000, 3000 and 4000 Hz compared with the baseline' },
      { term: 'noise reduction rating (NRR)', means: 'a number on hearing protectors that estimates how much noise they block in a lab' },
      { term: 'fit test', means: 'a test that checks whether a respirator seals well on a particular person’s face' },
      { term: 'seal check', means: 'a quick test the wearer does each time a respirator is put on' },
      { term: 'baseline audiogram', means: 'the first hearing test on file, to which later tests are compared' },
    ],
    homework: {
      deed: 'Check your own hearing protection, or write a mock program for one job',
      how: '1. Pick noise you face (a mower, a concert, a shop). 2. Find the NRR on a pair of earplugs or muffs you own, or look up a pair online. 3. Compute (NRR − 7) ÷ 2 and the protected level for a 100 dBA task. 4. Write the five parts of a hearing program for a small shop, one line each. 5. Do not do a hearing test on anyone. 25 minutes.',
      link: 'https://www.osha.gov/respiratory-protection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eh303-12',
    title: 'Investigating an injury and writing it up',
    minutes: 14,
    goals: [
      'Run the steps of an incident investigation, from care of the person to the report',
      'Use the five whys to reach a cause in the system instead of blaming the worker',
      'Choose corrective actions from the top of the hierarchy and write them as a handoff',
    ],
    steps: [
      {
        say: 'Sooner or later something happens, and someone asks you to find out why. Today we investigate a back injury in a warehouse.',
        board: {
          title: 'EH 303 · Lesson 12: Investigating an injury',
          lines: [
            'The case: Marcus, a picker, strains his back',
            'Care, scene, facts, causes, fixes, report',
            'Tools: interview notes, five whys, OSHA forms',
            'Result: a handoff the manager can act on',
          ],
        },
      },
      { say: 'Marcus picks orders at Ridgeway Distribution. Yesterday he felt a pull in his lower back lifting a 48-pound case off a low shelf. You are called in.' },
      { say: 'First, the person: is Marcus getting care? Everything else waits. Then the clock: a death is reported to OSHA in 8 hours, a hospital stay in 24.' },
      {
        say: 'Next, the facts, while memories are fresh. You are not looking for someone to blame, you are building a picture of what happened.',
        board: {
          title: 'Gathering the facts',
          lines: [
            'Go to the spot, and photograph it as it is',
            'Interview Marcus, and anyone who saw it, one at a time',
            'Ask open questions: “Walk me through it”',
            'Collect: task, load, shelf height, pace, shift hour',
          ],
        },
      },
      { say: 'Keep the scene as it was until it is photographed. A shelf rearranged before anyone measures it takes the evidence with it.' },
      { say: 'Interview on his terms. Say the aim is to fix the job, not to punish. If workers think a report ends in blame, you will stop hearing the truth.' },
      {
        say: 'Then dig. Each answer gets another why. This is the five whys, and it ends not at a person’s mistake but at something in the system.',
        board: {
          title: 'Five whys: Marcus’s strain',
          lines: [
            'Why was he hurt? He twisted while lifting a low case',
            'Why a low case? The fast-moving items sit on the bottom shelf',
            'Why there? Slotting is by the order of receiving',
            'Why no review? Nobody owns slotting for safety',
            'Why no owner? No job description ever named one',
          ],
        },
      },
      { say: 'Most incidents have several causes: a layout, a pace, a gap in training. List each one. Fixing only one often leaves the others in place.' },
      {
        check: {
          ask: 'The five whys stop at “Marcus should have been more careful.” What is wrong with stopping there?',
          replies: ['It is too long', 'It blames the person and leaves the cause unfixed', 'It is not polite', 'It is correct'],
          right: 1,
          why: 'A cause worth fixing lies in the job, the layout or the rules. Telling a worker to be careful changes nothing about the shelf that is still too low.',
        },
      },
      {
        lab: {
          title: 'Analyze the lift',
          at: 0,
          intro: 'Come to the demonstration table. We have rebuilt Marcus’s shelf with a crate, a tape and a stand. Measure it and score it.',
          steps: [
            {
              do: 'Measure how far the crate sits from your body',
              see: 'Reaching in for a case at the back of a deep shelf, your hands are about 18 inches out. HM = 10 ÷ 18, about 0.56.',
            },
            {
              do: 'Measure the start height',
              see: 'The case sits on the bottom shelf, with hands about 10 inches off the floor. VM = 1 − 0.0075 × |10 − 30| = 0.85.',
            },
            {
              do: 'Compute the limit',
              ask: 'Treating other factors as 1.0, RWL = 51 × 0.56 × 0.85. Which is nearest?',
              replies: ['24 lb', '51 lb', '12 lb'],
              right: 0,
              why: '51 × 0.56 = 28.6, and × 0.85 = 24.3. About 24 lb is the limit for this start, and the case weighs 48.',
            },
            {
              do: 'Propose a fix',
              ask: 'What is the best change, from the top of the ladder?',
              replies: ['Move fast-moving items to waist height and keep cases near the front', 'Tell pickers to bend their knees', 'Buy back belts'],
              right: 0,
              why: 'Re-slotting is an engineering fix: it changes the layout. Technique and belts push the same load onto the person.',
            },
          ],
          record: 'In your own words: what changes would you make to the shelf, and which would be cheapest?',
          after: 'Re-slotting costs a few hours of labor. It is the sort of cheap fix that lasts.',
        },
      },
      {
        solve: {
          title: 'The lifting index',
          prompt: 'Marcus’s task: a 48 lb case, with hands 18 inches out (HM 10 ÷ 18) and 10 inches high (VM 1 − 0.0075 × |10 − 30|), all other factors 1.0. What is the lifting index, to one decimal?',
          answer: 2.0,
          tolerance: 0.05,
          hints: [
            'First RWL = 51 × (10 ÷ 18) × 0.85.',
            'RWL is about 24.1 lb. LI = 48 ÷ RWL.',
          ],
          solution: 'HM = 0.556, VM = 0.85. RWL = 51 × 0.556 × 0.85 = 24.1 lb. LI = 48 ÷ 24.1 = 1.99, or about 2.0: the lift is twice the recommended limit.',
          after: 'A number like that turns an opinion about a shelf into evidence.',
        },
      },
      {
        say: 'Next, classify the case. Did it need more than first aid, or time away? If so, it goes on the log, and the OSHA 301 form describes it.',
        board: {
          title: 'The 301 incident report: the key fields',
          lines: [
            'Who: name, job, how long on the job',
            'What he was doing just before the incident',
            'What happened, and what harmed him',
            'Treatment, and dates away or restricted',
          ],
        },
      },
      {
        check: {
          ask: 'The doctor puts Marcus on light duty for ten days, with no lifting over 15 pounds. How does Ridgeway log it?',
          replies: ['Not at all', 'As a first-aid case', 'As a recordable restricted-work case', 'Only on the annual summary'],
          right: 2,
          why: 'Restricted work by a clinician’s order is recordable, even though he keeps working. It also counts in the DART rate.',
        },
      },
      { say: 'A near miss deserves the same method. It is a free lesson, because nobody was hurt, and it is usually quicker to investigate.' },
      {
        say: 'Now the fixes, written like a handoff. A manager will ask what, who and when. A report with no owner and no date is a wish.',
        board: {
          title: 'Corrective actions, with owners',
          lines: [
            'Re-slot fast movers to waist height (Ops, 2 weeks)',
            'Add a step stool and lift aid at deep shelves (Facilities)',
            'Review all aisle 4 picks with the same tape (EHS, 30 days)',
            'Check back in 60 days: has the pain stopped?',
          ],
        },
      },
      {
        code: {
          title: 'The investigation summary',
          kind: 'write',
          prompt: 'Write a summary for the operations manager. Say what happened to Marcus, the main cause you found (the low shelf and the slotting), and two fixes, each with an owner and a time.',
          starter: 'Marcus hurt his back. He should lift better. We will talk about it.',
          tests: [
            { name: 'Between 80 and 190 words', words: [80, 190] },
            { name: 'Says what happened', uses: '\\b(back|strain|lifted|lifting)\\b', flags: 'i' },
            { name: 'Names the cause: the shelf or slotting', uses: '\\b(shelf|slotting|slotted|height)\\b', flags: 'i' },
            { name: 'Gives a fix', uses: '\\b(move|re-?slot|raise|stool|lift aid|waist)', flags: 'i' },
            { name: 'Gives an owner or a time', uses: '\\b(Ops|Facilities|EHS|manager|within|weeks?|days?|by)\\b', flags: 'i' },
            { name: 'Does not blame the worker', lacks: '\\b(careless|his fault|should have been more careful|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with one sentence on what happened, with the lift and the weight.',
            'Name the cause as something about the job or the layout, not about Marcus.',
            'Finish with two fixes, each with who does it and by when.',
          ],
          solution: 'On Tuesday Marcus strained his lower back lifting a 48-pound case from the bottom shelf in aisle 4. A doctor restricted him to light duty for ten days.\n\nThe lift is about twice the recommended limit: the case sat 10 inches off the floor and 18 inches from his body. The root cause is slotting. Fast-moving items were placed low because slotting follows receiving order, and no one reviews it for safety.\n\nFixes: Operations will re-slot the fastest items to waist height within two weeks. Facilities will add a step stool and a lift aid to deep shelves by the end of the month. I will check aisle 4 again in 60 days.',
          review: 'Look for what happened, a cause in the layout or system and not the worker, a measurable reason such as the lifting index, and fixes with an owner and a time.',
          after: 'Cause in the system, fixes with owners. That is a report that gets used.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do investigators ask for “what happened” and “why,” and avoid asking “who’s at fault”?',
          look: ['blame', 'system', 'truth', 'fix'],
          model: 'Blame makes people hide what happened, so you learn less. Looking for causes in the job, tools and rules finds things you can fix, and those fixes protect everyone, not just the one worker.',
        },
      },
      { pause: 'Any questions about the interview, the five whys or the write-up? Ask now. The homework is a small investigation of your own.' },
      { say: 'An investigation is only finished when the fix is in and someone has checked that it worked.' },
    ],
    recap: [
      'Care for the person first, check the reporting clock, then gather facts at the scene and interview each witness separately.',
      'The five whys end in something about the job, layout or rules, not at a worker’s mistake.',
      'Measure the task, such as with a lifting index, and classify the case for the log and form 301.',
      'Write corrective actions from the top of the hierarchy, each with an owner and a date, and check back later.',
    ],
    words: [
      { term: 'root cause', means: 'the underlying condition that, if fixed, would stop the incident from happening again' },
      { term: 'five whys', means: 'asking why repeatedly until you reach a cause in the system' },
      { term: 'OSHA Form 301', means: 'the incident report that describes how a recordable injury or illness happened' },
      { term: 'corrective action', means: 'a change made to prevent the same incident from happening again' },
      { term: 'slotting', means: 'deciding where in a warehouse each product is stored' },
      { term: 'handoff', means: 'a short written summary that lets someone else take over and act' },
    ],
    homework: {
      deed: 'Investigate a past near miss or small injury and write a one-page summary',
      how: '1. Pick a small event from your life: a slip, a cut, a strain, or a near miss. 2. Write what happened in five lines. 3. Ask five whys and write the chain. 4. Write two fixes from high on the ladder, each with who and when. 5. Share the page with someone it affects, or keep it for your project. 30 minutes.',
      link: 'https://www.osha.gov/recordkeeping',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eh303-13',
    title: 'Project: plan your workplace hazard survey',
    minutes: 13,
    goals: [
      'Choose a real workspace you may enter, and get permission to survey it',
      'Write a one-paragraph scope that says what you will and will not do',
      'Prepare your tools: a table, a phone sound meter, a checklist and a schedule',
    ],
    steps: [
      {
        say: 'This is the last unit, and it is yours. Over four lessons you will do one real project: a hazard survey of a workplace, with a report you can keep.',
        board: {
          title: 'EH 303 · Lesson 13: Plan the survey',
          lines: [
            'The project: a hazard survey and short report',
            'Plan it · do it · check it · finish and show it',
            'Today: choose the place, set the scope, get ready',
            'You will end with a two-page report to keep',
          ],
        },
      },
      { say: 'The place can be a kitchen at work, a home garage, a school lab, a club workshop, a landscaping crew’s truck bay. Pick somewhere you can really visit.' },
      { say: 'Remember that the people there are working, not giving a tour. Be brief and polite, and fit your visit into their day.' },
      { say: 'The first rule is permission. If it is not yours, ask the person in charge. Tell them it is a student project and offer to share what you find.' },
      {
        say: 'The second rule is what you will not do. This is a survey with your eyes, a tape and a phone. It is not a test of anything dangerous.',
        board: {
          title: 'The ground rules',
          lines: [
            'Enter only where you are allowed, and touch no equipment',
            'No climbing, no confined spaces, no electrical or roof work',
            'No opening chemicals, no mixing, no sampling of unknowns',
            'No photos of people without their say',
          ],
        },
      },
      {
        check: {
          ask: 'A shop owner says you can look around but not touch the machines. What do you do?',
          replies: ['Switch one on to hear it', 'Look, ask, measure from a safe distance, and leave the machines alone', 'Open the chemical cabinet to read the labels up close', 'Skip the shop'],
          right: 1,
          why: 'Observation and a measurement from a safe distance are within the rules. Running the machines or opening the cabinet is not yours to do.',
        },
      },
      {
        say: 'Next, scope: a paragraph that says where, which jobs, what you will measure and who gets the report. It keeps the project the right size.',
        board: {
          title: 'A scope paragraph',
          lines: [
            'Place and the people you asked',
            'Which jobs and areas it covers (and which not)',
            'What you will look at: noise, dust, lifting, heat',
            'What you will not do, and who gets the report',
          ],
        },
      },
      { say: 'Smaller is better. Two or three jobs and five or six stations will give you a better report than a whole building seen once, in a rush.' },
      {
        code: {
          title: 'Your scope paragraph',
          kind: 'write',
          prompt: 'Write the scope for a survey of a real or imagined workspace: the place, who approved it, the jobs covered, what you will look at, what you will not do, and who gets the report.',
          starter: 'I will look at a place and see if it is safe.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says who approved or agreed', uses: '\\b(permission|approved|agreed|asked|owner|manager|supervisor)\\b', flags: 'i' },
            { name: 'Names what it will look at', uses: '\\b(noise|dust|lifting|heat|chemical|posture|ergonom)', flags: 'i' },
            { name: 'Says what it will not do', uses: '\\b(will not|won’t|won\'t|not touch|no climbing|only observe)\\b', flags: 'i' },
            { name: 'Says who gets the report', uses: '\\b(report|share|give|send)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the place and the person who said yes.',
            'Then list two or three jobs and the hazards you will look for.',
            'End with what you will not do, and who will read the result.',
          ],
          solution: 'With permission from the owner, I will survey the woodworking corner of my uncle’s garage workshop. I will cover three jobs: sanding, cutting with the table saw, and moving lumber. I will look at noise, dust, lifting and the chemicals on the shelf. I will observe and measure from a safe distance, and I will not touch the machines, climb, or open any container. I will give my uncle a short written report and keep a copy for my portfolio.',
          review: 'Check that it names the place and who agreed, limits the jobs, lists what will be looked at, says what will not be done, and names who gets the report.',
          after: 'A scope is a promise to yourself and to the people you asked. It keeps the project honest and finishable.',
        },
      },
      {
        say: 'Now choose what you will measure. A screening level is a number that tells you to look closer. You will use these four.',
        board: {
          title: 'Screening levels',
          lines: [
            'Noise: 85 dBA or more at the ear is worth a closer look',
            'Lifting: lifting index over 1.0 is worth redesign',
            'Dust or odor: visible dust, or a strong smell, is a flag',
            'Heat: sweating hard in a room is a flag',
          ],
        },
      },
      {
        solve: {
          title: 'Screening a noise reading',
          prompt: 'Your phone meter reads 95 dBA beside a coffee roaster. Using OSHA’s table (90 dBA allows 8 hours, and each 5 dB halves it), how many hours at 95 dBA reach a full dose?',
          answer: 4,
          unit: 'hours',
          hints: [
            'Start with 8 hours at 90 dBA.',
            'Going up 5 dB halves the time: 8 ÷ 2.',
          ],
          solution: '90 dBA allows 8 hours. At 95 dBA the time is halved, to 4 hours. A worker who runs the roaster most of a shift is near or over the limit.',
          after: 'So a 95 on a phone is a flag, even though the phone is rough.',
        },
      },
      { say: 'Gather the tools. A spreadsheet or a sheet of paper, a phone with a sound meter app, a tape measure, a pen and a camera. Nothing here costs anything.' },
      { say: 'Practice with the meter app at home first, for two minutes in your own kitchen. Your first real reading should not be your first ever.' },
      {
        say: 'Build your findings table now, so you are not inventing it on the day. One row per observation. You will fill it in at the next lesson.',
        board: {
          title: 'Your findings table',
          lines: [
            'Station or job · What I saw · Where',
            'Hazard (noise, dust, lifting, chemical, heat, other)',
            'Control in use now · Level on the hierarchy',
            'Severity × likelihood = score',
          ],
        },
      },
      {
        check: {
          ask: 'You are planning your visit. Which is the best time to do it?',
          replies: ['When the shop is closed and nothing is running', 'During a normal working day, when the real work is going on', 'Only at lunchtime', 'At night'],
          right: 1,
          why: 'Hazards show up when the work is running. A quiet, empty shop tells you very little about noise, dust or the real pace.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask the workers, and the day and time of your visit.',
          example: 'Questions: What part of the job wears you out most? What do you work around? Has anyone been hurt or nearly hurt here? Visit: Saturday 10 AM, while the shop is running.',
        },
      },
      { pause: 'Any questions about the place, the scope or the tools? Ask now, because next time you go out and do it.' },
      { say: 'A good plan is short, honest about its limits and written down. Do it today, and the survey will go much more smoothly.' },
    ],
    recap: [
      'Choose a real place you may enter and get permission, saying it is a student project.',
      'Set ground rules: look, ask and measure from a safe distance; touch no equipment, open no chemicals, and do no dangerous work.',
      'Write a scope that names the place, jobs, what you will look at, what you will not do, and who gets the report.',
      'Prepare your findings table, tools and screening levels, and plan the visit for a normal working day.',
    ],
    words: [
      { term: 'scope', means: 'the written boundary of a project: what it covers and what it does not' },
      { term: 'screening level', means: 'a number above which you look more closely, though it does not prove a problem' },
      { term: 'findings table', means: 'a table that records each observation with its hazard, control and risk score' },
      { term: 'permission', means: 'the agreement of the person in charge to let you survey a place' },
    ],
    homework: {
      deed: 'Project step 1: choose the place, get permission, write your scope',
      how: '1. Choose one workspace you can visit (a kitchen, garage, shop or lab). 2. Ask the person in charge and write down their yes (a text counts). 3. Write your scope paragraph. 4. Set up your findings table in a spreadsheet or on paper. 5. Install a free sound-level app and plan the day and time of your visit. 30 minutes.',
      link: 'https://www.osha.gov/safety-management',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eh303-14',
    title: 'Project: carry out the survey',
    minutes: 14,
    goals: [
      'Walk the work, take notes in the where, what, why pattern, and fill the findings table',
      'Take a clean phone noise reading and estimate a noise dose',
      'Check one task for strain with a tape and the lifting index, from watching and asking',
    ],
    steps: [
      {
        say: 'Today is the doing. You have a scope, a table and a tape. Let me coach you on what to do when you are standing in the room.',
        board: {
          title: 'EH 303 · Lesson 14: Do the survey',
          lines: [
            'Walk the work in order, at a normal time',
            'Notes: where, what, why it matters',
            'Readings: noise, a lift, the chemicals’ labels',
            'Ask the workers, then fill the table',
          ],
        },
      },
      { say: 'Stay out of the way. Never ask a question while someone runs a dangerous machine. Wait for a pause, then ask.' },
      { say: 'Arrive, say hello, and tell the person in charge when you will leave. Then walk the work in the order it flows, as in the walk-through lesson.' },
      {
        say: 'Write each note in three parts. Where it is, what you saw, and why it matters. Notes like that turn into findings with almost no extra work.',
        board: {
          title: 'The three-part note',
          lines: [
            'Where: bench 2, near the window',
            'What: the sander runs with no dust hose connected',
            'Why: fine dust hangs in the air at face height',
            'Then score it: severity × likelihood',
          ],
        },
      },
      {
        say: 'For noise, your phone is a screening tool, not a lab meter. It can be off by several decibels, which is enough to rank spots but not to prove a limit.',
        board: {
          title: 'A good phone noise reading',
          lines: [
            'Set A-weighting and slow response if the app has them',
            'Hold at ear height of the worker, arm’s length from you',
            'Take 30 seconds, and write the highest steady reading',
            'Take three readings, and note the distance',
          ],
        },
      },
      {
        lab: {
          title: 'Take a clean reading',
          at: 2,
          intro: 'Come to the sampling station. Cal turned on a noisy fan beside a phone with a meter. Take the readings the way you will in your survey.',
          steps: [
            {
              do: 'Hold the phone at ear height, arm’s length',
              see: 'The meter bounces between 84 and 88 dBA. You note the range and the distance, about three feet from the fan.',
            },
            {
              do: 'Cover the microphone with your hand by mistake',
              ask: 'The reading falls to 71 dBA. What went wrong?',
              replies: ['Your hand blocked the microphone, so the reading is low and useless', 'The fan got quieter', 'The meter is more accurate now'],
              right: 0,
              why: 'A covered microphone hears less. Keep your hand and body clear of it, and hold the phone steady.',
            },
            {
              do: 'Take three readings and compare them',
              see: 'You get 86, 87 and 85 dBA. They agree within a few decibels, so you can trust the rough level, around 86.',
            },
            {
              do: 'Decide what the result means',
              ask: 'About 86 dBA at the ear. What would you write?',
              replies: ['About 86 dBA by phone: above the 85 screening level; recommend a proper measurement', 'Compliant with OSHA', 'In violation of OSHA'],
              right: 0,
              why: 'A rough reading above your screening level tells the owner a better measurement is worth doing. It does not prove a legal violation or a legal pass.',
            },
          ],
          record: 'In your own words: what are two things that can make a phone reading wrong?',
          after: 'Honest numbers with honest limits. That is what makes a student report believable.',
        },
      },
      {
        solve: {
          title: 'A rough noise dose',
          prompt: 'Using your phone readings and the worker’s account: 2 hours at about 95 dBA (4 hours allowed) and 4 hours at about 85 dBA (16 hours allowed). What is the estimated dose, in percent?',
          answer: 75,
          unit: '%',
          hints: [
            'Write each fraction: 2/4 and 4/16.',
            '0.5 + 0.25 = 0.75. Multiply by 100.',
          ],
          solution: '2 ÷ 4 = 0.5. 4 ÷ 16 = 0.25. Sum = 0.75, a dose of 75 percent. It is under 100 but above the 50 percent action level, so the worker belongs in a hearing program.',
          after: 'Even a rough dose shows the owner which side of the action level the work sits on.',
        },
      },
      {
        say: 'For lifting, you are an observer. Have the worker show the move with an empty box, or read the weight off a label. Never lift heavy loads yourself.',
      },
      { say: 'Measure with a tape how far the hands reach and how high they start. Then use lesson eight’s equation, with the other factors at 1.0.' },
      {
        check: {
          ask: 'A worker says a case weighs 50 pounds. You want to test the lift yourself. What is right?',
          replies: ['Lift it, since you are young and fit', 'Ask him to show the move with an empty box, and take the weight from the label', 'Guess the weight', 'Skip lifting and report nothing'],
          right: 1,
          why: 'You observe, measure and compute. You never take on heavy work as part of a survey. A label or a worker’s account gives the weight.',
        },
      },
      { say: 'If photos are allowed, take pictures of equipment and layout. A photo of the sanding bench saves you a paragraph later.' },
      {
        say: 'Chemicals next, from labels only. Read the product name, the signal word and the pictograms, and note whether a safety data sheet is on hand.',
        board: {
          title: 'Chemicals: eyes only',
          lines: [
            'Copy the product name, the signal word, the pictograms',
            'Ask where the safety data sheets are kept',
            'Note: open containers, unlabeled bottles, bad storage',
            'Never open, smell, mix or test anything',
          ],
        },
      },
      {
        check: {
          ask: 'You find an unlabeled spray bottle on a shelf. What goes in your table?',
          replies: ['A line that says it is unlabeled, where it is and why that matters', 'Nothing, since you cannot identify it', 'A guess about what it holds', 'A sniff test result'],
          right: 0,
          why: 'An unlabeled container is a finding all by itself: workplace containers usually must be labeled. You don’t need to know what is in it to report it.',
        },
      },
      { say: 'Other hazards count too: a hot room, a slick floor, a blocked exit. Anything that could hurt someone belongs in the table.' },
      {
        say: 'Last, talk to people. Ask your three questions, write down their words, and thank them. What they tell you often becomes your best finding.',
      },
      {
        note: {
          prompt: 'Write two findings in the where, what, why pattern from a place you know, then score each.',
          example: 'Where: kitchen fryer. What: no mat, and oil on the floor. Why: slips and burns. Severity 3 × likelihood 3 = 9, medium. Where: back door. What: propped open. Why: ...',
        },
      },
      { pause: 'Any questions about the readings, the lift or the labels, before you head out? Ask now.' },
      { say: 'Do the survey, fill the table, and take a short break before you read it. We will look at it with fresh eyes next time.' },
    ],
    recap: [
      'Walk the work in order, at a normal time, and write each note as where, what and why.',
      'A phone meter is a screening tool: read at ear height, three times, clear of your hand, with the distance written down.',
      'For strain, measure and compute from watching and asking; never lift heavy loads yourself.',
      'Read chemical labels only, note missing labels and sheets, and score every finding in your table.',
    ],
    words: [
      { term: 'A-weighting', means: 'a sound filter that matches how the ear hears, shown as dBA' },
      { term: 'screening reading', means: 'a rough measurement used to decide whether a better one is needed' },
      { term: 'pictogram', means: 'a red-bordered diamond symbol on a chemical label that shows a type of hazard' },
      { term: 'observation', means: 'a recorded fact about what you saw, with a place' },
    ],
    homework: {
      deed: 'Project step 2: do the survey and fill your findings table',
      how: '1. Visit your place during real work, with the permission you asked for. 2. Walk the work in order. 3. Record at least eight findings as where, what, why. 4. Take three phone noise readings at two or three spots. 5. Check one task for strain with a tape, and compute the lifting index. 6. Copy the labels of the chemicals. 7. Ask the workers your three questions. Keep it to 45 minutes.',
      link: 'https://www.osha.gov/noise',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eh303-15',
    title: 'Project: check and improve your findings',
    minutes: 13,
    goals: [
      'Check your table for weak evidence, unit slips and scores that do not hold up',
      'Raise each control as high on the hierarchy as is practical',
      'Rank the top three findings and ask someone to review your draft',
    ],
    steps: [
      {
        say: 'You have a table full of notes. Today you stop being the collector and start being the critic. A survey is only as good as the checking.',
        board: {
          title: 'EH 303 · Lesson 15: Check and improve',
          lines: [
            'Is the evidence solid?',
            'Are the units and scores right?',
            'Can each control go higher on the ladder?',
            'Rank the top three and get a second reader',
          ],
        },
      },
      { say: 'Start by sorting your rows into three piles: solid, weak and missing. Weak ones get a second look or a cut.' },
      { say: 'Let the table sit for a day if you can. Then read each row as if someone else wrote it. If you cannot say how you know, mark it weak.' },
      {
        say: 'Check the evidence first. Each finding needs something you saw, measured or were told, with a place. Opinion alone does not belong in the table.',
        board: {
          title: 'The evidence check',
          lines: [
            'Saw it: where, and when',
            'Measured it: the number, the unit, how',
            'Was told: who, in what words',
            'None of these? Cut it or go back and look',
          ],
        },
      },
      {
        check: {
          ask: 'A row says “Dust is a big problem here.” What is the best fix to the row?',
          replies: ['Make it bigger and bold', 'Add where, what you saw and who was exposed, or remove the row', 'Rank it highest', 'Leave it as is'],
          right: 1,
          why: 'Evidence turns a feeling into a finding. Without a place and what you saw, the owner cannot act and a reader cannot trust it.',
        },
      },
      { say: 'Second, the numbers. Check units next to every figure. Check that three readings agree within a few decibels, and redo one if they do not.' },
      { say: 'Third, the scores. Look at each severity and likelihood and ask a blunt question: would an expert agree? Be careful not to inflate to seem useful.' },
      {
        say: 'Now improve the controls. For every row, ask whether the control in your table sits on the top rung. If it is a sign or a mask, look higher.',
        board: {
          title: 'Raise the control',
          lines: [
            '“Wear a mask” → hook up the dust collector',
            '“Be careful lifting” → raise the shelf to waist height',
            '“Remind workers” → add a fan or a shade',
            'Always say what the new control might break',
          ],
        },
      },
      { say: 'Be practical, too. A fix that costs a month’s pay will not happen. Note the cost beside each: free, a few dollars, or a budget item.' },
      {
        lab: {
          title: 'Red-team a draft',
          at: 0,
          intro: 'Come to the demonstration table. A student left a draft findings table here. Find what is weak in it, and fix it as you would your own.',
          steps: [
            {
              do: 'Read row 1',
              ask: '“Noisy saw. Control: tell workers to wear earplugs.” What is the best improvement?',
              replies: ['Add a reading and look at an enclosure or quieter blade first', 'Raise the score to 4 × 4', 'Delete it'],
              right: 0,
              why: 'It has no measurement and its control is at the bottom rung. A reading plus a higher control is a stronger row.',
            },
            {
              do: 'Read row 2',
              see: 'It says: “Lifting index 0.4. Severity 4, likelihood 4, score 16, high.” The index is under 1.0, so the lift is within the recommended limit.',
            },
            {
              do: 'Judge row 2',
              ask: 'What is wrong with row 2?',
              replies: ['The score is much too high for a lifting index under 1.0', 'The units are missing', 'Nothing'],
              right: 0,
              why: 'The evidence says low risk but the score says high risk. They must match. Score again, or explain what else makes it dangerous.',
            },
            {
              do: 'Read row 3',
              see: 'It says: “Chemicals stored badly.” No place, no product and no photo.',
            },
            {
              do: 'Fix row 3',
              ask: 'What do you do to the row?',
              replies: ['Go back and check the shelf, then write the place, product and what is wrong', 'Leave it, since it sounds right', 'Rank it first'],
              right: 0,
              why: 'A vague row is a promise to go and look. Check, then write it so someone else could find the spot.',
            },
          ],
          record: 'In your own words: which of the three fixes would improve your own table the most?',
          after: 'Cutting a weak row makes the strong ones count for more.',
        },
      },
      {
        say: 'Ranking is next. Sort by score, and when two tie, put the one with the more severe harm first. Pick the top three for the front page.',
      },
      {
        solve: {
          title: 'Rank three findings',
          prompt: 'Finding A: severity 4, likelihood 2. Finding B: severity 2, likelihood 4. Finding C: severity 3, likelihood 3. Which finding has the highest score? Answer with its letter.',
          answer: 'C',
          accept: ['c', 'Finding C'],
          hints: [
            'Score = severity × likelihood for each.',
            'A is 8, B is 8, and C is 9.',
          ],
          solution: 'A = 4 × 2 = 8. B = 2 × 4 = 8. C = 3 × 3 = 9. C has the highest score. If A and B were the top, A would go first because its harm is more severe.',
          after: 'Scores guide the order, but you still use judgment. A severe harm at a low likelihood still deserves a plan.',
        },
      },
      {
        check: {
          ask: 'Two findings both score 8. One is a possible permanent injury, and the other a likely minor one. Which goes first?',
          replies: ['The minor one, since it is likelier', 'The permanent one, since the harm is more severe', 'Either, since they tie', 'Whichever is cheaper'],
          right: 1,
          why: 'Tie-break by severity. A rare permanent harm is worse than a frequent minor one, and usually the fix is still worth planning.',
        },
      },
      { say: 'Then write one action line for each top finding: what, who and by when. A finding with no owner and no date is only a wish.' },
      {
        say: 'Add a limits section to the report. Say what you did not measure, that phone readings are rough, and what a professional would do next.',
        board: {
          title: 'An honest limits paragraph',
          lines: [
            'One visit, on one day',
            'Phone readings are rough screening values',
            'No chemical or air sampling was done',
            'A trained hygienist should confirm the top findings',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a student project say what it did not measure?',
          look: ['limits', 'honest', 'trust', 'professional'],
          model: 'Saying what you did not measure keeps the reader from over-trusting rough numbers. It shows judgment, and it tells the owner which findings need a trained professional to confirm.',
        },
      },
      { pause: 'Any questions about checking, scoring or ranking? Ask now, before you revise your own table.' },
      { say: 'Finally, find a reader. Someone who knows the place will catch what you missed, and someone who does not will catch what is unclear.' },
    ],
    recap: [
      'Check each row for evidence: something you saw, measured or were told, with a place. Cut or recheck the rest.',
      'Check units and scores, and make sure the score matches the evidence, no higher and no lower.',
      'Raise each control up the hierarchy and say what the new control might break.',
      'Rank by score, break ties by severity, state your limits, and have someone read the draft.',
    ],
    words: [
      { term: 'evidence', means: 'what you saw, measured or were told, written down with a place' },
      { term: 'peer review', means: 'a check of your work by another person before it is final' },
      { term: 'tie-break', means: 'a rule for ordering items with the same score, here by severity' },
      { term: 'limits section', means: 'a part of a report that says what was not done and how far the results can be trusted' },
    ],
    homework: {
      deed: 'Project step 3: check your table, raise your controls and get a reader',
      how: '1. Reread each row. Mark any with no place or no evidence, and fix or cut it. 2. Check every unit and recompute one calculation. 3. For each top finding, write a control one level higher than first. 4. Rank by score, with ties broken by severity. 5. Write your limits paragraph. 6. Ask one person to read the draft and note their questions. 35 minutes.',
      link: 'https://www.osha.gov/safety-management',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eh303-16',
    title: 'Project: finish it, show it, and name it',
    minutes: 13,
    goals: [
      'Assemble a two-page report with a one-page summary on top',
      'Hand it to the person in charge and ask for a follow-up',
      'Describe the project honestly on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'You have findings that are checked and ranked. Today you make them a product: a report someone can use, and a project you can describe.',
        board: {
          title: 'EH 303 · Lesson 16: Finish and show it',
          lines: [
            'Assemble the report',
            'Hand it over',
            'Put it on a résumé and say it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A report is read from the top. Many readers stop at the first page, so the first page has to do the whole job.',
        board: {
          title: 'A two-page report',
          lines: [
            'Page 1: summary, top three findings, one fix each',
            'Page 2: scope, method, the findings table',
            'Readings with units, and the limits paragraph',
            'An action plan: who, what, by when',
          ],
        },
      },
      { say: 'If you may, add one photo or sketch for each top finding. A picture of the real bench makes the point faster than a paragraph.' },
      { say: 'Keep language plain. Say “fine dust hangs in the air at the sanding bench,” not “particulate matter is present in suspension.”' },
      {
        check: {
          ask: 'Where should the top three findings go in your report?',
          replies: ['At the end in an appendix', 'On the first page, with a fix for each', 'Only in the table', 'In a footnote'],
          right: 1,
          why: 'The first page gets read, so it carries what the reader must act on. Details and evidence follow for those who want them.',
        },
      },
      { say: 'Tone matters as much as content. Describe what you saw, never who is to blame. Call it a student survey, and claim no legal finding.' },
      { say: 'When you hand it over, thank the person who let you in, say what went well, and ask for a short follow-up talk. A report with no talk often sits.' },
      {
        say: 'Next, say what you did in a way an employer can use. A résumé line starts with a verb, names the work, and says how much, with a result.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Start with a verb: assessed, measured, ranked, presented',
            'Say what and how much: five stations, eleven findings',
            'Name the tools: phone meter, NIOSH lifting equation',
            'End with the result or who used it',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet (one or two sentences) for this project. Start with a verb, include at least one number, name what you measured and say what you delivered.',
          starter: 'Did safety stuff for a shop.',
          tests: [
            { name: 'Between 18 and 60 words', words: [18, 60] },
            { name: 'Starts with an action verb', uses: '^\\s*(Assessed|Surveyed|Evaluated|Identified|Measured|Analyzed|Ranked|Reviewed|Conducted|Documented|Presented|Led|Wrote|Compared)', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names a measurement or tool', uses: '\\b(noise|dust|lifting|hierarchy|risk|ergonom|dBA|readings?|meter)', flags: 'i' },
            { name: 'Says what was delivered', uses: '\\b(report|plan|summary|recommend|presented|delivered)', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: '\\b(responsible for|helped with|worked on)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as “Assessed” or “Surveyed”, and name the place in a few words.',
            'Add a number: stations visited, findings, readings.',
            'End with what you gave the owner: a report, a ranked plan.',
          ],
          solution: 'Surveyed noise, dust and lifting hazards at a six-person woodshop, taking phone noise readings at five stations and ranking 11 findings by risk. Delivered a two-page report with an action plan and owners to the shop manager.',
          review: 'Look for an action verb at the start, a number, what was measured, what was delivered, and honest wording that does not claim more than a student survey.',
          after: 'Concrete numbers and a clear result. Compare it with “did safety stuff.”',
        },
      },
      { say: 'In an interview, the same project becomes a short story. Say the situation, the task, what you did and what came of it, in about a minute.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a project.” Which answer is best?',
          replies: ['“It was fun, and I learned a lot.”', '“I surveyed a woodshop with permission, ranked 11 hazards and gave the owner a plan.”', '“I did a safety inspection.”', '“It was a school thing.”'],
          right: 1,
          why: 'It has the situation, the action, a number and a result, and it is honest about its scope. The other answers give the listener nothing to remember.',
        },
      },
      { say: 'Practice your story out loud twice. It always sounds longer in your head than it is, and a minute is the target.' },
      {
        say: 'Be honest about the limits. You did a student survey, not a compliance audit. Never claim to be certified or a hygienist. Employers respect that.',
      },
      {
        say: 'What next? Many start with the OSHA 10-hour course, which authorized trainers offer for a fee. Then comes experience in a plant, a lab or a firm.',
        board: {
          title: 'Where this goes next',
          lines: [
            'OSHA 10- or 30-hour outreach course (fee)',
            'Internships in a safety or EHS department',
            'Certifications (ASP, CSP, CIH) need a degree and experience',
            'Related classes: toxicology, water, air and waste',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: tell your project as a story, in about four sentences. Situation, what you did, what you found, what came of it.',
          look: ['surveyed', 'found', 'ranked', 'plan'],
          model: 'I surveyed a small workshop with the owner’s permission. I walked the work, took phone noise readings and checked a lift. I ranked the findings by risk and wrote a two-page report. The owner moved the lumber rack to waist height and agreed to look at a dust hose.',
        },
      },
      { pause: 'Any questions about the report, the résumé or what comes next? Ask now, because after this lesson the project is yours to finish.' },
      { say: 'You started this class with a ladder of controls. You finish it with a real survey of a real place. That is how this work is learned.' },
    ],
    recap: [
      'A two-page report puts the summary and top three findings, with a fix each, on page one, and the evidence behind it.',
      'Use plain language, describe what you saw instead of who is to blame, and say clearly it is a student survey.',
      'A résumé line starts with a verb, names the work, gives a number and states what you delivered.',
      'Next steps include an OSHA 10-hour course, an internship, and later the certifications that need a degree and experience.',
    ],
    words: [
      { term: 'executive summary', means: 'a one-page overview that gives the key findings and actions first' },
      { term: 'action plan', means: 'a list of fixes, with who does each and by when' },
      { term: 'résumé bullet', means: 'a short line that names what you did, how much, and the result' },
      { term: 'OSHA 10-hour course', means: 'an outreach safety training for entry-level workers, given by authorized trainers' },
      { term: 'portfolio', means: 'a collection of your work samples to show an employer' },
    ],
    homework: {
      deed: 'Project step 4: finish the report, hand it over, write your résumé line',
      how: '1. Write page 1: a summary with your top three findings and a first fix each. 2. Write page 2: scope, method, the findings table, readings with units, and the limits paragraph. 3. Give it to the person in charge and ask for a short follow-up. 4. Write a résumé bullet and a one-minute spoken version. 5. Save the report in a folder for your portfolio. 45 minutes.',
      link: 'https://www.osha.gov/training/outreach',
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
  {
    ask: 'A shop installs an enclosure over a loud saw. What is the best next step?',
    replies: ['Assume the noise problem is solved', 'Measure the operator’s noise again and compare it with before', 'Stop all hearing tests', 'Give the operator longer breaks'],
    right: 1,
    why: 'Confirmation is part of the work. A control is only proven when a new measurement shows it did what you expected.',
  },
  {
    ask: 'An investigator asks why a picker strained his back. Which is a root cause worth fixing?',
    replies: ['He did not bend his knees', 'He was not paying attention', 'Fast-moving items were shelved on the lowest shelf', 'He is new on the job'],
    right: 2,
    why: 'The shelf layout is a cause in the system, and a re-slotting fix protects every picker. Telling a worker to be careful leaves the shelf where it is.',
  },
  {
    ask: 'A worker spends 2 hours at 95 dBA (4 hours allowed) and 4 hours at 90 dBA (8 hours allowed). What is the noise dose?',
    replies: ['100 percent', '50 percent', '150 percent', '200 percent'],
    right: 0,
    why: '2 ÷ 4 = 0.5 and 4 ÷ 8 = 0.5. The sum is 1.0, so the dose is 100 percent, right at the limit.',
  },
  {
    ask: 'A pump pulled 0.5 m³ of air and the lab found 0.25 mg of dust on the filter. What is the concentration?',
    replies: ['50 µg/m³', '5 µg/m³', '125 µg/m³', '500 µg/m³'],
    right: 3,
    why: '0.25 mg is 250 µg. 250 µg ÷ 0.5 m³ = 500 µg/m³. Changing milligrams to micrograms first avoids the slip.',
  },
  {
    ask: 'A pump was calibrated at 2.0 L/min but ended the shift at 1.6 L/min, and the lab used 2.0 for the whole shift. The reported concentration is...',
    replies: ['Too high, since the real air volume was larger', 'The same, since the drift cancels out', 'Too low, since the real air volume was smaller than assumed', 'Impossible to say anything about'],
    right: 2,
    why: 'The lab divided by a volume that was too large, so its concentration is too low. That is why pumps are checked before and after.',
  },
  {
    ask: 'A worker’s baseline hearing at 2000, 3000 and 4000 Hz is 10, 10 and 10 dB. This year it is 22, 20 and 18 dB. What does that show?',
    replies: ['A standard threshold shift: the average change is 10 dB', 'No shift, since every change is under 15 dB', 'No shift, since only 4000 Hz counts', 'A shift only if the worker reports symptoms'],
    right: 0,
    why: 'The changes are 12, 10 and 8, with an average of 10 dB. An average of 10 dB or more at those three frequencies is a standard threshold shift.',
  },
  {
    ask: 'A worker’s 8-hour level is 97 dBA and his earplugs have an NRR of 25. Using OSHA’s (NRR − 7) ÷ 2 derating, what level reaches his ear?',
    replies: ['72 dBA', '88 dBA', '90 dBA', '81 dBA'],
    right: 1,
    why: '(25 − 7) ÷ 2 = 9 dB of reduction. 97 − 9 = 88 dBA. The label’s full 25 dB would overstate the real protection.',
  },
  {
    ask: 'A task’s recommended weight limit is 25 lb and the worker lifts 40 lb. What is the lifting index?',
    replies: ['0.63', '1.0', '1.2', '1.6'],
    right: 3,
    why: 'LI = load ÷ RWL = 40 ÷ 25 = 1.6. Above 1.0 the task should be redesigned. Dividing the other way gives the wrong 0.63.',
  },
  {
    ask: 'A plant worked 100,000 hours and logged 3 recordable cases: one with days away, one with restricted work and one with treatment only. What is its DART rate?',
    replies: ['6.0', '2.0', '4.0', '1.0'],
    right: 2,
    why: 'DART counts only days-away and restricted cases: 2 × 200,000 ÷ 100,000 = 4.0. The 6.0 is the TRIR, which counts all three.',
  },
  {
    ask: 'In your survey report, a phone meter reads 91 dBA at the planer. How should you describe it?',
    replies: ['A confirmed violation of OSHA’s noise limit', 'Proof that the workers have hearing loss', 'A legal measurement that replaces a dosimeter', 'A rough screening reading that suggests a proper measurement is worth doing'],
    right: 3,
    why: 'Phone meters can be off by several decibels. They can flag a spot for a real measurement, but they cannot prove a violation or a pass.',
  },
];
