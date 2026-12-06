// BIO 303 — Animal Physiology. Professor Leilani Akamu, the Retort Room (the
// Hall of Natural Sciences). Nerves, muscles and movement; circulation and
// breathing; digestion, kidneys and water balance; hormones and keeping the
// body steady. Its stations: 0 the demonstration table (a nerve on the
// oscilloscope; starch and saliva; a glucose tolerance test), 1 the gel box
// (genotyping, lesson 12), 2 the
// spectrometer (a pulse oximeter's two lights). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio303-1',
    title: 'Nerves, muscles and movement',
    minutes: 14,
    goals: [
      'Explain how a neuron makes and carries an action potential',
      'Describe how a nerve signal reaches a muscle fiber',
      'Explain how sliding filaments make a muscle shorten',
    ],
    steps: [
      {
        say: "Welcome back to the Retort Room. Physiology asks one question over and over: how does the body solve this problem of staying alive?",
        board: {
          title: 'BIO 303 · Lesson 1: Nerves and muscles',
          lines: [
            'Resting neuron: a charged battery, about −70 mV',
            'Action potential: a spike that travels',
            'Synapse: chemical hand-off to the next cell',
            'Muscle: filaments slide, powered by ATP',
          ],
        },
      },
      { say: 'Today you follow one command, from "lift the coffee cup" to a fiber shortening. The signal is electrical in the nerve and chemical at the gaps.' },
      {
        say: 'A resting neuron is a battery. The pump keeps potassium high inside, and leaky potassium channels let some out. That leaves the inside negative.',
        board: {
          title: 'The resting neuron',
          lines: [
            'Inside is about 70 millivolts below outside: −70 mV',
            'Cause: K⁺ leaks out through open channels',
            'Na⁺/K⁺ pump keeps the gradients in place',
            'Na⁺ is far more concentrated outside the cell',
          ],
        },
      },
      { say: 'If you took BIO 301, the pump is an old friend. If not, all you need is this: sodium wants in, and potassium wants out. The cell holds both back.' },
      {
        say: 'An action potential is a brief reversal. A stimulus opens voltage-gated sodium channels, and sodium floods in.',
        board: {
          title: 'The action potential',
          lines: [
            '1. Stimulus raises voltage to threshold (about −55 mV)',
            '2. Na⁺ channels open, Na⁺ rushes in, inside goes positive',
            '3. Peak, about +30 mV: Na⁺ channels close',
            '4. K⁺ channels open, K⁺ leaves: voltage falls back',
            '5. Brief undershoot, then rest; about 1–2 ms in all',
          ],
        },
      },
      { say: 'It is all or none. Below threshold, nothing. At threshold, a full spike. A stronger stimulus does not make a bigger spike. It makes more of them.' },
      {
        say: 'The spike travels because each patch of membrane triggers the next one. In thin unmyelinated axons that is slow, about a meter a second.',
        board: {
          title: 'Speed of a nerve',
          lines: [
            'Myelin: fat wrapped round the axon by glial cells',
            'The spike jumps between gaps (nodes of Ranvier)',
            'That jumping is called saltatory conduction',
            'Myelinated axons: up to about 100 m/s or more',
          ],
        },
      },
      {
        check: {
          ask: 'A neuron is stimulated just below threshold, then just above, then at twice that strength. What do you see?',
          replies: ['Small spike, medium spike, large spike', 'No spike, a full spike, a full spike of the same size', 'No spike, a full spike, a double-height spike', 'A full spike every time'],
          right: 1,
          why: 'The action potential is all or none: below threshold nothing happens, and above it every spike has the same size. A stronger stimulus makes spikes more often, not taller.',
        },
      },
      {
        lab: {
          title: 'Recording a nerve',
          at: 0,
          intro: 'Come over to the demonstration table. A single giant axon from a squid is on the stage, with a fine electrode inside it. The oscilloscope is on.',
          steps: [
            {
              do: 'Read the resting line',
              see: 'The trace sits flat at about −70 mV. The inside of the axon is 70 millivolts negative to the bath around it.',
            },
            {
              do: 'Give a weak stimulus',
              see: 'The trace lifts a few millivolts and drifts back down. It never gets near threshold, so no spike.',
            },
            {
              do: 'Give a stronger stimulus',
              see: 'The trace shoots up past 0, peaks near +30 mV, falls, dips a little below rest and settles. The whole thing takes about two milliseconds.',
            },
            {
              do: 'Double the stimulus again',
              ask: 'How does the spike change?',
              replies: ['It gets twice as tall', 'It looks the same; the stimulus only has to reach threshold', 'It disappears'],
              right: 1,
              why: 'The action potential is all or none. Past threshold, the channels do the same thing every time, so the spike has the same height.',
            },
            {
              do: 'Add tetrodotoxin, the pufferfish poison',
              ask: 'The spikes vanish, yet the resting line stays at −70 mV. Why?',
              replies: ['It blocks the voltage-gated Na⁺ channels that make the upstroke, not the resting ones', 'The toxin kills the axon at once', 'The toxin removes the K⁺ gradient'],
              right: 0,
              why: 'The toxin plugs the voltage-gated sodium channels, so the spike cannot rise. The resting voltage comes from leak potassium channels and the pump, which it does not touch.',
            },
          ],
          record: 'In your own words: what are the two things that must happen for an action potential to end?',
          after: 'Work like this, on squid axons, won Hodgkin and Huxley a share of the 1963 Nobel Prize.',
        },
      },
      {
        say: 'At the end of an axon the spike meets a gap, the synapse. Calcium rushes in and vesicles of neurotransmitter spill into the gap.',
        board: {
          title: 'The neuromuscular junction',
          lines: [
            'Spike arrives → Ca²⁺ enters → ACh released',
            'ACh binds receptors on the muscle fiber',
            'Receptors open: the fiber fires its own spike',
            'Spike → Ca²⁺ released inside the fiber',
            'Botulinum toxin blocks ACh release: paralysis',
          ],
        },
      },
      { say: 'Inside a fiber, the pattern repeats in units called sarcomeres, Z line to Z line. Thin filaments are actin; thick ones are myosin.' },
      { say: 'Calcium uncovers binding sites on actin. Myosin heads grab on, swivel and pull, and let go only when a new ATP arrives. The filaments slide.' },
      {
        solve: {
          title: 'Nerve conduction speed',
          prompt: 'A clinic tests the nerve at your forearm. A shock at the wrist produces a twitch 3.5 ms later, and a shock at the elbow 7.5 ms later. The two sites are 0.24 m apart. How fast does the signal travel, in m/s?',
          answer: 60,
          tolerance: 0.5,
          unit: 'm/s',
          hints: [
            'The extra time is the time to cover the extra distance: 7.5 − 3.5 = ? ms.',
            'Speed = distance ÷ time = 0.24 m ÷ 0.004 s.',
          ],
          solution: 'The two shocks differ by 7.5 − 3.5 = 4.0 ms for the 0.24 m between them. Speed = 0.24 m ÷ 0.0040 s = 60 m/s. Using the difference removes the time spent at the synapse and in the muscle.',
          after: 'Sixty meters a second is healthy for an arm nerve; much slower can mean damaged myelin.',
        },
      },
      {
        check: {
          ask: 'A muscle shortens. Along its sarcomeres, which part stays the same length?',
          replies: ['The distance from one Z line to the next', 'The thin actin filaments themselves', 'The stretch of thin filament with no myosin over it', 'The overlap of actin and myosin'],
          right: 1,
          why: 'Filaments keep their length. Muscles shorten because actin and myosin slide past each other, so the sarcomere gets shorter and the overlap bigger.',
        },
      },
      {
        say: 'Rigor mortis shows it. After death ATP runs out, myosin cannot let go of actin, and the muscles lock until the proteins break down.',
        board: {
          title: 'Muscle in one view',
          lines: [
            'Motor neuron spike → ACh at the junction',
            'Fiber spike → Ca²⁺ released inside',
            'Ca²⁺ uncovers actin → myosin pulls',
            'ATP needed to let go, and to pump Ca²⁺ back',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a muscle need ATP to relax, not just to contract?',
          look: ['myosin', 'actin', 'let go', 'ATP', 'calcium'],
          model: 'Myosin heads grab actin and pull, but they only let go when a new ATP binds. ATP also powers the pump that returns calcium to storage. Without ATP the muscle stays locked, as in rigor mortis.',
        },
      },
      { pause: PAUSE },
      { say: 'So a nerve spike, a chemical gap and sliding filaments. Next lesson: the pump that keeps every one of those cells fed, the heart.' },
    ],
    recap: [
      'A resting neuron sits near −70 mV; an action potential is Na⁺ rushing in, then K⁺ flowing out, in about 2 ms.',
      'Action potentials are all or none, and myelin makes them jump between nodes, up to about 100 m/s.',
      'At the neuromuscular junction, ACh released from the nerve makes the muscle fiber fire and release Ca²⁺.',
      'Sliding filaments: Ca²⁺ lets myosin pull on actin, and ATP lets it let go.',
    ],
    words: [
      { term: 'action potential', means: 'a brief, all-or-none reversal of a neuron’s voltage that travels along the axon' },
      { term: 'threshold', means: 'the voltage a neuron must reach to fire an action potential' },
      { term: 'myelin', means: 'fatty insulation round some axons that makes signals jump and travel faster' },
      { term: 'synapse', means: 'the gap where one cell passes a chemical signal to another' },
      { term: 'neurotransmitter', means: 'a chemical released at a synapse, such as acetylcholine (ACh)' },
      { term: 'sarcomere', means: 'the repeating unit of a muscle fiber, made of actin and myosin filaments' },
      { term: 'sliding filament', means: 'the model in which actin and myosin slide past each other to shorten a muscle' },
    ],
    homework: {
      deed: 'Measure your own reaction time, then explain it',
      how: 'Have a friend hold a ruler vertically and drop it without warning while you catch it between finger and thumb. Note the centimeters it fell (repeat five times, average them). A fall of 20 cm is about 0.2 seconds. Write down the steps the signal took from your eye to your fingers, naming nerve, synapse and muscle.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio303-2',
    title: 'Circulation and breathing',
    minutes: 14,
    goals: [
      'Trace blood through the heart, lungs and body',
      'Calculate cardiac output from heart rate and stroke volume',
      'Explain how oxygen and carbon dioxide move and are carried',
    ],
    steps: [
      {
        say: 'Every cell needs oxygen, and none of them is more than a few cells from a capillary. Today: the pump, the pipes and the lungs that load the blood.',
        board: {
          title: 'BIO 303 · Lesson 2: Circulation and breathing',
          lines: [
            'The heart: two pumps side by side',
            'Cardiac output = heart rate × stroke volume',
            'The lungs: where gas moves down its gradient',
            'Hemoglobin and bicarbonate: how gas is carried',
          ],
        },
      },
      {
        say: 'You have a double circuit. The right side pumps blood to the lungs. The left side pumps it to the rest of the body. Follow the order.',
        board: {
          title: 'Blood through the heart',
          lines: [
            'Body → vena cava → right atrium → right ventricle',
            '→ pulmonary artery → lungs (loads O₂, drops CO₂)',
            '→ pulmonary veins → left atrium → left ventricle',
            '→ aorta → body',
            'One-way valves between every step',
          ],
        },
      },
      { say: 'The left ventricle has the thickest wall, since it pushes blood farthest.' },
      { say: 'A patch of pacemaker cells, the SA node, starts each beat with a small electrical signal.' },
      { say: 'Two numbers describe the pump. Heart rate is beats a minute. Stroke volume is what one beat pushes out. Multiply them: cardiac output.' },
      {
        say: 'A resting adult has about 70 beats a minute and a stroke volume near 70 milliliters. That is about five liters a minute, the whole blood volume.',
        board: {
          title: 'Cardiac output',
          lines: [
            'CO = heart rate × stroke volume',
            'Example: 70 beats/min × 70 mL = 4,900 mL/min',
            'About 5 L/min at rest; many times that in exercise',
            'Training mostly raises stroke volume, so rest HR falls',
          ],
        },
      },
      {
        solve: {
          title: 'Stroke volume',
          prompt: 'A patient has a cardiac output of 5.6 L/min and a heart rate of 70 beats per minute. What is the stroke volume, in mL per beat?',
          answer: 80,
          tolerance: 0.5,
          unit: 'mL',
          hints: [
            'Rearrange CO = HR × SV to SV = CO ÷ HR.',
            'Change liters to mL first: 5.6 L = 5,600 mL. Then divide by 70.',
          ],
          solution: 'SV = CO ÷ HR. 5.6 L/min = 5,600 mL/min. 5,600 ÷ 70 = 80 mL per beat.',
          after: 'Eighty milliliters a beat, about a third of a cup. Seventy times a minute, all your life.',
        },
      },
      {
        check: {
          ask: 'A trained runner has a resting heart rate of 50 and the same resting cardiac output as a friend whose rate is 75. What must be true?',
          replies: ['The runner’s stroke volume is larger', 'The runner’s stroke volume is smaller', 'The runner has less blood', 'The runner’s output must be wrong'],
          right: 0,
          why: 'Same output with fewer beats means each beat must move more: 50 beats at 100 mL gives the same 5 L as 75 beats at about 67 mL. That is what training does.',
        },
      },
      {
        say: 'Now the lungs. You breathe in by flattening the diaphragm, which enlarges your chest, so pressure inside falls below the air outside and air flows in.',
        board: {
          title: 'Breathing and gas exchange',
          lines: [
            'Diaphragm contracts → chest volume up → pressure down',
            'Air flows in; the lungs do not push themselves',
            'Alveoli: hundreds of millions of tiny sacs, one cell thick',
            'Gas moves from high partial pressure to low',
          ],
        },
      },
      { say: 'Partial pressure is a gas’s own share of the total. Air is 21% oxygen at about 760 mmHg, so oxygen is near 160 mmHg.' },
      { say: 'In the alveoli oxygen is about 100 mmHg, and in blood returning from the body about 40. That drop is the gradient that loads the blood.' },
      { say: 'So oxygen diffuses from alveolus into blood, down its gradient. Carbon dioxide runs the other way. No pump is needed for either.' },
      {
        lab: {
          title: 'How a pulse oximeter sees oxygen',
          at: 2,
          intro: 'Come over to the spectrometer. We are going to build a pulse oximeter on the bench: two lights and one sensor.',
          steps: [
            {
              do: 'Shine red and infrared light through a fingertip',
              see: 'A red light at 660 nm and an infrared light at 940 nm shine through the finger, one after the other. A sensor on the other side reads how much of each gets through.',
            },
            {
              do: 'Compare the two absorbances for oxygenated blood',
              see: 'Blood loaded with oxygen lets more red through and absorbs more infrared. Blood without oxygen does the reverse, absorbing more red. This is why oxygen-rich blood looks bright red.',
            },
            {
              do: 'Isolate the arterial blood',
              see: 'With each heartbeat a surge of arterial blood swells the finger and the absorbance flickers. The device uses only that pulsing part, ignoring skin and bone.',
            },
            {
              do: 'Read a climber at altitude',
              ask: 'A climber’s arterial blood carries less oxygen. Compared with a sea-level reading, what changes in the red light?',
              replies: ['More red is absorbed, since more hemoglobin lacks oxygen', 'Less red is absorbed', 'Nothing changes in the red light'],
              right: 0,
              why: 'Hemoglobin without oxygen absorbs more red light. The ratio of red to infrared absorbance rises, and the machine reads a lower saturation than the usual 95–100%.',
            },
            {
              do: 'Test carbon monoxide poisoning',
              ask: 'A person with carbon monoxide poisoning reads 99% on this simple oximeter. Why would the machine be wrong?',
              replies: ['CO-bound hemoglobin absorbs light like oxygenated hemoglobin and fools it', 'Carbon monoxide makes more oxygen', 'The sensor works only on healthy people'],
              right: 0,
              why: 'Carbon monoxide binds hemoglobin far more tightly than oxygen does, and the result looks bright red, like oxyhemoglobin. The oximeter cannot tell them apart, so the person can be in danger.',
            },
          ],
          record: 'In your own words: why does a pulse oximeter need two lights instead of one?',
          after: 'Now you know why that clip on a fingertip is sometimes wrong. Good instruments are good only within what they can see.',
        },
      },
      {
        say: 'Hemoglobin carries most of the oxygen. Each molecule has four hemes, each binding one O₂. Binding the first makes the next easier.',
        board: {
          title: 'Carrying the gases',
          lines: [
            'Hemoglobin: 4 subunits, 4 O₂; about 98% full leaving lungs',
            'It lets go where O₂ is low: in working muscle',
            'CO₂: mostly carried as bicarbonate (HCO₃⁻) in plasma',
            'Carbonic anhydrase: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻',
          ],
        },
      },
      { say: 'What makes you breathe? Mostly CO₂, not a lack of oxygen. More CO₂ makes the blood slightly more acidic, and sensors tell the brainstem to speed up.' },
      {
        check: {
          ask: 'Why does holding your breath become uncomfortable long before your blood is short of oxygen?',
          replies: ['The lungs run out of room', 'Rising CO₂ makes the blood more acidic, which triggers the urge to breathe', 'Hemoglobin stops carrying oxygen', 'The diaphragm tires first'],
          right: 1,
          why: 'The main breathing drive is carbon dioxide and pH, not oxygen. Hyperventilating first blows off CO₂ and delays the urge, which makes breath-hold blackouts in swimmers dangerous.',
        },
      },
      {
        note: {
          prompt: 'Draw or list the path of a red blood cell from your left big toe, round the body and back to it. Name each chamber and where it picks up oxygen.',
          example: 'Toe → veins → vena cava → right atrium → right ventricle → lungs (picks up O₂) → left atrium → left ventricle → aorta → toe.',
        },
      },
      { pause: PAUSE },
      { say: 'So the heart moves the blood and the lungs load it. Next: where the fuel comes from, and how the kidneys keep the blood clean.' },
    ],
    recap: [
      'Blood passes right atrium, right ventricle, lungs, left atrium, left ventricle, then the body, with valves keeping it one-way.',
      'Cardiac output = heart rate × stroke volume, about 5 L/min at rest.',
      'Breathing draws air in by lowering chest pressure; oxygen and CO₂ diffuse down their partial-pressure gradients.',
      'Hemoglobin carries oxygen (4 per molecule); most CO₂ travels as bicarbonate, and CO₂ drives the urge to breathe.',
    ],
    words: [
      { term: 'cardiac output', means: 'the volume of blood the heart pumps each minute: heart rate × stroke volume' },
      { term: 'stroke volume', means: 'the blood pushed out of a ventricle with one beat' },
      { term: 'alveolus', means: 'a tiny air sac in the lung where gas exchange happens' },
      { term: 'partial pressure', means: 'the pressure a single gas contributes to a mixture; gases move from high to low' },
      { term: 'hemoglobin', means: 'the red protein in red blood cells that carries oxygen' },
      { term: 'bicarbonate', means: 'HCO₃⁻, the form in which most carbon dioxide travels in blood' },
      { term: 'diaphragm', means: 'the dome-shaped muscle under the lungs that drives breathing' },
    ],
    homework: {
      deed: 'Take your pulse at rest and after exercise, and compute your output',
      how: 'Sit quietly for five minutes, then count your pulse at the wrist for 30 seconds and double it. Do 2 minutes of brisk stair climbing and count it again. Assume a stroke volume of 70 mL at rest and about 90 mL when exercising, and calculate your cardiac output both times. Write down which number grew more, rate or output.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio303-3',
    title: 'Digestion, kidneys and water balance',
    minutes: 14,
    goals: [
      'Follow food through the digestive tract and say what each organ does',
      'Describe how the nephron filters blood and reclaims what is needed',
      'Explain how the body adjusts water balance with ADH',
    ],
    steps: [
      {
        say: 'Two organ systems, one job: keep the inside of the body supplied and clean. One brings things in, the other keeps the balance.',
        board: {
          title: 'BIO 303 · Lesson 3: Digestion, kidneys, water',
          lines: [
            'Digestion: break food into units small enough to absorb',
            'Absorption: villi in the small intestine',
            'The nephron: filter everything, reclaim what you need',
            'ADH: the dial for how much water you keep',
          ],
        },
      },
      {
        say: 'Digestion has two parts: mechanical, chewing and churning, and chemical, enzymes cutting big molecules into small ones.',
        board: {
          title: 'Down the tract',
          lines: [
            'Mouth: chewing; amylase starts on starch',
            'Stomach: acid (pH 1.5–2) and pepsin start on protein',
            'Small intestine: bile for fat; pancreas enzymes finish it',
            'Absorption of nutrients: mostly small intestine',
            'Large intestine: water and salts; then waste',
          ],
        },
      },
      { say: 'The small intestine is where food really enters the body. Its lining is folded into fingers called villi, which multiply the surface area enormously.' },
      { say: 'The liver makes bile; the gallbladder stores it. Bile does not digest fat. Like soap, it breaks fat into droplets so lipase can reach it.' },
      {
        lab: {
          title: 'Digesting starch with saliva',
          at: 0,
          intro: 'Come over to the demonstration table. Two tubes of starch solution, a cup of saliva and a bottle of iodine. We are going to watch an enzyme work.',
          steps: [
            {
              do: 'Test plain starch with iodine',
              see: 'A drop of iodine in the starch turns it blue-black. Iodine is our test for starch.',
            },
            {
              do: 'Add saliva and warm the tube for ten minutes',
              see: 'Saliva carries amylase. Now a drop of iodine stays amber and does not turn dark. The starch has been cut up.',
            },
            {
              do: 'Test the digested tube for sugar with Benedict’s reagent',
              see: 'Heated gently with Benedict’s reagent, the blue solution goes green, then orange. That is a sugar, maltose, a product of the cut. The undigested tube stays blue.',
            },
            {
              do: 'Repeat with saliva that was boiled first',
              ask: 'The boiled saliva leaves the starch blue-black with iodine. Why?',
              replies: ['Boiling denatured the amylase, so it could not cut the starch', 'Boiling turned the starch into sugar', 'Iodine does not work on boiled liquids'],
              right: 0,
              why: 'Heat unfolds proteins, enzymes included. Denatured amylase cannot cut the starch, so the iodine still finds it. The boiled tube is the control that proves the enzyme did the work.',
            },
          ],
          record: 'In your own words: how do the two tests, iodine and Benedict’s, together show that starch was converted to sugar?',
          after: 'Chewing a cracker long enough makes it taste sweet for exactly this reason.',
        },
      },
      {
        check: {
          ask: 'A person has their gallbladder removed. Bile still drips from the liver into the intestine, just not in bursts. What is most likely affected?',
          replies: ['They can no longer digest protein', 'Fat digestion is a little less efficient after a very fatty meal', 'They cannot absorb water', 'They cannot make saliva'],
          right: 1,
          why: 'The gallbladder only stores bile. Without it, bile arrives steadily rather than in a rush, so a very fatty meal may be harder to handle. Protein and water handling do not depend on it.',
        },
      },
      {
        say: 'Now the kidneys. Each has about a million tiny filters, the nephrons.' },
      { say: 'Blood is pushed under pressure through a knot of capillaries, the glomerulus, and a fluid like plasma leaks out.',
        board: {
          title: 'The nephron',
          lines: [
            'Glomerulus: filters blood; about 125 mL a minute',
            'That is about 180 L a day; urine is only 1–2 L',
            'Proximal tubule: reclaims about two-thirds, plus glucose',
            'Loop of Henle: makes the inner kidney very salty',
            'Collecting duct: water leaves, or not, as ADH says',
          ],
        },
      },
      { say: 'Think about the numbers. You filter about 180 liters a day and make one or two of urine. About 99 percent is reclaimed.' },
      { say: 'A doctor’s measure of filtering is clearance: how much blood is cleared of a substance each minute. Clearance = urine conc. × flow ÷ plasma conc.' },
      {
        solve: {
          title: 'Kidney clearance',
          prompt: 'Creatinine is filtered and not reclaimed. Urine holds 1.25 mg/mL, plasma holds 0.01 mg/mL, and urine flows at 1.0 mL/min. Using clearance = (urine conc. × flow) ÷ plasma conc., what is it, in mL/min?',
          answer: 125,
          tolerance: 1,
          unit: 'mL/min',
          hints: [
            'Multiply urine concentration by urine flow: 1.25 mg/mL × 1.0 mL/min.',
            'That is 1.25 mg/min. Divide by 0.01 mg/mL.',
          ],
          solution: 'Urine concentration × flow = 1.25 mg/mL × 1.0 mL/min = 1.25 mg/min. Divide by plasma concentration, 0.01 mg/mL: 125 mL/min. That is a normal filtration rate.',
          after: 'Doctors estimate this from a blood test of creatinine. A rate that is low and falling is how kidney disease is staged.',
        },
      },
      { say: 'Salt has its own dial. When sodium or blood volume is low, the adrenals release aldosterone, and the kidney reclaims sodium. Water follows.' },
      {
        say: 'Now water balance. If you are dehydrated, the blood gets too concentrated. Sensors in the brain release a hormone, ADH, from the pituitary.',
        board: {
          title: 'ADH keeps water',
          lines: [
            'Blood too concentrated → hypothalamus senses it',
            'Pituitary releases ADH',
            'ADH puts water channels (aquaporins) in the collecting duct',
            'More water reclaimed → small, dark, concentrated urine',
          ],
        },
      },
      { say: 'Drink a lot of water and ADH falls, the channels close, and you make pale urine. Alcohol suppresses ADH, which is why it makes you urinate more.' },
      {
        check: {
          ask: 'After a long run in the heat, with no water, which describes your urine?',
          replies: ['Large volume, very pale', 'Small volume, dark and concentrated', 'Normal volume and color', 'None at all, since the kidneys stop'],
          right: 1,
          why: 'Dehydration raises blood concentration, so ADH rises and the collecting ducts reclaim as much water as they can. The urine is dark and low in volume.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the kidney filter 180 liters a day and then reclaim nearly all of it, instead of filtering only what it needs to remove?',
          look: ['filter', 'reclaim', 'everything', 'control', 'adjust'],
          model: 'Filtering everything is fast and unselective, so nothing small is missed. The tubes then take back what the body needs, glucose, salts and water, and let the rest go. Doing it in two steps lets the body fine-tune what it keeps, such as water under the control of ADH.',
        },
      },
      { pause: PAUSE },
      { say: 'One system lets food in as small pieces, and the other fine-tunes the blood. Next, who gives the orders: hormones, and the idea of feedback.' },
    ],
    recap: [
      'Digestion cuts food into absorbable units; most absorption is across the villi of the small intestine.',
      'Bile emulsifies fat; amylase, pepsin and the pancreas’s enzymes do the chemical cutting.',
      'The nephron filters about 180 L a day and reclaims about 99%: clearance = urine conc. × flow ÷ plasma conc.',
      'ADH opens water channels in the collecting duct, so dehydration gives small, concentrated urine.',
    ],
    words: [
      { term: 'villus', means: 'a finger-like fold of the small intestine that increases absorption area' },
      { term: 'bile', means: 'a fluid from the liver that breaks fat into droplets so enzymes can work' },
      { term: 'amylase', means: 'the enzyme in saliva and the pancreas that breaks starch into sugars' },
      { term: 'nephron', means: 'the kidney’s filtering unit: glomerulus, tubule and collecting duct' },
      { term: 'glomerulus', means: 'the knot of capillaries in a nephron where blood is filtered' },
      { term: 'clearance', means: 'the volume of blood cleared of a substance per minute' },
      { term: 'ADH', means: 'antidiuretic hormone: makes the kidney keep water, giving concentrated urine' },
    ],
    homework: {
      deed: 'Run the starch and iodine test on a cracker at home',
      how: 'Chew a plain unsalted cracker for a full minute without swallowing, and notice when it turns sweet. Then put a cracker piece in each of two cups: one with water, one with water and some chewed cracker (your saliva). Wait 15 minutes. If you have tincture of iodine (a drugstore antiseptic, handle carefully), add a drop to each and note the colors. Never taste or eat anything the iodine touched. Write three sentences on what amylase did.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio303-4',
    title: 'Hormones and keeping the body steady',
    minutes: 14,
    goals: [
      'Explain negative feedback using a thermostat and body temperature',
      'Describe how insulin and glucagon keep blood sugar in range',
      'Tell a hormone that works through a receptor on the surface from one that acts inside',
    ],
    steps: [
      {
        say: 'We end with the big idea of physiology: the body holds its inside steady while the outside changes. That is called homeostasis.',
        board: {
          title: 'BIO 303 · Lesson 4: Hormones and homeostasis',
          lines: [
            'Homeostasis: a steady inside',
            'Negative feedback: the answer cancels the change',
            'Hormones: chemical messages through the blood',
            'Case: blood sugar and body temperature',
          ],
        },
      },
      { say: 'Think of a thermostat. Too cold, the heater comes on. Too warm, it goes off. The answer undoes the change. That is negative feedback.' },
      {
        say: 'Your body temperature is set in the hypothalamus, near 37 °C. Warmth or cold on the blood and skin makes it send orders.',
        board: {
          title: 'Holding 37 °C',
          lines: [
            'Too hot: skin vessels widen, you sweat (cooling)',
            'Too cold: vessels narrow, you shiver (heat from muscle)',
            'Sensor and set point: the hypothalamus',
            'A fever is the set point moved up, not control lost',
          ],
        },
      },
      { say: 'That last line matters. In a fever, infection moves the set point up, so you feel cold at 37 and shiver until the body reaches the new target.' },
      {
        say: 'Hormones carry the orders that aren’t electrical. A gland releases one into the blood, and only cells with the right receptor answer.',
        board: {
          title: 'Two kinds of hormone',
          lines: [
            'Peptide hormones (insulin, glucagon): receptor on the surface',
            'Steroid and thyroid hormones (cortisol, estrogen): inside',
            'Peptides work in seconds; steroids change gene activity',
            'Glands: pituitary, thyroid, adrenals, pancreas, ovaries/testes',
          ],
        },
      },
      {
        check: {
          ask: 'Which hormone would you expect to need a receptor on the cell surface, not inside the cell?',
          replies: ['Cortisol, a steroid', 'Insulin, a peptide', 'Estrogen, a steroid', 'Thyroid hormone, a small oily molecule'],
          right: 1,
          why: 'Insulin is a protein, too large and charged to cross the membrane, so it acts on a surface receptor. Steroid and thyroid hormones are small and oily and pass straight in.',
        },
      },
      {
        say: 'The cleanest example is blood sugar. After a meal glucose rises. The pancreas releases insulin, and muscle, fat and liver take glucose in.',
        board: {
          title: 'Blood sugar loop',
          lines: [
            'Meal → glucose up → pancreas releases insulin',
            'Cells take up glucose; liver stores it as glycogen',
            'Glucose falls → insulin falls',
            'Fasting: glucagon tells the liver to release glucose',
            'Normal fasting level: below 100 mg/dL',
          ],
        },
      },
      { say: 'Between meals it works the other way. As glucose falls, the pancreas releases glucagon, and the liver releases stored glucose.' },
      { say: 'Insulin and glucagon pull in opposite directions and hold glucose in a narrow band. If one is missing, or cells ignore it, the band slips.' },
      {
        lab: {
          title: 'Reading a glucose tolerance test',
          at: 0,
          intro: 'Come over to the demonstration table. These graphs are glucose tolerance tests: each person drank 75 g of glucose after fasting overnight.',
          steps: [
            {
              do: 'Read person A, with normal glucose control',
              see: 'Fasting glucose is 88 mg/dL. It rises to about 140 in the first hour and is back near 100 by two hours.',
            },
            {
              do: 'Explain the fall in person A',
              ask: 'What brought the glucose back down in person A?',
              replies: ['Insulin from the pancreas, moving glucose into cells', 'Glucagon from the liver', 'The kidneys wasting it all at once'],
              right: 0,
              why: 'Rising glucose triggers insulin, and cells take the sugar in. Glucagon works the opposite way, raising glucose when it falls.',
            },
            {
              do: 'Read person B',
              see: 'Fasting glucose is 130 mg/dL. It climbs above 250 in the second hour and is still 230 at two hours, with no return toward baseline.',
            },
            {
              do: 'Judge person B against the limits',
              ask: 'In the U.S., a fasting level of 126 or more, or a 2-hour test level of 200 or more, points to diabetes. What does B’s result mean?',
              replies: ['Normal; every body rises after sugar', 'Prediabetes only', 'Both numbers are in the diabetic range, so B should be seen by a doctor'],
              right: 2,
              why: 'B’s fasting level of 130 is above 126 and the 2-hour level of 230 is above 200. A diagnosis is made by a clinician, often with a repeat test, but the pattern is clear: the loop is failing.',
            },
          ],
          record: 'In your own words: which hormone is missing, or not working, in a graph that stays high?',
          after: 'In type 1 diabetes insulin is not made; in type 2 the cells answer it poorly. Same loop, two different breaks.',
        },
      },
      {
        say: 'Not every loop is negative. A few make a change grow. In labor, pressure on the cervix releases oxytocin, which strengthens contractions.',
        board: {
          title: 'Positive feedback: rare, and it ends',
          lines: [
            'The change makes more of the same change',
            'Labor: pressure → oxytocin → stronger contractions',
            'Blood clotting: platelets call more platelets',
            'It stops when the event is over: birth, a sealed wound',
          ],
        },
      },
      {
        solve: {
          title: 'Temperature and speed of life',
          prompt: 'A lizard’s metabolic rate is 5 units at 10 °C and doubles with each 10 °C rise (a Q10 of 2). What is its rate at 30 °C?',
          answer: 20,
          unit: 'units',
          hints: [
            'From 10 °C to 20 °C the rate doubles. From 20 °C to 30 °C it doubles again.',
            'Two doublings: 5 × 2 × 2.',
          ],
          solution: 'Going from 10 °C to 30 °C is two 10-degree steps. Each step doubles the rate: 5 × 2 = 10 at 20 °C, 10 × 2 = 20 at 30 °C.',
          after: 'That is why a cold lizard is slow. A mammal pays heavily in food to hold 37 °C, and in return can be active night or day.',
        },
      },
      { say: 'The thyroid sets your metabolic pace. The pituitary sends TSH, the thyroid releases its hormone, and once high, the hormone turns TSH down.' },
      { say: 'Stress adds a layer. Adrenaline acts in seconds: heart rate up, glucose released. Cortisol acts over hours; too much for too long does harm.' },
      {
        check: {
          ask: 'Thyroid hormone lowers the pituitary’s signal to the thyroid when it is high. What kind of loop is this?',
          replies: ['Positive feedback, as the rise reinforces itself', 'No loop; the thyroid acts on its own', 'Negative feedback, as the hormone cancels its own drive', 'A reflex arc through the spinal cord'],
          right: 2,
          why: 'The hormone, once high, turns down the signal that raises it. That is the thermostat pattern: the result of the output cancels the input.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does the body keep blood sugar steady after a big meal and after a long fast? Name the two hormones.',
          look: ['insulin', 'glucagon', 'liver', 'negative feedback', 'glucose'],
          model: 'After a meal, glucose rises and the pancreas releases insulin, which sends glucose into cells and the liver. In a fast, glucose falls and the pancreas releases glucagon, so the liver releases glucose. Each answer cancels the change, which is negative feedback.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Animal Physiology: nerves and muscles move you, heart and lungs feed you, gut and kidneys balance you, and feedback steadies it all.' },
    ],
    recap: [
      'Homeostasis holds the inside steady by negative feedback: the response cancels the change.',
      'The hypothalamus holds temperature near 37 °C with sweating, shivering and blood-vessel changes; a fever moves the set point.',
      'Insulin lowers blood glucose and glucagon raises it; a diabetic pattern stays high in a glucose tolerance test.',
      'Peptide hormones use surface receptors; steroid and thyroid hormones act inside. Positive feedback is rare and ends.',
    ],
    words: [
      { term: 'homeostasis', means: 'keeping the body’s inner conditions steady as outside conditions change' },
      { term: 'negative feedback', means: 'a loop in which the response cancels the change that started it' },
      { term: 'set point', means: 'the target value a feedback loop works to hold' },
      { term: 'hormone', means: 'a chemical released into the blood that changes how other cells behave' },
      { term: 'insulin', means: 'the hormone, from the pancreas, that lowers blood glucose' },
      { term: 'glucagon', means: 'the hormone, from the pancreas, that raises blood glucose by releasing glucose from the liver' },
      { term: 'positive feedback', means: 'a loop in which the change drives more of the same change, until an event finishes' },
    ],
    homework: {
      deed: 'Map one feedback loop in your own day',
      how: 'Pick a loop you can feel: warming up when you exercise, getting hungry, or thirst after salty food. Draw it as a box-and-arrow diagram with the sensor, the set point and the response, and label whether it is negative or positive feedback. Then write one sentence on what would happen if one arrow broke.',
    },
  },

  // ───────────────────────────────────────────── Unit 2 · Practice · Lesson 5
  {
    id: 'bio303-5',
    title: 'Practice: reading nerve and muscle records',
    minutes: 14,
    goals: [
      'Work out a nerve’s conduction speed from two latencies, and catch the usual slips',
      'Explain how a muscle grades its force by recruitment and summation',
      'Read a surface EMG and say what a bigger burst means',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the spike, the synapse and the sliding filaments. Now you read real records, the way a clinic or a lab does.',
        board: {
          title: 'BIO 303 · Lesson 5: Practice with nerve and muscle',
          lines: [
            'Conduction speed from two sites',
            'Stronger pulls: more units, faster firing',
            'Reading a surface EMG',
            'The mistakes people make, and how to catch them',
          ],
        },
      },
      {
        say: 'A worked example first. A leg nerve is shocked at the ankle and at the knee, 0.40 m apart. The twitch comes 4.0 ms and 12.0 ms later.',
        board: {
          title: 'Worked: a leg nerve’s speed',
          lines: [
            'Distance between the two sites: 0.40 m',
            'Latency difference: 12.0 − 4.0 = 8.0 ms',
            'Speed = 0.40 m ÷ 0.0080 s = 50 m/s',
            'Healthy leg nerves: roughly 40–60 m/s',
          ],
        },
      },
      { say: 'This unit has a rhythm: a worked example, then one you do, then one more on your own. Mistakes are part of it; we look at them on purpose.' },
      { say: 'The commonest mistake is dividing the distance by one latency alone. That time includes the synapse and the muscle, so the speed comes out too slow.' },
      { say: 'The second is units. Milliseconds must become seconds: 8.0 ms is 0.0080 s. Then hold the answer up to the healthy range. 5,000 m/s means a slip.' },
      {
        solve: {
          title: 'Your turn: the ulnar nerve',
          prompt: 'The ulnar nerve is shocked at the wrist and just below the elbow, 0.22 m apart. The twitch comes 3.0 ms after the wrist shock and 7.0 ms after the elbow shock. What is the conduction speed, in m/s?',
          answer: 55,
          unit: 'm/s',
          hints: [
            'Use the difference of the two latencies: 7.0 − 3.0 = 4.0 ms.',
            '4.0 ms is 0.0040 s. Speed = 0.22 m ÷ 0.0040 s.',
          ],
          solution: 'Difference = 7.0 − 3.0 = 4.0 ms = 0.0040 s. Speed = 0.22 m ÷ 0.0040 s = 55 m/s. That sits in the healthy range for an arm nerve.',
          after: 'Fifty-five. Estimate first next time: a fifth of a meter in four milliseconds is about fifty.',
        },
      },
      {
        check: {
          ask: 'A trainee divides 0.30 m by the elbow latency alone, 8.0 ms, and reports 37.5 m/s. What went wrong?',
          replies: ['Nothing: that is the right method', 'The latency includes synapse and muscle time; use the difference of two sites', 'He should have used centimeters', 'He should have multiplied, not divided'],
          right: 1,
          why: 'One latency includes the delay at the junction and in the muscle. Subtracting the wrist latency from the elbow latency leaves only the time on the nerve itself.',
        },
      },
      {
        say: 'Now force. Every spike is all or none, so how does a muscle pull gently or hard? Two ways: recruit more motor units, and fire each one faster.',
        board: {
          title: 'Grading a muscle’s force',
          lines: [
            'Motor unit: one motor neuron and the fibers it drives',
            'Recruitment: small units first, large ones last',
            'Summation: spikes close together add their twitches',
            'Tetanus: twitches fused into a smooth, strong pull',
            'Fine control: small units (eye, fingers)',
          ],
        },
      },
      { say: 'Small units join first. That is the size principle. Lifting a pencil uses a few small units; a heavy bag of flour brings in the big ones too.' },
      {
        lab: {
          title: 'A surface EMG on your own forearm',
          at: 0,
          intro: 'Come to the demonstration table. Two sticky electrodes go on your forearm, over the muscles that close your hand. The amplifier is isolated and safe.',
          steps: [
            {
              do: 'Rest your hand on the table',
              see: 'The trace is a thin, flat line with a little noise. Almost no motor units are firing.',
            },
            {
              do: 'Squeeze the grip gauge gently',
              see: 'Small, sparse spikes appear. The gauge reads about 5 kg.',
            },
            {
              do: 'Squeeze as hard as you can',
              ask: 'The trace becomes a tall, dense burst and the gauge reads 35 kg. What changed in your muscle?',
              replies: ['Each spike got taller because you tried harder', 'More motor units joined in, and each fired faster', 'The filaments got longer'],
              right: 1,
              why: 'Single spikes do not grow. The EMG gets taller and denser because more units are recruited and each fires more often, so their signals add up under the electrode.',
            },
            {
              do: 'Hold the hard squeeze for 60 seconds',
              see: 'The gauge sags from 35 kg to about 24 kg though you try just as hard. Your forearm burns.',
            },
            {
              do: 'Rest two minutes, then squeeze again',
              see: 'The gauge is back near 33 kg. The fatigue was mostly temporary.',
            },
          ],
          record: 'In your own words: why did the EMG burst get bigger when you squeezed harder?',
          after: 'Sports scientists and physical therapists use exactly this kind of recording to see which muscles work, and when.',
        },
      },
      { say: 'Notice the trace never grew taller spikes, only more of them, packed closer. That is the EMG telling you about recruitment and firing rate.' },
      { say: 'Fatigue like that is not simply running out of ATP. Phosphate builds up and less calcium is released inside the fiber. Rest, and force comes back.' },
      {
        solve: {
          title: 'When do twitches add up?',
          prompt: 'One twitch of a muscle fiber lasts 100 ms from start to finish. What is the lowest firing rate, in spikes per second, at which each new spike arrives before the last twitch is over?',
          answer: 10,
          unit: 'per second',
          hints: [
            'A twitch lasts 0.1 s. The next spike must come within 0.1 s.',
            'Spikes per second = 1 ÷ 0.1 s.',
          ],
          solution: 'A twitch lasts 100 ms = 0.1 s. To arrive before it ends, spikes must come at least every 0.1 s: 1 ÷ 0.1 = 10 per second. Faster than that, the twitches sum.',
          after: 'Ten a second. Motor neurons can fire many times that, which is how a pull becomes smooth.',
        },
      },
      { say: 'That is why a neuron firing fifty times a second gives a smooth, hard pull. The twitches never have time to relax, so they fuse.' },
      {
        check: {
          ask: 'In myasthenia gravis, antibodies block many ACh receptors. Nerve speed is normal, yet muscles weaken with repeated use. Why?',
          replies: ['The nerve is too slow', 'Myelin is missing', 'With fewer receptors, ACh often fails to fire the fiber, more so as release falls with use', 'Actin is shorter'],
          right: 2,
          why: 'The nerve conducts normally. At the junction there are fewer receptors, and ACh release drops a little with each repeated spike, so more and more fibers fail to fire.',
        },
      },
      {
        say: 'Last, check your own work. A habit of four questions catches most mistakes before anyone else sees them.',
        board: {
          title: 'Check your own answer',
          lines: [
            'Units: ms → s, cm → m, before you divide',
            'Used the difference of two latencies?',
            'Is it inside the healthy range?',
            'Estimate first: 0.2 m in 4 ms is about 50 m/s',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a muscle make both a gentle pull and a hard pull, when every spike is all or none?',
          look: ['motor unit', 'recruit', 'faster', 'summation', 'size'],
          model: 'It recruits more motor units, small ones first and big ones later, and it fires each unit faster so the twitches add up and fuse. The spikes never change size; their number does.',
        },
      },
      { pause: PAUSE },
      { say: 'Good practice. Next lesson, the heart and vessels by the numbers: blood pressure, flow and the ECG strip.' },
    ],
    recap: [
      'Conduction speed = distance between two sites ÷ the difference of their latencies, in seconds.',
      'A muscle grades force by recruiting more motor units, small first, and by firing each faster so twitches sum.',
      'A bigger, denser EMG burst means more units firing more often, not taller spikes.',
      'Check every answer: units, method, normal range and a rough estimate first.',
    ],
    words: [
      { term: 'latency', means: 'the delay between a stimulus and the response it causes' },
      { term: 'motor unit', means: 'one motor neuron and all the muscle fibers it controls' },
      { term: 'recruitment', means: 'bringing more motor units into action to raise force' },
      { term: 'size principle', means: 'the rule that small motor units are recruited before large ones' },
      { term: 'summation', means: 'twitches adding together when spikes come before the last twitch ends' },
      { term: 'tetanus (muscle)', means: 'a smooth, sustained contraction from twitches fused by rapid firing' },
      { term: 'electromyography (EMG)', means: 'recording the electrical activity of muscles, often from the skin' },
    ],
    homework: {
      deed: 'Log your own finger-tap fatigue and recovery',
      how: '1. Sit at a table and set a phone timer for 10 seconds.\n2. Tap one finger as fast as you can and count the taps (or record and count after). Do five rounds back to back with no rest, writing each count.\n3. Rest two minutes, then do one more round.\n4. Make a small table of the six counts and write two sentences: how much did the count fall, and how much came back after rest? Explain it with motor units and fatigue.\n5. Stop if anything hurts; this is a gentle test.',
    },
  },

  // ───────────────────────────────────────────── Unit 2 · Practice · Lesson 6
  {
    id: 'bio303-6',
    title: 'Practice: blood pressure, flow and the ECG',
    minutes: 14,
    goals: [
      'Work out mean arterial pressure from a cuff reading',
      'Explain why a small narrowing of a vessel cuts flow so much',
      'Read the heart rate and intervals off an ECG strip',
    ],
    steps: [
      {
        say: 'In lesson two you traced blood and multiplied rate by stroke volume. Today you read the numbers a nurse or a sports lab writes down.',
        board: {
          title: 'BIO 303 · Lesson 6: Pressure, flow and the ECG',
          lines: [
            'Mean arterial pressure from a cuff reading',
            'Flow, pressure and the radius of a vessel',
            'Reading rate and intervals off an ECG strip',
            'Mistakes, and checking your answer',
          ],
        },
      },
      {
        say: 'A cuff gives two numbers. The heart spends about two-thirds of each beat relaxing, so the mean pressure sits nearer the lower number.',
        board: {
          title: 'Mean arterial pressure (MAP)',
          lines: [
            'Cuff: systolic / diastolic, in mmHg',
            'MAP ≈ diastolic + (systolic − diastolic) ÷ 3',
            'Worked: 120/80 → 80 + 40 ÷ 3 ≈ 93 mmHg',
            'Organs need a MAP above about 65 mmHg',
          ],
        },
      },
      { say: 'Every number today comes from a real record: a cuff, a monitor, a strip of paper. You will learn to read them, and to doubt them.' },
      { say: 'The common slip is the plain average, which would give 100. That treats contraction and relaxation as equally long. At rest they are not.' },
      {
        solve: {
          title: 'Your turn: a MAP',
          prompt: 'A cuff reads 135/85 mmHg. Estimate the mean arterial pressure, in mmHg, to one decimal place.',
          answer: 101.7,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: [
            'The pulse pressure is 135 − 85 = 50 mmHg.',
            'MAP = 85 + 50 ÷ 3.',
          ],
          solution: 'Pulse pressure = 135 − 85 = 50. A third of it is 16.7. MAP ≈ 85 + 16.7 = 101.7 mmHg.',
          after: 'Right. It sits between the two numbers, nearer the lower one, as it should.',
        },
      },
      { say: 'Check it: 101.7 sits between 85 and 135, closer to 85. If yours came out at 110, you took the plain average.' },
      {
        say: 'Flow equals the pressure difference over resistance. And resistance climbs steeply as a vessel narrows: flow goes with the radius to the fourth power.',
        board: {
          title: 'Flow and the radius',
          lines: [
            'Flow = pressure difference ÷ resistance',
            'Resistance ∝ 1 ÷ radius⁴ (Poiseuille’s law)',
            'Halve the radius: flow falls to 1/16',
            'Arterioles widen and narrow to steer the blood',
          ],
        },
      },
      {
        check: {
          ask: 'A plaque halves the radius of an artery, and the pressure across it stays the same. What happens to flow through it?',
          replies: ['It halves', 'It falls to a quarter', 'It falls to one-sixteenth', 'It stays the same'],
          right: 2,
          why: 'Flow goes with radius to the fourth power: (1/2)⁴ = 1/16. That is why a narrowed artery starves the tissue past it so quickly.',
        },
      },
      { say: 'This is why small arteries, not the heart, decide where blood goes. Widen the vessels in a working muscle and its share of the flow jumps.' },
      {
        say: 'Now the ECG. Each beat leaves a P wave, a QRS complex and a T wave. Standard paper runs at 25 millimeters a second.',
        board: {
          title: 'Reading an ECG strip',
          lines: [
            'P: atria depolarize · QRS: ventricles · T: recovery',
            'At 25 mm/s: small box 0.04 s, large box 0.20 s',
            'Rate = 300 ÷ large boxes from one R to the next',
            'Normal PR 0.12–0.20 s · QRS under 0.12 s',
          ],
        },
      },
      { say: 'The flat stretch after the P wave is the pause at the AV node. It holds the beat back so the ventricles can fill before they fire.' },
      {
        lab: {
          title: 'Reading a strip from a volunteer',
          at: 0,
          intro: 'Come to the demonstration table. Priya has three electrodes on her wrists and ankle, and the monitor is printing a strip at 25 mm/s.',
          steps: [
            {
              do: 'Look along the strip',
              see: 'Every beat has a small P, a tall narrow QRS and a rounded T. The R waves are evenly spaced.',
            },
            {
              do: 'Count large boxes from R to R',
              ask: 'There are 4 large boxes between R waves. What is her heart rate?',
              replies: ['40 beats a minute', '75 beats a minute', '120 beats a minute'],
              right: 1,
              why: 'Rate = 300 ÷ 4 = 75. Each large box is 0.20 s, so 4 boxes is 0.80 s a beat, and 60 ÷ 0.80 = 75.',
            },
            {
              do: 'Measure the PR interval',
              ask: 'From the start of P to the start of QRS is 4 small boxes. Is that in the normal range?',
              replies: ['Yes: 0.16 s is within 0.12–0.20 s', 'No: it is far too long', 'No: it is far too short'],
              right: 0,
              why: 'Each small box is 0.04 s, so 4 boxes is 0.16 s, inside the normal 0.12–0.20 s.',
            },
            {
              do: 'Ask her to breathe in slowly, then out',
              see: 'The R waves bunch a little closer as she breathes in and spread as she breathes out.',
            },
          ],
          record: 'Write down how you got her heart rate from the strip, with the box size you used.',
          after: 'That rise and fall with breathing is sinus arrhythmia. In a young, healthy person it is normal.',
        },
      },
      { say: 'One caution. Reading a strip is a skill you can practice. Deciding what it means for a patient is the job of a trained clinician.' },
      {
        solve: {
          title: 'Rate from small boxes',
          prompt: 'On a strip printed at 25 mm/s, there are 15 small boxes from one R wave to the next. What is the heart rate, in beats per minute?',
          answer: 100,
          unit: 'beats/min',
          hints: [
            'Each small box is 0.04 s, so 15 boxes is 0.60 s.',
            'Beats per minute = 60 ÷ 0.60.',
          ],
          solution: '15 × 0.04 s = 0.60 s per beat. 60 ÷ 0.60 = 100 beats a minute. The shortcut gives the same: 1500 ÷ 15 = 100.',
          after: 'One hundred, the top of the usual resting range.',
        },
      },
      {
        check: {
          ask: 'A strip was printed at 50 mm/s, not 25. A student counts 4 large boxes R to R and writes 75. What is the true rate?',
          replies: ['37.5 beats a minute', '75 beats a minute', '150 beats a minute', '300 beats a minute'],
          right: 2,
          why: 'At 50 mm/s each large box is only 0.10 s, so 4 boxes is 0.40 s a beat: 60 ÷ 0.40 = 150. Always read the paper speed before any rate.',
        },
      },
      {
        say: 'Here is your check-yourself card for heart numbers. Keep it in your notebook for the rest of the class.',
        board: {
          title: 'Check your heart numbers',
          lines: [
            'Resting adult heart rate: usually 60–100',
            'MAP lies between the two cuff numbers',
            'Cardiac output at rest: about 4–8 L/min',
            'Paper speed and box size before any rate',
          ],
        },
      },
      {
        note: {
          prompt: 'Write today’s three formulas in your notebook and, beside each, the one mistake people make with it.',
          example: 'MAP = diastolic + (systolic − diastolic) ÷ 3. Mistake: taking the plain average.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we do the same for the lungs: how much air really reaches the alveoli, and how much oxygen the blood carries.' },
    ],
    recap: [
      'MAP ≈ diastolic + one-third of the pulse pressure; organs need about 65 mmHg or more.',
      'Flow goes with the fourth power of a vessel’s radius: halve it and flow falls to 1/16.',
      'On ECG paper at 25 mm/s, a large box is 0.20 s; rate = 300 ÷ large boxes R to R.',
      'Check the paper speed, the units and the normal range before trusting a number.',
    ],
    words: [
      { term: 'mean arterial pressure', means: 'the average pressure in the arteries over a whole beat, about diastolic plus a third of the pulse pressure' },
      { term: 'pulse pressure', means: 'systolic minus diastolic pressure' },
      { term: 'resistance (vascular)', means: 'how hard it is to push blood through a vessel; it rises steeply as the vessel narrows' },
      { term: 'ECG', means: 'electrocardiogram: a recording of the heart’s electrical activity from the skin' },
      { term: 'QRS complex', means: 'the large spike on an ECG made as the ventricles depolarize' },
      { term: 'PR interval', means: 'the time from the start of the P wave to the start of the QRS, normally 0.12–0.20 s' },
      { term: 'sinus arrhythmia', means: 'a normal speeding of the heart on breathing in and slowing on breathing out' },
    ],
    homework: {
      deed: 'Measure your pulse lying, sitting and standing, and work out a MAP',
      how: '1. Lie down for 5 minutes, then count your wrist pulse for 30 seconds and double it. Sit up and repeat after 2 minutes; then stand and repeat after 1 minute.\n2. If you can, use a free blood pressure machine at a pharmacy, or a home cuff, and note the reading. Work out the MAP with today’s formula.\n3. Write a short table and two sentences on how your heart rate changed with posture.\n4. This is practice, not a diagnosis. If a reading worries you, ask a doctor or pharmacist.',
      link: 'https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings',
    },
  },

  // ───────────────────────────────────────────── Unit 2 · Practice · Lesson 7
  {
    id: 'bio303-7',
    title: 'Practice: breathing and oxygen by the numbers',
    minutes: 14,
    goals: [
      'Work out minute and alveolar ventilation, and see what shallow breathing wastes',
      'Calculate how much oxygen a liter of blood carries',
      'Read a spirometry result and its FEV₁/FVC ratio',
    ],
    steps: [
      {
        say: 'In lesson two gas moved down its gradient and rode on hemoglobin. Today you put numbers on it, as a respiratory therapist does every shift.',
        board: {
          title: 'BIO 303 · Lesson 7: Breathing by the numbers',
          lines: [
            'Minute and alveolar ventilation',
            'Dead space: air that never reaches gas exchange',
            'The oxygen content of blood',
            'Spirometry: FEV₁ and FVC',
          ],
        },
      },
      {
        say: 'Not every breath reaches the alveoli. The windpipe and bronchi hold about 150 mL that is breathed in and out again unused. That is dead space.',
        board: {
          title: 'Ventilation',
          lines: [
            'Minute ventilation = tidal volume × breaths a minute',
            'Anatomic dead space: about 150 mL in an adult',
            'Alveolar ventilation = (tidal − dead space) × rate',
            'Worked: (500 − 150) × 12 = 4,200 mL/min',
          ],
        },
      },
      { say: 'Watch what fast, shallow breathing does. The dead space is the same every breath, so more of each small breath is wasted.' },
      {
        solve: {
          title: 'Your turn: fast and shallow',
          prompt: 'A frightened patient takes 24 breaths a minute of 250 mL each. Dead space is 150 mL. What is the alveolar ventilation, in mL per minute?',
          answer: 2400,
          unit: 'mL/min',
          hints: [
            'Fresh air reaching the alveoli each breath: 250 − 150 = 100 mL.',
            'Alveolar ventilation = 100 mL × 24 breaths a minute.',
          ],
          solution: 'Each breath: 250 − 150 = 100 mL reaches the alveoli. 100 × 24 = 2,400 mL/min. Minute ventilation is 250 × 24 = 6,000 mL/min, the same as at rest, yet the alveoli get barely half.',
          after: 'Six liters in and out, yet only 2.4 reach the alveoli. That is the trap of shallow breathing.',
        },
      },
      { say: 'Six liters a minute go in and out, yet more than half never meets the blood. Therapists coach slow, deep breaths for exactly this reason.' },
      {
        check: {
          ask: 'Two people both move 6 L of air a minute. One breathes 12 × 500 mL, the other 30 × 200 mL. Who gets more fresh air to the alveoli?',
          replies: ['The slow, deep breather', 'The fast, shallow breather', 'Both the same, since minute ventilation is equal'],
          right: 0,
          why: 'Deep: (500 − 150) × 12 = 4,200 mL/min. Shallow: (200 − 150) × 30 = 1,500 mL/min. Dead space eats a bigger share of each small breath.',
        },
      },
      { say: 'Oxygen crosses into the blood by diffusion: about 100 mmHg in the alveoli, about 40 in the blood arriving. Nothing pumps it; the gradient does.' },
      {
        say: 'How much does the blood then carry? Each gram of hemoglobin holds about 1.34 mL of oxygen when full. Dissolved oxygen adds very little.',
        board: {
          title: 'Oxygen content of arterial blood',
          lines: [
            'CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂',
            'Hb in g/dL · SaO₂ as a fraction · PaO₂ in mmHg',
            'Worked: 1.34 × 15 × 0.98 + 0.003 × 100',
            '= 19.7 + 0.3 ≈ 20 mL of O₂ per dL of blood',
          ],
        },
      },
      { say: 'A common mistake is to use 98 for the saturation, not 0.98. The answer comes out a hundred times too big. Check: a normal value is about 20.' },
      {
        solve: {
          title: 'Oxygen content in anemia',
          prompt: 'A patient with anemia has hemoglobin 9 g/dL, saturation 98% and PaO₂ 100 mmHg. Using CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂, what is the oxygen content, in mL per dL? One decimal.',
          answer: 12.1,
          tolerance: 0.1,
          unit: 'mL/dL',
          hints: [
            'Use the saturation as a fraction: 0.98.',
            '1.34 × 9 × 0.98 = 11.82; add 0.003 × 100 = 0.3.',
          ],
          solution: '1.34 × 9 × 0.98 = 11.82 mL/dL on hemoglobin. Dissolved: 0.003 × 100 = 0.30. Total ≈ 12.1 mL/dL, about 60% of normal, though the saturation is perfect.',
          after: 'About twelve. The saturation looks perfect, but the blood carries far less.',
        },
      },
      {
        check: {
          ask: 'The anemic patient’s pulse oximeter reads 98%. What does that tell you about oxygen delivery?',
          replies: ['Delivery is normal, since saturation is normal', 'The hemoglobin is full, but there is too little of it, so content is low', 'The oximeter must be broken'],
          right: 1,
          why: 'Saturation is the share of hemoglobin that is loaded, not the amount of hemoglobin. With little hemoglobin, full saturation still means low oxygen content.',
        },
      },
      { say: 'The dissolved part matters only at very high pressures, as in a hyperbaric chamber. Day to day, hemoglobin is nearly the whole story.' },
      {
        say: 'Now the lungs as a pump. A spirometer measures how much air you can blow out, and how fast.',
        board: {
          title: 'Spirometry',
          lines: [
            'FVC: all the air out, as hard as you can, after a full breath',
            'FEV₁: how much of it leaves in the first second',
            'FEV₁/FVC: normal about 0.75–0.85 in young adults',
            'Below 0.70 suggests narrowed airways',
          ],
        },
      },
      { say: 'A good test needs a real effort. Breathe all the way in, then blast the air out and keep pushing for at least six seconds.' },
      {
        lab: {
          title: 'Blowing into the spirometer',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a fresh mouthpiece on the spirometer and has blown three good efforts. The best is on the screen.',
          steps: [
            {
              do: 'Read her best effort',
              see: 'FVC 4.5 L. FEV₁ 3.6 L. The curve rises steeply and flattens by about three seconds.',
            },
            {
              do: 'Work out her ratio',
              ask: 'What is her FEV₁/FVC, and what does it suggest?',
              replies: ['0.80: normal airflow', '1.25: too much air', '0.53: blocked airways'],
              right: 0,
              why: '3.6 ÷ 4.5 = 0.80, in the normal range. Most of her air leaves in the first second.',
            },
            {
              do: 'Open the teaching record of a patient with asthma',
              see: 'FVC 4.0 L, FEV₁ 2.1 L. The curve climbs slowly and keeps creeping up for several seconds.',
            },
            {
              do: 'Read the second test, after a reliever inhaler',
              ask: 'FEV₁ rose to 3.0 L and FVC stayed 4.0 L. What does the change show?',
              replies: ['The narrowing is partly reversible, as is typical of asthma', 'Nothing has changed', 'The lungs got bigger'],
              right: 0,
              why: 'The ratio went from 0.53 to 0.75. Airways that open with a reliever point to reversible narrowing, which is typical of asthma. The diagnosis is still a doctor’s.',
            },
          ],
          record: 'In your notebook: what is the difference between FEV₁ and FVC, in your own words?',
          after: 'Clinics around the world run this test every day. A good effort needs coaching: a full breath in, then blast it out and keep going.',
        },
      },
      { say: 'A ratio below 0.70 suggests the airways are narrowed, as in asthma or COPD. The number guides a doctor; it does not make the diagnosis.' },
      {
        explain: {
          ask: 'In your own words: why can a person with anemia have a normal pulse oximeter reading and still be short of oxygen?',
          look: ['saturation', 'hemoglobin', 'content', 'fraction', 'carry'],
          model: 'The oximeter measures the fraction of hemoglobin that is loaded with oxygen. In anemia there is less hemoglobin, so even when it is all loaded the blood carries less oxygen per liter.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last practice lesson: kidneys and glucose, with the numbers a lab report shows, and your own checklist for every answer.' },
    ],
    recap: [
      'Alveolar ventilation = (tidal volume − dead space) × rate; shallow breathing wastes more on dead space.',
      'Oxygen content ≈ 1.34 × Hb × saturation (a fraction) + 0.003 × PaO₂; normal is about 20 mL/dL.',
      'A normal saturation can hide low oxygen content when hemoglobin is low.',
      'Spirometry: FEV₁/FVC normal about 0.75–0.85; below 0.70 suggests narrowed airways.',
    ],
    words: [
      { term: 'tidal volume', means: 'the air moved in one ordinary breath, about 500 mL at rest' },
      { term: 'dead space', means: 'air in the airways that never reaches the alveoli for gas exchange' },
      { term: 'alveolar ventilation', means: 'fresh air reaching the alveoli each minute' },
      { term: 'oxygen content', means: 'the total oxygen in a volume of blood, mostly carried on hemoglobin' },
      { term: 'spirometry', means: 'a breathing test that measures how much air is blown out, and how fast' },
      { term: 'FEV₁', means: 'forced expiratory volume in one second' },
      { term: 'FVC', means: 'forced vital capacity: all the air blown out after a full breath in' },
    ],
    homework: {
      deed: 'Count your breathing at rest and after stairs, and work it out',
      how: '1. Sit quietly for 5 minutes. Have a friend count your breaths for one minute without telling you when they start (or record a video and count later). Repeat once.\n2. Walk up and down a flight of stairs at your usual pace and count again at once.\n3. Taking 500 mL as your resting tidal volume and 150 mL as dead space, work out your resting minute and alveolar ventilation.\n4. Write two sentences on how your rate changed and why.',
    },
  },

  // ───────────────────────────────────────────── Unit 2 · Practice · Lesson 8
  {
    id: 'bio303-8',
    title: 'Practice: kidney and glucose numbers',
    minutes: 14,
    goals: [
      'Calculate a clearance and use it to estimate kidney filtration',
      'Explain when glucose appears in urine, and read a dipstick',
      'Use a checklist to catch your own mistakes before they count',
    ],
    steps: [
      {
        say: 'Last practice lesson. In lesson three you followed filtrate down the nephron; in four, insulin and glucagon. Now, the numbers a lab report shows.',
        board: {
          title: 'BIO 303 · Lesson 8: Kidney and glucose numbers',
          lines: [
            'Clearance: how much plasma is cleaned a minute',
            'Creatinine clearance ≈ filtration rate (GFR)',
            'Glucose in the urine: the renal threshold',
            'Fluid balance, and a checklist for every answer',
          ],
        },
      },
      {
        say: 'Clearance asks: how many milliliters of plasma does the kidney fully clear of a substance each minute? Three measurements give it.',
        board: {
          title: 'Clearance',
          lines: [
            'C = (U × V) ÷ P',
            'U: urine concentration · P: plasma concentration',
            'V: urine flow, in mL per minute',
            'Worked: (120 mg/dL × 1.0 mL/min) ÷ 1.0 mg/dL = 120',
            'Healthy young adult GFR: roughly 90–120 mL/min',
          ],
        },
      },
      { say: 'Creatinine comes from muscle at a steady rate. It is filtered and barely reabsorbed, so its clearance is close to the GFR, a little above it.' },
      { say: 'The usual slip is urine flow. A 24-hour jug gives liters a day. Convert: 1,440 mL a day is 1,440 ÷ 1,440 minutes, or 1.0 mL a minute.' },
      {
        solve: {
          title: 'Your turn: a creatinine clearance',
          prompt: 'A 24-hour urine collection is 1,440 mL with creatinine 90 mg/dL. Plasma creatinine is 1.5 mg/dL. What is the creatinine clearance, in mL/min?',
          answer: 60,
          unit: 'mL/min',
          hints: [
            'There are 1,440 minutes in a day, so V = 1,440 ÷ 1,440 = 1.0 mL/min.',
            'C = (90 × 1.0) ÷ 1.5.',
          ],
          solution: 'V = 1,440 mL ÷ 1,440 min = 1.0 mL/min. C = (90 × 1.0) ÷ 1.5 = 60 mL/min. Plasma and urine are both in mg/dL, so those units cancel.',
          after: 'Sixty, below the healthy range for a young adult. A doctor would repeat it and watch the trend.',
        },
      },
      { say: 'Check it: 60 is a number a body can produce, just under a young adult’s normal. A doctor would ask about age and muscle, and watch the trend.' },
      {
        check: {
          ask: 'A student uses the same numbers but V = 1,440 (mL a day) and reports 86,400 mL/min. What should have warned her?',
          replies: ['Nothing: big numbers are normal for kidneys', 'It is far beyond any real GFR; the units of V were not converted', 'She should have used liters for U'],
          right: 1,
          why: 'Healthy filtration is about 90–120 mL/min. An answer hundreds of times larger is a unit slip: V must be in mL per minute to give mL per minute.',
        },
      },
      {
        say: 'Glucose next. The kidney takes back all filtered glucose, up to a limit. Past that limit, glucose spills into the urine and pulls water with it.',
        board: {
          title: 'Glucose in the urine',
          lines: [
            'Filtered glucose is all reabsorbed, up to a limit',
            'Renal threshold: blood glucose about 180 mg/dL',
            'Above it, glucose spills into the urine',
            'It drags water along: thirst and frequent urination',
          ],
        },
      },
      { say: 'That is why untreated diabetes brings thirst. Sugar in the urine carries water out with it, and the body runs short.' },
      {
        lab: {
          title: 'Dipstick urinalysis',
          at: 0,
          intro: 'Gloves on, and come to the demonstration table. These are three made-up teaching samples, not anyone’s urine. Dip, wait, read against the chart.',
          steps: [
            {
              do: 'Dip a strip in sample A and wait 30 seconds',
              see: 'The glucose pad stays its first color. Matched against the chart: negative. Specific gravity reads 1.015.',
            },
            {
              do: 'Dip a strip in sample B',
              see: 'The glucose pad turns brown. The chart reads about 1,000 mg/dL of glucose. Specific gravity 1.025.',
            },
            {
              do: 'Match a blood result to a sample',
              ask: 'One sample came with a blood glucose of 320 mg/dL. Which one?',
              replies: ['Sample A', 'Sample B'],
              right: 1,
              why: 'At 320 mg/dL the blood is well over the renal threshold of about 180, so glucose spills into the urine. Sample B has glucose; A has none.',
            },
            {
              do: 'Dip a strip in sample C',
              ask: 'No glucose, and specific gravity 1.030, very concentrated. Which hormone is most likely high?',
              replies: ['ADH, holding water back', 'Insulin', 'Glucagon'],
              right: 0,
              why: 'Concentrated urine means the collecting ducts are reclaiming water, which is ADH at work, as in a person who is short of water.',
            },
          ],
          record: 'Write down the reading for each sample and what each one suggests, in one line each.',
          after: 'A dipstick is a quick screen. A positive result is confirmed with a proper lab test before anyone acts on it.',
        },
      },
      { say: 'That last sample was lesson three’s ADH, seen on a strip. The body’s systems keep turning up in each other’s numbers.' },
      { say: 'Fluid balance adds up the day. An adult loses about 2.5 liters in urine, sweat, breath and stool. In hospital, under 0.5 mL per kg per hour is low.' },
      {
        solve: {
          title: 'Minimum urine output',
          prompt: 'A hospital uses 0.5 mL per kg per hour as the lowest acceptable urine output. A patient weighs 70 kg. What is the least urine, in mL, you would expect over an 8-hour shift?',
          answer: 280,
          unit: 'mL',
          hints: [
            'Per hour: 0.5 × 70 = 35 mL.',
            'Over 8 hours: 35 × 8.',
          ],
          solution: '0.5 mL/kg/h × 70 kg = 35 mL an hour. × 8 hours = 280 mL. Less than that over the shift would be reported to the nurse in charge or doctor.',
          after: 'Two hundred eighty. Nurses watch this number closely in very sick patients.',
        },
      },
      { say: 'Notice the units again: milliliters, per kilogram, per hour. Leave one out and the number means nothing.' },
      {
        check: {
          ask: 'After a meal your blood glucose reaches 140 mg/dL. A urine dipstick is negative for glucose. Why?',
          replies: ['The dipstick is faulty', '140 is below the renal threshold, so the kidney takes it all back', 'Glucose is never filtered'],
          right: 1,
          why: 'Glucose is filtered, but the tubules reclaim all of it until blood levels pass about 180 mg/dL. At 140 none is left in the urine.',
        },
      },
      {
        say: 'You have practiced four lessons of numbers. Here is the checklist professionals use, in one form or another, before they trust an answer.',
        board: {
          title: 'Checklist: before you trust an answer',
          lines: [
            'Estimate first, in round numbers',
            'Write every unit, and convert before you divide',
            'Compare the answer with the normal range',
            'Ask: could a real body do this?',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your own four-line checklist for physiology numbers, using one mistake you made in this unit as an example.',
          example: '1. Units first: I once used mL a day for V. 2. Estimate. 3. Normal range. 4. Could a body do it?',
        },
      },
      { pause: PAUSE },
      { say: 'Practice is done. Next unit, physiology on the job: a sports lab, a hospital lab, a vet clinic and a research lab.' },
    ],
    recap: [
      'Clearance C = (U × V) ÷ P, with V in mL per minute; creatinine clearance approximates GFR, about 90–120 mL/min.',
      'Glucose appears in urine when blood glucose passes the renal threshold, about 180 mg/dL.',
      'Concentrated urine with high specific gravity points to ADH holding water back.',
      'Before trusting a number: estimate, write units, compare with the normal range, ask if a body could do it.',
    ],
    words: [
      { term: 'clearance', means: 'the volume of plasma cleared of a substance by the kidneys each minute' },
      { term: 'GFR', means: 'glomerular filtration rate: how much plasma the kidneys filter each minute' },
      { term: 'creatinine', means: 'a waste product of muscle, used to estimate kidney filtration' },
      { term: 'renal threshold', means: 'the blood level above which a substance spills into the urine' },
      { term: 'specific gravity', means: 'how dense urine is compared with water; a measure of how concentrated it is' },
      { term: 'fluid balance', means: 'the day’s water in against water out' },
    ],
    homework: {
      deed: 'Keep a one-day fluid log and read it like a nurse',
      how: '1. For one day, write down every drink with its rough volume (a mug is about 250 mL), and the times you urinate with the color against a simple chart (pale straw to dark amber).\n2. Total your intake and note how many times you went and what colors.\n3. Write three sentences: was your intake near what you lose (about 2.5 L, counting water in food)? When was your urine darkest, and what does ADH have to do with it?\n4. No need to measure urine volume. This is for learning, not a health check.',
    },
  },

  // ───────────────────────────────────────────── Unit 3 · On the Job · Lesson 9
  {
    id: 'bio303-9',
    title: 'On the job: the exercise physiology lab',
    minutes: 14,
    goals: [
      'Screen a client and run a fitness test within its safety rules',
      'Use the Fick equation and METs to read a VO₂max result',
      'Write a client a plain report of what the test means',
    ],
    steps: [
      {
        say: 'Unit three is physiology at work. Today you are an exercise physiologist in a university performance lab, and a client is on her way in.',
        board: {
          title: 'BIO 303 · Lesson 9: The exercise physiology lab',
          lines: [
            'The case: a client wants a fitness test',
            'Screening first: the PAR-Q+',
            'VO₂max, METs and the Fick equation',
            'Telling the client what it means',
          ],
        },
      },
      { say: 'Your client is Dana, 45, training for her first half marathon. She wants to know how fit she is, and how hard to train.' },
      { say: 'Screening comes first. Dana fills in the PAR-Q+, a standard health questionnaire. A yes on the heart questions means a doctor’s clearance first.' },
      {
        check: {
          ask: 'On the PAR-Q+, Dana ticks yes: she gets chest tightness climbing stairs. What do you do?',
          replies: ['Test her anyway, but go easy', 'Postpone the test until a doctor has cleared her', 'Skip the treadmill and do a step test instead'],
          right: 1,
          why: 'Chest symptoms on exertion can mean heart disease. Screening exists for exactly this: she sees a doctor before any maximal test, whatever its form.',
        },
      },
      { say: 'Say she ticks no to everything and signs the consent form. She has had the test explained, and she knows she can stop at any moment.' },
      {
        say: 'The test is a ramp. Every minute the treadmill speeds up or tilts, until she can go no further. A mask sends her breath to a metabolic cart.',
        board: {
          title: 'The VO₂max test',
          lines: [
            'Treadmill ramp: speed or grade up each minute',
            'Mask to a metabolic cart: O₂ in, CO₂ out',
            'Heart rate monitor, and RPE on the Borg 6–20 scale',
            'Stop: chest pain, dizziness, or the client asks',
          ],
        },
      },
      { say: 'RPE is her own rating of effort, from 6, no effort, to 20, the hardest. At a true maximum most people rate 17 or more.' },
      {
        say: 'Where does the oxygen go? The Fick equation, from lesson two’s pump and lesson seven’s oxygen content, says it in one line.',
        board: {
          title: 'Fick: oxygen used = delivered − returned',
          lines: [
            'VO₂ = cardiac output × (arterial − venous O₂)',
            'Rest: 5 L/min × 50 mL O₂ per L = 250 mL/min',
            'At max: far more output, more O₂ pulled out',
            '1 MET = 3.5 mL O₂ per kg per min, the resting rate',
          ],
        },
      },
      { say: 'VO₂max, the top rate of oxygen use, is limited mostly by the heart’s output. That is why training’s big change is a larger stroke volume.' },
      {
        solve: {
          title: 'Dana’s VO₂max per kilogram',
          prompt: 'The metabolic cart shows Dana’s highest oxygen use was 3.15 liters a minute. She weighs 70 kg. What is her VO₂max in mL per kg per minute?',
          answer: 45,
          unit: 'mL/kg/min',
          hints: [
            'Turn liters into milliliters: 3.15 L = 3,150 mL.',
            '3,150 mL/min ÷ 70 kg.',
          ],
          solution: '3.15 L/min = 3,150 mL/min. 3,150 ÷ 70 = 45 mL/kg/min. Dividing by body mass lets you compare people of different sizes.',
          after: 'Forty-five. Next, put it in METs, which is how exercise is often prescribed.',
        },
      },
      {
        solve: {
          title: 'Her peak in METs',
          prompt: 'One MET is 3.5 mL O₂ per kg per minute. Dana’s VO₂max is 45 mL/kg/min. What is her peak capacity in METs? One decimal.',
          answer: 12.9,
          tolerance: 0.1,
          unit: 'METs',
          hints: [
            'METs = VO₂ ÷ 3.5.',
            '45 ÷ 3.5 = ?',
          ],
          solution: '45 ÷ 3.5 = 12.86, about 12.9 METs. She can briefly work at nearly thirteen times her resting rate of oxygen use.',
          after: 'Nearly thirteen METs. Easy running for her sits well below that.',
        },
      },
      { say: 'Then compare with published norms by age and sex. On the ACSM tables, 45 is well above average for a woman in her forties.' },
      { say: 'Her heart rate zones come from her measured maximum, not 220 minus age. That formula can be off by ten beats or more either way.' },
      {
        check: {
          ask: 'Dana reached a measured maximum heart rate of 182. The 220 − age formula gives 175. Which should you build her training zones from?',
          replies: ['175, because the formula is the standard', '182, because it was measured on her', 'The average of the two, 178.5'],
          right: 1,
          why: 'A measured maximum beats any estimate. Age formulas describe groups, and a single person can sit well above or below them.',
        },
      },
      {
        say: 'Last comes the report. Her results are health information: store them securely, share them only with her permission, and write plainly.',
        board: {
          title: 'The report to the client',
          lines: [
            'Her result, with units, in one line',
            'What it means, against people her age',
            'Training zones from her measured maximum',
            'When to retest: about 8–12 weeks',
          ],
        },
      },
      {
        code: {
          title: 'Email Dana her results',
          kind: 'write',
          prompt: 'Write Dana a short email of her results: her VO₂max of 45, what it means for her age, her zones from her measured maximum heart rate of 182, and when to retest. Plain words, no jargon she cannot follow.',
          starter: '',
          tests: [
            { name: 'About 70–170 words', words: [70, 170] },
            { name: 'Four sentences or more', sentences: [4, null] },
            { name: 'Gives her number, 45', uses: '\\b45\\b' },
            { name: 'Mentions her heart rate', uses: 'heart rate', flags: 'i' },
            { name: 'Says when to test again', uses: 'retest|re-test|test again|test you again', flags: 'i' },
          ],
          hints: [
            'Start with her number and what it means: "Your VO₂max was 45 mL/kg/min, well above average for women your age."',
            'Then her zones (from her measured maximum of 182), one line of advice, and when to retest, in about ten weeks.',
          ],
          solution: 'Hi Dana,\n\nThank you for coming in today. Your VO₂max was 45 mL/kg/min, which is well above average for women your age and a strong base for half marathon training.\n\nYour measured maximum heart rate was 182 beats a minute. I have attached training zones built from that number rather than from an age formula, so they fit you. Most of your weekly running should sit in the easy zone.\n\nWe suggest you retest in about ten weeks to see how your training is working. If you ever feel chest pain or dizziness while running, stop and see your doctor.\n\nBest wishes,\nSam, Performance Lab',
          review: 'Look for her number with its meaning in plain words, zones tied to her measured maximum, a retest date, and a safety line. Friendly, short and without jargon.',
          after: 'Clear and kind. A client who understands her result is a client who trains well.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does endurance training raise VO₂max mostly through the heart?',
          look: ['stroke volume', 'cardiac output', 'Fick', 'oxygen', 'delivery'],
          model: 'By the Fick equation, oxygen use is cardiac output times the oxygen extracted. Training enlarges the heart’s stroke volume, so more blood, and so more oxygen, reaches the muscles each minute.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a hospital night shift: the clinical lab, a blood panel, and a value that cannot wait.' },
    ],
    recap: [
      'Screen first with the PAR-Q+; symptoms like chest tightness mean a doctor’s clearance before testing.',
      'Fick: VO₂ = cardiac output × the oxygen extracted; 1 MET = 3.5 mL O₂/kg/min.',
      'Set training zones from a measured maximum heart rate, not 220 − age.',
      'Report plainly: the number, what it means, what to do, when to retest; keep it private.',
    ],
    words: [
      { term: 'VO₂max', means: 'the highest rate at which the body can take in and use oxygen' },
      { term: 'MET', means: 'metabolic equivalent: 3.5 mL O₂ per kg per minute, about the resting rate' },
      { term: 'Fick equation', means: 'oxygen use = cardiac output × (arterial − venous oxygen content)' },
      { term: 'PAR-Q+', means: 'a standard questionnaire that screens people before exercise testing or training' },
      { term: 'RPE', means: 'rating of perceived exertion: a person’s own score of how hard they are working (Borg 6–20)' },
      { term: 'metabolic cart', means: 'the machine that measures oxygen used and carbon dioxide made, breath by breath' },
    ],
    homework: {
      deed: 'Fill in the PAR-Q+ and find your own MET levels for a day',
      how: '1. Open the PAR-Q+ (link below) and fill it in for yourself. Keep the result private; if it says to see a doctor before more activity, do that.\n2. Look up the MET value of three activities you did today in the Compendium of Physical Activities (search the name; it is free online).\n3. Make a small table: activity, minutes, METs, MET-minutes (METs × minutes). Add them up.\n4. Write one sentence: how does your total compare with the common guide of at least 500 MET-minutes a week?',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────── Unit 3 · On the Job · Lesson 10
  {
    id: 'bio303-10',
    title: 'On the job: the clinical lab and a blood panel',
    minutes: 14,
    goals: [
      'Read a basic metabolic panel against its reference ranges',
      'Run a glucose assay from a standard and check it with quality control',
      'Handle a critical value and a bad sample the way the rules require',
    ],
    steps: [
      {
        say: 'Today you are a clinical laboratory scientist on a hospital night shift. A blood sample arrives from the emergency room, marked urgent.',
        board: {
          title: 'BIO 303 · Lesson 10: The clinical lab',
          lines: [
            'The case: a basic metabolic panel, ordered urgent',
            'Reference ranges, and what each test reads',
            'A glucose assay and quality control',
            'Critical values: call, read back, record',
          ],
        },
      },
      {
        say: 'The order is a BMP, a basic metabolic panel. Every test on it reads a system you already know from unit one.',
        board: {
          title: 'A basic metabolic panel (typical adult)',
          lines: [
            'Sodium 135–145 mmol/L · Potassium 3.5–5.0',
            'Glucose, fasting 70–99 mg/dL',
            'BUN 7–20 mg/dL · Creatinine about 0.6–1.3',
            'Ranges differ a little by lab: use your lab’s own',
          ],
        },
      },
      { say: 'Sodium follows water balance, so ADH shows up here. Creatinine reads the kidney’s filtering. Glucose reads insulin’s loop.' },
      { say: 'Potassium sets the resting voltage of every nerve and heart cell, your lesson one battery. Too high or too low, and the heart’s rhythm can fail.' },
      { say: 'Before any patient is run, quality control. Controls are samples of known value. If a control reads far off, nothing goes out.' },
      {
        say: 'Each control has a mean and a standard deviation from many past runs. The rules for judging it are named for James Westgard.',
        board: {
          title: 'Quality control',
          lines: [
            'Controls: samples of known value, run each shift',
            'Mean and SD from many past runs',
            'A control 3 SD off: reject the run (Westgard 1-3s)',
            'Find the fault, rerun controls, then the patients',
          ],
        },
      },
      {
        solve: {
          title: 'Is the control in?',
          prompt: 'Tonight’s glucose control should read 100 mg/dL, with a standard deviation of 4 mg/dL. It reads 112 mg/dL. How many standard deviations is it from its mean?',
          answer: 3,
          unit: 'SD',
          hints: [
            'How far off is it? 112 − 100 = 12 mg/dL.',
            'Divide by the SD: 12 ÷ 4.',
          ],
          solution: '(112 − 100) ÷ 4 = 3 SD above the mean. By the 1-3s rule the run is rejected: no patient glucose goes out until the fault is found and the controls pass.',
          after: 'Three. That run stops here.',
        },
      },
      {
        check: {
          ask: 'The control is 3 SD high, and the urgent sample is waiting. What do you do?',
          replies: ['Report the patient anyway, since it is urgent', 'Subtract 12 from the patient’s result', 'Hold patient results, fix the fault, rerun controls, then the patient'],
          right: 2,
          why: 'A failed control means every result on that run may be wrong. You fix the cause (often a reagent or calibration), pass the controls, and only then report.',
        },
      },
      { say: 'Say the fault was an old reagent. You change it and the controls pass. Now the glucose assay itself, on the spectrometer.' },
      { say: 'The reaction makes a color whose depth follows the glucose. Absorbance rises in a straight line with concentration: the Beer–Lambert law.' },
      {
        lab: {
          title: 'A glucose assay on the spectrometer',
          at: 2,
          intro: 'Come to the spectrometer. The tubes have had the enzyme reagent and ten minutes to color. We read each at the same wavelength.',
          steps: [
            {
              do: 'Read the blank (reagent only)',
              see: 'Absorbance 0.000. The blank sets zero, so the reagent’s own color is not counted.',
            },
            {
              do: 'Read the 100 mg/dL standard',
              see: 'Absorbance 0.250.',
            },
            {
              do: 'Read the 200 mg/dL standard',
              ask: 'It reads 0.500. What does that tell you?',
              replies: ['The response is a straight line: double the glucose, double the absorbance', 'The machine is broken', 'The second standard is too weak'],
              right: 0,
              why: 'Doubling the concentration doubled the absorbance, as the Beer–Lambert law says. The line through zero can be used to read unknowns.',
            },
            {
              do: 'Read the patient’s tube',
              ask: 'It reads 0.620. What is the patient’s glucose?',
              replies: ['62 mg/dL', '148 mg/dL', '248 mg/dL'],
              right: 2,
              why: '0.250 is 100 mg/dL, so each 0.0025 is 1 mg/dL: 0.620 ÷ 0.0025 = 248 mg/dL. That is high, and goes to the clinician.',
            },
          ],
          record: 'Write how you turned the patient’s absorbance into a concentration, in one or two lines.',
          after: 'Big analyzers do this hundreds of times an hour, but the principle is the one you just used by hand.',
        },
      },
      {
        solve: {
          title: 'Reading an unknown from a standard',
          prompt: 'A 100 mg/dL glucose standard reads absorbance 0.300 after the blank is zeroed. A second patient’s tube reads 0.210. Assuming a straight line through zero, what is that patient’s glucose, in mg/dL?',
          answer: 70,
          unit: 'mg/dL',
          hints: [
            'The patient’s absorbance is 0.210 ÷ 0.300 of the standard’s.',
            '0.210 ÷ 0.300 = 0.70; × 100 mg/dL.',
          ],
          solution: '0.210 ÷ 0.300 = 0.70, so the glucose is 0.70 × 100 = 70 mg/dL, at the bottom of the fasting range.',
          after: 'Seventy. Low-normal; worth noting if the patient is drowsy.',
        },
      },
      { say: 'Now the potassium comes back at 6.8 mmol/L. That is a critical value: a result that may threaten life now. But first, look at the tube.' },
      {
        check: {
          ask: 'The tube with K⁺ 6.8 is pink: the red cells have burst (hemolysis). What is the right move?',
          replies: ['Report 6.8 as it stands', 'Flag the sample as hemolyzed and call for a fresh draw, per policy', 'Throw the tube away and say nothing'],
          right: 1,
          why: 'Red cells are full of potassium, so burst cells raise the reading falsely. The lab flags the sample, tells the care team, and asks for a new draw instead of reporting a false alarm.',
        },
      },
      {
        say: 'If a clean sample confirms it, you call the clinician at once. In the U.S., labs work under CLIA rules, which require prompt notice of such values.',
        board: {
          title: 'A critical value call',
          lines: [
            'Phone the responsible nurse or doctor at once',
            'Two patient IDs (name, birth date), test, value',
            'They read the value back to you',
            'Record who, when, and the read-back',
          ],
        },
      },
      { say: 'You do not diagnose. You report accurate results and sample problems. Results are private health information, protected in the U.S. by HIPAA.' },
      {
        note: {
          prompt: 'Write the steps of a critical value call as a short checklist you could tape to the bench.',
          example: '1. Check the sample is good. 2. Call the clinician now. 3. Two patient IDs, test, value. 4. Read-back. 5. Record who and when.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a clinic where the patients cannot tell you where it hurts: a veterinary practice.' },
    ],
    recap: [
      'A basic metabolic panel reads water balance (sodium), the heart’s battery (potassium), the kidney (creatinine) and insulin’s loop (glucose).',
      'Run controls first; a control 3 SD from its mean rejects the run until the fault is fixed.',
      'Beer–Lambert: absorbance is proportional to concentration, so a standard and a blank let you read an unknown.',
      'A critical value is called at once and read back; a hemolyzed sample is flagged and redrawn, not reported.',
    ],
    words: [
      { term: 'basic metabolic panel', means: 'a common blood test of sodium, potassium, chloride, bicarbonate, BUN, creatinine, glucose and calcium' },
      { term: 'reference range', means: 'the span of results found in most healthy people, set by each lab' },
      { term: 'quality control', means: 'running samples of known value to prove a test is working before reporting patients' },
      { term: 'standard', means: 'a sample of known concentration used to calibrate a measurement' },
      { term: 'Beer–Lambert law', means: 'absorbance of light is proportional to the concentration of what absorbs it' },
      { term: 'critical value', means: 'a result so far out of range it may threaten life and must be reported at once' },
      { term: 'hemolysis', means: 'bursting of red blood cells, which spills their contents and can falsely raise potassium' },
    ],
    homework: {
      deed: 'Read a real lab report form and explain it in plain words',
      how: '1. Find a sample basic metabolic panel report (search "basic metabolic panel MedlinePlus"; the page explains each test), or use one of your own past results if you have one.\n2. For each of the eight tests, write one line: what it measures and which body system it reads.\n3. Circle any value outside its range on the sample and write what system you would think about. Do not diagnose yourself or anyone; real results are read with a doctor.\n4. Keep the page in your notebook.',
      link: 'https://medlineplus.gov/lab-tests/basic-metabolic-panel-bmp/',
    },
  },

  // ───────────────────────────────────────────── Unit 3 · On the Job · Lesson 11
  {
    id: 'bio303-11',
    title: 'On the job: the veterinary clinic',
    minutes: 13,
    goals: [
      'Compare an animal’s vital signs with its own species’ normal range',
      'Explain how body size sets metabolic rate and heart rate',
      'Work out a dose by weight and have it checked, as a technician does',
    ],
    steps: [
      {
        say: 'Today you are a veterinary technician at a small-animal clinic. The same organs, the same physiology, but each species is set to its own numbers.',
        board: {
          title: 'BIO 303 · Lesson 11: Physiology at the vet clinic',
          lines: [
            'The case: a dog and a cat at intake',
            'Normal vital signs differ by species',
            'Body size and metabolic rate',
            'Doses by weight, checked twice',
          ],
        },
      },
      { say: 'First is Biscuit, a 25 kg dog in for a checkup, then Pepper, a 4 kg cat with a sore paw. At intake: weight, temperature, heart and breathing.' },
      {
        say: 'Here are typical resting ranges. Large dogs sit at the low end of the dog’s heart rate range, small dogs at the high end.',
        board: {
          title: 'Typical resting vitals',
          lines: [
            'Dog: heart 60–140 · temperature 101–102.5 °F',
            'Cat: heart 140–220 · temperature 100.5–102.5 °F',
            'Adult human: heart 60–100 · about 98.6 °F',
            'Smaller animals: faster heart and breathing',
          ],
        },
      },
      { say: 'Pepper’s heart at 180 is normal for a cat. A person’s at 180 at rest is not. Compare each animal with its own species, and with itself when well.' },
      {
        say: 'Why do small animals run fast? Size. Heat is made in the body’s volume and lost through its skin, and small bodies have a lot of skin per gram.',
        board: {
          title: 'Size and metabolism',
          lines: [
            'Whole-body metabolic rate ∝ mass^0.75 (Kleiber)',
            'Per kilogram, a mouse burns far more than a horse',
            'Small bodies lose heat fast: high surface ÷ volume',
            'So small animals eat, breathe and beat faster',
          ],
        },
      },
      { say: 'Halve an animal’s length and its surface per unit of volume doubles. A shrew must eat about its own weight a day to keep warm.' },
      {
        check: {
          ask: 'Per kilogram of body weight, how does a mouse’s resting metabolic rate compare with an elephant’s?',
          replies: ['About the same: cells are cells', 'Much higher in the mouse', 'Much higher in the elephant'],
          right: 1,
          why: 'Whole-body rate rises only as mass to the 0.75 power, so per kilogram it falls as animals get bigger. A mouse’s cells work far harder than an elephant’s.',
        },
      },
      { say: 'Now Pepper’s sore paw. The veterinarian examines her and writes an order for a pain medicine. Only a licensed vet diagnoses and prescribes.' },
      { say: 'Your part is the math and the check. Weigh in kilograms. A 55-pound dog is 25 kg; use pounds as kilograms and the dose is 2.2 times too big.' },
      {
        say: 'The dose is worked out the same way every time, and a second person checks it before it is drawn up.',
        board: {
          title: 'A dose by weight',
          lines: [
            'Dose (mg) = mg per kg × body weight (kg)',
            'Volume (mL) = dose (mg) ÷ concentration (mg/mL)',
            'Pounds ÷ 2.2 = kilograms',
            'A second person checks before it is given',
          ],
        },
      },
      {
        solve: {
          title: 'Biscuit’s dose',
          prompt: 'The vet orders a drug at 2 mg per kg for Biscuit, who weighs 25 kg. The bottle holds 50 mg per mL. How many mL do you draw up?',
          answer: 1,
          unit: 'mL',
          hints: [
            'Dose = 2 mg/kg × 25 kg = 50 mg.',
            'Volume = 50 mg ÷ 50 mg/mL.',
          ],
          solution: 'Dose = 2 × 25 = 50 mg. Volume = 50 mg ÷ 50 mg/mL = 1.0 mL. Then a second person checks the order, the weight and the math before it is given.',
          after: 'One milliliter. Write it in the record with the time and your initials.',
        },
      },
      {
        solve: {
          title: 'Fluids by the hour',
          prompt: 'The vet sets Biscuit’s maintenance fluids at 50 mL per kg per day. He weighs 25 kg. What rate do you set on the pump, in mL per hour? One decimal.',
          answer: 52.1,
          tolerance: 0.5,
          unit: 'mL/h',
          hints: [
            'A day’s fluid: 50 × 25 = 1,250 mL.',
            'Per hour: 1,250 ÷ 24.',
          ],
          solution: '50 mL/kg/day × 25 kg = 1,250 mL a day. 1,250 ÷ 24 = 52.1 mL an hour. Pumps usually take one decimal.',
          after: 'About fifty-two an hour. Always check the units on the order: per day or per hour.',
        },
      },
      { say: 'Owners ask about their own medicines. Acetaminophen can kill a cat; ibuprofen harms dogs and cats; xylitol gum crashes a dog’s blood sugar.' },
      {
        check: {
          ask: 'Pepper’s owner asks if she can give her a little Tylenol at home for the paw. What do you say?',
          replies: ['Yes, a quarter tablet is fine', 'No: acetaminophen is toxic to cats; give only what the vet prescribes', 'Yes, if it is mixed with food'],
          right: 1,
          why: 'Cats cannot safely break down acetaminophen; even a small amount can be fatal. Owners should give only what the vet prescribes and call the clinic or a poison line if a pet eats a medicine.',
        },
      },
      { say: 'Last, the record and the owner. Write the weight, the dose, the time and your initials. Then tell the owner in plain words what was done.' },
      {
        explain: {
          ask: 'In your own words: why does a cat have a faster resting heart rate than a person?',
          look: ['size', 'surface', 'heat', 'metabolic rate', 'per kilogram'],
          model: 'A cat is small, so it has a lot of surface for its volume and loses heat fast. Per kilogram its metabolism runs higher, so its tissues need oxygen faster and its heart beats faster to deliver it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last case of the unit: a research lab, the rules that protect its animals, and how a result is written so others can trust it.' },
    ],
    recap: [
      'Compare an animal’s vitals with its own species’ range: a cat’s heart at 180 is normal.',
      'Metabolic rate scales with mass to the 0.75 power, so smaller animals burn more per kilogram.',
      'Dose = mg/kg × kg; volume = dose ÷ concentration; convert pounds to kg first and have it checked.',
      'Only a vet diagnoses and prescribes; human medicines like acetaminophen can poison pets.',
    ],
    words: [
      { term: 'vital signs', means: 'temperature, heart rate, breathing rate and often blood pressure' },
      { term: 'Kleiber’s law', means: 'the rule that an animal’s metabolic rate rises with its mass to about the 0.75 power' },
      { term: 'surface-to-volume ratio', means: 'how much outer surface a body has for its size; higher in small animals' },
      { term: 'dose by weight', means: 'a dose given as mg per kg of body weight' },
      { term: 'maintenance fluids', means: 'fluid given to replace normal daily losses' },
      { term: 'veterinary technician', means: 'a trained professional who measures, calculates and treats animals under a vet’s orders' },
    ],
    homework: {
      deed: 'Make a species card: an animal’s vitals beside your own',
      how: '1. Choose a pet you live with, or any animal you like. Find its normal resting heart rate, breathing rate and temperature from a veterinary school or vet association page.\n2. Count your own resting pulse and breaths for a minute each.\n3. If you have a dog or cat, count its breaths for one minute while it sleeps, just watching its chest rise. Do not handle or treat it for this.\n4. Make a one-page card: the two sets of numbers side by side, and two sentences explaining the difference with body size.',
    },
  },

  // ───────────────────────────────────────────── Unit 3 · On the Job · Lesson 12
  {
    id: 'bio303-12',
    title: 'On the job: a research lab and its report',
    minutes: 14,
    goals: [
      'Explain the rules that govern research with animals, and the 3Rs',
      'Read a genotyping gel and keep the measurer blind',
      'Write a results paragraph that reports only what the data show',
    ],
    steps: [
      {
        say: 'Today you are a research technician in a university physiology lab. The question: do mice lacking one gene have higher blood pressure?',
        board: {
          title: 'BIO 303 · Lesson 12: A research lab and its report',
          lines: [
            'The case: does a missing gene raise blood pressure?',
            'Rules first: the IACUC and the 3Rs',
            'Genotyping mice on the gel box',
            'A results paragraph a reader can trust',
          ],
        },
      },
      { say: 'A knockout mouse has one gene switched off in every cell. Comparing it with normal, wild-type littermates shows what that gene does.' },
      {
        say: 'No study starts until a committee approves it. In the U.S. that is the IACUC, under the Animal Welfare Act and Public Health Service policy.',
        board: {
          title: 'Research with animals (U.S.)',
          lines: [
            'Every study approved first by an IACUC',
            'Replace: use non-animal methods where they work',
            'Reduce: the fewest animals that answer the question',
            'Refine: the least pain and distress, good housing',
          ],
        },
      },
      { say: 'The committee includes a veterinarian, a scientist, a non-scientist and a member from outside the institution. It can halt a study.' },
      { say: 'This study uses sixteen mice, not sixty. A power calculation in the protocol showed eight a group was enough to see a real difference.' },
      { say: 'Too few animals is wasteful too. A study too small to find an answer uses its animals for nothing. That is why the number is worked out first.' },
      {
        check: {
          ask: 'The lab moves from tail-cuff readings under restraint to implanted transmitters that read pressure as mice roam freely. Which R is that?',
          replies: ['Replace', 'Reduce', 'Refine'],
          right: 2,
          why: 'Refinement means less pain and distress. Telemetry spares the mice daily restraint, and it also gives better data, since stress itself raises blood pressure.',
        },
      },
      {
        say: 'Each mouse is genotyped from a tiny tissue sample. PCR copies a stretch of the gene, and the gel box sorts the copies by size.',
        board: {
          title: 'Reading a genotyping gel',
          lines: [
            'Ladder: fragments of known size to read against',
            'Wild-type: one band, at 300 base pairs',
            'Knockout: one band, at 500 base pairs',
            'Heterozygote: both bands',
          ],
        },
      },
      {
        lab: {
          title: 'Genotyping on the gel box',
          at: 1,
          intro: 'Come to the gel box. Priya ran this gel this morning: a ladder and four mice. The DNA is stained, and the light box is on.',
          steps: [
            {
              do: 'Find the ladder',
              see: 'Lane 1 is a ladder of bands of known size, from 100 to 1,000 base pairs. Small fragments ran farthest, near the bottom.',
            },
            {
              do: 'Read lane 2',
              see: 'One band, level with the ladder’s 300. A wild-type mouse.',
            },
            {
              do: 'Read lane 3',
              ask: 'Two bands, at 300 and at 500. What is this mouse?',
              replies: ['Wild-type', 'Knockout', 'Heterozygous: one copy of each'],
              right: 2,
              why: 'Each band is one version of the gene. Both bands mean one normal copy and one knocked-out copy: a heterozygote.',
            },
            {
              do: 'Read lane 4',
              see: 'One band, level with 500. A knockout mouse.',
            },
            {
              do: 'Read lane 5',
              ask: 'Lane 5 is empty: no band at all. What do you do?',
              replies: ['Call it a knockout', 'Call it wild-type', 'Repeat the PCR; do not guess'],
              right: 2,
              why: 'No band means the PCR failed, not that the mouse has no gene. You repeat it, with controls, before the mouse joins either group.',
            },
          ],
          record: 'Write how you told the three genotypes apart on the gel.',
          after: 'Labs run gels like this every day. Lab staff then code each mouse, so the person measuring blood pressure cannot tell which is which.',
        },
      },
      { say: 'That coding is blinding. If the measurer knows which mouse is a knockout, hope can creep into the readings. Blind measurement keeps it out.' },
      {
        solve: {
          title: 'How big is the difference?',
          prompt: 'Mean systolic pressure is 110 mmHg in the wild-type mice and 126 mmHg in the knockouts. By what percent is the knockout mean higher than the wild-type mean? One decimal.',
          answer: 14.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The difference is 126 − 110 = 16 mmHg.',
            'Percent = 16 ÷ 110 × 100.',
          ],
          solution: '126 − 110 = 16 mmHg. 16 ÷ 110 = 0.145, so the knockouts are about 14.5% higher. Always divide by the comparison group, here the wild-type mean.',
          after: 'Fourteen and a half percent. A clear difference, if the spread is small.',
        },
      },
      { say: 'A percent is only half the story. If the spread within each group is as big as the gap between them, the difference may be chance.' },
      {
        say: 'Results must let a reader judge them. The ARRIVE guidelines list what a paper should report: the animals, the numbers, the spread and the methods.',
        board: {
          title: 'Writing the results',
          lines: [
            'Groups and n: 8 knockout, 8 wild-type mice',
            'Mean ± SD: 126 ± 8 vs 110 ± 7 mmHg',
            'The test used and its p-value',
            'Only claims the data support',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence fits these data?',
          replies: ['This proves the gene causes high blood pressure in people', 'In these mice, losing the gene raised systolic pressure by about 15%', 'The gene is the main cause of hypertension'],
          right: 1,
          why: 'The study was done in mice, so the claim stays with the mice. It shows an effect in them; what happens in people needs studies in people.',
        },
      },
      { say: 'The SD says how much the mice vary; n says how many there were. Leave either out and no reader can judge the claim.' },
      {
        code: {
          title: 'The results paragraph',
          kind: 'write',
          prompt: 'Write the results paragraph for this study: the two groups and their n, the two means with their SDs (126 ± 8 and 110 ± 7 mmHg), the difference, and how pressure was measured. Claim only what the data show.',
          starter: 'The knockout mice proved that this gene causes high blood pressure in people.',
          tests: [
            { name: 'About 50–140 words', words: [50, 140] },
            { name: 'Gives the knockout mean, 126', uses: '\\b126\\b' },
            { name: 'Gives the wild-type mean, 110', uses: '\\b110\\b' },
            { name: 'Says how many mice', uses: 'n\\s*=\\s*8|\\beight\\b|\\b8 (?:knockout|wild-type|mice)', flags: 'i' },
            { name: 'Shows the spread (± or SD)', uses: '±|\\bSD\\b|standard deviation', flags: 'i' },
            { name: 'Does not claim to prove anything', lacks: 'prove', flags: 'i' },
          ],
          hints: [
            'Open with the main result and the numbers: "Knockout mice had higher systolic pressure than wild-type littermates (126 ± 8 vs 110 ± 7 mmHg, mean ± SD; n = 8 per group)."',
            'Add the size of the difference, the test, how pressure was measured and by whom (blind), and keep the claim to these mice.',
          ],
          solution: 'Knockout mice had higher systolic blood pressure than their wild-type littermates (126 ± 8 vs 110 ± 7 mmHg, mean ± SD; n = 8 mice per group), a difference of about 15%. The difference was statistically significant (unpaired t-test, p < 0.01). Pressure was recorded by implanted telemetry, and the person analyzing it did not know each mouse’s genotype. These results suggest the gene helps hold blood pressure down in mice; whether the same is true in people was not tested.',
          review: 'Look for the groups and n, both means with their SDs, the size of the difference, the measurement method and blinding, and a claim kept to mice.',
          after: 'That is a paragraph a reviewer can check line by line. Honest, exact, and no bigger than the data.',
        },
      },
      {
        note: {
          prompt: 'Write the 3Rs in your own words, with one example of each from today’s study.',
          example: 'Reduce: a power calculation showed 8 mice a group was enough, so no more were used.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit three: a sports lab, a hospital lab, a clinic and a research lab. Next, unit four: a project of your own, on your own body.' },
    ],
    recap: [
      'In the U.S., an IACUC approves every animal study; the 3Rs are Replace, Reduce and Refine.',
      'On a genotyping gel, one band per gene version: wild-type, knockout, or both for a heterozygote; no band means repeat.',
      'Blind measurement keeps expectation out of the data.',
      'Report n, mean ± SD, the effect size, the test and the method, and claim only what the data show.',
    ],
    words: [
      { term: 'knockout mouse', means: 'a mouse with one gene switched off, used to learn what the gene does' },
      { term: 'wild-type', means: 'the normal, unaltered form of an organism or gene, used for comparison' },
      { term: 'IACUC', means: 'Institutional Animal Care and Use Committee: approves and oversees animal research in the U.S.' },
      { term: 'the 3Rs', means: 'Replace, Reduce and Refine: the principles for humane animal research' },
      { term: 'genotyping', means: 'testing which versions of a gene an individual carries' },
      { term: 'blinding', means: 'keeping the person measuring from knowing which group each subject is in' },
      { term: 'telemetry', means: 'measuring a body signal with an implanted sensor that transmits it wirelessly' },
    ],
    homework: {
      deed: 'Read one real physiology abstract and check it against ARRIVE',
      how: '1. Go to PubMed (link below) and search "knockout mice blood pressure telemetry". Pick one abstract.\n2. Write down: the species, the groups and n (if given), the main result with its numbers, and how it was measured.\n3. Check it against today’s board: does it give n? A spread? The method? Does its last sentence claim more than the data?\n4. Write three sentences: what they found, one thing done well, and one thing you would want to know.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────── Unit 4 · Your Project · Lesson 13
  {
    id: 'bio303-13',
    title: 'Your project: plan a heart rate study',
    minutes: 14,
    goals: [
      'Write a question, hypothesis and prediction about your own heart rate',
      'Plan a safe, repeatable protocol and a data sheet',
      'Screen yourself first and know when to stop',
    ],
    steps: [
      {
        say: 'Unit four is your project: one real study across four lessons, yours to keep. You will measure your own heart’s control systems and write it up.',
        board: {
          title: 'BIO 303 · Your project: plan a heart rate study',
          lines: [
            'One study of your own body, done safely',
            'Resting, standing, and after a step test',
            'Five days, the same way each time',
            'Plan, protocol, data sheet and safety',
          ],
        },
      },
      {
        say: 'Here is the design. Four measures, each one testing something you learned in this class.',
        board: {
          title: 'Your heart rate study',
          lines: [
            'Q: how does my heart rate change standing and stepping?',
            '1: resting heart rate, lying down, on waking',
            '2: heart rate after one minute standing',
            '3: heart rate right after a 3-minute step test',
            '4: heart rate 1 and 2 minutes after stopping',
          ],
        },
      },
      { say: 'Standing tests your baroreceptor reflex. Stepping tests how your cardiac output rises. Recovery tests how fast your nervous system resets.' },
      { say: 'When you stand, blood pools in your legs and pressure dips. Stretch sensors in your neck and aorta notice, and your heart rate rises in seconds.' },
      { say: 'Take your pulse at the wrist, thumb side, with two fingers, not your thumb. Count for 30 seconds and double it. A pulse oximeter or watch can help.' },
      {
        say: 'The step test is a standard one, close to the YMCA’s. You need a sturdy step and a free metronome app.',
        board: {
          title: 'The step test',
          lines: [
            'A sturdy step about 30 cm (12 inches) high',
            'Up-up-down-down: 24 full steps a minute',
            'Keep the beat with a metronome app at 96',
            'Three minutes, then sit and count at once',
          ],
        },
      },
      {
        say: 'Safety before any exercise. This is the same screening Dana had in lesson nine.',
        board: {
          title: 'Safety first',
          lines: [
            'Fill in the PAR-Q+ before the step test',
            'Any “yes”: ask a doctor before stepping',
            'Stop at chest pain, dizziness or faintness',
            'A study of yourself, not a diagnosis',
          ],
        },
      },
      { say: 'If the PAR-Q+ says see a doctor, your project still runs: do the resting and standing measures only. They need no exertion at all.' },
      {
        check: {
          ask: 'Which is a testable prediction for your study?',
          replies: ['My heart is healthy', 'My heart rate will be higher after one minute standing than lying down', 'Exercise is good for me'],
          right: 1,
          why: 'A prediction names what you will measure and which way you expect it to move, so your data could show it wrong. The other two cannot be checked with your numbers.',
        },
      },
      { say: 'Repeat it on five days. One morning can be off: a bad night, coffee, a cold. Five give you a mean and a spread.' },
      { say: 'Control what you can. No coffee before you count, the same step, the same time of day. Write the rules down so day five matches day one.' },
      {
        solve: {
          title: 'A 15-second count',
          prompt: 'On a practice run you count 17 beats in 15 seconds. What is your heart rate in beats per minute?',
          answer: 68,
          unit: 'beats/min',
          hints: [
            'A minute is four lots of 15 seconds.',
            '17 × 4.',
          ],
          solution: '17 × 4 = 68 beats a minute. A shorter count is quicker but a miscount of one beat changes the rate by four; 30 seconds is steadier.',
          after: 'Sixty-eight. Use 30 seconds in the study: a miscount then costs only two.',
        },
      },
      {
        solve: {
          title: 'An estimated maximum',
          prompt: 'One published estimate of maximum heart rate is 208 − 0.7 × age (Tanaka). What does it give for a 30-year-old, in beats per minute?',
          answer: 187,
          unit: 'beats/min',
          hints: [
            '0.7 × 30 = 21.',
            '208 − 21.',
          ],
          solution: '208 − 0.7 × 30 = 208 − 21 = 187 beats a minute. It is only an estimate for groups; your step test is light, so you should stay far below it.',
          after: 'One eighty-seven, an estimate only. Your step test should keep you well under it.',
        },
      },
      {
        check: {
          ask: 'Why count your resting heart rate lying down, right after waking, every day?',
          replies: ['It is the highest heart rate of the day', 'The same conditions each time make days comparable', 'Lying down makes counting easier'],
          right: 1,
          why: 'Food, coffee, movement and stress all raise heart rate. Measuring under the same conditions each day means a change is more likely real.',
        },
      },
      { say: 'Make your data sheet now. Columns: date, time, hours slept, each heart rate, and a notes column for anything unusual.' },
      {
        note: {
          prompt: 'Write your study’s question, hypothesis and prediction, one line each, in your own words.',
          example: 'Question: does my heart rate rise when I stand? Hypothesis: the baroreceptor reflex raises it. Prediction: standing HR > lying HR every day.',
        },
      },
      { pause: 'Any questions about your plan, the step test or the safety rules? Ask now. This is the plan you will follow next time.' },
      { say: 'Next lesson you collect the data. Before then, finish your plan, and practice counting your pulse a few times so it comes easily.' },
    ],
    recap: [
      'Your project: resting, standing, step-test and recovery heart rates, measured the same way on five days.',
      'Write a question, a hypothesis and a prediction your data could prove wrong.',
      'Screen with the PAR-Q+ first; any yes means a doctor before the step test, and stop at chest pain or dizziness.',
      'Control conditions and write a protocol and data sheet before day one.',
    ],
    words: [
      { term: 'protocol', means: 'the written, step-by-step method of a study, followed the same way each time' },
      { term: 'baroreceptor reflex', means: 'the fast loop that senses a drop in blood pressure and raises heart rate to correct it' },
      { term: 'resting heart rate', means: 'the heart rate at complete rest, best taken lying down on waking' },
      { term: 'step test', means: 'a fitness test of stepping on and off a box at a set pace for a set time' },
      { term: 'recovery heart rate', means: 'how far the heart rate falls in the minutes after exercise stops' },
    ],
    homework: {
      deed: 'Plan your heart rate study: PAR-Q+, protocol and data sheet',
      how: '1. Fill in the PAR-Q+ for yourself (link below). If it says to see a doctor, plan the resting and standing measures only.\n2. Write your question, hypothesis and prediction.\n3. Write a one-page protocol: when you will measure, how you count, the step height and pace, and your stop rules.\n4. Make a data sheet (paper or spreadsheet) with columns for date, time, sleep, each heart rate and notes.\n5. Practice counting your pulse three times. Save everything in one folder.',
      link: 'https://eparmedx.com/',
    },
  },

  // ───────────────────────────────────────────── Unit 4 · Your Project · Lesson 14
  {
    id: 'bio303-14',
    title: 'Your project: collect the data',
    minutes: 13,
    goals: [
      'Count a pulse reliably, and check it against a device',
      'Follow your protocol exactly, every day',
      'Record every number honestly, including the odd days',
    ],
    steps: [
      {
        say: 'Last time you planned your study. This lesson you run it: five days, the same protocol, every number written as you count it.',
        board: {
          title: 'BIO 303 · Your project: collect the data',
          lines: [
            'Follow your protocol, the same way each day',
            'Count a pulse well: practice first',
            'Record at once, odd days included',
            'Five days in one spreadsheet',
          ],
        },
      },
      { say: 'Five days is not long, but it is enough to see your own pattern, and to learn how a real study runs from first count to last.' },
      {
        say: 'Counting is the skill everything rests on, so get it right before day one.',
        board: {
          title: 'Counting a pulse',
          lines: [
            'Two fingers at the wrist, thumb side',
            'Start the timer, then count each beat you feel',
            '30 seconds × 2 = beats a minute',
            'Two counts far apart? Count a third time',
          ],
        },
      },
      { say: 'Practice twice before day one. Your first counts are your least reliable, so do not let them be your data.' },
      {
        lab: {
          title: 'Your count against the pulse oximeter',
          at: 2,
          intro: 'Come to the spectrometer bench. The pulse oximeter is here, the same two-light idea as in lesson two. Clip it on and sit still.',
          steps: [
            {
              do: 'Clip the oximeter on and wait',
              see: 'The number settles at 72 beats a minute after about ten seconds.',
            },
            {
              do: 'Count your wrist pulse for 30 seconds',
              ask: 'You count 35 beats. How does that compare?',
              replies: ['70 a minute, close to the device’s 72', '35 a minute, far below it', '140 a minute, far above it'],
              right: 0,
              why: '35 × 2 = 70. Within two or three beats of the device is good agreement for a hand count.',
            },
            {
              do: 'Wave your hand while it reads',
              see: 'The number jumps to 95, then 58, then settles back to 72 once you are still.',
            },
            {
              do: 'Step for one minute, then count after a 20-second wait',
              ask: 'The device read 118 the moment you stopped; your late count gives 100. Why?',
              replies: ['Your heart rate was already falling fast', 'You counted wrong', 'Stepping slows the heart'],
              right: 0,
              why: 'Heart rate falls fastest in the first seconds after exercise. A late count misses the peak, so you must count the moment you stop.',
            },
          ],
          record: 'Write your count and the device’s side by side, and the one rule you learned about timing.',
          after: 'Movement fools the light sensors, and delay fools the count. Keep still, and count at once.',
        },
      },
      { say: 'If you use a pulse oximeter or a watch, keep your hand still and wait for a steady number. Note which device you used, every day.' },
      {
        say: 'Here is each day of the study, in order. Keep it on your phone or by your bed.',
        board: {
          title: 'Each day of the study',
          lines: [
            'On waking: lie still 2 minutes, then count 30 s',
            'Stand up, wait 1 minute, count again',
            'Later, same time daily: the 3-minute step test',
            'Count at once, then again at 1 and 2 minutes',
          ],
        },
      },
      { say: 'If you feel unwell on a day, skip the step test and write “skipped: unwell”. That is good data about your study, not a failure.' },
      {
        say: 'Then the record. A good record is written the moment you count, and never tidied afterward.',
        board: {
          title: 'Recording honestly',
          lines: [
            'Write each number the moment you count it',
            'Never fix a number that looks odd: add a note',
            'A missed day stays blank, and you say why',
            'Note sleep, caffeine, illness and stress',
          ],
        },
      },
      {
        check: {
          ask: 'On day 3 you have a cold and a slight fever, and your resting heart rate is 9 beats higher. What do you do with it?',
          replies: ['Delete it so it does not spoil the mean', 'Keep it, note the fever, and decide in analysis whether to leave it out, saying why', 'Change it to match the other days'],
          right: 1,
          why: 'Fever raises heart rate, so the reading is real. Keep it with a note; if you exclude it later, say so and why. Deleting or changing data is never honest.',
        },
      },
      { say: 'Notes turn a strange number into an explained one. Without the note, a reader can only guess what happened that day.' },
      {
        solve: {
          title: 'Day 1’s recovery drop',
          prompt: 'Right after the step test your heart rate is 138. One minute later it is 108. What is your one-minute recovery drop, in beats per minute?',
          answer: 30,
          unit: 'beats/min',
          hints: [
            'The drop is the stopping rate minus the one-minute rate.',
            '138 − 108.',
          ],
          solution: '138 − 108 = 30 beats a minute. This is your one-minute recovery drop. Write it in its own column.',
          after: 'Thirty. That number is one of your study’s main results.',
        },
      },
      { say: 'The rate as you stop minus the one-minute count is your recovery drop. Bigger usually means fitter; it tends to grow as you train.' },
      {
        solve: {
          title: 'Five mornings’ mean',
          prompt: 'Your resting heart rates on five mornings are 62, 65, 60, 68 and 65. What is the mean?',
          answer: 64,
          unit: 'beats/min',
          hints: [
            'Add them: 62 + 65 + 60 + 68 + 65.',
            'The total is 320. Divide by 5.',
          ],
          solution: '62 + 65 + 60 + 68 + 65 = 320. 320 ÷ 5 = 64 beats a minute.',
          after: 'Sixty-four. In the next lesson you will add the spread to it.',
        },
      },
      {
        check: {
          ask: 'Your two 30-second counts one morning are 31 and 36. What should you do?',
          replies: ['Write down the higher one', 'Count a third time, then use the two that agree', 'Average them and move on without a note'],
          right: 1,
          why: 'Counts five beats apart in 30 seconds mean one was a miscount. A third count settles which; note what you did, so the record is honest.',
        },
      },
      { say: 'Type each day into a spreadsheet: one row a day, one column a measure. Keep your paper sheet too. It is the original record.' },
      {
        explain: {
          ask: 'In your own words: why must you start counting the moment you stop the step test?',
          look: ['falls', 'fast', 'peak', 'recovery', 'underestimate'],
          model: 'Heart rate falls fastest in the first seconds after exercise stops. If I wait, I miss the peak and my number is too low, which also makes my recovery drop look smaller than it was.',
        },
      },
      { pause: PAUSE },
      { say: 'Now go and collect your five days. Next lesson, we check the data, analyze it and make the study better.' },
    ],
    recap: [
      'Count with two fingers at the wrist for 30 seconds and double it; check against a device if you can.',
      'Keep still for a device and count at once after exercise: delay misses the peak.',
      'Write each number as you count it; never delete or change data, add notes instead.',
      'Recovery drop = heart rate as you stop − heart rate one minute later.',
    ],
    words: [
      { term: 'pulse oximeter', means: 'a clip that reads pulse and oxygen saturation by shining red and infrared light through the finger' },
      { term: 'motion artifact', means: 'a false reading caused by movement' },
      { term: 'original record', means: 'the first written note of a measurement, kept unchanged' },
      { term: 'recovery drop', means: 'how many beats per minute the heart rate falls in a set time after exercise' },
      { term: 'exclusion', means: 'leaving a data point out of the analysis for a reason stated openly' },
    ],
    homework: {
      deed: 'Collect five days of heart rate data, following your protocol',
      how: '1. On five days, follow your protocol: resting count on waking, standing count, and later the 3-minute step test with counts at once and at 1 and 2 minutes.\n2. Write each number on your paper sheet as you count it, with notes on sleep, caffeine and how you felt.\n3. Type the five days into a spreadsheet, one row a day.\n4. Skip the step test on any day you feel unwell, and stop at once if you feel chest pain, dizziness or faintness. If that happens, see a doctor.',
    },
  },

  // ───────────────────────────────────────────── Unit 4 · Your Project · Lesson 15
  {
    id: 'bio303-15',
    title: 'Your project: check, analyze and improve',
    minutes: 14,
    goals: [
      'Check your data for slips before you trust it',
      'Summarize it with mean, range and SD, and read it against typical values',
      'Name your study’s limits and make one real improvement',
    ],
    steps: [
      {
        say: 'You have five days of data. Today you check it, analyze it and make the study better, the way a lab checks a run before anything goes out.',
        board: {
          title: 'BIO 303 · Your project: check, analyze, improve',
          lines: [
            'Check the data before you trust it',
            'Mean, range and SD in a spreadsheet',
            'Standing rise and recovery drop',
            'Limits, and one real improvement',
          ],
        },
      },
      { say: 'Start by checking. Any number a body could not produce? A 30-second count written in as if it were a rate? A blank day with no note?' },
      {
        check: {
          ask: 'Your sheet shows resting rates of 62, 65, 32, 68 and 65. What is the most likely story for the 32?',
          replies: ['Your heart nearly stopped on day 3', 'The 30-second count was not doubled; check your paper sheet', 'It is the true value and the others are wrong'],
          right: 1,
          why: 'Thirty-two is half of a normal rate, the classic sign of a count not doubled. Check the original record; correct it only if the paper shows the slip, and note the fix.',
        },
      },
      { say: 'That is your unit two checklist at work: estimate, units, normal range, could a body do this. Now the numbers themselves.' },
      {
        say: 'Put each measure in a column and let the spreadsheet do the arithmetic.',
        board: {
          title: 'Summarize in a spreadsheet',
          lines: [
            '=AVERAGE(B2:B6) for the mean',
            '=MAX(B2:B6)-MIN(B2:B6) for the range',
            '=STDEV.S(B2:B6) for the spread (SD)',
            'Add columns: standing − lying, and recovery drop',
          ],
        },
      },
      { say: 'The mean tells the center. The SD tells how much a day wanders. If your SD is 4, a change of 2 beats means little.' },
      {
        solve: {
          title: 'Your mean standing rise',
          prompt: 'Standing minus lying heart rate on your five days was 12, 15, 10, 14 and 9 beats a minute. What is the mean standing rise?',
          answer: 12,
          unit: 'beats/min',
          hints: [
            'Add them: 12 + 15 + 10 + 14 + 9.',
            'The total is 60. Divide by 5.',
          ],
          solution: '12 + 15 + 10 + 14 + 9 = 60. 60 ÷ 5 = 12 beats a minute: your baroreceptor reflex at work every morning.',
          after: 'Twelve, and it rose on every day. Your prediction held.',
        },
      },
      {
        say: 'Now read your numbers against what is typical, and keep it in proportion.',
        board: {
          title: 'What your numbers mean',
          lines: [
            'Resting: usually 60–100; lower if very fit',
            'Standing rise: about 10–20 beats is typical',
            'Recovery: often 20 or more beats in minute one',
            'Any worry: ask a doctor; this is not a diagnosis',
          ],
        },
      },
      { say: 'A rise of 30 or more on standing, with dizziness, is worth showing a doctor. So is any chest pain. Your project is not the place to decide it.' },
      {
        solve: {
          title: 'Recovery as a percent',
          prompt: 'On day 4 your heart rate was 150 as you stopped stepping and 120 one minute later. By what percent did it fall in that minute?',
          answer: 20,
          unit: '%',
          hints: [
            'The drop is 150 − 120 = 30 beats.',
            'Percent = 30 ÷ 150 × 100.',
          ],
          solution: '150 − 120 = 30. 30 ÷ 150 = 0.20, a 20% fall in the first minute. A percent lets you compare days with different peaks.',
          after: 'Twenty percent. Divide by the starting value, as with the mice in lesson twelve.',
        },
      },
      {
        check: {
          ask: 'Your resting rate fell from 68 on day 1 to 60 on day 5. What is the honest conclusion?',
          replies: ['Five days of the study made me much fitter', 'It may be chance or getting used to the routine; five days cannot show a training effect', 'My heart is failing'],
          right: 1,
          why: 'Day-to-day wander and settling into a routine can move resting rate a few beats. Fitness takes weeks. Say what the data can support and no more.',
        },
      },
      { say: 'Make one figure: the mean of each measure as a bar, with error bars of one SD. Or each measure as a line across the five days.' },
      {
        say: 'Every study has limits. Naming them is a strength: it shows you know what your data can and cannot say.',
        board: {
          title: 'Limits and improvements',
          lines: [
            'One person: results are about you, not people',
            'Five days: small, and days wander',
            'Hand counts can be off by 2–4 beats',
            'Improve: make one change, then repeat',
          ],
        },
      },
      { say: 'Choose one improvement and make it now: add two more days, use the same device for every count, or measure your step height exactly.' },
      { say: 'Write what you changed and why. A method that gets better between drafts is exactly what a lab manager hopes to see.' },
      {
        note: {
          prompt: 'Write your study’s two biggest limits, and the one improvement you made, with why.',
          example: 'Limits: one person; hand counts. Improvement: I added two days and used my watch for every count, so day-to-day noise is easier to see.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, the finish: a one-page report, a figure, and how to talk about this project to someone who might hire you.' },
    ],
    recap: [
      'Check data first: impossible values, units, blanks; correct only from the original record, and note it.',
      'Summarize with mean, range and SD; add columns for standing rise and recovery drop.',
      'Typical: standing rise 10–20, recovery often 20+ in minute one; worries go to a doctor.',
      'Name your limits and make one real improvement, written down with why.',
    ],
    words: [
      { term: 'mean', means: 'the sum of the values divided by how many there are' },
      { term: 'range', means: 'the largest value minus the smallest' },
      { term: 'standard deviation', means: 'a measure of how far values typically sit from their mean' },
      { term: 'error bar', means: 'a line on a graph showing the spread or uncertainty of a value' },
      { term: 'limitation', means: 'a weakness in a study that limits what its results can show' },
    ],
    homework: {
      deed: 'Analyze your heart rate data and improve the study',
      how: '1. Check every number against your paper sheet; fix only real slips, and note each fix.\n2. In your spreadsheet, add columns for standing rise and one-minute recovery drop. Compute the mean, range and SD of each measure.\n3. Make one figure: bars for the means with error bars of one SD.\n4. Write three lines: what is typical, what yours show, and your two biggest limits.\n5. Make one improvement (for example two more days, or one device for every count) and record it.',
    },
  },

  // ───────────────────────────────────────────── Unit 4 · Your Project · Lesson 16
  {
    id: 'bio303-16',
    title: 'Your project: finish and show it',
    minutes: 14,
    goals: [
      'Write a one-page report with a summary and a clear figure',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next, and where physiology can lead',
    ],
    steps: [
      {
        say: 'The last lesson. You planned, collected, checked and improved. Today you finish the study and learn to show it to someone who matters.',
        board: {
          title: 'BIO 303 · Your project: finish and show it',
          lines: [
            'A one-page report anyone can read',
            'One figure that tells the story',
            'Your project on a résumé and in an interview',
            'Where physiology can take you next',
          ],
        },
      },
      {
        say: 'One page, in the order every scientific report uses. Keep each part short.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, and the question in one line',
            'Methods: what, how, how often, and safety',
            'Results: the numbers and one figure',
            'Discussion: what it means, and its limits',
          ],
        },
      },
      { say: 'Start with a summary of about a hundred words: the question, the method, the main numbers, the meaning. Many readers read only that.' },
      { say: 'Use your real numbers. A summary with a mean, a spread and a unit is believable. One that says “my heart did well” is not.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the summary of your heart rate study, about 80–150 words: the question, what you measured and how often, your main numbers (means, in beats a minute), what they mean, and the main limits.',
          starter: '',
          tests: [
            { name: 'About 80–150 words', words: [80, 150] },
            { name: 'Says it is about heart rate', uses: 'heart rate', flags: 'i' },
            { name: 'Gives a mean or average', uses: '\\bmean\\b|\\baverage\\b', flags: 'i' },
            { name: 'Has units: beats a minute', uses: 'bpm|beats', flags: 'i' },
            { name: 'Names the limits', uses: 'limit', flags: 'i' },
          ],
          hints: [
            'Open with the question as a sentence, then one sentence on the method: five days, lying, standing, a 3-minute step test, recovery counts.',
            'Then your means with units (for example "a mean resting heart rate of 64 beats a minute"), what they show, and one sentence on the limits.',
          ],
          solution: 'How does my heart rate respond to standing up and to light exercise? Over five days I measured my resting heart rate lying down on waking, again after one minute standing, and later each day after a three-minute step test, with recovery counts at one and two minutes. My mean resting heart rate was 64 beats a minute (range 60–68). Standing raised it by a mean of 12 beats, which shows the baroreceptor reflex at work. After stepping, my heart rate fell by a mean of 28 beats in the first minute. The main limits are that this is one person over five days and that hand counts can be off by a few beats. Next time I would run it for three weeks with a heart rate monitor.',
          review: 'Look for the question, a short method, real means with units, what they show, and an honest line on the limits. Plain words, no claims beyond one person.',
          after: 'That is a summary a teacher, a coach or an interviewer could read in thirty seconds and trust.',
        },
      },
      { say: 'Give your figure a caption that stands alone: what is plotted, the units, how many days, and what the error bars mean.' },
      {
        check: {
          ask: 'Which figure caption stands on its own?',
          replies: ['My heart rates', 'Mean heart rate (beats/min) lying, standing and after a step test, 5 days; bars: ±1 SD', 'Results of the study'],
          right: 1,
          why: 'A reader should understand the figure without the text: what was measured, in what units, over how many days, and what the error bars show.',
        },
      },
      {
        say: 'Now the résumé. One project, a few lines, each starting with a strong verb and ending in something concrete.',
        board: {
          title: 'On your résumé',
          lines: [
            'Designed and ran a 5-day heart rate study on myself',
            'Measured resting, postural and recovery heart rate',
            'Analyzed the data in a spreadsheet (mean, SD)',
            'Wrote a one-page report with a figure',
          ],
        },
      },
      { say: 'In an interview, tell it as a story in two minutes: the question, what you did, what you found, and what you would do differently.' },
      { say: 'Be honest about scale. It is a study of one person over five days. Said plainly, that sounds careful, not small.' },
      {
        check: {
          ask: 'An interviewer asks, “What would you change about your study?” Which answer serves you best?',
          replies: ['“Nothing, it was perfect.”', '“I’d run it longer with a monitor; five days of hand counts can’t show small changes.”', '“I don’t know.”'],
          right: 1,
          why: 'A specific limit and a fix show you understand your own data. Every real researcher has an answer to this question.',
        },
      },
      {
        say: 'Where can physiology take you? Many jobs use exactly what you did in this class.',
        board: {
          title: 'Where physiology leads',
          lines: [
            'Exercise physiologist · athletic trainer',
            'Clinical laboratory scientist · respiratory therapist',
            'Veterinary technician · research technician',
            'Nursing, physician assistant, physical therapy',
          ],
        },
      },
      { say: 'Good next steps: a CPR and first aid course from the Red Cross or the American Heart Association, a human anatomy class, and statistics.' },
      { say: 'Share your report with one person: a friend, a teacher, a coach. Explaining it aloud shows you where it is still unclear.' },
      {
        explain: {
          ask: 'In your own words: what did your study show about how your body holds blood pressure steady when you stand up?',
          look: ['baroreceptor', 'pressure', 'heart rate', 'stand', 'reflex'],
          model: 'When I stand, blood pools in my legs and pressure starts to fall. Stretch sensors in my neck and aorta notice, and my heart speeds up within seconds. My data showed it: a rise of about 12 beats every morning.',
        },
      },
      { pause: 'Any last questions, about your report, your résumé or what to study next? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have read nerves, hearts, lungs and kidneys in numbers, and studied your own body. That is physiology. Well done, and keep your folder.' },
    ],
    recap: [
      'A one-page report: title and question, methods, results with one figure, discussion with limits.',
      'A summary of about 100 words with real numbers and units is what most readers read.',
      'On a résumé: strong verbs and concrete results; in an interview, a two-minute story with an honest limit.',
      'Physiology leads to sports labs, clinical labs, vet clinics, research and the health professions.',
    ],
    words: [
      { term: 'summary (abstract)', means: 'a short paragraph that gives a report’s question, method, results and meaning' },
      { term: 'caption', means: 'the text under a figure that explains what it shows' },
      { term: 'discussion', means: 'the part of a report that says what the results mean and where they fall short' },
      { term: 'portfolio', means: 'a collection of your finished work to show others' },
    ],
    homework: {
      deed: 'Finish your one-page heart rate report and show it to someone',
      how: '1. Write the one-page report: title and question, methods (with your safety rules), results with your figure and its caption, discussion with limits.\n2. Put your summary at the top.\n3. Add your project to your résumé in two or three lines.\n4. Show the report to one person and explain it in two minutes. Write down one question they asked and your answer.\n5. Save the report, data and protocol together in your portfolio folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A neuron reaches threshold and fires. Once it has recovered, the same neuron is stimulated three times as strongly. What does the second spike look like?',
    replies: ['Three times as tall', 'Half as tall', 'The same size, possibly followed by more spikes', 'Absent, since it already fired'],
    right: 2,
    why: 'Action potentials are all or none. A stronger stimulus makes spikes more frequent, not bigger.',
  },
  {
    ask: 'A nerve is tested at two sites 0.40 m apart. The responses differ by 8.0 ms. How fast is the signal?',
    replies: ['0.02 m/s', '5 m/s', '500 m/s', '50 m/s'],
    right: 3,
    why: 'Speed = distance ÷ time = 0.40 m ÷ 0.008 s = 50 m/s. Using the difference cancels the delay at the synapse and in the muscle.',
  },
  {
    ask: 'In a sarcomere, what lets myosin heads release their grip on actin after a pull?',
    replies: ['The binding of a new ATP', 'The loss of calcium from the blood', 'A spike in the motor neuron', 'The shortening of actin'],
    right: 0,
    why: 'ATP must bind the myosin head for it to let go. That is why muscles lock in rigor mortis when ATP is gone.',
  },
  {
    ask: 'A patient has a heart rate of 60 and a stroke volume of 90 mL. What is the cardiac output?',
    replies: ['150 mL/min', '5.4 L/min', '1.5 L/min', '54 L/min'],
    right: 1,
    why: 'CO = HR × SV = 60 × 90 mL = 5,400 mL/min = 5.4 L/min.',
  },
  {
    ask: 'Which sequence is correct for blood returning from the body?',
    replies: ['Left atrium, left ventricle, lungs, right atrium, right ventricle', 'Right ventricle, right atrium, lungs, left ventricle', 'Right atrium, lungs, right ventricle, left atrium', 'Right atrium, right ventricle, lungs, left atrium, left ventricle'],
    right: 3,
    why: 'Blood returns to the right atrium, goes to the right ventricle, then to the lungs, comes back to the left atrium and is pumped by the left ventricle to the body.',
  },
  {
    ask: 'Why is a simple pulse oximeter unreliable in carbon monoxide poisoning?',
    replies: ['It uses only one wavelength of light', 'CO makes hemoglobin absorb light like oxygenated hemoglobin, so the reading looks normal', 'CO stops the heart pulse', 'CO turns blood blue'],
    right: 1,
    why: 'Carbon monoxide-bound hemoglobin absorbs light much like oxyhemoglobin, so the device over-reads the oxygen level, while the person is starved of oxygen.',
  },
  {
    ask: 'Why does an iodine drop stay amber in a starch tube after saliva has been added and warmed?',
    replies: ['Amylase in the saliva broke the starch down', 'The saliva added iodine', 'Starch evaporated', 'The saliva turned the starch into protein'],
    right: 0,
    why: 'Iodine goes blue-black only with starch. Salivary amylase cut the starch into sugars, so there was no starch left to turn it dark.',
  },
  {
    ask: 'A runner finishes a hot race and drinks nothing. What are the hormone and the kidney’s response?',
    replies: ['ADH falls; large volume of pale urine', 'Insulin rises; dark urine', 'ADH rises; small volume of dark, concentrated urine', 'ADH rises; the kidney filters more'],
    right: 2,
    why: 'Dehydration raises ADH, which opens water channels in the collecting duct, so the kidney reclaims more water. Urine is scant and concentrated.',
  },
  {
    ask: 'Two hours after drinking glucose, a person’s blood sugar is 230 mg/dL, and fasting was 130. What does this pattern suggest?',
    replies: ['A healthy insulin response', 'The pituitary is releasing too much ADH', 'The person did not fast', 'The glucose-lowering loop, insulin, is not working properly'],
    right: 3,
    why: 'Glucose that stays high after a sugar load means insulin is missing or cells are not answering it. Both numbers are in the diabetic range and call for a doctor’s assessment.',
  },
  {
    ask: 'Which is an example of negative feedback?',
    replies: ['Contractions of labor getting stronger as the baby presses on the cervix', 'Platelets calling more platelets to a wound', 'High body heat triggering sweating that cools the body', 'A spike in a neuron triggering the next patch of membrane'],
    right: 2,
    why: 'Sweating cancels the rise in temperature that caused it. Labor and clotting are positive feedback, where the change drives more of itself.',
  },
  {
    ask: 'A cuff reads 130/85 mmHg. Estimate the mean arterial pressure.',
    replies: ['100 mmHg', '107.5 mmHg', '85 mmHg', '115 mmHg'],
    right: 0,
    why: 'MAP ≈ diastolic + (systolic − diastolic) ÷ 3 = 85 + 45 ÷ 3 = 100 mmHg. The plain average, 107.5, ignores that the heart spends longer relaxing.',
  },
  {
    ask: 'A plaque halves the radius of an artery while the pressure across it stays the same. Roughly how much blood now flows through it?',
    replies: ['Half as much', 'One-sixteenth as much', 'One-quarter as much', 'The same amount'],
    right: 1,
    why: 'Flow goes with the radius to the fourth power (Poiseuille): (1/2)⁴ = 1/16.',
  },
  {
    ask: 'On an ECG printed at the standard 25 mm/s, there are 5 large boxes from one R wave to the next. What is the heart rate?',
    replies: ['50 beats a minute', '75 beats a minute', '60 beats a minute', '120 beats a minute'],
    right: 2,
    why: 'Each large box is 0.20 s, so 5 boxes is 1.0 s a beat: 60 a minute. The shortcut 300 ÷ 5 gives the same.',
  },
  {
    ask: 'A patient breathes 15 times a minute with a tidal volume of 400 mL. Dead space is 150 mL. What is the alveolar ventilation?',
    replies: ['6,000 mL/min', '2,250 mL/min', '8,250 mL/min', '3,750 mL/min'],
    right: 3,
    why: 'Alveolar ventilation = (400 − 150) × 15 = 250 × 15 = 3,750 mL/min. Dead space air never reaches the alveoli.',
  },
  {
    ask: 'Urine creatinine is 100 mg/dL, urine flow 1.2 mL/min and plasma creatinine 1.0 mg/dL. What is the creatinine clearance?',
    replies: ['120 mL/min', '83 mL/min', '1.2 mL/min', '12,000 mL/min'],
    right: 0,
    why: 'C = (U × V) ÷ P = (100 × 1.2) ÷ 1.0 = 120 mL/min, a healthy filtration rate.',
  },
  {
    ask: 'Before a maximal treadmill test, a client answers yes on the PAR-Q+ to chest pain during activity. What should the exercise physiologist do?',
    replies: ['Run a lighter test instead', 'Postpone testing until a doctor has cleared the client', 'Test as planned, watching closely', 'Ask the client to sign a second form'],
    right: 1,
    why: 'Chest pain on exertion can signal heart disease. Screening exists to send such a client to a doctor before any maximal test.',
  },
  {
    ask: 'A glucose control with mean 100 mg/dL and SD 5 mg/dL reads 116 mg/dL. Under the Westgard 1-3s rule, what happens?',
    replies: ['Report patients, since 116 is close to 100', 'Subtract 16 from each patient result', 'Reject the run: the control is more than 3 SD off', 'Average the control with yesterday’s'],
    right: 2,
    why: '(116 − 100) ÷ 5 = 3.2 SD, beyond the 3 SD limit. Patient results are held until the fault is fixed and the controls pass.',
  },
  {
    ask: 'A vet orders 3 mg/kg of a drug for a 20 kg dog. The drug comes at 30 mg/mL. How much is drawn up, before a second person checks it?',
    replies: ['0.5 mL', '6 mL', '20 mL', '2 mL'],
    right: 3,
    why: 'Dose = 3 × 20 = 60 mg; volume = 60 mg ÷ 30 mg/mL = 2 mL.',
  },
  {
    ask: 'A lab runs a power calculation and uses 8 mice a group instead of 30, because 8 is enough to answer the question. Which of the 3Rs is that?',
    replies: ['Reduce', 'Replace', 'Refine', 'Report'],
    right: 0,
    why: 'Reduce means using the fewest animals that will answer the question. Replace swaps animals for other methods; Refine lessens pain and distress.',
  },
  {
    ask: 'In your heart rate study you wait 20 seconds after the step test before counting. What does that do to your result?',
    replies: ['Nothing: heart rate holds steady for a minute', 'It underestimates the peak, because heart rate falls fastest just after stopping', 'It overestimates the peak', 'It makes the count more accurate'],
    right: 1,
    why: 'Heart rate drops fastest in the first seconds after exercise. A late count misses the peak, and the recovery drop looks smaller than it was.',
  },
];
