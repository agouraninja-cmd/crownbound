// MINE 302 — Rock Mechanics & Ground Control. Professor Odalys Quintanar, the
// Bedrock Lab (the Survey Hall, Ironhold). Rock strength and the stress
// underground; rock mass classification (RQD, RMR) and slopes; tunnels,
// pillars and support; monitoring, blasting and ground failure. Its stations:
// 0 the demonstration table (the rock press and its plaster pillars, the
// blast box), 1 the core samples (Luz: logging a core tray). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mine302-1',
    title: 'Rock strength and stress underground',
    minutes: 14,
    goals: [
      'Compute the unconfined compressive strength of a core and the Mohr–Coulomb shear strength',
      'Estimate the vertical stress at a depth, and explain the role of confinement',
      'Compare strength with stress as a factor of safety',
    ],
    steps: [
      {
        say: 'Welcome back to the Bedrock Lab. Today we ask the oldest question underground: will the rock hold? It comes down to strength against stress.',
        board: {
          title: 'MINE 302 · Lesson 1: Strength and stress',
          lines: [
            'Stress: force on an area',
            'Strength: the stress at which the rock fails',
            'Compression, tension, and confinement',
            'How much stress is there underground?',
          ],
        },
      },
      {
        say: 'You know stress from mechanics of materials: force over area. Rock people use megapascals. One MPa is one newton per square millimeter.',
        board: {
          title: 'Stress and the core test',
          lines: [
            'σ = F ÷ A     1 MPa = 1 N/mm²',
            'UCS = unconfined compressive strength',
            'UCS = failure load ÷ cross-section of the core',
            'Granite: roughly 100–250 MPa. Shale: far less.',
            'Tension: rock holds about a tenth of its UCS',
          ],
        },
      },
      { say: 'Rock is strong when squeezed and weak when pulled. That one fact explains why roofs fall and why arches stand.' },
      { say: 'One convention: in rock mechanics we call compression positive, because compression is what rock mostly sees. Tension then shows as negative.' },
      {
        lab: {
          title: 'Crushing a core in the rock press',
          at: 0,
          intro: 'Come to the demonstration table. I have the hydraulic rock press running, and a granite core, 50 mm across. We will find out what it can carry.',
          steps: [
            {
              do: 'Load the core between the steel plates',
              see: 'The press closes on a granite cylinder. A gauge reads the load in kilonewtons and climbs smoothly. The rock shows nothing at all, until suddenly it does.',
            },
            {
              do: 'Watch it fail',
              see: 'At 300 kN there is a sharp crack. The core bursts into long slabs split along its length, with cones of rock left at the ends. The gauge drops to near zero. Hard rock fails suddenly.',
            },
            {
              do: 'Compute the strength',
              ask: 'Peak load 300 kN, on a core 50 mm across (area 1,964 mm²). What is the UCS?',
              replies: ['153 MPa', '6 MPa', '1,530 MPa'],
              right: 0,
              why: '300 kN is 300,000 N. 300,000 ÷ 1,964 mm² = 153 N/mm², which is 153 MPa. That is a strong granite. Watch the units: kN to N first.',
            },
            {
              do: 'Test a second core with the sides held in oil',
              see: 'A rubber sleeve and oil pressure squeeze this core from all sides while the press loads the ends. It carries far more load than the first before it fails.',
            },
            {
              do: 'Name the effect',
              ask: 'The core with its sides squeezed carried much more load. What does confinement do to strength?',
              replies: ['It raises it', 'It lowers it', 'It makes no difference'],
              right: 0,
              why: 'Squeezing the sides keeps cracks from opening, so the rock carries more. Rock deep underground is confined, so it is stronger there than on the bench.',
            },
          ],
          record: 'In your own words: why does the press result understate how strong a rock is deep in the ground?',
          after: 'The bench test is the floor, not the ceiling. The confined test is closer to what the ground does.',
        },
      },
      {
        check: {
          ask: 'A slab of rock rests on the walls at each end of a tunnel roof and sags under its own weight. Where is it most likely to crack first?',
          replies: [
            'The top face at midspan, which is squeezed',
            'The bottom face at midspan, which is stretched',
            'The middle, which has no stress',
            'The ends, where it rests on the walls',
          ],
          right: 1,
          why: 'A sagging beam stretches on its underside. Rock is weak in tension, about a tenth of its compressive strength, so cracks start there and the slab falls.',
        },
      },
      { say: 'Shear is how rock fails along a surface. Mohr and Coulomb gave a rule: part of the strength is stuck on, and part grows as surfaces press together.' },
      {
        say: 'The stuck-on part is cohesion, c. The other is friction. How hard the surfaces are pressed together is the normal stress σn.',
        board: {
          title: 'Mohr–Coulomb shear strength',
          lines: [
            'τ = c + σn × tan φ',
            'τ: shear strength · c: cohesion',
            'σn: normal stress on the surface',
            'φ: friction angle (often 25–45° for rock)',
            'More squeezing → more friction → more strength',
          ],
        },
      },
      {
        solve: {
          title: 'Shear strength on a plane',
          prompt: 'A rock has cohesion c = 10 MPa and friction angle φ = 35°. The normal stress on a plane is 20 MPa. Using `τ = c + σn × tan φ` (tan 35° = 0.700), what is the shear strength?',
          answer: 24,
          tolerance: 0.1,
          unit: 'MPa',
          hints: [
            'The friction part is σn × tan φ = 20 × 0.700.',
            '20 × 0.700 = 14. Add the cohesion of 10.',
          ],
          solution: 'Friction part = 20 × 0.700 = 14 MPa. Add cohesion: 10 + 14 = 24 MPa. Double the squeezing and the friction part doubles too.',
        },
      },
      { say: 'That is the idea behind every fault and every slope: friction grows as surfaces are pressed together, so loose, wet, unloaded rock slides.' },
      {
        say: 'Now the stress in the ground itself. Before anyone digs, every point is already loaded by the weight of the rock above it.',
        board: {
          title: 'Vertical stress from the overburden',
          lines: [
            'σv = γ × z (unit weight × depth)',
            'Rock: γ ≈ 27 kN/m³ → 0.027 MPa per meter of depth',
            'At 500 m: σv = 0.027 × 500 = 13.5 MPa',
            'Horizontal stress: σh = k × σv',
            'Near surface k is often above 1; deep, nearer 1',
          ],
        },
      },
      { say: 'Horizontal stress comes partly from rock pushing sideways under its weight, partly from tectonic squeeze. Weight cannot predict it: measure it.' },
      { say: 'A mine at 1,000 m is loaded to about 27 MPa before anyone digs. Weak rocks like shale can have a UCS near or below that. Depth matters.' },
      {
        solve: {
          title: 'Stress at depth',
          prompt: 'A drift is cut at a depth of 750 m in rock with a unit weight of 27 kN/m³ (0.027 MPa per meter). What is the vertical stress there, in MPa?',
          answer: 20.25,
          tolerance: 0.1,
          unit: 'MPa',
          hints: [
            'σv = 0.027 MPa per meter × depth in meters.',
            '0.027 × 750 = ?',
          ],
          solution: 'σv = 0.027 × 750 = 20.25 MPa. That is about 200 times atmospheric pressure, and it doubles at 1,500 m.',
          after: 'Stress grows steadily with depth. That is why deep mines are different places.',
        },
      },
      { say: 'Hard rock fails suddenly, like glass. Soft rock squeezes and flows. The two need different engineering, and you must know which you have.' },
      {
        say: 'The test of safety is a ratio: strength over the stress it must carry. Engineers call it the factor of safety.',
        board: {
          title: 'Factor of safety',
          lines: [
            'FS = strength ÷ stress',
            'FS = 1: on the edge of failure',
            'FS below 1: failure',
            'Example: strength 60 MPa, stress 30 MPa → FS = 2',
            'Required FS depends on what failure would cost',
          ],
        },
      },
      {
        check: {
          ask: 'A pillar carries 12 MPa and its strength is 30 MPa. What is its factor of safety?',
          replies: ['0.4', '2.5', '18', '42'],
          right: 1,
          why: 'FS = strength ÷ stress = 30 ÷ 12 = 2.5. Dividing the other way gives 0.4, which would mean the pillar had already failed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can rock deep underground carry more than the same rock tested on a bench, and what happens when a tunnel is cut?',
          look: ['confine', 'confinement', 'squeeze', 'sides', 'wall', 'strength'],
          model: 'Deep rock is squeezed from all sides, and confinement keeps cracks closed so the rock is stronger. When a tunnel is cut, the confinement on the wall is removed, so the rock at the wall behaves more like the bench sample.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'UCS is the failure load divided by the core’s cross-section. Rock is strong in compression and weak in tension, about a tenth.',
      'Confinement raises strength. Shear strength by Mohr–Coulomb is τ = c + σn tan φ.',
      'Vertical stress is about 0.027 MPa per meter of depth. Horizontal stress is k × σv, and must be measured.',
      'Factor of safety = strength ÷ stress. At FS = 1 the rock is on the edge of failure.',
    ],
    words: [
      { term: 'UCS', means: 'unconfined compressive strength: the stress at which a core fails when pressed at its ends only' },
      { term: 'confinement', means: 'squeezing a rock from the sides, which raises the load it can carry' },
      { term: 'cohesion', means: 'the part of shear strength that does not depend on how hard surfaces are pressed together' },
      { term: 'friction angle', means: 'the angle that sets how much shear strength grows with normal stress' },
      { term: 'overburden', means: 'the weight of the rock lying above a point underground' },
      { term: 'factor of safety', means: 'strength divided by stress; below 1 means failure' },
    ],
    homework: {
      deed: 'Compute UCS and a depth stress for three cases by hand',
      how: 'Work out: (1) a 54 mm core that fails at 400 kN (area = π × 27² mm²); (2) the vertical stress at 200 m, 600 m and 1,200 m using 0.027 MPa per meter; (3) a rough factor of safety, UCS ÷ σv, for a rock with UCS 80 MPa at each of those depths. At which depth does FS drop below 3? Write down the units each time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mine302-2',
    title: 'Rock mass classification and slopes',
    minutes: 14,
    goals: [
      'Compute RQD from a core run and add up an RMR rating',
      'Explain why a rock mass is weaker than a core of the same rock',
      'Name the slope failure modes, and compute a planar-sliding factor of safety',
    ],
    steps: [
      {
        say: 'A core in the press is intact rock. But a mine wall is not one piece. It is blocks held together by their own joints. The joints decide the strength.',
        board: {
          title: 'MINE 302 · Lesson 2: Rock mass and slopes',
          lines: [
            'Intact rock vs the rock mass',
            'RQD: how broken is the core?',
            'RMR: a score from 0 to 100',
            'Slopes: how they fail, and a factor of safety',
          ],
        },
      },
      { say: 'Think of a brick wall with no mortar. The bricks are strong, the wall is not. Joints are those lines, so a rock mass can be far weaker than its core.' },
      {
        say: 'Quick count first. RQD, rock quality designation, is the percent of a core run made of sound pieces at least 10 centimeters long.',
        board: {
          title: 'RQD',
          lines: [
            'RQD = (sum of pieces ≥ 10 cm) ÷ (length of the run) × 100',
            'Pieces shorter than 10 cm do not count',
            '90–100 excellent · 75–90 good · 50–75 fair',
            '25–50 poor · under 25 very poor',
          ],
        },
      },
      {
        lab: {
          title: 'Logging a core tray',
          at: 1,
          intro: 'Come to the core samples. Luz has a tray from a tunnel route, one 2.0 m run, and a logging sheet. Let us score the rock.',
          steps: [
            {
              do: 'Fit the broken pieces together and measure',
              see: 'Seven pieces of sound core: 25, 18, 12, 40, 8, 30 and 22 cm, with crumbled gaps between them. The whole run was 200 cm.',
            },
            {
              do: 'Work out the RQD',
              ask: 'Count only the pieces of 10 cm or more. What is the RQD of the 200 cm run?',
              replies: ['73.5%', '77.5%', '50%'],
              right: 0,
              why: 'The 8 cm piece does not count. 25 + 18 + 12 + 40 + 30 + 22 = 147 cm. 147 ÷ 200 = 73.5%. Counting every piece gives 77.5%, which is wrong.',
            },
            {
              do: 'Look at the joint surfaces',
              see: 'Slightly rough, tight joints about 30 cm apart, rust-stained, the rock beside them badly weathered. No clay. In RMR, spacing of 0.2–0.6 m scores 10 of 20; this condition, 20 of 30.',
            },
            {
              do: 'Read the driller’s water note',
              see: 'The log says the hole was damp but never flowed. Damp ground scores 10 of 15, better than wet or dripping ground.',
            },
            {
              do: 'Class the RQD',
              ask: 'RQD 73.5% falls in which quality class?',
              replies: ['Fair', 'Excellent', 'Very poor'],
              right: 0,
              why: '50–75 is fair, close to good, which begins at 75. In RMR, an RQD of 50–75 scores 13 of 20. RQD alone is blunt, so we add more factors.',
            },
          ],
          record: 'In your own words: why does RQD ignore pieces shorter than 10 cm?',
          after: 'RQD, joint spacing and condition, water. Add the rock’s strength and those are all five inputs to RMR.',
        },
      },
      {
        say: 'RMR, rock mass rating, is Bieniawski’s score. Five ratings add up, then you adjust for how the joints sit against your opening.',
        board: {
          title: 'RMR (1989): five ratings',
          lines: [
            '1. Intact rock strength (UCS): 0–15',
            '2. RQD: 3–20',
            '3. Joint spacing: 5–20',
            '4. Joint condition: 0–30',
            '5. Groundwater: 0–15   then subtract for joint direction',
          ],
        },
      },
      {
        say: 'The sum puts the rock in a class, from very good to very poor. The class tells you how long a roof may stand and what support to expect.',
        board: {
          title: 'RMR classes',
          lines: [
            'I: 81–100 very good',
            'II: 61–80 good',
            'III: 41–60 fair',
            'IV: 21–40 poor',
            'V: 0–20 very poor',
          ],
        },
      },
      { say: 'Each class carries experience. A class I roof may stand for years unsupported. A class V roof needs support almost at once, and often the face too.' },
      { say: 'Another is the Q system, by Barton. Q multiplies and divides six factors, and ranges from 0.001 to 1,000. Both systems read the same ground.' },
      {
        solve: {
          title: 'A final RMR',
          prompt: 'The rock mass from that tray scores: strength 12 (its UCS falls in the 100–250 MPa band), RQD 13, joint spacing 10, joint condition 20, groundwater 10. The joint direction is unfavorable for the tunnel, an adjustment of −10. What is the final RMR?',
          answer: 55,
          hints: [
            'Add the five ratings first: 12 + 13 + 10 + 20 + 10.',
            'The sum is 65. Now subtract the 10 for unfavorable joint direction.',
          ],
          solution: '12 + 13 + 10 + 20 + 10 = 65. Adjustment −10: RMR = 55. That is class III, fair rock. Without the adjustment it would have been class II, good rock.',
          after: 'The orientation of the joints dropped it a whole class. Direction matters.',
        },
      },
      { say: 'Notice what that solve showed. Where the joints point can matter as much as how strong the rock is.' },
      {
        check: {
          ask: 'A rock mass has an RMR of 28. Which class is it, and what should the engineer expect?',
          replies: [
            'Class II, good: light support',
            'Class IV, poor: heavy support and care',
            'Class III, fair: no support',
            'Class V, very poor: impossible to tunnel',
          ],
          right: 1,
          why: '21–40 is class IV, poor. Expect short stand-up time and heavy support, with the face supported quickly. It can be tunneled, just carefully.',
        },
      },
      { say: 'Joints come in sets: groups that run the same way because the same stresses made them. Map the sets and you can predict which blocks drop or slide.' },
      {
        say: 'Now slopes: open pit walls, road cuts, dam abutments. A slope fails when the weight along a surface beats the strength along it.',
        board: {
          title: 'How slopes fail',
          lines: [
            'Planar: sliding on one joint or bedding plane',
            'Wedge: sliding on two planes along their line',
            'Toppling: slender blocks tip forward over their base',
            'Circular: weak or soil-like rock, curved surface',
            'Mostly the joints, not the rock, set the mode',
          ],
        },
      },
      {
        say: 'A block can slide on a plane only if it dips out of the face. Its dip, ψ, must be below the face angle and above the friction angle, φ.',
        board: {
          title: 'Planar sliding',
          lines: [
            'Needs: plane daylights, striking within ~20° of the face',
            'Plane dip ψ below the face angle',
            'Dry, no cohesion: it slides only if ψ is above φ',
            'FS = tan φ ÷ tan ψ    (FS below 1 means it slides)',
            'ψ = 28°, φ = 35° → FS = 0.700 ÷ 0.532 = 1.32: it holds',
          ],
        },
      },
      {
        solve: {
          title: 'Factor of safety against sliding',
          prompt: 'A dry joint plane dips at ψ = 25° out of a slope face. The friction angle is φ = 35°, with no cohesion. Using `FS = tan φ ÷ tan ψ` (tan 35° = 0.700, tan 25° = 0.466), what is the factor of safety?',
          answer: 1.5,
          tolerance: 0.05,
          hints: [
            'FS = tan 35° ÷ tan 25°.',
            '0.700 ÷ 0.466 = ?',
          ],
          solution: 'FS = 0.700 ÷ 0.466 = 1.50. Stable by this calculation. A steeper joint, a lower friction angle or any water behind it would pull the number down.',
          after: 'And water is the usual culprit, as the next question shows.',
        },
      },
      { say: 'Pit slopes are cut in benches, with flat berms to catch falling rock. The overall angle is flatter than each bench face. Water is pumped or drained.' },
      {
        check: {
          ask: 'Heavy rain fills the joint behind a slope with water. What happens to the slope’s factor of safety?',
          replies: [
            'It rises, because water adds weight',
            'It stays the same, since water does not touch the rock',
            'It falls, because water pressure pushes the block off the plane',
            'It rises, because water lubricates the rock',
          ],
          right: 2,
          why: 'Water pressure in the joint pushes up against the block, cutting the normal stress and so the friction. Water is among the most common triggers of slope failures, so drainage is key.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a rock mass in the ground weaker than a core of the same rock?',
          look: ['joint', 'blocks', 'slide', 'mortar', 'cracks', 'intact'],
          model: 'The core is intact rock. The rock mass is blocks separated by joints, which are weak planes where blocks can slide or fall apart. The joints, not the rock, set the strength, like a wall without mortar.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A rock mass is weaker than intact rock because of its joints. RQD = sum of sound pieces ≥ 10 cm ÷ run length.',
      'RMR adds five ratings (strength, RQD, spacing, condition, water), subtracts for joint direction, and gives a class from I to V.',
      'Slopes fail by planar, wedge, toppling or circular modes, set mostly by the joints.',
      'Dry planar sliding: FS = tan φ ÷ tan ψ. Water in the joint lowers it, and drainage helps.',
    ],
    words: [
      { term: 'rock mass', means: 'rock as it is in the ground: intact blocks separated by joints' },
      { term: 'joint', means: 'a crack in rock along which there has been little or no slip' },
      { term: 'RQD', means: 'rock quality designation: the percent of a core run made of sound pieces at least 10 cm long' },
      { term: 'RMR', means: 'rock mass rating: a 0–100 score from five ratings, adjusted for joint direction' },
      { term: 'planar failure', means: 'a block sliding along one plane out of a slope face' },
      { term: 'toppling', means: 'slender blocks of rock tipping forward over their base' },
    ],
    homework: {
      deed: 'Score a rock face for slope hazards and log its joints',
      how: 'Find a roadcut or quarry face (stay well away from the base and off private land). From a safe distance, photograph it, then sketch the joints. Note their direction, spacing and whether they dip out of the face. Using the planar sliding rule, judge whether any could slide. If you have a compass app, record a strike and dip. Write one sentence on what you would do to make it safer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mine302-3',
    title: 'Tunnels, pillars and support design',
    minutes: 14,
    goals: [
      'Find the stress concentrated at a tunnel wall',
      'Compute pillar stress and factor of safety in room-and-pillar mining',
      'Choose support and size a rock bolt for a loosened zone',
    ],
    steps: [
      {
        say: 'A tunnel is a hole in a stressed rock. The stress has to go around it, and where it bends it crowds up. Today is where that crowding goes.',
        board: {
          title: 'MINE 302 · Lesson 3: Tunnels, pillars, support',
          lines: [
            'Stress around an opening',
            'Pillars: how much they carry, how strong they are',
            'Support: bolts, mesh, shotcrete',
            'Sizing a bolt',
          ],
        },
      },
      {
        say: 'Think of water flowing in a river around a rock. It speeds up beside the rock. Stress “flows” around a tunnel and piles up at its wall.',
        board: {
          title: 'Stress at a circular opening (Kirsch)',
          lines: [
            'Equal stress in all directions σ: wall stress = 2σ',
            'Roof and floor: σθ = 3σh − σv',
            'Side walls: σθ = 3σv − σh',
            'σv vertical, σh horizontal stress before digging',
            'Negative means tension',
          ],
        },
      },
      {
        solve: {
          title: 'Stress at the side wall',
          prompt: 'Before digging, σv = 10 MPa and σh = 5 MPa. A circular tunnel is cut. Using `σθ = 3σv − σh` at the side walls, what is the stress at the side wall?',
          answer: 25,
          tolerance: 0.1,
          unit: 'MPa',
          hints: [
            '3 × σv = 3 × 10 = 30.',
            'Subtract σh = 5 from 30.',
          ],
          solution: 'σθ = 3 × 10 − 5 = 25 MPa. The side wall is carrying two and a half times the original vertical stress. If that nears the rock’s strength, the wall spalls. In hard, brittle rock spalling can begin well below the UCS.',
        },
      },
      { say: 'At 25 MPa the wall can spall, with slabs peeling off. In very deep, hard rock this can turn into a rockburst: a sudden, violent failure.' },
      { say: 'Shape matters too. A circle or an arch spreads stress smoothly. Square corners attract it, and that is where cracks begin.' },
      {
        check: {
          ask: 'At depth σv = 12 MPa and σh = 3 MPa. Using σθ = 3σh − σv for the roof, what happens at the roof of a circular tunnel?',
          replies: [
            'Compression of 21 MPa',
            'Compression of 9 MPa',
            'Tension of 3 MPa',
            'No stress at all',
          ],
          right: 2,
          why: '3 × 3 − 12 = −3 MPa. The minus sign is tension. Rock is weak in tension, so roofs crack where horizontal stress is low compared with the vertical.',
        },
      },
      {
        say: 'Now pillars. In room-and-pillar mining you cut rooms and leave columns of rock to hold the roof. Each pillar carries the load of the area around it.',
        board: {
          title: 'Pillar stress (tributary area)',
          lines: [
            'Square pillars: width w, rooms: width b',
            'Each pillar carries a square of side (w + b)',
            'σp = σv × (w + b)² ÷ w²',
            'σv = 8.1 MPa, w = 10 m, b = 6 m',
            'σp = 8.1 × 256 ÷ 100 = 20.7 MPa',
          ],
        },
      },
      { say: 'Take out more rock and each pillar carries more: σp = σv ÷ (1 − e), where e is the share of rock removed. It climbs steeply as e nears 100%.' },
      {
        say: 'A pillar’s strength depends on its shape: a squat one beats a tall, slender one of the same rock. One rule, from coal mines, is Bieniawski’s.',
        board: {
          title: 'Pillar strength (rule of thumb)',
          lines: [
            'S = S₁ × ( 0.64 + 0.36 × w ÷ h )',
            'S₁: strength of a cube of the rock mass',
            'w: pillar width · h: pillar height',
            'Higher w/h → stronger pillar',
            'FS = S ÷ σp',
          ],
        },
      },
      {
        check: {
          ask: 'Two pillars of the same rock: one is 6 m wide and 12 m high, the other 12 m wide and 6 m high. Which has the greater strength per area?',
          replies: [
            'The 6 m wide one, since it is taller',
            'The 12 m wide one, since its w ÷ h is higher',
            'They are equal, since both have the same area',
            'It depends only on the roof',
          ],
          right: 1,
          why: 'Strength rises with w ÷ h: 2.0 for the wide one against 0.5. Same rock, but the squat pillar is held in by the roof and floor at its ends, so it is stronger.',
        },
      },
      {
        lab: {
          title: 'Squat and slender plaster pillars',
          at: 0,
          intro: 'Back to the demonstration table. I have cast plaster pillars, each 5 cm square, one short, one tall. The press will tell us which is the safer shape.',
          steps: [
            {
              do: 'Press the tall, slender pillar',
              see: 'Fifteen centimeters tall on a 5 cm base. At a modest load it splits along its length and sheds slabs from its sides. The gauge peaks low.',
            },
            {
              do: 'Press the short, squat pillar',
              see: 'Five centimeters tall on the same base, same plaster. It carries far more before it cracks. The plates grip its ends, so the middle is held in and confined.',
            },
            {
              do: 'Compare their width-to-height ratios',
              ask: 'The tall pillar has w ÷ h of 0.33, the squat one 1.0. In the rule S₁(0.64 + 0.36 w/h), which is stronger, and by about how much?',
              replies: [
                'Squat: about 31% stronger (1.00 against 0.76)',
                'They are the same, since the plaster is the same',
                'Tall: about 31% stronger',
              ],
              right: 0,
              why: 'Tall: 0.64 + 0.36 × 0.33 = 0.76. Squat: 0.64 + 0.36 × 1 = 1.00. 1.00 ÷ 0.76 is about 1.31. The plates confine a squat pillar’s core.',
            },
            {
              do: 'Take out one of four pillars',
              see: 'I slide one pillar out of a loaded row of four under a plate. Its neighbors take its share and the next one cracks within seconds. A cascade of failures, called a pillar run, follows.',
            },
            {
              do: 'Think about the cascade',
              ask: 'What is the lesson of the cascade for pillar design?',
              replies: [
                'Pillars share load, so one weak pillar can start a chain failure',
                'One pillar failing never affects the others',
                'Four pillars are always safer than three',
              ],
              right: 0,
              why: 'When one fails, its load goes to the neighbors, which may already be near their limit. Designs need real margins, and one weak spot must not be able to bring the panel down.',
            },
          ],
          record: 'In your own words: why is a short, wide pillar stronger than a tall, thin one of the same rock?',
          after: 'Shape, size and margin. The plaster is only a model, but the pattern is real.',
        },
      },
      {
        solve: {
          title: 'Pillar stress',
          prompt: 'At 300 m depth σv = 0.027 × 300 = 8.1 MPa. Square pillars are 10 m wide with rooms 6 m wide. Using `σp = σv × (w + b)² ÷ w²`, what is the average pillar stress?',
          answer: 20.7,
          tolerance: 0.1,
          unit: 'MPa',
          hints: [
            'The pillar-and-room spacing is w + b = 10 + 6 = 16 m.',
            '(16 ÷ 10)² = 2.56. Multiply by 8.1.',
          ],
          solution: '(w + b) ÷ w = 16 ÷ 10 = 1.6, squared 2.56. σp = 8.1 × 2.56 = 20.7 MPa. The pillars carry about two and a half times the stress that the overburden alone puts on the rock.',
        },
      },
      {
        solve: {
          title: 'Pillar factor of safety',
          prompt: 'Those pillars are 10 m wide and 5 m high, and S₁ = 40 MPa. Using `S = S₁(0.64 + 0.36 w/h)` and a pillar stress of 20.7 MPa, what is the factor of safety?',
          answer: 2.6,
          tolerance: 0.05,
          hints: [
            'w ÷ h = 10 ÷ 5 = 2. So 0.64 + 0.36 × 2 = 1.36.',
            'S = 40 × 1.36 = 54.4 MPa. Divide by 20.7.',
          ],
          solution: 'S = 40 × (0.64 + 0.36 × 2) = 40 × 1.36 = 54.4 MPa. FS = 54.4 ÷ 20.7 = 2.6. That would normally be accepted as safe against pillar failure.',
        },
      },
      { say: 'Required margin depends on the cost of failure. A pillar under a town gets a larger factor of safety than one in a remote, short-lived panel.' },
      {
        say: 'Support is what you add when rock cannot carry itself. Bolts, mesh, shotcrete and steel sets each have a job. The aim: help the rock hold itself up.',
        board: {
          title: 'Ground support',
          lines: [
            'Rock bolts: tie loosened rock to sound rock behind it',
            'Mesh: catches small pieces between bolts',
            'Shotcrete: sprayed concrete seals and binds the surface',
            'Steel sets: arches for very weak ground',
            'Rule of thumb: bolt spacing at most half the bolt length',
          ],
        },
      },
      {
        say: 'To size a bolt, think of the weight it holds. It hangs loosened rock from sound rock above. The load is that weight, times a safety margin.',
      },
      { say: 'Bolts come as grouted steel bars, friction bolts that grip the hole, and long cable bolts. Support goes in fast, since loose rock keeps loosening.' },
      { say: 'A bolt works only if its anchor sits beyond the loosened zone, in sound rock. Otherwise it just holds loose rock to more loose rock.' },
      {
        solve: {
          title: 'Bolt load',
          prompt: 'Bolts on a 1.5 m by 1.5 m grid suspend a loosened zone 1.5 m thick. Rock weighs 26 kN/m³. What capacity must each bolt have for a factor of safety of 1.5? Weight = area × thickness × unit weight.',
          answer: 131.6,
          tolerance: 0.5,
          unit: 'kN',
          hints: [
            'Volume per bolt = 1.5 × 1.5 × 1.5 = 3.375 m³.',
            'Weight = 3.375 × 26 = 87.75 kN. Multiply by the 1.5 factor of safety.',
          ],
          solution: 'Volume = 1.5 × 1.5 × 1.5 = 3.375 m³. Weight = 3.375 × 26 = 87.75 kN. With FS 1.5: 87.75 × 1.5 = 131.6 kN per bolt, so choose a bolt rated above that.',
          after: 'So pick a bolt rated above 132 kN. Real designs also check how well the bolt grips the rock.',
        },
      },
      {
        explain: {
          ask: 'In your own words: in room-and-pillar mining, why does leaving a weak pillar put more than just that pillar at risk?',
          look: ['load', 'share', 'neighbor', 'cascade', 'transfer', 'chain'],
          model: 'Pillars share the roof’s load. If a weak one fails, its load transfers to the neighbors, which may already be near their limit, and they can fail in turn. One weak pillar can start a chain failure across the panel.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Opening a tunnel concentrates stress at its wall: 2σ for equal stresses, and for a circle, roof σθ = 3σh − σv and side σθ = 3σv − σh.',
      'Pillar stress by tributary area is σp = σv (w + b)² ÷ w². Squat pillars are stronger: S = S₁(0.64 + 0.36 w/h).',
      'A pillar can fail in a cascade, because the neighbors take over its load. Keep real margins.',
      'Support helps the rock hold itself. A bolt’s load is the loosened rock it carries, times a safety factor.',
    ],
    words: [
      { term: 'stress concentration', means: 'the build-up of stress where load must flow around an opening' },
      { term: 'tributary area', means: 'the area of ground a single pillar or support carries the load of' },
      { term: 'pillar', means: 'a column of rock left to hold up the roof' },
      { term: 'extraction ratio', means: 'the share of the rock removed from a mining panel' },
      { term: 'rock bolt', means: 'a steel bar anchored in the rock to reinforce it or tie loose rock to sound rock' },
      { term: 'shotcrete', means: 'concrete sprayed onto a rock surface as support' },
    ],
    homework: {
      deed: 'Design the pillars for a small room-and-pillar panel on paper',
      how: 'Pick a depth between 100 and 400 m and work out σv at 0.027 MPa per meter. Choose a pillar width and a room width, then compute the pillar stress. Take a pillar height of 4 m and S₁ = 35 MPa, compute the pillar strength and the factor of safety. Adjust the room width until FS is about 2. Write down what you chose and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mine302-4',
    title: 'Monitoring, blasting and ground failure',
    minutes: 14,
    goals: [
      'Describe how ground is monitored and what the warning signs are',
      'Use the inverse velocity method to estimate a failure time',
      'Compute a powder factor and a scaled distance for a blast',
    ],
    steps: [
      {
        say: 'Ground rarely fails without warning. Monitoring catches it and gives people time to move. Then we turn to blasting, which breaks rock on purpose.',
        board: {
          title: 'MINE 302 · Lesson 4: Monitoring and blasting',
          lines: [
            'Warning signs of failure',
            'Instruments and response plans',
            'Predicting a slope failure',
            'Blast design and vibration',
          ],
        },
      },
      {
        say: 'Falls of ground, loose rock dropping from the roof or walls, have long been a leading cause of deaths underground. Most give signs first.',
      },
      {
        say: 'Underground, watch for cracking sounds, small falls, new cracks, bulging walls and new water. On a slope: cracks behind the crest, a bulging toe.',
        board: {
          title: 'Warning signs',
          lines: [
            'Underground: noises, small falls, new cracks, wet spots',
            'Walls and roofs: bulging, spalling, bolts loading up',
            'Slopes: tension cracks behind the crest',
            'Slopes: a bulging toe, rockfalls getting more frequent',
            'Act on the first sign, not the last',
          ],
        },
      },
      { say: 'Squeezing ground is a slow cousin of a fall. Weak rock under high stress creeps into the opening and closes it over weeks. Convergence tape shows it.' },
      {
        say: 'You do not rely on eyes alone. Instruments measure movement in millimeters, long before a person would see it.',
        board: {
          title: 'Monitoring tools',
          lines: [
            'Convergence tape: closing of a tunnel',
            'Extensometers: movement deep in the rock',
            'Survey prisms and slope radar: slope movement',
            'Piezometers: water pressure in the ground',
            'Microseismic sensors: the rock’s own small cracks',
          ],
        },
      },
      { say: 'Add a plan. A trigger action response plan, a TARP, says: at this reading, do this; at that one, clear the area. Decide before the alarm sounds.' },
      {
        check: {
          ask: 'A TARP says: above 5 mm/day, restrict access; above 20 mm/day, evacuate. A prism now reads 12 mm/day. What do you do?',
          replies: [
            'Nothing: it is under 20',
            'Evacuate immediately, since anything above 5 is an emergency',
            'Restrict access and watch closely',
            'Wait until a visible crack appears',
          ],
          right: 2,
          why: '12 is in the band between the two triggers: restrict access and keep watching. Deciding it in advance means nobody has to argue it during an emergency.',
        },
      },
      {
        say: 'On a failing slope, speed rises. The inverse velocity method plots one over speed against time. It often falls along a line that hits zero at failure.',
        board: {
          title: 'Inverse velocity (Fukuzono)',
          lines: [
            'Measure speed v of a slope point over time',
            'Plot 1/v against time',
            'Before failure the points often fall along a line',
            'Where the line reaches 1/v = 0 is the failure time',
            'A guide, not a guarantee: update as data come in',
          ],
        },
      },
      {
        solve: {
          title: 'When will it fail?',
          prompt: 'A slope prism moves at 2.5 mm per hour at hour 10 (1/v = 0.40) and 3.33 mm per hour at hour 12 (1/v = 0.30). If 1/v keeps falling in a straight line, at what hour does it reach zero?',
          answer: 18,
          tolerance: 0.2,
          unit: 'hours',
          hints: [
            '1/v falls from 0.40 to 0.30 in 2 hours, so 0.05 per hour.',
            'At hour 12 it is 0.30. At 0.05 per hour it needs 6 more hours to reach zero.',
          ],
          solution: 'Slope = (0.30 − 0.40) ÷ 2 = −0.05 per hour. From 0.30 at hour 12, it hits zero after 0.30 ÷ 0.05 = 6 more hours: at hour 18. The area must be cleared well before it.',
          after: 'Hour 18. In practice, people are out long before. The line only buys the time.',
        },
      },
      {
        check: {
          ask: 'Which monitoring record is the most worrying?',
          replies: [
            'A prism moving 1 mm a day, steady for a month',
            'A prism whose speed doubles every day for a week',
            'A prism that moved once and has not moved since',
            'A prism that moves a little faster in rain, then slows',
          ],
          right: 1,
          why: 'Steady creep can be managed. Accelerating movement means the slope is losing strength and failing. Speed doubling daily is the classic pattern before a collapse.',
        },
      },
      { say: 'Support is tested too. A pull test loads a few bolts to prove they hold what the design says. A bolt nobody tested is a guess.' },
      {
        say: 'Now blasting. Explosive in a drilled hole turns to gas in milliseconds, and the pressure cracks the rock. Design is where to put it, and when to fire.',
        board: {
          title: 'A blast pattern',
          lines: [
            'Holes drilled on a grid: burden and spacing',
            'Explosive in the lower part of each hole',
            'Stemming: crushed rock packed in the top of the hole',
            'Delays: holes fire in order, milliseconds apart',
            'Powder factor = kg of explosive ÷ m³ of rock',
          ],
        },
      },
      {
        lab: {
          title: 'The blast box',
          at: 0,
          intro: 'Back to the demonstration table: sand in a steel box under a clear lid, tiny charges in a row and a vibration sensor. We fire from behind the shield.',
          steps: [
            {
              do: 'Fire the whole row at once',
              see: 'All the charges go together. The sensor reads high, the sand heaves in one lump, and a crater edge breaks back behind the row. A lot of energy goes into shaking the box.',
            },
            {
              do: 'Fire it again with a short delay per hole',
              see: 'The charges now go one after another, a few milliseconds apart. Each one breaks toward the free space left by the last. The sensor reading is far lower.',
            },
            {
              do: 'Explain the lower reading',
              ask: 'Why does firing holes with delays give less vibration?',
              replies: [
                'Less explosive fires at any one instant, and each hole has a free face to break toward',
                'The delay makes the explosive weaker',
                'The sensor cannot read fast enough',
              ],
              right: 0,
              why: 'Vibration depends on the charge that goes off at the same time. Delays split it into small steps, and each hole gets a free face. That is also why the blast breaks better.',
            },
            {
              do: 'Move the sensor to twice the distance',
              see: 'The reading drops sharply, to well under half. Vibration fades quickly with distance, which is why a regulator sets limits at the nearest home or building.',
            },
            {
              do: 'Think about scaled distance',
              ask: 'Scaled distance is D ÷ √W. For the same charge per delay W, the sensor’s distance D doubles. What happens to scaled distance?',
              replies: ['It doubles', 'It halves', 'It does not change'],
              right: 0,
              why: 'W is unchanged, so D ÷ √W doubles with D. A larger scaled distance means a smaller vibration at the sensor.',
            },
          ],
          record: 'In your own words: name two ways to reduce vibration at a nearby house.',
          after: 'Smaller charges per delay and more distance. Those are the two levers on any blast.',
        },
      },
      {
        say: 'Regulators limit vibration at homes by peak particle velocity, PPV. In the U.S. it is often 0.5 to 2 inches per second, by frequency. Check yours.',
      },
      {
        solve: {
          title: 'Powder factor',
          prompt: 'A blast loads 450 kg of explosive to break 1,500 m³ of rock. Using `powder factor = kg of explosive ÷ m³ of rock`, what is the powder factor?',
          answer: 0.3,
          tolerance: 0.005,
          unit: 'kg per m³',
          hints: [
            'Divide the explosive by the volume of rock.',
            '450 ÷ 1,500 = ?',
          ],
          solution: '450 ÷ 1,500 = 0.30 kg per cubic meter. Too low a number gives poor fragmentation and boulders. Too high wastes money and throws rock and vibration.',
        },
      },
      {
        solve: {
          title: 'Scaled distance',
          prompt: 'A house is 200 m from a blast. The largest charge fired at any one delay is 100 kg. Using `scaled distance = D ÷ √W`, what is the scaled distance in m per √kg?',
          answer: 20,
          tolerance: 0.1,
          unit: 'm per √kg',
          hints: [
            'The square root of 100 kg is 10.',
            '200 ÷ 10 = ?',
          ],
          solution: '√100 = 10. 200 ÷ 10 = 20 m per √kg. A larger scaled distance means less vibration. The blaster plans the charge per delay to keep the vibration under the limit.',
          after: 'Twenty. Sites build tables of scaled distance against measured readings, and set their charge limit from it.',
        },
      },
      {
        say: 'Blasting safety is not optional. Clear and guard the area, sound the signals, wait for the all-clear. Only trained blasters handle a misfire.',
      },
      { say: 'Before anyone works under new ground, it is scaled: loose pieces are barred down, then the ground is supported. Never work under unsupported ground.' },
      {
        note: {
          prompt: 'In your own words: write the three things that give warning of a failing slope or tunnel, and one thing you would do about each.',
          example: 'Tension cracks behind the crest: put in prisms and set a TARP trigger.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ground usually warns before it fails: noises, cracks, small falls, new water, tension cracks and bulges. Act on the first sign.',
      'Instruments measure what eyes cannot, and a TARP decides the response before the alarm. Accelerating movement is the danger sign.',
      'The inverse velocity method plots 1/v and projects it to zero to estimate failure time. It is a guide, not a guarantee.',
      'Powder factor = kg ÷ m³. Scaled distance = D ÷ √W. Delays and distance cut vibration.',
    ],
    words: [
      { term: 'fall of ground', means: 'loose rock falling from a roof or wall of an opening' },
      { term: 'TARP', means: 'trigger action response plan: what to do at each monitoring reading' },
      { term: 'extensometer', means: 'an instrument that measures movement between points in the rock' },
      { term: 'powder factor', means: 'kilograms of explosive used per cubic meter of rock broken' },
      { term: 'stemming', means: 'crushed rock packed in the top of a blast hole to keep the gas in' },
      { term: 'peak particle velocity (PPV)', means: 'the greatest ground speed during a blast vibration; the usual limit measure' },
      { term: 'scaled distance', means: 'distance divided by the square root of the charge per delay' },
    ],
    homework: {
      deed: 'Make a TARP table for an imaginary slope and tunnel',
      how: 'Choose a slope or tunnel you could imagine. Write three monitoring readings (for example slope movement in mm per day) with three levels: normal, alert, evacuate. For each level write who is told, what work stops and who decides. Then compute the scaled distance for a blast 150 m from a house with 64 kg per delay (you should get 18.75).',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 50 mm diameter core (area 1,964 mm²) fails at 200 kN. About what is its unconfined compressive strength?',
    replies: ['102 MPa', '10 MPa', '1,020 MPa', '393 MPa'],
    right: 0,
    why: '200 kN is 200,000 N. 200,000 ÷ 1,964 = 102 MPa. 10 and 1,020 are slips of a power of ten, and 393 comes from multiplying 200 by 1.964 instead of dividing.',
  },
  {
    ask: 'A rock is squeezed from its sides while a press loads the ends. Compared with the unconfined test, what happens to the load it carries?',
    replies: ['It is less', 'It is the same', 'It cannot be measured', 'It is more'],
    right: 3,
    why: 'Confinement closes microcracks and raises the strength. That is why deep rock is stronger than a bench sample, until a tunnel removes the confinement at the wall.',
  },
  {
    ask: 'What is the vertical stress at a depth of 400 m, using 0.027 MPa per meter?',
    replies: ['1.08 MPa', '10.8 MPa', '108 MPa', '27 MPa'],
    right: 1,
    why: '0.027 × 400 = 10.8 MPa. Stress grows in a straight line with depth, about 0.027 MPa for each meter.',
  },
  {
    ask: 'A core run of 1.5 m has sound pieces of 30, 15, 8, 40, 12 and 25 cm. What is the RQD?',
    replies: ['100%', '87%', '81%', '60%'],
    right: 2,
    why: 'Pieces of 10 cm or more: 30 + 15 + 40 + 12 + 25 = 122 cm. The 8 cm piece does not count. 122 ÷ 150 = 81%. Counting every piece gives 87%.',
  },
  {
    ask: 'A rock mass has ratings of 7, 8, 8, 15 and 7, with an adjustment of −5 for joint orientation. What is the RMR and its class?',
    replies: ['40, class IV (poor)', '45, class III (fair)', '50, class III (fair)', '45, class II (good)'],
    right: 0,
    why: '7 + 8 + 8 + 15 + 7 = 45. Subtract 5 for orientation: 40. Class IV (poor) runs from 21 to 40. Forgetting the adjustment gives 45, class III.',
  },
  {
    ask: 'A joint plane dips 30° out of a dry slope face. The friction angle is 30° and there is no cohesion. What is the factor of safety?',
    replies: ['0.5', '1.5', '1.0', '2.0'],
    right: 2,
    why: 'FS = tan φ ÷ tan ψ = tan 30° ÷ tan 30° = 1.0. Exactly on the edge of sliding. Any water pressure would push it below 1.',
  },
  {
    ask: 'For a circular tunnel, σv = 20 MPa and σh = 10 MPa. What stress acts at the side wall (σθ = 3σv − σh)?',
    replies: ['30 MPa', '40 MPa', '70 MPa', '50 MPa'],
    right: 3,
    why: '3 × 20 − 10 = 50 MPa. The tunnel wall carries two and a half times the original vertical stress, which is why spalling starts there.',
  },
  {
    ask: 'In a room-and-pillar panel, σv = 6 MPa, pillars are 8 m wide and rooms 4 m wide. What is the average pillar stress?',
    replies: ['9 MPa', '13.5 MPa', '24 MPa', '6 MPa'],
    right: 1,
    why: '(w + b) ÷ w = 12 ÷ 8 = 1.5, squared 2.25. σp = 6 × 2.25 = 13.5 MPa. Pillars carry more than the overburden stress because the rooms’ share is shifted onto them.',
  },
  {
    ask: 'A slope prism’s 1/v falls from 0.60 to 0.40 in 4 hours, in a straight line. At about what hour from the first reading does it reach zero?',
    replies: ['12 hours', '8 hours', '10 hours', '6 hours'],
    right: 0,
    why: '1/v falls 0.05 per hour (0.20 in 4 hours). From 0.60 it needs 0.60 ÷ 0.05 = 12 hours to reach zero. It is a rough guide, so crews would leave far earlier.',
  },
  {
    ask: 'The charge per delay is 64 kg. A building is 160 m from the blast. What is the scaled distance, D ÷ √W?',
    replies: ['2.5 m per √kg', '10 m per √kg', '20 m per √kg', '40 m per √kg'],
    right: 2,
    why: '√64 = 8, and 160 ÷ 8 = 20 m per √kg. Dividing by the charge itself, 160 ÷ 64 = 2.5, forgets the square root.',
  },
];
