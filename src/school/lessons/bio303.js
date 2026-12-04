// BIO 303 — Animal Physiology. Professor Leilani Akamu, the Retort Room (the
// Hall of Natural Sciences). Nerves, muscles and movement; circulation and
// breathing; digestion, kidneys and water balance; hormones and keeping the
// body steady. Its stations: 0 the demonstration table (a nerve on the
// oscilloscope; starch and saliva; a glucose tolerance test), 2 the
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
];
