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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bme302-5',
    title: 'Forces at an angle: the arm held out to the side',
    minutes: 13,
    goals: [
      'Split a muscle force into components along and across a bone',
      'Find the deltoid force that holds the arm out to the side',
      'Catch the two commonest angle mistakes before they reach an answer',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the tools: free-body diagrams and moments. In this unit you use them on harder cases until they feel ordinary. First, angles.',
        board: {
          title: 'BME 302 · Lesson 5: Forces at an angle',
          lines: [
            'Muscles rarely pull straight across a bone',
            'Split a force into two components',
            'Only the part across the bone turns it',
            'Worked case: the arm held out to the side',
          ],
        },
      },
      { say: 'In lesson 2 the biceps pulled straight up on a level forearm. Real muscles pull at a slant, and the slant changes everything.' },
      {
        say: 'A force at an angle θ to a bone has two parts. The part along the bone squeezes the joint. The part across the bone turns it.',
        board: {
          title: 'Components of a muscle force',
          lines: [
            'Across the bone (turns it):  F⊥ = F × sin θ',
            'Along the bone (squeezes the joint):  F∥ = F × cos θ',
            'θ = the angle between the muscle and the bone',
            'Moment = F⊥ × distance along the bone to the attachment',
          ],
        },
      },
      {
        check: {
          ask: 'A muscle pulls on a bone at 10° to its length. Which part of its force is bigger?',
          replies: ['The part across the bone, which turns it', 'The part along the bone, which squeezes the joint', 'They are equal at any angle'],
          right: 1,
          why: 'cos 10° is about 0.98 and sin 10° about 0.17. At a shallow angle nearly all of the pull squeezes the joint and only a small part turns the bone.',
        },
      },
      { say: 'Now the worked case. Hold your arm straight out to the side, level. The deltoid, over the shoulder, holds it there. How hard does it pull?' },
      {
        say: 'Here is the model for a 700-newton person. The arm weighs about 5% of the body. The deltoid attaches 15 cm out and pulls at 15° to the arm.',
        board: {
          title: 'Arm held out level (worked)',
          lines: [
            'Arm weight 35 N, acting 0.30 m from the shoulder',
            'Deltoid at 0.15 m, pulling at 15° to the arm',
            'ΣM: F × sin 15° × 0.15 = 35 × 0.30 = 10.5 N·m',
            'F = 10.5 ÷ (0.2588 × 0.15) = 270 N',
            'Joint: about 261 N along the arm, 35 N down: 264 N',
          ],
        },
      },
      { say: 'The deltoid pulls 270 newtons to hold up a 35-newton arm, almost eight times its weight. The slant is what costs so much.' },
      { say: 'Most of the 270 N runs along the arm, into the shoulder socket. That is why lifting the arm overhead loads a sore shoulder so heavily.' },
      {
        solve: {
          title: 'The arm out, with a weight',
          prompt: 'The same arm (35 N at 0.30 m; deltoid at 0.15 m, pulling at 15°) now holds a 20 N weight in the hand, 0.60 m from the shoulder. What force must the deltoid make? (sin 15° = 0.2588)',
          answer: 580,
          tolerance: 4,
          unit: 'N',
          hints: [
            'Add both moments about the shoulder: 35 × 0.30 plus 20 × 0.60.',
            '22.5 N·m in all. Divide by the deltoid’s working arm, 0.2588 × 0.15 = 0.0388 m.',
          ],
          solution: 'Moments about the shoulder: 35 × 0.30 + 20 × 0.60 = 10.5 + 12 = 22.5 N·m. Deltoid: F × 0.2588 × 0.15 = 22.5, so F = 22.5 ÷ 0.0388 ≈ 580 N.',
          after: 'Two kilograms in a straight-armed hand more than doubles the deltoid’s work. Bend the elbow and bring it in, and it falls fast.',
        },
      },
      {
        say: 'Before you trust an answer, run three checks. They catch most mistakes, including the ones experienced engineers still make.',
        board: {
          title: 'Check your own answer',
          lines: [
            'Is the calculator in degrees, not radians?',
            'Did you use the arm ACROSS the force, not along it?',
            'Is the muscle force bigger than the load? It should be',
            'Do the units come out in newtons?',
          ],
        },
      },
      { say: 'A sanity check helps too: a muscle with a short arm must always pull harder than the load it holds. If your answer is smaller, look again.' },
      { say: 'Radians catch everyone once. sin 15 in radians is 0.65, not 0.26, and your deltoid force comes out two and a half times too small.' },
      {
        lab: {
          title: 'The arm model at three angles',
          at: 0,
          intro: 'Come to the demonstration table. The hinged board is an arm now, held level by a cord to a spring scale. We change the cord’s angle and watch.',
          steps: [
            {
              do: 'Hang 2 N at 0.30 m; cord at 15°',
              see: 'The cord is tied 0.15 m from the hinge and runs up at 15°. The board hangs level and the scale reads about 15.5 N.',
            },
            {
              do: 'Predict the reading at 30°',
              ask: 'The cord is moved to pull at 30° to the board, from the same point. What will the scale read?',
              replies: ['About 31 N', 'About 8 N', 'About 15.5 N, no change'],
              right: 1,
              why: 'sin 30° is 0.5, nearly double sin 15°, so the part across the board doubles for the same pull. The pull needed nearly halves: 0.6 ÷ (0.5 × 0.15) = 8 N.',
            },
            {
              do: 'Set the cord straight up, at 90°',
              see: 'The reading falls to about 4 N. Every bit of the pull now turns the board; none of it squeezes the hinge.',
            },
            {
              do: 'Feel the hinge pin as the angle drops',
              see: 'At 15° the pin is pressed hard into its socket; at 90° it barely presses. The shallow pull spends its force on the joint.',
            },
          ],
          record: 'In your own words: why does a muscle that pulls at a shallow angle have to pull so hard, and where does the extra force go?',
          after: 'Muscle angles change as a joint moves. That is why the same weight feels heavier at some points of a lift than at others.',
        },
      },
      {
        check: {
          ask: 'A classmate gets a deltoid force of 105 N holding up a 35 N arm with this model. What most likely went wrong?',
          replies: ['Nothing; 105 N is right', 'The calculator was in radians', 'He forgot the arm’s weight', 'He used kilograms'],
          right: 1,
          why: 'sin 15 in radians is about 0.65, two and a half times sin 15°. That makes the force 2.5 times too small: about 105 N instead of 270 N.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when a muscle pulls at an angle to a bone, what does each part of its force do?',
          look: ['across', 'along', 'turn', 'joint', 'sin', 'cos'],
          model: 'The part across the bone, F sin θ, makes the moment that turns it. The part along the bone, F cos θ, does not turn it but pushes the bone into the joint. A shallow angle means a big pull, most of it squeezing the joint.',
        },
      },
      { pause: PAUSE },
      { say: 'Physical therapists use this when they have a sore shoulder lift with the elbow bent and the arm low: a shorter arm and a kinder angle.' },
      { say: 'You can now handle a slanted muscle. Next lesson the same method meets the body’s most famous hard case: lifting with your back.' },
    ],
    recap: [
      'A force at angle θ to a bone splits into F sin θ across it (which turns it) and F cos θ along it (which squeezes the joint).',
      'Holding a 35 N arm out level takes about 270 N from the deltoid, at 15°, and puts about 264 N on the shoulder.',
      'A weight far out in a straight-armed hand adds a large moment: 20 N at 0.60 m more than doubles the deltoid force.',
      'Check: degrees not radians, the arm across the force, muscle bigger than load, units in newtons.',
    ],
    words: [
      { term: 'component', means: 'one of the parts a force is split into, along chosen directions' },
      { term: 'line of action', means: 'the line along which a force acts; its moment arm is measured across it' },
      { term: 'deltoid', means: 'the muscle capping the shoulder that lifts the arm out to the side' },
      { term: 'abduction', means: 'moving a limb away from the midline of the body, such as raising the arm sideways' },
      { term: 'compressive joint force', means: 'the part of a joint force that presses the two bones together' },
    ],
    homework: {
      deed: 'Work the deltoid force for your own arm, two ways',
      how: '1. Weigh yourself and take 5% of your weight in newtons as one arm’s weight (kg × 9.81 × 0.05).\n2. Measure shoulder to fingertips; the arm’s weight acts about 0.4 of that length out.\n3. Use the model: deltoid at 15 cm, pulling at 15°.\n4. Work the deltoid force with your arm empty, then holding a full water bottle in the hand.\n5. Write both answers on paper with your free-body diagram, and run the four checks from the board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bme302-6',
    title: 'Lifting and the low back',
    minutes: 13,
    goals: [
      'Model the low back as a lever about the L5/S1 disc',
      'Estimate the back muscle force and the disc compression in a lift',
      'Compare the estimate with the NIOSH limits and name the fix that matters most',
    ],
    steps: [
      {
        say: 'Back injuries from lifting are among the commonest injuries at work. Today you estimate the load on the low back, the way ergonomists do.',
        board: {
          title: 'BME 302 · Lesson 6: Lifting and the low back',
          lines: [
            'The pivot: the disc between L5 and the sacrum',
            'The effort: the back extensor muscles, about 5 cm behind it',
            'The loads: the upper body and the thing lifted',
            'Result: a big muscle force, a bigger disc force',
          ],
        },
      },
      { say: 'Bend forward to pick something up. Your upper body is now a long lever, pivoting at the lowest disc of your spine, called L5/S1.' },
      { say: 'The back extensor muscles, the erector spinae, run up behind the spine. Their arm about the disc is short, about 5 centimeters.' },
      {
        say: 'Take a 700-newton person. The head, arms and trunk weigh about 450 N here. Bent forward, their weight acts 0.25 m in front of the disc.',
        board: {
          title: 'A bent-over lift (worked)',
          lines: [
            'Upper body 450 N at 0.25 m · box 150 N at 0.40 m',
            'ΣM: F × 0.05 = 450 × 0.25 + 150 × 0.40 = 172.5 N·m',
            'F = 172.5 ÷ 0.05 = 3,450 N',
            'Disc compression ≈ F + 450 + 150 ≈ 4,050 N',
          ],
        },
      },
      { say: 'The disc force is roughly the muscle force plus the weights, because both pull the vertebrae together along the spine. It is an estimate.' },
      { say: 'A 15-kilogram box, and the disc carries about 4,000 newtons: nearly six times body weight. The upper body’s own weight does most of the harm.' },
      {
        say: 'NIOSH, the U.S. agency for workplace safety research, set limits for disc compression from lab studies of spines. Compare against them.',
        board: {
          title: 'NIOSH compression limits',
          lines: [
            'Below 3,400 N: most workers tolerate it',
            '3,400 N: the action limit, where risk begins to rise',
            '6,400 N: the maximum, which few workers can sustain',
            'This simple model ignores the trunk angle and the abdomen',
          ],
        },
      },
      {
        check: {
          ask: 'Our estimate is 4,050 N. How does it compare with the NIOSH limits?',
          replies: ['Below the action limit, so safe', 'Above the action limit but below the maximum', 'Above the maximum limit', 'The limits do not apply to boxes'],
          right: 1,
          why: '4,050 N is over 3,400 N, where risk starts to rise, but under 6,400 N. It is a lift to redesign, not one to forbid outright.',
        },
      },
      { say: 'Now the fix. Bring the box in to 0.20 m and the box’s moment halves. Bend less, and the upper body’s arm shrinks too. Both lower the disc force.' },
      {
        say: 'Ergonomists keep a short list of fixes, in this order: change the job first, then the tools, and only then train the person.',
        board: {
          title: 'Fixing a lift, best first',
          lines: [
            'Remove the lift: a conveyor, a lift table, a cart',
            'Raise the start: no lifts from the floor',
            'Bring it close: handles, smaller boxes',
            'Lighten it: split the load, or lift in pairs',
            'Last of all: training in how to lift',
          ],
        },
      },
      { say: 'Training alone has a poor record in studies of back injury. Changing the lift itself works better, which is why it comes first.' },
      { say: 'Studies find that keeping the load close matters more than squat versus stoop. A squat helps when the box fits between the knees.' },
      {
        solve: {
          title: 'The muscle force in a lift',
          prompt: 'A worker’s upper body weighs 400 N and acts 0.20 m in front of the L5/S1 disc. He holds a 100 N box 0.30 m in front of it. The back muscles act 0.05 m behind the disc. What force must they make?',
          answer: 2200,
          tolerance: 10,
          unit: 'N',
          hints: [
            'Add the two moments about the disc: 400 × 0.20 and 100 × 0.30.',
            '80 + 30 = 110 N·m. Divide by the muscles’ arm, 0.05 m.',
          ],
          solution: 'Moments about L5/S1: 400 × 0.20 + 100 × 0.30 = 80 + 30 = 110 N·m. The muscles balance it: F × 0.05 = 110, so F = 2,200 N.',
          after: 'Add the 500 N of weight and the disc carries about 2,700 N, under the action limit. Closer and more upright is the whole trick.',
        },
      },
      {
        lab: {
          title: 'A box held close and far',
          at: 2,
          intro: 'Come to the treadmill. Dev stands on the force plate with a light 5 kg box. Muscle sensors (EMG) on his lower back feed the monitor.',
          steps: [
            {
              do: 'Dev holds the box against his belly',
              see: 'The plate reads about 736 N, his weight plus the box. The back EMG trace shows a low, quiet signal.',
            },
            {
              do: 'Dev holds it out at arm’s length',
              see: 'The plate still reads about 736 N. The back EMG trace jumps to several times its height and gets noisier.',
            },
            {
              do: 'Explain why the plate did not change',
              ask: 'The plate reads the same both ways. Did the load on his spine stay the same?',
              replies: ['Yes, the plate shows the total load', 'No; the plate sees only outside forces, and the muscles and disc are inside', 'No, the plate is broken'],
              right: 1,
              why: 'The ground pushes up with weight plus box either way. The muscle and disc forces are internal; only a model, or the EMG, shows that they rose.',
            },
            {
              do: 'Dev bends forward with no box',
              see: 'The EMG rises well above the upright, empty-handed level. The upper body alone, held out in front, makes the back work.',
            },
          ],
          record: 'In your own words: why can the force plate not tell you the load on the spine, and what did the EMG add?',
          after: 'Outside forces you measure; inside forces you model. Good engineers do both and check one against the other.',
        },
      },
      {
        check: {
          ask: 'Which change cuts the back muscle force most for a 15 kg box lifted from a table?',
          replies: ['Lifting faster', 'Wearing a back belt', 'Holding the box against the body instead of at arm’s length', 'Breathing out while lifting'],
          right: 2,
          why: 'The moment is force times distance. Halving the box’s distance halves its moment. Speed adds force, and belts have not been shown to prevent back injury in workers.',
        },
      },
      {
        note: {
          prompt: 'Write the moment equation for the low back, and the two changes to a lift that most reduce the disc force.',
          example: 'F × 0.05 = W_upper × d_upper + W_box × d_box. Keep the box close (small d_box) and the trunk more upright (small d_upper).',
        },
      },
      { pause: PAUSE },
      { say: 'If a worker already has back pain, the job goes to a doctor or an occupational health nurse. The engineer fixes the lift, not the person.' },
      { say: 'Next lesson we leave muscles and return to bone, to answer a harder question: why do bones and implants break in bending, not squeezing?' },
    ],
    recap: [
      'The low back is a lever about the L5/S1 disc, with the back muscles only about 5 cm behind it.',
      'Muscle force = (upper body × its arm + load × its arm) ÷ 0.05 m. Disc compression is roughly that plus the weights.',
      'NIOSH: under 3,400 N most workers tolerate it; above it risk rises; 6,400 N is the maximum.',
      'Keeping the load close and the trunk upright matters more than squat versus stoop.',
    ],
    words: [
      { term: 'L5/S1', means: 'the disc between the last lumbar vertebra and the sacrum; it carries the most load in lifting' },
      { term: 'erector spinae', means: 'the long back muscles beside the spine that straighten it' },
      { term: 'disc compression', means: 'the force squeezing a spinal disc between two vertebrae' },
      { term: 'NIOSH', means: 'the U.S. National Institute for Occupational Safety and Health, which researches workplace safety' },
      { term: 'action limit', means: 'the NIOSH disc compression of 3,400 N, where the risk of injury begins to rise' },
      { term: 'EMG', means: 'electromyography: recording the electrical activity of a muscle with sensors' },
    ],
    homework: {
      deed: 'Photograph a light lift and estimate your back muscle force',
      how: '1. Choose a LIGHT object, under 5 kg, such as a laundry basket or a bag of books. Nothing heavy.\n2. Have someone photograph you from the side, bent to pick it up, with a ruler or a known object in the picture for scale.\n3. On the photo, estimate how far in front of your low back your chest’s middle and the object are.\n4. Take your upper body as 65% of your weight. Work the muscle force with the 0.05 m arm.\n5. Do it again with the object held close, and write both numbers under the photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bme302-7',
    title: 'Bending stress: why bones are hollow tubes',
    minutes: 14,
    goals: [
      'Work a bending stress with σ = M × c ÷ I for a hollow tube',
      'Explain why a hollow tube is stronger in bending than a solid rod of the same mass',
      'Catch the unit and radius mistakes that wreck bending answers',
    ],
    steps: [
      {
        say: 'In lesson 3 you found that squeezing stress in a bone is small. Bending is another matter. Today you work it, and see why bones are built as tubes.',
        board: {
          title: 'BME 302 · Lesson 7: Bending stress',
          lines: [
            'Bending stress: σ = M × c ÷ I',
            'M: the bending moment at the section',
            'c: the distance from the center to the outer surface',
            'I: the second moment of area, how far the material is spread out',
          ],
        },
      },
      { say: 'When a bone bends, one side is stretched and the other squeezed. The stress is zero at the middle and greatest at the outer surface.' },
      {
        say: 'For a round tube, I depends on the fourth power of the diameters. Material far from the center counts for much more than material near it.',
        board: {
          title: 'Second moment of area (round sections)',
          lines: [
            'Solid rod:  I = π D⁴ ÷ 64',
            'Hollow tube:  I = π (D⁴ − d⁴) ÷ 64',
            'c = D ÷ 2, the outer RADIUS',
            'Work in mm: then M in N·mm gives σ in MPa (N/mm²)',
          ],
        },
      },
      {
        say: 'A worked case: a shin bone as a tube, 25 mm across outside and 15 mm inside, bent by a blow with a moment of 100 N·m.',
        board: {
          title: 'A tibia in bending (worked)',
          lines: [
            'I = π (25⁴ − 15⁴) ÷ 64 = 16,690 mm⁴',
            'M = 100 N·m = 100,000 N·mm · c = 12.5 mm',
            'σ = 100,000 × 12.5 ÷ 16,690 = 75 MPa',
            'The same bone squeezed by 700 N: σ = 700 ÷ 314 = 2.2 MPa',
          ],
        },
      },
      { say: 'Seventy-five against two: bending raises the stress over thirty times. Bone is weakest in tension, near 130 MPa, so the stretched side breaks first.' },
      {
        check: {
          ask: 'A bone bends under a blow. Where does the crack usually begin?',
          replies: ['At the center of the bone', 'On the squeezed side', 'On the stretched side, at the outer surface', 'At the bone’s ends'],
          right: 2,
          why: 'Stress is highest at the outer surface, and bone is weaker in tension than in compression. The crack starts on the stretched side and runs across.',
        },
      },
      { say: 'Now the reason bones are hollow. Take the same amount of bone, 314 square millimeters, and make it a solid rod instead. It comes out 20 mm across.' },
      { say: 'The solid rod’s I is only 7,850 mm⁴. Under the same 100 N·m its stress is about 127 MPa, near breaking. The tube: 75. Same mass, far stronger.' },
      {
        lab: {
          title: 'A tube and a rod of the same mass',
          at: 0,
          intro: 'Come to the demonstration table. Two plastic bars of the same length and the same mass: one solid, one a hollow tube. Each is clamped at one end.',
          steps: [
            {
              do: 'Hang 5 N from the end of the solid rod',
              see: 'The rod’s free end sags about 12 mm on the dial gauge.',
            },
            {
              do: 'Predict the tube’s sag',
              ask: 'The same 5 N hangs from the end of the hollow tube. What do you expect?',
              replies: ['It sags more, being hollow', 'It sags less, its material is farther out', 'It sags the same, the mass is equal'],
              right: 1,
              why: 'Stiffness in bending follows I, and the tube’s material sits farther from the center. It sags less, here about half, under the same load.',
            },
            {
              do: 'Hang the 5 N from the tube',
              see: 'The tube sags about 6 mm. Half the sag, with the same weight of plastic.',
            },
            {
              do: 'Twist each bar by hand',
              see: 'The tube also resists twisting far better. Torsion stress follows the same rule: material far from the center does the work.',
            },
          ],
          record: 'In your own words: why does nature, and an implant designer, put material far from the center of a long bone?',
          after: 'A femur, a bicycle frame and a hip stem’s neck all follow the same rule. It is cheap strength.',
        },
      },
      {
        say: 'Bending answers go wrong in three ways. Check for each one every time before you believe a number.',
        board: {
          title: 'The three bending mistakes',
          lines: [
            'Mixing units: N·m with mm (a factor of 1,000)',
            'Using the diameter for c instead of the radius (doubles σ)',
            'Forgetting the fourth power in I',
            'Check: is σ under bone’s ~130 MPa tension strength?',
          ],
        },
      },
      {
        solve: {
          title: 'Bending stress in a femur',
          prompt: 'Model a femur shaft as a tube 30 mm across outside and 20 mm inside. A fall bends it with a moment of 120 N·m. What is the bending stress at its surface, in MPa? (`I = π(D⁴ − d⁴) ÷ 64`, `σ = M c ÷ I`)',
          answer: 56.4,
          tolerance: 0.6,
          unit: 'MPa',
          hints: [
            'I = π × (810,000 − 160,000) ÷ 64 = about 31,900 mm⁴. Use M = 120,000 N·mm.',
            'c is the outer radius, 15 mm. σ = 120,000 × 15 ÷ 31,907.',
          ],
          solution: 'I = π(30⁴ − 20⁴) ÷ 64 = π × 650,000 ÷ 64 = 31,907 mm⁴. M = 120,000 N·mm, c = 15 mm. σ = 120,000 × 15 ÷ 31,907 = 56.4 MPa. That is under half of bone’s tensile strength.',
          after: 'A safety factor of a little over two against 130 MPa. A worse fall, or thinner bone from osteoporosis, uses it up.',
        },
      },
      {
        check: {
          ask: 'Your answer for a bending stress comes out at 56,400 MPa. What is the most likely mistake?',
          replies: ['The diameter was used for c', 'The moment was left in N·m while I was in mm⁴', 'The fourth power was left out', 'Nothing; bone is very strong'],
          right: 1,
          why: 'An answer exactly 1,000 times too big is a units slip: 120 N·m is 120,000 N·mm. Mixing them makes the stress a thousand times off.',
        },
      },
      { say: 'Implant designers use the same sum. A hip stem’s neck is the part that bends most, so its diameter is chosen by M c ÷ I, then fatigue tested.' },
      { say: 'Twisting works the same way: shear stress is T × r ÷ J, and for a round section J is simply 2I. A tube wins again.' },
      { say: 'This is also why osteoporosis is dangerous. The bone thins from the inside and the outside, I falls fast, and an ordinary fall becomes a fracture.' },
      {
        explain: {
          ask: 'In your own words: why is a hollow tube stronger in bending than a solid rod with the same mass?',
          look: ['far', 'center', 'I', 'fourth power', 'stress', 'outer'],
          model: 'Bending stress is M c ÷ I, and I grows with the fourth power of the distance from the center. Putting the same material farther out raises I a lot, so the stress under the same moment falls.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now size a bone or an implant in bending. Next lesson: real gait data, and how to check that the numbers in front of you are believable.' },
    ],
    recap: [
      'Bending stress is σ = M × c ÷ I. It is zero at the center and greatest at the outer surface.',
      'For a tube, I = π(D⁴ − d⁴) ÷ 64. Material far from the center adds most to I.',
      'Bending raises stress far above simple squeezing; bone breaks first on the stretched side, near 130 MPa.',
      'Check units (N·mm with mm), use the outer radius for c, and keep the fourth power.',
    ],
    words: [
      { term: 'bending moment', means: 'the moment that bends a beam or bone at a given cross-section' },
      { term: 'second moment of area (I)', means: 'a measure of how far a section’s material is spread from its center; it sets bending stiffness' },
      { term: 'neutral axis', means: 'the line through a bent section where the stress is zero' },
      { term: 'tensile strength', means: 'the stress at which a material breaks when pulled; about 130 MPa for cortical bone' },
      { term: 'osteoporosis', means: 'a disease in which bone loses mass and becomes weaker and easier to break' },
    ],
    homework: {
      deed: 'Bend paper rods and tubes of equal mass and log the sag',
      how: '1. Take three sheets of the same paper. Roll one tightly into a solid rod and one loosely into a hollow tube; fold the third flat.\n2. Tape each so one end hangs over a table edge by 15 cm, held down by a book.\n3. Hang the same coin or clip from each free end and measure the sag with a ruler.\n4. Make a small table: shape, sag in mm. Write two sentences on why the tube did best, using I.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bme302-8',
    title: 'Reading gait data and checking the numbers',
    minutes: 13,
    goals: [
      'Read a running force curve: impact peak, active peak and loading rate',
      'Compute a loading rate in body weights per second',
      'Check data with units, ranges and symmetry before trusting it',
    ],
    steps: [
      {
        say: 'Labs make more data than anyone can read. The skill is knowing what a curve should look like, and spotting when it does not.',
        board: {
          title: 'BME 302 · Lesson 8: Reading gait data',
          lines: [
            'The parts of a running force curve',
            'Loading rate: how fast the force rises',
            'Impulse: the area under the curve',
            'Checks: units, ranges, symmetry',
          ],
        },
      },
      { say: 'In lesson 4 you saw that walking peaks near 1.2 body weights and running near 2 to 3. Now look at the shape of the running curve, not just its peak.' },
      {
        say: 'A heel-striking runner’s curve has two humps. A sharp early spike as the heel lands, then a broad, higher peak as the body is pushed up and on.',
        board: {
          title: 'A running step on the force plate',
          lines: [
            'Impact peak: about 1.5 to 2 BW, in the first 20 to 50 ms',
            'Active peak: about 2.5 BW, near mid-stance',
            'Contact time: about 0.2 to 0.3 s',
            'Forefoot landers often show no sharp impact peak',
          ],
        },
      },
      {
        say: 'The loading rate is how fast the force climbs to the impact peak. Researchers study it as one possible factor in running injuries.',
        board: {
          title: 'Loading rate (worked)',
          lines: [
            'Rise from 0 to 1,400 N in 0.025 s',
            'Rate = 1,400 ÷ 0.025 = 56,000 N/s',
            'Runner weighs 700 N → 56,000 ÷ 700 = 80 BW/s',
            'Divide by body weight so runners can be compared',
          ],
        },
      },
      {
        solve: {
          title: 'A runner’s loading rate',
          prompt: 'A 700 N runner’s force rises from 0 to 1,050 N in 0.030 s at heel strike. What is the loading rate in body weights per second?',
          answer: 50,
          tolerance: 0.5,
          unit: 'BW/s',
          hints: [
            'Rate in N/s = 1,050 ÷ 0.030.',
            '35,000 N/s. Divide by the runner’s weight, 700 N.',
          ],
          solution: '1,050 N ÷ 0.030 s = 35,000 N/s. In body weights: 35,000 ÷ 700 = 50 BW/s.',
          after: 'Fifty body weights a second. Dividing by body weight is what lets a lab compare a 50 kg runner with a 90 kg one.',
        },
      },
      {
        lab: {
          title: 'Heel strike and forefoot landing',
          at: 2,
          intro: 'Come to the treadmill. Its belt has force sensors under it. Dev will run at an easy pace, first landing on his heels, then on the balls of his feet.',
          steps: [
            {
              do: 'Dev runs landing on his heels',
              see: 'Each step shows a sharp spike to about 1.7 BW within 30 ms, a small dip, then a broad peak near 2.5 BW.',
            },
            {
              do: 'Dev switches to a forefoot landing',
              see: 'The sharp spike is gone. The force rises smoothly to a single broad peak, still near 2.5 BW.',
            },
            {
              do: 'Compare the two',
              ask: 'Which changed between the two landings?',
              replies: ['The active peak more than doubled', 'The early impact spike, and so the loading rate', 'Nothing at all'],
              right: 1,
              why: 'The landing changes how the force starts. The active peak is set by pushing the body up and on, so it barely moves. A forefoot landing loads the calf and Achilles more instead.',
            },
            {
              do: 'Check left against right',
              see: 'Left and right active peaks read 2.49 and 2.52 BW. Under two percent apart: a healthy, even runner.',
            },
          ],
          record: 'In your own words: what does the impact peak tell you, and why is a lower one not simply “better”?',
          after: 'Changing how you land moves load from one tissue to another. Nobody has shown one landing style is safest for everyone.',
        },
      },
      { say: 'Do not read too much into one number. Studies disagree on whether a high loading rate causes injury. It is a factor that is watched, not a verdict.' },
      { say: 'The area under a force curve is the impulse. Take away body weight, and that area equals the change in the body’s momentum.' },
      {
        check: {
          ask: 'A 70 kg person’s net upward impulse in a jump push-off is 140 N·s. What is the take-off speed?',
          replies: ['0.5 m/s', '2.0 m/s', '9,800 m/s', '70 m/s'],
          right: 1,
          why: 'Impulse equals change of momentum: 140 = 70 × v, so v = 2.0 m/s. That carries the center of mass up about v² ÷ 2g = 0.20 m.',
        },
      },
      {
        say: 'Before you report any number, check it four ways. Data from a real lab goes wrong more often than people think.',
        board: {
          title: 'Four checks on gait data',
          lines: [
            'Units: newtons, or divided by body weight? Say which',
            'Range: standing reads 1.0 BW; walking peaks ~1.2',
            'Symmetry: left and right within about 10%',
            'Zero: the plate reads 0 with nobody on it',
          ],
        },
      },
      { say: 'Here is a real trap. A plate that reads 40 N with nobody on it adds 40 N to everything. Marisol zeroes every plate before each session.' },
      {
        check: {
          ask: 'A file says a person’s walking force peaks at 7.8 BW. What should you do first?',
          replies: ['Report it as a remarkable result', 'Suspect the data: check units, body weight and the plate’s zero', 'Average it with the other leg', 'Delete the file'],
          right: 1,
          why: 'Walking peaks near 1.2 BW. 7.8 is far outside the range, so suspect an error, such as kilograms used for weight, before believing it. Never delete raw data.',
        },
      },
      { say: 'And never edit raw data to make it look right. Mark the bad trial, say why, and keep the original file. That is how a lab stays honest.' },
      { say: 'Write down every check you made. A result with its checks beside it can be trusted by someone who was not in the room.' },
      {
        note: {
          prompt: 'List the four checks you will run on any force data, and one wrong number each would catch.',
          example: 'Units: a weight in kg not N. Range: 7.8 BW walking. Symmetry: one leg 30% off. Zero: 40 N with nobody on it.',
        },
      },
      { pause: PAUSE },
      { say: 'Gait labs, shoe companies and sports teams all run these checks. The engineer who catches the bad trial early saves everyone a week.' },
      { say: 'That ends Practice. You can model, compute and check. Next unit, you do it as the job is done: for a manager, a patient’s team, a test lab.' },
    ],
    recap: [
      'A heel-strike running curve has a sharp impact peak (about 1.5 to 2 BW) and a broader active peak (about 2.5 BW).',
      'Loading rate = force rise ÷ time, divided by body weight to compare runners: tens of BW per second.',
      'Net impulse (area under the curve, less body weight) equals the change of momentum.',
      'Check units, ranges, symmetry and the plate’s zero before any number leaves your hands.',
    ],
    words: [
      { term: 'impact peak', means: 'the sharp early spike in a running force curve as the foot lands' },
      { term: 'active peak', means: 'the broad, larger peak near mid-stance as the body is pushed up and forward' },
      { term: 'loading rate', means: 'how fast the force rises at landing, in N/s or body weights per second' },
      { term: 'impulse', means: 'force multiplied by time, the area under a force–time curve' },
      { term: 'symmetry', means: 'how closely the left and right sides match in a measure' },
      { term: 'zeroing', means: 'setting a sensor to read zero with no load, before measuring' },
    ],
    homework: {
      deed: 'Check a real gait dataset or your own step counts for errors',
      how: '1. Open a phone health app that records walking (steps, cadence or walking asymmetry, if your phone has it), or a free public gait dataset.\n2. Pick one week of numbers.\n3. Run the four checks: units, a believable range, left against right if you have them, and a zero or missing day.\n4. Write a short list: each check, what you found, and one number you would question and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bme302-9',
    title: 'On the job: a lifting assessment at a warehouse',
    minutes: 14,
    goals: [
      'Measure a real lift and work its NIOSH recommended weight limit',
      'Use the lifting index to say how risky a lift is',
      'Write a short memo to a manager with the finding and one fix',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is paid for. Our first client: a small warehouse. The manager writes that two packers have hurt their backs this year.',
        board: {
          title: 'BME 302 · Lesson 9: A lifting assessment',
          lines: [
            'The client: a warehouse manager',
            'The job: packers lift 15 kg totes from a low shelf',
            'The tool: the NIOSH Revised Lifting Equation',
            'The result: a lifting index and a memo',
          ],
        },
      },
      { say: 'Ergonomists, safety engineers and biomechanists do this work. You visit, watch the job, measure it with a tape and a phone, and work the numbers.' },
      { say: 'Lesson 6’s disc model needs body measurements you rarely have on a shop floor. NIOSH built an equation from that research that needs only a tape.' },
      {
        say: 'The recommended weight limit, RWL, starts at 23 kg for an ideal lift, then shrinks by a factor for each thing that makes the lift worse.',
        board: {
          title: 'NIOSH Revised Lifting Equation (metric)',
          lines: [
            'RWL = 23 kg × HM × VM × DM × AM × FM × CM',
            'HM = 25 ÷ H   (H: hands out from the ankles, cm)',
            'VM = 1 − 0.003 × |V − 75|   (V: hand height at start)',
            'DM = 0.82 + 4.5 ÷ D   (D: vertical travel, cm)',
            'AM: twist · FM: how often (table) · CM: handles',
          ],
        },
      },
      { say: 'Each factor is 1 at its best and smaller otherwise. Hands far out, a start near the floor, twisting, frequent lifts or poor handles all cut the limit.' },
      {
        say: 'At the warehouse you measure one packer’s lift from the low shelf to the packing table.',
        board: {
          title: 'The tote lift (worked)',
          lines: [
            'H = 40 → HM 0.625 · V = 15 → VM 0.82 · D = 60 → DM 0.895',
            'No twist: AM 1.0 · good handles: CM 1.0',
            '1 lift a minute, under an hour: FM 0.94',
            'RWL = 23 × 0.625 × 0.82 × 0.895 × 0.94 = 9.9 kg',
          ],
        },
      },
      {
        say: 'The lifting index is the real load divided by the RWL. It is the one number a manager will remember, so give it plainly.',
        board: {
          title: 'Lifting index (LI)',
          lines: [
            'LI = load ÷ RWL = 15 ÷ 9.9 = 1.5',
            'LI at or under 1: nearly all workers can do it safely',
            'LI over 1: risk rises for some workers; redesign',
            'LI over 3: many workers at high risk',
          ],
        },
      },
      {
        check: {
          ask: 'The tote lift has a lifting index of 1.5. What should the memo say?',
          replies: ['The lift is safe as it is', 'The packers are lifting wrongly', 'The lift raises the risk for some workers and should be redesigned', 'No one may lift totes at all'],
          right: 2,
          why: 'Over 1, risk rises for some workers, so the job should change. It is not a reason to blame the packers or to ban lifting.',
        },
      },
      { say: 'Now the fix. Move the totes from the low shelf to one at waist height and set the table beside it. V becomes 75, D 25, and H 25.' },
      {
        solve: {
          title: 'A recommended weight limit',
          prompt: 'At another station, a packer’s hands are 50 cm out from the ankles (`HM = 25 ÷ H`). The other factors are VM 0.865, DM 0.92, AM 1.0, FM 0.94 and CM 1.0. What is the RWL in kilograms? (`RWL = 23 × HM × VM × DM × AM × FM × CM`)',
          answer: 8.6,
          tolerance: 0.1,
          unit: 'kg',
          hints: [
            'HM = 25 ÷ 50 = 0.5.',
            '23 × 0.5 × 0.865 × 0.92 × 0.94.',
          ],
          solution: 'HM = 25 ÷ 50 = 0.5. RWL = 23 × 0.5 × 0.865 × 0.92 × 1.0 × 0.94 × 1.0 = 8.6 kg. A 12 kg box there has LI = 12 ÷ 8.6 = 1.4.',
          after: 'Halving how far the hands reach would double HM. Reach is usually the cheapest thing to fix.',
        },
      },
      { say: 'With the shelf raised, RWL becomes 23 × 0.94 = 21.6 kg, and the lifting index falls from 1.5 to 0.7. A shelf costs less than one injury.' },
      { say: 'Standards matter here. In the U.S., OSHA has no lifting rule of its own, but it cites the NIOSH equation when it finds a serious lifting hazard.' },
      {
        check: {
          ask: 'During the visit a packer says his back hurts and asks if he has a slipped disc. What do you do?',
          replies: ['Tell him it sounds like a slipped disc', 'Say you cannot judge that, and point him to a doctor or occupational health', 'Show him stretches to fix it', 'Ignore it; it is not in the brief'],
          right: 1,
          why: 'An engineer assesses the job, not the person. Diagnosis belongs to a licensed clinician. Note it, tell him where to go, and fix the lift.',
        },
      },
      {
        say: 'The memo is what the client pays for. Keep it to one screen: what you looked at, the number, what it means, and what to do.',
        board: {
          title: 'An assessment memo',
          lines: [
            'Subject: one line naming the job',
            'Finding: the lifting index, in plain words',
            'Recommendation: the one change that matters most',
            'Next step: what you will check, and when',
          ],
        },
      },
      {
        code: {
          title: 'The memo to the warehouse manager',
          kind: 'write',
          prompt: 'Write the manager an email of 70 to 150 words: the lifting index you found for the tote lift, what it means, the change you recommend, and the next step.',
          starter: 'The lift is bad and your workers should lift better.',
          tests: [
            { name: 'between 70 and 150 words', words: [70, 150] },
            { name: 'names the lifting index', uses: 'lifting index', flags: 'i' },
            { name: 'gives the number', uses: '1\\.5' },
            { name: 'recommends a change', uses: '\\brecommend', flags: 'i' },
            { name: 'does not blame the workers', lacks: 'lift better|their fault|lifting wrong', flags: 'i' },
          ],
          hints: [
            'Open with the finding: the tote lift has a lifting index of 1.5, and what that means.',
            'Then one recommendation (the waist-high shelf), what it does to the index, and when you will check back.',
          ],
          solution: 'Subject: Tote lift at the packing station\n\nHi Dana,\n\nI measured the tote lift on Tuesday. Using the NIOSH lifting equation, it has a lifting index of 1.5. That means the 15 kg totes are heavier than the recommended limit for a lift from that low shelf, so the risk of back injury is raised for some packers.\n\nI recommend moving the totes to a shelf at waist height, beside the packing table. With that change the lifting index falls to about 0.7, within the limit.\n\nI will measure the new station two weeks after it is set up and send you the numbers.\n\nBest,\nSam',
          review: 'Look for the number, what it means in plain words, one clear change aimed at the job rather than the workers, and a next step.',
          after: 'A manager can act on that in five minutes. That is the test of a good memo.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do ergonomists fix the shelf before they train the packers?',
          look: ['job', 'design', 'training', 'reach', 'every', 'worker'],
          model: 'Changing the shelf lowers the load on every packer on every lift, whatever they remember. Training depends on each person doing it right every time, and studies show it prevents few injuries on its own.',
        },
      },
      { pause: PAUSE },
      { say: 'You measured a job, worked a limit, and told a manager what to do. Next, a different client: a clinical gait lab and a patient’s care team.' },
    ],
    recap: [
      'The NIOSH equation: RWL = 23 kg × HM × VM × DM × AM × FM × CM, each factor 1 at best and smaller for a worse lift.',
      'Lifting index = load ÷ RWL. Over 1, risk rises for some workers; over 3, for many.',
      'Fix the job first (height, reach, handles), then the tools, and train last.',
      'The engineer assesses the lift, not the worker’s health, and reports in a short memo with one clear recommendation.',
    ],
    words: [
      { term: 'RWL', means: 'recommended weight limit: the load nearly all healthy workers could lift for a set job' },
      { term: 'lifting index (LI)', means: 'the load lifted divided by the RWL; over 1 means raised risk' },
      { term: 'horizontal multiplier (HM)', means: 'the NIOSH factor for how far out the hands are, 25 ÷ H in cm' },
      { term: 'ergonomics', means: 'designing jobs, tools and places to fit the people who use them' },
      { term: 'OSHA', means: 'the U.S. Occupational Safety and Health Administration, which enforces workplace safety' },
    ],
    homework: {
      deed: 'Measure a light lift at home and work its NIOSH lifting index',
      how: '1. Choose a lift you do at home with a LIGHT object, such as a laundry basket from the floor to a table. Do not lift anything heavy.\n2. With a tape measure, find H (hands out from the ankles), V (hand height at the start) and D (how far it travels up), all in cm.\n3. Work HM, VM and DM; take AM, FM and CM as 1.0 for one easy lift.\n4. Work the RWL, weigh the object, and divide for the lifting index.\n5. Write a three-line memo to yourself with the number and one change.',
      link: 'https://www.cdc.gov/niosh/docs/94-110/default.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bme302-10',
    title: 'On the job: a clinical gait lab report',
    minutes: 13,
    goals: [
      'Describe what a gait lab measures and who does what in it',
      'Compute a symmetry index from left and right gait data',
      'Write findings for a clinician without diagnosing the patient',
    ],
    steps: [
      {
        say: 'Our second client is a hospital gait lab. A physical therapist has referred a patient, six months after a knee replacement, for a walking study.',
        board: {
          title: 'BME 302 · Lesson 10: A gait lab report',
          lines: [
            'The referral: a patient after knee replacement',
            'The team: clinicians interpret, engineers measure',
            'The tools: cameras, force plates, EMG',
            'The result: a report the clinician can use',
          ],
        },
      },
      { say: 'A clinical gait lab is a team. The engineer runs the equipment, checks the data and reports it. The physician and therapist interpret it for care.' },
      {
        say: 'Here is what the lab measures, and with what. You met force plates and EMG already; the cameras are new.',
        board: {
          title: 'What a gait lab records',
          lines: [
            'Motion capture: cameras track reflective markers on the skin',
            'Force plates: ground reaction forces, each foot',
            'EMG: when each muscle switches on and off',
            'Software turns these into joint angles and moments',
          ],
        },
      },
      { say: 'Common systems are named Vicon and Qualisys for cameras; OpenSim is free software, from Stanford, that builds a muscle model from the data.' },
      { say: 'Before the patient arrives, the plates are zeroed and the cameras calibrated with a wand of known length. Marisol logs both every morning.' },
      { say: 'The patient signs a consent form first. Their data is health information, so in the U.S. it is protected under HIPAA: never on a personal laptop.' },
      {
        say: 'One of the plainest measures is symmetry. A healthy walker’s left and right sides are close. A sore or stiff leg is spared, and the gap grows.',
        board: {
          title: 'Symmetry index (SI)',
          lines: [
            'SI = (left − right) ÷ average × 100%',
            'average = (left + right) ÷ 2',
            'Healthy walking: usually within about 10%',
            'Any side may be left; say which one you subtracted',
          ],
        },
      },
      {
        lab: {
          title: 'A walk with a stiff knee',
          at: 2,
          intro: 'Come to the treadmill. Dev walks normally, then with a brace that stops his right knee from bending, to show what a stiff knee does to the data.',
          steps: [
            {
              do: 'Record a minute of normal walking',
              see: 'Stance time reads 0.62 s on the left and 0.63 s on the right. Peak forces are 1.14 and 1.15 BW. The two sides are almost the same.',
            },
            {
              do: 'Lock the right knee brace and record again',
              see: 'Dev swings the right leg out to the side to clear the floor. Stance reads 0.67 s left, 0.58 s right.',
            },
            {
              do: 'Work the stance symmetry',
              ask: 'With the brace, stance is 0.67 s left and 0.58 s right. About what is the symmetry index?',
              replies: ['About 1%', 'About 14%', 'About 67%'],
              right: 1,
              why: 'Average = (0.67 + 0.58) ÷ 2 = 0.625 s. SI = 0.09 ÷ 0.625 × 100 ≈ 14%, well past the usual 10%. He spends less time on the stiff leg.',
            },
            {
              do: 'Take the brace off and check the plates',
              see: 'With Dev off the treadmill, both plates read 0 N. The data before and after can be trusted.',
            },
          ],
          record: 'In your own words: what did the stiff knee change in the data, and how would you say it without naming a cause?',
          after: 'The data shows what happened, not why. That is the line between the engineer’s report and the clinician’s judgment.',
        },
      },
      {
        solve: {
          title: 'The patient’s stance symmetry',
          prompt: 'The patient’s stance time is 0.66 s on the left and 0.60 s on the right (the operated side). What is the symmetry index, (left − right) ÷ average × 100, in percent?',
          answer: 9.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Average = (0.66 + 0.60) ÷ 2 = 0.63 s.',
            '0.06 ÷ 0.63 × 100.',
          ],
          solution: 'Difference = 0.66 − 0.60 = 0.06 s. Average = 0.63 s. SI = 0.06 ÷ 0.63 × 100 = 9.5%. Less time on the operated leg, near the edge of the usual range.',
          after: 'The report gives that number and the range beside it. Whether it matters for this patient is the therapist’s call.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the engineer’s gait report?',
          replies: ['The knee implant has loosened', 'Stance time on the right was 9.5% shorter than average, outside the lab’s normal range', 'The patient should have more surgery', 'The patient is not doing her exercises'],
          right: 1,
          why: 'The engineer reports measurements, their range and their quality. Causes and care belong to the clinicians who examine the patient.',
        },
      },
      {
        say: 'Here is how the lab’s report on this patient begins. Every line is a measurement, its normal range, or a note on the data’s quality.',
        board: {
          title: 'Gait report: results (excerpt)',
          lines: [
            'Walking speed: 1.05 m/s (lab normal 1.2–1.4 m/s)',
            'Stance time: L 0.66 s, R 0.60 s; symmetry index 9.5%',
            'Peak knee bend in swing: L 62°, R 51° (normal ~60°)',
            'Quality: plates zeroed, cameras calibrated, 6 good trials',
          ],
        },
      },
      { say: 'Notice what is missing: no word on why the right knee bends less. That is for the therapist and surgeon, who examine the patient.' },
      { say: 'A good report is short: the patient’s ID, the date, the conditions, a table of results beside normal ranges, the quality checks, and no diagnosis.' },
      {
        check: {
          ask: 'You need to email the results to the therapist. What is the right way?',
          replies: ['Through the hospital’s secure system, as the lab’s policy says', 'From your personal email, quickly', 'As a photo on your phone', 'Post a de-identified screenshot on social media to ask for opinions'],
          right: 0,
          why: 'Health data in the U.S. falls under HIPAA. It goes only through approved, secure systems, to people involved in the patient’s care.',
        },
      },
      {
        explain: {
          ask: 'In your own words: where is the line between what the engineer reports and what the clinician decides?',
          look: ['measure', 'data', 'diagnose', 'clinician', 'range', 'interpret'],
          model: 'The engineer measures, checks the quality and reports the numbers beside normal ranges. The clinician examines the patient, interprets the numbers and decides on care. The report never names a cause or a treatment.',
        },
      },
      { pause: PAUSE },
      { say: 'Many clinical gait labs are accredited by a professional body, and build their normal ranges from their own healthy volunteers.' },
      { say: 'Gait labs sit in children’s hospitals, sports clinics and universities. Next, a client who builds a product: a helmet maker with a test to pass.' },
    ],
    recap: [
      'A gait lab measures motion (camera markers), forces (plates) and muscle timing (EMG); software turns them into joint angles and moments.',
      'Symmetry index = (left − right) ÷ average × 100%. Healthy walking is usually within about 10%.',
      'Calibrate and zero first, get consent, and keep health data in secure systems (HIPAA in the U.S.).',
      'The engineer reports numbers and their quality; the clinician interprets them and decides on care.',
    ],
    words: [
      { term: 'motion capture', means: 'cameras that track markers on the body to measure its movement in 3D' },
      { term: 'symmetry index', means: 'the difference between left and right as a percent of their average' },
      { term: 'stance time', means: 'how long a foot is on the ground in one gait cycle' },
      { term: 'calibration', means: 'checking a measuring device against a known standard and correcting it' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of people’s health information' },
      { term: 'informed consent', means: 'a person’s agreement to take part, given after being told what will happen' },
    ],
    homework: {
      deed: 'Film your own walk and work your stance-time symmetry',
      how: '1. Prop your phone on a shelf and film yourself walking past it at an ordinary pace, side-on, a few steps each way. Film only yourself.\n2. Play it back frame by frame (most phones can, or use the free Kinovea or Tracker).\n3. For three steps of each foot, note the time the foot lands and lifts; average each side’s stance time.\n4. Work your symmetry index, and write a two-line report: the numbers and the usual range, with no diagnosis.',
      link: 'https://www.kinovea.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bme302-11',
    title: 'On the job: helmets, falls and impact',
    minutes: 13,
    goals: [
      'Use impulse and stopping distance to find the deceleration of a head',
      'Say what the U.S. bicycle helmet standard tests and its 300 g limit',
      'Describe a helmet’s results honestly, without promising safety it cannot give',
    ],
    steps: [
      {
        say: 'Our third client makes bicycle helmets. Their new model must pass the U.S. safety standard before it can be sold. You run the impact tests.',
        board: {
          title: 'BME 302 · Lesson 11: Helmets and impact',
          lines: [
            'Injury comes from stopping too fast',
            'A helmet buys stopping distance and time',
            'The U.S. standard: CPSC, 16 CFR 1203',
            'The test: drop a headform, measure its peak g',
          ],
        },
      },
      { say: 'A head does not break from speed. It breaks from losing that speed too quickly. The same change of momentum, spread over more time, means less force.' },
      {
        say: 'Two forms of the same idea. If you know the time, use impulse. If you know the distance the foam crushes, use the stopping distance.',
        board: {
          title: 'Deceleration of a head',
          lines: [
            'From time:  a = Δv ÷ Δt',
            'From distance:  a = v² ÷ (2 × d)',
            'In g: divide by 9.81 m/s²',
            'Force on the head = m × a',
          ],
        },
      },
      { say: 'A bare head striking pavement at 6.2 m/s stops in about a millimeter or two of scalp and bone. That is hundreds of g, enough to fracture a skull.' },
      {
        say: 'The U.S. Consumer Product Safety Commission sets the rule every bicycle helmet sold in the U.S. must pass.',
        board: {
          title: 'CPSC bicycle helmet test (16 CFR 1203)',
          lines: [
            'A headform in the helmet is dropped in guided free fall',
            'Flat anvil: 2.0 m drop, about 6.2 m/s',
            'Hemispherical and curbstone anvils: 1.2 m, about 4.8 m/s',
            'Pass: peak acceleration no more than 300 g',
            'Tested hot, cold, wet and at room temperature',
          ],
        },
      },
      {
        solve: {
          title: 'Foam that crushes 20 mm',
          prompt: 'The headform hits the flat anvil at 6.2 m/s and the helmet’s foam crushes 20 mm (0.020 m) as it stops, at a steady rate. What is the deceleration in g? (`a = v² ÷ 2d`, g = 9.81 m/s²)',
          answer: 98,
          tolerance: 1,
          unit: 'g',
          hints: [
            'a = 6.2² ÷ (2 × 0.020) = 38.44 ÷ 0.040.',
            '961 m/s². Divide by 9.81.',
          ],
          solution: 'a = v² ÷ 2d = 6.2² ÷ (2 × 0.020) = 38.44 ÷ 0.040 = 961 m/s². In g: 961 ÷ 9.81 ≈ 98 g. The real peak is higher than this average, since foam does not crush evenly.',
          after: 'About 98 g on average. Real peaks run higher, which is why the limit is checked on the measured trace, not by sum.',
        },
      },
      {
        lab: {
          title: 'Dropping a headform',
          at: 1,
          intro: 'Come to the signal bench. A small headform with an accelerometer inside drops down a guide rail. The trace of its acceleration shows on the screen.',
          steps: [
            {
              do: 'Drop the bare headform onto the steel anvil',
              see: 'The trace leaps to a spike of over 500 g lasting about one millisecond. The bench shakes with the bang.',
            },
            {
              do: 'Fit the helmet and drop from the same height',
              see: 'The trace rises to a rounded peak near 160 g and lasts about eight milliseconds. The foam under the impact is now dented.',
            },
            {
              do: 'Compare the two traces',
              ask: 'Both drops started at the same speed. Why is the helmet’s peak so much lower?',
              replies: ['The helmet made the headform lighter', 'The foam crushed, stretching the stop over more time and distance', 'The anvil was softer the second time'],
              right: 1,
              why: 'The change of speed is the same. Spread over eight milliseconds instead of one, the deceleration and the force fall. The crushed foam is where the energy went.',
            },
            {
              do: 'Drop the dented helmet again on the same spot',
              see: 'The peak climbs past 350 g. The crushed foam has little left to give. That is why a helmet is replaced after a crash.',
            },
          ],
          record: 'In your own words: why must a bicycle helmet be replaced after one hard crash, even if it looks fine?',
          after: 'Expanded polystyrene foam works once. Its cells crush and stay crushed. Marisol bins every tested shell.',
        },
      },
      {
        check: {
          ask: 'Two helmets pass the 300 g limit with peaks of 180 g and 240 g. What can the maker honestly claim?',
          replies: ['Both prevent all head injuries', 'Both meet the U.S. CPSC standard; the first had the lower peak in these tests', 'Both are concussion-proof', 'The second is unsafe'],
          right: 1,
          why: 'A test shows a measured peak under set conditions. No helmet prevents every injury or every concussion, and claiming so misleads buyers.',
        },
      },
      { say: 'The standard mostly measures straight-in impacts. Many real crashes also twist the head, and research labs now test that rotation too.' },
      { say: 'Some helmets add a slip layer inside for those twisting blows. Whether it helps in real crashes is still being studied, so describe it carefully.' },
      { say: 'The same physics protects older people. A fall onto the side of the hip can break it; padded hip protectors and softer floors spread the stop.' },
      {
        check: {
          ask: 'A crash stops a head from 5 m/s in 0.010 s. What is the average deceleration?',
          replies: ['50 m/s², about 5 g', '500 m/s², about 51 g', '0.05 m/s²', '5,000 m/s², about 510 g'],
          right: 1,
          why: 'a = Δv ÷ Δt = 5 ÷ 0.010 = 500 m/s². Divided by 9.81, that is about 51 g.',
        },
      },
      {
        say: 'A helmet test report lists each drop in a row, so nothing can be lost or smoothed over.',
        board: {
          title: 'Impact test log (excerpt)',
          lines: [
            'Helmet 3 · cold (−17 °C) · flat anvil · 6.21 m/s · 172 g · pass',
            'Helmet 3 · cold · hemispherical · 4.79 m/s · 214 g · pass',
            'Helmet 5 · hot (50 °C) · curbstone · 4.81 m/s · 236 g · pass',
            'Limit: 300 g on every drop',
          ],
        },
      },
      { say: 'The test report must hold every drop: the anvil, the condition, the speed, the peak, pass or fail. A failed drop is never quietly re-run and dropped.' },
      { say: 'If one helmet fails, the design goes back to the team. Faking a pass on a safety product is fraud, and it can kill someone.' },
      {
        note: {
          prompt: 'Write the two equations for deceleration, and one honest sentence a maker could print about a helmet that passed.',
          example: 'a = Δv ÷ Δt, and a = v² ÷ 2d. “Meets the U.S. CPSC safety standard for bicycle helmets. Replace after any crash.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last client of this unit: an implant company, a standard fatigue test and the report that goes to the FDA.' },
    ],
    recap: [
      'Injury comes from stopping too fast. a = Δv ÷ Δt, or a = v² ÷ 2d; divide by 9.81 for g.',
      'The U.S. CPSC bicycle helmet standard drops a headform at about 6.2 m/s and passes it at a peak of 300 g or less.',
      'Helmet foam crushes once; a helmet is replaced after a crash.',
      'Report every drop, pass or fail, and claim only what the tests show. No helmet prevents every injury.',
    ],
    words: [
      { term: 'deceleration', means: 'the rate at which something slows down' },
      { term: 'g (as a unit)', means: 'an acceleration expressed in multiples of gravity, 9.81 m/s²' },
      { term: 'headform', means: 'a metal model of a head, fitted with an accelerometer, used in helmet tests' },
      { term: 'anvil', means: 'the hard surface a headform is dropped onto in an impact test' },
      { term: 'accelerometer', means: 'a sensor that measures acceleration' },
      { term: 'CPSC', means: 'the U.S. Consumer Product Safety Commission, which sets the bicycle helmet rule' },
    ],
    homework: {
      deed: 'Do an egg-drop with padding and work the stopping deceleration',
      how: '1. Over a tray or the sink, drop a raw egg (or a ball of clay) from 30 cm onto three surfaces: a plate, a folded towel and a sponge.\n2. Measure how much each soft surface squashes, roughly, in mm.\n3. Speed at impact: v = √(2 × 9.81 × 0.30) ≈ 2.4 m/s. Work a = v² ÷ 2d for each, in g.\n4. Write a short table: surface, squash, deceleration, egg intact or not. Clean up.',
      link: 'https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Bicycle-Helmets',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bme302-12',
    title: 'On the job: fatigue testing an implant to a standard',
    minutes: 14,
    goals: [
      'Tell verification from validation in a device project',
      'Plan the length of a standard fatigue test for a hip stem',
      'Write a test summary that states the result, the deviations and the limits',
    ],
    steps: [
      {
        say: 'Our last client is a company with a new hip stem. Before the FDA will clear it, the stem must survive a standard fatigue test. You plan and report it.',
        board: {
          title: 'BME 302 · Lesson 12: Testing an implant',
          lines: [
            'The client: an implant maker with a new hip stem',
            'The standard: ISO 7206-4, stem endurance',
            'The job: plan the test, run it, report it',
            'The reader: the FDA, through the company’s submission',
          ],
        },
      },
      { say: 'In lesson 4 you met fatigue: millions of loads under the strength can still grow a crack. A standard test asks that the same way for every maker.' },
      {
        say: 'Two words you will hear every day. Verification asks if we built it right. Validation asks if we built the right thing.',
        board: {
          title: 'Verification and validation',
          lines: [
            'Verification: does it meet its written specs?',
            'Example: the stem survives the standard fatigue test',
            'Validation: does it meet the user’s real needs?',
            'Example: surgeons can implant it; patients walk well',
          ],
        },
      },
      {
        check: {
          ask: 'A team runs the stem through the standard fatigue test and it passes. Which is this?',
          replies: ['Validation, since patients will use it', 'Verification, since it shows the stem meets a written requirement', 'Neither', 'Marketing'],
          right: 1,
          why: 'Passing a test against a written requirement is verification. Validation asks whether the device does the real job for real users, often in use or in a clinical study.',
        },
      },
      {
        say: 'The test itself. The stem is set in a fixture at a fixed tilt, potted to a set depth, and loaded again and again by a machine.',
        board: {
          title: 'A hip stem endurance test (ISO 7206-4)',
          lines: [
            'Stem potted in a fixture, tilted as the standard sets',
            'Cyclic load, commonly to a 2.3 kN peak',
            'Run for 5 million cycles',
            'Pass: no fracture; any crack is reported',
          ],
        },
      },
      { say: 'Why 5 million? From lesson 4, a leg takes about a million steps a year. Walking loads are higher than this test’s, so it is one check among several.' },
      { say: 'The stem’s neck is tested separately, under its own part of the standard, because it bends in a different way from the shaft.' },
      { say: 'The machine is a servo-hydraulic or electric test frame. It runs day and night, often at a few cycles a second, kept low so the stem does not heat up.' },
      {
        solve: {
          title: 'How long the test runs',
          prompt: 'The stem is cycled 5 million times at 5 cycles per second, without stopping. How many days does the test take? (86,400 seconds in a day)',
          answer: 11.6,
          tolerance: 0.1,
          unit: 'days',
          hints: [
            'Seconds = 5,000,000 ÷ 5 = 1,000,000 s.',
            '1,000,000 ÷ 86,400.',
          ],
          solution: '5,000,000 cycles ÷ 5 per second = 1,000,000 s. 1,000,000 ÷ 86,400 = 11.6 days, nearly two weeks for one stem.',
          after: 'Two weeks a stem, and several stems to test. Fatigue testing is often the longest item on a device schedule.',
        },
      },
      { say: 'In the U.S., the company’s quality system must control the design: plan, inputs, outputs, verification, validation and reviews, all written down.' },
      { say: 'That rule is the FDA’s quality management system regulation, aligned since 2026 with the international standard ISO 13485.' },
      {
        say: 'A test report follows a set pattern. A reviewer at the FDA reads dozens; make yours easy to check.',
        board: {
          title: 'A test report',
          lines: [
            'Purpose and the standard followed',
            'Test articles: which stems, lot numbers, how many',
            'Method, equipment and its calibration dates',
            'Results, every specimen · deviations · conclusion',
          ],
        },
      },
      { say: 'A deviation is anything not done as planned: a machine stopped by a power cut, a load set wrong for an hour. Each is written down with its effect.' },
      {
        check: {
          ask: 'One of six stems cracked at 4.2 million cycles. The other five ran out to 5 million. What goes in the report?',
          replies: ['Only the five that passed', 'All six, the crack and when it was found, and an investigation of its cause', 'Re-test the cracked stem and report the second try', 'Leave it out if the cause is unknown'],
          right: 1,
          why: 'Every specimen is reported. A failure is evidence about the design, and hiding it from the FDA is both unethical and illegal.',
        },
      },
      {
        code: {
          title: 'The test summary',
          kind: 'write',
          prompt: 'Write the summary paragraph of the test report in 60 to 130 words: the standard, how many stems, the cycles, the result for each, one deviation, and the conclusion.',
          starter: 'The stems were tested and they were fine.',
          tests: [
            { name: 'between 60 and 130 words', words: [60, 130] },
            { name: 'names the standard', uses: 'ISO 7206' },
            { name: 'gives the cycle count', uses: '5 million|5,000,000', flags: 'i' },
            { name: 'reports a deviation', uses: '\\bdeviation', flags: 'i' },
            { name: 'states a conclusion', uses: '\\b(conclude|conclusion)', flags: 'i' },
          ],
          hints: [
            'Begin with what was tested and to which standard: six stems, ISO 7206-4, 5 million cycles.',
            'Then the results, one deviation and its effect, and a sentence that begins “We conclude”.',
          ],
          solution: 'Six stems from lot 2471 were tested to ISO 7206-4 at a 2.3 kN peak load and 5 Hz. All six ran out to 5 million cycles with no fracture, and no cracks were found by dye penetrant inspection afterward. One deviation occurred: a power cut stopped specimen 4 for three hours at 2.1 million cycles; the test resumed at the same load, and we judge this had no effect on the result. We conclude that the stem meets the endurance requirement of the standard. This test does not cover the neck region, which is tested separately.',
          review: 'Look for the standard, the specimens, the load and cycles, every result, an honest deviation with its effect, a clear conclusion and a stated limit.',
          after: 'A reviewer can check every claim in that paragraph. That is what makes it worth reading.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a standard test exist, and why is it only one part of showing an implant is safe?',
          look: ['same', 'compare', 'standard', 'fatigue', 'patients', 'validation'],
          model: 'A standard test makes every maker answer the same question the same way, so results can be compared and trusted. But it is a simplified load in a lab; it is verification, and real safety also needs other tests and evidence from real use.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job: a manager, a care team, a product test and a regulator. In unit 4 you carry one real analysis of your own body to the end.' },
    ],
    recap: [
      'Verification checks a device against its written specs; validation checks it meets users’ real needs.',
      'A hip stem endurance test (ISO 7206-4) cycles a potted stem, commonly to 2.3 kN, for 5 million cycles.',
      'In the U.S., design controls under the FDA’s quality system rule require every step to be planned and written down.',
      'A test report lists every specimen and every deviation. A failure is reported and investigated, never hidden.',
    ],
    words: [
      { term: 'verification', means: 'showing a device meets its written requirements: did we build it right?' },
      { term: 'validation', means: 'showing a device meets its users’ real needs: did we build the right thing?' },
      { term: 'run-out', means: 'a specimen that reaches the test’s full number of cycles without failing' },
      { term: 'deviation', means: 'anything in a test not done as the plan said, recorded with its effect' },
      { term: 'design controls', means: 'the required, documented steps for designing a medical device' },
      { term: 'ISO 13485', means: 'the international standard for quality management of medical device makers' },
    ],
    homework: {
      deed: 'Write a one-page test report on a small test of your own',
      how: '1. Run a small, safe test at home: bend three identical paper clips back and forth through the same angle and count the bends until each breaks.\n2. Write a one-page report in the pattern from the board: purpose, test articles, method, results for all three, any deviation, conclusion.\n3. Report every clip, even an odd one, and say what the test does not show.\n4. Save it as a document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bme302-13',
    title: 'Your project: plan a load analysis of an everyday task',
    minutes: 13,
    goals: [
      'Choose a safe everyday task of your own and the question to ask of it',
      'Pick the model from this class that answers it, and list what to measure',
      'Write a one-paragraph plan with a schedule and a safety rule',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, yours to keep: a load analysis of a task from your own day. You plan it today, do it, check it, and show it in lesson 16.',
        board: {
          title: 'BME 302 · Lesson 13: Plan your analysis',
          lines: [
            'Project: the loads in one everyday task of yours',
            '13 plan · 14 measure and compute · 15 check · 16 show',
            'Today: the task, the question, the model, the list',
            'Each homework is that step, done for real',
          ],
        },
      },
      { say: 'This is real engineering in small. Ergonomists and biomechanists start every job the same way: a clear question, a model and a list of measurements.' },
      {
        say: 'Choose a task you already do, with a light load. Here are good ones, each matched to a model you have used in this class.',
        board: {
          title: 'Tasks and their models',
          lines: [
            'Carrying a grocery bag at the elbow: lever, lesson 2',
            'Lifting a bag onto a high shelf: deltoid, lesson 5',
            'Picking a laundry basket off the floor: low back, lesson 6',
            'A lift you repeat: the NIOSH equation, lesson 9',
          ],
        },
      },
      { say: 'Safety is part of the plan. Use loads under 5 kilograms. Analyze what you already do; never lift something heavy to get a bigger number.' },
      { say: 'If a task hurts, stop and choose another. And remember: your report describes forces in a model. It is not medical advice for you or anyone.' },
      {
        check: {
          ask: 'Which is the best project for this class?',
          replies: ['Testing how much you can deadlift', 'Analyzing how you pick a 5 kg laundry basket off the floor', 'Advising a friend with back pain how to lift', 'Measuring a stranger at the gym'],
          right: 1,
          why: 'It is safe, it is yours, and lesson 6 gives the model. A max lift is risky, advising someone with pain is a clinician’s job, and measuring others needs their consent.',
        },
      },
      {
        say: 'Turn the task into one question with a number in the answer. A good question also compares two ways of doing it.',
        board: {
          title: 'A good project question',
          lines: [
            'Weak: “Is lifting bad for my back?”',
            'Better: “What is the back muscle force in my basket lift?”',
            'Best: “… bent over, and upright with the basket close?”',
            'One task, one model, two ways, a number each',
          ],
        },
      },
      { say: 'Now the measurements. Some you measure on yourself, from a photo. The rest, such as a body part’s weight, come from published tables.' },
      {
        say: 'Segment weights come from studies of the body, as fractions of body weight. A widely used table is Winter’s, from his biomechanics textbook.',
        board: {
          title: 'Segment weights (fraction of body weight)',
          lines: [
            'Head, arms and trunk together: 0.678',
            'Upper arm: 0.028 · forearm and hand: 0.022',
            'Whole arm: about 0.05',
            'Thigh: 0.100 · lower leg: 0.047 · foot: 0.015',
          ],
        },
      },
      {
        solve: {
          title: 'The weight of a forearm and hand',
          prompt: 'A 75 kg person’s forearm and hand together are 0.022 of body weight. What do they weigh, in newtons? (g = 9.81 m/s²)',
          answer: 16.2,
          tolerance: 0.2,
          unit: 'N',
          hints: [
            'Body weight = 75 × 9.81 = 735.75 N.',
            '0.022 × 735.75.',
          ],
          solution: 'Body weight = 75 × 9.81 = 735.75 N. Forearm and hand = 0.022 × 735.75 = 16.2 N, acting near the middle of the forearm.',
          after: 'About 16 N. Small, but leave it out at the elbow and your answer is off by a moment you could have counted.',
        },
      },
      { say: 'Write down where each number comes from: measured, from a table with its source, or assumed. An assumption, like a 5 cm muscle arm, is named as one.' },
      {
        check: {
          ask: 'You plan to use a 5 cm moment arm for the back muscles. How should the plan list it?',
          replies: ['As a measurement', 'As an assumption from published studies, to be tested in lesson 15', 'Leave it out; it is standard', 'As a fact about your body'],
          right: 1,
          why: 'You cannot measure it on yourself. Name it as an assumption with its source, and in lesson 15 you will see how much the answer moves if it is 4 or 6 cm.',
        },
      },
      { say: 'Keep the scope small: one task, two ways, one model. A project that tries to cover your whole day finishes nothing.' },
      { say: 'Last, a schedule. Four sittings of about thirty minutes, one per lesson, and a date beside each. A plan with no dates is a wish.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 140 words: the task and its load, your question comparing two ways, the model from this class, what you will measure, and your safety rule.',
          starter: 'I will study lifting.',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'names a load in kg', uses: '\\d+(\\.\\d+)?\\s?kg' },
            { name: 'asks a question', uses: '\\?' },
            { name: 'names what you will measure', uses: '\\bmeasure', flags: 'i' },
            { name: 'states a safety rule', uses: '\\b(safe|safety)', flags: 'i' },
          ],
          hints: [
            'Start with the task and the load: “I will analyze how I lift my 6 kg laundry basket off the floor.”',
            'Then the question, with a question mark, the lesson 6 model, the distances you will measure from a photo, and one safety rule.',
          ],
          solution: 'I will analyze how I pick my 6 kg laundry basket up off the floor. My question: what is my back muscle force bent over with the basket out in front, and how much lower is it upright with the basket close? I will use the low back model from lesson 6, with Winter’s table for my upper body weight and an assumed 5 cm muscle arm. From side photos with a ruler in them, I will measure how far in front of my low back my chest and the basket are. For safety I will only use this light basket and stop if anything hurts. I will work in four 30-minute sittings.',
          review: 'Look for a light, real task, a comparing question, the model named, the measurements, assumptions named, and a safety rule.',
          after: 'A task, a question, a model and a list. That is a plan an engineer could start on tomorrow.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a good project question compare two ways of doing a task?',
          look: ['compare', 'change', 'number', 'useful', 'recommend', 'difference'],
          model: 'One number alone is hard to judge. Comparing two ways shows how much a change matters, and gives the report a useful finding: do it this way, and the load falls by this much.',
        },
      },
      { pause: PAUSE },
      { say: 'You have a task, a question, a model and a list. Next lesson you take the photos, measure them and work the numbers.' },
    ],
    recap: [
      'The project: the loads in one everyday task of your own, light and safe, analyzed with a model from this class.',
      'A good question gives a number and compares two ways of doing the task.',
      'Segment weights come from published tables (Winter’s: head, arms and trunk 0.678 of body weight).',
      'List every input as measured, from a source, or assumed; set a schedule and a safety rule.',
    ],
    words: [
      { term: 'segment', means: 'one rigid part of the body in a model, such as the forearm or the thigh' },
      { term: 'anthropometric table', means: 'a published table of body measurements, such as segment weights and lengths' },
      { term: 'assumption', means: 'a value you take as true without measuring it, named so it can be tested' },
      { term: 'scope', means: 'the limits of what a project will and will not cover' },
      { term: 'HAT', means: 'head, arms and trunk: the upper body treated as one segment' },
    ],
    homework: {
      deed: 'Choose your task and write your load-analysis plan',
      how: '1. Choose one light task from your day (under 5 kg), and do it once while noticing how you do it.\n2. Write your plan in 60 to 140 words: task, load, the comparing question, the model, what you will measure, and your safety rule.\n3. In a sheet, list every input with its kind: measured, from a table (with source), or assumed.\n4. Write your four sittings with dates. Save the plan and the sheet together.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bme302-14',
    title: 'Your project: measure from photos and compute',
    minutes: 14,
    goals: [
      'Take a side photo you can measure, with a scale in it',
      'Turn distances on a photo into real distances with a scale factor',
      'Set up a spreadsheet that computes the forces for both ways of the task',
    ],
    steps: [
      {
        say: 'Today the project gets its numbers. You photograph the task, measure the photo, and build a sheet that does the arithmetic for you.',
        board: {
          title: 'BME 302 · Lesson 14: Measure and compute',
          lines: [
            'A side photo, square to the camera, with a ruler in it',
            'Measure the photo, then scale to real distances',
            'Draw the free-body diagram on the photo',
            'A sheet: inputs at the top, formulas below',
          ],
        },
      },
      { say: 'The photo is your measuring tool, so set it up like one. The camera must face the side of the body squarely, at about waist height.' },
      {
        say: 'Four rules for a photo you can measure. Break one and every distance you read from it is off.',
        board: {
          title: 'A measurable photo',
          lines: [
            'Camera square to your side, at waist height',
            'A ruler or known object in the same plane as you',
            'Far enough away that your whole body fits, not tilted',
            'Take three of each pose; you will average them',
          ],
        },
      },
      {
        check: {
          ask: 'The ruler is held a meter nearer the camera than your body. What happens to your measurements?',
          replies: ['Nothing; a ruler is a ruler', 'The ruler looks too big, so every body distance comes out too small', 'Every distance comes out too big', 'Only the angles are wrong'],
          right: 1,
          why: 'Things nearer the camera look bigger. The ruler covers more of the photo than it should, so your scale factor is too small and every distance is underestimated.',
        },
      },
      {
        lab: {
          title: 'Measuring Dev from a photo',
          at: 2,
          intro: 'Come to the treadmill. Dev will lift a 6 kg basket from the floor, two ways, beside a meter stick taped upright in the same plane.',
          steps: [
            {
              do: 'Photograph Dev bent over the basket',
              see: 'On the screen, the meter stick spans 400 pixels. His low back is at one point, the middle of his chest and the basket’s center at others.',
            },
            {
              do: 'Read the distances in pixels',
              see: 'Chest middle is 88 pixels in front of his low back; the basket is 180 pixels in front.',
            },
            {
              do: 'Scale them to meters',
              ask: '400 pixels is 1 m. How far in front is the basket?',
              replies: ['0.18 m', '0.45 m', '1.80 m'],
              right: 1,
              why: 'Scale = 1 m ÷ 400 px = 0.0025 m per pixel. 180 × 0.0025 = 0.45 m. The chest: 88 × 0.0025 = 0.22 m.',
            },
            {
              do: 'Photograph him upright, the basket close',
              see: 'Now chest middle is 48 pixels in front and the basket 120: 0.12 m and 0.30 m. His back is much straighter.',
            },
          ],
          record: 'Write the scale factor and the four distances you read, and say which photo you would trust least and why.',
          after: 'That is exactly what a field ergonomist does with a phone. Free programs such as Kinovea or Tracker measure photos for you.',
        },
      },
      { say: 'Off the treadmill you will not have pixels on a screen, but the idea is the same. On a print, a ruler’s length on paper gives the scale.' },
      {
        say: 'Three free tools do the measuring if you would rather not use a ruler on a print.',
        board: {
          title: 'Free tools for measuring a photo',
          lines: [
            'Kinovea: measures distances and angles on photos and video',
            'Tracker (Open Source Physics): tracks points frame by frame',
            'A print, a ruler and a protractor: slow, and it works',
            'Set the scale once from the ruler in the picture',
          ],
        },
      },
      { say: 'Now draw the free-body diagram right on the photo: the upper body’s weight at the chest, the basket’s weight, the muscle 5 cm behind the low back.' },
      { say: 'Then the sheet. Inputs go in their own cells at the top: body mass, basket mass, the distances, the muscle arm. Never type a number into a formula.' },
      {
        say: 'Here is Dev’s sheet. Every result is a formula that reads the cells above, so a new measurement updates everything.',
        board: {
          title: 'The sheet (Dev, 70 kg, 6 kg basket)',
          lines: [
            'HAT = 0.678 × 70 × 9.81 = 466 N · basket = 59 N',
            'Bent: M = 466 × 0.22 + 59 × 0.45 = 129 N·m',
            'Muscle F = 129 ÷ 0.05 ≈ 2,580 N',
            'Upright, close: M = 74 N·m → F ≈ 1,470 N',
          ],
        },
      },
      {
        solve: {
          title: 'The muscle force, bent over',
          prompt: 'Dev’s upper body (HAT) weighs 466 N and acts 0.22 m in front of his low back. The 59 N basket is 0.45 m in front. The back muscles act 0.05 m behind. What force must they make?',
          answer: 2581,
          tolerance: 10,
          unit: 'N',
          hints: [
            'Moments about the low back: 466 × 0.22 + 59 × 0.45.',
            '102.52 + 26.55 = 129.07 N·m. Divide by 0.05.',
          ],
          solution: 'M = 466 × 0.22 + 59 × 0.45 = 102.52 + 26.55 = 129.07 N·m. F × 0.05 = 129.07, so F = 2,581 N. Disc compression ≈ 2,581 + 466 + 59 ≈ 3,100 N, near the 3,400 N action limit.',
          after: 'The basket is a fifth of the moment. Most of it is the upper body bent over it.',
        },
      },
      { say: 'Notice what the numbers say before you even check them: bent over, the upper body’s own weight is most of the load. That is your finding taking shape.' },
      {
        check: {
          ask: 'Your sheet has the formula =466*0.22+59*0.45 typed into one cell. What is wrong with it?',
          replies: ['Nothing, it gives the right answer', 'The numbers are typed in, so a new measurement will not update it', 'Spreadsheets cannot multiply decimals', 'It should be divided by 9.81'],
          right: 1,
          why: 'Put each input in its own cell and point the formula at the cells. Then changing a distance updates every result, and anyone can see what you assumed.',
        },
      },
      { say: 'If you measured an angle instead of a distance, use lesson 5: the moment arm is the length times the sine of the angle across it.' },
      { say: 'Keep the photos and the sheet in one folder, named by date. A result you cannot trace back to its photo is a result nobody can check.' },
      {
        note: {
          prompt: 'Write your scale factor, the distances you measured, and your first muscle force for each way of doing your task.',
          example: 'Scale 0.0025 m/px. Bent: 0.22 and 0.45 m → 2,580 N. Upright and close: 0.12 and 0.30 m → 1,470 N.',
        },
      },
      { pause: PAUSE },
      { say: 'You have photos, a diagram and a sheet with two answers. Next lesson you try to break them: you check, test the assumptions, and improve.' },
    ],
    recap: [
      'A measurable photo is square to your side, with a ruler in the same plane, taken three times each pose.',
      'Scale factor = real length ÷ pixels; every photo distance times it gives a real distance.',
      'Draw the free-body diagram on the photo, then compute moments and forces as in lesson 6.',
      'In the sheet, inputs sit in their own cells and every result is a formula that reads them.',
    ],
    words: [
      { term: 'scale factor', means: 'the real length that one unit on a photo stands for, such as meters per pixel' },
      { term: 'parallax', means: 'an error from things at different distances from the camera looking different in size' },
      { term: 'pixel', means: 'one dot of a digital image, used as a unit when measuring a photo' },
      { term: 'input cell', means: 'a spreadsheet cell holding one measured or assumed value that formulas read' },
    ],
    homework: {
      deed: 'Photograph your task two ways and compute both forces in a sheet',
      how: '1. Tape a ruler or a meter stick upright beside where you do your task, in the same plane as your body.\n2. Have someone photograph you from the side, three times each way (for example bent over, then upright with the load close). Light load only.\n3. Measure the distances in a free tool such as Kinovea, or on a print with a ruler, and scale them.\n4. Build a sheet: inputs at the top, formulas below, and work the force for both ways.\n5. Save the photos and the sheet in one folder.',
      link: 'https://www.kinovea.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bme302-15',
    title: 'Your project: check, test the assumptions, improve',
    minutes: 13,
    goals: [
      'Check your analysis with repeat measurements and the four data checks',
      'Run a sensitivity test on an assumption and say how much it matters',
      'Turn the finding into one tested recommendation',
    ],
    steps: [
      {
        say: 'Today you try to break your own answer. If it survives, you can stand behind it. If it does not, better you find out than your reader.',
        board: {
          title: 'BME 302 · Lesson 15: Check and improve',
          lines: [
            'Repeat: three photos each, averaged, with their spread',
            'Check: units, ranges, a hand-worked line',
            'Test the assumptions: a sensitivity analysis',
            'Improve: one change, worked and compared',
          ],
        },
      },
      { say: 'First, repeats. You took three photos of each pose. Work all three. If they disagree by a lot, the pose changed or the camera moved.' },
      { say: 'Report the average and the spread. Basket distances of 0.44, 0.45 and 0.47 m are a solid 0.45 m, give or take 0.02.' },
      {
        say: 'Then the checks from lesson 8, adapted to a model. Run every one, and write down that you did.',
        board: {
          title: 'Checks on a load model',
          lines: [
            'Units: kg turned into N? distances in m, not cm?',
            'Size: is the muscle force bigger than the loads? It must be',
            'Range: disc compression in hundreds to thousands of N',
            'One line worked by hand, matching the sheet',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet gives a back muscle force of 26 N for lifting a 6 kg basket bent over. What does that most likely mean?',
          replies: ['Your back is very efficient', 'A unit slip, such as body mass in kg used as a weight in N', 'The basket was lighter than you thought', 'It is right; the basket is light'],
          right: 1,
          why: 'A muscle with a 5 cm arm must pull far harder than the loads it balances. A result smaller than the loads means a slip, such as kilograms left in place of newtons.',
        },
      },
      {
        say: 'Now test your biggest assumption. Nobody knows your own back muscles’ arm; studies put it near 5 cm, give or take one. So try 4 and 6.',
        board: {
          title: 'Sensitivity: the muscle arm',
          lines: [
            'Moment, bent over: 129 N·m (from the photos)',
            'Arm 0.06 m → F ≈ 2,150 N',
            'Arm 0.05 m → F ≈ 2,580 N',
            'Arm 0.04 m → F ≈ ?',
          ],
        },
      },
      {
        solve: {
          title: 'Sensitivity to the muscle arm',
          prompt: 'The bent-over moment about the low back is 129.07 N·m. If the back muscles’ arm is 0.04 m instead of 0.05 m, what force must they make?',
          answer: 3227,
          tolerance: 10,
          unit: 'N',
          hints: [
            'F = M ÷ arm.',
            '129.07 ÷ 0.04.',
          ],
          solution: 'F = 129.07 ÷ 0.04 = 3,227 N. Across arms of 4 to 6 cm, the force runs from about 2,150 to 3,230 N: a spread of about ±20% around 2,580.',
          after: 'So the exact number is uncertain by a fifth. Say so in the report, and notice that the comparison between the two ways holds either way.',
        },
      },
      { say: 'That is the key point. The arm changes both answers by the same factor, so the percent saved by lifting upright is the same whatever the arm.' },
      { say: 'Then compare with others. Pressure sensors placed in volunteers’ spinal discs have shown far higher loads lifting bent over than upright.' },
      {
        lab: {
          title: 'Checking the model against EMG',
          at: 2,
          intro: 'Come to the treadmill. Dev has EMG sensors on his back again. If our model is right, his muscles should work much harder bent than upright.',
          steps: [
            {
              do: 'Dev holds the basket bent over, as in the photo',
              see: 'The back EMG settles at a steady level. Marisol marks it as 100% of this test.',
            },
            {
              do: 'Predict the upright, close level',
              ask: 'The model says the muscle force falls from about 2,580 N to 1,470 N. Roughly what should the EMG do?',
              replies: ['Rise', 'Fall to somewhere near half to two-thirds', 'Stay exactly the same'],
              right: 1,
              why: 'The model predicts a drop of about 43%. EMG is not exactly proportional to force, but it should fall clearly, roughly in that range.',
            },
            {
              do: 'Dev holds it upright, close',
              see: 'The EMG falls to about 55% of the bent-over level. The direction and the rough size match the model.',
            },
            {
              do: 'Repeat both, twice more',
              see: 'The bent level varies a little and the upright one reads 52% and 60%. The pattern holds every time.',
            },
          ],
          record: 'In your own words: what does the EMG tell you that the model cannot, and what does the model tell you that EMG cannot?',
          after: 'Two different methods pointing the same way. That is how an engineer comes to trust a result.',
        },
      },
      { say: 'Last, improve. Your finding should end in one change someone can make, worked through the same sheet so its effect is a number, not a hope.' },
      {
        check: {
          ask: 'Which is the strongest recommendation for the report?',
          replies: ['Be careful when lifting', 'Lift upright with the basket close: the model shows about 43% less back muscle force', 'Never lift anything', 'Buy a back brace'],
          right: 1,
          why: 'It is one specific change, tested in the same model, with its effect as a number. Vague advice cannot be acted on or checked.',
        },
      },
      {
        say: 'Here is how Dev’s improvement reads in his sheet: the same model, one change at a time, each with its effect.',
        board: {
          title: 'One change at a time (Dev)',
          lines: [
            'Bent, basket far: 2,580 N (the baseline)',
            'Bent, basket close: 2,400 N, 7% less',
            'Upright, basket close: 1,470 N, 43% less',
            'The trunk’s angle mattered more than the basket’s reach',
          ],
        },
      },
      { say: 'Changing one thing at a time tells you which change does the work. Here, standing more upright mattered most, because the upper body is the big load.' },
      { say: 'Then ask someone to read your one page and tell you the one thing they did not follow. Fix that, and you have checked it twice.' },
      {
        explain: {
          ask: 'In your own words: why can you trust the comparison between the two lifts more than either force on its own?',
          look: ['assumption', 'arm', 'same', 'both', 'percent', 'cancel'],
          model: 'The uncertain assumption, the muscle arm, divides both moments by the same amount. So each force could be 20% off, but the percent saved by lifting upright stays the same. The comparison does not depend on the guess.',
        },
      },
      { pause: PAUSE },
      { say: 'Your analysis is checked, its weak spot measured, and its finding turned into a change. Next lesson you finish it and show it.' },
    ],
    recap: [
      'Repeat every measurement and report the average with its spread.',
      'Check units, sizes, ranges, and one line by hand against the sheet.',
      'A sensitivity test moves one assumption across its likely range: the 4 to 6 cm arm moves the force about ±20%.',
      'A comparison can be more certain than either number; end with one tested recommendation.',
    ],
    words: [
      { term: 'sensitivity analysis', means: 'changing one input across its likely range to see how much the result moves' },
      { term: 'spread', means: 'how far repeat measurements differ, such as the range or the standard deviation' },
      { term: 'validation (of a model)', means: 'checking a model’s predictions against an independent measurement' },
      { term: 'recommendation', means: 'one specific change, with its expected effect, that a reader can act on' },
    ],
    homework: {
      deed: 'Check your analysis, run a sensitivity test and add one improvement',
      how: '1. Work all three photos of each pose and write the average and spread of each distance.\n2. Run the four checks and write one line by hand to match a sheet result.\n3. Change your biggest assumption across its range (such as 4, 5 and 6 cm) and record the force each time.\n4. Work one change to the task in the sheet and note its percent effect.\n5. Ask one person to read your page and note what confused them. Fix it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bme302-16',
    title: 'Your project: finish, show and name it',
    minutes: 13,
    goals: [
      'Finish a two-page load analysis with a diagram, a table and a finding',
      'Write the project as a résumé line and a one-minute story for an interview',
      'Choose what to learn next in biomechanics',
    ],
    steps: [
      {
        say: 'The last step: a finished piece of work you can hand to someone. Then you learn to name it, on a résumé and out loud.',
        board: {
          title: 'BME 302 · Lesson 16: Finish and show',
          lines: [
            'Two pages: question, method, results, finding, limits',
            'One figure: the free-body diagram on the photo',
            'One table: both ways, with the sensitivity range',
            'Then: a résumé line, a story, and what next',
          ],
        },
      },
      { say: 'Engineering reports are read by busy people. Put the finding on top, then show how you got it. Most readers stop after the first paragraph.' },
      {
        say: 'Here is the shape. It is the same shape as the memo of lesson 9 and the test report of lesson 12, grown to two pages.',
        board: {
          title: 'The two-page analysis',
          lines: [
            'Summary: the question and the finding, in three sentences',
            'Method: the photos, the model, the inputs and their sources',
            'Results: the figure and the table, with units',
            'Limits: what the model leaves out; then sources',
          ],
        },
      },
      { say: 'Limits are not a weakness. A 2D static model ignores speed, twisting and the abdomen’s help. Saying so shows you know where its edges are.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Dev’s back muscle force is 2,581 N bent over and 1,472 N upright with the basket close. By what percent does the upright lift lower it? One decimal place.',
          answer: 43,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The drop is 2,581 − 1,472 = 1,109 N.',
            '1,109 ÷ 2,581 × 100.',
          ],
          solution: 'Drop = 2,581 − 1,472 = 1,109 N. 1,109 ÷ 2,581 = 0.430, so the upright, close lift lowers the back muscle force by about 43.0%.',
          after: 'Forty-three percent, and it holds whatever the muscle arm is. That is the sentence your summary leads with.',
        },
      },
      {
        say: 'Now the three-sentence summary: the question, the method in a phrase, and the finding with its number.',
        board: {
          title: 'A summary (Dev’s)',
          lines: [
            'Q: how much does lifting style change back muscle force?',
            'Method: side photos and a 2D static low-back model',
            'Finding: upright and close cut it by about 43%',
            'The cut held for muscle arms from 4 to 6 cm',
          ],
        },
      },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write your project’s summary in three to five sentences and 50 to 110 words: the question, the method, the finding with a percent, and one limit.',
          starter: 'I did a project about lifting and learned a lot.',
          tests: [
            { name: 'between 50 and 110 words', words: [50, 110] },
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'gives a percent', uses: '\\d+(\\.\\d+)?\\s?(%|percent)' },
            { name: 'names the model', uses: '\\bmodel\\b', flags: 'i' },
            { name: 'states a limit', uses: '\\b(limit|does not|ignores|leaves out)', flags: 'i' },
          ],
          hints: [
            'Sentence one: what you asked. Sentence two: how, in a phrase (photos and a 2D static model).',
            'Then the finding with its percent, and a sentence on what the model leaves out.',
          ],
          solution: 'I asked how much the way I lift a 6 kg laundry basket changes the force in my low back muscles. Using side photos with a scale and a 2D static model of the low back, I worked the muscle force for a bent-over lift and an upright lift with the basket close. The upright, close lift cut the force by about 43 percent, and the cut held for muscle arms from 4 to 6 cm. The model ignores speed, twisting and the help of the abdomen, so the forces are estimates.',
          review: 'Look for a clear question, the method in brief, a number for the finding, and an honest limit, in plain sentences.',
          after: 'Anyone can read that in twenty seconds and know what you did. That is a summary.',
        },
      },
      {
        say: 'On a résumé, a project is one line: a strong verb, what you did, the tool, and the result as a number.',
        board: {
          title: 'Naming the project',
          lines: [
            'Résumé: “Modeled low-back loads in a floor lift using',
            '  photo measurement and a 2D static model; showed a',
            '  43% drop in back muscle force with a changed technique.”',
            'Interview: situation, task, action, result, in a minute',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Interested in biomechanics', 'Did a project about backs', 'Modeled lifting loads from photos; showed 43% lower muscle force with a changed technique', 'Expert in spine surgery'],
          right: 2,
          why: 'It says what you did, how, and what you found, with a number. Never claim more than you did: a class project is not surgical expertise.',
        },
      },
      { say: 'In an interview, tell it as a story in a minute: the question you had, what you did, what you found, and what you would do differently next time.' },
      { say: 'Be ready for the follow-up question an interviewer always asks: how do you know it is right? Your checks and your EMG comparison are the answer.' },
      { say: 'Put the two pages in a portfolio: a shared folder, a simple website or a GitHub page. Remove anything that could identify another person.' },
      {
        check: {
          ask: 'Your best photo shows your roommate in the background. What do you do before putting it in a public portfolio?',
          replies: ['Post it; it is your project', 'Crop or blur them out, or ask their permission', 'Add their name to the caption', 'Post it privately and share the link widely'],
          right: 1,
          why: 'A person shown in your work should agree to it. Crop or blur them, or ask first. The same rule holds for every gait video a lab ever shares.',
        },
      },
      { say: 'What next? Learn OpenSim, the free muscle-model software, and Python or MATLAB for force data. Then BME 303, which asks what implants are made of.' },
      { say: 'Gait labs and university biomechanics labs often take student volunteers. Ergonomists can certify once they have a degree and experience.' },
      {
        explain: {
          ask: 'In your own words: tell your project in one minute — the question, what you did, what you found, and what you would change.',
          look: ['question', 'photo', 'model', 'percent', 'found', 'next time'],
          model: 'I wanted to know how much my lifting style loads my back. I photographed myself lifting a basket two ways, measured the photos and used a low-back model. Lifting upright with the basket close cut the muscle force by 43 percent. Next time I would add EMG to check it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is BME 302. You can draw the forces in a body, size a bone or an implant, judge a lift, and show your work. Well done.' },
    ],
    recap: [
      'A finished analysis puts the finding first: summary, method, results with a figure and a table, limits, sources.',
      'State the limits of the model plainly; they show you know its edges.',
      'Name the project on a résumé with a verb, the method and a number, and tell it as a one-minute story.',
      'Next: OpenSim, Python or MATLAB for data, BME 303, and volunteering in a biomechanics lab.',
    ],
    words: [
      { term: 'summary', means: 'the opening few sentences of a report: question, method and finding' },
      { term: 'limitations', means: 'what a model or study leaves out, stated so readers can judge it' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'OpenSim', means: 'free software for building muscle and skeleton models and simulating movement' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a project as a short story' },
    ],
    homework: {
      deed: 'Finish your two-page analysis, add a résumé line and show one person',
      how: '1. Assemble the two pages: summary, method, results (figure and table), limits, sources.\n2. Write your summary in three to five sentences with your headline percent.\n3. Write one résumé line with a verb, the method and the number.\n4. Crop or blur anyone else out of your photos, then save it as a PDF in a portfolio folder.\n5. Show it to one person and tell it in a minute. Note their first question.',
      link: 'https://simtk.org/projects/opensim',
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
  {
    ask: 'A muscle pulls on a bone at 15° to its length. Which part of its force turns the bone about the joint?',
    replies: ['F × sin 15°, the part across the bone', 'F × cos 15°, the part along the bone', 'The whole force F', 'None of it; muscles at an angle cannot turn bones'],
    right: 0,
    why: 'Only the component across the bone makes a moment. The component along it, F cos θ, presses the bone into the joint.',
  },
  {
    ask: 'A worker lifts bent over. His upper body weighs 400 N at 0.20 m in front of the L5/S1 disc, and the back muscles act 0.05 m behind it. With no load in hand, what force must they make?',
    replies: ['20 N', '400 N', '8,000 N', '1,600 N'],
    right: 3,
    why: 'Moments about the disc: F × 0.05 = 400 × 0.20 = 80 N·m, so F = 1,600 N. The upper body alone loads the back heavily when bent.',
  },
  {
    ask: 'Why is a long bone, built as a hollow tube, stronger in bending than a solid rod of the same mass?',
    replies: ['The hollow is filled with fluid that pushes back', 'Its material sits farther from the center, which raises I and lowers the bending stress', 'Hollow bones are made of stronger mineral', 'Bending stress does not depend on shape'],
    right: 1,
    why: 'Bending stress is M c ÷ I, and I grows with the fourth power of the distance from the center. Material moved outward raises I a lot.',
  },
  {
    ask: 'A walking force peak in a data file reads 7.8 body weights. What is the best first step?',
    replies: ['Report it as a new finding', 'Average it with the other foot', 'Suspect an error and check the units, the body weight and the plate’s zero', 'Delete the trial and say nothing'],
    right: 2,
    why: 'Walking peaks near 1.1 to 1.2 BW. A value far outside the range points to an error to find, and the raw data is kept and the bad trial marked.',
  },
  {
    ask: 'With the NIOSH lifting equation, a 12 kg box gives a recommended weight limit of 8 kg. What is the lifting index, and what does it mean?',
    replies: ['1.5; the lift raises the risk for some workers and should be redesigned', '0.67; the lift is safe for nearly everyone', '1.5; the workers must be trained to lift better', '20; the lift is forbidden'],
    right: 0,
    why: 'LI = 12 ÷ 8 = 1.5. Over 1, risk rises for some workers, so the job should be changed: height, reach or load first, training last.',
  },
  {
    ask: 'In a clinical gait lab, which belongs in the engineer’s report?',
    replies: ['The cause of the patient’s limp', 'A new exercise program', 'Advice to have surgery', 'Measured values beside normal ranges, with notes on the data’s quality'],
    right: 3,
    why: 'The engineer measures and reports. Interpreting the numbers and deciding on care belong to the clinicians who examine the patient.',
  },
  {
    ask: 'A headform hits an anvil at 6.2 m/s and the helmet foam crushes 0.020 m as it stops evenly. About what is the average deceleration?',
    replies: ['About 10 g', 'About 31 g', 'About 98 g', 'About 980 g'],
    right: 2,
    why: 'a = v² ÷ 2d = 38.44 ÷ 0.040 = 961 m/s², about 98 g. The U.S. bicycle helmet standard passes a peak of 300 g or less.',
  },
  {
    ask: 'A hip stem passes a standard fatigue test against its written requirement. What is this an example of?',
    replies: ['Validation', 'Verification', 'Clinical trial', 'Post-market surveillance'],
    right: 1,
    why: 'Showing a device meets its written requirements is verification. Validation asks whether it meets users’ real needs, often in real use.',
  },
  {
    ask: 'In your project, the muscle moment arm is uncertain (4 to 6 cm). Why is the percent saved by a better lifting technique still trustworthy?',
    replies: ['Because the arm was measured exactly', 'Because 5 cm is always right', 'Because percents never depend on inputs', 'Because the same arm divides both moments, so it cancels out of the comparison'],
    right: 3,
    why: 'Each force scales with 1 ÷ arm, so both shift by the same factor. Their ratio, and so the percent saved, does not depend on the guess.',
  },
  {
    ask: 'A ruler in a project photo was held much nearer the camera than the body. What error does that cause?',
    replies: ['Body distances come out too small, because the ruler looks too big', 'Body distances come out too large', 'Only angles are affected', 'No error; the ruler sets the scale'],
    right: 0,
    why: 'Nearer things look bigger, so the scale factor comes out too small and every body distance is underestimated. Keep the ruler in the same plane.',
  },
];
