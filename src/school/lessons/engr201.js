// ENGR 201 — Statics. Professor Dariusz Pelczar, the Statics Lab, in the Forge
// Hall. Four lessons and the final test; the shape is written at the top of
// ./index.js. Conventions throughout: x to the right, y up, counterclockwise
// moments positive, g = 9.81 m/s².

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr201-1',
    title: 'Forces, vectors and free-body diagrams',
    minutes: 13,
    goals: [
      'Split a force into components and add forces to find a resultant',
      'Draw a free-body diagram that shows every external force on a body',
      'Name the reaction a cable, roller, pin or fixed support can give',
    ],
    steps: [
      {
        say: 'Welcome to Statics. This is the study of things that are not moving, and the forces that keep them that way. Every bridge you cross relies on it.',
        board: {
          title: 'Statics: Forces at Rest',
          lines: [
            'Statics: bodies at rest, with forces in balance',
            'A force is a vector: size and direction',
            'Split forces into x and y components',
            'The free-body diagram comes before any equation',
          ],
        },
      },
      { say: 'A force is a push or a pull. It has a size, measured in newtons or kilonewtons, and a direction. Something with size and direction is a vector.' },
      {
        say: 'To work with a slanted force, split it into a horizontal piece and a vertical piece. Take the angle from the positive x axis.',
        board: {
          title: 'Components of a force',
          lines: [
            'Fx = F cos θ        Fy = F sin θ',
            'Example: 500 N at 30° above the x axis',
            'Fx = 500 cos 30° = 433 N',
            'Fy = 500 sin 30° = 250 N',
            'Back again: F = √(Fx² + Fy²),  θ = tan⁻¹(Fy / Fx)',
          ],
        },
      },
      {
        check: {
          ask: 'A 100 N force acts at 60° above the positive x axis. What are its components?',
          replies: [
            'Fx = 86.6 N, Fy = 50 N',
            'Fx = 100 N, Fy = 60 N',
            'Fx = 50 N, Fy = 86.6 N',
            'Fx = 60 N, Fy = 100 N',
          ],
          right: 2,
          why: 'Fx = 100 cos 60° = 50 N and Fy = 100 sin 60° = 86.6 N. At a steep angle most of the force is vertical. Check: √(50² + 86.6²) = 100.',
        },
      },
      {
        say: 'To add forces, add their components separately, then rebuild. Say 300 N pulls to the right and 400 N pulls straight up on the same bolt.',
        board: {
          title: 'Resultant of two forces',
          lines: [
            'Rx = 300 N      Ry = 400 N',
            'R = √(300² + 400²) = √250,000 = 500 N',
            'θ = tan⁻¹(400 / 300) = 53.1° above the x axis',
            'A 3-4-5 triangle, scaled by 100',
          ],
        },
      },
      { say: 'The resultant is the one force that does the job of the pair. When the resultant of all the forces on a body is zero, the body is in force balance.' },
      { say: 'Now the most important tool in this course: the free-body diagram. My rule is no equation until you have drawn one. After it, the rest is arithmetic.' },
      {
        say: 'Imagine cutting the body free from everything around it. Then draw every force the surroundings push or pull on it, and nothing else.',
        board: {
          title: 'Drawing a free-body diagram',
          lines: [
            '1. Choose the body, and sketch it alone',
            '2. Draw the weight at its center of gravity',
            '3. Draw applied loads, as arrows with sizes',
            '4. Draw a reaction wherever it was held or touched',
            '5. Add axes and distances',
          ],
        },
      },
      { say: 'Only forces ON the body go in. A force the body pushes on something else belongs to that something else’s diagram. This trips up almost everyone once.' },
      {
        say: 'A support is a way a structure is held. What it can do tells you which reaction to draw: stop a motion, give a force; stop a rotation, give a moment.',
        board: {
          title: 'Supports and their reactions (2D)',
          lines: [
            'Cable or rope: one force along it, pulling only',
            'Roller or smooth surface: one force, perpendicular',
            'Pin: two components, Ax and Ay',
            'Fixed (built in): Ax, Ay and a moment M',
          ],
        },
      },
      {
        check: {
          ask: 'A beam rests on a pin at one end and a roller at the other. How many unknown reaction forces are there in two dimensions?',
          replies: ['Two', 'Three', 'Four', 'Six'],
          right: 1,
          why: 'The pin gives two components, Ax and Ay. The roller gives one force perpendicular to its surface. That is three unknowns, which three equilibrium equations can solve.',
        },
      },
      { say: 'Weight is a force: W = m g, with g = 9.81 m/s². A 20 kg crate weighs 196 N, pulling straight down at its center of gravity. Mass is not weight.' },
      { say: 'Come to the demonstration table. We have a force table: a ring held by cords that run over pulleys, each with a weight hung on it.' },
      {
        lab: {
          title: 'Balancing a ring on the force table',
          at: 0,
          intro: 'Come to the force table. A small ring sits in the middle, with cords pulling it in different directions. We will find what it takes to hold it still.',
          steps: [
            { do: 'Hang 3 N on the 0° cord and 4 N on the 90° cord', see: 'The ring slides toward a spot between those two cords and will not stay on the center mark. The two pulls together act as one bigger pull.' },
            {
              do: 'Work out the force that would hold the ring',
              ask: 'What single extra force would keep the ring in the center?',
              replies: [
                '5 N, pointing exactly opposite the combined pull',
                '7 N, pointing exactly opposite the combined pull',
                '5 N, pointing the same way as the combined pull',
              ],
              right: 0,
              why: 'The combined pull is √(3² + 4²) = 5 N, not 3 + 4, because the cords are at right angles. To balance it you need 5 N the opposite way, equal and opposite.',
            },
            { do: 'Hang 5 N on a third cord at 233°, the opposite way', see: 'The ring settles exactly on the center mark and stays there. Three forces, in balance: it is in equilibrium.' },
            {
              do: 'Draw the ring’s free-body diagram',
              ask: 'Which sketch is the free-body diagram of the ring?',
              replies: [
                'A dot with three arrows: 3 N, 4 N and 5 N',
                'A dot with one arrow, the combined pull',
                'Two arrows, and the table underneath as a third',
              ],
              right: 0,
              why: 'The ring is the body. Every cord pulling on it is a force on the diagram, and nothing else is. We draw the flat view from above, where only the cords act.',
            },
          ],
          record: 'In your own words: how did you know what force was needed to hold the ring still?',
          after: 'Three forces in balance, with a vector sum of zero. That single idea runs the rest of this course.',
        },
      },
      { say: 'Newton’s third law: forces come in equal, opposite pairs on two different bodies. A free-body diagram only ever holds one force of each pair.' },
      { pause: 'Questions? Free-body diagrams feel like extra work now. I promise they will save you from almost every mistake this term.' },
      {
        solve: {
          title: 'The vertical part of a cable pull',
          prompt: 'A cable pulls on a bracket with a force of 200 N, at 60° above the horizontal. What is the vertical component of the pull?',
          answer: 173.2,
          tolerance: 0.5,
          unit: 'N',
          hints: [
            'The vertical component uses sine when the angle is measured from the horizontal.',
            'Fy = 200 × sin 60° = 200 × 0.866.',
          ],
          solution: 'Fy = F sin θ = 200 × sin 60° = 200 × 0.866 = 173.2 N. For comparison, Fx = 200 cos 60° = 100 N.',
          after: '173 N lifts the bracket. Notice a steep cable lifts more than it pulls sideways.',
        },
      },
      {
        solve: {
          title: 'Two forces on one bolt',
          prompt: 'Two forces pull on a bolt at right angles: 120 N toward the east and 160 N toward the north. What is the size of the single resultant force?',
          answer: 200,
          unit: 'N',
          hints: [
            'At right angles the resultant is the hypotenuse of a right triangle.',
            'R = √(120² + 160²) = √(14,400 + 25,600).',
          ],
          solution: 'R = √(120² + 160²) = √(14,400 + 25,600) = √40,000 = 200 N. It is a 3-4-5 triangle scaled by 40.',
          after: 'Two hundred newtons. A good habit: spot the 3-4-5 triangle before you reach for the calculator.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps for drawing a free-body diagram, and one thing that must not go on it.',
          example: 'Sketch the body alone, add its weight, applied loads and a reaction wherever it was held. Forces the body exerts on other things do not go on it.',
        },
      },
      { say: 'You have the picture. Next time we turn it into equations: equilibrium of particles and of rigid bodies, forces and moments.' },
    ],
    recap: [
      'A force is a vector. Split it into components: Fx = F cos θ and Fy = F sin θ, then add components to find the resultant.',
      'A free-body diagram isolates one body and shows every external force on it: weight, loads and reactions.',
      'A cable gives one pull along it, a roller one perpendicular force, a pin two components, a fixed support two forces and a moment.',
      'Weight is W = m g. Forces come in equal and opposite pairs, but a diagram holds only the forces on its own body.',
    ],
    words: [
      { term: 'statics', means: 'the study of bodies at rest and the forces in balance on them' },
      { term: 'vector', means: 'a quantity with both size and direction, like a force' },
      { term: 'component', means: 'the part of a force along one axis, like Fx or Fy' },
      { term: 'resultant', means: 'the single force that has the same effect as several forces together' },
      { term: 'free-body diagram', means: 'a sketch of one body alone with every external force on it' },
      { term: 'reaction', means: 'the force or moment a support provides to hold a body' },
    ],
    homework: {
      deed: 'Draw free-body diagrams of three real things at rest',
      how: 'Choose three everyday objects at rest: a hanging picture frame, a ladder leaning on a wall, a book on a tilted board. For each, sketch the object alone and draw every force on it as an arrow: weight at its center, and a reaction wherever it touches or is held. Label each arrow and check that nothing the object pushes on others is included.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr201-2',
    title: 'Equilibrium of particles and rigid bodies',
    minutes: 14,
    goals: [
      'Apply the force equations to a particle in equilibrium',
      'Compute a moment, and use the three equations for a rigid body in two dimensions',
      'Find the reactions of a beam, and tell when a problem is solvable by statics alone',
    ],
    steps: [
      {
        say: 'Last time you drew the picture. Today you turn it into numbers. Equilibrium means forces balance and, for a spread-out body, turning effects too.',
        board: {
          title: 'Equilibrium',
          lines: [
            'Particle: ΣFx = 0 and ΣFy = 0',
            'Rigid body also needs ΣM = 0 about any point',
            'Moment = force × perpendicular distance',
            'Three equations in 2D: at most three unknowns',
          ],
        },
      },
      { say: 'A particle is a body small enough that all forces meet at one point, like the ring on the force table. For it, only the force equations matter.' },
      {
        say: 'A body that is spread out can also spin. A moment measures a force’s turning effect about a point. Counterclockwise is positive.',
        board: {
          title: 'Moment of a force',
          lines: [
            'M = F × d, d is the PERPENDICULAR distance to the line of action',
            'Units: newton-meters (N·m)',
            'Wrench: 50 N at the end of 0.4 m → 20 N·m',
            'A force through the point has zero moment',
          ],
        },
      },
      {
        check: {
          ask: 'A 100 N force pushes along a line that passes straight through a pivot. What moment does it make about that pivot?',
          replies: [
            'Zero, because its perpendicular distance is zero',
            '100 N·m, one meter being the unit',
            'It depends on how long the beam is',
            'Infinite, because the line is exact',
          ],
          right: 0,
          why: 'A moment needs a perpendicular distance between the pivot and the line of action. A line through the pivot has none, so there is no turning. That is why choosing a point can erase unknowns.',
        },
      },
      {
        say: 'First, a particle problem. A 200 N sign hangs from two equal cables, each 30° above the horizontal. Use ΣFy = 0.',
        board: {
          title: 'Particle: a hanging sign',
          lines: [
            'ΣFx: T cos 30° − T cos 30° = 0 (balanced by symmetry)',
            'ΣFy: 2T sin 30° − 200 = 0',
            '2T (0.5) = 200, so T = 200 N in each cable',
            'Each cable carries the sign’s whole weight!',
          ],
        },
      },
      {
        check: {
          ask: 'The same sign is hung from cables pulled flatter, 10° above the horizontal. What happens to the tension in each cable?',
          replies: [
            'It gets smaller, because the cables are closer to level',
            'It stays 200 N, because the weight did not change',
            'It gets much larger, because each cable must give the same lift with a smaller sin θ',
            'It becomes zero',
          ],
          right: 2,
          why: 'T = W / (2 sin θ). At 10°, sin θ = 0.17, so T = 200 / 0.35 ≈ 575 N. A nearly flat cable has to pull very hard to lift. That is why a tightrope never gets truly straight.',
        },
      },
      {
        say: 'Now a rigid body. Here is the routine. Draw the free-body diagram, take moments about a point where most unknowns meet, then use the force equations.',
        board: {
          title: 'Rigid body routine',
          lines: [
            '1. Free-body diagram, with distances',
            '2. ΣM = 0 about a point where unknowns cross',
            '3. ΣFy = 0 and ΣFx = 0 for the rest',
            '4. Check with ΣM about a second point',
          ],
        },
      },
      {
        say: 'A 4 m beam is held by a pin at A on the left and a roller at B on the right. A 10 kN load pushes down 1 m from A. Take moments about A.',
        board: {
          title: 'Beam: reactions at A and B',
          lines: [
            'ΣM about A: B(4) − 10(1) = 0, so B = 2.5 kN',
            'ΣFy: A + 2.5 − 10 = 0, so A = 7.5 kN',
            'ΣFx: no horizontal loads, so Ax = 0',
            'Check, ΣM about B: 7.5(4) − 10(3) = 30 − 30 = 0 ✓',
          ],
        },
      },
      { say: 'Notice the choice: moments about A made the pin’s two unknowns vanish, leaving only B. Always pick the point where the most unknowns cross.' },
      { say: 'Let me show you the same beam as a real experiment. Come to the demonstration table, where a meter stick rests on two scales.' },
      {
        lab: {
          title: 'A meter stick on two scales',
          at: 0,
          intro: 'Come to the table. A light meter stick rests on two scales, one under each end. We will hang a 10 N weight and watch the readings.',
          steps: [
            { do: 'Zero both scales with the bare stick resting on them', see: 'Both scales read 0.0 N once zeroed with the stick on them. From now on they show only the weight we hang.' },
            { do: 'Hang 10 N one quarter of the way from the left scale', see: 'The left scale reads 7.5 N and the right reads 2.5 N. The closer scale carries more of the load.' },
            {
              do: 'Move the weight to the exact middle',
              ask: 'What do the two scales read now?',
              replies: [
                '5 N on each',
                '10 N on the left and 0 on the right',
                '7.5 N on the left and 2.5 N on the right',
              ],
              right: 0,
              why: 'By symmetry each scale takes half. This is ΣM about one end: B (1 m) = 10 N × 0.5 m gives B = 5 N, and then A = 5 N too.',
            },
            {
              do: 'Add the two scale readings together',
              ask: 'The two readings always add up to…',
              replies: [
                'Their difference',
                'The hanging weight, 10 N',
                'Half the hanging weight',
              ],
              right: 1,
              why: 'ΣFy = 0: the upward reactions together balance the downward load. Wherever the weight sits, A + B = 10 N, even though the split changes.',
            },
          ],
          record: 'In your own words: why does the scale nearer the weight read more?',
          after: 'That is moment balance made visible. The beam on the board was the same experiment, in numbers.',
        },
      },
      {
        say: 'Count unknowns before you solve. A body with forces at only two points, a two-force member, has just one: equal, opposite forces along its line.',
        board: {
          title: 'Counting unknowns',
          lines: [
            '2D rigid body: 3 equations (ΣFx, ΣFy, ΣM)',
            '3 unknowns or fewer: statically determinate',
            'More than 3: statically indeterminate',
            '3D: 6 equations (three forces, three moments)',
          ],
        },
      },
      {
        check: {
          ask: 'A beam is held by pins at both ends, giving four unknown reaction components. Can statics alone solve for them?',
          replies: [
            'Yes, statics always has enough equations',
            'Yes, just take moments about both pins',
            'No, there are only three equations, so it needs how the beam deforms',
            'No, because beams cannot be held by pins',
          ],
          right: 2,
          why: 'Three equations cannot find four unknowns. This beam is statically indeterminate. Engineers solve it by also using how the beam deforms, which comes in Mechanics of Materials.',
        },
      },
      { say: 'In three dimensions the same idea holds. Forces balance along x, y and z, and moments balance about all three axes. Six equations, up to six unknowns.' },
      { say: 'One habit saves points. After you solve, take moments about a second point as a check. If it does not come to zero, find the slip before you move on.' },
      { pause: 'Any questions? Taking moments about the right point is a skill. Ask if you want to see another beam solved.' },
      {
        solve: {
          title: 'Tension in two cables',
          prompt: 'An 800 N sign hangs from two equal cables. Each cable rises 4 m while running 3 m sideways, so its length is 5 m (a 3-4-5 triangle). What is the tension in each cable?',
          answer: 500,
          unit: 'N',
          hints: [
            'The vertical part of each cable’s pull uses sin θ = 4/5 = 0.8.',
            'ΣFy: 2T(0.8) − 800 = 0.',
          ],
          solution: 'sin θ = 4/5 = 0.8. ΣFy: 2T(0.8) − 800 = 0, so 1.6 T = 800 and T = 500 N. Check ΣFx: each cable pulls sideways T(3/5) = 300 N, equal and opposite.',
          after: '500 N each, more than half the weight. The steeper the cables, the lighter the load on them.',
        },
      },
      {
        solve: {
          title: 'Reaction at the roller',
          prompt: 'A 6 m beam has a pin at A on the left and a roller at B on the right. A 12 kN load pushes down 2 m from A. Take moments about A. What is the reaction at B?',
          answer: 4,
          unit: 'kN',
          hints: [
            'Moments about A: B acts 6 m away, the load acts 2 m away. The pin A has no moment.',
            'B(6) − 12(2) = 0.',
          ],
          solution: 'ΣM about A: B(6) − 12(2) = 0, so B = 24/6 = 4 kN. Then ΣFy: A + 4 − 12 = 0, so A = 8 kN. The closer support carries more.',
          after: '4 kN at B and 8 kN at A. A quick check: the two add up to the 12 kN load.',
        },
      },
      {
        explain: {
          ask: 'Explain why taking moments about one of the supports makes a beam problem easier.',
          look: ['unknown', 'moment', 'zero', 'support', 'point'],
          model: 'A force through the point has zero moment, so the reactions at that support drop out of the moment equation. That leaves one unknown to solve for directly, and then the force equations do the rest.',
        },
      },
      { say: 'You can now find the forces holding up a beam. Next we go one step further and find the forces inside a structure, bar by bar: the truss.' },
    ],
    recap: [
      'A particle in equilibrium needs ΣFx = 0 and ΣFy = 0; a rigid body also needs ΣM = 0.',
      'A moment is force times perpendicular distance, positive counterclockwise. A force through the point has none.',
      'Take moments about a point where unknowns cross, then use the force equations, and check with a second moment point.',
      'In 2D there are three equations: more than three unknown reactions is statically indeterminate.',
    ],
    words: [
      { term: 'equilibrium', means: 'a state in which forces and moments on a body balance to zero' },
      { term: 'moment', means: 'the turning effect of a force about a point: force times perpendicular distance' },
      { term: 'particle', means: 'a body treated as a point, so all forces meet at one place' },
      { term: 'rigid body', means: 'a body that does not deform, so forces may act at different points' },
      { term: 'two-force member', means: 'a body with forces at only two points, which must be equal, opposite and along its line' },
      { term: 'statically determinate', means: 'a problem whose unknowns can all be found from the equilibrium equations' },
    ],
    homework: {
      deed: 'Find the support reactions of a plank across two supports',
      how: 'Lay a plank or board across two bathroom scales set a known distance apart (1 m is good). Zero the scales with the plank resting on them. Hang or place a known weight on it at a measured spot. Predict each scale’s reading using ΣM and ΣFy, then read the scales. Compare, and write one sentence on why the readings differ from the prediction, if they do.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr201-3',
    title: 'Trusses: the methods of joints and sections',
    minutes: 14,
    goals: [
      'State the assumptions of an ideal truss and what each bar carries',
      'Find bar forces by the method of joints, tension or compression',
      'Find a single bar force quickly by the method of sections',
    ],
    steps: [
      {
        say: 'Look at the truss over the floor. It is just straight bars joined into triangles, yet it can carry a bridge. Today we find the force in every bar.',
        board: {
          title: 'Trusses',
          lines: [
            'Straight bars joined at their ends into triangles',
            'Each bar carries only tension or compression',
            'Method of joints: solve one joint at a time',
            'Method of sections: cut the truss and take moments',
          ],
        },
      },
      {
        say: 'We use three simplifying assumptions. Bars weigh nothing, joints are frictionless pins, and loads act only at the joints.',
        board: {
          title: 'The ideal truss',
          lines: [
            'Bar weights ignored; loads applied at joints only',
            'Joints are frictionless pins',
            'So every bar is a two-force member',
            'Force acts along the bar: tension or compression',
          ],
        },
      },
      { say: 'Each bar has forces at only two points, so they run along the bar. A bar is either stretched, which is tension, or squeezed, which is compression.' },
      {
        say: 'Here is a sign convention that avoids confusion. Assume every bar is in tension. A positive answer then means tension, and a negative one compression.',
        board: {
          title: 'Sign convention',
          lines: [
            'Draw every bar force pulling AWAY from the joint',
            'A tension bar pulls on the joint, toward the bar',
            'Answer positive: tension (T)',
            'Answer negative: compression (C)',
          ],
        },
      },
      { say: 'Can statics solve a truss? Count. Each joint gives 2 equations, so j joints give 2j. With m bars and r reactions, m + r = 2j (and a stable shape) is determinate.' },
      {
        check: {
          ask: 'A truss has 9 bars and 3 reaction components. For it to be statically determinate, how many joints must it have?',
          replies: ['5', '6', '7', '12'],
          right: 1,
          why: 'Use m + r = 2j. Here 9 + 3 = 12 = 2j, so j = 6. Each joint gives two equations (ΣFx and ΣFy), and 6 joints give 12, enough for 9 bars and 3 reactions.',
        },
      },
      {
        say: 'The method of joints works one joint at a time. First find the support reactions from the whole truss. Then start where only two unknown bars meet.',
        board: {
          title: 'Method of joints',
          lines: [
            '1. Whole truss: find the support reactions',
            '2. Pick a joint with 2 unknown bars at most',
            '3. ΣFx = 0 and ΣFy = 0 at that joint',
            '4. Move to the next joint using what you found',
          ],
        },
      },
      {
        say: 'A small triangle truss. Pins at A (0, 0) and B (4, 0), apex C at (2, 3). A 12 kN load pushes down on C. By symmetry each support takes 6 kN.',
        board: {
          title: 'Joint A of the triangle truss',
          lines: [
            'AC rises 3 over 2: length √13 = 3.606, sin θ = 0.832',
            'ΣFy at A: 6 + F_AC (0.832) = 0, so F_AC = −7.21 kN',
            'Negative: AC is in compression (C)',
            'ΣFx: F_AB + F_AC (0.555) = 0, so F_AB = +4.0 kN (T)',
          ],
        },
      },
      {
        check: {
          ask: 'A support pushes UP 6 kN on a joint. The other forces: a bar rising to the right and a horizontal bar. Is the rising bar in tension or compression?',
          replies: [
            'Tension, because it points up',
            'Compression, because it must push the joint down to balance the 6 kN',
            'Neither; it carries zero force',
            'Tension, because supports always cause tension',
          ],
          right: 1,
          why: 'The support’s 6 kN up must be cancelled by a downward force from the bar. This bar rises away from the joint, so it can push down on the joint only if it is in compression. That agrees with the sign: negative.',
        },
      },
      { say: 'Spot zero-force bars early. At a joint with two bars, not in a line, and no load or support, both bars carry zero. They still hold the shape stable.' },
      {
        say: 'The method of sections finds one bar fast. Cut the truss through at most three bars, then take moments about the point where two cut bars meet.',
        board: {
          title: 'Warren truss, load 12 kN at B',
          lines: [
            'A (0,0) B (3,0) C (6,0), D (1.5,2) E (4.5,2); supports 6 kN',
            'Cut through DE, DB and AB. Keep the left piece',
            'ΣM about B: 6(3) = F_DE(2), so F_DE = 9 kN, compression',
            'DB and AB drop out: they pass through B',
          ],
        },
      },
      { say: 'Why B? Bars DB and AB both pass through B, so they have no moment about it. One unknown remains, and moments give DE in one line.' },
      { say: 'Back to the real thing. Jonah’s truss has that Warren shape, with weights hung from the middle of its bottom chord. Come watch the gauges with him.' },
      {
        lab: {
          title: 'Which bars work hardest?',
          at: 1,
          intro: 'Come to the truss. Jonah hangs weights from the middle joint of the bottom chord. Strain gauges on the bars show who is stretched and who is squeezed.',
          steps: [
            { do: 'Hang the load on the middle joint of the bottom chord', see: 'The gauges on the bottom chord read stretch: tension. The gauges on the top chord read shortening: compression. The truss sags only a hair.' },
            {
              do: 'Compare the gauges bar by bar',
              ask: 'Jonah says the middle bars take the most. Which bar carries the largest force?',
              replies: [
                'The top bar between the two upper joints, in compression',
                'The diagonals next to the supports',
                'Every bar carries the same force',
              ],
              right: 0,
              why: 'With the load at midspan, the top chord there is the biggest: 9 kN in our Warren model, against 7.5 for the diagonals and 4.5 for the bottom chord. Chords work hardest where the beam bends most.',
            },
            { do: 'Tap the long top bar and add more weight', see: 'Jonah shows how a thin compression bar can bow sideways, or buckle, long before the steel itself would crush. Buckling is sudden, and a bowed bar is much weaker.' },
            {
              do: 'Decide which bar to make stockier',
              ask: 'To strengthen the truss cheaply, which bar needs the stockier cross section first?',
              replies: [
                'The long bar in compression',
                'The short bar in tension',
                'None; thin bars are always fine',
              ],
              right: 0,
              why: 'A bar in tension just stretches. A long one in compression can buckle, so it needs a thicker section to stay straight. Steel is used differently for pulling and pushing.',
            },
          ],
          record: 'In your own words: which bars were in tension, which in compression, and why does that matter for how thick they are?',
          after: 'The gauges agree with the numbers on the board. That is the good news about statics: the answer can be checked on a real truss.',
        },
      },
      { pause: 'Questions? Sections and joints give the same answers, and each is the quicker path in different situations. Ask which to choose.' },
      {
        solve: {
          title: 'Joint A of the Warren truss',
          prompt: 'The Warren truss has bars AD and AB meeting at A. AD rises 2 over a run of 1.5 (length 2.5), so sin θ = 0.8 and cos θ = 0.6. The reaction at A is 6 kN upward. What is the size of the force in bar AD, in kN?',
          answer: 7.5,
          accept: ['-7.5'],
          unit: 'kN',
          hints: [
            'At joint A, ΣFy = 0: the 6 kN reaction up must be cancelled by AD’s vertical part, 0.8 × F_AD.',
            '6 + 0.8 F_AD = 0 gives F_AD = −7.5. The size is 7.5; the minus sign says compression.',
          ],
          solution: 'Assume tension. ΣFy at A: 6 + F_AD (0.8) = 0, so F_AD = −7.5 kN: the size is 7.5 kN, and the minus sign means compression. Then ΣFx: F_AB + (−7.5)(0.6) = 0, so F_AB = +4.5 kN, tension.',
          after: '7.5 kN of compression, and AB comes out at 4.5 kN. Sections will give 4.5 again by a shortcut.',
        },
      },
      {
        solve: {
          title: 'The bottom bar by sections',
          prompt: 'Same Warren truss. Cut through DE, DB and AB, keeping the left piece, with 6 kN pushing up at A. Take moments about D at (1.5, 2) with AB acting horizontally at the cut. What is the force in the bottom bar AB, in kN (tension)?',
          answer: 4.5,
          unit: 'kN',
          hints: [
            'Moments about D remove DE and DB, which meet at D. The 6 kN at A is 1.5 m to the left of D horizontally.',
            'AB is 2 m below D, so its moment about D is 2 × F_AB. Set 6 × 1.5 = 2 × F_AB.',
          ],
          solution: 'About D: the 6 kN reaction at A turns the piece one way with 6 × 1.5 = 9 kN·m, and AB balances it with F_AB × 2. So F_AB = 9 / 2 = 4.5 kN, in tension. It matches the joints answer.',
          after: 'Same 4.5 kN, by one equation instead of two joints. That is why sections are worth knowing.',
        },
      },
      {
        explain: {
          ask: 'Explain the idea of the method of sections, and why you take moments about a particular point.',
          look: ['cut', 'bars', 'moment', 'meet', 'unknown'],
          model: 'Cut the truss through up to three bars, then treat one side as a free body. Taking moments about the point where two cut bars meet removes them from the equation, leaving one unknown to solve for directly.',
        },
      },
      { say: 'You can now find the force in any bar of a determinate truss two ways. Next, friction, centers of gravity and loads spread along a beam.' },
    ],
    recap: [
      'An ideal truss has weightless bars, frictionless pins and loads only at joints, so every bar is a two-force member in tension or compression.',
      'Assume every bar in tension: a positive answer is tension, a negative one is compression. Determinate when m + r = 2j.',
      'Method of joints: find the reactions, then solve ΣFx = 0 and ΣFy = 0 at joints with at most two unknown bars.',
      'Method of sections: cut through at most three bars and take moments about the point where two of them meet.',
    ],
    words: [
      { term: 'truss', means: 'a structure of straight bars joined at their ends, usually into triangles' },
      { term: 'tension', means: 'a pulling force that stretches a member' },
      { term: 'compression', means: 'a pushing force that squeezes a member' },
      { term: 'method of joints', means: 'finding bar forces by balancing forces at one joint at a time' },
      { term: 'method of sections', means: 'cutting a truss in two and balancing one piece to find a few bars quickly' },
      { term: 'zero-force member', means: 'a bar that carries no load for a particular loading, but still helps stability' },
      { term: 'buckling', means: 'sudden sideways bowing of a slender bar under compression' },
    ],
    homework: {
      deed: 'Build a straw-and-string truss and predict which bars pull',
      how: 'Make a triangle with two drinking straws as the sloping bars and a piece of string as the bottom bar, taped at the corners. Stand it on two books and hang a small weight from the apex. It holds only because the string is in tension. By the method of joints, predict which bars are in compression and which in tension, then check with what you see.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr201-4',
    title: 'Friction, centroids and distributed loads',
    minutes: 14,
    goals: [
      'Use the friction law, and say when a body is about to slip',
      'Find the centroid of a composite shape',
      'Replace a distributed load by one equivalent force at the right place',
    ],
    steps: [
      {
        say: 'Three tools finish our statics toolkit. Friction, where surfaces touch. Centroids, the center of a shape. And loads that spread along a beam.',
        board: {
          title: 'Friction, Centroids, Loads',
          lines: [
            'Friction resists sliding: F ≤ μs N',
            'Centroid: the average position of an area',
            'A distributed load acts like one force at its centroid',
            'Each one just feeds the equilibrium equations',
          ],
        },
      },
      { say: 'Friction is a force along the surface that opposes sliding. In dry friction there are two cases: before the body slips, static, and after, kinetic.' },
      {
        say: 'Static friction is not a fixed number. It grows to match the push, up to a limit. Past the limit, the body slides.',
        board: {
          title: 'The friction law',
          lines: [
            'Static: F ≤ μs N  (any value up to the limit)',
            'About to slip: F = μs N',
            'Sliding (kinetic): F = μk N, with μk < μs',
            'N is the normal force: find it from equilibrium',
          ],
        },
      },
      {
        check: {
          ask: 'A 50 kg crate sits on a floor with μs = 0.4. A 100 N horizontal push does not move it. What is the friction force?',
          replies: [
            '196 N, the largest friction possible',
            '100 N, equal to the push',
            '40 N, μs times ten',
            'Zero, because it is not moving',
          ],
          right: 1,
          why: 'The crate is in equilibrium, so friction exactly balances the push: 100 N. The limit is μs N = 0.4 × 490.5 = 196 N, which the friction would reach only if you pushed that hard.',
        },
      },
      { say: 'This is a model, not a law of nature. Real friction changes with wet, dust and wear. Engineers use measured values, with a safety margin.' },
      { say: 'On a slope there is a neat shortcut. A block starts to slip when the slope’s tangent equals the coefficient: tan θ = μs. The weight cancels out.' },
      { say: 'Come to the table. Here is a block on a board that we can tilt, with an angle scale along the side.' },
      {
        lab: {
          title: 'Tilt until it slips',
          at: 0,
          intro: 'Come to the table. A wooden block rests on a board that tilts. We will find the angle where it slips and read the friction coefficient from it.',
          steps: [
            { do: 'Tilt the board slowly with the block on it', see: 'Nothing happens at first. At 30° the block suddenly starts to slide.' },
            {
              do: 'Work out the coefficient of static friction',
              ask: 'The block slipped at 30°. What is μs, from tan 30°?',
              replies: ['0.58', '0.87', '0.50'],
              right: 0,
              why: 'At the point of slipping, μs = tan θ = tan 30° = 0.577. The slope that is just steep enough tells you the friction of the pair of surfaces.',
            },
            {
              do: 'Put a heavy weight on the block and tilt again',
              ask: 'At what angle does the loaded block slip?',
              replies: [
                'At a smaller angle, because it is heavier',
                'At the same 30°, because weight cancels out',
                'At a larger angle, because the friction is greater',
              ],
              right: 1,
              why: 'Doubling the weight doubles both the downhill pull and the normal force, so friction doubles too. The ratio is unchanged: tan θ = μs. The angle depends only on the surfaces.',
            },
            { do: 'Hold the board at 30° once the block is moving', see: 'The block does not stop; it speeds up. Sliding friction is less than the friction that held it before, so μk is smaller than μs.' },
          ],
          record: 'In your own words: why does the slipping angle not depend on the block’s weight?',
          after: 'Truck drivers and mountain road designers use this: the angle where things slip depends only on the two surfaces.',
        },
      },
      { say: 'Next, the center of a shape. It matters because a body’s weight acts there, and because loads and beams are described by it.' },
      {
        say: 'Now centroids. The centroid is the average position of an area. For a uniform plate it is also the center of gravity, where its weight acts.',
        board: {
          title: 'Centroid of a composite shape',
          lines: [
            'Split into simple shapes with known centers',
            'x̄ = ΣAx / ΣA      ȳ = ΣAy / ΣA',
            'L-shape: base 6×2 (A = 12, ȳ = 1)',
            'plus upright 2×4 (A = 8, ȳ = 4)',
            'ȳ = (12×1 + 8×4) / 20 = 44 / 20 = 2.2 from the bottom',
          ],
        },
      },
      { say: 'Notice the answer, 2.2, sits between the two centers, closer to the bigger area’s center at 1. A centroid is always pulled toward more area.' },
      {
        check: {
          ask: 'A 2 m square sits beside a 2 m wide, 4 m tall rectangle, bottoms aligned. How far is the centroid of the whole from the left edge?',
          replies: ['2.0 m', '2.33 m', '2.5 m', '3.0 m'],
          right: 1,
          why: 'Square: A = 4, center x = 1. Rectangle: A = 8, center x = 3. x̄ = (4×1 + 8×3) / 12 = 28 / 12 = 2.33 m. The extra area on the right pulls it past the halfway mark of 2 m.',
        },
      },
      {
        say: 'Last, distributed loads. Snow on a roof, water on a dam, a heavy pipe on a beam. A load spread along a length is w, force per meter.',
        board: {
          title: 'Equivalent force of a distributed load',
          lines: [
            'Force = the area under the load diagram',
            'Acts at the centroid of that area',
            'Uniform w over L: force wL at L / 2',
            'Triangle (0 to w): force ½ w L at L / 3 from the big end',
          ],
        },
      },
      {
        check: {
          ask: 'A load grows from 0 to 6 kN/m along 6 m. What is its equivalent force, and where does it act measured from the zero end?',
          replies: [
            '36 kN at 3 m',
            '18 kN at 2 m',
            '18 kN at 4 m',
            '9 kN at 4 m',
          ],
          right: 2,
          why: 'Area = ½ × 6 × 6 = 18 kN. A triangle’s centroid is one third of the length from its big end, 2 m, so it is 4 m from the zero end.',
        },
      },
      { say: 'Use the equivalent force only to find reactions. Inside the beam the load is still spread out, and later you will see it matters there.' },
      { pause: 'Questions? These three tools each plug into the equations of equilibrium you already know, so ask where any of them connects.' },
      {
        solve: {
          title: 'When does the crate start to slide?',
          prompt: 'A 50 kg crate rests on a level floor with μs = 0.4. Use g = 9.81 m/s². What horizontal force just starts it sliding?',
          answer: 196.2,
          tolerance: 0.5,
          unit: 'N',
          hints: [
            'On a level floor the normal force equals the weight, N = m g.',
            'F = μs N = 0.4 × 50 × 9.81.',
          ],
          solution: 'N = m g = 50 × 9.81 = 490.5 N. At the point of slipping, F = μs N = 0.4 × 490.5 = 196.2 N. A smaller push is balanced exactly by friction, and the crate stays put.',
          after: 'About 196 N, the weight of a 20 kg mass. A push that big finally wins.',
        },
      },
      {
        solve: {
          title: 'Centroid of an L-shaped plate',
          prompt: 'An L-shaped plate is a base 8 wide by 3 tall, with an upright 4 wide by 3 tall standing on top of it. How far is the centroid of the whole above the bottom edge, in the same units?',
          answer: 2.5,
          hints: [
            'Base: A = 24, center 1.5 above the bottom. Upright: A = 12, center 3 + 1.5 = 4.5.',
            'ȳ = (24 × 1.5 + 12 × 4.5) / 36.',
          ],
          solution: 'Base: A = 8 × 3 = 24, ȳ = 1.5. Upright: A = 4 × 3 = 12, ȳ = 3 + 1.5 = 4.5. ȳ = (24 × 1.5 + 12 × 4.5) / 36 = (36 + 54) / 36 = 2.5 above the bottom.',
          after: '2.5, between 1.5 and 4.5 and nearer the big base. Hang the plate from a pin through its centroid and it balances.',
        },
      },
      {
        explain: {
          ask: 'Explain how a distributed load can be replaced by one force, and where that force acts.',
          look: ['area', 'centroid', 'equivalent', 'force', 'load'],
          model: 'The equivalent force equals the area under the load diagram, and it acts at that area’s centroid. A uniform load acts at the middle; a triangular load acts a third of the way from its big end.',
        },
      },
      { say: 'That completes statics: forces, diagrams, equilibrium, trusses, friction, centroids and loads. In Mechanics of Materials you ask: will it break?' },
    ],
    recap: [
      'Static friction matches the push up to F = μs N; the body slips past that. Sliding friction μk N is smaller.',
      'A block on a slope slips when tan θ = μs, no matter its weight.',
      'A composite centroid is x̄ = ΣAx / ΣA, pulled toward the larger areas.',
      'A distributed load equals the area under its diagram and acts at that area’s centroid: wL at L/2, or ½wL at L/3 from the big end of a triangle.',
    ],
    words: [
      { term: 'friction', means: 'a force along touching surfaces that resists sliding' },
      { term: 'coefficient of friction', means: 'the number μ relating friction to the normal force, set by the two surfaces' },
      { term: 'normal force', means: 'the push of a surface on a body, perpendicular to the surface' },
      { term: 'centroid', means: 'the average position of an area; the center of gravity of a uniform plate' },
      { term: 'center of gravity', means: 'the point where a body’s whole weight can be taken to act' },
      { term: 'distributed load', means: 'a load spread along a length or area, such as snow or water' },
    ],
    homework: {
      deed: 'Measure a real friction coefficient with a tilting board',
      how: 'Lean a smooth board against a stack of books to make a slope. Put a shoe, a book or a block on it and raise the slope slowly until it just slips. Measure the height and length of the board to find the angle (tan θ = height ÷ base, if you measure along the floor). Repeat for a second object. Write down μs for each.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 400 N force acts at 30° above the positive x axis. What is its vertical component?',
    replies: ['346 N', '200 N', '400 N', '231 N'],
    right: 1,
    why: 'Fy = F sin θ = 400 × sin 30° = 400 × 0.5 = 200 N. The horizontal part is 400 cos 30° = 346 N.',
  },
  {
    ask: 'Which support gives exactly ONE unknown reaction force in two dimensions?',
    replies: [
      'A roller on a smooth surface',
      'A pin',
      'A fixed (built-in) support',
      'A rigid weld to a wall',
    ],
    right: 0,
    why: 'A roller resists motion only perpendicular to its surface: one force. A pin gives two components, and a fixed support gives two forces and a moment.',
  },
  {
    ask: 'A free-body diagram of a ladder leaning on a wall should NOT include which of these?',
    replies: [
      'The ladder’s weight at its center',
      'The wall’s push on the ladder',
      'The floor’s push and friction on the ladder',
      'The ladder’s push on the wall',
    ],
    right: 3,
    why: 'Only forces ON the body belong in its diagram. The ladder’s push on the wall acts on the wall, so it belongs on the wall’s diagram, not the ladder’s.',
  },
  {
    ask: 'A 600 N sign hangs from two equal cables, each 30° above the horizontal. What is the tension in each cable?',
    replies: ['300 N', '600 N', '1,039 N', '1,200 N'],
    right: 1,
    why: 'ΣFy: 2T sin 30° = 600, so 2T(0.5) = 600 and T = 600 N. Each cable carries the whole weight because sin 30° is one half.',
  },
  {
    ask: 'A 5 m beam has a pin at A (left) and a roller at B (right). A 10 kN load is 2 m from A. What is the reaction at A?',
    replies: ['4 kN', '5 kN', '10 kN', '6 kN'],
    right: 3,
    why: 'ΣM about A: B(5) = 10(2), so B = 4 kN. Then A = 10 − 4 = 6 kN. The support nearer the load carries more.',
  },
  {
    ask: 'A statically determinate truss has 7 joints and 3 reaction components. How many bars does it have?',
    replies: ['11', '14', '10', '17'],
    right: 0,
    why: 'Use m + r = 2j. With j = 7: m + 3 = 14, so m = 11. Each joint gives two equations, 14 in all, for 11 bar forces and 3 reactions.',
  },
  {
    ask: 'Assuming all bars in tension, a joint analysis gives a bar force of −5 kN. What does that mean?',
    replies: [
      'The bar carries 5 kN in tension',
      'The bar is in compression with a force of 5 kN',
      'The bar carries no force',
      'You made an error and must start again',
    ],
    right: 1,
    why: 'Positive means tension, as assumed, and negative means the opposite: compression. The size of the force is 5 kN either way.',
  },
  {
    ask: 'A truss joint has only two bars, not in a line, and no load or support at the joint. What can you say about those bars?',
    replies: [
      'They carry equal tension',
      'They carry equal compression',
      'They must be in compression and tension',
      'Both are zero-force members',
    ],
    right: 3,
    why: 'With no load, the two forces would have to cancel, but two bars not in a line cannot cancel each other. So both forces must be zero.',
  },
  {
    ask: 'A block slips on a board when the board is tilted to 25°. About what is the coefficient of static friction?',
    replies: ['0.25', '0.90', '0.47', '0.42'],
    right: 2,
    why: 'At slipping, μs = tan θ = tan 25° = 0.466, about 0.47. The block’s weight does not matter.',
  },
  {
    ask: 'A triangular load rises from 0 to 12 kN/m over 3 m. What is the equivalent force, and where does it act measured from the big end?',
    replies: [
      '36 kN, at 1.5 m from the big end',
      '12 kN, at 1 m from the big end',
      '18 kN, at 1 m from the big end',
      '18 kN, at 2 m from the big end',
    ],
    right: 2,
    why: 'Area = ½ × 12 × 3 = 18 kN. A triangle’s centroid is one third of the length from its big end, which is 1 m.',
  },
];
