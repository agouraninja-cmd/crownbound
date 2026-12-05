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
      { say: 'Can statics solve a truss? Count. Each joint gives 2 equations. With m bars, r reactions and j joints, m + r = 2j (and a stable shape) is determinate.' },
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
          why: 'The support’s 6 kN up must be canceled by a downward force from the bar. This bar rises away from the joint, so it can push down on it only in compression. That agrees with the sign: negative.',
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
            'At joint A, ΣFy = 0: the 6 kN reaction up must be canceled by AD’s vertical part, 0.8 × F_AD.',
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr201-5',
    title: 'Overhangs, angled loads and negative reactions',
    minutes: 13,
    goals: [
      'Solve a beam that overhangs a support and read a negative reaction',
      'Use only the right component of an angled load in each equation',
      'Catch the common slips with a second moment check',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. This unit is practice: harder beams, bigger trusses, and the habit of checking your own work before anyone else does.',
        board: {
          title: 'Practice: harder beams',
          lines: [
            'Overhangs: a load beyond a support',
            'A reaction can come out negative',
            'Angled loads: use the right component',
            'Always check with a second moment point',
          ],
        },
      },
      { say: 'You already know the routine: free-body diagram, moments about a point where unknowns cross, forces for the rest. Today we push it on three new cases.' },
      { say: 'Count the unknowns before you start. A pin and a roller give three, and three equations are waiting. Count first, then compute.' },
      {
        say: 'First an overhang. The beam runs past its second support, and the load hangs out beyond it. Watch what happens to the pin.',
        board: {
          title: 'Overhanging beam',
          lines: [
            'Beam 6 m: pin at A (x = 0), roller at B (x = 4 m)',
            '8 kN load down at the free end, x = 6 m',
            'ΣM about A: B(4) − 8(6) = 0, so B = 12 kN up',
            'ΣFy: A + 12 − 8 = 0, so A = −4 kN',
            'Check about B: 4(4) − 8(2) = 16 − 16 = 0 ✓',
          ],
        },
      },
      { say: 'A is negative. We guessed it points up, and the answer says it points down 4 kN. The pin is holding the end of the beam DOWN, like a hold-down bolt.' },
      {
        check: {
          ask: 'You assumed a reaction points up and your answer is −3 kN. What do you do?',
          replies: [
            'Throw the work away and start again',
            'Keep the number and say the reaction points down, 3 kN',
            'Change the answer to +3 kN up',
            'Decide the beam cannot be in equilibrium',
          ],
          right: 1,
          why: 'The sign only says the real direction is opposite to the one you drew. A negative answer is a correct answer. Flip the arrow and keep the size.',
        },
      },
      { say: 'This is physical. A load far out past a support levers the other end upward, and something must hold it down. Real overhangs need an anchor there.' },
      { say: 'The longer the overhang, the bigger the reaction at the near support, and the harder the far support has to pull down. Reach costs force.' },
      {
        say: 'Now an angled load. Only the vertical part pushes the beam down and makes a moment. The horizontal part has to be carried by the pin.',
        board: {
          title: 'Angled load on a beam',
          lines: [
            '4 m beam, pin A, roller B. 10 kN at midspan, 60° down',
            'Fy = 10 sin 60° = 8.66 kN down',
            'Fx = 10 cos 60° = 5 kN, toward B',
            'ΣM about A: B(4) = 8.66(2), so B = 4.33 kN',
            'ΣFx: Ax = −5 kN. The roller cannot resist sideways',
          ],
        },
      },
      {
        check: {
          ask: 'The same beam carries a 10 kN midspan load at 60° below horizontal. What does the roller at B feel from the horizontal part?',
          replies: [
            'Half of it, 2.5 kN',
            'Nothing: a roller gives no horizontal force',
            'All of it, 5 kN',
            'It depends on the roller’s size',
          ],
          right: 1,
          why: 'A roller only pushes perpendicular to its surface, here straight up. The pin takes all the sideways load. That is why a beam needs one pin, and the other support is a roller.',
        },
      },
      {
        say: 'Three slips catch people again and again. Write them on your card and run your eye down it every time you finish a beam.',
        board: {
          title: 'Three common slips',
          lines: [
            'Using the full slanted force in a moment equation',
            'Measuring a distance along the beam to the wrong point',
            'Forgetting the horizontal part, so Ax is missing',
            'A second moment point catches all three',
          ],
        },
      },
      { say: 'The second moment point is independent of the first, so a slip shows up as a clash. Use a different point each time.' },
      { say: 'Let us see an overhang in the lab. Come to the demonstration table. A light stick sits on two scales and hangs out past the second one.' },
      {
        lab: {
          title: 'A stick with an overhang',
          at: 0,
          intro: 'Come to the table. A light meter stick is clamped to a scale at 0 and rests on another at 0.6 m. Its right end hangs out to 1.0 m.',
          steps: [
            { do: 'Zero both scales with the bare stick in place', see: 'Both read 0.0 N. The stick’s own weight is zeroed out, so the scales show only what we hang from it.' },
            { do: 'Hang 10 N at the very end, 1.0 m out', see: 'The right scale reads 16.7 N. The left reads −6.7 N: the stick tries to lift off, and the clamp pulls it down.' },
            {
              do: 'Move the weight to 0.8 m and predict the right scale',
              ask: 'The right scale is at 0.6 m. What does it read with 10 N at 0.8 m?',
              replies: ['13.3 N', '8.0 N', '10.0 N'],
              right: 0,
              why: 'ΣM about the left scale: B(0.6) = 10(0.8), so B = 13.3 N. The left scale reads 10 − 13.3 = −3.3 N, still pulled down.',
            },
            {
              do: 'Slide the weight directly over the right scale, 0.6 m',
              ask: 'What does the left scale read now?',
              replies: ['10 N', '0 N', '−10 N'],
              right: 1,
              why: 'B(0.6) = 10(0.6), so B = 10 N and A = 0. The load sits right over its support. Beyond that point the left reaction turns negative.',
            },
          ],
          record: 'In your own words: why does the left scale go negative when the load moves past the right support?',
          after: 'A negative reading is physics, not a mistake. It is exactly what a hold-down bolt has to resist.',
        },
      },
      { pause: 'Questions? Overhangs and signs confuse people for a while. Ask if you want another one drawn out before you try your own.' },
      {
        solve: {
          title: 'The roller under an overhang',
          prompt: 'A 5 m beam has a pin at A, its left end, and a roller at B, 3 m from A. A 6 kN load pushes down at the free right end. What is the reaction at B?',
          answer: 10,
          unit: 'kN',
          hints: [
            'Take moments about A so the pin drops out. The load is 5 m from A and B is 3 m from A.',
            'B(3) − 6(5) = 0.',
          ],
          solution: 'ΣM about A: B(3) − 6(5) = 0, so B = 30 / 3 = 10 kN up. ΣFy: A + 10 − 6 = 0, so A = −4 kN: the pin must hold the beam down.',
          after: '10 kN up at B and 4 kN down at A. The numbers are bigger than the load itself, which is what overhangs do.',
        },
      },
      {
        solve: {
          title: 'The pin’s sideways force',
          prompt: 'A 4 m beam has a pin at A and a roller at B on its right end. A 10 kN force acts at midspan, pointing down and toward B at 30° below horizontal. What is the size of the horizontal reaction at the pin, in kN?',
          answer: 8.66,
          tolerance: 0.05,
          unit: 'kN',
          hints: [
            'The roller gives no horizontal force, so the pin takes all of the sideways load.',
            'Fx = 10 cos 30°.',
          ],
          solution: 'The horizontal part of the load is 10 cos 30° = 8.66 kN toward B. The roller gives none, so ΣFx = 0 requires Ax = 8.66 kN pointing back toward A.',
          after: '8.66 kN of sideways force, all on the pin. A common thing to forget.',
        },
      },
      {
        explain: {
          ask: 'Explain why a beam’s reaction can come out negative and what that means.',
          look: ['negative', 'direction', 'opposite', 'assumed', 'sign'],
          model: 'The sign only tells you the real direction is opposite to the one you assumed. A negative answer is correct, and you flip the arrow and keep the size. For an overhang it means a support has to hold the beam down.',
        },
      },
      { say: 'Next time: a ladder, the classic problem where friction and two supports meet in one body.' },
    ],
    recap: [
      'Assume a direction, solve, and trust the sign: a negative reaction simply points the other way, and in an overhang it means a hold-down.',
      'A load past a support levers the far end up, so the far support may have to pull down.',
      'In an angled load, only the vertical part enters the vertical force and moment equations. A pin must carry the horizontal part.',
      'Check every beam with moments about a second point.',
    ],
    words: [
      { term: 'overhang', means: 'the part of a beam that extends past a support' },
      { term: 'hold-down', means: 'a support that pulls a beam down to stop it lifting' },
      { term: 'sign convention', means: 'the agreement for which direction counts as positive' },
      { term: 'line of action', means: 'the straight line along which a force acts' },
      { term: 'second-point check', means: 'taking moments about another point to prove the answers' },
    ],
    homework: {
      deed: 'Predict how many coins tip a ruler hanging over a table edge',
      how: '1. Put a 30 cm ruler on a table with 12 cm sticking out over the edge. 2. Weigh the ruler and one coin on a kitchen scale (a U.S. nickel is 5 g). Put a stack of 10 coins on the table end, 3 cm from the end of the ruler. 3. With moments about the table edge, counting the ruler’s own weight at its middle, predict how many coins on the very tip (at 12 cm) will tip it. 4. Add coins to the tip one at a time until it tips. 5. Write your prediction, the result and one sentence on any difference.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr201-6',
    title: 'The ladder problem: friction meets equilibrium',
    minutes: 13,
    goals: [
      'Draw the free-body diagram of a ladder on a floor and a smooth wall',
      'Find the friction a ladder needs and compare it with the floor’s limit',
      'Explain why climbing, and a flatter angle, make a ladder more likely to slip',
    ],
    steps: [
      {
        say: 'A ladder is statics in one object: a weight, a wall, a floor and friction. Today you solve it and learn why the four-to-one rule exists.',
        board: {
          title: 'Ladder: floor, wall and friction',
          lines: [
            'Weight at the ladder’s center',
            'Smooth wall: one force, straight out',
            'Floor: normal force up, friction along the floor',
            'Slips when friction needed passes μs N',
          ],
        },
      },
      { say: 'Draw it first. The ladder alone. Its weight at the middle, the wall pushing straight out, and the floor pushing up with friction holding the foot in.' },
      {
        say: 'A 5 m ladder: foot 3 m from the wall, top 4 m up. It weighs 200 N and nobody is on it. Take moments about the foot, where the floor’s forces cross.',
        board: {
          title: 'Empty ladder, 3 out and 4 up',
          lines: [
            'ΣFy: floor push N = 200 N',
            'ΣM about the foot: Nw(4) = 200(1.5), so Nw = 75 N',
            'ΣFx: friction F = Nw = 75 N',
            'Needed: μs ≥ F / N = 75 / 200 = 0.375',
            'A floor with μs below 0.375 lets it slide',
          ],
        },
      },
      {
        check: {
          ask: 'Why take moments about the foot of the ladder in this problem?',
          replies: [
            'The floor’s two forces pass through the foot, so they drop out',
            'The foot is the heaviest part of a ladder',
            'It is the only point that gives a moment',
            'The wall’s force passes through it',
          ],
          right: 0,
          why: 'The floor’s push and friction both act at the foot, so they have no moment about it. Only the wall’s force and the weight remain, and the wall’s force is the one we want.',
        },
      },
      { say: 'Now a person climbs. Put a 700 N climber at the top. His weight acts 3 m from the foot, much farther out than the ladder’s own weight.' },
      {
        check: {
          ask: 'As a person climbs higher, what happens to the friction the floor must supply?',
          replies: [
            'It stays the same, because the ladder is the same',
            'It gets smaller, because the person is closer to the wall',
            'It increases, because the weight acts farther from the foot',
            'It becomes zero at the top',
          ],
          right: 2,
          why: 'Higher up means more horizontal distance from the foot, so the weight has a bigger moment and the wall pushes harder. The floor’s friction must match that push, so it rises.',
        },
      },
      {
        say: 'Let us compare two angles with an empty ladder. A shortcut: friction needed is the weight times the run divided by twice the height.',
        board: {
          title: 'Why four to one',
          lines: [
            'Ladder alone: μs needed = run ÷ (2 × height)',
            '3 out, 4 up: 3 / 8 = 0.375',
            '1 out, 4 up (the four-to-one rule): 1 / 8 = 0.125',
            'A steep ladder needs little friction',
            'Too steep and it can tip back: 4 to 1 balances both',
          ],
        },
      },
      {
        check: {
          ask: 'An empty ladder has its foot 2 m from the wall and its top 6 m up. About what floor μs does it need, using run ÷ (2 × height)?',
          replies: ['0.17', '0.33', '0.67', '0.50'],
          right: 0,
          why: 'μs = 2 / (2 × 6) = 2 / 12 = 0.167, about 0.17. Add a person and it goes up, which is why you set a ladder steeper than the minimum.',
        },
      },
      { say: 'Real ladders add rubber feet, a level spot, and a duty rating on the label: the most a person plus tools may weigh. Respect it. Statics only says why.' },
      { say: 'Our wall is assumed smooth. A rough wall adds friction and helps, so that assumption is safe. Say your assumptions out loud when you present.' },
      {
        say: 'Read the result against the limit, not against the weight. Friction needed is compared with μs N, and the ladder holds only while it stays under.',
        board: {
          title: 'Reading the result',
          lines: [
            'Compare the friction needed with μs N',
            'Needed < μs N: it holds. Needed = μs N: about to slip',
            'Wet, dust or polish lower μs, so keep a margin',
            'Never set a ladder at the limit of the numbers',
          ],
        },
      },
      { say: 'Friction is not a fixed number. It takes whatever value holds the ladder, up to its limit. That is the unit-one idea, put to work.' },
      { say: 'Notice the weight cancels in the shortcut: for an empty ladder only its shape matters, the run and the height. A heavy ladder is no more slippery.' },
      { say: 'Come to the demonstration table. We have a model ladder: a light rod leaning on a glass wall, with a rubber foot we can swap.' },
      {
        lab: {
          title: 'A model ladder against glass',
          at: 0,
          intro: 'Come to the table. A rod leans on a pane of glass. The glass is so smooth that the wall can only push straight out.',
          steps: [
            { do: 'Lean the rod at a steep angle against the glass', see: 'It stands by itself. The glass pushes out, and friction at the floor pulls the foot in, which holds it.' },
            {
              do: 'Slide the foot out a little at a time',
              ask: 'What happens as the rod gets flatter?',
              replies: [
                'At some angle it slips, because the friction needed passes the floor’s limit',
                'It never slips',
                'It slips first when it is steep',
              ],
              right: 0,
              why: 'Friction needed grows with run ÷ (2 × height). At some flat angle it exceeds μs, and the foot slides away from the wall.',
            },
            { do: 'Hang a weight near the top and try the same angle', see: 'The rod now slips at an angle where the empty rod stood fine. A load near the top needs more friction from the floor.' },
            {
              do: 'Put a rubber pad under the foot',
              ask: 'What did the rubber change?',
              replies: [
                'It raised μs, so a flatter rod can stand',
                'It made the wall push harder',
                'It made the rod lighter',
              ],
              right: 0,
              why: 'The load and angle are the same, so the friction needed is unchanged. The rubber raised the limit μs N, so the same rod no longer slips.',
            },
          ],
          record: 'In your own words: what made the rod slip, and what stopped it?',
          after: 'Friction needed against friction available: every slipping problem is that comparison.',
        },
      },
      { pause: 'Questions? The ladder pulls together free-body diagrams, moments, forces and friction. Ask which step felt shakiest.' },
      {
        solve: {
          title: 'Friction with a climber halfway up',
          prompt: 'Our 5 m ladder weighs 200 N, foot 3 m from the wall, top 4 m up. A 600 N climber stands at the middle. What friction force does the floor need to supply?',
          answer: 300,
          unit: 'N',
          hints: [
            'The ladder and the climber both act 1.5 m from the foot horizontally, so they add up to 800 N there.',
            'Nw(4) = 800(1.5), then F = Nw.',
          ],
          solution: 'Both weights act 1.5 m horizontally from the foot: total 800 N. ΣM about the foot: Nw(4) = 800(1.5) = 1,200, so Nw = 300 N. ΣFx: F = Nw = 300 N. The normal force is 800 N, so μs must be at least 0.375.',
          after: '300 N. Notice the ratio is still 0.375, because the climber stood at the same place as the ladder’s weight.',
        },
      },
      {
        solve: {
          title: 'A climber at the top of a four-to-one ladder',
          prompt: 'A ladder weighing 200 N has its foot 1 m from the wall and its top 4 m up. A 600 N climber stands at the very top. What is the least μs the floor needs?',
          answer: 0.219,
          tolerance: 0.002,
          hints: [
            'The ladder’s weight acts 0.5 m from the foot, the climber 1.0 m. The normal force is 800 N.',
            'Nw(4) = 200(0.5) + 600(1.0) = 700, so Nw = 175 N. Then μs = 175 / 800.',
          ],
          solution: 'Nw(4) = 200(0.5) + 600(1.0) = 700, so Nw = 175 N. Friction F = Nw = 175 N and N = 800 N. μs = 175 / 800 = 0.219.',
          after: '0.22. The same climber at the top of the 3-out, 4-up ladder would need about 0.66. Steeper takes pressure off the floor.',
        },
      },
      {
        explain: {
          ask: 'Explain why a ladder needs more floor friction when someone climbs higher.',
          look: ['higher', 'moment', 'wall', 'friction', 'weight'],
          model: 'Higher up, the person’s weight acts farther horizontally from the foot, so its moment about the foot is bigger. The wall has to push harder to balance it, and floor friction must equal that push.',
        },
      },
      { say: 'Next, trusses again, on a bigger frame. You will find the forces two ways and use each to check the other.' },
    ],
    recap: [
      'Take moments about the foot of a ladder, so the floor’s two forces drop out and the wall’s push comes out directly.',
      'Friction needed equals the wall’s push, and the ladder slips if that exceeds μs N.',
      'A person higher up adds a bigger moment, so the wall pushes harder and more floor friction is needed.',
      'A steeper ladder needs less friction. Four to one is steep enough to hold and not so steep it tips back.',
    ],
    words: [
      { term: 'smooth surface', means: 'a surface assumed to give no friction, only a perpendicular push' },
      { term: 'horizontal run', means: 'how far the foot of a ladder stands from the wall' },
      { term: 'four-to-one rule', means: 'setting a ladder’s foot one unit out for every four units of height' },
      { term: 'duty rating', means: 'the most weight, person and tools, that a ladder is made to carry' },
      { term: 'friction demand', means: 'the friction force needed to keep something from slipping' },
    ],
    homework: {
      deed: 'Find where a pole slips against a wall and estimate the floor’s μs',
      how: '1. Take a plain straight pole, such as a curtain rod or wooden dowel, and stand it on a smooth floor against a wall. 2. Slide the foot out slowly until it slips, with your hand ready to catch it. Measure the foot’s distance from the wall (run) and the height where it touches the wall. 3. Estimate μs ≈ run ÷ (2 × height). A rough wall helps hold the pole, so your number will read a little high. 4. Repeat three times, then once with a towel under the foot. 5. Keep a table of your trials. Never climb a ladder for this.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr201-7',
    title: 'A bigger truss, checked two ways',
    minutes: 14,
    goals: [
      'Solve a five-joint truss by joints and confirm one bar by sections',
      'Use symmetry and counting to check a truss answer',
      'Spot a frame with too few bars',
    ],
    steps: [
      {
        say: 'A bigger truss: seven bars, five joints. Solve it by joints, then confirm one bar by sections. Two methods that agree is the best check there is.',
        board: {
          title: 'Practice: a five-joint truss',
          lines: [
            'Pin at A, roller at C. 16 kN down at B',
            'Count first: bars + reactions = 2 × joints',
            'Joints from the end, then confirm by sections',
            'Symmetry gives answers for free',
          ],
        },
      },
      {
        say: 'Here is the shape: a flat top, a flat bottom, and slanted bars joining them. Coordinates in meters.',
        board: {
          title: 'The truss',
          lines: [
            'A (0,0)   B (4,0)   C (8,0)   D (2,3)   E (6,3)',
            'Bars: AB, BC, DE, AD, DB, BE, EC (7 bars)',
            'Count: m + r = 7 + 3 = 10 = 2j, with j = 5 ✓',
            'Symmetric about B, so A = C = 8 kN',
          ],
        },
      },
      { say: 'Counting first is a habit. If the count is wrong, there is no point solving. Here 7 plus 3 equals 10, which is two per joint, so statics can do it.' },
      { say: 'Before you reach for the calculator, guess. The load is at the middle of the bottom, so the top chord will push and the bottom chord will pull.' },
      {
        say: 'Start at A: only two bars meet there, and the reaction is known. AD rises 3 over a run of 2, length 3.606.',
        board: {
          title: 'Joint A',
          lines: [
            'sin θ = 3 / 3.606 = 0.832,  cos θ = 2 / 3.606 = 0.555',
            'ΣFy at A: 8 + F_AD (0.832) = 0, so F_AD = −9.62 kN (C)',
            'ΣFx: F_AB + (−9.62)(0.555) = 0, so F_AB = +5.33 kN (T)',
          ],
        },
      },
      {
        check: {
          ask: 'After joint A, which joint can you solve next?',
          replies: [
            'Joint B, because it carries the load',
            'Joint D, since AD is known and only DE and DB remain',
            'Joint E, since it is far from the load',
            'Any joint; the order never matters',
          ],
          right: 1,
          why: 'You can solve a joint only when it has two unknowns. D has bars DA (now known), DE and DB. B has bars BD, BE and BC unknown, which is three, so it must wait.',
        },
      },
      {
        say: 'Joint D has no load and no support. Assume all bars pull, away from the joint. The two slanted bars must cancel each other vertically.',
        board: {
          title: 'Joint D',
          lines: [
            'ΣFy: same slope both sides, so F_DB = −F_DA = +9.62 kN (T)',
            'ΣFx: slanted bars push D sideways: 2(0.555)(9.62) = 10.67 kN',
            'DE must cancel that: F_DE = −10.67 kN (C)',
          ],
        },
      },
      {
        check: {
          ask: 'By symmetry, what is the force in end diagonal EC?',
          replies: [
            '9.62 kN, compression',
            '9.62 kN, tension',
            '5.33 kN, tension',
            '10.67 kN, compression',
          ],
          right: 0,
          why: 'The truss and its load are mirror images about B, so EC matches AD: 9.62 kN in compression. Symmetry saves you from solving the whole right side again.',
        },
      },
      {
        say: 'Now confirm DE a different way. Cut through DE, DB and AB, keep the left piece, and take moments about B, where DB and AB cross.',
        board: {
          title: 'Check DE by a section',
          lines: [
            '8 kN up at A, 4 m left of B: clockwise, −32 kN·m',
            'F_DE (assumed tension) acts 3 m above B: −3 F_DE',
            '−32 − 3 F_DE = 0, so F_DE = −10.67 kN',
            'Same as the joints answer: compression ✓',
          ],
        },
      },
      {
        say: 'Three checks before you trust a truss. Reactions add up to the load. A symmetric truss gives symmetric forces. And a second method agrees.',
        board: {
          title: 'Checks before you trust it',
          lines: [
            'Vertical reactions add up to the applied load',
            'Symmetric truss and load: mirrored forces',
            'Check one bar by sections, or a joint you skipped',
            'Does the sign make sense? Top bars push, bottom pull',
          ],
        },
      },
      {
        check: {
          ask: 'At a joint, three bars meet. Two lie in one straight line and the third slants away. No load or support is there. What does the slanted bar carry?',
          replies: ['Half the force of the others', 'All of the force of the others', 'It cannot be told', 'Zero'],
          right: 3,
          why: 'The slanted bar is the only force with a sideways part, and nothing else can cancel it. So it must be zero. The two straight bars carry equal force to each other.',
        },
      },
      { say: 'Notice that DB came out in tension while AD is in compression. In this truss the end diagonals push and the inner diagonals pull.' },
      { say: 'Joint B is your free check: with every bar known, its two equations must come to zero. If they do not, a slip is hiding upstream.' },
      { say: 'Let us read a real truss against your numbers. Come to the loaded truss; Jonah has rigged it like the one on the board, with the load at B.' },
      {
        lab: {
          title: 'Gauges against your numbers',
          at: 1,
          intro: 'Come to the truss. Jonah has set it up like the one on the board, with equal bars, and the load hung from the middle of the bottom chord.',
          steps: [
            { do: 'Hang the load at the middle joint of the bottom chord', see: 'The top chord reads shortening and the bottom chord reads stretch. The end diagonals shorten, and the two inner diagonals stretch.' },
            {
              do: 'Compare the top chord with the bottom chord',
              ask: 'Our numbers say the top carries 10.67 kN and the bottom 5.33 kN. What do equal bars show?',
              replies: [
                'The top bar’s strain is about twice the bottom bar’s',
                'Equal strains in both',
                'The bottom bar shows more strain',
              ],
              right: 0,
              why: 'With equal bars, strain follows force. 10.67 is twice 5.33, so the top gauge shows about twice the shortening. Small differences come from real joints not being perfect pins.',
            },
            { do: 'Remove bar BE and watch', see: 'The right side drops and the load swings down at once. Six bars are not enough to hold five joints.' },
            {
              do: 'Count the bars that are left',
              ask: 'With BE gone, what is m + r compared with 2j?',
              replies: ['9, which is less than 10', '10, so it is fine', '12, so it has spare bars'],
              right: 0,
              why: '6 bars + 3 reactions = 9, short of the 10 equations the joints give. With too few bars the frame is a mechanism: it can move, so it is not a structure.',
            },
          ],
          record: 'In your own words: how does counting bars warn you before you do any calculation?',
          after: 'The count tells you whether the truss stands. The forces tell you how hard each bar works.',
        },
      },
      { pause: 'Questions? If you were unsure which joint to start at, ask. The rule is simple: two unknowns at most.' },
      {
        solve: {
          title: 'End diagonal under a heavier load',
          prompt: 'Same truss shape, but now the load at B is 24 kN, so each reaction is 12 kN. What is the size of the force in bar AD, in kN?',
          answer: 14.42,
          tolerance: 0.05,
          accept: ['-14.42'],
          unit: 'kN',
          hints: [
            'At joint A, ΣFy = 0: the 12 kN reaction is balanced by AD’s vertical part.',
            '12 + 0.832 F_AD = 0.',
          ],
          solution: 'ΣFy at A: 12 + 0.832 F_AD = 0, so F_AD = −12 / 0.832 = −14.42 kN. The size is 14.42 kN, in compression. Forces here are proportional to the load: 24 is 1.5 times 16, and 9.62 × 1.5 = 14.43.',
          after: '14.4 kN. Double-check against the first case: bar forces scale with the load.',
        },
      },
      {
        solve: {
          title: 'The top chord by a section',
          prompt: 'Same 24 kN load at B, reactions 12 kN. Cut through DE, DB and AB, keep the left piece, take moments about B. What is the size of the force in DE, in kN?',
          answer: 16,
          accept: ['-16'],
          unit: 'kN',
          hints: [
            'The 12 kN reaction is 4 m to the left of B. DE acts 3 m above B.',
            '12(4) = 3 × F_DE.',
          ],
          solution: 'About B: the reaction gives 12 × 4 = 48 kN·m one way, and DE balances it with 3 × F_DE. F_DE = 48 / 3 = 16 kN, in compression.',
          after: '16 kN in compression. Again it is the top chord working hardest.',
        },
      },
      {
        explain: {
          ask: 'Explain two ways to check a truss answer without redoing the whole problem.',
          look: ['symmetry', 'second', 'method', 'reactions', 'sections'],
          model: 'Check that the reactions add up to the load and that a symmetric truss gives mirrored forces. Then confirm one bar by a different method, such as a section when you used joints. If two methods agree, the answer is very likely right.',
        },
      },
      { say: 'Next we practice with loads that spread, and the habit of checking your own work.' },
    ],
    recap: [
      'Count first: bars plus reactions must equal two times the joints, or statics cannot solve it.',
      'Solve joints with at most two unknown bars, starting from a support. Use symmetry to skip half the work.',
      'Confirm one bar by a section, taking moments where two cut bars cross. Agreement between methods is the best check.',
      'Too few bars makes a mechanism. Bar forces scale in proportion to the load.',
    ],
    words: [
      { term: 'chord', means: 'a top or bottom bar of a truss that runs the whole length' },
      { term: 'web member', means: 'a bar between the chords, usually a diagonal or an upright' },
      { term: 'symmetry', means: 'when one half mirrors the other, so the forces mirror too' },
      { term: 'mechanism', means: 'a frame with too few bars, which moves instead of holding' },
    ],
    homework: {
      deed: 'Count and sketch a real truss from a photo or the sidewalk',
      how: '1. Find a truss: a bridge, a gas-station canopy, a crane, an electric pylon, or a photo of one online. Stay on the ground and out of traffic. 2. Draw it as joints and straight bars, and label the joints. 3. Count joints (j), bars (m) and supports (r) and test m + r = 2j. 4. Mark which chord is on top, and guess which bars are in tension and which in compression. 5. Keep the photo, the sketch and a two-line note.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr201-8',
    title: 'Spread loads and checking your own work',
    minutes: 13,
    goals: [
      'Replace a uniform or trapezoidal load by forces at their centroids',
      'Find the reactions of a beam with spread and point loads',
      'Use three checks to catch an error in a beam solution',
    ],
    steps: [
      {
        say: 'Real loads are rarely points: books on a shelf, snow on a roof. Today you solve beams with spread loads and learn to catch your own mistakes.',
        board: {
          title: 'Spread loads on beams',
          lines: [
            'Replace each spread load by one force',
            'Force = area under the load; at its centroid',
            'Then solve exactly as before',
            'Check three ways before you trust it',
          ],
        },
      },
      {
        say: 'A 6 m beam, pin at A, roller at B. A 3 kN/m load covers the first 4 m from A. A 6 kN point load sits 5 m from A. Replace the spread load first.',
        board: {
          title: 'Beam with a spread load and a point load',
          lines: [
            'Beam 6 m: pin at A (x = 0), roller at B (x = 6)',
            '3 kN/m over 0 to 4 m is 12 kN, acting at x = 2',
            'Point load: 6 kN at x = 5',
            'ΣM about A: B(6) = 12(2) + 6(5) = 54, so B = 9 kN',
            'ΣFy: A = 18 − 9 = 9 kN. Check: 9(6) = 12(4) + 6(1) ✓',
          ],
        },
      },
      { say: 'Watch the units. A load in kN per meter, times a length in meters, gives kN. Mixing the two up is the most common slip in this topic.' },
      { say: 'Before the first equation, redraw the beam with only the equivalent forces on it. The spread load is gone from the picture; its force is what you use.' },
      { say: 'The equivalent force is for finding reactions only. Inside the beam the load is still spread, and that matters later, in Mechanics of Materials.' },
      {
        check: {
          ask: 'A 2 kN/m uniform load covers 5 m of a beam. What is its equivalent force and where does it act, measured from where the load starts?',
          replies: [
            '2 kN at 2.5 m',
            '10 kN at 5 m',
            '10 kN at 2.5 m',
            '5 kN at 2.5 m',
          ],
          right: 2,
          why: 'Force = 2 × 5 = 10 kN. A uniform load acts at its middle, 2.5 m from where it starts. Per meter times meters leaves kN.',
        },
      },
      {
        say: 'Some loads are neither uniform nor a triangle. A trapezoid is a rectangle plus a triangle. Split it, find each force and centroid, and combine.',
        board: {
          title: 'Trapezoid load, 2 to 6 kN/m over 4 m',
          lines: [
            'Rectangle: 2 × 4 = 8 kN, at 2 m from the small end',
            'Triangle (rises 0 to 4): ½ × 4 × 4 = 8 kN',
            'Triangle acts 2/3 of 4 m = 2.67 m from its zero end',
            'Total 16 kN at (8×2 + 8×2.67) / 16 = 2.33 m',
            'Past the middle, toward the heavy end',
          ],
        },
      },
      {
        check: {
          ask: 'A load rises from 3 kN/m at one end to 9 kN/m at the other over 4 m. What is its total force?',
          replies: ['18 kN', '24 kN', '36 kN', '12 kN'],
          right: 1,
          why: 'The average intensity is (3 + 9) / 2 = 6 kN/m. Times 4 m gives 24 kN, the area of the trapezoid. As a check, rectangle 12 plus triangle 12 is 24.',
        },
      },
      {
        say: 'Now the habit that makes you an engineer rather than a calculator. After every solution, run these checks. They take two minutes and save the job.',
        board: {
          title: 'Checking beam answers',
          lines: [
            'Units: kN/m × m = kN. Moments in kN·m',
            'Reactions add up to the total load',
            'Moments about a second point sum to zero',
            'More reaction at the support nearer the heavier load',
            'A negative reaction: re-read the supports and sign',
          ],
        },
      },
      {
        say: 'A student on the beam above divided by 4 instead of 6: B = 54 / 4 = 13.5 kN. The sum check passes, because A became 4.5. Watch the second point.',
        board: {
          title: 'A slip the sum check misses',
          lines: [
            'Wrong: B = 54 / 4 = 13.5 kN, then A = 18 − 13.5 = 4.5 kN',
            'Sum check: 13.5 + 4.5 = 18 ✓ (passes!)',
            'Moments about B: 4.5(6) = 27, but the loads give 54',
            '27 ≠ 54, so something is wrong',
          ],
        },
      },
      { say: 'The sum check alone is not enough, because A is computed from B. The second moment point is independent, so it catches what the sum cannot.' },
      { say: 'One more habit: say the answer in words. A and B are both 9 kN under an 18 kN load whose center is at 3 m. That balance makes sense.' },
      { say: 'A quick sense check: a reaction bigger than the whole load is a flag, unless the beam overhangs. If it is not, go back and look for the slip.' },
      { pause: 'Questions? If the trapezoid split felt slow, practice once with the numbers changed. It becomes quick.' },
      {
        solve: {
          title: 'A load on half the span',
          prompt: 'An 8 m beam has a pin at A on its left end and a roller at B on its right end. A uniform 5 kN/m load covers only the right half, from 4 m to 8 m. What is the reaction at B?',
          answer: 15,
          unit: 'kN',
          hints: [
            'The load is 5 × 4 = 20 kN. It acts at the middle of its own 4 m, which is x = 6 m from A.',
            'Moments about A: B(8) = 20(6).',
          ],
          solution: 'Equivalent force: 5 × 4 = 20 kN at x = 6 m. ΣM about A: B(8) = 20(6) = 120, so B = 15 kN. Then A = 20 − 15 = 5 kN. The support nearer the load carries more.',
          after: '15 kN at B and 5 kN at A. The load sits closer to B, so B carries three times as much.',
        },
      },
      {
        solve: {
          title: 'Where a trapezoid load acts',
          prompt: 'A load runs from 2 kN/m at the left end to 6 kN/m at the right end over 4 m. How far from the left end does its equivalent force act, in meters?',
          answer: 2.33,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Split it: a 2 kN/m rectangle (8 kN at 2 m) and a triangle rising 0 to 4 kN/m (8 kN at 2.67 m).',
            '(8 × 2 + 8 × 2.667) / 16.',
          ],
          solution: 'Rectangle: 8 kN at 2 m. Triangle: 8 kN at two thirds of 4 m = 2.667 m from the small end. Moment sum: 8(2) + 8(2.667) = 37.33. Divide by the total force of 16 kN: 2.33 m.',
          after: '2.33 m from the small end, a little past the middle because the load is heavier at the far end.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three checks you will run on every beam or truss answer from now on.',
          example: 'Units and sums first. Then moments about a second point. Then ask whether the biggest reaction is under the heaviest load.',
        },
      },
      { say: 'That completes practice. Next we leave the classroom and see how engineers use these skills at work, starting with a real request from a client.' },
    ],
    recap: [
      'A spread load equals the area under its diagram and acts at the centroid; kN/m times meters is kN.',
      'Split a trapezoid into a rectangle and a triangle, then combine forces and positions.',
      'Solve with moments about one support, then forces for the other.',
      'Check units, the sum of reactions and a second moment point, because the sum alone can miss a slip.',
    ],
    words: [
      { term: 'uniform load', means: 'a load with the same intensity along its whole length' },
      { term: 'triangular load', means: 'a load that rises from zero to a peak along its length' },
      { term: 'trapezoidal load', means: 'a load whose intensity rises or falls between two nonzero values' },
      { term: 'equivalent force', means: 'the single force that has the same effect as a spread load' },
      { term: 'independent check', means: 'a check that uses a different equation from the one that produced the answer' },
    ],
    homework: {
      deed: 'Predict and measure the two supports of a plank carrying books',
      how: '1. Lay a board or plank across two bathroom scales set 1 m apart, and zero them with the board on. 2. Put a row of books along the left half and one heavy book 80 cm from the left scale. 3. Weigh the books on the scales beforehand to know their weights, and measure where each acts. 4. Predict each scale’s reading using moments about the left scale. 5. Read the scales. Check with moments about the other scale. Keep your prediction table.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr201-9',
    title: 'On the job: a shop sign and its cables',
    minutes: 13,
    goals: [
      'Turn a client’s request into a free-body diagram and a cable tension',
      'Choose hardware by its working load limit, with a margin',
      'Report the result and its limits in a short message to the client',
    ],
    steps: [
      {
        say: 'Now the work itself. A baker, Dana, wants to hang a 30 kg sign from a beam over her door on two cables. She asks you: is it safe, and what do I buy?',
        board: {
          title: 'On the job: a sign request',
          lines: [
            'Client: bakery sign, 30 kg, two cables',
            'Your job: loads, a check, a parts list',
            'Tell her the result in plain words',
            'Know what you cannot decide alone',
          ],
        },
      },
      { say: 'The first move is questions, not math. What does it really weigh, frame and lights included? What holds it up? Is it over a public sidewalk? Windy?' },
      {
        say: 'Say the answers are: 30 kg in all, two points on a steel beam, cables each at 45° to the horizontal. Now it is the sign problem from unit one.',
        board: {
          title: 'The sign: loads in the cables',
          lines: [
            'Weight W = 30 × 9.81 = 294 N',
            'Two cables, each 45° above horizontal',
            'ΣFy: 2T sin 45° = 294',
            'T = 294 / 1.414 = 208 N in each cable',
            'More than half the weight, as before',
          ],
        },
      },
      {
        check: {
          ask: 'A 20 kg sign hangs from two equal cables, each at 30° above the horizontal. What is the tension in each cable?',
          replies: ['98 N', '196 N', '340 N', '392 N'],
          right: 1,
          why: 'W = 20 × 9.81 = 196 N. ΣFy: 2T sin 30° = 196, and sin 30° = 0.5, so T = 196 N. Each flat cable carries the whole weight.',
        },
      },
      { say: 'Engineers always ask what if one part fails. If one cable lets go, the other must hold the whole sign: 294 divided by sin 45° is about 416 N.' },
      {
        say: 'Hardware is chosen by a number printed or stamped on it: the working load limit. It is set far below the load that breaks the part.',
        board: {
          title: 'Choosing the hardware',
          lines: [
            'Working load limit (WLL): the most it should carry in use',
            'The maker sets WLL well below the breaking load',
            'Compare the design load with the WLL, never the break load',
            'Design load here: 2 × 208 = 416 N (wind, bumps, one cable out)',
            'Every part counts: cable, clamps, hooks, anchors',
          ],
        },
      },
      {
        check: {
          ask: 'A shackle is marked WLL 500 N and its catalog says it breaks at 2,500 N. The design load is 416 N. Which number do you compare?',
          replies: [
            'The 500 N working load limit',
            'The 2,500 N break load',
            'The average of the two',
            'Neither: use the shackle’s weight',
          ],
          right: 0,
          why: 'The WLL already includes the maker’s safety factor. Comparing with the break load would use up the margin, and that is how overloads happen. 500 is above 416, so it passes.',
        },
      },
      { say: 'A chain is as strong as its weakest link. List every link: cable, end fittings, shackles, the screws or bolts into the beam, and the beam itself.' },
      { say: 'Write the list on the sheet with a rating beside each link. The smallest rating sets what the whole sign may safely carry, whatever the rest can hold.' },
      { say: 'The beam is the part you may not know. Ask who checked it, or who can. If the load goes into wood or masonry, the maker’s data rates the fixing.' },
      { say: 'Keep units honest. A rating in kilograms is a mass: multiply by 9.81 before you compare it with a force in newtons.' },
      { say: 'Know when to stop. A sign over a public sidewalk usually needs a permit and a licensed designer. In the U.S., ask the city. Say so; do not guess.' },
      {
        say: 'Last, tell Dana. Put the result first, then your basis, then what you need from her. Short sentences. No jargon she has to look up.',
        board: {
          title: 'The message to Dana',
          lines: [
            'Subject: Sign mounting check',
            'Sign 294 N on two cables at 45°: 208 N each; 416 N if one fails',
            'Buy cable, clamps and hooks rated 416 N or more',
            'Before hanging: have the beam checked, and ask the city',
            'I can send the one-page sheet with my numbers',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the message give the 416 N figure and not just the 208 N?',
          replies: [
            'So she buys parts that survive one cable failing, not just normal use',
            'Because 416 is a bigger number and sounds safer',
            'To make the cost estimate bigger',
            'Because cables always carry double',
          ],
          right: 0,
          why: 'Design for the case where something goes wrong. If only 208 N were quoted, parts bought to that rating would fail the moment a single cable did.',
        },
      },
      { pause: 'Questions? Notice how little new math there was. The new part is asking, assuming, listing the weak links and saying where your authority ends.' },
      {
        solve: {
          title: 'Another sign, another cable',
          prompt: 'A 40 kg sign hangs from two equal cables, each at 45° above the horizontal. Use g = 9.81. What is the tension in each cable, in newtons?',
          answer: 277.5,
          tolerance: 0.5,
          unit: 'N',
          hints: [
            'W = 40 × 9.81 = 392.4 N. Both cables share it, each lifting T sin 45°.',
            '2T(0.7071) = 392.4.',
          ],
          solution: 'W = 40 × 9.81 = 392.4 N. ΣFy: 2T sin 45° = 392.4, so T = 392.4 / 1.4142 = 277.5 N in each cable.',
          after: '277 N each. If it were hung at 30°, each would carry the whole 392 N instead. Flatter means more tension.',
        },
      },
      {
        solve: {
          title: 'The rating to ask for',
          prompt: 'The 40 kg sign’s fittings must have a working load limit of at least twice the tension in one cable. What minimum WLL, in newtons, do you ask for?',
          answer: 555,
          tolerance: 1,
          unit: 'N',
          hints: [
            'Use the tension from the last problem, 277.5 N.',
            '2 × 277.5.',
          ],
          solution: 'Twice the cable tension: 2 × 277.5 = 555 N. This also equals the load on one cable if the other fails: 392.4 / sin 45° = 555 N.',
          after: '555 N. At 45° the two reasons happen to give the same number: a 2× margin and one cable failing. At other angles they differ, so check both.',
        },
      },
      {
        explain: {
          ask: 'Explain why hardware is chosen by its working load limit and not its break load.',
          look: ['working', 'limit', 'break', 'safety', 'margin'],
          model: 'The working load limit already has the maker’s safety margin built in. Comparing your load with the break load would spend that margin, so an ordinary overload could break the part. Choose parts whose WLL is above your design load.',
        },
      },
      { say: 'Next, a roof. Same skills, different client: where do the loads on a roof truss come from?' },
    ],
    recap: [
      'Start a job with questions, then draw the free-body diagram and find the force in each support.',
      'Choose hardware by its working load limit, compared with a design load that allows for wind, bumps and one part failing.',
      'List every link in the load path; the weakest one decides.',
      'Report the result first, then the basis, then what you need. Say plainly what must be checked by someone else.',
    ],
    words: [
      { term: 'working load limit', means: 'the most a part should carry in use, set by its maker below the breaking load' },
      { term: 'safety factor', means: 'how many times the breaking load exceeds the load allowed in use' },
      { term: 'design load', means: 'the load a structure is checked against, including allowances for the unexpected' },
      { term: 'load path', means: 'the chain of parts that carries a load down to the ground' },
      { term: 'redundancy', means: 'a spare path, so the failure of one part does not drop the load' },
    ],
    homework: {
      deed: 'Check a hanging object at home and write the reply message',
      how: '1. Pick something already hanging from two supports in your home, such as a picture on two wires or a plant on two chains. Do not hang anything new or climb for this. 2. Weigh it, if it is light enough to lift easily, by holding it on a bathroom scale and subtracting your own weight. 3. Measure the angle of each support from horizontal with a phone level app, or by rise over run. 4. Compute the tension in each support and the load if one let go. 5. Read the rated load on the hook or its package and write a five-line message to the owner: result, basis, what to check.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr201-10',
    title: 'On the job: loads on a roof truss',
    minutes: 14,
    goals: [
      'Name the kinds of load on a roof and where site values come from',
      'Turn a pressure into a load on one truss using its spacing',
      'Find a truss’s support reactions from the combined load',
    ],
    steps: [
      {
        say: 'A homeowner, Ravi, wants a roof on a workshop 6 m wide. Before any bar force, you must know what loads reach one truss. That is today’s job.',
        board: {
          title: 'On the job: loads on a roof truss',
          lines: [
            'Client: a 6 m wide workshop roof',
            'Kinds of load: dead, live, snow, wind',
            'Pressure on the roof becomes a load on one truss',
            'Then reactions, then the bars: unit one',
          ],
        },
      },
      {
        say: 'Four kinds of load matter. Dead load is the structure’s own weight. Live is people and things that come and go. Snow and wind are the weather.',
        board: {
          title: 'Kinds of load',
          lines: [
            'Dead: the roof’s own weight, always there',
            'Live: workers and things that come and go',
            'Snow: from the ground snow load for the site',
            'Wind: pushes and sucks, set by the code and site',
            'Site values come from the local building department',
          ],
        },
      },
      { say: 'You never guess a snow load. In the U.S. the building code points to a standard, ASCE 7, and the building department gives the number for the site.' },
      {
        check: {
          ask: 'The rafters, boards and shingles of a roof are which kind of load on the truss?',
          replies: ['Dead load', 'Live load', 'Snow load', 'Wind load'],
          right: 0,
          why: 'It is the weight of the structure itself and is always present. Dead loads are the easiest to compute, because you can add up the materials.',
        },
      },
      { say: 'Loads come as a pressure over the roof, in kilopascals, where one kPa is one kN per square meter. A truss only carries the strip of roof next to it.' },
      { say: 'Check the units as you go: kN per square meter times meters of width gives kN per meter, a line load. Then times the span gives kN.' },
      {
        say: 'Say the trusses are 0.6 m apart. Each carries a strip 0.6 m wide, the tributary width. Dead plus snow is 0.5 + 1.2 kPa, given for the site.',
        board: {
          title: 'From pressure to a truss load',
          lines: [
            'Dead 0.5 kPa + snow 1.2 kPa = 1.7 kPa',
            'Tributary width = truss spacing = 0.6 m',
            'w = 1.7 kPa × 0.6 m = 1.02 kN/m',
            'Span 6 m: total = 1.02 × 6 = 6.12 kN',
            'Each support: 6.12 / 2 = 3.06 kN',
          ],
        },
      },
      { say: 'Snow is counted on the horizontal plan area, so use the span, not the rafter length. Here we take the dead load on plan area too, a simple choice.' },
      {
        check: {
          ask: 'The same roof is rebuilt with trusses 1.2 m apart instead of 0.6 m. What happens to the load on each truss?',
          replies: [
            'It doubles, because each carries a strip twice as wide',
            'It stays the same, since the roof is the same',
            'It halves, because there are fewer trusses',
            'It drops to a quarter',
          ],
          right: 0,
          why: 'Each truss carries half the distance to its neighbors on each side, so twice the spacing means twice the strip and twice the load. Wider spacing means stronger trusses.',
        },
      },
      { say: 'Building codes also list combinations. For this roof one case is dead plus snow. Another is dead alone. You design for whichever is worse.' },
      {
        say: 'To find bar forces, the load goes to the top joints and the truss is solved by joints and sections, as in unit one. Only the loads are new.',
        board: {
          title: 'From roof to bars',
          lines: [
            'Pressure × spacing: load per meter on one truss',
            'Share it out to the top joints by panel width',
            'Reactions from the whole truss: ΣM and ΣFy',
            'Bars by joints and sections, then check',
            'Worst case: dead + snow, and dead alone',
          ],
        },
      },
      { say: 'Safety note. The truss maker designs roof trusses and stamps the drawings. Never cut, notch or drill a chord or web, or stack heavy things on one.' },
      { say: 'Let us see how a spread load behaves. Come to the loaded truss: Jonah has a bag of sand for each joint along the top.' },
      {
        lab: {
          title: 'Spreading a load over the joints',
          at: 1,
          intro: 'Come to the truss. Jonah hangs sandbags along the top joints and compares the gauges with the single weight we used before.',
          steps: [
            { do: 'Spread the total weight along the top joints', see: 'The chord gauges read about half what they did with the same total hung at one midspan joint. Loads near the supports travel straight down into them.' },
            {
              do: 'Compare the bending at midspan for the two cases',
              ask: 'With the same total weight, spread over the span versus at midspan, what is the midspan moment?',
              replies: [
                'About half as big when spread out',
                'The same',
                'Twice as big when spread out',
              ],
              right: 0,
              why: 'A point load P at midspan gives PL/4. A spread load of the same total gives PL/8. Spreading a load is easier on a structure.',
            },
            { do: 'Add a second identical set of sandbags', see: 'Every gauge reads about twice what it did. Forces in a truss are in proportion to the load, as long as it stays elastic.' },
            {
              do: 'Predict the readings for three times the original load',
              ask: 'What will the gauges read at triple the original sandbags?',
              replies: ['Three times the first readings', 'Nine times', 'The same as with two sets'],
              right: 0,
              why: 'Bar forces are proportional to the load, so triple the load gives triple the force. This is why engineers solve for a unit load and scale it.',
            },
          ],
          record: 'In your own words: what does a truss’s load depend on, in terms of spacing and span?',
          after: 'Proportional: that one fact will save you a lot of arithmetic, and it is the core of the project in unit four.',
        },
      },
      { pause: 'Questions? The chain is pressure, width, line load, total, reactions. Ask about any link that felt rushed.' },
      {
        solve: {
          title: 'A heavier roof, closer trusses',
          prompt: 'A roof has dead load 0.4 kPa and snow load 1.5 kPa. Trusses are 0.8 m apart. What is the load per meter on one truss, in kN/m?',
          answer: 1.52,
          tolerance: 0.01,
          unit: 'kN/m',
          hints: [
            'Add the pressures first: 0.4 + 1.5.',
            'Multiply by the tributary width, 0.8 m.',
          ],
          solution: 'Pressure = 0.4 + 1.5 = 1.9 kPa. w = 1.9 × 0.8 = 1.52 kN per meter along the truss.',
          after: '1.52 kN/m. Now find what that does to the supports.',
        },
      },
      {
        solve: {
          title: 'The reaction at each support',
          prompt: 'That truss spans 5 m, with the load of 1.52 kN/m along its whole length. What is the vertical reaction at each of its two supports, in kN?',
          answer: 3.8,
          tolerance: 0.01,
          unit: 'kN',
          hints: [
            'Total load = w × span = 1.52 × 5.',
            'By symmetry each support takes half.',
          ],
          solution: 'Total = 1.52 × 5 = 7.6 kN. The load is symmetric, so each support carries half: 3.8 kN.',
          after: '3.8 kN at each end. With that you can start joint A, and the bars follow.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps from a roof’s pressures to the reaction at one truss support.',
          example: 'Add the dead and snow pressures, multiply by the truss spacing for a kN/m load, multiply by the span for the total, then halve it for each support.',
        },
      },
      { say: 'Next, how an engineer packages numbers like these so another person can check them.' },
    ],
    recap: [
      'Roof loads come in kinds: dead, live, snow and wind. The local building department and the code supply the site values.',
      'A truss carries a strip of roof as wide as its spacing, the tributary width: line load = pressure × spacing.',
      'Snow is counted on the horizontal plan area; design for the worst combination, such as dead plus snow.',
      'Bar forces are proportional to the load, and real roof trusses are never cut or altered.',
    ],
    words: [
      { term: 'dead load', means: 'the weight of the structure itself, always acting' },
      { term: 'live load', means: 'loads from people and things that come and go' },
      { term: 'snow load', means: 'the load from snow on a roof, taken from the site’s ground snow load' },
      { term: 'tributary width', means: 'the width of roof or floor that one truss or beam carries' },
      { term: 'load combination', means: 'a set of loads assumed to act together, as listed in the code' },
    ],
    homework: {
      deed: 'Estimate the load on one floor joist in your own home, on paper',
      how: '1. Measure the width of a room, the way the floor joists probably span, with a tape measure. Do not go into a crawl space or cut anything. 2. Assume joists 0.4 m apart (a common 16 inch spacing), a light floor dead load of 0.5 kPa and, in the U.S., a live load of about 1.9 kPa (40 psf), the U.S. code value for most living areas; bedrooms can be lower, but 40 is the safe side. 3. Work out the line load per joist, its total and the reaction at each end. 4. Write your assumptions in a list. 5. Add one sentence saying a real floor is checked by a licensed engineer.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr201-11',
    title: 'On the job: a calculation sheet someone can check',
    minutes: 13,
    goals: [
      'List what a calculation sheet must hold so a reviewer can follow it',
      'Build a spreadsheet for beam reactions with an independent check cell',
      'Avoid unit errors and test a sheet before you send it',
    ],
    steps: [
      {
        say: 'You work at a fabrication shop. Your manager, Lena, wants a beam’s reactions by Friday, in a form someone else can check. That is a calc sheet.',
        board: {
          title: 'On the job: the calculation sheet',
          lines: [
            'The answer is not enough: show how you got it',
            'A reviewer must be able to follow every step',
            'Spreadsheets save time and hide mistakes',
            'Check, test and then send',
          ],
        },
      },
      {
        say: 'A good sheet is plain. It says what the question is, shows the picture, lists assumptions, works the steps and states the answer with its check.',
        board: {
          title: 'What a calc sheet holds',
          lines: [
            'Title, date, your name and the question',
            'A sketch with dimensions and loads',
            'Assumptions and sources, each with units',
            'Steps: equation, numbers, answer',
            'A check, and the name of who reviewed it',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a calculation sheet list its assumptions?',
          replies: [
            'So a reviewer can see what the answer depends on and disagree',
            'To make the sheet longer',
            'Because the answer is guaranteed if you list them',
            'Assumptions are never used in real work',
          ],
          right: 0,
          why: 'Every answer rests on assumptions, such as weightless bars or a smooth wall. Naming them lets a reviewer judge them. A hidden assumption is where errors survive.',
        },
      },
      {
        say: 'In Excel or Google Sheets, put inputs in labeled cells and point formulas at them. Never type a number into a formula. Here is a beam from unit one.',
        board: {
          title: 'A beam sheet',
          lines: [
            'B1 span L (m): 6    B2 load P (kN): 12    B3 distance a (m): 2',
            'B5 = B2*B3/B1        reaction at far support: 4',
            'B6 = B2 − B5         reaction at near support: 8',
            'B7 = B6*B1 − B2*(B1−B3)    moments about far end: 0',
            'Label every cell with its unit',
          ],
        },
      },
      {
        check: {
          ask: 'A check cell computes A + B − P, and A was found as P − B. Why is it a weak check?',
          replies: [
            'It is always zero, even when B is wrong',
            'It uses too many cells',
            'It only works for beams longer than 6 m',
            'It cannot be zero',
          ],
          right: 0,
          why: 'If A is calculated as P − B, then A + B − P is zero by construction, whatever B is. A real check uses a different equation, like moments about the other end.',
        },
      },
      {
        say: 'Units trip careful people. In 1999 the Mars Climate Orbiter was lost: one team used pound-force seconds, the other newton-seconds.',
        board: {
          title: 'Units: the quiet killer',
          lines: [
            '1 kN = 1,000 N',
            '1 lbf = 4.448 N',
            'A mass of 1 kg weighs 9.81 N on Earth',
            '1 in = 25.4 mm',
            'Convert at the start, then work in one system',
          ],
        },
      },
      {
        check: {
          ask: 'A drawing lists a load of 500 lbf. What is it in newtons?',
          replies: ['112 N', '2,224 N', '500 N', '4,905 N'],
          right: 1,
          why: '500 × 4.448 = 2,224 N. The wrong answers come from dividing instead of multiplying, using 9.81 (which turns kilograms into newtons), or not converting.',
        },
      },
      { say: 'Test the sheet before you trust it. Put in a case you solved by hand and see that it matches. Then try an edge case: a load right over a support.' },
      { say: 'For the edge case, set a equal to L, the load right over the far support. The far reaction must equal the whole load and the near one must be zero.' },
      { say: 'Name your files so nobody opens the wrong one: beam-reactions_v2, with the date. Note what changed between versions, and keep the old one.' },
      {
        say: 'Last, the handoff. A short message with the result, how you checked, and what you assumed. Lena should not need to ask what the numbers mean.',
        board: {
          title: 'The handoff message to Lena',
          lines: [
            'Attached: beam-reactions_v1',
            '12 kN at 2 m on a 6 m span: 8 kN near, 4 kN far',
            'Checked by hand and by moments about the far end',
            'Assumed: simple supports, beam weight ignored',
            'Please review before it goes to the customer',
          ],
        },
      },
      { say: 'A reviewer finding something is not an insult. It is the process working. The best engineers ask for the check and thank whoever finds the slip.' },
      { say: 'One more tool: a hand calculation beside the sheet. Do the first case on paper, because a spreadsheet only repeats what you told it, right or wrong.' },
      { say: 'And keep a record of where each number came from: the drawing, the catalog, the customer’s email. A number with no source cannot be defended later.' },
      { pause: 'Questions? A sheet that is clear and tested is worth more at work than a clever one that nobody can follow.' },
      {
        solve: {
          title: 'Run the sheet on a new case',
          prompt: 'Your sheet has L = 6 m, P = 15 kN and a = 4 m, with B = P × a / L. What reaction B does it give, in kN?',
          answer: 10,
          unit: 'kN',
          hints: [
            'Multiply P by a first: 15 × 4.',
            'Then divide by L.',
          ],
          solution: 'B = P × a / L = 15 × 4 / 6 = 10 kN. Then A = 15 − 10 = 5 kN. Check: moments about B, 5 × 6 = 30, and 15 × (6 − 4) = 30 ✓.',
          after: '10 kN at the far end. The load is nearer B, so B carries more.',
        },
      },
      {
        solve: {
          title: 'Convert before you compute',
          prompt: 'A customer’s spec gives a load of 2,500 lbf. Using 1 lbf = 4.448 N, what is the load in kilonewtons?',
          answer: 11.12,
          tolerance: 0.02,
          unit: 'kN',
          hints: [
            'Multiply pounds-force by 4.448 to get newtons.',
            '2,500 × 4.448 = 11,120 N. Then divide by 1,000.',
          ],
          solution: '2,500 × 4.448 = 11,120 N. Divide by 1,000 to get kilonewtons: 11.12 kN.',
          after: '11.12 kN. Convert first, label the unit, then work in one system.',
        },
      },
      {
        explain: {
          ask: 'Explain how a check cell can fail to check anything, and how to fix it.',
          look: ['always', 'zero', 'independent', 'moment', 'different'],
          model: 'A check that is built from the same calculation is always zero, so it proves nothing. Fix it by using a different equation, such as moments about the other support, so a wrong answer cannot pass.',
        },
      },
      { say: 'Next, the hardest part of any job: what to do when the numbers say no and someone wants a yes.' },
    ],
    recap: [
      'A calculation sheet states the question, picture, assumptions, steps, answer and check, so a reviewer can follow it.',
      'In a spreadsheet use labeled input cells and formulas, never numbers typed into formulas, and a unit on every label.',
      'A check must be independent, such as moments about the other support, or it proves nothing.',
      'Convert units first, test a known case and an edge case, then send it with a short handoff message.',
    ],
    words: [
      { term: 'calculation sheet', means: 'a document that shows the question, assumptions, steps and check of an engineering calculation' },
      { term: 'assumption', means: 'something treated as true to make a problem solvable, which must be stated' },
      { term: 'input cell', means: 'a spreadsheet cell that holds a value other cells use in formulas' },
      { term: 'check cell', means: 'a cell that tests an answer with a different equation' },
      { term: 'edge case', means: 'an extreme input used to test that a calculation behaves sensibly' },
    ],
    homework: {
      deed: 'Build a beam-reaction spreadsheet with a real check cell',
      how: '1. Open Google Sheets or Excel, a free web version is fine. 2. Put span L, load P and distance a in labeled input cells with units. 3. Write formulas for the reactions at the near and far support. 4. Add a check cell using moments about the far end, not A + B − P. 5. Test two cases you solve by hand, one with the load at midspan and one with it right over the far support. 6. Save a screenshot of the sheet and the two results, with the name and date of the file.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr201-12',
    title: 'On the job: safety, codes and the engineer’s duty',
    minutes: 13,
    goals: [
      'Explain a factor of safety and what it does and does not cover',
      'Describe the engineer’s first duty and when a licensed engineer is needed',
      'Write a clear, factual message when the numbers say no',
    ],
    steps: [
      {
        say: 'Here is the hard case. A customer wants a lifting beam labeled for 2,000 kg. Your check says 1,400. Your manager says to label it 2,000 anyway.',
        board: {
          title: 'On the job: when the numbers say no',
          lines: [
            'The beam: your check says 1,400 kg safe',
            'The order: labeled for 2,000 kg',
            'The pressure: the customer is waiting',
            'What you do next is part of the job',
          ],
        },
      },
      {
        say: 'The first duty of an engineer is the safety of the public. Codes of ethics say it, and the law in many places says it too.',
        board: {
          title: 'The engineer’s duty',
          lines: [
            'Hold paramount the safety, health and welfare of the public',
            'In the U.S., a licensed engineer (PE) signs and seals',
            'Check your state board for what needs a PE',
            'Lifting gear and structures people use: never guess',
            'Keep a record: what you found, and who you told',
          ],
        },
      },
      {
        check: {
          ask: 'Your calculation shows the beam is safe for 1,400 kg and the manager wants it labeled 2,000 kg. What is the right first move?',
          replies: [
            'Put the number and your basis in writing, and say it cannot be labeled 2,000',
            'Label it 2,000, since he is the boss',
            'Say nothing and label it 1,400 yourself',
            'Assume the calculation is too careful and ignore it',
          ],
          right: 0,
          why: 'Facts first and in writing: it gives him a chance to correct the order or your math, and it records the warning. Silence or quiet workarounds protect nobody.',
        },
      },
      {
        say: 'You will hear about the factor of safety. It is a ratio, and it is not a cushion for mistakes. It covers what you cannot know exactly.',
        board: {
          title: 'Factor of safety',
          lines: [
            'FS = load that causes failure ÷ load allowed in use',
            'Example: fails at 24 kN, used at 6 kN: FS = 4',
            'It covers unknowns: the material, the load, the workmanship',
            'It does not cover a calculation mistake',
            'Codes and standards set the FS for each kind of use',
          ],
        },
      },
      {
        check: {
          ask: 'A hoist fails at 30 kN and is used at 6 kN. What is its factor of safety?',
          replies: ['0.2', '24', '5', '180'],
          right: 2,
          why: 'FS = 30 / 6 = 5. The wrong answers come from flipping the ratio, subtracting or multiplying. It fails at five times its use.',
        },
      },
      { say: 'Hard cases are real. In 1981 two walkways in a Kansas City hotel fell during a crowded party and killed 114 people. How they hung had been changed.' },
      { say: 'The connection was changed from the original design, and the change was not carefully re-checked. It put far more load on one connection than before.' },
      { say: 'The lesson for you is not blame. A changed detail is a new design, and it needs its own check. Ask: who checked the change, and how?' },
      { say: 'A plain question, asked in writing by anyone, could have started a re-check. Speaking up early is cheap. That habit is part of the job.' },
      { say: 'Lifting equipment has its own standards, such as the ASME B30 family, and is often tested by qualified people before use. Labels must tell the truth.' },
      { say: 'A safe label has a reason behind it: a calculation, a test, a standard. A number someone just wrote on the beam is a promise nobody has kept.' },
      { say: 'You may not be the one who decides. But you can always say what the numbers show, and ask for the decision to go to someone qualified.' },
      {
        say: 'So write the message. Facts, numbers, options. Not feelings, not blame. The manager should be able to forward it to the customer unchanged.',
        board: {
          title: 'The message to your manager',
          lines: [
            'Subject: Lifting beam LB-4: capacity',
            'My check: 1,400 kg limit. The order says 2,000 kg',
            'Basis: span, steel size and load path in the sheet',
            'Options: a deeper beam, a shorter span, or label 1,400 kg',
            'I cannot support a 2,000 kg label. Can we review it together?',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line works best for that message?',
          replies: [
            'I think the beam might possibly be a bit weak.',
            'You are wrong to ask me to do this.',
            'By my sheet the beam holds 1,400 kg, not 2,000. The sheet is attached.',
            'Never mind, I will sort it out myself.',
          ],
          right: 2,
          why: 'It leads with the fact and the number and points to the evidence. Vague, angry or silent messages leave the problem unsolved and give nobody anything to check.',
        },
      },
      { pause: 'Questions? This is the part of the course people remember years later. Ask anything, including how you would handle a boss who pushes back.' },
      {
        solve: {
          title: 'A factor of safety',
          prompt: 'A steel link breaks at 24 kN. In use the most it will carry is 6 kN. What is its factor of safety?',
          answer: 4,
          hints: [
            'Divide the failure load by the load in use.',
            '24 ÷ 6.',
          ],
          solution: 'FS = failure load ÷ allowed load = 24 / 6 = 4.',
          after: 'A factor of 4. It says how far from failure the link works in use.',
        },
      },
      {
        solve: {
          title: 'The allowed load',
          prompt: 'A cable breaks at 18 kN, and the plan calls for a factor of safety of 5. What load, in kN, may you allow it to carry in use?',
          answer: 3.6,
          tolerance: 0.01,
          unit: 'kN',
          hints: [
            'Allowed load = failure load ÷ factor of safety.',
            '18 ÷ 5.',
          ],
          solution: 'Allowed load = failure load ÷ FS = 18 / 5 = 3.6 kN.',
          after: '3.6 kN, one fifth of the break load. A much smaller number than the cable’s strength, on purpose.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what you would do and say if asked to approve something you had not been able to check.',
          example: 'I would say what I checked and what I could not, put it in writing, and ask for the check to be done by someone qualified before I approved it.',
        },
      },
      { say: 'You now have the skills and the habits. Next you will use them on a project of your own, to plan, build, test and show.' },
    ],
    recap: [
      'The engineer’s first duty is the safety of the public. In the U.S., a licensed PE signs and seals work, and your state board says what needs one.',
      'Factor of safety is failure load divided by allowed load. It covers unknowns, not calculation mistakes.',
      'A changed detail is a new design and needs its own check, a lesson from real collapses.',
      'When numbers say no, send a factual written message with the basis and options.',
    ],
    words: [
      { term: 'factor of safety', means: 'the failure load divided by the load allowed in use' },
      { term: 'Professional Engineer', means: 'a licensed engineer who may sign and seal engineering work in a state' },
      { term: 'code of ethics', means: 'a written set of duties that professionals agree to follow' },
      { term: 'proof test', means: 'a test that loads a part past its working load to show it is sound' },
      { term: 'load rating', means: 'the load a piece of equipment is marked as safe to carry' },
    ],
    homework: {
      deed: 'Read an engineering code of ethics and write a reply to the beam case',
      how: '1. Open the National Society of Professional Engineers code of ethics and read its fundamental canons, the short list at the start. 2. Write down the first canon in your own words. 3. Write the message you would send in the lifting-beam case: result first, then basis, then options, five lines at most. 4. Add one sentence saying who in your life could check a calculation you were not sure of. 5. Save the page.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr201-13',
    title: 'Project: plan a craft-stick truss',
    minutes: 14,
    goals: [
      'Write testable requirements for a small truss project',
      'Check that a truss shape is statically determinate and find its bar forces per unit load',
      'Write a safe test plan and a prediction before you build',
    ],
    steps: [
      {
        say: 'Now a project that is yours. Over four lessons you will design, predict, build and break a truss of craft sticks, and write up what happened.',
        board: {
          title: 'Your project: a craft-stick truss',
          lines: [
            'Build a truss from craft sticks and glue',
            'Predict its bar forces and where it fails',
            'Load it until it fails, and compare',
            'Report it on one page you can show',
            'Plan, build, test and improve, then show',
          ],
        },
      },
      { say: 'This is the whole engineering loop, the same one used on bridges: plan, predict, build, test, learn. It costs a few dollars and a weekend.' },
      {
        say: 'Start with requirements. A requirement is something you can test. Wishes like strong or neat are not requirements until you put a number on them.',
        board: {
          title: 'Requirements',
          lines: [
            'Span: 24 cm between two stacks of books',
            'Load: a bag hung from the middle of the bottom chord',
            'Materials: jumbo craft sticks, wood glue, string',
            'Goal: predict the failure load, then measure it',
            'Test plan written before anything is built',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a testable requirement?',
          replies: [
            'It should be strong',
            'It should look good',
            'It spans 24 cm and carries a 2 kg bag without breaking',
            'It should be well made',
          ],
          right: 2,
          why: 'Only the third has numbers you can measure: a span and a load. A reviewer can say yes or no after the test. The others are wishes.',
        },
      },
      {
        say: 'Use the shape you already solved in practice: five joints, seven bars. Scale it so the span is 24 cm and the height is 9 cm.',
        board: {
          title: 'The shape, in centimeters',
          lines: [
            'A (0,0)   B (12,0)   C (24,0)   D (6,9)   E (18,9)',
            'Bars: AB, BC, DE, AD, DB, BE, EC',
            'Count: m + r = 7 + 3 = 10 = 2j, with j = 5 ✓',
            'Lengths: 12 cm (AB, BC, DE); 10.8 cm (AD, DB, BE, EC)',
            'Rests at A and C; the load P hangs from B',
          ],
        },
      },
      {
        check: {
          ask: 'You glue an extra bar from D to C. Now there are 8 bars, 3 reactions and 5 joints. What does that do?',
          replies: [
            'Nothing: more bars are always better',
            'It makes the truss unstable',
            'It becomes statically indeterminate: 11 unknowns, only 10 equations',
            'It removes the reactions',
          ],
          right: 2,
          why: 'The joints give only 2j = 10 equations, and now there are 8 + 3 = 11 unknowns. The truss may still stand, but you cannot find its forces from statics alone.',
        },
      },
      {
        say: 'Same shape as before, so the same forces, just in terms of the load P. This is the unit load idea: solve once, scale to any weight.',
        board: {
          title: 'Bar forces for a load P at B',
          lines: [
            'Reactions: A = C = P / 2',
            'AB = BC = +P / 3  (tension)',
            'DE = −2P / 3  (compression)',
            'AD = EC = −0.60 P  (compression)',
            'DB = BE = +0.60 P  (tension)',
          ],
        },
      },
      { say: 'Check them against practice. With 16 kN you found 5.33, 10.67 and 9.62. Divide by 16 and you get a third, two thirds and 0.60. Same truss, scaled.' },
      { say: 'Build two identical trusses, joined by cross-ties of sticks. Each carries half the load, so every bar force above is halved, truss by truss.' },
      { say: 'The cross-ties matter. A lone flat truss tips sideways, and a long bar in compression bows out of its plane. Two tied trusses resist both.' },
      {
        say: 'Now the test plan, written before you build. It tells you how you will load the truss safely and what you will record.',
        board: {
          title: 'Test plan',
          lines: [
            'Hang a bag from a string loop at B, under both trusses',
            'Add known weights in small steps, weighing each step',
            'Wait 10 seconds after each step; watch every bar',
            'Record the total at the first crack or sag',
            'Eye protection on; soft landing below; hands clear',
          ],
        },
      },
      {
        check: {
          ask: 'Why add the weight in small known steps instead of pouring it all in?',
          replies: [
            'So you can stop at the first sign of failure and know the load at that moment',
            'So the test takes longer',
            'So the bag stays full',
            'It makes no difference to the result',
          ],
          right: 0,
          why: 'Small known steps let you record the exact load when something gives. One big pour tells you only that it failed, and it is less safe.',
        },
      },
      { say: 'Measure twice before you cut: every length on your plan is a promise the build must keep. Write them on the plan so you can check them at the table.' },
      { say: 'Before you build, commit to a guess. Which bar do you think fails first, and why? Write it down now, so the test can teach you something.' },
      {
        note: {
          prompt: 'In your own words: which bar or joint do you think fails first, and why?',
          example: 'I think the top chord DE fails first by bowing sideways, because it is the longest bar in compression and carries the biggest force.',
        },
      },
      { pause: 'Questions? Your plan should be clear enough that a friend could build the truss from it. Ask about anything you would have to guess.' },
      {
        solve: {
          title: 'The top chord’s share',
          prompt: 'A bag of 120 N hangs from B, shared by two identical trusses. Each truss carries 60 N. What is the compression in the top chord DE of one truss, using DE = 2/3 of the load on it, in newtons?',
          answer: 40,
          unit: 'N',
          hints: [
            'One truss carries 120 / 2 = 60 N.',
            'DE = (2/3) × 60.',
          ],
          solution: 'Each truss carries 60 N. DE = (2/3) × 60 = 40 N, in compression. The other truss does the same.',
          after: '40 N in each top chord, in compression. This is the bar to watch.',
        },
      },
      {
        solve: {
          title: 'The cut list',
          prompt: 'Joint A is at (0, 0) and joint D at (6, 9), in centimeters. How long must the diagonal bar AD be, between the joint centers, in centimeters?',
          answer: 10.82,
          tolerance: 0.02,
          unit: 'cm',
          hints: [
            'The bar is the hypotenuse of a right triangle with sides 6 and 9.',
            '√(6² + 9²) = √117.',
          ],
          solution: 'Length = √(6² + 9²) = √(36 + 81) = √117 = 10.82 cm. All four diagonals are this length, and the three chord bars are 12 cm.',
          after: '10.8 cm between joint centers. A cut list like this is what a shop works from. Cut each stick a little longer, so it overlaps the joint at both ends.',
        },
      },
      { say: 'Homework is the plan page itself. Next lesson, you build.' },
    ],
    recap: [
      'A good requirement can be tested: a span, a load and a measurement, not a wish.',
      'The five-joint, seven-bar shape satisfies m + r = 2j, so statics can find its bar forces, in terms of a unit load P.',
      'Per unit load P at B: bottom chords P/3 in tension, top chord 2P/3 in compression, diagonals 0.60 P, and two trusses halve each force.',
      'Write the test plan and a prediction before you build, and test with small, known steps.',
    ],
    words: [
      { term: 'requirement', means: 'a testable statement of what a design must do' },
      { term: 'unit load', means: 'a load of 1, or P, used to find forces that scale up to any real load' },
      { term: 'cross-tie', means: 'a bar joining two trusses side to side to keep them upright' },
      { term: 'test plan', means: 'a written plan for how a test will be run and recorded safely' },
      { term: 'prediction', means: 'a number or outcome stated before the test, to compare with the result' },
    ],
    homework: {
      deed: 'Write the plan page for your craft-stick truss project',
      how: '1. On one page, write your requirements: span 24 cm, load at the middle of the bottom chord, materials. 2. Sketch the truss full size or to scale, with joint labels and bar lengths. 3. Write the bar-force table in terms of the load P, then halved for two trusses. 4. List your materials and what you still need to buy: jumbo craft sticks, white wood glue, string, a small bag, and a kitchen scale (a library or a friend may lend one). 5. Write your test plan and a one-sentence prediction of what fails first.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr201-14',
    title: 'Project: build the truss and predict its failure',
    minutes: 14,
    goals: [
      'Build two matching trusses with bar centerlines meeting at the joints',
      'Calibrate a glued joint by testing and use the weakest result',
      'Turn the joint strength into a predicted failure load',
    ],
    steps: [
      {
        say: 'Today the plan becomes sticks and glue. Build the trusses, test a sample joint, and use it to predict the load at which your truss will fail.',
        board: {
          title: 'Build day',
          lines: [
            'Draw the truss full size on paper as a template',
            'Cut 14 bars, then cross-ties, to the cut list',
            'Glue each joint with a small overlapping patch',
            'Check each truss against the drawing before the glue dries',
            'Let the glue cure as its label says',
          ],
        },
      },
      { say: 'Safety first. Use strong scissors or ask for help cutting. Cut away from your body, wear eye protection, and keep glue off your skin and clothes.' },
      { say: 'Lay wax paper over the drawing so the glue does not stick to it. Build the two trusses side by side so they come out matching. Weigh each when dry.' },
      {
        say: 'A real truss assumes pins. Glue is not a pin: it passes some bending. To stay close, keep each joint small and aim the bars at one point.',
        board: {
          title: 'Joints that behave',
          lines: [
            'Center lines of all bars at a joint meet at one point',
            'Small overlap patches, not big blobs of glue',
            'Load only at the joints, never along a bar',
            'Straight bars: a bent stick is a weak stick',
          ],
        },
      },
      {
        check: {
          ask: 'Why should the center lines of the bars meet at a single point at each joint?',
          replies: [
            'So the forces pass through one point and cause no extra bending',
            'So the truss looks tidy',
            'So the glue uses less volume',
            'It makes the bars heavier',
          ],
          right: 0,
          why: 'If the lines miss each other, the forces are offset and bend the joint. The method of joints assumes they meet, so aiming them is how your build matches your math.',
        },
      },
      {
        say: 'Now calibrate. Your math gives bar forces. You need what a glued joint can hold. Test one, in tension, and let the result tell you.',
        board: {
          title: 'Calibrate the joint',
          lines: [
            'Glue two sticks end to end with a 2 cm overlap; cure',
            'Hang a bag from one stick, the other held fixed',
            'Add weight in steps until the joint lets go',
            'Test three joints; use the smallest',
            'Example: 40 N, 55 N, 48 N: use 40 N',
          ],
        },
      },
      {
        check: {
          ask: 'Three joints fail at 40 N, 55 N and 48 N. Which number do you use for your prediction?',
          replies: [
            '48 N, the average',
            '55 N, the strongest',
            '40 N, the weakest',
            'Any of them, it does not matter',
          ],
          right: 2,
          why: 'A truss fails at its weakest joint, and your three samples tell you how low that can be. Using the weakest is the careful choice, as with the weakest link of a chain.',
        },
      },
      {
        say: 'Now predict. Look for the bar with the biggest tension, because that is where a glued joint is asked for the most. It is DB and BE.',
        board: {
          title: 'Predict the failure load',
          lines: [
            'Biggest tension: DB and BE, 0.60 × P/2 = 0.30 P each',
            'A joint holds T, so P = T / 0.30',
            'Example: T = 40 N gives P = 133 N, about 13.6 kg',
            'DE takes P/3 in compression: P = 3 × a stick’s bow load',
            'Predict both; expect the smaller to happen',
          ],
        },
      },
      {
        check: {
          ask: 'Which bar carries the largest tension in this truss?',
          replies: [
            'The inner diagonals DB and BE',
            'The bottom chord AB',
            'The top chord DE',
            'The end diagonals AD and EC',
          ],
          right: 0,
          why: 'DB and BE each take 0.60 P, shared by two trusses, so 0.30 P each. Each truss’s bottom chord takes only P/6. The top chord and end diagonals are in compression.',
        },
      },
      { say: 'Compression is harder: thin bars bow first. Calibrate it: stand a 12 cm stick on a kitchen scale and press with a flat book until it bows. Eyewear on.' },
      { say: 'Each top chord carries P/3, so P = 3 × the force that bowed your stick. It is rough, since glued ends hold better. Predict both and keep the smaller.' },
      { say: 'Record everything: the date, the glue, each bar’s length, and the masses of both trusses and the cross-ties. The record is part of the project.' },
      { say: 'A word on glue: wood glue reaches full strength after hours, not minutes. Follow its label. Testing wet glue measures the glue, not your design.' },
      { say: 'If a joint is poor, rebuild it now. A truss that fails from a sloppy joint teaches you less than one that fails where the math said it would.' },
      { say: 'Hold each finished truss up to the light and sight along it. A twist or a sag now will show up as a mystery in the test.' },
      { pause: 'Questions? Building is slower than it looks. Ask about glue, cutting or the calibration test if you are unsure.' },
      {
        solve: {
          title: 'Predicted failure load',
          prompt: 'Your weakest tested joint holds 36 N. The most-loaded tension bars carry 0.30 P each. What is the predicted failure load P, in newtons?',
          answer: 120,
          tolerance: 1,
          unit: 'N',
          hints: [
            'The bar force is 0.30 P, and it must not exceed 36 N.',
            'P = 36 / 0.30.',
          ],
          solution: 'The joint can hold 36 N, and the bar carries 0.30 P. Setting 0.30 P = 36 gives P = 36 / 0.30 = 120 N.',
          after: '120 N is your prediction, if the joints are the weakest part and not the top chord.',
        },
      },
      {
        solve: {
          title: 'In kilograms',
          prompt: 'The predicted failure load is 120 N. What mass, in kilograms, is that weight, using g = 9.81 m/s²?',
          answer: 12.23,
          tolerance: 0.05,
          unit: 'kg',
          hints: [
            'Mass = weight divided by g.',
            '120 / 9.81.',
          ],
          solution: 'm = W / g = 120 / 9.81 = 12.23 kg. A bag of that mass is what you would hang to reach the predicted failure.',
          after: 'About 12 kg, a bag of rice or a few bottles of water. Add it in small steps, never all at once.',
        },
      },
      {
        explain: {
          ask: 'Explain why you use the weakest of three calibration joints and what the prediction means.',
          look: ['weakest', 'joint', 'failure', 'load', 'bar'],
          model: 'The truss fails at its weakest joint, so I use the lowest of the three tested joints. The bar forces tell me how much load on the truss puts that much force in the joint, which gives a predicted failure load.',
        },
      },
      { say: 'Next time you break it and see what really happens.' },
    ],
    recap: [
      'Aim bar center lines at one point per joint, keep patches small and straight, and match the build to the drawing.',
      'Test three glued joints in tension and use the weakest, because the weakest link decides.',
      'The biggest tension is in DB and BE at 0.30 P each, so P = joint strength ÷ 0.30; check the top chord for buckling too.',
      'Record masses, dates and lengths: they are part of your report.',
    ],
    words: [
      { term: 'template', means: 'a full-size drawing to build parts on, so they come out the same' },
      { term: 'gusset', means: 'a small patch or plate joining bars at a joint' },
      { term: 'calibration', means: 'testing a sample to find the real strength to use in a prediction' },
      { term: 'weakest link', means: 'the part that fails first, and so sets the strength of the whole' },
      { term: 'cure', means: 'the time glue needs to reach its full strength' },
    ],
    homework: {
      deed: 'Build your two trusses and test three sample joints',
      how: '1. Make a paper template of the truss from your plan page. 2. Cut the bars and glue two matching trusses, then the cross-ties, following the safety rules from class: eye protection, scissors cut away from you. 3. While the glue cures, make three overlap joints as samples and let them cure too. 4. Test each sample joint by hanging a bag, adding known weight in steps, and record where each lets go. 5. Test one loose 12 cm stick in compression: press down on it on a kitchen scale with a flat book until it bows, and note the highest reading. 6. Weigh both trusses. 7. Calculate two predictions, P = joint strength ÷ 0.30 and P = 3 × the bowing force, and write down the smaller one with a photo of the trusses.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr201-15',
    title: 'Project: test it, learn from it, improve it',
    minutes: 14,
    goals: [
      'Run a safe load test and record the result',
      'Compare the result with the prediction, and name how it failed',
      'Choose one improvement and say what it should do',
    ],
    steps: [
      {
        say: 'Test day. Here your prediction meets the truth. A good test is slow, careful and recorded, and a surprise is the most useful result you can get.',
        board: {
          title: 'Test day checklist',
          lines: [
            'Eye protection on; soft landing below; others back',
            'Rest it on two book stacks, 24 cm apart; check it is level',
            'Add known weight in small steps; wait 10 seconds',
            'Watch for bowing, cracks and creaks, and say what you see',
            'Stop at the first failure; record the total load',
          ],
        },
      },
      { say: 'The total load is the added weight plus the bag and the hook. Weigh the bag on your scale. To change kilograms to newtons, multiply by 9.81.' },
      {
        say: 'Compare the result to your prediction. The number that matters is the percent difference. It tells you how good your model was, not how good you are.',
        board: {
          title: 'Comparing prediction and result',
          lines: [
            'Percent difference = (measured − predicted) ÷ predicted × 100',
            'Predicted 120 N, measured 150 N: +25%',
            'Positive: stronger than predicted. Negative: weaker',
            'A miss is information. Find the reason',
          ],
        },
      },
      {
        check: {
          ask: 'You predicted 120 N and measured 90 N. What is the percent difference?',
          replies: ['−25%', '−33%', '+33%', '−30 N'],
          right: 0,
          why: '(90 − 120) ÷ 120 = −0.25, so −25%. The truss was weaker than predicted. The other numbers divide by the wrong value or are not percentages.',
        },
      },
      {
        say: 'Now name how it failed. The failure mode tells you what to fix. Look at the break and photograph it before you touch anything.',
        board: {
          title: 'What failed?',
          lines: [
            'Glue joint let go: weak joint or small overlap',
            'Compression bar bowed and snapped: buckling',
            'Bottom chord bent at the load: load off the joint',
            'Trusses leaned over: cross-ties too few',
            'Name it, then find which bar went first',
          ],
        },
      },
      {
        check: {
          ask: 'A long top bar bows sideways and snaps while every glue joint stays whole. Which failure is that?',
          replies: [
            'A weak glue joint',
            'Tension failure of the bottom chord',
            'Buckling of a compression bar',
            'A faulty scale',
          ],
          right: 2,
          why: 'Sideways bowing of a long bar in compression is buckling. It happens before the wood would crush. A shorter bar or a bar braced halfway resists it.',
        },
      },
      { say: 'Before the first weight goes on, say out loud what you expect to see and in what order. Then you will notice when the truss does something else.' },
      { say: 'Sources of error are normal. Joints are not pins. Wood varies from stick to stick. The bag may swing, and a step may be uneven. Name the biggest ones.' },
      { say: 'Strength-to-weight is the bragging number: the load held divided by the truss’s own weight. Jonah’s craft-stick truss held forty times its own.' },
      { say: 'A damaged truss is not the truss you predicted. Do not retest a cracked one and trust the number: build a new one, or call the first test the result.' },
      { say: 'Photograph every stage: the setup, the last good moment and the break. Those pictures go on your report and help you see what really broke.' },
      {
        say: 'Improve one thing at a time, and predict the effect first. With sticks left, build a revised truss. Without, write the redesign and what you expect.',
        board: {
          title: 'Improve one thing',
          lines: [
            'Pick the failure mode that happened first',
            'Change one thing: overlap, patch, bracing or bar length',
            'Predict how much the failure load should rise',
            'Retest, or write the prediction in your report',
          ],
        },
      },
      { say: 'Now the professional version of your test. Come to the testing machine, which pulls steel bars apart and draws a curve of force against stretch.' },
      {
        lab: {
          title: 'A bar on the testing machine',
          at: 2,
          intro: 'Come to the testing machine. It pulls a steel bar slowly while a screen draws force against stretch.',
          steps: [
            { do: 'Pull the steel bar slowly and watch the curve', see: 'The line climbs straight, bends over at the yield point, rises a bit more, then drops at the break. The bar thins at a neck before it lets go.' },
            { do: 'Release the load before it yields', see: 'The bar springs back to its original length. The stretch was elastic: nothing permanent happened.' },
            {
              do: 'Decide which number should limit the load in use',
              ask: 'The curve bends over at 20 kN and the bar breaks at 30 kN. Which should limit its load in use?',
              replies: [
                'A value well below 20 kN, before permanent stretch begins',
                '30 kN, since the bar holds that',
                'Exactly 20 kN',
                'Neither: use the bar’s weight',
              ],
              right: 0,
              why: 'Past yield, the bar stays stretched, and a structure that has deformed has already failed its job. Designs stay well under yield, with a factor of safety.',
            },
            {
              do: 'Compare a sudden snap with a slow stretch',
              ask: 'Which failure would you rather have in a real structure?',
              replies: [
                'One that sags and warns before it breaks',
                'One that snaps with no warning',
                'It makes no difference',
              ],
              right: 0,
              why: 'A structure that bends visibly gives people time to get out. Engineers prefer members that stretch or bend first and break last.',
            },
          ],
          record: 'In your own words: how did your truss fail, and what did the break tell you?',
          after: 'A test teaches most when you can name what failed and why.',
        },
      },
      { pause: 'Questions? If your truss failed differently from your prediction, tell me how. That is the most interesting case.' },
      {
        solve: {
          title: 'How far off?',
          prompt: 'You predicted 150 N and the truss held 180 N. What is the percent difference, as a plain number? (Positive means stronger than predicted.)',
          answer: 20,
          accept: ['+20', '20%'],
          hints: [
            'Percent difference = (measured − predicted) ÷ predicted × 100.',
            '(180 − 150) ÷ 150.',
          ],
          solution: '(180 − 150) ÷ 150 = 30 ÷ 150 = 0.20, so +20%. The truss was 20% stronger than the prediction.',
          after: '+20%. A good first model is often within a few tens of percent.',
        },
      },
      {
        solve: {
          title: 'Strength to weight',
          prompt: 'Your two trusses and cross-ties have a mass of 0.12 kg and held a total of 18 kg. How many times its own weight did the truss hold?',
          answer: 150,
          unit: 'times',
          hints: [
            'Divide the mass held by the truss’s own mass.',
            '18 ÷ 0.12.',
          ],
          solution: 'Ratio = 18 kg ÷ 0.12 kg = 150. The truss held 150 times its own weight.',
          after: '150 times its weight, a number worth putting in your report.',
        },
      },
      {
        note: {
          prompt: 'Write your test result in one sentence with the numbers, and the first thing you would change.',
          example: 'The truss held 150 N total against 120 N predicted, failing at the top chord by buckling. Next I would brace it halfway along.',
        },
      },
      { say: 'Next time you turn this into something you can show: one page, a résumé line, and a story you can tell.' },
    ],
    recap: [
      'Test safely: eye protection, a soft landing, known steps, and record the total load including the bag.',
      'Percent difference is (measured − predicted) ÷ predicted × 100. A miss is information, not failure.',
      'Name the failure mode: joint, buckling, bending or leaning. Then change one thing and predict its effect.',
      'Strength-to-weight is the load held divided by the structure’s own weight.',
    ],
    words: [
      { term: 'failure mode', means: 'the way something fails, such as a joint letting go or a bar buckling' },
      { term: 'percent difference', means: 'how far a result is from a prediction, as a percent of the prediction' },
      { term: 'strength-to-weight ratio', means: 'the load a structure holds divided by its own weight' },
      { term: 'yield point', means: 'the load past which a metal stays permanently stretched' },
      { term: 'ductile', means: 'able to stretch or bend a lot before breaking' },
    ],
    homework: {
      deed: 'Load test your truss safely and record what happened',
      how: '1. Set the trusses on two book stacks 24 cm apart over a soft surface, with eye protection on and others standing back. 2. Hang the bag from a string loop at the middle joint of the bottom chord and weigh it. 3. Add known weights in small steps, waiting 10 seconds each, and note every sound or bend. 4. Stop at the first failure, or at 20 kg if it still holds (keep feet and face clear of the bag), and record the total load, then photograph the break. 5. Compute the percent difference from your prediction and the strength-to-weight ratio. 6. Name the failure mode and write down one improvement.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr201-16',
    title: 'Project: write it up, show it, and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page report that a stranger can follow',
      'Turn the project into an honest résumé line and a short interview story',
      'Name what to study next and how to keep going',
    ],
    steps: [
      {
        say: 'Your truss is broken and the data is in. The last step is the one many people skip: making the work visible. One honest page can open a door.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, and a photo of the truss and of the break',
            'Goal and requirements, in two lines',
            'Design: sketch, bar-force table, prediction',
            'Test: what was loaded, what failed, the number',
            'Result: percent difference, the cause, one change',
          ],
        },
      },
      { say: 'Write for someone who was not there. Give numbers with units. State what failed, and what went wrong. A report that hides the miss is not trusted.' },
      { say: 'Claims should be ones you can defend. Say what your test showed, no more. One truss that held does not prove a design is safe for people.' },
      {
        check: {
          ask: 'Which sentence is a claim your test can defend?',
          replies: [
            'My truss is stronger than a real bridge',
            'It held 176 N total, 47% more than the 120 N I predicted',
            'This design will never fail',
            'The test proves the design is safe for people',
          ],
          right: 1,
          why: 'Only the second states what you measured against what you predicted. The others claim more than a single small test can show.',
        },
      },
      {
        say: 'For a résumé, one line. Start with a verb, say what you did and how, and end with a result. Use only your real numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Pattern: action + what you did + how + the result',
            'Designed and load-tested a 24 cm craft-stick truss',
            'Used the method of joints to predict failure at 120 N',
            'Measured 150 N; traced the miss to the glued joints',
            'Use only your own real numbers',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the best résumé bullet?',
          replies: [
            'Worked on a truss project',
            'Designed and load-tested a craft-stick truss; predicted 120 N, measured 150 N',
            'Built a truss and learned a lot',
            'Good at statics',
          ],
          right: 1,
          why: 'It names an action and a method and gives numbers an interviewer can ask about. The others are vague and give nothing to check.',
        },
      },
      { say: 'For a portfolio, keep the one-page report as a PDF with the photos and the sketch. A folder you can share, or a free site, is enough.' },
      { say: 'Keep the raw numbers too, in a table, in case someone asks. A reviewer who sees your data trusts the page more than one who sees only a summary.' },
      {
        say: 'In an interview you will be asked to tell about a project. A simple pattern is situation, task, action, result. Keep it to one minute.',
        board: {
          title: 'Tell it as a story',
          lines: [
            'Situation: a 24 cm gap, a bag of weight, a truss to plan',
            'Task: predict its failure load, then test it',
            'Action: statics, joint tests, a build, a safe test',
            'Result: predicted against measured, and what I changed',
            'Close: what I would try next',
          ],
        },
      },
      {
        check: {
          ask: 'Your truss held 25% more than you predicted. In an interview, how do you describe that gap?',
          replies: [
            'Say nothing about it',
            'Say the prediction was perfect',
            'Blame the sticks',
            'Say what likely caused it and what you learned',
          ],
          right: 3,
          why: 'Interviewers want to hear how you think. Naming a likely cause, such as a conservative joint test, and what you learned shows judgment. Hiding a miss does not.',
        },
      },
      { say: 'Practice it out loud, and record it on your phone. Plain words, one minute, the numbers, the miss. It sounds different aloud than in your head.' },
      {
        say: 'What to learn next: Mechanics of Materials asks whether a bar will break. Graphics teaches the drawings. Engineering economics covers cost and ethics.',
        board: {
          title: 'Statics you now own',
          lines: [
            'Free-body diagrams before any equation',
            'Reactions by moments, checked at a second point',
            'Truss bars by joints and sections',
            'Friction, centroids and spread loads',
            'Calc sheets, safety factors and honest reports',
          ],
        },
      },
      { say: 'Beyond class, join a student engineering club. In the U.S., many engineering students sit the Fundamentals of Engineering exam before they graduate.' },
      { say: 'And keep building. A second truss with a fix, a different shape, or a shorter span: each cycle of plan, predict, build, test makes you quicker.' },
      { pause: 'Questions? Tell me what you would try next, or what in the write-up you are unsure how to say.' },
      {
        solve: {
          title: 'Measured against predicted',
          prompt: 'You predicted 120 N and the truss held 150 N. The measured load is what percent of the predicted load?',
          answer: 125,
          accept: ['125%'],
          hints: [
            'Divide the measured load by the predicted load.',
            '150 ÷ 120 × 100.',
          ],
          solution: '150 ÷ 120 = 1.25, so the measured load was 125% of the prediction, which is 25% more than predicted.',
          after: '125%. Same fact as +25%, stated another way: choose the form a reader finds clearest.',
        },
      },
      {
        solve: {
          title: 'In kilograms for the report',
          prompt: 'Your report should give the measured 150 N as a mass too. What mass, in kilograms, weighs 150 N, using g = 9.81 m/s²?',
          answer: 15.29,
          tolerance: 0.05,
          unit: 'kg',
          hints: [
            'Mass = weight divided by g.',
            '150 / 9.81.',
          ],
          solution: 'm = W / g = 150 / 9.81 = 15.29 kg. Give both numbers: 150 N, about 15.3 kg.',
          after: 'About 15.3 kg. Many readers picture kilograms more easily than newtons.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would describe your truss project in a job interview.',
          look: ['predicted', 'tested', 'result', 'changed', 'statics'],
          model: 'I used statics to predict the bar forces and a failure load for a craft-stick truss, built and load-tested it, and compared the result with my prediction. I explained the difference and described what I would change next.',
        },
      },
      { say: 'That is Statics. You can draw, solve, check and explain how things stand still, and you have a project to show for it. Mechanics of Materials is next.' },
    ],
    recap: [
      'A one-page report holds a title and photo, the goal, the design and prediction, the test and the result with its cause.',
      'Claim only what your test showed, and report the miss with a likely cause.',
      'A résumé line is an action, a method and a real number; an interview story is situation, task, action, result.',
      'Next steps: Mechanics of Materials, graphics and drawings, a student club, and another build-and-test cycle.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, shown to employers or schools' },
      { term: 'one-page report', means: 'a short document that tells goal, design, test and result so a stranger can follow' },
      { term: 'résumé line', means: 'a one-sentence summary of what you did and its result' },
      { term: 'claim', means: 'a statement that a result shows something, which the evidence must support' },
      { term: 'situation, task, action, result', means: 'a four-part pattern for telling a story of your work' },
    ],
    homework: {
      deed: 'Finish the one-page report, a résumé line and a one-minute story',
      how: '1. Write the one-page report with the headings from class: title and photo, goal, design and prediction, test, result and cause. 2. Add the photo of the truss and the photo of the break. 3. Write one résumé line using only your real numbers. 4. Record a one-minute spoken story on your phone: situation, task, action, result, and what you would change. 5. Show the page to one person, such as a friend, a family member or a teacher, and ask what was unclear. Save the page and the recording.',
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
  {
    ask: 'A 6 m beam has a pin at A (left end) and a roller at B, 4 m from A. A 9 kN load pushes down at the free end, 6 m from A. What is the reaction at A?',
    replies: ['3 kN up', '9 kN up', '13.5 kN up', '4.5 kN down'],
    right: 3,
    why: 'ΣM about A: B(4) = 9(6), so B = 13.5 kN. Then A + 13.5 − 9 = 0, so A = −4.5 kN: the pin holds the beam down. A negative reaction points the other way.',
  },
  {
    ask: 'An empty ladder has its foot 2 m from a smooth wall and its top 5 m up. About what floor friction coefficient does it need, using run ÷ (2 × height)?',
    replies: ['0.20', '0.40', '0.10', '0.50'],
    right: 0,
    why: 'μs = run ÷ (2 × height) = 2 ÷ 10 = 0.20. A person on the ladder raises the need, which is why a steeper setting is safer.',
  },
  {
    ask: 'A truss and its load are mirror images. The left end diagonal carries 12 kN in compression. What does the right end diagonal carry?',
    replies: [
      '12 kN in tension',
      '12 kN in compression',
      '6 kN in compression',
      'Zero',
    ],
    right: 1,
    why: 'Symmetry means mirrored forces, with the same size and the same kind. Using it saves half the work and gives a ready check.',
  },
  {
    ask: 'After solving a beam, moments about a second point do not add up to zero. What does this tell you?',
    replies: [
      'The beam is statically indeterminate',
      'Normal rounding in the load',
      'The load is too small',
      'There is a slip in the answers somewhere',
    ],
    right: 3,
    why: 'Correct reactions satisfy every equilibrium equation. A second moment point is independent of the first, so a nonzero sum says something in the work is wrong.',
  },
  {
    ask: 'A 4 kN/m uniform load covers 3 m of a beam. What is its equivalent force, and where does it act measured from where the load starts?',
    replies: [
      '12 kN at 1.5 m',
      '12 kN at 3 m',
      '7 kN at 1.5 m',
      '4 kN at 1.5 m',
    ],
    right: 0,
    why: 'Force = 4 × 3 = 12 kN. A uniform load acts at the middle of its own length, 1.5 m from where it starts.',
  },
  {
    ask: 'You discover that a design check you finished last week used the wrong load, and the part is already in use. What should you do first?',
    replies: [
      'Wait to see whether anything goes wrong',
      'Tell your supervisor right away, with the corrected numbers',
      'Quietly fix the sheet and say nothing',
      'Blame the spreadsheet',
    ],
    right: 1,
    why: 'The first duty is safety. Speak up at once with the facts, so someone can decide what to do about the part in use. Silence and quiet fixes leave the risk in place.',
  },
  {
    ask: 'Roof trusses are 1.0 m apart. Dead load is 0.6 kPa and snow 1.4 kPa. A truss spans 4 m. What is the reaction at each support?',
    replies: ['2 kN', '8 kN', '16 kN', '4 kN'],
    right: 3,
    why: 'Pressure = 2.0 kPa. Line load = 2.0 × 1.0 = 2.0 kN/m. Total = 2.0 × 4 = 8 kN. Each support takes half: 4 kN.',
  },
  {
    ask: 'A 50 kg sign hangs from two equal cables, each at 30° above the horizontal. Using g = 9.81, what is the tension in each cable?',
    replies: ['245 N', '981 N', '490 N', '850 N'],
    right: 2,
    why: 'W = 50 × 9.81 = 490.5 N. ΣFy: 2T sin 30° = 490.5, so T = 490.5 N. At 30° each cable carries the whole weight.',
  },
  {
    ask: 'A hoist fails at 36 kN, and the plan uses a factor of safety of 4. What load may it carry in use?',
    replies: ['144 kN', '9 kN', '32 kN', '0.11 kN'],
    right: 1,
    why: 'Allowed load = failure load ÷ factor of safety = 36 ÷ 4 = 9 kN. Multiplying would give a load far above what makes it fail.',
  },
  {
    ask: 'Your craft-stick truss held 150 N, though you predicted 100 N. What is the best thing to do next in your report?',
    replies: [
      'Report only the prediction',
      'Delete the test and run it again',
      'Say the model was perfect',
      'Report both numbers and look for the likely cause of the gap',
    ],
    right: 3,
    why: 'A gap between prediction and result is information. Reporting both numbers and a likely cause, such as a cautious joint test, shows honest engineering.',
  },
];
