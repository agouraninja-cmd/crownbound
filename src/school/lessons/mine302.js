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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mine302-5',
    title: 'Practice: strength tests and their traps',
    minutes: 14,
    goals: [
      'Work a lab UCS result from a real core size without slips in area or units',
      'Estimate UCS in the field from a point load test, and know when a test is invalid',
      'Convert depth and stress between U.S. and metric units, and check a result for sense',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Same tools as unit 1, harder cases, and you do most of the work. Today: strength tests and the traps in their numbers.',
        board: {
          title: 'MINE 302 · Lesson 5: Strength tests in practice',
          lines: [
            'Unit 2: harder cases, more doing',
            'The lab UCS test, done right',
            'The point load test in the field',
            'Unit slips: kN, mm, feet and psi',
          ],
        },
      },
      {
        say: 'A lab UCS test follows a standard. In the U.S. that is ASTM D7012. The core is cut square, about twice as long as it is wide, and loaded steadily.',
        board: {
          title: 'A good UCS test',
          lines: [
            'U.S. standard: ASTM D7012 (ISRM methods elsewhere)',
            'Length about 2 to 2.5 times the diameter',
            'Ends ground flat and square to the axis',
            'Area = π × d² ÷ 4, with d the diameter in mm',
            'Report the failure mode, not just the number',
          ],
        },
      },
      { say: 'Worked example. A 54 mm core fails at 250 kN. Area is π × 54² ÷ 4 = 2,290 mm². Then 250,000 N ÷ 2,290 mm² = 109 MPa. Strong rock.' },
      {
        solve: {
          title: 'UCS of an HQ core',
          prompt: 'Your turn. An HQ core, 63.5 mm across, fails at 180 kN. Using `UCS = load ÷ (π × d² ÷ 4)`, what is its UCS in MPa?',
          answer: 56.8,
          tolerance: 0.3,
          unit: 'MPa',
          hints: [
            'Area = 3.1416 × 63.5² ÷ 4 = 3,167 mm². Load = 180,000 N.',
            '180,000 ÷ 3,167 = ?',
          ],
          solution: 'Area = π × 63.5² ÷ 4 = π × 4,032 ÷ 4 = 3,167 mm². Load = 180 kN = 180,000 N. UCS = 180,000 ÷ 3,167 = 56.8 MPa: a medium-strong rock.',
        },
      },
      { say: 'The most common slip is the area. Put the diameter in π × r² as if it were the radius and you get four times the area, so a quarter of the strength.' },
      {
        check: {
          ask: 'A student reports a UCS of 26 MPa for a granite you expected near 100 MPa. What slip is most likely?',
          replies: [
            'The core was loaded too slowly',
            'The granite was too dry',
            'The diameter was used as the radius, so the area came out four times too big',
          ],
          right: 2,
          why: 'Using π × d² instead of π × d² ÷ 4 makes the area four times too large, so the strength is a quarter of the truth: about 26 instead of about 104.',
        },
      },
      { say: 'Test several cores, not one. Rock varies along a hole. Five results and their spread say far more than one number ever can.' },
      { say: 'And report how it broke. A clean break through the rock is a valid test. A break along an old joint tells you about the joint, not the rock.' },
      {
        say: 'You cannot send every piece to a lab. The point load test squeezes core between two cone tips. It is fast, cheap and done beside the drill.',
        board: {
          title: 'Point load test (ASTM D5731)',
          lines: [
            'Is = P ÷ De²   (diametral test: De = core diameter)',
            'Corrected to a 50 mm core: Is(50)',
            'UCS ≈ K × Is(50), K often about 20 to 25',
            'K varies by rock: calibrate it with lab UCS tests',
            'Valid only if the break runs through both tips',
          ],
        },
      },
      { say: 'Worked example. A 50 mm core breaks at 5.0 kN. Is = 5,000 N ÷ 2,500 mm² = 2.0 MPa. With K = 24, the UCS is about 48 MPa.' },
      {
        lab: {
          title: 'A point load test at the core trays',
          at: 1,
          intro: 'Come to the core samples. Luz has a portable point load tester: a small frame, a hand pump and two cone tips. Let us test some core.',
          steps: [
            {
              do: 'Set a 50 mm core across the cone tips',
              see: 'The core lies sideways between the tips, the points on its diameter. Luz pumps the handle and the gauge creeps up.',
            },
            {
              do: 'Pump until it breaks',
              see: 'A crack, and the core splits cleanly into two halves along a plane through both tip marks. The gauge held at 6.0 kN.',
            },
            {
              do: 'Compute the index',
              ask: 'Peak 6.0 kN on a 50 mm core, diametral test. What is Is?',
              replies: ['0.12 MPa', '2.4 MPa', '240 MPa'],
              right: 1,
              why: '6,000 N ÷ 50² mm² = 6,000 ÷ 2,500 = 2.4 MPa. Use the load in newtons and the diameter squared in millimeters.',
            },
            {
              do: 'Estimate the UCS',
              ask: 'Luz’s site factor K is 22. What is the estimated UCS?',
              replies: ['About 11 MPa', 'About 24 MPa', 'About 53 MPa'],
              right: 2,
              why: '22 × 2.4 = 52.8 MPa. A medium-strong rock, and only an estimate until it is checked against lab tests on the same rock.',
            },
            {
              do: 'Test a piece with a healed crack',
              see: 'This one breaks along an old calcite-filled crack, away from one tip. Luz writes “invalid: broke on vein” and does not use the number.',
            },
          ],
          record: 'In your own words: why must a point load break pass through both tips to count?',
          after: 'Fast and cheap enough to map strength down a whole borehole. Calibrate it, and throw out bad breaks.',
        },
      },
      { say: 'Notice K. It is a correlation, not a law. In some rocks it is near 15, in others near 30. Use your site’s own value, or say plainly you assumed one.' },
      {
        solve: {
          title: 'Point load to UCS',
          prompt: 'A 50 mm core breaks in a valid diametral test at 7.5 kN. The site factor is K = 22. Using `Is = P ÷ D²` and `UCS ≈ K × Is`, what is the estimated UCS in MPa?',
          answer: 66,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Is = 7,500 N ÷ 2,500 mm².',
            'Is = 3.0 MPa. Multiply by 22.',
          ],
          solution: 'Is = 7,500 ÷ 50² = 7,500 ÷ 2,500 = 3.0 MPa. UCS ≈ 22 × 3.0 = 66 MPa. Write it as an estimate, with the K you used.',
        },
      },
      {
        say: 'Now units. Many U.S. mines work in feet and psi. Rock stress grows about 1.2 psi per foot of depth. Convert once, at the start, and say so.',
        board: {
          title: 'Units that trip people',
          lines: [
            '1 MPa = 145 psi',
            '1 ft = 0.3048 m',
            'Overburden: 0.027 MPa/m ≈ 1.2 psi/ft',
            '1 kN = 1,000 N, and 1 N/mm² = 1 MPa',
            'Write the unit beside every number',
          ],
        },
      },
      {
        solve: {
          title: 'Depth in feet',
          prompt: 'A U.S. mine plan puts a new drift 2,000 ft below the surface. Using 1 ft = 0.3048 m and 0.027 MPa per meter, what is the vertical stress there in MPa?',
          answer: 16.5,
          tolerance: 0.2,
          unit: 'MPa',
          hints: [
            '2,000 ft × 0.3048 = 609.6 m.',
            '609.6 × 0.027 = ?',
          ],
          solution: '2,000 × 0.3048 = 609.6 m. σv = 609.6 × 0.027 = 16.5 MPa. As a check: 2,000 ft × 1.2 psi/ft = 2,400 psi, and 2,400 ÷ 145 = 16.6 MPa. The two agree.',
          after: 'Two routes, one answer. That is how you know you converted right.',
        },
      },
      { say: 'Sensible ranges help. Strong granite and basalt: often 100–250 MPa. Sandstone and limestone: often 20–150. Shale and mudstone: often 5–60.' },
      {
        check: {
          ask: 'Which result should you question before you report it?',
          replies: [
            'Granite, UCS 150 MPa',
            'Sandstone, UCS 60 MPa',
            'Limestone, UCS 90 MPa',
            'Shale, UCS 1,200 MPa',
          ],
          right: 3,
          why: 'No shale is that strong; even the strongest rocks rarely pass 300 MPa. 1,200 is a slip, most likely kN left unconverted or a wrong area. The others are in their normal ranges.',
        },
      },
      { say: 'Check every answer three ways. Are the units right? Is the size sensible for the rock? Does a rough estimate by another route agree?' },
      {
        explain: {
          ask: 'In your own words: how do you check a rock strength result before you hand it in?',
          look: ['unit', 'range', 'area', 'diameter', 'estimate', 'sensible'],
          model: 'I check the units, especially kN to N and the area from the diameter. I compare the result with the normal range for that rock. Then I make a rough estimate another way, and the two should agree.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'UCS = load ÷ (π × d² ÷ 4). Using the diameter as the radius gives a quarter of the true strength.',
      'Point load: Is = P ÷ D², and UCS ≈ K × Is(50). K is site-specific, and a break off the tips is invalid.',
      'Overburden is about 0.027 MPa per meter, or about 1.2 psi per foot. 1 MPa = 145 psi.',
      'Check every result: units, a sensible range for the rock, and a second rough route.',
    ],
    words: [
      { term: 'point load test', means: 'a quick field test that breaks a rock piece between two cone tips to estimate its strength' },
      { term: 'point load index (Is)', means: 'the load at failure divided by the core diameter squared, in MPa' },
      { term: 'conversion factor (K)', means: 'the number that turns a point load index into an estimated UCS; calibrated for each rock' },
      { term: 'HQ core', means: 'a common core size, about 63.5 mm across' },
      { term: 'invalid test', means: 'a test whose break did not run through the rock as the method requires, so its number is thrown out' },
    ],
    homework: {
      deed: 'Build a rock strength calculator sheet and test it on five cases',
      how: '1. Open a free spreadsheet (Google Sheets, Excel or LibreOffice Calc).\n2. Make columns: core diameter (mm), failure load (kN), area (mm²), UCS (MPa). Add a second block: point load (kN), diameter (mm), Is, K, estimated UCS.\n3. Add a row that converts depth in feet to meters and to vertical stress in MPa and psi.\n4. Test it on this lesson’s cases (54 mm at 250 kN should give 109 MPa; 2,000 ft should give 16.5 MPa) and on two of your own.\n5. Add a cell that flags any UCS above 300 MPa as “check this”. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mine302-6',
    title: 'Practice: classifying a rock mass from a log',
    minutes: 14,
    goals: [
      'Score RQD from a core log while leaving out breaks made by the drill',
      'Compute Barton’s Q value and name its class',
      'Compare an RMR and a Q value for the same ground, and spot the usual logging mistakes',
    ],
    steps: [
      {
        say: 'In lesson 2 you scored a rock mass. Today you do it from a real log, with the traps that catch new loggers, and add Barton’s Q system.',
        board: {
          title: 'MINE 302 · Lesson 6: Classifying from a log',
          lines: [
            'Natural joints vs breaks made by the drill',
            'RQD done carefully',
            'The Q system, worked through',
            'RMR and Q side by side',
          ],
        },
      },
      { say: 'Core breaks two ways. Some breaks are natural joints. Others are made by drilling, handling or the core box. Only natural joints count against RQD.' },
      {
        say: 'Learn to tell them apart. A natural joint is often stained, smooth or coated. A drill break is fresh, rough and fits back together tightly.',
        board: {
          title: 'Natural joint or drill break?',
          lines: [
            'Natural: rust or clay staining, coatings, smooth faces',
            'Natural: often in sets at a steady angle to the core',
            'Drill break: fresh, clean, rough, fits back tightly',
            'Drill break: often square to the core, or twisted',
            'When unsure, log it, and say you were unsure',
          ],
        },
      },
      {
        lab: {
          title: 'Fresh breaks and natural joints',
          at: 1,
          intro: 'Come to the core samples. Luz has a 1.5 m run of sandstone core with nine breaks. Your job: decide which are natural and score the RQD.',
          steps: [
            {
              do: 'Look at each break with the hand lens',
              see: 'Six breaks have rust-brown stains and smooth faces, all at about 40° to the core axis. Three are fresh, gray and jagged, and their halves lock together.',
            },
            {
              do: 'Decide what the three fresh breaks are',
              ask: 'The three fresh, jagged breaks fit back together tightly. How do you treat them for RQD?',
              replies: [
                'As natural joints: count them',
                'As drill breaks: fit the pieces back together',
                'Throw the whole run out',
              ],
              right: 1,
              why: 'Fresh, rough faces that lock together are breaks made by drilling or handling. Fit them back and measure the piece as one, so the rock is not scored worse than it is.',
            },
            {
              do: 'Measure the pieces between natural joints',
              see: 'With the drill breaks fitted back, the sound pieces are 32, 9, 26, 41, 7, 18 and 12 cm, between the natural joints and two thin crushed zones.',
            },
            {
              do: 'Score the run',
              ask: 'Pieces of 10 cm or more over a 150 cm run. What is the RQD?',
              replies: ['86%', '64%', '57%'],
              right: 0,
              why: '32 + 26 + 41 + 18 + 12 = 129 cm. The 9 and 7 cm pieces do not count. 129 ÷ 150 = 86%: good rock. Counting the drill breaks would have scored it far lower.',
            },
          ],
          record: 'In your own words: how did you tell a drill break from a natural joint?',
          after: 'That one judgment moved this run from fair to good. Loggers who rush it make the rock look worse than it is.',
        },
      },
      { say: 'Crushed zones count as zero. A band of rubble or clay between sound pieces adds its length to the run but nothing to the sum.' },
      { say: 'One more trap: direction. A hole drilled parallel to the main joint set crosses few of them, so its RQD looks too good. Drill across the joints.' },
      {
        say: 'Now Q, from Barton and colleagues in Norway. Six numbers, three ratios. It is widely used in tunnels and links straight to support charts.',
        board: {
          title: 'The Q system',
          lines: [
            'Q = (RQD ÷ Jn) × (Jr ÷ Ja) × (Jw ÷ SRF)',
            'RQD ÷ Jn: block size (Jn: joint sets)',
            'Jr ÷ Ja: joint friction (roughness ÷ alteration)',
            'Jw ÷ SRF: water and stress',
            'From 0.001 (exceptionally poor) to 1,000',
          ],
        },
      },
      {
        say: 'Read it in pieces. Big blocks, rough clean joints, dry, moderate stress: high Q. Small blocks, clay-filled joints, water, squeezing: low Q.',
        board: {
          title: 'Q classes',
          lines: [
            '0.1–1: very poor · 1–4: poor',
            '4–10: fair · 10–40: good',
            '40–100: very good · above 100: extremely good',
            'Typical: Jn 2 sets = 4, 3 sets = 9',
            'Dry ground Jw = 1.0; medium stress SRF = 1.0',
          ],
        },
      },
      { say: 'Worked example. RQD 75, two sets (Jn 4), rough planar joints (Jr 1.5), stained only (Ja 1), dry (Jw 1), SRF 1. Q = 75 ÷ 4 × 1.5 = 28: good.' },
      {
        solve: {
          title: 'A Q value',
          prompt: 'Your turn. RQD = 60, three joint sets (Jn = 9), smooth planar joints (Jr = 1.0), slightly altered walls (Ja = 2.0), medium inflow (Jw = 0.66), medium stress (SRF = 1.0). Using `Q = (RQD ÷ Jn) × (Jr ÷ Ja) × (Jw ÷ SRF)`, what is Q?',
          answer: 2.2,
          tolerance: 0.05,
          hints: [
            'RQD ÷ Jn = 60 ÷ 9 = 6.67. Jr ÷ Ja = 1.0 ÷ 2.0 = 0.5.',
            '6.67 × 0.5 = 3.33. Multiply by 0.66 ÷ 1.0.',
          ],
          solution: '60 ÷ 9 = 6.67; × (1.0 ÷ 2.0) = 3.33; × (0.66 ÷ 1.0) = 2.2. Q = 2.2: poor rock. Expect bolts and shotcrete close behind the face.',
        },
      },
      {
        check: {
          ask: 'A logger forgets that the joints are clay-filled and uses Ja = 1 instead of Ja = 4. What happens to Q?',
          replies: [
            'It comes out four times too high, so the ground looks better than it is',
            'It comes out four times too low',
            'It does not change, because Ja is minor',
          ],
          right: 0,
          why: 'Ja divides. Using 1 instead of 4 makes Q four times too big. That is the dangerous direction: the support chart then calls for too little support.',
        },
      },
      { say: 'RMR and Q read the same ground two ways. One rough link, from Bieniawski: RMR ≈ 9 ln Q + 44. Use it as a cross-check, not a substitute.' },
      {
        solve: {
          title: 'Cross-check RMR from Q',
          prompt: 'On your own: a tunnel log gives Q = 10. Using `RMR ≈ 9 ln Q + 44` (ln 10 = 2.303), what RMR would you expect?',
          answer: 64.7,
          tolerance: 0.5,
          hints: [
            '9 × 2.303 = 20.7.',
            '20.7 + 44 = ?',
          ],
          solution: '9 × 2.303 = 20.7, plus 44 = 64.7. About 65: class II, good rock. If the logged RMR were 35, something is wrong in one of the two logs, so go back to the core.',
          after: 'When the two systems disagree badly, the core tray settles it.',
        },
      },
      { say: 'Q links to a support chart. With the span of the tunnel and its use, the chart reads off bolt spacing and shotcrete thickness.' },
      { say: 'Many sites also use GSI, the Geological Strength Index, read from a chart of block shape and joint condition. It feeds the Hoek–Brown strength rule.' },
      {
        check: {
          ask: 'Your RMR says class II, good rock, but your Q says 0.5, very poor. What should you do first?',
          replies: [
            'Average the two and move on',
            'Use whichever is higher',
            'Report both and let the crew decide',
            'Go back to the core and the log and find which input is wrong',
          ],
          right: 3,
          why: 'Both systems read the same rock, so a gap that large means an input is wrong: a drill break counted, a water or stress factor misread. Check the core before you trust either.',
        },
      },
      { say: 'Neither system replaces judgment. They pool decades of tunnel experience, but your rock may hold a surprise no chart has seen.' },
      { say: 'Log the same way every time. Use a standard sheet, photograph each tray wet and dry with a scale and a label, and write units in every column.' },
      {
        note: {
          prompt: 'Write the three logging mistakes that most often make rock look better or worse than it is, and how you would catch each.',
          example: 'Counting drill breaks as joints: look for fresh, rough faces that fit back together.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Only natural joints count against RQD. Fit drill breaks back together, and drill across the main joint sets.',
      'Q = (RQD ÷ Jn) × (Jr ÷ Ja) × (Jw ÷ SRF), from 0.001 to 1,000. Below 1 is very poor, 10–40 is good.',
      'A rough cross-check: RMR ≈ 9 ln Q + 44. A large mismatch means a logging error.',
      'Log the same way every time: a standard sheet, photos with a scale, units in every column.',
    ],
    words: [
      { term: 'drill break', means: 'a break in core made by drilling or handling, not a natural joint' },
      { term: 'Q system', means: 'Barton’s rock mass quality score from six factors, used to choose tunnel support' },
      { term: 'joint set', means: 'a group of joints running roughly parallel to each other' },
      { term: 'joint alteration (Ja)', means: 'the Q factor for how weathered or clay-filled a joint’s walls are' },
      { term: 'SRF', means: 'stress reduction factor: the Q factor for stress, loose zones or squeezing' },
      { term: 'GSI', means: 'Geological Strength Index: a rock mass rating read from a chart of block shape and joint condition' },
    ],
    homework: {
      deed: 'Log a stack of broken tiles or rocks like core and score RQD and Q',
      how: '1. Lay 1 m of something broken in a line on a table: pieces of an old broken tile, stones from a garden, or bits of a broken brick (wear gloves; nothing sharp you are not used to handling).\n2. Measure every piece and score RQD for the 1 m “run”.\n3. Decide, for each break, whether you would call it “natural” or “drill”, and write why.\n4. Make up the other Q factors for imagined ground, compute Q, and name its class.\n5. Photograph the line with a tape measure in the picture. Keep the sheet and the photo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mine302-7',
    title: 'Practice: slopes with water and wedges',
    minutes: 13,
    goals: [
      'Run the kinematic checks for planar sliding and toppling on a real face',
      'Compute a planar factor of safety with weight, cohesion and water pressure',
      'Show how drainage changes the answer, and catch the common slips',
    ],
    steps: [
      {
        say: 'In lesson 2 you met slopes, dry and simple. Today you add water and cohesion, the way a real pit wall or road cut is checked.',
        board: {
          title: 'MINE 302 · Lesson 7: Slopes with water',
          lines: [
            'First: can it move at all? (kinematics)',
            'Then: will it move? (factor of safety)',
            'Water pressure on the sliding plane',
            'Drainage as the cheapest fix',
          ],
        },
      },
      {
        say: 'Always ask first whether a block can move at all. That is a kinematic check: geometry only, no forces yet. Many joints fail it and drop out.',
        board: {
          title: 'Kinematic checks (planar and toppling)',
          lines: [
            'Planar: dip direction within about 20° of the face’s',
            'Planar: plane dip below the face dip (it daylights)',
            'Planar: plane dip above the friction angle φ',
            'Toppling: steep joints dipping INTO the face',
            'Toppling: (90° − joint dip) + φ below the face dip',
          ],
        },
      },
      {
        check: {
          ask: 'A face dips 60° toward the east (090°). φ = 30°. Which joint can slide out as a planar failure?',
          replies: [
            'Dips 45° toward 180° (south)',
            'Dips 20° toward 090°',
            'Dips 70° toward 090°',
            'Dips 45° toward 095°',
          ],
          right: 3,
          why: '45° toward 095° faces the slope, is flatter than the 60° face and steeper than φ = 30°. South-dipping misses the face; 20° is below φ; 70° is steeper than the face and does not daylight.',
        },
      },
      {
        say: 'Now the forces. The weight W of the block splits in two: a part along the plane that drives it, and a part across it that presses it down.',
        board: {
          title: 'Planar factor of safety',
          lines: [
            'FS = (c × A + (W cos ψ − U) × tan φ) ÷ (W sin ψ)',
            'c × A: cohesion times the area of the plane',
            'W cos ψ: weight pressing on the plane',
            'U: water pressure force pushing up on the plane',
            'W sin ψ: weight driving the block down the plane',
          ],
        },
      },
      { say: 'Worked example. W = 1,000 kN, ψ = 30°, φ = 35°, dry, no cohesion. FS = 866 × 0.700 ÷ 500 = 1.21. Stable, but not by a wide margin.' },
      { say: 'Now rain. Water fills the joint and pushes up on the block with a force U. That cuts the pressing force, and so the friction.' },
      {
        solve: {
          title: 'The same block after rain',
          prompt: 'Your turn. The same block: W = 1,000 kN, ψ = 30° (cos 0.866, sin 0.500), φ = 35° (tan 0.700), no cohesion. Water now pushes up with U = 200 kN. What is FS?',
          answer: 0.93,
          tolerance: 0.01,
          hints: [
            'W cos ψ − U = 866 − 200 = 666 kN.',
            '666 × 0.700 = 466. Divide by W sin ψ = 500.',
          ],
          solution: 'Pressing force = 866 − 200 = 666 kN. Friction = 666 × 0.700 = 466 kN. Driving = 1,000 × 0.500 = 500 kN. FS = 466 ÷ 500 = 0.93: below 1. The block that stood dry slides in the wet.',
          after: 'Same rock, same joint. Only the water changed, and the block fails.',
        },
      },
      { say: 'That is why so many slope failures follow heavy rain or snowmelt. And why drains, horizontal holes into the slope, are often the cheapest fix.' },
      {
        solve: {
          title: 'Drained, with a little cohesion',
          prompt: 'On your own. Drain holes cut U to 50 kN. Tests give the joint a little cohesion: c × A = 150 kN. With W = 1,000 kN, ψ = 30° (cos 0.866, sin 0.500), tan φ = 0.700, what is FS now?',
          answer: 1.44,
          tolerance: 0.02,
          hints: [
            'Friction = (866 − 50) × 0.700 = 816 × 0.700 = 571 kN.',
            'Add cohesion: 150 + 571 = 721. Divide by 500.',
          ],
          solution: 'Friction = (866 − 50) × 0.700 = 571 kN. Resisting = 150 + 571 = 721 kN. FS = 721 ÷ 500 = 1.44. Drainage did most of the work.',
        },
      },
      { say: 'Be careful with cohesion. On a joint it is small and easily lost after a little movement. Many engineers set it to zero unless tests prove it.' },
      {
        say: 'The slips people make here are few and repeated. Learn them, and check every slope calculation against this list before you sign it.',
        board: {
          title: 'Common slope slips',
          lines: [
            'sin and cos swapped (driving uses sin ψ)',
            'Calculator set to radians, not degrees',
            'Water left out because “it was dry the day I saw it”',
            'Cohesion assumed with no test behind it',
            'No kinematic check: computing a block that cannot move',
          ],
        },
      },
      {
        check: {
          ask: 'A colleague’s spreadsheet gives FS = 3.6 for a plane dipping 30° with φ = 35°, dry, no cohesion. What should you suspect first?',
          replies: [
            'The rock is very strong',
            'The sheet is right; dry slopes are always safe',
            'A slip: dry, no cohesion, it should be tan 35° ÷ tan 30° ≈ 1.21',
            'The slope is too flat to measure',
          ],
          right: 2,
          why: 'With no water and no cohesion the answer reduces to tan φ ÷ tan ψ = 0.700 ÷ 0.577 = 1.21. 3.6 points to a slip, often radians instead of degrees or sin and cos swapped.',
        },
      },
      { say: 'Wedges need two joint sets. They slide along the line where the two planes meet. That line must daylight and be steeper than φ.' },
      { say: 'Real wedges are checked with software that plots joints on a stereonet. You will use a free stereonet program in your project.' },
      { say: 'Toppling is different. Tall blocks tip out over their toe. It needs joints dipping steeply back into the face, so look for those too.' },
      { say: 'And remember the margin. Many pit designs ask for about 1.2 to 1.5 on a bench or wall, more where people work below it. Your site sets the number.' },
      {
        explain: {
          ask: 'In your own words: why can a slope stand for years and then fail after one heavy storm?',
          look: ['water', 'pressure', 'pushes', 'friction', 'normal', 'drain'],
          model: 'Water in the joints pushes up on the block, which reduces the force pressing it onto the plane. Less pressing force means less friction, so the factor of safety drops below 1. Drains lower the water pressure and restore it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'First the kinematic check: a plane must face the slope, daylight and be steeper than φ, or it cannot slide.',
      'FS = (cA + (W cos ψ − U) tan φ) ÷ (W sin ψ). Water pressure U lowers friction.',
      'Drainage is often the cheapest fix. Treat joint cohesion as zero unless tests prove it.',
      'Check for swapped sin and cos, radians, missing water and missing kinematic checks.',
    ],
    words: [
      { term: 'kinematic check', means: 'a geometry test of whether a block is free to move at all, before any forces are computed' },
      { term: 'daylight', means: 'of a plane: to cut out of the slope face, so a block above it is free to slide' },
      { term: 'water pressure force (U)', means: 'the push of groundwater on a sliding plane, which lowers the friction on it' },
      { term: 'wedge failure', means: 'a block sliding along the line where two joint planes meet' },
      { term: 'drain hole', means: 'a near-horizontal hole drilled into a slope to let groundwater out' },
    ],
    homework: {
      deed: 'Make a slope calculator and show how water changes the safety factor',
      how: '1. In a free spreadsheet, make inputs: W (kN), ψ (degrees), φ (degrees), c × A (kN), U (kN).\n2. Compute FS with the formula from class. Use RADIANS() inside SIN, COS and TAN.\n3. Check it: W 1,000, ψ 30, φ 35, dry, no cohesion should give 1.21.\n4. Make a small table of U from 0 to 300 kN in steps of 50 and chart FS against U.\n5. Mark where FS crosses 1 and write two sentences on what that means for drainage. Save the file and the chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mine302-8',
    title: 'Practice: checking a pillar and bolt design',
    minutes: 14,
    goals: [
      'Compute extraction ratio, pillar stress and pillar factor of safety on a full panel',
      'Check a bolt length and spacing against the loosened zone',
      'Review someone else’s ground design and find its errors',
    ],
    steps: [
      {
        say: 'Last practice lesson. You will design a small panel, size its bolts, then check a colleague’s work. Checking is half of engineering.',
        board: {
          title: 'MINE 302 · Lesson 8: Check the design',
          lines: [
            'Extraction ratio and pillar stress',
            'Pillar strength and factor of safety',
            'Bolt length and spacing',
            'Reviewing another engineer’s work',
          ],
        },
      },
      {
        say: 'Start with extraction ratio, the share of the ore you take. For square pillars it is one minus the pillar’s share of each repeating block.',
        board: {
          title: 'Extraction and pillar stress',
          lines: [
            'e = 1 − w² ÷ (w + b)²',
            'σp = σv ÷ (1 − e)   (the same as tributary area)',
            'More extraction → more stress on each pillar',
            'e = 0.75 → pillars carry 4 × σv',
            'The mine wants high e; the ground wants low e',
          ],
        },
      },
      { say: 'Worked example. w = 10 m, b = 6 m. e = 1 − 100 ÷ 256 = 0.61. At σv = 8.1 MPa, σp = 8.1 ÷ 0.39 = 20.7 MPa, as in lesson 3. Two routes, one answer.' },
      {
        solve: {
          title: 'Extraction ratio',
          prompt: 'Your turn. Square pillars 12 m wide, rooms 6 m wide. Using `e = 1 − w² ÷ (w + b)²`, what percent of the ore is extracted?',
          answer: 55.6,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'w² = 144. (w + b)² = 18² = 324.',
            '144 ÷ 324 = 0.444. Subtract from 1.',
          ],
          solution: 'e = 1 − 144 ÷ 324 = 1 − 0.444 = 0.556, so 55.6% extracted and 44.4% left in pillars.',
        },
      },
      {
        solve: {
          title: 'Pillar factor of safety',
          prompt: 'Those pillars are at 250 m depth (σv = 0.027 × 250 = 6.75 MPa), 3 m high, with S₁ = 30 MPa. Using `σp = σv ÷ (1 − e)` and `S = S₁(0.64 + 0.36 w/h)`, what is the factor of safety?',
          answer: 4.1,
          tolerance: 0.05,
          hints: [
            'σp = 6.75 ÷ 0.444 = 15.2 MPa. w ÷ h = 12 ÷ 3 = 4.',
            'S = 30 × (0.64 + 0.36 × 4) = 30 × 2.08 = 62.4 MPa. Divide by 15.2.',
          ],
          solution: 'σp = 6.75 ÷ 0.444 = 15.2 MPa. S = 30 × (0.64 + 1.44) = 62.4 MPa. FS = 62.4 ÷ 15.2 = 4.1. Very safe, maybe wasteful: you could take wider rooms.',
          after: 'A high FS is not always good news. It can mean ore left in the ground for nothing.',
        },
      },
      { say: 'Read the factor of safety both ways. Too low and the pillars may fail. Too high and ore is left in the ground for no reason.' },
      { say: 'Be careful with very squat pillars. Rules like this were fitted to pillars with w ÷ h up to about 5. Past that, use a method built for squat pillars.' },
      {
        check: {
          ask: 'The mine asks you to widen the rooms from 6 m to 8 m with the same 12 m pillars. What happens?',
          replies: [
            'Extraction rises and the pillar factor of safety falls',
            'Extraction falls and the factor of safety rises',
            'Both rise',
          ],
          right: 0,
          why: 'Wider rooms take more ore, so e rises (to 64%) and each pillar carries more: σp rises to 6.75 ÷ 0.36 = 18.8 MPa, and FS falls to about 3.3. Every design is that trade.',
        },
      },
      {
        say: 'Now bolts. A bolt must reach past the loosened rock and grip sound rock. Length: loosened zone, plus anchor length, plus the plate and tail.',
        board: {
          title: 'Checking a bolt',
          lines: [
            'Length ≥ loosened zone + anchor length + plate and tail',
            'Spacing ≤ half the bolt length (lesson 3)',
            'Capacity ≥ weight carried × factor of safety',
            'Anchor length: from pull tests in your own rock',
            'Check all three: length, spacing, capacity',
          ],
        },
      },
      {
        solve: {
          title: 'Bolt length',
          prompt: 'On your own. The loosened zone in a drift roof is 1.2 m thick. Pull tests show a grouted bolt needs 0.9 m in sound rock, and the plate and tail take 0.1 m. What is the shortest bolt length that works, in meters?',
          answer: 2.2,
          tolerance: 0.02,
          unit: 'm',
          hints: [
            'Add the three parts.',
            '1.2 + 0.9 + 0.1 = ?',
          ],
          solution: '1.2 + 0.9 + 0.1 = 2.2 m. Bolts come in stock lengths, so you would pick the next one up, often 2.4 m. Then spacing must be at most 1.2 m.',
        },
      },
      { say: 'Capacity comes last. From lesson 3: the weight of loosened rock each bolt carries, times the factor of safety, must be under its rating.' },
      { say: 'Notice what that bolt does to spacing. A 2.4 m bolt means a grid no wider than 1.2 m. Check that the pattern on the drawing actually says so.' },
      {
        say: 'Now the review. A colleague hands you her panel design. Your job is not to redo it. It is to find what would hurt someone if it were wrong.',
        board: {
          title: 'How to review a ground design',
          lines: [
            'Inputs: check each against its source drawing or test',
            'Units: one system, stated, all the way through',
            'Method: is the rule used within its limits?',
            'Second route: redo the key number another way',
            'Margin: does the FS fit the risk to people?',
          ],
        },
      },
      { say: 'Review in that order. A wrong input makes every later step wrong, however neat the arithmetic looks.' },
      {
        lab: {
          title: 'Reviewing a colleague’s panel design',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a colleague’s design sheet for a coal panel, with the pillar model beside it. Check it with me.',
          steps: [
            {
              do: 'Read the inputs',
              see: 'Depth 820. Pillars 14 m, rooms 6 m, height 3 m, S₁ 6.2 MPa. The sheet uses σv = 0.027 × 820 = 22.1 MPa and ends with FS = 0.3.',
            },
            {
              do: 'Question the depth',
              ask: 'The mine’s drawings are in feet. What is wrong with σv = 22.1 MPa?',
              replies: [
                'Nothing: 820 m is a normal depth',
                'The depth is 820 ft, about 250 m, so σv is about 6.75 MPa',
                'Depth does not matter for pillars',
              ],
              right: 1,
              why: '820 ft × 0.3048 = 250 m, and 250 × 0.027 = 6.75 MPa. Feet were treated as meters, so the stress came out more than three times too high.',
            },
            {
              do: 'Redo the pillar stress',
              see: 'e = 1 − 196 ÷ 400 = 0.51. σp = 6.75 ÷ 0.49 = 13.8 MPa. Strength: 6.2 × (0.64 + 0.36 × 4.67) = 14.4 MPa.',
            },
            {
              do: 'Judge the corrected design',
              ask: 'Corrected, FS = 14.4 ÷ 13.8 ≈ 1.04. Is the panel acceptable?',
              replies: [
                'Yes: anything above 1 is safe',
                'No: 1.04 has almost no margin; pillars must be wider or rooms narrower',
                'Yes, if the crew is careful',
              ],
              right: 1,
              why: 'Coal pillar designs usually need about 1.5 or more. At 1.04 a small error or weak spot causes failure. The first error hid the second: the design is not safe either way.',
            },
          ],
          record: 'In your own words: what two errors did you find, and how would you tell your colleague?',
          after: 'One slip in units, one in judgment. Write review comments plainly, with the fix, and never as blame.',
        },
      },
      {
        check: {
          ask: 'You find a units error in a senior engineer’s design. What is the right way to raise it?',
          replies: [
            'Say nothing; the senior engineer must know best',
            'Fix it quietly yourself',
            'Post it in the team chat to show you caught it',
            'Tell them directly and in writing, with the corrected numbers, before the design is used',
          ],
          right: 3,
          why: 'Ground design protects lives. Raise it directly, in writing, with the fix, before it is used. Silence and quiet fixes both leave errors in the record.',
        },
      },
      { say: 'Make a checklist of your own and use it every time: units, inputs from their source, a second route, a sense check, and a margin that fits the risk.' },
      { say: 'Most companies require a second engineer to check ground designs before they are used. Being a good checker is a valued skill. Build it now.' },
      {
        explain: {
          ask: 'In your own words: when you check a ground design, what do you look at, in what order, and why?',
          look: ['units', 'inputs', 'source', 'margin', 'second', 'estimate'],
          model: 'First the inputs and their units, against the source drawings. Then I redo the key numbers another way. Then I judge the margin against the risk. Units errors are common and can hide a design that is unsafe anyway.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Extraction ratio e = 1 − w² ÷ (w + b)², and σp = σv ÷ (1 − e). More extraction, less margin.',
      'A bolt must reach past the loosened zone and anchor in sound rock. Spacing is at most half its length.',
      'Check inputs and units against their source first. A feet-for-meters slip is common and big.',
      'Raise errors directly, in writing, with the fix, before the design is used.',
    ],
    words: [
      { term: 'extraction ratio', means: 'the share of the ore removed from a panel, the rest left in pillars' },
      { term: 'anchor length', means: 'the length of a bolt that must sit in sound rock to hold its load' },
      { term: 'pull test', means: 'a test that loads an installed bolt to prove its grip' },
      { term: 'design review', means: 'an independent check of an engineer’s design by another engineer before it is used' },
    ],
    homework: {
      deed: 'Design a pillar panel, then review it with a written checklist',
      how: '1. On paper or in your spreadsheet, design a room-and-pillar panel at 1,000 ft depth (convert it to meters first). Choose pillar and room widths, a 3 m height and S₁ = 30 MPa, and reach FS between 1.6 and 2.0.\n2. Size a roof bolt for a 1.0 m loosened zone with a 0.9 m anchor and 0.1 m for the plate.\n3. Write a five-line review checklist (units, inputs, second route, sense, margin).\n4. Put your own design through it and note anything you fixed. Keep the sheet and the checklist.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mine302-9',
    title: 'On the job: a site investigation for a road cut',
    minutes: 14,
    goals: [
      'Plan a site investigation from desk study to report',
      'Log core recovery and lost core, and budget a drilling program',
      'Write the client a clear recommendation with its reasons and risks',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as people are paid to do it. Each lesson is a real kind of job. Today: a road cut, a county client and a drilling program.',
        board: {
          title: 'MINE 302 · Lesson 9: A site investigation',
          lines: [
            'The case: a county road through a hill',
            'Desk study, mapping, drilling, lab',
            'Core recovery and lost core',
            'Telling the client what you found',
          ],
        },
      },
      {
        say: 'The case. A county wants to widen a road through a hill. The new cut will be 20 m high in rock. They hire your firm to say how steep it can be.',
        board: {
          title: 'The case',
          lines: [
            'Client: the county highway department',
            'Job: a rock cut up to 20 m high',
            'Question: how steep, and what protection?',
            'Budget and schedule set by the county',
          ],
        },
      },
      {
        say: 'A site investigation runs in steps. Each one makes the next cheaper and better aimed. Skipping the cheap early steps is the classic mistake.',
        board: {
          title: 'A site investigation, in order',
          lines: [
            'Desk study: maps, old borings, photos, lidar',
            'Field mapping: outcrops, joints, seeps, old slides',
            'Drilling and core logging',
            'Lab tests on chosen samples',
            'Reports: a data report, then a design report',
          ],
        },
      },
      { say: 'Start at a desk. The state geologic map, old borings, aerial photos and lidar often answer half the questions before anyone drives out.' },
      { say: 'Then walk the site. Map joints in every outcrop, note seeps and signs of old slides, and photograph it all with a scale and a location.' },
      {
        say: 'Drilling beside a road brings its own safety rules. Most of them exist because someone was hurt without them.',
        board: {
          title: 'Drilling safety (U.S.)',
          lines: [
            'Call 811 before drilling, so buried utilities are marked',
            'A road job is construction: OSHA rules, not MSHA',
            'Hard hat, eye and ear protection, boots, a bright vest',
            'Traffic control set up before work by the road',
            'Stay clear of the rig’s rotating parts',
          ],
        },
      },
      { say: 'The rules split here. U.S. mines are under MSHA. Road cuts, transit tunnels and building sites are construction, under OSHA.' },
      {
        check: {
          ask: 'Your drill rig is about to set up on the road shoulder. What must happen first?',
          replies: [
            'Start drilling early to beat the traffic',
            'Call 811 so buried utilities are located, and set up traffic control',
            'Ask the driller to guess where the gas line is',
          ],
          right: 1,
          why: 'In the U.S. you call 811 a few working days before any digging or drilling, and utilities mark their lines for free. Traffic control protects the crew from passing cars.',
        },
      },
      {
        lab: {
          title: 'Core recovery at the drill model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has a core barrel on the rig. We will pull a 3.0 m run and log what came back, and what did not.',
          steps: [
            {
              do: 'Watch the 3.0 m run come up',
              see: 'Wendell pulls the inner tube and slides the core into the tray. It falls short of the 3.0 m mark: you measure 2.4 m of core.',
            },
            {
              do: 'Work out the recovery',
              ask: 'What is the core recovery for this run?',
              replies: ['80%', '2.4%', '125%'],
              right: 0,
              why: '2.4 ÷ 3.0 = 0.80, so 80%. The missing 0.6 m was ground up or washed out by the drill water, usually in weak or broken rock.',
            },
            {
              do: 'Find where the core is missing',
              see: 'Wendell’s depth marks put the loss between 11.2 and 11.8 m. The pieces on either side are broken and coated with clay.',
            },
            {
              do: 'Log the gap',
              ask: 'What should go in the log for that 0.6 m?',
              replies: [
                'Nothing: no core, no record',
                'Fill it with core from the next run',
                '“No recovery, 11.2–11.8 m; likely weak or sheared zone”',
              ],
              right: 2,
              why: 'Lost core is a finding. Log its depth and your best reading of why. A weak band like this is often exactly where a cut fails.',
            },
            {
              do: 'Label and photograph the box',
              see: 'Hole, box number, from and to depths on the lid. A photo wet, with a scale and a label. Wendell says: “An unlabeled box is a lost box.”',
            },
          ],
          record: 'In your own words: why is a stretch of lost core still worth logging?',
          after: 'Recovery, the gap and a labeled box: three habits that make a log a client can trust.',
        },
      },
      {
        solve: {
          title: 'Budget the drilling',
          prompt: 'Four cored holes, each 30 m deep, at $120 per meter. Moving the rig to site (mobilization) costs $6,000. Twelve lab tests cost $250 each. What is the total cost, in dollars?',
          answer: 23400,
          unit: 'dollars',
          hints: [
            'Drilling: 4 × 30 × $120 = $14,400.',
            'Add $6,000 for mobilization and 12 × $250 = $3,000 for tests.',
          ],
          solution: 'Drilling 4 × 30 × 120 = $14,400. Mobilization $6,000. Tests 12 × 250 = $3,000. Total $23,400. A fifth hole would add only $3,600, because the rig is already there.',
          after: 'Notice how little a fifth hole costs once the rig is on site. Ask for it early, not after.',
        },
      },
      { say: 'Then the lab. Choose samples that represent each rock unit, not only the pretty pieces. Strength tests follow ASTM D7012 and D5731, as in lesson 5.' },
      { say: 'The data report gives facts: logs, photos, test results. The design report gives your judgment: the slope angle, the risks, what to watch.' },
      { say: 'Every number in a report must trace back to a log, a photo or a test. If someone asks where a value came from, you should show them in a minute.' },
      {
        say: 'Now the client. The county engineer is busy and not a rock specialist. Write for that reader.',
        board: {
          title: 'Telling the client',
          lines: [
            'Lead with the answer: the angle you recommend',
            'Then the reasons, in plain words',
            'Then the risks and what is still unknown',
            'Then what you need from them, and by when',
            'Units on every number; explain every term',
          ],
        },
      },
      {
        code: {
          title: 'Email the county your recommendation',
          kind: 'write',
          prompt: 'Write a short email to the county’s project manager. Recommend a slope angle for the cut, give reasons from the data (RMR, RQD or joints), name one risk, and ask politely for one thing you need.',
          starter: 'Subject: Hill Road cut: recommended slope\n\nHi Ms. Ortiz,\n\n',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Gives an angle in degrees', uses: '\\d+\\s?(°|degrees)' },
            { name: 'Uses the data: RMR, RQD or joints', uses: 'RMR|RQD|joint', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
            { name: 'Asks for something', uses: 'please|could you|can you', flags: 'i' },
          ],
          hints: [
            'Put the angle in the first sentence after the greeting.',
            'Two reasons from the logs, one risk (the weak band where core was lost), then one polite request with a date.',
          ],
          solution: 'Subject: Hill Road cut: recommended slope\n\nHi Ms. Ortiz,\n\nWe recommend cutting the rock at 63° (about 0.5 horizontal to 1 vertical) with a 4 m wide catch ditch at the toe. Our four core holes show fair to good sandstone, RMR 52 to 61, and the main joint set dips into the hill, away from the road, so it cannot slide out of the cut.\n\nThe main risk is a weak shale band at about 11 m, where we lost core in two holes. Water seeping along it could loosen blocks above. We recommend drain holes at that level and a visit by our engineer during excavation.\n\nCould you please send the final road alignment by May 15? We will issue the design report two weeks after that.\n\nBest regards,\nSam Reyes',
          review: 'A good email leads with the angle, backs it with data, names a real risk honestly and asks for one specific thing with a date.',
          after: 'Answer, reasons, risk, request. A busy client can act on that in two minutes.',
        },
      },
      { say: 'Be honest about what you do not know. Four holes cannot see everything. Say where the gaps are and what it would cost to close them.' },
      {
        check: {
          ask: 'What should come first in your email to the county engineer?',
          replies: [
            'The history of your firm',
            'A full table of every lab result',
            'An apology for the cost',
            'Your recommended slope angle and protection',
          ],
          right: 3,
          why: 'Lead with the answer the client asked for. Reasons, risks and the full data follow, with the details in the attached report.',
        },
      },
      {
        note: {
          prompt: 'List the five steps of a site investigation in order, and for each write one thing it tells you that the step before could not.',
          example: 'Drilling: what the rock is like below the surface, where no outcrop shows it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A site investigation runs desk study, mapping, drilling, lab tests, then a data report and a design report.',
      'In the U.S., call 811 before drilling. Road and building work is under OSHA; mines are under MSHA.',
      'Core recovery = core recovered ÷ length drilled. Lost core is a finding: log where and why.',
      'Tell the client the answer first, then the reasons, the risks and what you need.',
    ],
    words: [
      { term: 'site investigation', means: 'the work of finding out what the ground is like before a design is made' },
      { term: 'desk study', means: 'the first step of an investigation: reading maps, old records and photos before field work' },
      { term: 'core recovery', means: 'the length of core recovered divided by the length drilled, as a percent' },
      { term: 'mobilization', means: 'the cost and work of moving a rig and crew to a site and setting up' },
      { term: 'design report', means: 'the report that gives the engineer’s interpretation and recommendations, built on the data report' },
    ],
    homework: {
      deed: 'Do a desk study of a rock cut near you and email a one-page summary',
      how: '1. Pick a road cut or rock slope near you that you can see from a public place.\n2. Find it on the USGS National Geologic Map Database or your state geological survey’s map. Write the rock unit, its age and type, and any faults nearby.\n3. Look at it in satellite and street-view images. Note benches, fences, catch ditches or netting.\n4. Write one page: what the rock is, what could go wrong, and what you would drill or test first and why.\n5. Email it to a friend, teacher or yourself as a client update, answer first.',
      link: 'https://ngmdb.usgs.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mine302-10',
    title: 'On the job: steepening an open pit wall',
    minutes: 14,
    goals: [
      'Compute a wall angle from bench height, face angle and berm width',
      'Read slope radar against a TARP and act on it',
      'Answer a manager’s request honestly, with numbers, options and conditions',
    ],
    steps: [
      {
        say: 'Today you are the pit geotechnical engineer at an open pit mine. The pressure in this job is real, and so are the tools for handling it.',
        board: {
          title: 'MINE 302 · Lesson 10: An open pit wall',
          lines: [
            'The case: steepen the east wall?',
            'Bench geometry and the wall angle',
            'Radar, prisms and the TARP',
            'Saying yes, no or yes with conditions',
          ],
        },
      },
      { say: 'The case. The mine manager asks: can the east wall be 3° steeper? It would mean far less waste rock to dig and haul, and millions saved.' },
      {
        say: 'First the geometry. A pit wall is a staircase of benches. The angle people quote depends on which part of the staircase they measure.',
        board: {
          title: 'Pit wall geometry',
          lines: [
            'Bench face: one bench, often 60–80°',
            'Berm (catch bench): a ledge that catches rockfall',
            'Inter-ramp angle: toe to toe between haul ramps',
            'Overall angle: flatter still, ramps included',
            'tan(angle) = bench height ÷ (face run + berm)',
          ],
        },
      },
      { say: 'Worked example. Bench 10 m high, face 75°, berm 6 m. Face run = 10 ÷ tan 75° = 2.7 m. tan(angle) = 10 ÷ 8.7, so the angle is about 49°.' },
      {
        solve: {
          title: 'Inter-ramp angle',
          prompt: 'Your turn. Benches are 15 m high with 70° faces (tan 70° = 2.747) and 8 m berms. Using `tan(angle) = height ÷ (height ÷ tan face + berm)`, what is the inter-ramp angle in degrees? Use your calculator’s inverse tangent.',
          answer: 48.1,
          tolerance: 0.3,
          unit: '°',
          hints: [
            'Face run = 15 ÷ 2.747 = 5.46 m. Add the 8 m berm: 13.46 m.',
            '15 ÷ 13.46 = 1.114. The inverse tangent of 1.114 is the angle.',
          ],
          solution: 'Face run = 15 ÷ 2.747 = 5.46 m. Horizontal per bench = 5.46 + 8 = 13.46 m. tan(angle) = 15 ÷ 13.46 = 1.114, so the angle = 48.1°.',
        },
      },
      { say: 'Steeper means narrower berms or steeper faces. A narrow berm stops catching rock, so the steeper wall must still pass rockfall and stability checks.' },
      { say: 'The saving is real. A steeper wall moves less waste rock, and waste costs money to drill, blast, load and haul. Weigh it honestly against the risk.' },
      {
        solve: {
          title: 'What the manager stands to save',
          prompt: 'The 3° steepening would avoid moving 2.4 million tonnes of waste rock. Waste costs $2.10 per tonne to mine and haul. How much would it save, in dollars?',
          answer: 5040000,
          unit: 'dollars',
          hints: [
            '2,400,000 × $2.10.',
            '2.4 million × 2.1 = 5.04 million.',
          ],
          solution: '2,400,000 × 2.10 = $5,040,000. A large sum, and the reason the question is asked. A wall failure could cost far more, in lives, cleanup and lost ore.',
        },
      },
      {
        say: 'To steepen safely you must see the wall move before it fails. Modern pits watch their walls all day and all night.',
        board: {
          title: 'Watching a pit wall',
          lines: [
            'Slope radar: scans the whole wall, to the millimeter',
            'Survey prisms read by a robotic total station',
            'Piezometers: water pressure behind the wall',
            'Satellite radar (InSAR) for wide, slow movement',
            'All feed a TARP with named triggers and actions',
          ],
        },
      },
      { say: 'U.S. rules: MSHA requires mine walls and slopes to be kept stable, and every work place examined by a competent person each shift.' },
      { say: 'Hazardous ground must be taken down or supported before people work there. Until then the area is posted, and barricaded if left unattended.' },
      {
        lab: {
          title: 'Reading the slope radar',
          at: 0,
          intro: 'Come to the demonstration table. A week of slope radar data from a pit wall is on the slate here. Read it as the duty engineer would.',
          steps: [
            {
              do: 'Look at the movement map',
              see: 'Most of the wall is green, under 1 mm a day. One patch near the crest of the east wall is orange, 6 mm a day, inside an area bounded by an old fault.',
            },
            {
              do: 'Check the TARP',
              ask: 'The TARP: above 5 mm/day, stop work below and call the engineer; above 15 mm/day, clear the pit floor below. What now?',
              replies: [
                'Clear the whole mine',
                'Stop work below the patch and call the engineer',
                'Nothing until it reaches 15 mm/day',
              ],
              right: 1,
              why: '6 mm/day is past the first trigger. Work below stops and the engineer is called. The plan was agreed in advance, so nobody argues it now.',
            },
            {
              do: 'Look at the rain gauge and piezometer',
              see: 'Two days ago 40 mm of rain fell. The patch sped up the next morning. The piezometer behind the wall shows the water level up 3 m.',
            },
            {
              do: 'Read the trend',
              ask: 'Over three days the patch read 4, 5, then 6 mm/day. What does that say?',
              replies: [
                'It is speeding up: keep the restriction, plot 1/v and look at drainage',
                'It is steady, so the area is safe',
                'It will stop by itself',
              ],
              right: 0,
              why: 'Each day is faster than the last, so it is accelerating, if slowly. Keep people out, track 1/v from lesson 4, and lower the water: drains are the usual fix.',
            },
          ],
          record: 'In your own words: what did the rain have to do with the movement?',
          after: 'You watched a TARP work: data, a trigger, an action, and nobody arguing in the moment.',
        },
      },
      { say: 'Now the hard part. Pressure is real. If the numbers do not support a steeper wall, say so in writing. Engineering codes put safety first.' },
      {
        check: {
          ask: 'The manager says: “Just sign off the steeper wall; we need the tonnes.” Your analysis gives FS 1.05 where the site needs 1.3. What do you do?',
          replies: [
            'Sign it, since the manager carries the responsibility',
            'Sign it but add more radar',
            'Refuse in writing, give the numbers, and offer options that could make it work',
            'Say nothing and hope it is not built',
          ],
          right: 2,
          why: 'Your signature means you believe it is safe. Put the numbers in writing and offer options: drainage, a trial sector, a smaller steepening. That is how good engineers say no.',
        },
      },
      { say: 'Often the best answer is “yes, with conditions”: steepen one sector first, drain it, watch it with radar, and set a trigger that stops the work.' },
      {
        say: 'Then write the memo. It goes to the manager now, and to whoever reads the file in five years. Write it for both.',
        board: {
          title: 'Your memo to the manager',
          lines: [
            'Answer first: yes, no, or yes with conditions',
            'The numbers: angles and FS, before and after',
            'The saving and the risk, side by side',
            'Conditions: drainage, monitoring, triggers',
            'Your name, the date, and what you relied on',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a pit wall have berms between its bench faces?',
          replies: [
            'To catch rock that falls from the benches above',
            'To make the wall look neat',
            'To store waste rock',
            'To carry the haul trucks',
          ],
          right: 0,
          why: 'Berms catch rockfall before it reaches the pit floor where people work. Haul trucks use ramps, which are much wider. A berm that is too narrow or full of rock no longer protects anyone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you answer a manager who wants a steeper wall when your numbers are marginal?',
          look: ['numbers', 'writing', 'conditions', 'monitoring', 'safety', 'options'],
          model: 'I would answer in writing with the numbers: the factor of safety we need and what the steeper wall gives. Then I would offer options, like draining and steepening one sector under radar with a stop trigger, so the mine can save money without risking people.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Wall angle: tan(angle) = bench height ÷ (face run + berm). Inter-ramp and overall angles are flatter than a bench face.',
      'Slope radar, prisms and piezometers feed a TARP. Rain and rising water often come before movement.',
      'In the U.S., MSHA requires stable walls, an examination each shift, and hazards fixed or posted before work.',
      'Answer pressure with numbers, in writing, and offer options. “Yes, with conditions” is often the best answer.',
    ],
    words: [
      { term: 'berm', means: 'a flat ledge between bench faces that catches falling rock; also called a catch bench' },
      { term: 'inter-ramp angle', means: 'the angle of a pit wall measured toe to toe between haul ramps' },
      { term: 'slope radar', means: 'a ground-based radar that scans a pit wall and measures movement to the millimeter' },
      { term: 'piezometer', means: 'an instrument that measures water pressure in the ground' },
      { term: 'stripping', means: 'digging and moving the waste rock that covers or surrounds the ore' },
    ],
    homework: {
      deed: 'Write a one-page memo answering a manager’s request to steepen a wall',
      how: '1. Use the case from class: 15 m benches, 70° faces. Work out the wall angle for 8 m berms and for 6 m berms.\n2. Assume the 6 m berm design saves 2.4 million tonnes at $2.10 per tonne, but its factor of safety is 1.15 where the site needs 1.3.\n3. Write a one-page memo to the manager: answer first, the numbers, the saving and the risk side by side, and two options with conditions (for example drainage, a trial sector, radar triggers).\n4. Sign and date it. Save it as a PDF.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mine302-11',
    title: 'On the job: an underground heading and its support',
    minutes: 14,
    goals: [
      'Follow a ground control plan through the cycle at the face',
      'Count the bolts and shotcrete for an advance, and run pull tests',
      'Write a shift handoff that the next crew can act on',
    ],
    steps: [
      {
        say: 'Today we go underground. You are the ground control engineer for a new drift, and the job is to keep every person in it safe, every shift.',
        board: {
          title: 'MINE 302 · Lesson 11: An underground heading',
          lines: [
            'The case: a new drift toward the ore',
            'The ground control plan',
            'The shift: examine, scale, bolt, test',
            'The handoff to the next shift',
          ],
        },
      },
      { say: 'The case. An underground gold mine is driving a drift 5 m wide and 5 m high toward the ore. Next week it crosses a mapped fault.' },
      {
        say: 'Everything starts from the written plan. It says what support goes in, where, and what to do when the ground changes.',
        board: {
          title: 'The ground control plan',
          lines: [
            'Written by engineers, followed by every crew',
            'Standard support for each ground class',
            'Extra support at faults and intersections',
            'Who inspects, how often, what triggers a change',
            'U.S. coal mines: a roof control plan MSHA approves',
          ],
        },
      },
      { say: 'In U.S. coal mines MSHA must approve the roof control plan. In metal mines the rule is that support must be used wherever the ground calls for it.' },
      {
        say: 'At the face the work runs in a cycle, round after round. Ground control lives inside that cycle.',
        board: {
          title: 'The cycle at the face',
          lines: [
            'Drill and blast the round',
            'Ventilate, then examine the ground',
            'Scale: bar down loose rock from the back and walls',
            'Bolt and mesh to the pattern, then shotcrete',
            'Nobody goes under unsupported ground',
          ],
        },
      },
      { say: 'The back is the miner’s word for the roof. Most falls of ground come from the back and the upper walls, often soon after a blast.' },
      {
        check: {
          ask: 'A miner wants to step past the last row of bolts to measure the face. What is the rule?',
          replies: [
            'Go quickly, since it was just scaled',
            'It is fine with a hard hat on',
            'Only the shift boss may go',
            'Never work or walk under unsupported ground',
          ],
          right: 3,
          why: 'Scaling removes loose rock you can find, not all of it. Measure from under supported ground, with tools made for it. A hard hat does not stop a falling slab.',
        },
      },
      {
        solve: {
          title: 'Bolts for the advance',
          prompt: 'The plan calls for rows of 6 bolts every 1.2 m of drift. This month the drift advances 30 m. How many bolts are needed?',
          answer: 150,
          unit: 'bolts',
          hints: [
            'Rows = 30 ÷ 1.2.',
            '25 rows × 6 bolts = ?',
          ],
          solution: '30 ÷ 1.2 = 25 rows. 25 × 6 = 150 bolts. Order a margin on top for test failures and rework, so the crew never waits for steel.',
        },
      },
      { say: 'Quality is checked, not assumed. The plan sets how many bolts are pull-tested and how often. Failures are reported, and that area is re-bolted.' },
      {
        lab: {
          title: 'Pull-testing the shift’s bolts',
          at: 0,
          intro: 'Come to the demonstration table. A test block of rock holds five installed bolts, and there is a hollow hydraulic jack. Run the pull tests with me.',
          steps: [
            {
              do: 'Fit the jack over bolt 1 and pump',
              see: 'The gauge climbs to the 100 kN test load and holds. The dial shows 3 mm of stretch, then stays steady. Pass.',
            },
            {
              do: 'Test bolts 2 to 4',
              see: 'All three hold 100 kN with under 5 mm of movement.',
            },
            {
              do: 'Test bolt 5',
              see: 'At 60 kN the gauge drops and the bolt creeps out of its hole. The grout around it is soft and crumbly.',
            },
            {
              do: 'Decide what to do',
              ask: 'Bolt 5 slipped at 60 kN, below the 100 kN test load. What do you do?',
              replies: [
                'Pass the batch: four of five held',
                'Record it, find the cause, add bolts there and test more nearby',
                'Leave it off the report until the next test',
              ],
              right: 1,
              why: 'One failure can mean a bad batch of grout or a habit of one installer. Record it, find the cause, add support and widen the testing until you know.',
            },
            {
              do: 'Find the cause',
              ask: 'The grout was soft. What is the likely cause to check first?',
              replies: [
                'Grout mixed too wet, or loaded before it cured',
                'The rock was too strong',
                'The jack was too new',
              ],
              right: 0,
              why: 'Cement grout needs the right water ratio and time to cure. Too much water or loading too soon leaves it weak. Check the mix records and the installer’s timing.',
            },
          ],
          record: 'In your own words: why test bolts at all, if the pattern is followed?',
          after: 'Following the pattern puts bolts in. Testing proves they hold. You need both.',
        },
      },
      { say: 'Shotcrete is checked too, with depth pins or probe holes. Some always bounces off the wall, called rebound, so order more than the volume sprayed.' },
      {
        solve: {
          title: 'Shotcrete for the advance',
          prompt: 'The back and walls of the drift, measured around, are 13 m. The plan calls for 75 mm of shotcrete over the 30 m advance. What volume ends up on the rock, in cubic meters?',
          answer: 29.25,
          tolerance: 0.3,
          unit: 'm³',
          hints: [
            '75 mm = 0.075 m.',
            '13 × 0.075 × 30 = ?',
          ],
          solution: '13 m × 0.075 m × 30 m = 29.25 m³ on the rock. With rebound and waste, order more, often 10 to 30 percent more by the method used.',
        },
      },
      { say: 'Next week the fault. The plan says: shorter rounds, longer bolts, mesh and shotcrete to the face, and a geologist looking at every round.' },
      { say: 'Watch for change: new water, a new joint set, more noise, or rock that suddenly looks different. Any of them means stop and call the engineer.' },
      { say: 'If the ground does not match the plan, the plan changes, in writing, before the next round. That is the engineer’s job, and it is not optional.' },
      {
        say: 'At the end of the shift, everything you know must pass to the next crew. Handoffs are where many accidents begin.',
        board: {
          title: 'A shift handoff',
          lines: [
            'Where: the heading and its last surveyed station',
            'Ground: what you saw, and its class',
            'Support: installed, tested, anything that failed',
            'Open items: what needs doing, and by whom',
            'Write it in the shift report; say it face to face',
          ],
        },
      },
      {
        check: {
          ask: 'Two of ten tested bolts slipped below the test load. What belongs in your shift report?',
          replies: [
            'Nothing, because eight passed',
            'Only the average load of the ten',
            'That the test equipment must be faulty',
            'The two failures, where they are, and the re-bolting and extra tests ordered',
          ],
          right: 3,
          why: 'The next crew and the engineer need to know where the weak bolts are and what was done. An average hides the failures that matter.',
        },
      },
      {
        note: {
          prompt: 'Write a five-line shift handoff for the drift on the day it reached the fault.',
          example: 'Where: East drift, 12 m past station 40. Ground: fault gouge, wet, class IV. Support: 2.4 m bolts at 1.0 m, mesh, 100 mm shotcrete…',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The ground control plan sets support for each ground class, and changes in writing when the ground changes.',
      'The cycle: blast, ventilate, examine, scale, bolt, shotcrete. Nobody goes under unsupported ground.',
      'Bolts are pull-tested; failures are recorded, explained and fixed. Shotcrete thickness is checked too.',
      'A handoff is written and spoken: where, ground, support, open items.',
    ],
    words: [
      { term: 'back', means: 'the roof of an underground opening' },
      { term: 'heading', means: 'the advancing end of a drift or tunnel' },
      { term: 'scaling', means: 'barring down loose rock from the back and walls before work continues' },
      { term: 'ground control plan', means: 'a mine’s written rules for support, inspection and changes in ground conditions' },
      { term: 'rebound', means: 'shotcrete that bounces off the rock instead of sticking' },
      { term: 'shift handoff', means: 'passing what one crew knows to the next, in writing and in person' },
    ],
    homework: {
      deed: 'Write a ground control checklist and a shift handoff for a drift',
      how: '1. Read MSHA’s page on ground control or its fatality alerts about falls of ground (free at msha.gov). Note two causes that come up again and again.\n2. Write a one-page checklist a crew could use at the face each shift: examine, scale, support, test, record.\n3. Write a five-line shift handoff for an imagined drift crossing a wet fault.\n4. Read the handoff aloud to someone and ask what they would do next. If they cannot say, rewrite it. Keep both pages.',
      link: 'https://www.msha.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mine302-12',
    title: 'On the job: a quarry blast and a worried neighbor',
    minutes: 14,
    goals: [
      'Read a blast record and compare it with U.S. vibration limits',
      'Compute the charge allowed per delay by scaled distance',
      'Answer a neighbor’s complaint honestly and helpfully in writing',
    ],
    steps: [
      {
        say: 'Last case of unit 3. Blasting does not stop at the property line. Today you deal with a neighbor, a regulator and the numbers between them.',
        board: {
          title: 'MINE 302 · Lesson 12: A blast and a neighbor',
          lines: [
            'The case: a call about a cracked ceiling',
            'Blast records and the seismograph',
            'U.S. limits and the charge per delay',
            'Answering the neighbor, honestly',
          ],
        },
      },
      { say: 'The case. You work for a limestone quarry. A neighbor 1,100 ft away calls: since Tuesday’s blast, there is a new crack in her ceiling.' },
      {
        say: 'First, facts. Every blast leaves records. They are your evidence, and the regulator’s.',
        board: {
          title: 'The records of a blast',
          lines: [
            'Blast log: holes, depths, charges, delays, time',
            'Seismograph: PPV in in/s, and frequency in Hz',
            'Airblast: peak air pressure in decibels',
            'Weather and wind at the time',
            'Keep them all: a regulator may ask',
          ],
        },
      },
      {
        say: 'The federal limits for U.S. coal surface mines are a common model. Many states use similar ones for quarries, but check your state.',
        board: {
          title: 'U.S. limits (coal surface mines)',
          lines: [
            'PPV: 1.25 in/s to 300 ft, 1.00 to 5,000 ft, 0.75 beyond',
            'Or scaled distance: Ds = 50, 55 or 65 ft/√lb',
            'Airblast: about 133 to 134 dB on most instruments',
            'Quarries: state rules, often based on these',
            'Check your state',
          ],
        },
      },
      { say: 'U.S. rules use feet, pounds and inches per second. Ds = D ÷ √W, with D in feet and W the pounds fired within any 8 milliseconds.' },
      {
        solve: {
          title: 'Charge allowed per delay',
          prompt: 'The home is 1,100 ft away, so the scaled distance factor is Ds = 55 ft/√lb. Using `W = (D ÷ Ds)²`, what is the most explosive, in pounds, allowed per delay?',
          answer: 400,
          unit: 'lb',
          hints: [
            'D ÷ Ds = 1,100 ÷ 55 = 20.',
            '20² = ?',
          ],
          solution: 'D ÷ Ds = 1,100 ÷ 55 = 20. W = 20² = 400 lb per delay. Any more and the blast must show by seismograph that it stays under the PPV limit instead.',
        },
      },
      { say: 'Worked check. The seismograph at her home read 0.31 in/s on Tuesday. The limit at that distance is 1.00 in/s. The blast was well inside the rule.' },
      {
        check: {
          ask: 'Does a reading under the limit prove the blast did not crack her ceiling?',
          replies: [
            'Yes, the law says so',
            'No: it makes blast damage unlikely, but the crack still deserves a look',
            'Yes, cracks are always old',
          ],
          right: 1,
          why: 'U.S. Bureau of Mines studies found cosmetic cracks unlikely at readings this low. Unlikely is not impossible, and she deserves a real look, not a dismissal.',
        },
      },
      { say: 'Houses also crack on their own. Daily swings in temperature and humidity strain walls too, often as much as a blast within the limits.' },
      { say: 'Good quarries offer a free pre-blast survey of nearby homes, with photos of cracks already there. It protects the neighbor and the quarry alike.' },
      {
        solve: {
          title: 'A bigger shot',
          prompt: 'Production wants 520 lb per delay for the next blast, same home at 1,100 ft. Using `Ds = D ÷ √W` (√520 = 22.80), what is the scaled distance in ft/√lb?',
          answer: 48.2,
          tolerance: 0.3,
          unit: 'ft/√lb',
          hints: [
            'Divide 1,100 by 22.80.',
            '1,100 ÷ 22.80 ≈ 48.2. Compare it with the required 55.',
          ],
          solution: '1,100 ÷ 22.80 = 48.2 ft/√lb. That is below the required 55, so this shot fails the scaled-distance rule. Cut the charge per delay, add delays, or prove by seismograph it stays under the PPV limit.',
          after: 'Under 55 means not allowed by this method. Production must change the shot, not the rule.',
        },
      },
      { say: 'To cut vibration, change the blast: fewer pounds per delay, more delays, smaller holes or more distance. Rock can be broken many ways.' },
      { say: 'Blasting is licensed work. Most U.S. states require a certified blaster, and federal ATF rules cover storing explosives. You plan; they fire.' },
      {
        say: 'Now the reply. Most complaints are settled by one call returned on time and one honest letter. Few are settled by a wall of jargon.',
        board: {
          title: 'Answering the neighbor',
          lines: [
            'Thank her, and take the concern seriously',
            'The facts: the date, the reading, the limit',
            'Offer an inspection by an independent person',
            'Do not promise and do not blame',
            'Say who to contact, including the state regulator',
          ],
        },
      },
      {
        code: {
          title: 'Reply to the neighbor',
          kind: 'write',
          prompt: 'Rewrite this reply to Mrs. Novak. Thank her, give the facts of Tuesday’s blast (the 0.31 in/s reading and the 1.00 in/s limit), offer an independent inspection, and say who she can contact. Do not dismiss her.',
          starter: 'Dear Mrs. Novak,\n\nWe got your call. The blast was legal, so it did not cause your crack.\n',
          tests: [
            { name: 'Between 80 and 220 words', words: [80, 220] },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'Gives the reading, 0.31', uses: '0\\.31' },
            { name: 'Gives the unit, in/s', uses: 'in/s|inches per second', flags: 'i' },
            { name: 'Offers an inspection', uses: 'inspect', flags: 'i' },
            { name: 'Does not dismiss her (“did not cause”)', lacks: 'did not cause', flags: 'i' },
          ],
          hints: [
            'Open with thanks. Then the reading and the limit, in one or two plain sentences.',
            'Offer an independent inspector at a time that suits her, the blast record if she wants it, and your phone number and the state regulator.',
          ],
          solution: 'Dear Mrs. Novak,\n\nThank you for calling us about the new crack in your ceiling. We take every concern like this seriously.\n\nOur seismograph beside your home recorded Tuesday’s blast at 0.31 in/s. The limit at your distance is 1.00 in/s, so the blast was well inside the rule. Readings this low make blast damage unlikely, but we would like to be sure.\n\nWe would like to pay for an independent inspector to look at the crack and your home, at a time that suits you. You are also welcome to see the blast record.\n\nPlease call me at the quarry office, or contact the state mining regulator if you prefer.\n\nSincerely,\nDana Ruiz, Blasting Engineer',
          review: 'Good replies are warm, factual and specific: the reading and the limit, an inspection offered, contacts given, no blame and no promises.',
          after: 'Facts, respect and a real offer. That letter keeps a neighbor, and maybe a permit.',
        },
      },
      { say: 'Keep the conversation going. Call back when you said you would, and tell her what the inspection found, good or bad.' },
      {
        check: {
          ask: 'A manager suggests “adjusting” Tuesday’s seismograph record before sending it to the regulator. What is right?',
          replies: [
            'Adjust it slightly, since the reading was low anyway',
            'Send the record unchanged, and refuse to alter it',
            'Delete the record',
            'Send only the blast log',
          ],
          right: 1,
          why: 'Blast records are legal records. Altering them is fraud and can end careers and permits. Honest records are also what protect the quarry when a claim is made.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the quarry better off giving the neighbor the full facts and an inspection, even when the reading was low?',
          look: ['trust', 'honest', 'record', 'inspection', 'facts', 'regulator'],
          model: 'Honest facts and an independent inspection build trust and settle most worries. If damage is found, it is dealt with fairly. If not, the record shows it. Hiding or dismissing invites complaints to the regulator and lawsuits.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Every blast has a log and a seismograph record. They are legal records: keep them and never alter them.',
      'U.S. coal surface limits: 1.25, 1.00 and 0.75 in/s by distance, or Ds of 50, 55 or 65 ft/√lb. Check your state.',
      'Allowed charge per delay: W = (D ÷ Ds)². Cut vibration with less charge per delay, more delays or more distance.',
      'Answer neighbors warmly and factually: the reading, the limit, an inspection offered, contacts given.',
    ],
    words: [
      { term: 'seismograph', means: 'an instrument that records ground vibration and air pressure from a blast' },
      { term: 'charge per delay', means: 'the weight of explosive fired within one short time window, which sets the vibration' },
      { term: 'airblast', means: 'the pressure wave in the air from a blast, measured in decibels' },
      { term: 'pre-blast survey', means: 'an inspection of nearby homes before blasting, recording cracks already present' },
      { term: 'blaster certification', means: 'a state license a person must hold to be in charge of a blast' },
    ],
    homework: {
      deed: 'Write a reply letter to a blasting complaint and compute its limit',
      how: '1. Look up your own state’s blasting rules (search your state’s mining or quarry regulator, or read OSMRE’s federal rule for coal mines). Note the vibration limit you would use.\n2. For a home 2,000 ft from a quarry and a Ds of 55, compute the pounds allowed per delay.\n3. Write a reply letter to an imagined neighbor: thanks, the facts (make up a reading under the limit), an inspection offer, and contacts.\n4. Read it aloud to someone and ask if it sounds fair and clear. Revise it once. Keep both versions.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mine302-13',
    title: 'Your project: plan a rock slope study',
    minutes: 14,
    goals: [
      'Choose a safe, legal outcrop and a question it can answer',
      'Set up a phone compass-clinometer and correct it to true north',
      'Write a data sheet and a safety plan before you go',
    ],
    steps: [
      {
        say: 'Unit 4 is yours: one project over four lessons. You will study one real outcrop and write a rock slope hazard memo you can show anyone.',
        board: {
          title: 'MINE 302 · Lesson 13: Plan the study',
          lines: [
            'The project: a hazard memo on one real outcrop',
            'Lesson 13: plan it',
            'Lesson 14: measure it',
            'Lesson 15: check it and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      {
        say: 'This is the screening study a geotechnical firm runs on a slope before anyone pays for drilling. Here is what you will hand in.',
        board: {
          title: 'The finished memo',
          lines: [
            'Site, photos and a location map',
            'At least 20 joint measurements',
            'Joint sets on a stereonet, and a kinematic check',
            'A rock mass rating and the hazards you found',
            'Recommendations, and the limits of your study',
          ],
        },
      },
      {
        say: 'Choose the site carefully. Safety and permission come first, then whether the rock shows its joints clearly.',
        board: {
          title: 'Choose your outcrop',
          lines: [
            'Public land, or written permission from the owner',
            'A low outcrop, about 2 m high or less',
            'Level ground at its foot, no loose rock above',
            'No highway shoulders, quarries or cliff edges',
            'Near enough to visit twice',
          ],
        },
      },
      { say: 'A taller cut can go in your memo, but study it only from a safe distance. Rockfall lands at the foot, and that is where you would be standing.' },
      {
        check: {
          ask: 'Which site is the best choice for your project?',
          replies: [
            'A 30 m highway cut, measured from the shoulder',
            'The face of a working quarry',
            'A cliff edge with a good view of the joints',
            'A waist-high outcrop beside a park trail, on level ground',
          ],
          right: 3,
          why: 'It is public, low, and safe to stand at. Highway shoulders put you in traffic, a working quarry needs permission and training, and cliff edges are where people fall.',
        },
      },
      { say: 'Your question: which joint sets are in this rock, and could any of them slide or topple out of the face? Engineers answer it on every slope.' },
      { say: 'Write predictions first. From the geologic map, what rock do you expect, and which way do its beds dip? Then the field can surprise you.' },
      {
        say: 'Your phone is your field instrument. Many free compass-clinometer apps read dip and dip direction in one go. Practice with one at home first.',
        board: {
          title: 'Field kit',
          lines: [
            'Phone: compass-clinometer app, camera, GPS',
            'A clipboard to lay flat on each joint face',
            'Notebook and pencil (ink runs in the rain)',
            'Tape measure, for spacing and as a photo scale',
            'Water, boots, and someone who knows your plan',
          ],
        },
      },
      { say: 'Lay the clipboard flat on a joint face, then set the phone on the clipboard. It reads the clipboard’s dip and direction, which are the joint’s.' },
      {
        say: 'Phone compasses read magnetic north. Maps and stereonets use true north. The difference is declination, and it changes with place and year.',
        board: {
          title: 'Magnetic to true north',
          lines: [
            'Declination: the angle between true and magnetic north',
            'East declination: add it to the magnetic reading',
            'West declination: subtract it',
            'Find yours with NOAA’s free calculator',
            'Or set the app to true north, and note that you did',
          ],
        },
      },
      {
        solve: {
          title: 'Correct a reading to true north',
          prompt: 'Your phone reads a joint’s dip direction as 078° magnetic. Where you live the declination is 12° west. What is the dip direction from true north, in degrees?',
          answer: 66,
          unit: '°',
          accept: ['066', '066°'],
          hints: [
            'West declination: subtract it from the magnetic reading.',
            '78 − 12 = ?',
          ],
          solution: 'West declination is subtracted: 078° − 12° = 066° true. With east declination you would add it. Convert once, in one column, and label it.',
        },
      },
      { say: 'Keep steel away from the phone: a car, a hammer, a metal fence or rebar. Any of them can swing the compass by many degrees.' },
      {
        lab: {
          title: 'Practice readings on a tilted slab',
          at: 0,
          intro: 'Come to the demonstration table. I have propped a flat slab of sandstone at an angle. Take readings on it the way you will in the field.',
          steps: [
            {
              do: 'Lay the clipboard on the slab and read',
              see: 'The app shows dip 42°, dip direction 128° magnetic. You write 42/128 M on the practice sheet.',
            },
            {
              do: 'Correct it to true north',
              ask: 'The declination here is 10° east. What is the true dip direction?',
              replies: ['118°', '138°', '128°'],
              right: 1,
              why: 'East declination is added: 128° + 10° = 138° true. Write it in its own column, so the raw reading is kept too.',
            },
            {
              do: 'Lift the phone and take it again',
              see: 'The second reading is 41/130 M. Within two degrees of the first. Good: your method repeats.',
            },
            {
              do: 'Take a reading beside the steel press',
              see: 'Right beside the press the dip direction jumps to 155°. The dip stays 42°. The steel is pulling the compass, not the clinometer.',
            },
            {
              do: 'Decide what to do',
              ask: 'Your field outcrop has a steel railing beside it. What do you do?',
              replies: [
                'Trust the reading, since the dip did not change',
                'Step away from the railing, or check direction with a compass held well clear of it',
                'Skip the direction and record only dip',
              ],
              right: 1,
              why: 'Steel moves the compass but not the clinometer. Measure away from it, and if you cannot, note which readings may be affected.',
            },
          ],
          record: 'In your own words: how will you know your field readings are trustworthy?',
          after: 'Repeat, correct, and keep steel away. Those three habits make your data worth analyzing.',
        },
      },
      {
        say: 'Plan the data sheet now, so the field visit is copying, not thinking. One row for each reading, the same columns every time.',
        board: {
          title: 'Your data sheet',
          lines: [
            'No. · type (joint or bedding) · dip · dip direction',
            'Spacing · persistence · roughness · infill · water',
            'Photo number for each row',
            'At the top: date, time, weather, true or magnetic',
            'The face itself: its dip and dip direction',
          ],
        },
      },
      { say: 'Last, the safety line: where, when, with whom, and back by when. Text it to someone. Check the weather, since wet rock is slick and falls more.' },
      {
        check: {
          ask: 'Which belongs in your safety plan before you go?',
          replies: [
            'Tell someone where you are going and when you will be back',
            'Go alone, so you can focus',
            'Climb the face for the best readings',
          ],
          right: 0,
          why: 'If something goes wrong, someone must know where to look. Stay on level ground at a low outcrop, and never climb a face for a reading.',
        },
      },
      {
        note: {
          prompt: 'Write your site, your question, your predicted rock and joints, and your safety line.',
          example: 'Site: the sandstone outcrop on the Mill Creek trail. Question: could any joint set slide or topple out? Safety: Saturday 10–12 with Sam, back by 1.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: a rock slope hazard memo on one safe, public, low outcrop.',
      'Ask one question it can answer: which joint sets are here, and could any slide or topple out?',
      'Use a phone compass-clinometer on a clipboard. Correct to true north: add east declination, subtract west.',
      'Prepare the data sheet and a safety line before you go; keep steel away from the phone.',
    ],
    words: [
      { term: 'outcrop', means: 'a place where bedrock shows at the surface' },
      { term: 'clinometer', means: 'an instrument, or phone app, that measures the dip of a surface' },
      { term: 'magnetic declination', means: 'the angle between true north and the north a compass points to' },
      { term: 'dip direction', means: 'the compass direction a plane slopes down toward, 0° to 360°' },
      { term: 'screening study', means: 'a quick first look that finds hazards and says whether more work is needed' },
    ],
    homework: {
      deed: 'Choose your outcrop, set up your phone and write a one-page study plan',
      how: '1. Pick a low outcrop (about 2 m or less) on public land or with written permission, with level ground at its foot. No highway shoulders, quarries or cliffs.\n2. Look it up on the USGS National Geologic Map Database: write the rock unit and any dips shown.\n3. Install a free compass-clinometer app, find your declination with NOAA’s calculator, and practice five readings on a tilted book at home.\n4. Write a one-page plan: site, question, predictions, data sheet columns, and a safety line. Text the safety line to someone you trust.',
      link: 'https://www.ngdc.noaa.gov/geomag/calculators/magcalc.shtml',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mine302-14',
    title: 'Your project: measure the outcrop',
    minutes: 14,
    goals: [
      'Find the joint sets on an outcrop and photograph them properly',
      'Take at least twenty joint readings with spacing, condition and water',
      'Catch bad readings in the field, while you can still re-measure',
    ],
    steps: [
      {
        say: 'Today is the field visit. You have a plan, a sheet and a safety line. Now you collect the data your memo will stand on.',
        board: {
          title: 'MINE 302 · Lesson 14: Measure it',
          lines: [
            'Arrive, look, photograph, then measure',
            'At least 20 joint readings',
            'Spacing, condition and water',
            'Leave the site as you found it',
          ],
        },
      },
      { say: 'Arrive and look before you touch. Walk past the outcrop at a few steps’ distance. Which surfaces repeat? Those are your joint sets.' },
      {
        say: 'Photographs are data too. Take them in an order, so that anyone can match each one to a row on your sheet.',
        board: {
          title: 'Photograph it right',
          lines: [
            'Wide shot first: the whole face and its setting',
            'Then close shots, each with the tape as a scale',
            'Note which way you face in each photo',
            'Log every photo number on your sheet',
            'Never step back toward an edge for a better shot',
          ],
        },
      },
      {
        say: 'Then measure. Write each reading as dip, a slash, then dip direction: 62/135. Measure each set several times on different surfaces.',
        board: {
          title: 'Joint readings',
          lines: [
            'Dip 0–90° · dip direction 000–360°',
            'Written as dip/dip direction: 62/135',
            'Five to ten readings per set',
            'The face too: its dip and dip direction',
            'Mark each column true or magnetic',
          ],
        },
      },
      { say: 'Record the face as well. Lesson 15’s kinematic check compares every joint set with the face, so without it you cannot finish.' },
      {
        check: {
          ask: 'Why must you record the dip and dip direction of the face itself?',
          replies: [
            'To make the sheet look complete',
            'Because the kinematic checks compare each joint set with the face',
            'Because the face never changes',
          ],
          right: 1,
          why: 'Sliding needs a set facing the slope and flatter than the face; toppling needs one dipping into it. Both are judged against the face’s own orientation.',
        },
      },
      { say: 'Spacing: lay the tape square across a set, count the joints that cross it, and divide the length by the count. Note how far each joint runs.' },
      {
        solve: {
          title: 'Joint spacing',
          prompt: 'You lay 2.0 m of tape square across a joint set, and 8 joints of that set cross it. Using `spacing ≈ length ÷ number of joints`, what is the mean spacing, in meters?',
          answer: 0.25,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Divide the tape length by the count.',
            '2.0 ÷ 8 = ?',
          ],
          solution: '2.0 ÷ 8 = 0.25 m. In RMR that falls in the 0.2–0.6 m band, a rating of 10 of 20. Write it beside the set on your sheet.',
        },
      },
      {
        say: 'Then the condition of each set. These are the same words you used for RMR in lesson 2, now in the field.',
        board: {
          title: 'Joint condition, quickly',
          lines: [
            'Roughness: rough, smooth, or polished',
            'Aperture: tight, or how wide it is open',
            'Infill: none, staining, sand or clay',
            'Weathering: fresh, slight, moderate or high',
            'Water: dry, damp, wet, dripping or flowing',
          ],
        },
      },
      {
        lab: {
          title: 'A practice outcrop at the core trays',
          at: 1,
          intro: 'Come to the core samples. Luz has set up a waist-high block of jointed sandstone from a roadcut. Run your field routine here first.',
          steps: [
            {
              do: 'Walk around the block',
              see: 'Three kinds of surface repeat: bedding dipping gently, and two steep joint sets at about right angles to each other.',
            },
            {
              do: 'Measure set 1 five times',
              ask: 'Your five dips for set 1 are 62, 65, 61, 88 and 63. What do you do with 88?',
              replies: [
                'Average it in with the others',
                'Re-measure it now: it is likely a misread or a different surface',
                'Delete it and say nothing',
              ],
              right: 1,
              why: 'One reading far from the rest is a misread or a surface from another set. Check it on the spot. At home you cannot, and silently deleting data is never right.',
            },
            {
              do: 'Re-measure that surface',
              see: 'The surface was a small step between two joints. A proper set 1 face nearby reads 64. You cross out 88, write “misread: step” and record 64.',
            },
            {
              do: 'Measure the spacing',
              ask: 'Set 1 crosses 1.5 m of tape 6 times. What is its mean spacing?',
              replies: ['0.25 m', '0.9 m', '4 m'],
              right: 0,
              why: '1.5 ÷ 6 = 0.25 m. Tape square to the set, count, divide.',
            },
            {
              do: 'Describe the condition',
              see: 'Set 1 is rough, tight, rust stained and dry. Luz nods: “Write it now. You will not remember which set was stained tonight.”',
            },
          ],
          record: 'In your own words: why measure each set several times, and when do you re-measure?',
          after: 'Look, measure, check, write. Same routine on your outcrop, and the data will hold up.',
        },
      },
      {
        solve: {
          title: 'A set’s mean dip',
          prompt: 'After the re-measure, set 1’s five dips are 62, 65, 61, 64 and 63 degrees. What is the mean dip?',
          answer: 63,
          unit: '°',
          hints: [
            'Add the five readings.',
            '62 + 65 + 61 + 64 + 63 = 315. Divide by 5.',
          ],
          solution: '315 ÷ 5 = 63°. The readings spread only 4°, so the set is well defined. A spread of 20° or more would suggest two sets mixed together.',
        },
      },
      { say: 'Note water: where it seeps, along which set, and the date of the last rain. A dry visit after a storm tells a different story from one in drought.' },
      { say: 'Look for past movement: fresh scars on the face, broken rock at the foot, open cracks above the top, tilted trees. Photograph each from a distance.' },
      {
        check: {
          ask: 'During your visit you see fresh broken rock at the foot of a taller face nearby. What do you do?',
          replies: [
            'Move away from the foot, photograph it from a distance and report it to the land manager',
            'Climb up to see where it came from',
            'Pry off any loose pieces to make it safe',
            'Ignore it, since it is not your outcrop',
          ],
          right: 0,
          why: 'Fresh rockfall means more may follow. Leave the area under the face, record it from a safe place, and tell whoever manages the land. Never climb or pry at it.',
        },
      },
      { say: 'Aim for at least 20 readings in all. Fewer, and a stereonet cannot show you clearly which surfaces belong to which set.' },
      { say: 'Leave no mark. Do not hammer, paint or pry. On public land collecting may be banned, and photos and numbers are all you need.' },
      { say: 'Type the sheet into a spreadsheet the same day, while you still remember what each scribble meant. Keep the paper sheet too.' },
      {
        explain: {
          ask: 'In your own words: what makes a field reading trustworthy, and what do you do when one looks wrong?',
          look: ['repeat', 're-measure', 'true', 'steel', 'outlier', 'record'],
          model: 'A trustworthy reading is repeated, taken away from steel, and recorded with true or magnetic north stated. If one reading is far from the rest of its set, I re-measure it on the spot and note what happened, instead of deleting it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Look first, then photograph wide and close, with a scale and a log of photo numbers.',
      'Take five to ten readings per set, at least 20 in all, plus the face itself. Write dip/dip direction.',
      'Spacing ≈ tape length ÷ joints crossing it. Record roughness, aperture, infill, weathering and water.',
      'Re-measure outliers on the spot, leave no mark, and type the data up the same day.',
    ],
    words: [
      { term: 'persistence', means: 'how far a joint runs across the rock' },
      { term: 'aperture', means: 'the width of the open gap in a joint' },
      { term: 'infill', means: 'material filling a joint, such as clay, sand or mineral' },
      { term: 'outlier', means: 'a reading far from the others of its group, to be checked before it is used' },
    ],
    homework: {
      deed: 'Visit your outcrop and record 20 joint readings and photos',
      how: '1. Go to your outcrop as planned, with your safety line texted and the weather checked. Stay on level ground at the foot of the low outcrop; never climb.\n2. Photograph the whole face, then each set with the tape in the frame.\n3. Record at least 20 readings (dip/dip direction), the face’s own orientation, spacing for each set, and condition and water.\n4. Re-measure any outlier on the spot.\n5. Type everything into a spreadsheet the same day and save it with the photos in one folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mine302-15',
    title: 'Your project: check, analyze and improve',
    minutes: 14,
    goals: [
      'Clean and check the field data before using it',
      'Plot the joints on a stereonet and run the kinematic checks',
      'Rate the rock mass, judge the hazard and state the limits of the study',
    ],
    steps: [
      {
        say: 'Now you turn your field sheet into findings. Check the data, plot it, test it, then improve the study where it is weak.',
        board: {
          title: 'MINE 302 · Lesson 15: Check and improve',
          lines: [
            'Check the data first',
            'Plot the joints on a stereonet',
            'Run the kinematic checks',
            'Rate the rock mass and judge the hazard',
          ],
        },
      },
      { say: 'Check before you analyze. Go down every column looking for numbers that cannot exist, such as a dip of 95° or a dip direction of 365°.' },
      {
        say: 'A short checklist catches nearly every data problem. Run it on your sheet before you plot a single point.',
        board: {
          title: 'Data checks',
          lines: [
            'Dip 0 to 90, dip direction 0 to 360',
            'All directions in true north, converted once',
            'Each set’s readings within about 10 to 15°',
            'Outliers re-measured or flagged, never deleted',
            'Photo numbers match the rows',
          ],
        },
      },
      {
        check: {
          ask: 'Which reading on your sheet must be a mistake?',
          replies: [
            '35/210',
            '95/120',
            '88/045',
            '05/300',
          ],
          right: 1,
          why: 'Dip runs from 0° (flat) to 90° (vertical). A dip of 95° cannot exist, so it is a slip in writing or typing. Check the photo of that surface and fix it.',
        },
      },
      {
        say: 'A stereonet shows directions in 3D on a flat circle. Each plane plots as one point, its pole. The poles of one set cluster together.',
        board: {
          title: 'Reading a stereonet (lower hemisphere)',
          lines: [
            'Each joint plotted as its pole, a single point',
            'A cluster of poles is a joint set',
            'Near the center: gently dipping planes',
            'Near the edge: steep planes',
            'Free programs plot, contour and average them',
          ],
        },
      },
      { say: 'Use free tools. Rick Allmendinger’s Stereonet program is free and widely used, and there are free web stereonets too. Enter dip and dip direction.' },
      { say: 'Check the program’s mean for each set against a plain average of your readings. They should be close. If not, a reading or a set is mixed up.' },
      {
        lab: {
          title: 'Kinematic checks on the stereonet',
          at: 0,
          intro: 'Come to the demonstration table. Practice data from an outcrop is plotted on the slate. The face dips 70° toward 090°, and φ is 30°.',
          steps: [
            {
              do: 'Look at the poles',
              see: 'Three tight clusters of poles. Read as planes: set A about 45/100, set B about 80/270, set C about 25/080. Each spreads under about 10°.',
            },
            {
              do: 'Check set A for planar sliding',
              ask: 'Set A dips 45° toward 100°. The face is 70° toward 090°, φ = 30°. Can set A slide?',
              replies: [
                'Yes: it faces the slope within 20°, daylights and is steeper than φ',
                'No: it dips too steeply',
                'No: it faces the wrong way',
              ],
              right: 0,
              why: '100° is 10° from the face direction, 45° is flatter than the 70° face so it daylights, and 45° is steeper than φ = 30°. All three tests pass.',
            },
            {
              do: 'Check set B for toppling',
              ask: 'Set B dips 80° toward 270°, into the face. Toppling needs (90 − dip) + φ below the face dip. Is it possible?',
              replies: [
                'No: it dips the wrong way to matter',
                'Yes: (90 − 80) + 30 = 40, which is below 70',
                'Only when the rock is wet',
              ],
              right: 1,
              why: 'Steep joints dipping into the face cut tall slabs that can tip out. (90 − 80) + 30 = 40°, less than the 70° face, so toppling is kinematically possible.',
            },
            {
              do: 'Check set C',
              ask: 'Set C dips 25° toward 080°. Can it slide?',
              replies: [
                'Yes: it faces the slope, so it slides',
                'No: 25° is below φ = 30°, so friction holds it when dry',
              ],
              right: 1,
              why: 'A plane flatter than the friction angle does not slide dry. Water pressure could still change that, so note it as a watch item.',
            },
            {
              do: 'Overlay the zones',
              see: 'The slate draws the sliding zone and the toppling zone over the poles. Set A falls in the first, set B in the second, set C outside both, just as you said.',
            },
          ],
          record: 'In your own words: which sets matter for this face, and why?',
          after: 'Two hazards, found and explained. That is the heart of your memo.',
        },
      },
      { say: 'Now rate the rock. With no core, estimate RQD from joint spacing. Palmström’s rule: RQD ≈ 115 − 3.3 Jv, where Jv is joints per cubic meter.' },
      {
        solve: {
          title: 'RQD from joint spacing',
          prompt: 'Your three sets have spacings of 0.25 m, 0.5 m and 1.0 m. Jv = the sum of 1 ÷ spacing for each set. Using `RQD ≈ 115 − 3.3 × Jv`, what is the estimated RQD, in percent?',
          answer: 91.9,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Jv = 1 ÷ 0.25 + 1 ÷ 0.5 + 1 ÷ 1.0 = 4 + 2 + 1 = 7.',
            '115 − 3.3 × 7 = ?',
          ],
          solution: 'Jv = 4 + 2 + 1 = 7 joints per m³. RQD ≈ 115 − 3.3 × 7 = 115 − 23.1 = 91.9%. Say in the memo that it is estimated from spacing, not measured on core.',
        },
      },
      {
        solve: {
          title: 'A basic RMR for your outcrop',
          prompt: 'Your ratings: strength 7 (estimated UCS 50–100 MPa), RQD 20 (90–100%), spacing 10, joint condition 20, water 10 (damp). What is the basic RMR, before any orientation adjustment?',
          answer: 67,
          hints: [
            'Add the five ratings.',
            '7 + 20 + 10 + 20 + 10 = ?',
          ],
          solution: '7 + 20 + 10 + 20 + 10 = 67: class II, good rock. Good rock can still shed blocks where a joint set is free to move, as sets A and B showed.',
        },
      },
      { say: 'Basic RMR has no orientation adjustment. For slopes that adjustment can be large, which is why the kinematic check carries the weight here.' },
      { say: 'Then judge the hazard honestly. A free set on a 2 m outcrop beside a trail is a small block hazard. The same set on a 30 m cut is serious.' },
      { say: 'Improve the study where it is weak. If one set has only three readings, go back for more. If your water note is from a dry week, say so.' },
      {
        say: 'Every honest study states its limits. Readers trust a memo more, not less, when it says plainly what it did not do.',
        board: {
          title: 'Limits to state in the memo',
          lines: [
            'Surface readings only: no drilling, no lab tests',
            'Strength and RQD estimated, not measured',
            'One visit, in one season',
            'A screening study, not a design',
            'Any real repair needs a licensed engineer',
          ],
        },
      },
      { say: 'That last line matters. In the U.S. a real slope repair is designed and sealed by a licensed professional engineer. Your memo is a screening study.' },
      {
        check: {
          ask: 'Your analysis shows a set that could slide blocks onto a public trail. What do you do?',
          replies: [
            'Pry the loose blocks off yourself',
            'Keep it out of the memo to avoid trouble',
            'Tell the land manager, with your photos and findings, and suggest a professional look',
            'Post a warning sign of your own',
          ],
          right: 2,
          why: 'The land manager is responsible for the trail and can close it or call an engineer. Prying at rock is how people get hurt, and hiding a hazard helps no one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you run the kinematic check before computing a factor of safety?',
          look: ['geometry', 'free', 'move', 'face', 'daylight', 'friction'],
          model: 'The kinematic check asks whether a block is free to move at all, from the geometry of the joints and the face. If it cannot move, there is no point computing its safety factor. It also shows which mode, sliding or toppling, to compute.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check the data first: possible values, true north, tight sets, outliers handled openly.',
      'Plot poles on a stereonet; clusters are joint sets. Check means against plain averages.',
      'Kinematic checks find which sets can slide or topple. Without core, RQD ≈ 115 − 3.3 Jv.',
      'State the limits: surface data, estimates, one visit, a screening study. A real repair needs a licensed engineer.',
    ],
    words: [
      { term: 'stereonet', means: 'a circular chart that shows the orientation of planes and lines in 3D' },
      { term: 'pole', means: 'the point on a stereonet that stands for a plane: the line square to it' },
      { term: 'volumetric joint count (Jv)', means: 'the number of joints per cubic meter of rock, the sum of 1 ÷ spacing for each set' },
      { term: 'kinematically possible', means: 'free to move by its geometry, before forces are considered' },
    ],
    homework: {
      deed: 'Plot your joints on a stereonet and run the kinematic checks',
      how: '1. Run the data checks on your spreadsheet and fix or flag anything odd.\n2. Enter your readings in a free stereonet program (for example Allmendinger’s Stereonet) and save the plot.\n3. Name your joint sets and their mean orientations.\n4. Run the planar and toppling checks against your face, with φ = 30° unless you have a better value.\n5. Estimate RQD from spacing and a basic RMR. Write half a page: the hazards, how big they are, and the limits of your study. Save it with the plot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mine302-16',
    title: 'Your project: finish and show the memo',
    minutes: 13,
    goals: [
      'Assemble a clear two-page rock slope hazard memo',
      'Write a three-sentence summary a busy reader can act on',
      'Name the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You have data, a stereonet and findings. Today you finish the memo, then learn to show it to people who might hire you.',
        board: {
          title: 'MINE 302 · Lesson 16: Finish and show it',
          lines: [
            'The memo’s parts, in order',
            'A summary a busy reader can use',
            'Résumé line, portfolio and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Keep it to two pages plus figures. Engineers read many memos. Short and clear gets read; long and vague gets filed.',
        board: {
          title: 'The memo, two pages',
          lines: [
            'Summary: the answer in three sentences',
            'Site and method: where, when, how you measured',
            'Results: sets, stereonet, kinematic checks, RMR',
            'Hazards and recommendations',
            'Limits of the study; photos and figures',
          ],
        },
      },
      { say: 'Write the summary last and put it first. Three sentences: what you studied, what you found, and what you recommend.' },
      {
        code: {
          title: 'The summary',
          kind: 'write',
          prompt: 'Rewrite the summary for the practice outcrop (sets A, B and C from lesson 15) in three or four sentences: what was studied, what was found, and what you recommend.',
          starter: 'I went to a rock and measured some stuff and it was interesting.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Mentions the joints', uses: 'joint', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'No vague “stuff”', lacks: '\\bstuff\\b', flags: 'i' },
          ],
          hints: [
            'Sentence 1: where, when and how many readings. Sentence 2: which sets are hazards and how.',
            'Sentence 3: what you recommend, and who should act on it.',
          ],
          solution: 'I studied a 2 m sandstone outcrop beside the Mill Creek trail in October, measuring 24 joints with a phone clinometer. Two of its three joint sets are hazards: set A (45/100) can slide out of the face and set B (80/270) can topple. I recommend the park keep the trail 2 m from the foot of the outcrop and ask a licensed engineer to look at it after heavy rain.',
          review: 'A good summary names the site, the data, the specific hazards with numbers, and a clear recommendation with who acts.',
          after: 'Three sentences a park manager can act on. Everything else in the memo backs them up.',
        },
      },
      { say: 'Every figure gets a number, a caption and a scale. A stereonet with no legend, or a photo with no scale, will be skipped by any reader.' },
      { say: 'Keep the raw data with the memo: the field sheet, the spreadsheet and the photos. A reviewer may want to check one reading.' },
      { say: 'Proofread the numbers last. Read each one aloud against the spreadsheet, check every unit, then save the final memo as a PDF.' },
      {
        say: 'Now show it. A project like this belongs on your résumé, because it shows you can measure, analyze and write.',
        board: {
          title: 'Name it on a résumé',
          lines: [
            'Mapped 24 joint orientations at a rock outcrop',
            'Ran stereonet kinematic checks for sliding and toppling',
            'Wrote a two-page hazard memo with recommendations',
            'Numbers, tools and a result in each line',
            'Never claim more than you did',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: [
            'Did geology stuff at a park',
            'Designed slope stabilization for a public trail',
            'Expert in rock mechanics',
            'Mapped 24 joints, ran stereonet checks and wrote a hazard memo for a park outcrop',
          ],
          right: 3,
          why: 'It is specific, uses numbers and real tools, and claims only what you did. “Designed stabilization” overstates a screening study, and vague lines say nothing.',
        },
      },
      { say: 'In an interview, tell it as a story: the question, what you measured, one problem you caught and fixed, and what you would do with more time.' },
      {
        check: {
          ask: 'An interviewer asks: “What went wrong on the project?” What is the strongest answer?',
          replies: [
            '“Nothing went wrong.”',
            '“A steel railing threw off my compass. Repeat readings caught it, and I re-measured.”',
            '“The weather was bad, so the data is not great.”',
          ],
          right: 1,
          why: 'Interviewers want to hear how you catch and fix problems. A specific mistake, how you found it and what you did is the answer that shows judgment.',
        },
      },
      { say: 'Send the memo to one real reader: a teacher, a mentor, or the land manager, with a short, polite note. Ask one question about what they would change.' },
      {
        say: 'And what next? Ground control runs through mines, tunnels, dams and highways, and there are clear steps into it.',
        board: {
          title: 'What to learn next',
          lines: [
            'MINE 303: mining methods and mine design',
            'Rock engineering software used across the industry',
            'MSHA Part 46 or 48 training before work at a mine',
            'The FE exam: the first step to a PE license (U.S.)',
            'Societies: SME, ARMA and the ISRM',
          ],
        },
      },
      { say: 'Before you work at a U.S. mine, MSHA requires new miner training: Part 46 for many surface mines like quarries, Part 48 for the rest.' },
      { say: 'Look back at the class: strength, rock mass, slopes, support, monitoring and blasting. Your memo used most of them on real rock.' },
      {
        explain: {
          ask: 'Tell your project as you would in a two-minute interview answer: the question, what you did, what you found and what you learned.',
          look: ['outcrop', 'joint', 'stereonet', 'hazard', 'memo', 'learned'],
          model: 'I wanted to know whether a trail outcrop could shed blocks. I measured 24 joints with a phone clinometer, corrected them to true north and plotted them on a stereonet. Two sets could slide or topple, so I wrote a memo recommending a buffer and a professional check. I learned to repeat readings and catch errors in the field.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The memo: summary first, then site and method, results, hazards and recommendations, and limits.',
      'Write the summary last: what you studied, what you found, what you recommend, in three sentences.',
      'On a résumé: numbers, tools and a result, and never more than you did. In interviews, tell a fixed mistake.',
      'Next: MINE 303, MSHA training, the FE exam, and societies like SME and ARMA.',
    ],
    words: [
      { term: 'technical memo', means: 'a short report that gives findings and recommendations to a reader who must act' },
      { term: 'executive summary', means: 'the opening few sentences of a report that give its answer' },
      { term: 'FE exam', means: 'Fundamentals of Engineering exam: the first step toward a U.S. professional engineer license' },
      { term: 'MSHA Part 46/48', means: 'U.S. federal rules on the safety training miners must have' },
    ],
    homework: {
      deed: 'Finish your rock slope memo, add a résumé line and send it to one reader',
      how: '1. Assemble the two-page memo: summary, site and method, results with the stereonet, hazards and recommendations, limits. Number and caption every figure.\n2. Proofread every number against your spreadsheet. Save it as a PDF, in one folder with the field sheet, spreadsheet and photos.\n3. Write one résumé line for the project, with numbers and tools.\n4. Send the memo to one reader (a teacher, mentor or the land manager) with a short note and one question. Keep their reply.',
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
  {
    ask: 'A 50 mm core breaks in a valid diametral point load test at 4.0 kN. The site factor K is 24. About what is the estimated UCS?',
    replies: ['1.6 MPa', '38 MPa', '96 MPa', '3.8 MPa'],
    right: 1,
    why: 'Is = 4,000 N ÷ 50² mm² = 1.6 MPa. UCS ≈ 24 × 1.6 = 38 MPa. 1.6 is only the index, and 96 comes from multiplying K by the load without dividing by D².',
  },
  {
    ask: 'RQD = 80, Jn = 4, Jr = 2, Ja = 1, Jw = 1 and SRF = 1. Using Q = (RQD ÷ Jn) × (Jr ÷ Ja) × (Jw ÷ SRF), what is Q?',
    replies: ['4', '10', '20', '40'],
    right: 3,
    why: '80 ÷ 4 = 20; × (2 ÷ 1) = 40; × (1 ÷ 1) = 40. Q = 40 sits at the boundary of good and very good rock.',
  },
  {
    ask: 'In the planar sliding formula, what does the water pressure force U do to the factor of safety?',
    replies: [
      'It lowers it, by cutting the force pressing the block onto the plane and so the friction',
      'It raises it, by adding weight to the block',
      'It has no effect unless the rock is soft',
      'It raises it, by filling the joint',
    ],
    right: 0,
    why: 'FS = (cA + (W cos ψ − U) tan φ) ÷ (W sin ψ). U is subtracted from the pressing force, so friction falls. That is why drainage is often the cheapest fix.',
  },
  {
    ask: 'Square pillars 10 m wide with rooms 10 m wide, and σv = 5 MPa. Using σp = σv ÷ (1 − e), with e = 1 − w² ÷ (w + b)², what is the pillar stress?',
    replies: ['10 MPa', '5 MPa', '20 MPa', '40 MPa'],
    right: 2,
    why: 'e = 1 − 100 ÷ 400 = 0.75, so pillars hold 25% of the area. σp = 5 ÷ 0.25 = 20 MPa: four times the overburden stress.',
  },
  {
    ask: 'A 3.0 m core run brings back 1.8 m of core. What is the core recovery, and what does the shortfall suggest?',
    replies: ['40%, strong rock', '60%, likely weak or broken ground', '1.8%, a lost run', '167%, an error in the tape'],
    right: 1,
    why: '1.8 ÷ 3.0 = 60%. The missing core was ground up or washed out, usually in weak or broken rock. Log where it was lost: it is a finding.',
  },
  {
    ask: 'Under U.S. MSHA rules, what must happen when a shift examination finds hazardous ground at a mine?',
    replies: [
      'It is noted for next month’s report',
      'It is left alone if it is under 1 m across',
      'Work continues if the crew is careful',
      'It is taken down or supported before work there, and posted until then',
    ],
    right: 3,
    why: 'Hazardous ground must be taken down or supported before people work or travel there. Until it is, the area is posted against entry, and barricaded if left unattended.',
  },
  {
    ask: 'During a shift’s pull tests, one bolt slips well below the test load and its grout is soft. What is the right response?',
    replies: [
      'Pass the batch, since most bolts held',
      'Average the results and report the mean',
      'Record it, find the cause, add support there and test more bolts nearby',
      'Retest the same bolt until it passes',
    ],
    right: 2,
    why: 'One failure may mean a bad grout batch or an installer’s habit. Record it, find the cause, add support and widen testing. An average hides the bolt that matters.',
  },
  {
    ask: 'A home is 2,750 ft from a blast, and the scaled distance factor is Ds = 55 ft/√lb. Using W = (D ÷ Ds)², what is the most explosive allowed per delay?',
    replies: ['2,500 lb', '50 lb', '151 lb', '1,250 lb'],
    right: 0,
    why: '2,750 ÷ 55 = 50, and 50² = 2,500 lb per delay. Stopping at 50 forgets to square it.',
  },
  {
    ask: 'Your phone reads a joint’s dip direction as 200° magnetic. The local declination is 8° east. What is the true dip direction?',
    replies: ['192°', '200°', '020°', '208°'],
    right: 3,
    why: 'East declination is added to a magnetic reading: 200° + 8° = 208° true. West declination would be subtracted.',
  },
  {
    ask: 'Your rock slope memo is a screening study from surface readings. What should it say about repairing a hazard it finds?',
    replies: [
      'That you will fix it yourself',
      'That a real repair must be designed by a licensed professional engineer',
      'Nothing, to avoid worrying anyone',
      'That the hazard is certain to fail soon',
    ],
    right: 1,
    why: 'A screening study finds and ranks hazards; it is not a design. In the U.S. a real repair is designed and sealed by a licensed PE. Say so plainly, and tell the land manager.',
  },
];
