// BME 302 — Biomechanics of the Body. Professor Kwabena Dolphyne, the Devices Lab
// (the Apothecary Hall, Heartsease). Free-body diagrams and force plates, muscles as
// levers (the elbow and the hip), bone strength and fracture, and the loads on
// joints in walking and in implants. Stations: 0 the demonstration table (the
// forearm model, the bone soak), 2 the treadmill and monitors (Dev: the force plate
// and the gait). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bme302-1',
    title: 'Forces and free-body diagrams of the body',
    minutes: 13,
    goals: [
      'Draw a free-body diagram of a person with only the forces on the body',
      'Use ΣF = ma and the ground reaction force to find a force',
      'Compute a moment (torque) from a force and its arm',
    ],
    steps: [
      {
        say: 'Welcome back to the Devices Lab. Today a body becomes a drawing: dots, arrows and numbers. If you can draw the forces, you can calculate them.',
        board: {
          title: 'BME 302 · Lesson 1: Forces on the body',
          lines: [
            'Weight and mass are not the same thing',
            'Newton: net force = mass × acceleration',
            'The free-body diagram: the engineer’s first move',
            'Moments (torques): force times arm',
          ],
        },
      },
      { say: 'Start with units. Mass is how much matter you are made of, in kilograms. Weight is the pull of gravity on it, a force, measured in newtons.' },
      {
        say: 'Weight is mass times the acceleration of gravity, about 9.81 meters per second squared. A 70-kilogram person weighs about 687 newtons.',
        board: {
          title: 'Weight',
          lines: [
            'W = m × g       g = 9.81 m/s²',
            '70 kg × 9.81 = 687 N',
            '1 newton = 1 kg·m/s²',
            'Body weight is written BW; 1 BW = 687 N for this person',
          ],
        },
      },
      { say: 'Newton’s second law: net force equals mass times acceleration. If nothing is accelerating, the forces add to zero. That is equilibrium.' },
      {
        say: 'A free-body diagram is how you apply this. You isolate the one body you care about and draw every force that acts on it from outside. Nothing else.',
        board: {
          title: 'Free-body diagram recipe',
          lines: [
            '1. Choose the body to isolate, and draw it alone',
            '2. Draw every outside force as an arrow, at its point',
            '3. Label each force with a name and a number if known',
            '4. Choose axes, then write ΣF = ma in each direction',
          ],
        },
      },
      { say: 'Draw a person standing. Gravity pulls down through the center of mass, near the hips. The floor pushes up. Those are the only two forces.' },
      {
        check: {
          ask: 'A 70 kg person stands still on one foot. What force does the floor push up with?',
          replies: ['About 70 N', 'About 343 N, half of the weight', 'About 687 N, the full body weight', 'About 1,374 N, twice the weight'],
          right: 2,
          why: 'Standing still means no acceleration, so the up force equals the weight: 687 N. Standing on one foot does not halve it; that foot carries all of it.',
        },
      },
      { say: 'That upward push is the ground reaction force, GRF. A force plate in the floor measures it directly. It is the workhorse of every gait lab.' },
      { say: 'Newton’s third law is behind it: you push down on the floor, and the floor pushes up on you, equally. The plate reads the push you get back.' },
      {
        say: 'Here is what a force plate reads, compared with body weight. Notice that walking is gentle and running is harsh.',
        board: {
          title: 'Vertical ground reaction force',
          lines: [
            'Standing still: 1.0 BW',
            'Walking: peaks about 1.1 to 1.2 BW',
            'Running: peaks about 2 to 3 BW',
            'Accelerating upward: more than 1 BW',
          ],
        },
      },
      {
        lab: {
          title: 'The force plate',
          at: 2,
          intro: 'Come over to the treadmill. Under it sits a force plate, and Dev is on it. He will stand, squat and rise, and the screen draws the floor’s push.',
          steps: [
            {
              do: 'Read the plate while Dev stands still',
              see: 'The trace is a flat line at about 687 newtons for a 70-kilogram Dev, with a faint tremor from small sways. That is his body weight.',
            },
            {
              do: 'Have him start to squat quickly',
              see: 'At the start the line dips below 687 N, to about 450, then climbs back up as he slows toward the bottom, overshooting 687 N for a moment before settling.',
            },
            {
              do: 'Interpret the dip',
              ask: 'At the start of the squat the plate reads less than his weight. What is his center of mass doing?',
              replies: ['Accelerating downward, so net force is downward', 'Accelerating upward', 'Not accelerating at all'],
              right: 0,
              why: 'The plate reads less than his weight, so the net force on him is down: ΣF = ma, with a pointing down. Reading equals weight only when he is not accelerating.',
            },
            {
              do: 'Have him stand up quickly',
              see: 'The line rises well above 687 N, toward 900, while he pushes up, then drops below it as he slows into standing, and settles at his weight.',
            },
          ],
          record: 'In your own words: when is the force plate reading greater than body weight, and why?',
          after: 'The plate never lies. It reports weight plus mass times acceleration, and that is the whole idea.',
        },
      },
      {
        say: 'One more idea: the moment, or torque. A force tries to turn a body about a point. Its strength depends on the force and on the arm.',
        board: {
          title: 'Moment of a force',
          lines: [
            'M = F × d',
            'd = the perpendicular distance from the point to the force line',
            'Units: newton-meters (N·m)',
            'Equilibrium needs ΣF = 0 AND ΣM = 0',
          ],
        },
      },
      {
        check: {
          ask: 'You hang from a pull-up bar. Isolating your whole body, which forces go on the diagram?',
          replies: ['Weight down, and the bar’s force up', 'Weight down, the bar’s force up, and your arm muscles pulling', 'Only your weight', 'Weight, bar force, and the force of your grip'],
          right: 0,
          why: 'Your muscles and your grip are inside the body you isolated. Only outside contacts count: gravity and the bar. Isolate the arm alone, and the muscle pulling across the cut joins the picture.',
        },
      },
      { say: 'That is why next lesson’s trick works: isolate the forearm alone, and the biceps becomes an outside force that you can solve for.' },
      {
        solve: {
          title: 'Standing up from a squat',
          prompt: 'Dev, 70 kg, starts to rise from a squat with an upward acceleration of 2.0 m/s². What does the force plate read? (`F − mg = ma`, with g = 9.81 m/s²)',
          answer: 826.7,
          tolerance: 3,
          unit: 'N',
          hints: [
            'The plate pushes up with F, gravity pulls down with mg. Net upward force is F − mg, and that equals m × a.',
            'F = m × (g + a) = 70 × (9.81 + 2.0).',
          ],
          solution: 'F − mg = ma, so F = m(g + a) = 70 × (9.81 + 2.0) = 70 × 11.81 = 826.7 N. That is about 1.2 times his weight of 686.7 N.',
          after: 'About 1.2 BW, nearly the same as a walking step. The body routinely asks the floor for more than its weight.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a muscle force not appear on a free-body diagram of the whole body, but does on one of the forearm?',
          look: ['isolate', 'inside', 'outside', 'external', 'forearm'],
          model: 'A free-body diagram only shows forces from outside the isolated body. For the whole body, a muscle is internal, so it cancels. When you isolate just the forearm, the biceps is outside it and pulls on it, so it must be drawn.',
        },
      },
      { pause: PAUSE },
      { say: 'So a body is a problem you can solve: isolate it, draw the outside forces, and add them. Next, a muscle on the arm: how hard must it pull?' },
    ],
    recap: [
      'Weight is mass times g: W = mg. A 70 kg person weighs about 687 N.',
      'A free-body diagram isolates one body and shows only the outside forces on it. Then ΣF = ma.',
      'A force plate reads weight plus mass times acceleration: more than body weight when you accelerate upward.',
      'The moment of a force is M = F × d, and equilibrium needs both ΣF = 0 and ΣM = 0.',
    ],
    words: [
      { term: 'free-body diagram', means: 'a drawing of one isolated body showing only the outside forces on it' },
      { term: 'newton (N)', means: 'the unit of force; the weight of about 100 grams' },
      { term: 'ground reaction force', means: 'the force the ground pushes up on a person; a force plate measures it' },
      { term: 'center of mass', means: 'the point where a body’s mass acts as if it were all concentrated' },
      { term: 'moment (torque)', means: 'the turning effect of a force: M = F × the perpendicular distance' },
      { term: 'equilibrium', means: 'when the net force and the net moment on a body are both zero' },
    ],
    homework: {
      deed: 'Draw three free-body diagrams of your own body',
      how: 'On paper, draw yourself (a simple stick figure) in three positions: standing on two feet, standing on one foot, and sitting in a chair with your feet on the floor. For each, draw the outside forces as arrows, and write the size of each one using your own weight in newtons (kilograms × 9.81, or pounds × 4.45).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bme302-2',
    title: 'Muscles as levers: the elbow and the hip',
    minutes: 13,
    goals: [
      'Say why the elbow is a lever that works at a mechanical disadvantage',
      'Estimate the biceps force holding a weight with a moment equation',
      'Explain why the hip carries about 2.5 times body weight in one-leg stance',
    ],
    steps: [
      {
        say: 'A muscle can only pull. It cannot push. Every bone movement you make is a muscle pulling on a lever. Today we count the cost of that design.',
        board: {
          title: 'BME 302 · Lesson 2: Muscles as levers',
          lines: [
            'A muscle pulls; a joint is the pivot',
            'Moments about the joint: ΣM = 0',
            'The elbow: biceps and a weight in the hand',
            'The hip: one-leg stance',
          ],
        },
      },
      { say: 'A lever has three parts: a pivot, called the fulcrum, a load, and an effort. The class of the lever depends on which of the three sits in the middle.' },
      {
        say: 'Your forearm is a class-3 lever: the effort, the biceps, pulls between the elbow, the pivot, and the hand, the load.',
        board: {
          title: 'Three classes of lever',
          lines: [
            'Class 1: fulcrum in the middle (a seesaw, the neck nodding)',
            'Class 2: load in the middle (a wheelbarrow, rising on toes)',
            'Class 3: effort in the middle (the forearm and biceps)',
            'Class 3: mechanical advantage below 1, but speed and range',
          ],
        },
      },
      {
        check: {
          ask: 'Rising onto your toes: the ball of the foot is the pivot, weight comes down through the ankle, the Achilles tendon pulls at the heel. Which class?',
          replies: ['Class 1', 'Class 2', 'Class 3'],
          right: 1,
          why: 'Going from the pivot at the ball of the foot, first the load (through the ankle) and then the effort (at the heel). The load is in the middle: class 2.',
        },
      },
      { say: 'The biceps attaches only about 4 centimeters from the elbow. A hand holding a weight is about 30 centimeters away. The biceps is at a disadvantage.' },
      {
        say: 'Isolate the forearm. The biceps pulls up, the weight pulls down, the elbow pushes down. Balance moments about the elbow, ignoring the arm’s weight.',
        board: {
          title: 'Holding 20 N in the hand',
          lines: [
            'Biceps arm 0.04 m · load arm 0.30 m · load 20 N',
            'ΣM about elbow = 0:  F × 0.04 = 20 × 0.30',
            'F = 6.0 ÷ 0.04 = 150 N',
            'Joint force: 150 − 20 = 130 N, pushing down on the forearm',
          ],
        },
      },
      { say: 'The muscle pulls 7.5 times as hard as the weight it holds, and the joint takes the leftover. A two-kilogram dumbbell asks about 150 newtons.' },
      { say: 'The forearm has weight too, say 15 newtons, acting 15 centimeters from the elbow. Add it as one more moment and the muscle works harder still.' },
      {
        lab: {
          title: 'A forearm model with a spring scale',
          at: 0,
          intro: 'Come to the demonstration table. A hinged board is our forearm, a spring scale stands in for the biceps. Hang a weight at the hand, read the scale.',
          steps: [
            {
              do: 'Hang 2 N at the hand, 30 cm from the hinge',
              see: 'The scale is hooked 4 cm from the hinge, pulling straight up to hold the board level, with the board’s own weight balanced out. It reads very close to 15 N.',
            },
            {
              do: 'Predict the reading for 4 N',
              ask: 'The weight is doubled to 4 N at the same place. What will the scale read?',
              replies: ['About 7.5 N', 'About 15 N', 'About 30 N'],
              right: 2,
              why: 'The moment of the weight doubles, so the pull needed doubles too: 4 × 0.30 ÷ 0.04 = 30 N. The muscle force is proportional to the load.',
            },
            {
              do: 'Move the scale hook out to 8 cm',
              see: 'With the 2 N weight back on, the reading falls to about 7.5 N, half as much. A longer arm for the muscle needs less force.',
            },
            {
              do: 'Slide the weight in to 15 cm',
              ask: 'With the scale back at 4 cm and 2 N at 15 cm, what do you expect?',
              replies: ['About 7.5 N', 'About 15 N', 'About 30 N'],
              right: 0,
              why: 'The load’s arm is halved, so its moment is halved, and so is the pull: 2 × 0.15 ÷ 0.04 = 7.5 N. Holding a weight close to your body is much easier.',
            },
          ],
          record: 'In your own words: write two ways to make a weight easier for the biceps to hold, and say why each works.',
          after: 'Hold loads close, and a muscle with a longer arm pulls less. That is why the tendon’s attachment point matters in surgery too.',
        },
      },
      { say: 'Engineers make the same kind of estimate for helmets, car seats and workplace tools: find the muscle and joint forces, then size the design for them.' },
      {
        say: 'Now the hip. When you walk, there is a moment in each step when one leg carries the whole body. Take single-leg stance as the model.',
        board: {
          title: 'Hip in one-leg stance (simple model)',
          lines: [
            'Body weight 720 N; the standing leg is 1/6 of it',
            'The rest, 600 N, acts 0.10 m toward the midline from the hip',
            'Abductor muscles pull 0.05 m out to the side of the joint',
            'F × 0.05 = 600 × 0.10 → F = 1,200 N',
          ],
        },
      },
      { say: 'The abductors on the side of the hip keep the pelvis level. They pull 1,200 newtons. The joint carries that plus 600 N of weight: about 1,800 N.' },
      { say: '1,800 over a body weight of 720 is 2.5 times body weight. Hips measured in patients with instrumented implants carry about that much in walking.' },
      {
        check: {
          ask: 'A patient with a sore hip holds a cane in the opposite hand. Why does it help the hip?',
          replies: ['The cane makes the body lighter', 'The cane’s upward force on the far side gives a moment, so the abductors pull less', 'The cane lengthens the standing leg', 'The cane moves the hip joint outward'],
          right: 1,
          why: 'The cane pushes up with an arm on the far side, adding a moment that helps hold the pelvis level. The muscles pull less, and so the joint carries less. Weight does not change.',
        },
      },
      {
        solve: {
          title: 'Holding a heavy bag',
          prompt: 'The biceps attaches 0.04 m from the elbow. You hold a 50 N bag in your hand, 0.35 m from the elbow, forearm horizontal. Ignoring the forearm’s weight, what force must the biceps make? (`F × 0.04 = 50 × 0.35`)',
          answer: 437.5,
          tolerance: 2,
          unit: 'N',
          hints: [
            'Balance moments about the elbow: muscle force times 0.04 m equals the bag’s weight times 0.35 m.',
            '50 × 0.35 = 17.5 N·m. Now divide by 0.04.',
          ],
          solution: 'ΣM about the elbow = 0: F × 0.04 = 50 × 0.35 = 17.5, so F = 17.5 ÷ 0.04 = 437.5 N. The muscle pulls 8.75 times the weight of the bag.',
          after: 'Nearly 440 newtons to hold a 5-kilogram bag. Modest loads in the hand hide big forces in the tendon.',
        },
      },
      {
        note: {
          prompt: 'Write the moment equation for the elbow, and name one real way to make a held weight easier on the biceps.',
          example: 'F × 0.04 = W × d, so keep the weight close (small d). Or hold it with two hands, so each arm shares it.',
        },
      },
      { pause: PAUSE },
      { say: 'A muscle on a lever: simple physics, with a big consequence. Muscles work at a mechanical disadvantage, so forces inside you dwarf the loads outside.' },
    ],
    recap: [
      'A muscle pulls at a short distance from a joint, so it works at a mechanical disadvantage, trading force for speed and range.',
      'To find a muscle force, balance moments about the joint: muscle force × its arm = load × its arm.',
      'Holding 20 N in the hand needs about 150 N from the biceps, 7.5 times the weight.',
      'In one-leg stance, the hip abductors and weight give a hip force of about 2.5 times body weight.',
    ],
    words: [
      { term: 'lever', means: 'a rigid bar that turns about a pivot, called the fulcrum' },
      { term: 'mechanical advantage', means: 'the load force divided by the effort force; below 1 means the effort must be greater' },
      { term: 'biceps', means: 'the muscle on the front of the upper arm that bends the elbow' },
      { term: 'abductors (hip)', means: 'the muscles on the side of the hip that keep the pelvis level in one-leg stance' },
      { term: 'moment arm', means: 'the perpendicular distance from a pivot to the line of a force' },
      { term: 'joint reaction force', means: 'the force the bones push on each other through a joint' },
    ],
    homework: {
      deed: 'Estimate your own biceps force holding a bag',
      how: 'Weigh a bag (a bathroom scale will do) and convert to newtons (kg × 9.81, or lb × 4.45). Hold it with your forearm horizontal. Measure with a ruler from your elbow joint (the point of the bend) to the center of your hand. Assume the biceps pulls from 4 cm out. Compute F = W × d ÷ 0.04, then repeat with the bag hung over your forearm 15 cm nearer the elbow.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bme302-3',
    title: 'Bone strength, stress and fracture',
    minutes: 13,
    goals: [
      'Compute stress, strain and stiffness (Young’s modulus) for bone',
      'Explain why bone is stiff and tough, using its two ingredients',
      'Match a type of loading to a type of fracture, and say how bone adapts',
    ],
    steps: [
      {
        say: 'Bone is one of the strongest tissues you own, and it is alive: it repairs itself and adapts to how you use it. Today: how strong, and how it breaks.',
        board: {
          title: 'BME 302 · Lesson 3: Bone strength and fracture',
          lines: [
            'Stress = force ÷ area',
            'Strain = change in length ÷ original length',
            'Stiff and strong: what is bone made of?',
            'Loads, fractures and adaptation',
          ],
        },
      },
      { say: 'Bone looks like dead white stone, but a bone has blood vessels, nerves and living cells all through it, and it repairs itself after a break.' },
      { say: 'Engineers do not ask how much force a material can take. They ask how much stress, because a thick bone takes more force than a thin one.' },
      {
        say: 'Stress is force spread over area. Strain is how much it stretches, as a fraction of its length. Young’s modulus links them: the material’s stiffness.',
        board: {
          title: 'Stress, strain, stiffness',
          lines: [
            'stress σ = F ÷ A       (N/m² = pascal, Pa; 1 MPa = 10⁶ Pa)',
            'strain ε = ΔL ÷ L      (no units, or a percent)',
            'Young’s modulus E = σ ÷ ε',
            'Cortical (hard) bone: E about 17 GPa; 1 GPa = 10⁹ Pa',
          ],
        },
      },
      {
        say: 'A worked case. Say a tibia’s hard shell has a cross-section of about 3.0 square centimeters, or 0.00030 square meters, and carries 2,100 newtons.',
        board: {
          title: 'Stress in a shin bone',
          lines: [
            'F = 2,100 N (about 3 × body weight of 700 N)',
            'A = 3.0 cm² = 3.0 × 10⁻⁴ m²',
            'σ = 2,100 ÷ 0.00030 = 7.0 × 10⁶ Pa = 7 MPa',
            'Ultimate compressive strength of cortical bone: ~170 MPa',
          ],
        },
      },
      { say: '7 megapascals against 170 is a big margin in plain squeezing. But bending and twisting raise stress far above F ÷ A, so real margins shrink fast.' },
      {
        check: {
          ask: 'Two bones carry the same force. Bone B has twice the cross-section area of bone A. What is true of the stress?',
          replies: ['Bone B has half the stress of A', 'Bone B has twice the stress of A', 'The stress is the same in both', 'It cannot be told without the length'],
          right: 0,
          why: 'Stress is F ÷ A. The same force over twice the area gives half the stress. That is why a thicker bone is safer under the same load.',
        },
      },
      { say: 'Why is bone both stiff and tough? It is a composite, two ingredients working as a team. One is stiff, the other tough.' },
      {
        say: 'The mineral is hydroxyapatite, a calcium phosphate: hard and stiff but brittle, like chalk. Collagen is a flexible protein, like rope.',
        board: {
          title: 'Bone is a composite',
          lines: [
            'Mineral (hydroxyapatite): stiff and hard, brittle alone',
            'Collagen (protein fibers): flexible and tough',
            'Cortical bone: dense outer shell',
            'Trabecular bone: spongy lattice inside, in the vertebrae and hip',
          ],
        },
      },
      {
        lab: {
          title: 'What makes a bone a bone',
          at: 0,
          intro: 'Come to the demonstration table. Three chicken bones lie on it: one fresh, one soaked in vinegar for days, one baked. We try to bend each.',
          steps: [
            {
              do: 'Bend the fresh bone',
              see: 'It resists hard. With enough force it gives a little, then snaps with a sharp crack. It is stiff and strong.',
            },
            {
              do: 'Bend the vinegar-soaked bone',
              see: 'It bends easily, like a rubbery stick, and springs back. Its shape is the same, but it has lost its stiffness.',
            },
            {
              do: 'Identify what the vinegar removed',
              ask: 'Vinegar is an acid. What did it take out of the bone?',
              replies: ['The mineral, which gives stiffness', 'The collagen, which gives toughness', 'The marrow'],
              right: 0,
              why: 'The acid dissolves calcium mineral. What remains is mostly collagen, which is flexible. Without mineral the bone is soft and bendy.',
            },
            {
              do: 'Try the baked bone',
              see: 'It feels light and dry. A light pinch crumbles it, or it snaps with almost no bend. It is brittle.',
            },
            {
              do: 'Explain what heat took away',
              ask: 'Baking dried the bone and broke down much of its protein. What does the brittle result tell you?',
              replies: ['Mineral is what lets bone bend without breaking', 'Collagen is what lets bone absorb force without snapping', 'Only marrow gives strength'],
              right: 1,
              why: 'The baked bone kept its mineral, but heat dried it and damaged its collagen, and it broke easily. Collagen lets bone take up energy and bend a little before it breaks.',
            },
          ],
          record: 'In your own words: what does the mineral give a bone, and what does the collagen give it?',
          after: 'Stiffness from mineral, toughness from collagen. Many bone diseases are a loss of one or the other.',
        },
      },
      {
        solve: {
          title: 'Stress in a thigh bone',
          prompt: 'A femur’s hard shell has a cross-section area of 4.0 cm² (0.00040 m²). It carries 3,200 N in compression. What is the stress in megapascals? (`σ = F ÷ A`)',
          answer: 8,
          tolerance: 0.1,
          unit: 'MPa',
          hints: [
            'Convert the area first: 4.0 cm² = 4.0 × 10⁻⁴ m².',
            '3,200 ÷ 0.00040 = 8,000,000 Pa. A megapascal is 1,000,000 Pa.',
          ],
          solution: 'σ = F ÷ A = 3,200 N ÷ 0.00040 m² = 8,000,000 Pa = 8 MPa.',
          after: 'Eight megapascals, far under the strength of bone. Converting cm² to m² correctly is most of the work.',
        },
      },
      {
        say: 'Bone can be loaded by pulling, squeezing, bending, twisting or shearing, and each leaves its own mark. It is strongest squeezed, weakest sheared.',
        board: {
          title: 'Loads and fractures',
          lines: [
            'Bending (a blow to the shin): transverse, straight across',
            'Twisting (a ski boot caught in snow): spiral fracture',
            'Squeezing (a fall onto the heels): compression, in a vertebra',
            'Repeated small loads: a stress fracture (fatigue)',
          ],
        },
      },
      {
        check: {
          ask: 'A runner’s shin starts to ache after weeks of heavier training, and an X-ray finds a fine crack. Which fracture type?',
          replies: ['A spiral fracture from one twist', 'A compression fracture from one fall', 'A stress fracture from many repeated loads', 'A transverse fracture from one blow'],
          right: 2,
          why: 'No single event did it. Thousands of small loads grew a crack faster than the bone could repair it. That is fatigue, the same way a paper clip breaks when you bend it back and forth.',
        },
      },
      { say: 'Bone also adapts. Julius Wolff noticed in the 1800s that bone grows thicker where it is loaded and thinner where it is not. We call it Wolff’s law.' },
      { say: 'Cells called osteoblasts build bone and osteoclasts take it down. Load tips the balance toward building. Bed rest and spaceflight tip it toward loss.' },
      {
        solve: {
          title: 'How much does bone stretch?',
          prompt: 'Cortical bone has `E` = 17 GPa (17 × 10⁹ Pa). Under a stress of 34 MPa (34 × 10⁶ Pa), what is the strain, as a percent? (`ε = σ ÷ E`)',
          answer: 0.2,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Strain = stress ÷ modulus = (34 × 10⁶) ÷ (17 × 10⁹).',
            'That is 0.002 as a fraction. Multiply by 100 for percent.',
          ],
          solution: 'ε = σ ÷ E = (34 × 10⁶) ÷ (17 × 10⁹) = 0.0020, which is 0.2%. Bone stretches very little: it begins to yield at under 1% strain.',
          after: 'Two-tenths of a percent: a 40 cm femur would change length by under 1 mm. Bones are stiff.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does Wolff’s law explain why astronauts and bed-bound patients lose bone, and why walking helps?',
          look: ['load', 'adapt', 'remodel', 'osteoblast', 'osteoclast', 'stress'],
          model: 'Bone adapts to the loads it carries. With little load, as in bed or in orbit, bone-removing cells win and it thins. Walking and lifting load the bone, so bone-building cells win and it thickens.',
        },
      },
      { pause: PAUSE },
      { say: 'Bone: a living composite, stiff from mineral, tough from collagen, rebuilt by the loads you give it. Next: the loads on a whole joint.' },
    ],
    recap: [
      'Stress is F ÷ A and strain is ΔL ÷ L. Young’s modulus E = σ ÷ ε; cortical bone is about 17 GPa.',
      'Bone is a composite: mineral gives stiffness, collagen gives toughness. Lose either and it fails.',
      'Bone is strongest squeezed and weakest sheared. Bending, twisting and repeated loads each break it in a different way.',
      'Wolff’s law: bone adapts to load. Weight-bearing builds it, disuse thins it.',
    ],
    words: [
      { term: 'stress', means: 'force per unit area inside a material: F ÷ A, in pascals' },
      { term: 'strain', means: 'the change in length of a material as a fraction of its original length' },
      { term: 'Young’s modulus', means: 'stiffness: stress divided by strain, in a material’s elastic range' },
      { term: 'cortical bone', means: 'the dense, hard outer shell of a bone' },
      { term: 'trabecular bone', means: 'the spongy lattice of thin struts inside a bone' },
      { term: 'stress fracture', means: 'a crack from many repeated loads, none strong enough to break the bone alone' },
      { term: 'Wolff’s law', means: 'bone adapts to its loads: thicker where used, thinner where not' },
    ],
    homework: {
      deed: 'Run the bone soak at home and write what you saw',
      how: 'Soak a clean chicken bone (from a cooked drumstick, with the meat removed) in a jar of white vinegar for 3 to 5 days, changing the vinegar if it clouds. Rinse and bend it. Write what you notice, then explain it using what the mineral and the collagen each do. Wash your hands well after, and do not eat the bone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bme302-4',
    title: 'Joint loads in walking and in implants',
    minutes: 13,
    goals: [
      'Describe the phases of the gait cycle and the force pattern of a step',
      'Compare the hip’s load in standing and in walking',
      'Say why body weight changes a knee’s load and why implants are designed against fatigue',
    ],
    steps: [
      {
        say: 'You have drawn forces and solved for muscles. Today we put it together in walking, the action joints exist for, and in what it does to an implant.',
        board: {
          title: 'BME 302 · Lesson 4: Joint loads in walking',
          lines: [
            'The gait cycle: stance and swing',
            'Walking is a series of one-leg stances',
            'Hip and knee loads: several times body weight',
            'Millions of cycles: fatigue in implants',
          ],
        },
      },
      { say: 'Gait labs record all of this with cameras on the joints and force plates in the floor. Then engineers compute the loads as we have been doing by hand.' },
      { say: 'One gait cycle runs from one heel strike to the next heel strike of the same foot. It is a step by each leg: two steps make one cycle.' },
      {
        say: 'The foot is down for about 60 percent of the cycle, the stance phase. It swings through the air for the other 40. Both feet touch down briefly.',
        board: {
          title: 'The gait cycle (walking)',
          lines: [
            'Stance: about 60% (heel strike → mid-stance → toe-off)',
            'Swing: about 40% (foot off the ground)',
            'Double support: both feet down, about 10% at each end of stance',
            'One leg alone carries the body in mid-stance',
          ],
        },
      },
      { say: 'Mid-stance is where lesson two returns. One foot is down, the other swinging: the hip is in one-leg stance, abductors working as we calculated.' },
      {
        say: 'Compare standing with walking. On two legs, our simple model gives each hip a third of body weight. In one-leg stance, about 2.5 times.',
        board: {
          title: 'The hip: standing vs walking',
          lines: [
            'Two-leg standing: each hip about 0.3 BW (simple model)',
            'One-leg stance (the model): about 2.5 BW',
            'Walking: about 2.5 to 3 BW (instrumented implants)',
            'Stair climbing: a little higher still',
            'Measured standing loads run higher: muscles brace the joint',
          ],
        },
      },
      {
        check: {
          ask: 'A hip carries about 2.5 BW in walking, but far less in two-leg standing. What is the main reason for the jump?',
          replies: ['Walking adds muscle weight to the leg', 'In walking, one leg carries the body and the abductors pull hard to keep the pelvis level', 'The hip joint gets smaller in walking', 'Gravity is stronger while moving'],
          right: 1,
          why: 'In one-leg stance the weight sits off the hip and the abductors must balance it with a large force. The joint adds up the weight plus that muscle pull.',
        },
      },
      {
        lab: {
          title: 'The gait on the force plate',
          at: 2,
          intro: 'Back to the treadmill. Dev, 70 kilograms, walks on the plate and then jogs. We watch the vertical force, one step at a time.',
          steps: [
            {
              do: 'Watch a walking step',
              see: 'The trace is an M: it rises to a first peak near 1.1 times his weight just after heel strike, dips to about 0.8 in mid-stance, then rises to a second peak and falls to zero at toe-off.',
            },
            {
              do: 'Explain the dip',
              ask: 'Why does the force fall below his weight in mid-stance?',
              replies: ['He is briefly accelerating downward as he passes over the planted leg', 'He briefly leaves the ground', 'The plate stops measuring'],
              right: 0,
              why: 'As the body vaults over a stiff leg, its center of mass is at its highest and is briefly accelerating down, so the net force is down and the ground pushes less than his weight.',
            },
            {
              do: 'Switch to a jog',
              see: 'The trace becomes a single sharp peak. Between steps the line drops to zero for a moment: both feet are off the ground.',
            },
            {
              do: 'Read the jogging peak',
              ask: 'The jogging peak is about 2.5 times his weight. For Dev, whose weight is 687 N, that is about…',
              replies: ['687 N', '1,720 N', '2,750 N'],
              right: 1,
              why: '2.5 × 687 N = 1,717 N. The ground pushes about 2.5 times as hard as in standing, with each landing.',
            },
          ],
          record: 'In your own words: how is a running step different from a walking step on the force plate, and what is the flight phase?',
          after: 'Walking has two peaks and never leaves the ground. Running has one big peak and a flight phase. That is the gait lab’s whole picture.',
        },
      },
      {
        say: 'The knee sees loads of the same order. In walking it carries about two to three times body weight, and more on stairs.',
        board: {
          title: 'Knee loads',
          lines: [
            'Walking on level ground: about 2 to 3 BW',
            'Stair climbing and descending: higher',
            'The load scales with body weight',
            'Lose 1 kg (9.81 N) → about 30 N less on the knee each step',
          ],
        },
      },
      { say: 'That scaling is worth knowing. Shedding body weight takes a surprisingly big load off the knee, which is one reason it is advised for knee arthritis.' },
      {
        solve: {
          title: 'The knee after weight loss',
          prompt: 'A person walks with a knee load of about 3 × body weight. If she loses 5 kg, by how many newtons does the load on her knee fall in each step? (g = 9.81 m/s²)',
          answer: 147,
          tolerance: 2,
          unit: 'N',
          hints: [
            'The weight lost is 5 kg × 9.81 m/s² = 49 N.',
            'The knee load drops by 3 times that weight.',
          ],
          solution: '5 kg × 9.81 = 49.05 N of weight lost. The knee carries 3 times body weight in walking, so the load falls by 3 × 49.05 = 147 N each step.',
          after: 'A study of overweight older adults with knee arthritis measured about four times the weight lost: more than this model. The direction is certain.',
        },
      },
      { say: 'Now the implant. It carries these loads for decades. Five thousand steps a day is around a million loading cycles a year for each leg.' },
      {
        say: 'A metal stem can survive a load well under its static strength and still break after enough repeats. That is fatigue, the paper clip again.',
        board: {
          title: 'Fatigue',
          lines: [
            'Static failure: one load above the strength',
            'Fatigue failure: millions of smaller loads, one crack',
            'Over 15 to 20 years, a stem sees 10 to 20 million cycles',
            'Design: keep stress below the fatigue limit, with margin',
          ],
        },
      },
      {
        check: {
          ask: 'A hip stem easily survives a single 3,000 N load in a test, yet cracks after years of 2,000 N loads in a patient. What is happening?',
          replies: ['The test was wrong', 'The stem is made of bone', 'Fatigue: many smaller loads grow a crack', 'The patient is too heavy for any stem'],
          right: 2,
          why: 'A material can take a load once and still fail under millions of smaller ones. This is why implants are fatigue tested for millions of cycles, often ten million, before approval.',
        },
      },
      { say: 'Stumbles matter too. A trip or a bad landing can load a hip far higher than walking does, so designers add margin for them.' },
      {
        explain: {
          ask: 'In your own words: why is the load on a hip in walking so much more than in two-leg standing?',
          look: ['one leg', 'abductors', 'moment', 'muscle', 'times body weight'],
          model: 'In walking the body is carried by one leg at a time. The weight sits off to one side of the hip, so the abductor muscles must pull hard to keep the pelvis level. The joint adds that muscle force to the weight.',
        },
      },
      { pause: PAUSE },
      { say: 'That is biomechanics: draw the forces, balance the moments, respect the materials. Next class, BME 303, asks what to make an implant from.' },
    ],
    recap: [
      'A gait cycle is about 60% stance and 40% swing. Walking never leaves the ground; running has a flight phase.',
      'In walking, force plate peaks are about 1.1 to 1.2 BW; in running they are about 2 to 3 BW.',
      'The hip carries far less in two-leg standing (about 0.3 BW in the simple model) than in walking, about 2.5 to 3 BW, as one leg carries the body.',
      'Implants see millions of cycles, so fatigue is a central design problem. Knee load scales with body weight.',
    ],
    words: [
      { term: 'gait cycle', means: 'one heel strike to the next heel strike of the same foot' },
      { term: 'stance phase', means: 'the part of the gait cycle when the foot is on the ground, about 60%' },
      { term: 'swing phase', means: 'the part of the gait cycle when the foot is in the air, about 40%' },
      { term: 'heel strike', means: 'the moment the heel first touches the ground in a step' },
      { term: 'fatigue', means: 'failure from many repeated loads, each well under the material’s single-load strength' },
      { term: 'BW (body weight)', means: 'the unit biomechanists use to compare loads: one times the person’s weight' },
    ],
    homework: {
      deed: 'Count your steps and estimate your hip’s yearly cycles',
      how: 'Use a phone’s step counter or a pedometer for three ordinary days. Average the steps per day. Multiply by 365, then divide by 2, since each leg takes half the steps. Write the answer in millions of cycles per leg per year, then multiply by 15 years to see how many cycles an implant must survive.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 60 kg person stands still on a force plate. About what does the plate read? (g = 9.81 m/s²)',
    replies: ['60 N', '600 kg', '5,886 N', '589 N'],
    right: 3,
    why: 'Standing still, the plate pushes up with the weight: 60 × 9.81 = 589 N. A force is in newtons, not kilograms.',
  },
  {
    ask: 'On a free-body diagram of a person’s whole body standing, which of these must not be drawn as a force?',
    replies: ['The weight of the body', 'The force of the floor on the feet', 'The pull of the leg muscles inside the body', 'The pull of a rope held in the hand'],
    right: 2,
    why: 'Muscles act inside the body you isolated, so their pulls cancel and are not drawn. Outside forces — gravity, the floor, a rope — are.',
  },
  {
    ask: 'A student drops quickly into a squat. Right at the start, the force plate reads less than her weight. What does that mean?',
    replies: ['She is accelerating downward', 'She is accelerating upward', 'The plate is broken', 'She weighs less during a squat'],
    right: 0,
    why: 'The net force is weight minus the plate’s push, so it points down. By ΣF = ma, she is accelerating downward. Her weight did not change.',
  },
  {
    ask: 'The biceps attaches 4 cm from the elbow. A weight of 30 N is held 24 cm from the elbow. Ignoring the forearm, what force does the biceps make?',
    replies: ['5 N', '180 N', '30 N', '720 N'],
    right: 1,
    why: 'F × 0.04 = 30 × 0.24 = 7.2 N·m, so F = 7.2 ÷ 0.04 = 180 N. The load’s arm is six times the muscle’s, so the muscle pulls six times as hard.',
  },
  {
    ask: 'Which change makes it easier for the biceps to hold a weight in the hand?',
    replies: ['Holding the weight farther from the elbow', 'Holding the weight closer to the elbow', 'Making the biceps attach closer to the elbow', 'Holding the arm farther from the body'],
    right: 1,
    why: 'Moving the load closer shortens its moment arm, so the required muscle force falls in proportion. A shorter muscle arm or a longer load arm would make it harder.',
  },
  {
    ask: 'A bone with cross-section 5.0 cm² carries 2,500 N in compression. What is the stress?',
    replies: ['5 MPa', '0.5 MPa', '12.5 MPa', '50 MPa'],
    right: 0,
    why: '5.0 cm² = 5.0 × 10⁻⁴ m². σ = 2,500 ÷ 0.00050 = 5,000,000 Pa = 5 MPa.',
  },
  {
    ask: 'A chicken bone soaked in vinegar becomes rubbery. What is the best explanation?',
    replies: ['The acid removed the mineral that gives stiffness', 'The acid removed the collagen that gives toughness', 'The acid made the bone water-soluble overall', 'The acid added minerals to the bone'],
    right: 0,
    why: 'Vinegar dissolves the calcium mineral, which makes bone stiff. The flexible collagen is left, so the bone bends.',
  },
  {
    ask: 'A skier catches a boot in the snow while turning, and the shin bone breaks in a corkscrew pattern. Which loading caused it?',
    replies: ['Compression', 'Repeated small loads', 'Tension', 'Twisting (torsion)'],
    right: 3,
    why: 'A corkscrew or spiral fracture is the mark of torsion. A straight break across suggests bending, and a crack from repeated small loads is a stress fracture.',
  },
  {
    ask: 'In which condition does Wolff’s law predict that bone will thicken?',
    replies: ['Six weeks of bed rest', 'A long spaceflight', 'A year of regular walking and lifting', 'Wearing a cast for a month'],
    right: 2,
    why: 'Bone adapts to the loads it carries. Regular weight-bearing load builds it, and bed rest, weightlessness and casts remove load and thin it.',
  },
  {
    ask: 'Why is the hip’s load in walking about 2.5 to 3 body weights, but far less in two-leg standing?',
    replies: ['The hip joint is smaller when walking', 'Gravity pulls harder on a moving person', 'The ground reaction force is lower in walking', 'Walking is a series of one-leg stances, and the abductors pull hard to keep the pelvis level'],
    right: 3,
    why: 'In one-leg stance the weight acts off to one side of the joint, so the abductors balance a large moment. The joint carries that muscle force plus the weight.',
  },
];
