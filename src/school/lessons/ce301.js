// CE 301 — Structural Analysis. Professor Dana Yellowhorse, the Strong Floor, in
// the Builders’ Yard. Four lessons and the final test; the shape is written at
// the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ce301-1',
    title: 'Loads and load paths: dead, live, wind and snow',
    minutes: 13,
    goals: [
      'Name the main kinds of load and estimate them',
      'Turn a floor load in psf into a line load on a beam by tributary area',
      'Trace a load path from the roof to the foundation',
    ],
    steps: [
      {
        say: 'Welcome to Structural Analysis. Every structure has one job: carry its loads down to the ground. We follow them and get the numbers right.',
        board: {
          title: 'Loads and Load Paths',
          lines: [
            'A structure is a path for loads to reach the ground',
            'Dead, live, snow and wind',
            'Tributary area: who carries what',
            'Following a load from roof to soil',
          ],
        },
      },
      { say: 'A load is any force on a structure. Floors and roofs use pounds per square foot (psf); beams use pounds per foot. A kip is 1,000 pounds.' },
      {
        say: 'Dead load is the structure’s own weight, plus anything permanently fixed to it. It never leaves, and we can calculate it from sizes and materials.',
        board: {
          title: 'Dead Load (D)',
          lines: [
            'Permanent: the structure and what is fixed to it',
            'Concrete: 150 lb/ft³.  Steel: 490 lb/ft³',
            'A 6-in concrete slab: 0.5 ft × 150 = 75 psf',
            'Add floors, ceilings and ducts as separate numbers',
          ],
        },
      },
      {
        say: 'Live load is people and things that come and go. Nobody can weigh a crowd in advance, so the building code sets minimums by how a room is used.',
        board: {
          title: 'Live Load (L)',
          lines: [
            'Set by the building code (ASCE 7 in the U.S.)',
            'Homes, living areas: 40 psf',
            'Offices: 50 psf',
            'Check the code your city has adopted',
          ],
        },
      },
      {
        say: 'Snow comes from maps of ground snow. Wind pressure grows with the square of wind speed. Real codes add factors for height, terrain and shape.',
        board: {
          title: 'Snow (S) and Wind (W)',
          lines: [
            'Flat roof, other factors 1.0: snow ≈ 0.7 × ground snow',
            'Ground snow 30 psf gives a roof load of about 21 psf',
            'Wind pressure q ≈ 0.00256 × V² (psf, V in mph)',
            '100 mph gives 25.6 psf before shape and height factors',
          ],
        },
      },
      {
        check: {
          ask: 'The design wind speed for a site goes from 60 mph to 120 mph. What happens to the basic wind pressure?',
          replies: ['It doubles', 'It quadruples', 'It rises by eight times'],
          right: 1,
          why: 'Pressure is proportional to V². Doubling V multiplies it by 2², which is 4. At 60 mph q is about 9.2 psf; at 120 mph about 36.9 psf.',
        },
      },
      { say: 'Not all loads act at once. The code adds those that can, like dead plus live, and designs for the worst. Safety factors come in CE 305.' },
      {
        say: 'Floor loads are surface loads. A beam sees the strip of floor halfway to its neighbors on each side. That strip is its tributary width.',
        board: {
          title: 'Tributary Area',
          lines: [
            'Beams 10 ft apart, span 20 ft, 60 psf dead + 50 psf live',
            'Each beam carries a 10-ft strip: w = 110 psf × 10 ft',
            'w = 1,100 lb/ft = 1.1 kip/ft',
            'Total load on a beam: 1.1 × 20 = 22 kips',
            'Each end reaction: 11 kips',
          ],
        },
      },
      {
        check: {
          ask: 'Floor beams are 8 ft apart. The floor carries 20 psf dead and 40 psf live. What is the load per foot along each beam?',
          replies: ['60 lb/ft', '480 lb/ft', '3,840 lb/ft'],
          right: 1,
          why: 'Total 60 psf times the 8-ft tributary width: 60 × 8 = 480 lb/ft. A psf number must be multiplied by a width to become a load along a beam.',
        },
      },
      {
        say: 'Load takes the stiff route down: deck to joists, joists to beams, beams to girders, girders to columns, columns to footings, footings to the soil.',
        board: {
          title: 'The Load Path',
          lines: [
            'Floor or roof deck',
            'Joists, then beams, then girders',
            'Columns or bearing walls',
            'Footings, then the soil',
            'Every link must exist and be strong enough',
          ],
        },
      },
      { say: 'A column picks up its tributary area from every floor above it. An interior column with a 20 ft by 30 ft area carries 600 square feet of each floor.' },
      { say: 'Break one link and a building can fail in a chain. See the fallen walkway: a change to its hanger rods doubled a joint’s load, and no one checked.' },
      { pause: 'Any questions so far? Tributary area is where most beginners slip, so ask now.' },
      {
        lab: {
          title: 'A load finds its supports',
          at: 1,
          intro: 'Come over to the testing machine. Nadia has a 10-foot steel beam resting on two scales under the gantry. We will see where a load goes.',
          steps: [
            {
              do: 'Weigh the empty beam',
              see: 'Each scale reads 60 lb. The beam weighs 120 lb in all, and its two supports share it equally.',
            },
            {
              do: 'Set a 400 lb block at midspan',
              ask: 'The block sits exactly in the middle. What does each scale read now?',
              replies: ['260 lb', '460 lb', '400 lb'],
              right: 0,
              why: 'Each support takes half the block, 200 lb, plus 60 lb of beam: 260 lb. Together 520 lb, which is all the weight there is.',
            },
            {
              do: 'Slide the block to 2.5 ft from the left end',
              ask: 'What does the left scale read now?',
              replies: ['360 lb', '260 lb', '460 lb'],
              right: 0,
              why: 'The nearer support takes more: 400 × (7.5 ÷ 10) = 300 lb, plus 60 lb of beam is 360 lb. The right scale drops to 160 lb. They still total 520 lb.',
            },
            {
              do: 'Add the two readings',
              see: 'The scales total 520 lb: 120 for the beam and 400 for the block. Whatever load you add, the supports carry all of it. The load path always ends in the ground.',
            },
          ],
          record: 'In your own words: what happens to the two support forces when a load moves toward one support?',
          after: 'That is statics doing its quiet work. Every analysis in this course starts from that balance.',
        },
      },
      { say: 'Now a column. We stack the floors and let every one send its tributary load straight down.' },
      {
        solve: {
          title: 'Load on a column',
          prompt: 'An interior column in an office building has a tributary area of 20 ft × 30 ft on each of 3 floors. Each floor carries 60 psf dead and 50 psf live. What is the total load at the column’s base, in kips?',
          answer: 198,
          tolerance: 1,
          unit: 'kips',
          hints: [
            'Floor load = 60 + 50 = 110 psf. Area = 20 × 30 = 600 ft².',
            '110 × 600 = 66,000 lb per floor. Three floors, then divide by 1,000 for kips.',
          ],
          solution: 'Per floor: (60 + 50) psf × (20 × 30) ft² = 66,000 lb = 66 kips. Three floors: 3 × 66 = 198 kips. (Codes allow a live-load reduction on large areas; we ignore it here.)',
          after: 'About 198 kips, roughly 100 tons, sitting on one footing. That is the number the soil has to carry.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you turn a floor load in psf into a load on a beam, and what a load path is.',
          example: 'Multiply the psf by the tributary width to get pounds per foot on the beam. A load path is the chain of members that carries a load down to the soil.',
        },
      },
      { say: 'Before you analyze anything, ask where the loads come from and where they go. The rest of the course just gets the forces along the way right.' },
    ],
    recap: [
      'Dead load is permanent weight; live load is people and things, set by the code; snow and wind come from maps and speeds.',
      'Wind pressure is about 0.00256 × V² psf, so doubling wind speed quadruples the pressure.',
      'Load on a beam = floor load in psf × tributary width; a column collects the tributary area of every floor above.',
      'A load path runs from deck to joist to beam to column to footing to soil, and every link must hold.',
    ],
    words: [
      { term: 'dead load', means: 'the permanent weight of the structure and what is fixed to it' },
      { term: 'live load', means: 'the weight of people and movable things, set by code minimums' },
      { term: 'psf', means: 'pounds per square foot, the unit of a floor or roof load' },
      { term: 'kip', means: 'a thousand pounds' },
      { term: 'tributary area', means: 'the area of floor or roof a member carries' },
      { term: 'load path', means: 'the chain of members carrying a load to the ground' },
    ],
    homework: {
      deed: 'Sketch the load path through a floor in your own building',
      how: 'Choose a floor in your home or dorm. Find out which way the joists run (look from the basement or crawl space, or ask the landlord), what holds up their ends (a wall or beam), and what is below that (a column or foundation wall). Draw a side-view sketch with arrows tracing the path down. Then multiply the room’s area by 40 psf to get the live load it was designed for.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ce301-2',
    title: 'Trusses: joints, sections and zero-force members',
    minutes: 14,
    goals: [
      'State the truss assumptions and count whether a truss is determinate',
      'Find member forces by the method of joints and the method of sections',
      'Spot zero-force members',
    ],
    steps: [
      {
        say: 'A truss is straight sticks in triangles. Keep the loads at the joints and every stick carries only a pull or a push. That makes the math clean.',
        board: {
          title: 'Trusses',
          lines: [
            'A truss: straight members joined at pins',
            'Loads act at the joints',
            'Every member carries a pure pull or push',
            'Joints for every force; sections for just a few',
          ],
        },
      },
      {
        say: 'Real joints are bolted or welded plates, not pins, but the assumption is close enough that roofs and bridges are analyzed this way.',
        board: {
          title: 'Truss Assumptions',
          lines: [
            'Members are straight and joined at frictionless pins',
            'Loads and reactions act only at joints',
            'So each member is a two-force member: axial only',
            'Tension (T) pulls the joint; compression (C) pushes it',
            'We call tension positive, compression negative',
          ],
        },
      },
      { say: 'Can equilibrium alone solve it? Count. Each joint gives two equations. Unknowns: m member forces plus r reactions. If m + r = 2j, it is determinate.' },
      {
        check: {
          ask: 'A truss has 8 joints and 3 support reactions. How many members make it statically determinate?',
          replies: ['11', '13', '16'],
          right: 1,
          why: 'Equations: 2j = 16. Unknowns: m + 3. For m + 3 = 16, m = 13. With fewer members it is unstable; with more it is indeterminate.',
        },
      },
      {
        say: 'Method of joints: free-body one joint at a time. Assume every member is in tension and let the sign tell the truth. Start where two unknowns meet.',
        board: {
          title: 'Method of Joints',
          lines: [
            'Triangle A(0,0), B(4,3), C(8,0). 12 kips down at B',
            'Reactions: A = C = 6 kips up (symmetry)',
            'Joint A: ΣFy: 6 + 0.6 F_AB = 0, so F_AB = −10 (C)',
            'ΣFx: 0.8 F_AB + F_AC = 0, so F_AC = +8 (T)',
            'By symmetry F_BC = −10. At B: 6 + 6 = 12 up ✓',
          ],
        },
      },
      { say: 'Where do 0.6 and 0.8 come from? Member AB rises 3 for every 5 along its length: a 3-4-5 triangle. Its vertical part is 3/5, its horizontal 4/5.' },
      { say: 'Look at the pattern. The sloping members are squeezed and the bottom chord is stretched. Compression members can buckle, so they need to be stiffer.' },
      {
        check: {
          ask: 'A joint carries a 20 kip downward load. Two members run down and outward from it to supports, each at 45° to the horizontal. Force in each?',
          replies: ['10.0 kips compression', '14.1 kips compression', '20.0 kips compression', '28.3 kips tension'],
          right: 1,
          why: 'Vertical equilibrium: 2 F sin 45° = 20, so F = 20 ÷ 1.414 = 14.1 kips. The members push up on the joint, so they are in compression.',
        },
      },
      {
        say: 'Some members carry nothing under a given load. Finding them first shortens the work. Two simple rules catch most of them.',
        board: {
          title: 'Zero-Force Members',
          lines: [
            'Two members at a joint, not in line, no load: both are zero',
            'Three members, two in line, no load: the third is zero',
            'They stay: loads change, and they brace long members',
            'Spot them first and the algebra shrinks',
          ],
        },
      },
      {
        check: {
          ask: 'At an unloaded joint three members meet. Two lie along one straight line; the third leaves at an angle. What is the force in the third?',
          replies: ['Equal to the sum of the other two', 'Zero', 'Half of the larger one'],
          right: 1,
          why: 'Across the line, only the angled member has a component. Nothing else can balance it, so it must be zero. The two in line then carry equal forces.',
        },
      },
      { say: 'Some trusses have names. A Pratt has diagonals leaning toward the center; a Warren alternates them. The same two methods solve both.' },
      {
        say: 'For a big truss, joint after joint is slow. When you want one member in the middle, cut the truss in two and free-body one side.',
        board: {
          title: 'Method of Sections',
          lines: [
            'Cut through at most three members, along one line',
            'Free-body one side; show cut members as forces',
            'Take moments about where two cut members cross',
            'That gives the third force directly',
          ],
        },
      },
      {
        say: 'Members: bottom AB, BC, CD; top EF; ends AE and FD; uprights BE and CF; one diagonal BF. Pin at A, roller at D. Cut through EF, BF and BC.',
        board: {
          title: 'Sections Example (ft)',
          lines: [
            'A(0,0) B(10,0) C(20,0) D(30,0) E(10,10) F(20,10)',
            '18 kips down at C. Reactions: A = 6, D = 12',
            'Left of the cut, moments about B: −6(10) − 10 F_EF = 0',
            'F_EF = −6 (C).  Vertical: 6 + 0.707 F_BF = 0',
            'F_BF = −8.49 (C).  Horizontal: F_BC = +12 (T)',
          ],
        },
      },
      { pause: 'Any questions so far? Why moments about B? Because two of the three cut members pass through B and drop out of that equation.' },
      {
        lab: {
          title: 'Triangles hold, squares fold',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has built a model truss out of wooden sticks and a steel cable, with a hanger at the top.',
          steps: [
            {
              do: 'Push on a four-bar square frame',
              see: 'The square, pinned at its corners, folds sideways into a diamond with almost no push. Four pinned bars make a mechanism, not a structure.',
            },
            {
              do: 'Add one diagonal bar and push again',
              see: 'Now the frame holds its shape. A triangle cannot change shape unless a side changes length, which is why trusses are built of triangles.',
            },
            {
              do: 'Hang 50 lb from the apex of the triangle',
              ask: 'The truss is two sticks meeting at the top, tied at the bottom by a cable. What happens to the sticks and the cable?',
              replies: ['Sticks squeezed, cable stretched', 'Sticks stretched, cable squeezed', 'All three squeezed'],
              right: 0,
              why: 'Just like our board example: the sloping members push in compression and the bottom chord ties the feet together in tension. A cable can only pull, and it is enough.',
            },
            {
              do: 'Cut the bottom cable',
              see: 'The feet spread apart, the two sticks flatten, and the weight drops to the table. Without the tie, the triangle was just two leaning sticks.',
            },
            {
              do: 'Make the triangle twice as tall, same load',
              ask: 'The apex load is the same, but the sticks are steeper. What happens to the force in each stick?',
              replies: ['It gets smaller', 'It gets larger', 'It stays the same'],
              right: 0,
              why: 'F = P ÷ (2 sin θ). A steeper member has a bigger vertical share, so it needs less force for the same load. A flat truss has huge member forces.',
            },
          ],
          record: 'In your own words: why is a triangle rigid, and why does a four-sided frame fold?',
          after: 'Roof trusses, crane booms and bridge sides all rest on that one fact.',
        },
      },
      { say: 'Now use the method of sections yourself, on the truss we just cut. You do not need to solve any joint.' },
      {
        solve: {
          title: 'One member by sections',
          prompt: 'Joints (ft): A(0,0), B(10,0), C(20,0), D(30,0), E(10,10), F(20,10). Members: AB, BC, CD, EF, AE, FD, BE, CF, BF. Pin at A, roller at D, 18 kips down at C. Find the force in BC (tension positive).',
          answer: 12,
          tolerance: 0.1,
          unit: 'kips',
          hints: [
            'Moments about A: 30 D = 18 × 20, so D = 12 and A = 6. Cut through EF, BF and BC.',
            'Take moments about F for the left piece: −6(20) + 10 F_BC = 0.',
          ],
          solution: 'Reactions: D = 18 × 20 ÷ 30 = 12, A = 6. Cut through EF, BF, BC and use the left piece. Moments about F (BF and EF pass through it): −6(20) + F_BC(10) = 0, so F_BC = +12 kips, tension.',
          after: 'Tension, 12 kips. The bottom chord stretches under a downward load, as expected.',
        },
      },
      {
        explain: {
          ask: 'Explain when you would use the method of joints and when the method of sections.',
          look: ['joint', 'section', 'cut', 'one member', 'every member'],
          model: 'Joints work through the truss one pin at a time and find every force. Sections cut the truss to find a few members in the middle quickly, using moments about a clever point.',
        },
      },
      { say: 'The two methods together solve any determinate truss. Use joints to explore, sections to check, and always make sure the signs make sense.' },
    ],
    recap: [
      'Truss assumptions: straight members, pin joints, loads at joints, so every member is axial. A truss is determinate when m + r = 2j.',
      'Method of joints: assume tension, free-body one joint at a time, start where two unknowns meet.',
      'Zero-force members: two non-collinear members at an unloaded joint; or the odd one out where two are in line.',
      'Method of sections: cut at most three members, take moments about the point where two cross.',
    ],
    words: [
      { term: 'truss', means: 'a structure of straight members joined at their ends in triangles' },
      { term: 'two-force member', means: 'a member loaded only at its ends, so it carries only tension or compression' },
      { term: 'tension and compression', means: 'a member pulled apart, or squeezed together' },
      { term: 'method of joints', means: 'solving a truss by free-body diagrams of its joints' },
      { term: 'method of sections', means: 'solving member forces by cutting the truss and balancing one piece' },
      { term: 'zero-force member', means: 'a member that carries no force under a particular load' },
    ],
    homework: {
      deed: 'Build and load a small cardboard or stick truss',
      how: 'Cut strips of stiff cardboard or use craft sticks and join them with paper fasteners or small bolts into a four-bar square and a triangle. Push on both and note which one holds its shape. Then hang a bag of coins from the triangle’s apex and mark which sloping sticks bend or buckle and which strip stays straight. Write down which members you think are in tension and compression.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ce301-3',
    title: 'Beams: shear and moment diagrams',
    minutes: 14,
    goals: [
      'Find the reactions of a simply supported beam and draw its shear diagram',
      'Find where the moment is largest and how large',
      'Connect the maximum moment to bending stress',
    ],
    steps: [
      {
        say: 'A truss carries load by pulling and pushing along its members. A beam carries it by bending. Inside a beam, two things happen at every cut.',
        board: {
          title: 'Beams: Shear and Moment',
          lines: [
            'A beam carries load across a span by bending',
            'Shear V: the cutting force at a section',
            'Moment M: the bending at a section',
            'Diagrams show V and M along the whole beam',
          ],
        },
      },
      { say: 'Cut a beam anywhere and look at the left piece. To stay in balance, the cut face supplies a sliding force, the shear, and a turning force, the moment.' },
      {
        say: 'Here is the sign convention. Use it every time, and your diagrams will always agree with everybody else’s.',
        board: {
          title: 'Sign Convention',
          lines: [
            'Cut the beam. Look at the left piece.',
            'Shear V: net upward force on it. Up = positive',
            'Moment M: sagging (a smile) = +, hogging (a frown) = −',
            'Sagging: top squeezed, bottom stretched',
            'Beams fail where |V| or |M| is largest',
          ],
        },
      },
      {
        say: 'Find the reactions first. Then walk along the beam, adding forces as you pass them. Shear jumps by each load; moment is the area under the shear.',
        board: {
          title: 'Point Load: 12 kips at 4 ft, span 10 ft',
          lines: [
            'R_L = 12(6) ÷ 10 = 7.2.  R_R = 12(4) ÷ 10 = 4.8',
            'Shear: +7.2 left of the load, −4.8 right of it',
            'The jump at the load is 12 kips',
            'Moment under the load = 7.2 × 4 = 28.8 kip-ft',
            'Check from the right: 4.8 × 6 = 28.8 ✓',
          ],
        },
      },
      { say: 'Shear is flat between loads, so moment changes in a straight line there. The moment’s slope is the shear, so moment peaks where shear crosses zero.' },
      {
        check: {
          ask: 'On a beam’s shear diagram, the line crosses zero 6 ft from the left support. What is true of the moment there?',
          replies: ['It is zero', 'It is at a maximum or minimum', 'It equals the reaction'],
          right: 1,
          why: 'The slope of the moment diagram is the shear. Where shear crosses zero, the slope is zero, so the moment is at a peak or a valley.',
        },
      },
      {
        say: 'Now the load that spreads along the whole beam. This is the most common case in practice, so memorize the result.',
        board: {
          title: 'Uniform Load w on a Simple Span L',
          lines: [
            'R = wL/2 at each end',
            'V(x) = wL/2 − w x: a line from +wL/2 to −wL/2',
            'V = 0 at midspan, so M is largest there',
            'M_max = wL²/8',
            'Example: w = 1.1 kip/ft, L = 20 ft: M_max = 55 kip-ft',
          ],
        },
      },
      { say: 'Check by hand: reaction 11 kips × 10 ft = 110. Subtract the load left of midspan, 11 kips acting 5 ft away, which is 55. That leaves 55 kip-ft.' },
      {
        say: 'Learn the shapes. They tell you when a diagram is wrong before you calculate anything.',
        board: {
          title: 'Diagram Shapes',
          lines: [
            'Between loads: shear is flat, moment is a straight slope',
            'Uniform load: shear slopes, moment is a parabola',
            'Point load: shear jumps, moment has a kink',
            'At a pin or roller at the end, moment is zero',
            'Moment rises while shear is positive',
          ],
        },
      },
      { say: 'A cantilever is the opposite case: fixed at one end, free at the other. A load P at the free end makes a moment PL at the wall, hogging.' },
      {
        check: {
          ask: 'A 16 ft simply supported beam carries a single 10 kip load at midspan. What is the maximum moment?',
          replies: ['80 kip-ft', '20 kip-ft', '40 kip-ft', '160 kip-ft'],
          right: 2,
          why: 'For a center load, M_max = PL/4 = 10 × 16 ÷ 4 = 40 kip-ft. Each reaction is 5 kips, and 5 × 8 ft = 40 kip-ft.',
        },
      },
      { say: 'Why care about moment? Bending stress is σ = M ÷ S, with S the section modulus, from mechanics of materials. Biggest moment, biggest stress.' },
      { pause: 'Any questions so far? Shear and moment are the heart of beam design, and the diagrams are worth practicing by hand.' },
      {
        lab: {
          title: 'Where concrete beams crack',
          at: 1,
          intro: 'Come over to the testing machine. Nadia has a small concrete beam with no steel in it, ready for a bending test under the ram.',
          steps: [
            {
              do: 'Set the beam on two supports with the ram at midspan',
              see: 'The beam is 6 in square and rests on supports 18 in apart. The ram will push down on the middle of the top face. Nadia calls it a flexure test, like the cylinders but sideways.',
            },
            {
              do: 'Think before you push',
              ask: 'Under the ram, which face of the beam is stretched?',
              replies: ['The top face', 'The bottom face', 'Neither; the beam only squeezes'],
              right: 1,
              why: 'The beam sags, so the bottom lengthens (tension) and the top shortens (compression). Concrete is weak in tension, so the bottom will crack first.',
            },
            {
              do: 'Raise the load',
              see: 'At about 3,800 lb a hairline crack opens in the bottom face right under the ram and races up the beam. It splits in two with a bang. Nadia nods: a plain concrete beam breaks the moment it cracks.',
            },
            {
              do: 'Compute the moment at the crack',
              ask: 'The load was 3,800 lb at midspan of an 18 in span. What is the moment at the crack?',
              replies: ['17,100 lb-in', '68,400 lb-in', '34,200 lb-in'],
              right: 0,
              why: 'M = PL/4 = 3,800 × 18 ÷ 4 = 17,100 lb-in. Same formula as the board, in pounds and inches. Dividing by S = 36 in³ gives about 475 psi tension.',
            },
            {
              do: 'Look at a beam loaded near a support',
              see: 'An older beam, loaded close to one support, shows diagonal cracks at about 45° running from the support up toward the load. Near supports the shear is large, and shear shows up as diagonal tension.',
            },
          ],
          record: 'In your own words: where does a simply supported beam crack under a center load, and why there?',
          after: 'Steel goes where the tension is. You will see this again when you design reinforced concrete.',
        },
      },
      { say: 'Two problems. The first is the peak moment, the second turns it into a stress. Watch the units.' },
      {
        solve: {
          title: 'Maximum moment',
          prompt: 'A simply supported beam spans 24 ft and carries a uniform load of 1.5 kip/ft, including its own weight. What is the maximum moment, in kip-ft?',
          answer: 108,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            'For a uniform load, M_max = wL²/8.',
            'L² = 576. 1.5 × 576 = 864, and 864 ÷ 8 is the answer.',
          ],
          solution: 'M_max = wL²/8 = 1.5 × 24² ÷ 8 = 1.5 × 576 ÷ 8 = 108 kip-ft. Check: each reaction is 1.5 × 24 ÷ 2 = 18 kips; 18 × 12 − (18 × 6) = 216 − 108 = 108 ✓.',
          after: '108 kip-ft at midspan, where shear is zero.',
        },
      },
      {
        solve: {
          title: 'Bending stress',
          prompt: 'The beam above is a steel section with a section modulus S = 54 in³. Using M_max = 108 kip-ft and σ = M ÷ S, what is the maximum bending stress in ksi? Convert the moment to kip-in first.',
          answer: 24,
          tolerance: 0.1,
          unit: 'ksi',
          hints: [
            'There are 12 inches in a foot. 108 kip-ft = 108 × 12 kip-in.',
            '108 × 12 = 1,296 kip-in. Divide by 54 in³.',
          ],
          solution: 'M = 108 kip-ft × 12 = 1,296 kip-in. σ = M ÷ S = 1,296 ÷ 54 = 24 ksi. Without the conversion you would get 2 ksi, off by a factor of 12.',
          after: '24 ksi. The usual slip is skipping the foot-to-inch conversion.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you find where a beam’s moment is largest, and what you do with that number.',
          example: 'Find the reactions, draw the shear diagram, and find where shear crosses zero. The moment there is the largest, and it sets the bending stress and the beam size.',
        },
      },
      { say: 'Shear and moment diagrams look like homework, but they are how engineers see inside a beam. Everything in the next lesson builds on them.' },
    ],
    recap: [
      'Shear is the vertical force at a cut (up on the left is positive); moment is the bending at a cut (sagging is positive).',
      'Find reactions first; shear jumps by each load, and moment is the area under the shear diagram.',
      'Moment peaks where shear crosses zero. Uniform load: M_max = wL²/8. Center load: M_max = PL/4.',
      'Bending stress is M ÷ S, with the moment converted to the same units as the section modulus.',
    ],
    words: [
      { term: 'shear force (V)', means: 'the vertical force that tries to slide one part of a beam past the next' },
      { term: 'bending moment (M)', means: 'the turning effect at a section that bends the beam' },
      { term: 'sagging and hogging', means: 'positive bending (smile) and negative bending (frown)' },
      { term: 'simply supported', means: 'resting on a pin at one end and a roller at the other' },
      { term: 'section modulus (S)', means: 'a section’s shape property; stress = M ÷ S' },
      { term: 'kip-ft', means: 'a unit of moment, a thousand pounds times a foot' },
    ],
    homework: {
      deed: 'Load a plank and find where it bends most',
      how: 'Lay a 6 to 8 ft board (a 2×6 or shelf board) across two supports so it spans about 6 feet. Stand on the middle with a bathroom scale under each support if you can (or just stand and look at the sag). Measure the sag at midspan with a tape, then stand a foot from one support and measure again. Note how the sag changes, then sketch the shear and moment diagram for your weight at each position.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ce301-4',
    title: 'Deflection, and a first look at indeterminate frames',
    minutes: 14,
    goals: [
      'Estimate a beam’s deflection and check it against a limit',
      'Explain why doubling a span or a depth changes stiffness so much',
      'Solve a propped cantilever by compatibility and see why extra supports help',
    ],
    steps: [
      {
        say: 'A beam can be strong enough to carry a load and still sag until plaster cracks and floors bounce. Today we estimate sag, then add extra supports.',
        board: {
          title: 'Deflection and Indeterminate Frames',
          lines: [
            'Strong is not enough: a beam must also be stiff',
            'Deflection formulas and limits',
            'Units, units, units',
            'Redundant supports: smaller moments, harder math',
          ],
        },
      },
      {
        say: 'These four cases cover a surprising amount of practice. E is the material’s stiffness and I is the section’s moment of inertia.',
        board: {
          title: 'Deflection Formulas (EI constant)',
          lines: [
            'Simple span, uniform load: δ = 5wL⁴ ÷ 384EI',
            'Simple span, center load: δ = PL³ ÷ 48EI',
            'Cantilever, end load: δ = PL³ ÷ 3EI',
            'Cantilever, uniform load: δ = wL⁴ ÷ 8EI',
            'Steel E = 29,000 ksi.  Rectangle I = bh³ ÷ 12',
          ],
        },
      },
      { say: 'Wood’s E is roughly 1,000 to 2,000 ksi, depending on species and grade. Steel is far stiffer. I grows with depth cubed, so depth matters most.' },
      {
        say: 'Here is a full worked check. The units are the hard part: use kips and inches all the way through.',
        board: {
          title: 'Worked: Steel Beam, Live Load',
          lines: [
            'L = 20 ft = 240 in, w = 0.5 kip/ft = 0.0417 kip/in',
            'E = 29,000 ksi, I = 300 in⁴',
            'δ = 5(0.0417)(240⁴) ÷ (384 × 29,000 × 300)',
            'δ = 0.21 in',
            'Limit L/360 = 240 ÷ 360 = 0.67 in, so it passes',
          ],
        },
      },
      { say: 'Mixing feet and inches is the most common reason a hand deflection comes out wrong by a factor of hundreds. Convert everything first.' },
      { say: 'How much sag is allowed? For floors, a common limit is span ÷ 360 for live load and ÷ 240 for total load. Codes set the real numbers.' },
      {
        check: {
          ask: 'A floor beam under uniform load is replaced by one twice as long, with the same section and the same load per foot. About how much more does it sag?',
          replies: ['2 times', '8 times', '16 times'],
          right: 2,
          why: 'For uniform load, δ is proportional to L⁴. Doubling the length gives 2⁴ = 16 times the sag. Span is by far the biggest lever on deflection.',
        },
      },
      {
        check: {
          ask: 'A rectangular joint is 2 by 8 inches. Which change makes it stiffer in bending: doubling its width, or doubling its depth?',
          replies: ['Doubling the width makes I eight times larger', 'Doubling the depth makes I eight times larger', 'Both give exactly the same'],
          right: 1,
          why: 'I = bh³ ÷ 12. Doubling the width doubles I. Doubling the depth multiplies it by 2³ = 8. That is why joists stand on edge.',
        },
      },
      {
        say: 'Extra supports change the game. When equilibrium alone cannot find the reactions, the structure is statically indeterminate.',
        board: {
          title: 'Statically Indeterminate',
          lines: [
            'Determinate: equilibrium alone gives every reaction',
            'Indeterminate: more unknowns than equations',
            'Degree = reactions − 3 for a plane beam',
            'Propped cantilever (fixed + roller): 4 − 3 = 1',
            'Two-span beam (pin + 2 rollers): 4 − 3 = 1',
          ],
        },
      },
      { say: 'To solve one, add a rule from geometry: compatibility. A roller that holds up the beam means the beam cannot sag there. That is the extra equation.' },
      {
        say: 'Take away the roller and solve the cantilever. Then find the push that brings the free end back to zero.',
        board: {
          title: 'Propped Cantilever, Uniform Load',
          lines: [
            'Remove the roller: free end sags wL⁴ ÷ 8EI',
            'A push R at the end lifts it R L³ ÷ 3EI',
            'End must not move: R L³ ÷ 3EI = wL⁴ ÷ 8EI',
            'R = 3wL/8 at the roller; 5wL/8 at the fixed end',
            'Fixed-end moment = wL²/8, hogging',
          ],
        },
      },
      { say: 'Compare peaks. A simple span has wL²/8 at midspan. Fixed at both ends, a beam has wL²/12 at its ends and wL²/24 at midspan: a third less.' },
      { say: 'The price: restraint attracts moment. If a support sinks, an indeterminate beam gains forces; a determinate one just rotates. Settlement matters.' },
      {
        say: 'A frame joins beams and columns with rigid corners that pass moment between them. Computers solve real frames; your hand checks keep them honest.',
        board: {
          title: 'Rigid Frames',
          lines: [
            'Portal frame: two columns, a beam, rigid corners',
            'Corners pass moment between column and beam',
            'Fixed bases: three reactions each, so indeterminate',
            'Software uses the stiffness method',
            'Hand checks keep the software honest',
          ],
        },
      },
      { pause: 'Any questions so far? Indeterminate structures are the biggest idea in this lesson, so ask before we go to the floor.' },
      {
        lab: {
          title: 'Clamped and free ends',
          at: 1,
          intro: 'Back at the testing machine. Nadia has two identical steel bars: one rests on two supports, the other is clamped at both ends.',
          steps: [
            {
              do: 'Load the simply supported bar at the center',
              see: 'The weight bends the bar visibly. The dial gauge under the middle reads about 0.20 in.',
            },
            {
              do: 'Predict the clamped bar',
              ask: 'Same bar, same weight, but the ends are clamped. About how much will it sag?',
              replies: ['About one quarter as much', 'About the same', 'About half as much'],
              right: 0,
              why: 'Fixed ends give PL³ ÷ 192EI, against PL³ ÷ 48EI for a simple span: one quarter. The clamps hold the ends level and take moment.',
            },
            {
              do: 'Load the clamped bar',
              see: 'The dial reads about 0.05 in. Near the clamps the bar curves the other way, hogging, with its top face stretched. The clamps are carrying real moment.',
            },
            {
              do: 'Loosen both clamps to pins',
              see: 'The sag climbs back to 0.20 in, the ends rotate freely, and the end moments drop to zero. Restraint made the bar stiffer and drew moment to the ends.',
            },
          ],
          record: 'In your own words: what does a clamped end do for a beam, and what does it cost?',
          after: 'Less sag in exchange for moment at the supports. That trade is behind every continuous beam and rigid frame.',
        },
      },
      { say: 'Two problems. The first is a deflection and the second a redundant reaction.' },
      {
        solve: {
          title: 'Deflection at midspan',
          prompt: 'A simply supported steel beam spans 12 ft and carries a single 6 kip load at midspan. E = 29,000 ksi and I = 200 in⁴. Use δ = PL³ ÷ 48EI with L in inches. What is δ, in inches?',
          answer: 0.064,
          tolerance: 0.002,
          unit: 'in',
          hints: [
            'Convert the span: 12 ft = 144 in. Then 144³ = 2,985,984.',
            'Numerator 6 × 2,985,984 = 17,915,904. Denominator 48 × 29,000 × 200 = 278,400,000.',
          ],
          solution: 'L = 144 in. δ = PL³ ÷ 48EI = 6 × 144³ ÷ (48 × 29,000 × 200) = 17,915,904 ÷ 278,400,000 = 0.064 in. The limit L/360 is 0.40 in, so it is far stiffer than it needs to be.',
          after: '0.064 in, a sixth of the allowed 0.40 in. This beam was chosen for strength, not for deflection.',
        },
      },
      {
        solve: {
          title: 'The roller’s reaction',
          prompt: 'A propped cantilever (fixed at one end, a roller at the other) spans 16 ft and carries 2 kip/ft. Use compatibility to find the reaction at the roller, in kips.',
          answer: 12,
          tolerance: 0.1,
          unit: 'kips',
          hints: [
            'The roller’s reaction is R = 3wL/8.',
            '3 × 2 × 16 = 96. Divide by 8.',
          ],
          solution: 'Equating the cantilever’s sag to the lift from R: R L³ ÷ 3EI = wL⁴ ÷ 8EI, so R = 3wL/8 = 3 × 2 × 16 ÷ 8 = 12 kips. The fixed end carries the remaining 32 − 12 = 20 kips.',
          after: '12 kips at the roller and 20 at the wall. The wall always takes the bigger share.',
        },
      },
      {
        explain: {
          ask: 'Explain why a beam with an extra support is called indeterminate and how you solve it.',
          look: ['equilibrium', 'unknowns', 'deflection', 'compatibility', 'support'],
          model: 'Extra supports add unknown reactions beyond what equilibrium can find. We add a geometry condition, compatibility, such as the deflection at the roller being zero, and solve for the extra force.',
        },
      },
      { say: 'That is a first look at structural analysis: statics first, then deflection, then software, with a hand check each time.' },
    ],
    recap: [
      'Deflection formulas: 5wL⁴ ÷ 384EI (uniform, simple span) and PL³ ÷ 48EI (center load); use kips and inches throughout.',
      'Floors are commonly limited to L/360 for live load and L/240 for total; length matters to the fourth power, depth to the cube.',
      'Indeterminate structures have more unknowns than equilibrium equations; compatibility of deflections supplies the rest.',
      'Extra restraint reduces moments and sag but attracts forces, so settlement and software checks matter.',
    ],
    words: [
      { term: 'deflection', means: 'how far a beam sags under its load' },
      { term: 'modulus of elasticity (E)', means: 'a material’s stiffness; steel is about 29,000 ksi' },
      { term: 'moment of inertia (I)', means: 'a section’s resistance to bending; for a rectangle bh³ ÷ 12' },
      { term: 'statically indeterminate', means: 'having more unknown forces than equilibrium equations' },
      { term: 'compatibility', means: 'the geometric condition that deflections fit the supports' },
      { term: 'propped cantilever', means: 'a beam fixed at one end and held by a roller at the other' },
      { term: 'rigid frame', means: 'beams and columns joined so they pass moment between them' },
    ],
    homework: {
      deed: 'Measure how a ruler’s sag changes with depth and span',
      how: 'Lay a flat wooden or plastic ruler across two books with the ruler lying flat, put a coin on its middle and measure the sag. Then turn the ruler on edge (depth up), and repeat. Then double the span between the books. Record the three sags. Predict them first from I = bh³ ÷ 12 (depth) and δ ∝ L³ for a center load. Write down whether your predictions were close.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Floor beams are 12 ft apart, and the floor carries a total of 80 psf. What is the load per foot along each beam?',
    replies: ['80 lb/ft', '1,920 lb/ft', '960 lb/ft', '6.7 lb/ft'],
    right: 2,
    why: 'Load per foot = psf × tributary width = 80 × 12 = 960 lb/ft. A psf number is per square foot, so it needs a width to become a line load.',
  },
  {
    ask: 'Which list follows a roof load to the ground in the right order?',
    replies: [
      'Deck, joist, beam, column, footing, soil',
      'Deck, column, beam, joist, footing, soil',
      'Beam, deck, joist, soil, footing, column',
      'Footing, column, beam, joist, deck, soil',
    ],
    right: 0,
    why: 'Loads go from the surface that receives them into progressively stronger members: deck, joists, beams, columns, footings, and finally the soil.',
  },
  {
    ask: 'The ground snow load is 40 psf. For a simple flat roof with all other factors 1.0, about what roof snow load results?',
    replies: ['40 psf', '56 psf', '12 psf', '28 psf'],
    right: 3,
    why: 'A flat-roof snow load is about 0.7 times the ground value: 0.7 × 40 = 28 psf. Real codes adjust further for exposure, heat and importance.',
  },
  {
    ask: 'Using q ≈ 0.00256 V² psf, what is the basic wind pressure at 110 mph?',
    replies: ['0.28 psf', '31.0 psf', '282 psf', '15.5 psf'],
    right: 1,
    why: 'q = 0.00256 × 110² = 0.00256 × 12,100 = 31.0 psf. Forgetting to square the speed gives 0.28; real design then applies factors for shape and height.',
  },
  {
    ask: 'A truss has 7 joints and 3 support reactions. How many members make it statically determinate?',
    replies: ['11', '14', '10', '17'],
    right: 0,
    why: 'Equations: 2j = 14. Unknowns: m + 3. So m = 14 − 3 = 11.',
  },
  {
    ask: 'In a truss, three members meet at an unloaded joint with no support. Two are collinear. What is true of the third?',
    replies: [
      'It carries the sum of the other two',
      'It carries half of the larger one',
      'It is a zero-force member',
      'It must be in compression',
    ],
    right: 2,
    why: 'Only the third member has a component across the line, and nothing else can balance it. It is zero, and the collinear pair carry equal forces.',
  },
  {
    ask: 'A joint carries a 24 kip downward load held by two members running down and outward, each 30° below the horizontal. What force is in each?',
    replies: ['12 kips', '20.8 kips', '48 kips', '24 kips'],
    right: 3,
    why: 'Vertical balance: 2 F sin 30° = 24. Since sin 30° = 0.5, F = 24 kips, in compression. Each member carries as much as the whole load.',
  },
  {
    ask: 'A 12 ft simply supported beam carries a uniform load of 3 kip/ft. What is the maximum moment?',
    replies: ['108 kip-ft', '54 kip-ft', '36 kip-ft', '432 kip-ft'],
    right: 1,
    why: 'M_max = wL²/8 = 3 × 144 ÷ 8 = 54 kip-ft, at midspan where the shear is zero. Using wL²/4 would give 108.',
  },
  {
    ask: 'A propped cantilever 10 ft long carries 1.6 kip/ft. What is the reaction at the roller (R = 3wL/8)?',
    replies: ['6 kips', '8 kips', '10 kips', '16 kips'],
    right: 0,
    why: 'R = 3wL/8 = 3 × 1.6 × 10 ÷ 8 = 6 kips. The fixed end carries the rest, 5wL/8 = 10 kips. The total is wL = 16 kips.',
  },
  {
    ask: 'A cantilever carries a load at its free end. If it is made twice as long, with the same section and the same load, how much more does its tip deflect?',
    replies: ['2 times', '4 times', '8 times', '16 times'],
    right: 2,
    why: 'For an end load, δ = PL³ ÷ 3EI, so doubling L gives 2³ = 8 times the deflection.',
  },
];
