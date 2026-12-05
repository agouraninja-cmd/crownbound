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
            'At a joint with no load and no support:',
            'Two members, not in line: both are zero',
            'Three members, two in line: the third is zero',
            'They stay: loads change, and they brace long members',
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
      { say: 'Some trusses have names. A Pratt has diagonals sloping down toward the center; a Warren alternates them. The same two methods solve both.' },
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
          prompt: 'Joints (ft): A(0,0), B(10,0), C(20,0), D(30,0), E(10,10), F(20,10). Members: AB, BC, CD, EF, AE, FD, BE, CF, BF. Pin at A, roller at D, but now 24 kips down at C. Find the force in BC (tension positive).',
          answer: 16,
          tolerance: 0.1,
          unit: 'kips',
          hints: [
            'Moments about A: 30 D = 24 × 20, so D = 16 and A = 8. Cut through EF, BF and BC.',
            'Take moments about F for the left piece: −8(20) + 10 F_BC = 0.',
          ],
          solution: 'Reactions: D = 24 × 20 ÷ 30 = 16, A = 8. Cut through EF, BF, BC and use the left piece. Moments about F (BF and EF pass through it): −8(20) + F_BC(10) = 0, so F_BC = +16 kips, tension.',
          after: 'Tension, 16 kips. The bottom chord stretches under a downward load, as expected.',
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
              why: 'M = PL/4 = 3,800 × 18 ÷ 4 = 17,100 lb-in. Same PL/4 as before, in pounds and inches. Dividing by S = 36 in³ gives about 475 psi tension.',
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
          ask: 'A rectangular joist is 2 by 8 inches. Which change makes it stiffer in bending: doubling its width, or doubling its depth?',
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
      { say: 'Compare peaks. A simple span peaks at wL²/8. Fixed at both ends, a beam has wL²/12 at its ends and wL²/24 at midspan, so its peak is a third lower.' },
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ce301-5',
    title: 'Combining loads and the margin of safety',
    minutes: 13,
    goals: [
      'Combine dead and live load into a factored load with 1.2D + 1.6L',
      'Carry a floor beam from psf to a factored moment',
      'Explain why a design is checked against more than the service load',
    ],
    steps: [
      {
        say: 'Unit one taught you to find forces. Now we make them trustworthy. Today: how engineers combine loads, and why design numbers exceed the sum.',
        board: {
          title: 'Combining Loads',
          lines: [
            'Loads rarely arrive alone',
            'Service loads: D and L as they really act',
            'Factored loads: the numbers a design is checked against',
            'Margin: the strength must beat the demand',
            'One floor beam, from psf to factored moment',
          ],
        },
      },
      { say: 'You know dead load D and live load L. In the U.S. the model code, ASCE 7, lists the combinations. The material’s standard says which method.' },
      {
        say: 'There are two methods. Both are safe when used as written. You will meet both on the job, so learn to tell them apart.',
        board: {
          title: 'Two Ways to Combine',
          lines: [
            'ASD, allowable stress: D + L, held to a reduced stress',
            'LRFD, load and resistance factor: 1.2 D + 1.6 L',
            'Steel and concrete are mostly designed by LRFD',
            'Wood is most often designed by ASD',
            'Never mix the two methods in one check',
          ],
        },
      },
      { say: 'Why 1.6 on live load but only 1.2 on dead? Live load is the less certain one. We know dead load from sizes and densities. Nobody knows the crowd.' },
      {
        say: 'Here is a worked floor beam. Beams are 8 ft apart on a 24 ft span. The floor carries 60 psf dead and 50 psf live. First the line loads.',
        board: {
          title: 'Worked: Floor Beam, 24 ft Span',
          lines: [
            'w_D = 60 psf × 8 ft = 480 lb/ft = 0.48 kip/ft',
            'w_L = 50 psf × 8 ft = 400 lb/ft = 0.40 kip/ft',
            'Service: w = 0.88 kip/ft, M = 0.88(24²) ÷ 8 = 63.4 kip-ft',
            'LRFD: w_u = 1.2(0.48) + 1.6(0.40) = 1.216 kip/ft',
            'M_u = 1.216(24²) ÷ 8 = 87.6 kip-ft',
          ],
        },
      },
      { say: 'The factored moment is 38 percent above the service moment: 87.6 against 63.4. That gap is not waste. It is the margin the design standard asks for.' },
      {
        check: {
          ask: 'A beam has a dead load of 0.5 kip/ft and a live load of 0.5 kip/ft. What is the LRFD factored load, 1.2D + 1.6L?',
          replies: ['1.0 kip/ft', '1.4 kip/ft', '1.6 kip/ft'],
          right: 1,
          why: '1.2(0.5) + 1.6(0.5) = 0.6 + 0.8 = 1.4 kip/ft. The plain sum is 1.0, which is the service load, not the design load.',
        },
      },
      { say: 'Factoring is half the job. The other half is capacity: the design strength of the member, reduced from its true strength. CE 305 covers that half.' },
      { say: 'Now the worst case. Live load need not cover everything at once. For a beam over several spans, the code asks you to load some spans and not others.' },
      {
        say: 'Why? Loading one span can lift the far end of the beam. The worst case for one member is often not the all-loaded case.',
        board: {
          title: 'Pattern Loading',
          lines: [
            'Two equal spans, uniform load',
            'Both loaded: the middle support takes the most',
            'One span loaded: the far end can lift off its support',
            'Dead load on both spans helps hold it down',
            'Check each pattern and design for the worst',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the code factor live load by 1.6 and dead load by only 1.2?',
          replies: ['Live load is less certain than dead load', 'Live load is always larger than dead load', 'Dead load does not act on the beam'],
          right: 0,
          why: 'Dead load comes from known sizes and densities. Live load depends on how people use the room, so the code gives it the larger factor.',
        },
      },
      { say: 'Before the problems, the margin itself. A bar can carry far more than its service load before it yields. Come to the testing machine and see how much.' },
      {
        lab: {
          title: 'The margin in a steel bar',
          at: 1,
          intro: 'Come over to the testing machine. Nadia has a flat steel bar on two supports 4 ft apart, with the ram at midspan.',
          steps: [
            {
              do: 'Look at the bar',
              see: 'The bar is 1 in wide and 2 in deep, standing on edge. Its yield stress is 36 ksi, and its section modulus is S = b d² ÷ 6 = 0.667 in³.',
            },
            {
              do: 'Put on the 800 lb service load',
              ask: 'M = PL/4 with L = 48 in. What bending stress does 800 lb at midspan cause, using σ = M ÷ S?',
              replies: ['14.4 ksi', '28.8 ksi', '9.6 ksi'],
              right: 0,
              why: 'M = 800 × 48 ÷ 4 = 9,600 lb-in. σ = 9,600 ÷ 0.667 = 14,400 psi, which is 14.4 ksi. That is well under the 36 ksi yield.',
            },
            {
              do: 'Raise the load toward yield',
              ask: 'The bar yields when the stress reaches 36 ksi. About what load at midspan is that?',
              replies: ['1,200 lb', '2,000 lb', '3,600 lb'],
              right: 1,
              why: 'Stress is proportional to load. 800 lb gives 14.4 ksi, so 36 ksi comes at 800 × 36 ÷ 14.4 = 2,000 lb.',
            },
            {
              do: 'Take the ram a little past 2,000 lb, then release it',
              see: 'At 2,000 lb the outer edges of the bar start to yield, and past it the bar sags faster. When Nadia lets go, it stays a little bent. That permanent set is yielding: the bar is damaged, though not broken.',
            },
            {
              do: 'Compare yield load with service load',
              ask: 'What is the ratio of the 2,000 lb yield load to the 800 lb service load?',
              replies: ['0.4', '1.25', '2.5'],
              right: 2,
              why: '2,000 ÷ 800 = 2.5. At service load this bar is nowhere near its limit. Real designs build in margin with load factors and reduced strengths.',
            },
          ],
          record: 'In your own words: why is a structure designed for more than the load it normally carries?',
          after: 'That margin is what keeps a bad day, an overload or a weak batch of material from becoming a collapse.',
        },
      },
      { say: 'Two problems. First the factored line load, then the factored moment of a beam that carries it.' },
      {
        solve: {
          title: 'Factored line load',
          prompt: 'A floor beam carries a dead load of 0.6 kip/ft and a live load of 0.5 kip/ft. What is the factored load 1.2D + 1.6L, in kip/ft?',
          answer: 1.52,
          tolerance: 0.01,
          unit: 'kip/ft',
          hints: [
            'Factor each load separately: 1.2 × 0.6 and 1.6 × 0.5.',
            '1.2 × 0.6 = 0.72 and 1.6 × 0.5 = 0.80. Add them.',
          ],
          solution: '1.2(0.6) + 1.6(0.5) = 0.72 + 0.80 = 1.52 kip/ft. The service load is only 1.10 kip/ft.',
          after: '1.52 kip/ft. That is the load the member is designed for, not the load it will see on an ordinary day.',
        },
      },
      {
        solve: {
          title: 'Factored moment',
          prompt: 'That beam spans 30 ft, simply supported, under a factored load of 1.52 kip/ft. What is the maximum factored moment, in kip-ft?',
          answer: 171,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            'For a uniform load on a simple span, M_max = wL² ÷ 8.',
            '30² = 900. 1.52 × 900 = 1,368. Divide by 8.',
          ],
          solution: 'M_u = w_u L² ÷ 8 = 1.52 × 900 ÷ 8 = 171 kip-ft. Check from one end: reaction 22.8 kips × 15 ft = 342, less 22.8 kips × 7.5 ft = 171, leaves 171 kip-ft.',
          after: '171 kip-ft. Next time you see a beam, ask what that number would be for it.',
        },
      },
      { pause: 'Any questions so far? Load factors confuse many students at first, so ask now.' },
      {
        note: {
          prompt: 'In your own words: the difference between a service load and a factored load, and why we use both.',
          example: 'A service load is what the structure really carries. A factored load is that load multiplied up, 1.2 on dead and 1.6 on live, and the design must hold it with room to spare.',
        },
      },
      { say: 'Next time you walk into a building, remember there is a number behind it. Whoever drew it found the factored load and made the strength beat it.' },
    ],
    recap: [
      'LRFD combines loads as 1.2D + 1.6L; ASD adds D + L and compares with a reduced stress. Use one method at a time.',
      'Live load gets the larger factor because it is the less certain load.',
      'A beam’s factored moment is the factored line load times L² ÷ 8; here 87.6 against 63.4 kip-ft at service.',
      'Patterns matter: loading one span of a continuous beam can lift the far end, so the worst case is not always all loaded.',
    ],
    words: [
      { term: 'service load', means: 'the load a structure is expected to carry in ordinary use' },
      { term: 'factored load', means: 'a load multiplied by a safety factor, used for design' },
      { term: 'LRFD', means: 'load and resistance factor design: factored loads against reduced strength' },
      { term: 'ASD', means: 'allowable stress design: service loads against a reduced allowable stress' },
      { term: 'pattern loading', means: 'placing live load on some spans only, to find the worst case' },
      { term: 'yield', means: 'the stress at which a metal begins to bend permanently' },
    ],
    homework: {
      deed: 'Make a load card for one floor joist in your own home',
      how: '1) Pick a room and measure the distance a floor joist spans (usually the room’s narrow width). 2) Use 16 in joist spacing unless you can see otherwise. 3) Use 12 psf dead load and 40 psf live load (30 psf for a bedroom). 4) Multiply each by the joist spacing in feet to get w_D and w_L in lb/ft. 5) Compute the service load and the factored load 1.2 w_D + 1.6 w_L. 6) Find M = wL² ÷ 8 for both, in lb-ft, and the ratio. Write it all on a card or one sheet and keep it.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ce301-6',
    title: 'Trusses in practice: a roof truss, joint by joint',
    minutes: 14,
    goals: [
      'Solve every member of a five-joint truss by the method of joints',
      'Verify the answer with a section cut and a joint check',
      'Catch the three common mistakes before they cost you the problem',
    ],
    steps: [
      {
        say: 'Practice day. We take one roof truss all the way through, every member, then check it two ways. Same methods as unit one, used carefully.',
        board: {
          title: 'Practice: A Roof Truss',
          lines: [
            'One truss, every member forced',
            'Reactions first, then joints in order',
            'A section cut to double-check',
            'A joint that must balance to prove it',
            'The three mistakes that cost the most',
          ],
        },
      },
      { say: 'The truss has five joints and seven members, with a 12 kip load on the top joint D. Pin at A and roller at C. It is determinate: 7 + 3 equals 2 × 5.' },
      {
        say: 'Here is the geometry. Every diagonal climbs 6 ft over 4 ft across, so it is 7.21 ft long: a vertical part of 0.832 and a horizontal part of 0.555.',
        board: {
          title: 'The Truss (feet)',
          lines: [
            'A(0,0)  B(8,0)  C(16,0)  D(4,6)  E(12,6)',
            'Members: AB, BC, DE, AD, DB, BE, EC',
            '12 kips down at D; pin at A, roller at C',
            'Diagonals: length 7.21, sin = 0.832, cos = 0.555',
            'Assume every member in tension; signs will tell',
          ],
        },
      },
      { say: 'Reactions first, always. Moments about A: C times 16 equals 12 times 4, so C is 3 kips. Then A is 9 kips. Write both on your sketch first.' },
      {
        say: 'Joint A has two unknowns, so start there. Joint C has two as well. Do both.',
        board: {
          title: 'Joints A and C',
          lines: [
            'Joint A, ΣFy: 9 + 0.832 F_AD = 0, so F_AD = −10.82 (C)',
            'Joint A, ΣFx: F_AB + 0.555 F_AD = 0, so F_AB = +6.0 (T)',
            'Joint C, ΣFy: 3 + 0.832 F_CE = 0, so F_CE = −3.61 (C)',
            'Joint C, ΣFx: −F_BC − 0.555 F_CE = 0, so F_BC = +2.0 (T)',
            'Four members done, and two joints used',
          ],
        },
      },
      {
        check: {
          ask: 'At joint A the support pushes up 9 kips. Which force from member AD balances that, and what does it mean?',
          replies: ['A push down on the joint, so AD is in compression', 'A pull up on the joint, so AD is in tension', 'No force, because AB takes it all'],
          right: 0,
          why: 'The joint needs 9 kips down to balance 9 up. AD rises from A, so a push on the joint points down and back, and the signed answer came out negative: compression.',
        },
      },
      {
        say: 'Joint B is next, with AB and BC now known. Two unknowns remain, the two diagonals. The vertical equation says they are equal and opposite.',
        board: {
          title: 'Joints B and E',
          lines: [
            'B, ΣFy: 0.832 (F_BD + F_BE) = 0, so F_BE = −F_BD',
            'B, ΣFx: −6 + 2 − 0.555 F_BD + 0.555 F_BE = 0',
            'So F_BE − F_BD = 7.21: F_BE = +3.61 (T), F_BD = −3.61 (C)',
            'E, ΣFx: −F_DE − 0.555(3.61) + 0.555(−3.61) = 0',
            'So F_DE = −4.0 (C). All seven members found',
          ],
        },
      },
      {
        say: 'Now the check that never lies. Add up every force on joint D, the one we never solved. If the answers are right, it balances exactly.',
        board: {
          title: 'The Joint D Check',
          lines: [
            'Load: 12 kips down',
            'AD pushes D: 6.0 right, 9.0 up',
            'DB pushes D: 2.0 left, 3.0 up',
            'DE pushes D: 4.0 left',
            'Up: 9 + 3 = 12 ✓.  Sideways: 6 = 2 + 4 ✓',
          ],
        },
      },
      { say: 'You did not need joint D to find any force, so it is a free test of all your work. If it does not balance, find the error before you go any further.' },
      { say: 'Three classic mistakes: forgetting the reactions, mixing up sine and cosine, and flipping a sign. The check at D catches all three.' },
      {
        check: {
          ask: 'On your joint check, the upward forces total 13 kips and the load down is 12 kips. What do you do?',
          replies: ['Round it off, because one kip is close enough', 'Hunt for the error: a joint must balance to rounding', 'Add a kip to the load to make it fit'],
          right: 1,
          why: 'A joint is in equilibrium, so the sums must match to within rounding. A whole kip off means a wrong angle, a dropped sign or a missing reaction.',
        },
      },
      {
        say: 'A section is a second route. Cut through DE, BE and BC and keep the left piece. Take moments about E, where two of the three cut members pass.',
        board: {
          title: 'Section Cut for BC',
          lines: [
            'Cut through DE, BE and BC; keep the left piece',
            'Moments about E: DE and BE have no lever arm',
            'Reaction A: 9 kips × 12 ft = 108 kip-ft one way',
            'Load at D: 12 kips × 8 ft = 96 kip-ft the other way',
            'Net 12 kip-ft = F_BC × 6 ft, so F_BC = +2.0 (T) ✓',
          ],
        },
      },
      { say: 'Same answer, 2.0 kips in tension, found in one line. Use the joints to find everything and a section to confirm any one member that matters.' },
      { pause: 'Any questions so far? If the signs in the joint equations felt shaky, ask now, because that is where the points are lost.' },
      {
        lab: {
          title: 'The roof truss, in small',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has built our truss in miniature, 16 in long and 6 in tall, with a spring scale in every member.',
          steps: [
            {
              do: 'Hang 12 lb from joint D',
              ask: 'D sits a quarter of the way along the bottom chord. What do the scales under the supports read?',
              replies: ['A 9 lb, C 3 lb', 'A 6 lb, C 6 lb', 'A 3 lb, C 9 lb'],
              right: 0,
              why: 'The nearer support carries more. Moments about A give C × 16 = 12 × 4, so C is 3 lb and A is 9 lb. The same as on the board.',
            },
            {
              do: 'Read the bottom chord scales',
              see: 'AB reads 6 lb of pull and BC reads 2 lb. The bottom chord is in tension, and more near the heavily loaded support.',
            },
            {
              do: 'Compare AB and BC',
              ask: 'Why does BC pull so much less than AB?',
              replies: ['The bending is smaller there, and chord pull is moment ÷ depth', 'BC is made of lighter wire', 'Tension always drops by two thirds at each joint'],
              right: 0,
              why: 'A truss bends like a beam. The moment near A is 36 lb-in and near C is 12 lb-in; dividing by the 6 in depth gives 6 lb and 2 lb. Chord force follows the moment.',
            },
            {
              do: 'Read the top chord DE',
              see: 'DE reads 4 lb of push. The top chord is squeezed and the bottom stretched, just as in a bending beam. The squeezed members are the ones that could buckle.',
            },
            {
              do: 'Add up the forces on joint D',
              see: 'Up: 9 lb from AD and 3 lb from DB. Down: the 12 lb load. Sideways: 6 lb from AD against 2 lb from DB and 4 lb from DE. Everything balances.',
            },
          ],
          record: 'In your own words: how can you tell, from the shape of a truss, which chord is in tension and which in compression?',
          after: 'Every check you made on the board, Nadia’s scales just made with their springs.',
        },
      },
      { say: 'Your turn, with the same truss and a heavier load: 24 kips at D. Two problems, one a section and one a joint.' },
      {
        solve: {
          title: 'A section cut, heavier load',
          prompt: 'The same truss now carries 24 kips at joint D. Cut through DE, BE and BC and keep the right piece. What is the force in bottom chord BC, in kips (tension)?',
          answer: 4,
          tolerance: 0.05,
          unit: 'kips',
          hints: [
            'Reactions: C = 24 × 4 ÷ 16 = 6 kips. The right piece has only C on it.',
            'Moments about E: C × 4 ft = 24, and BC acts 6 ft below E.',
          ],
          solution: 'C = 24 × 4 ÷ 16 = 6 kips. On the right piece, moments about E: 6 × 4 = 24 kip-ft = F_BC × 6, so F_BC = 4.0 kips in tension. It is just twice the 2.0 of the 12 kip case, since everything in a linear truss scales with the load.',
          after: '4.0 kips, exactly double. Doubling the load doubles every member force.',
        },
      },
      {
        solve: {
          title: 'A compression diagonal',
          prompt: 'With the 24 kip load at D, reaction A is 18 kips. Use joint A to find the force in diagonal AD, in kips. Give the size of the force; it is compression.',
          answer: 21.6,
          tolerance: 0.1,
          unit: 'kips',
          hints: [
            'At joint A: 18 + 0.832 F_AD = 0.',
            '18 ÷ 0.832 is the answer, and its sign is negative.',
          ],
          solution: 'ΣFy at A: 18 + 0.832 F_AD = 0, so F_AD = −18 ÷ 0.832 = −21.6 kips. The minus sign means compression, so AD is squeezed by 21.6 kips. It is the most heavily loaded member of the truss.',
          after: '21.6 kips in compression: the member to watch, since compression is where buckling lives.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps you take on a truss, and the check that tells you your answers are right.',
          example: 'Reactions first, then joints with two unknowns, then add up the forces on a joint I did not use. If that joint balances, the answers are right.',
        },
      },
      { say: 'Seven members, one load, one clean check. That is how a hand analysis goes: patient, in order, and never trusted until it balances.' },
    ],
    recap: [
      'Find the reactions first, then take joints with two unknowns in order, assuming tension so the signs tell the truth.',
      'An unused joint must balance exactly: a free check that catches wrong angles, dropped signs and missing reactions.',
      'A section cut confirms any one member quickly; here moments about E gave F_BC = 2.0 kips in tension.',
      'Truss forces scale with the load, and a chord’s force follows the bending moment divided by the truss depth.',
    ],
    words: [
      { term: 'chord', means: 'a top or bottom member of a truss' },
      { term: 'diagonal', means: 'a sloping member that joins the chords' },
      { term: 'joint check', means: 'adding up the forces on a joint not used in the solution to prove the answers' },
      { term: 'section cut', means: 'an imaginary cut through a truss used to find a few member forces' },
      { term: 'panel', means: 'the space between two joints along a chord' },
    ],
    homework: {
      deed: 'Photograph a real truss and label its members tension or compression',
      how: '1) Find a real truss you can safely see from the ground: a garage or porch roof truss, a bridge, a crane or a bracket. 2) Photograph it from the side. 3) Print or sketch over the photo, naming the joints with letters. 4) Count joints j, members m and supports r, and check whether m + r = 2j. 5) Mark each member T or C by thinking about which chord is squeezed and which stretched. 6) Write a sentence on which member you think carries the most. Do not climb or touch anything you are not allowed to. Keep the labeled sheet.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ce301-7',
    title: 'Beams in practice: several loads and a cantilever',
    minutes: 13,
    goals: [
      'Use superposition to find the shear and moment from several loads',
      'Find the critical section of a simple span and of a cantilever',
      'Check a moment calculation from the other end',
    ],
    steps: [
      {
        say: 'In unit one each beam had one load. Real beams carry a floor, a partition wall on top, a post that lands on them. Today we handle all that.',
        board: {
          title: 'Beams, Harder',
          lines: [
            'Real beams carry more than one load',
            'Superposition: solve each, then add',
            'Where the shear crosses zero is the key',
            'Cantilevers: everything happens at the wall',
            'A checklist that catches the slips',
          ],
        },
      },
      {
        say: 'Superposition is the idea that makes mixed loads easy. For a beam that stays elastic, the effect of two loads is the sum of the effect of each.',
        board: {
          title: 'Superposition',
          lines: [
            'Solve each load alone, then add',
            'Reactions add, shears add, moments add',
            'Deflections add too',
            'Works while the beam stays elastic',
            'A good way to check a combined answer',
          ],
        },
      },
      {
        say: 'Worked case: a 20 ft simple span carries 1 kip/ft over its whole length and a 10 kip point load 8 ft from A. Reactions first, by moments about A.',
        board: {
          title: 'Worked: Uniform Plus Point Load',
          lines: [
            'L = 20 ft, w = 1 kip/ft, P = 10 kips at 8 ft from A',
            'R_B = [1(20)(10) + 10(8)] ÷ 20 = 14 kips',
            'R_A = 30 − 14 = 16 kips (30 kips total load)',
            'Shear: +16 at A, +8 left of P, −2 right of P, −14 at B',
            'Shear crosses zero at P, so M_max is under the load',
          ],
        },
      },
      {
        say: 'Now the moment at the load, computed three ways. Agreement between them is the proof.',
        board: {
          title: 'Moment at the Load',
          lines: [
            'From the left: 16(8) − 1(8)(4) = 128 − 32 = 96 kip-ft',
            'From the right: 14(12) − 1(12)(6) = 168 − 72 = 96 kip-ft',
            'Uniform load alone at 8 ft: 1(8)(12) ÷ 2 = 48',
            'Point load alone: P a b ÷ L = 10(8)(12) ÷ 20 = 48',
            'Superposition: 48 + 48 = 96 ✓',
          ],
        },
      },
      {
        check: {
          ask: 'A simple span has a uniform load and a point load. Where is the maximum moment?',
          replies: ['Always at midspan', 'Where the shear crosses zero', 'At the supports'],
          right: 1,
          why: 'The moment diagram’s slope is the shear. The moment peaks where shear crosses zero, which with a point load is right under the load, not necessarily at midspan.',
        },
      },
      { say: 'The midspan moment here is 90 kip-ft, against the true peak of 96. Guessing "midspan" leaves you low by about 6 percent. That matters.' },
      {
        say: 'Cantilevers are the unforgiving case. A balcony beam sticks out of a wall, and the wall takes everything.',
        board: {
          title: 'Cantilever Balcony',
          lines: [
            'Beam sticks out 5 ft from the wall, w = 0.8 kip/ft',
            'Shear at the wall: V = wL = 4.0 kips',
            'Moment at the wall: wL² ÷ 2 = 10.0 kip-ft, hogging',
            'Shear and moment are both zero at the free end',
            'The wall is the critical section',
          ],
        },
      },
      { say: 'Hogging means the top of the cantilever is stretched. That is why reinforcing bars in a concrete balcony go in the top, close to the wall.' },
      {
        check: {
          ask: 'A cantilever carries a uniform load. Its length doubles and the load per foot stays the same. What happens to the moment at the wall?',
          replies: ['It doubles', 'It rises fourfold', 'It rises eightfold'],
          right: 1,
          why: 'M = wL² ÷ 2, so doubling L multiplies the wall moment by 2² = 4. Long overhangs get expensive fast.',
        },
      },
      {
        say: 'Here is the checklist. Run it every time, and the slips show up before you hand the page in.',
        board: {
          title: 'The Beam Checklist',
          lines: [
            '1. Draw the beam with every load and its distance',
            '2. Reactions by moments, then check ΣFy = 0',
            '3. Shear: jumps at point loads, slopes under w',
            '4. Moment is the area under the shear; peak where V = 0',
            '5. Recompute the peak from the other end',
          ],
        },
      },
      { say: 'Step five is the one people skip. Working the moment from the right end takes a minute and finds most arithmetic errors.' },
      { say: 'One more case. A beam that overhangs a support has hogging moment over that support. A deck joist lying over a beam is the common example.' },
      { pause: 'Any questions so far? The sign of a shear jump trips up a lot of students, so ask if it is not clear.' },
      { say: 'Two problems. The first is a mixed load on a simple span, the second a cantilever with a load at its tip.' },
      {
        solve: {
          title: 'Uniform plus point load',
          prompt: 'A simple span of 16 ft carries 2 kip/ft over its whole length and an 8 kip load 4 ft from the left support. What is the maximum moment, in kip-ft?',
          answer: 81,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            'Reactions: R_B = [2(16)(8) + 8(4)] ÷ 16 = 18 and R_A = 40 − 18 = 22 kips.',
            'Shear just right of the 8 kip load is 22 − 8 − 8 = 6 and falls 2 per foot, so it is zero 3 ft beyond the load, at x = 7 ft.',
          ],
          solution: 'R_B = (256 + 32) ÷ 16 = 18, R_A = 22. Shear after the point load: 22 − 2(4) − 8 = 6, falling 2 per ft, so zero at x = 7. M(7) = 22(7) − 8(3) − 2(7)(3.5) = 154 − 24 − 49 = 81 kip-ft. From the right: 18(9) − 2(9)(4.5) = 162 − 81 = 81 ✓.',
          after: '81 kip-ft at 7 ft, and the right-end check agreed.',
        },
      },
      {
        solve: {
          title: 'Cantilever with a tip load',
          prompt: 'A shed roof beam cantilevers 6 ft from its wall. It carries 0.5 kip/ft along its length plus a 2 kip load at the tip. What is the moment at the wall, in kip-ft?',
          answer: 21,
          tolerance: 0.2,
          unit: 'kip-ft',
          hints: [
            'The uniform part gives wL² ÷ 2 and the tip load gives P × L. Add them.',
            '0.5 × 36 ÷ 2 = 9, and 2 × 6 = 12.',
          ],
          solution: 'Uniform: wL² ÷ 2 = 0.5(36) ÷ 2 = 9 kip-ft. Tip load: 2 × 6 = 12 kip-ft. By superposition M = 9 + 12 = 21 kip-ft, hogging. Shear at the wall is 0.5(6) + 2 = 5 kips.',
          after: '21 kip-ft at the wall. The tip load, though small, gave more than the whole uniform load.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find where the maximum moment is on a beam that carries more than one load.',
          look: ['shear', 'zero', 'reactions', 'diagram', 'moment'],
          model: 'Find the reactions, draw the shear diagram, and find where shear crosses zero. The moment is largest there. Then check it by computing the moment from the other end of the beam.',
        },
      },
      { say: 'You can now take almost any beam that comes your way. The method stays the same however many loads it carries.' },
    ],
    recap: [
      'Superposition: solve each load alone and add the reactions, shears and moments; it also checks a combined answer.',
      'The maximum moment is where shear crosses zero, which with a point load is under the load, not always at midspan.',
      'A cantilever’s critical section is the wall: V = wL and M = wL² ÷ 2 for a uniform load, plus P × L for a tip load.',
      'Always recompute the peak moment from the other end; most arithmetic errors show up there.',
    ],
    words: [
      { term: 'superposition', means: 'adding the effects of separate loads to get the effect of all of them together' },
      { term: 'critical section', means: 'the place along a member where the force that governs the design is largest' },
      { term: 'overhang', means: 'the part of a beam that sticks out past a support' },
      { term: 'hogging', means: 'negative bending, with the top of the beam stretched' },
      { term: 'tip load', means: 'a load applied at the free end of a cantilever' },
    ],
    homework: {
      deed: 'Predict and measure the end reactions of a plank carrying water jugs',
      how: '1) Lay a 6 ft board across two bathroom scales set on the floor, and measure the distance between the centers of the two scales: that is your span. Note each reading with the empty board and subtract so only the board’s weight shows. 2) Weigh a bag of books or a few one-gallon jugs of water (a gallon is about 8.3 lb). Do not stand on the board. 3) Set the load 2 ft from the left scale and predict each end reaction by moments. 4) Read the scales and compare. 5) Move the load to the middle and repeat. 6) Make a small table of predicted and measured reactions and the difference. Keep the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ce301-8',
    title: 'Stiffness and continuous beams: size to a limit',
    minutes: 14,
    goals: [
      'Find the moment of inertia a beam needs to meet a deflection limit',
      'Use the standard results for a two-span continuous beam',
      'Explain pattern loading and why it can lift a support',
    ],
    steps: [
      {
        say: 'Unit one found the sag of a given beam. Engineers usually work the other way: the limit is known, and the question is how stiff the beam must be.',
        board: {
          title: 'Stiffness and Continuity',
          lines: [
            'A strong beam must also be stiff enough',
            'Required I from a deflection limit',
            'The continuous beam: one beam, three supports',
            'Pattern loading: the worst case is not always full',
            'Hand results, then a check against software',
          ],
        },
      },
      {
        say: 'Turn the deflection formula around. Solve for I, using the limit as the deflection. This is how every floor beam is sized for stiffness.',
        board: {
          title: 'Solving for I',
          lines: [
            'I = 5wL⁴ ÷ (384 E δ_limit), simple span, uniform load',
            'L = 20 ft = 240 in; live load 0.8 kip/ft = 0.0667 kip/in',
            'E = 29,000 ksi; limit L/360 = 0.667 in',
            'I ≥ 5(0.0667)(240⁴) ÷ (384 × 29,000 × 0.667)',
            'I ≥ 149 in⁴',
          ],
        },
      },
      { say: 'Then you open a table of standard shapes and pick one with at least that I. Steel manuals list I for every shape. Pick by I, never by weight alone.' },
      { say: 'Wood works the same way, with E near 1,000 to 1,700 ksi for common lumber. Low E means a deep section, or a shorter span, to meet the same limit.' },
      {
        check: {
          ask: 'A floor span grows from 12 ft to 18 ft, with the same load per foot and the same beam. About how many times more does it sag?',
          replies: ['1.5 times', '3.4 times', '5.1 times'],
          right: 2,
          why: 'For a uniform load δ is proportional to L⁴. The span grows 1.5 times, and 1.5⁴ = 5.06. Span is the biggest lever on deflection.',
        },
      },
      { say: 'Now the continuous beam: one beam over three supports. It shares moment between the spans, and the peak drops sharply. The price is more unknowns.' },
      {
        say: 'Here are the results for two equal spans under a uniform load. They are in every handbook, and we will see where the middle one comes from.',
        board: {
          title: 'Two Equal Spans, Uniform Load',
          lines: [
            'End reactions 3wL/8, middle reaction 5wL/4',
            'Moment over the middle support: wL²/8, hogging',
            'Largest sagging moment: 9wL²/128, near 3L/8 from an end',
            'One simple span of 2L would peak at wL²/2',
            'Continuity cuts the peak moment to a quarter',
          ],
        },
      },
      { say: 'The middle reaction comes from compatibility, as with the propped cantilever. Remove the middle support. The beam of span 2L sags 5w(2L)⁴ ÷ 384EI.' },
      { say: 'The support pushes back with R(2L)³ ÷ 48EI. Set the two equal and R = 5wL/4. The ends take what is left: the total load is 2wL, so each takes 3wL/8.' },
      {
        check: {
          ask: 'Two equal 12 ft spans carry 1 kip/ft over both. What is the reaction at the middle support?',
          replies: ['12 kips', '15 kips', '24 kips'],
          right: 1,
          why: 'R = 5wL/4 = 5 × 1 × 12 ÷ 4 = 15 kips. Two separate simple spans would give only 12 kips at the middle. Continuity pulls extra load to it.',
        },
      },
      { say: 'Now the worst case. With both spans loaded, the middle moment is wL²/8. Load only one span and something odd happens at the far end.' },
      {
        say: 'The loaded span bends over the middle support and tips the far end up. If the far end is only lightly loaded, it can try to lift off its support.',
        board: {
          title: 'Pattern Loading, Equal Spans',
          lines: [
            'Load on span 1 only: R_A = 7wL/16, R_B = 10wL/16',
            'Far end: R_C = −wL/16, negative, so it wants to lift',
            'Both spans loaded: R_C = +3wL/8',
            'Dead load on both spans holds the end down',
            'If it does not, the end needs a hold-down',
          ],
        },
      },
      { pause: 'Any questions so far? Pattern loading surprises people, so ask if the lifting end does not make sense.' },
      {
        lab: {
          title: 'Loading one span, then both',
          at: 1,
          intro: 'Back at the testing machine. Nadia has a light aluminum beam over three scales, two equal spans. Ignore the beam’s own weight.',
          steps: [
            {
              do: 'Load both spans evenly, 160 lb on each',
              ask: 'What does the middle scale read?',
              replies: ['160 lb', '200 lb', '320 lb'],
              right: 1,
              why: 'Each span carries wL = 160 lb. R = 5wL/4 = 5 × 160 ÷ 4 = 200 lb. Continuity piles extra load on the middle support.',
            },
            {
              do: 'Read the end scales',
              see: 'Each end reads 60 lb, which is 3wL/8 = 3 × 160 ÷ 8. The scales total 60 + 200 + 60 = 320 lb, all of the load.',
            },
            {
              do: 'Take the load off span 2, keeping 160 lb on span 1',
              ask: 'What does the scale under the far end C read now?',
              replies: ['0 lb', 'About −10 lb, a pull down on the beam', '80 lb'],
              right: 1,
              why: 'R_C = −wL/16 = −160 ÷ 16 = −10 lb. The loaded span tips the far end up, and the support has to pull down to hold it.',
            },
            {
              do: 'Read the other two scales',
              see: 'The left end reads 70 lb and the middle reads 100 lb. With C at −10 lb the total is 70 + 100 − 10 = 160 lb. Loading one span gave the middle less than loading both, and lifted the far end.',
            },
            {
              do: 'Think about the design check',
              ask: 'Which pattern gives the largest SAGGING moment in span 1?',
              replies: ['Load on span 1 only', 'Load on both spans', 'No live load at all'],
              right: 0,
              why: 'Loading span 2 hogs span 1 and reduces its sag. The most sag in span 1 comes with span 1 loaded and span 2 empty. The most hogging at the middle support comes with both loaded.',
            },
          ],
          record: 'In your own words: why can loading just one span lift the far end of a continuous beam?',
          after: 'That is why codes ask you to try patterns. A single all-loaded run can miss the worst case.',
        },
      },
      { say: 'Two problems. First size a beam to a deflection limit, then find a moment over a middle support.' },
      {
        solve: {
          title: 'Moment of inertia needed',
          prompt: 'A simple span of 16 ft carries a live load of 1.0 kip/ft. The limit is L/360 and E = 29,000 ksi. Use I = 5wL⁴ ÷ (384 E δ) in inches. What is the least I, in in⁴?',
          answer: 95.3,
          tolerance: 0.5,
          unit: 'in⁴',
          hints: [
            'L = 192 in, w = 1.0 ÷ 12 = 0.0833 kip/in, and the limit is 192 ÷ 360 = 0.533 in.',
            '192⁴ = 1.359 × 10⁹. Numerator 5 × 0.0833 × 1.359 × 10⁹; denominator 384 × 29,000 × 0.533.',
          ],
          solution: 'L = 192 in, w = 0.08333 kip/in, δ = 0.5333 in. I = 5 × 0.08333 × 192⁴ ÷ (384 × 29,000 × 0.5333) = 566,231,040 ÷ 5,939,200 = 95.3 in⁴. Any shape with at least that I passes the live-load limit.',
          after: '95.3 in⁴. Now you would look up a beam from the steel tables with at least that.',
        },
      },
      {
        solve: {
          title: 'Moment over the middle support',
          prompt: 'A continuous beam has two 20 ft spans and carries 1.5 kip/ft over both. What is the moment over the middle support, wL²/8, in kip-ft?',
          answer: 75,
          tolerance: 0.5,
          unit: 'kip-ft',
          hints: [
            'Use wL²/8 with L as ONE span, 20 ft.',
            '20² = 400. 1.5 × 400 = 600, and 600 ÷ 8 is the answer.',
          ],
          solution: 'M = wL²/8 = 1.5 × 400 ÷ 8 = 75 kip-ft, hogging. A single 40 ft simple span with the same load would peak at 1.5 × 1,600 ÷ 8 = 300 kip-ft, four times as much.',
          after: '75 kip-ft, against 300 for one long simple span. Continuity is worth a lot.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how to size a beam for stiffness, and what continuity does to the moments.',
          example: 'Set the deflection limit as δ and solve the deflection formula for I. A continuous beam shares moment between spans, so its peak moment is far smaller than a single simple span’s.',
        },
      },
      { say: 'Steel and wood handbooks print these continuous-beam results in tables. Use the table, but now you know where it came from and when it can fail.' },
    ],
    recap: [
      'To size for stiffness, solve δ = 5wL⁴ ÷ 384EI for I using the limit (L/360 live, L/240 total) as δ.',
      'Two equal spans, uniform load: reactions 3wL/8, 5wL/4, 3wL/8; moment over the middle support wL²/8.',
      'Continuity cuts peak moments sharply, here to a quarter of one long simple span’s, but it attracts load and needs compatibility to solve.',
      'Pattern loading: one loaded span can lift a lightly loaded far end, so check each pattern for the worst case.',
    ],
    words: [
      { term: 'continuous beam', means: 'a beam resting on more than two supports' },
      { term: 'hold-down', means: 'a connection that keeps a support from lifting' },
      { term: 'serviceability', means: 'whether a structure works well in use: sag, bounce, cracks' },
      { term: 'live-load deflection limit', means: 'a common limit of L/360 on sag from live load' },
      { term: 'sagging moment', means: 'positive bending, with the bottom of the beam stretched' },
    ],
    homework: {
      deed: 'Predict and then measure the sag of a loaded bookshelf',
      how: '1) Pick a shelf board on two supports and measure its span L, depth b and thickness t in inches. 2) Weigh the books on it with a bathroom scale and divide by the span in feet to get w in lb/ft, then lb/in. 3) Compute I = b t³ ÷ 12. 4) Use E of about 1,000,000 psi for solid pine, about 1,300,000 for plywood, about 400,000 for particleboard. 5) Predict δ = 5wL⁴ ÷ 384EI. 6) Lay a straightedge or tight string along the shelf and measure the real sag at the middle, then compare with your prediction and with L/360. Keep the numbers on one sheet.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ce301-9',
    title: 'Case: can this deck hold a hot tub?',
    minutes: 14,
    goals: [
      'Run a screening check on an existing floor or deck for a new heavy load',
      'Turn a heavy object into psf and compare it with the design load',
      'Write a plain, honest reply to a client',
    ],
    steps: [
      {
        say: 'Unit three is how this work is done for pay. A client emails: can my second-floor deck hold a hot tub? You are the engineer. A hunch will not do.',
        board: {
          title: 'On the Job: The Screening Check',
          lines: [
            'A client asks a yes-or-no question',
            'Screening: a fast hand check, not a design',
            'Gather sizes, spans, use, age and condition',
            'Compare the new demand with what was designed',
            'Tell the client plainly, in writing',
          ],
        },
      },
      { say: 'First, gather facts. How big is the deck and how high? What are the joists, how far do they span, what holds them up? How old is it? Any rot?' },
      {
        say: 'The client sends photos and a few numbers. Everything you calculate from here rests on them, so write them down with the date.',
        board: {
          title: 'The Facts From the Client',
          lines: [
            'Deck 12 ft × 12 ft, 9 ft above the ground, built in 2009',
            'Joists: 2×10s at 16 in on center, spanning 10 ft',
            'Tub: 7 ft × 7 ft, about 400 gallons when full',
            'Shell about 600 lb; three adults about 600 lb',
            'Residential decks are designed for 40 psf live load',
          ],
        },
      },
      { say: 'Step one: weigh the tub. Water is about 8.3 pounds a gallon, so 400 gallons is 3,300 pounds. That is before the shell and the people in it.' },
      {
        say: 'Now turn it into psf. The tub sits on a 7 ft by 7 ft square, so spread its weight over that footprint.',
        board: {
          title: 'Tub Load per Square Foot',
          lines: [
            'Water: 400 gal × 8.3 lb = 3,300 lb',
            'Shell 600 lb + three people 600 lb',
            'Total about 4,500 lb on 7 × 7 = 49 ft²',
            '4,500 ÷ 49 = 92 psf',
            'Deck live load design: 40 psf',
          ],
        },
      },
      {
        check: {
          ask: 'The tub load is 92 psf, and the deck was designed for 40 psf live load. What does that tell you right away?',
          replies: ['The deck is fine, because 92 is close to 40', 'The tub load is over twice what the deck was designed for', 'The tub counts as dead load, so it does not matter'],
          right: 1,
          why: 'Live load design covers people and furniture spread over the deck. 92 psf on the tub’s footprint is 2.3 times that, so it needs a real check.',
        },
      },
      { say: 'Next, one joist under the tub. Joists are 16 inches apart, so each carries a strip 1.33 feet wide. Add 10 psf for the deck boards and the framing.' },
      {
        say: 'Here is the screening check, with the tub’s own load over the whole strip, which is on the cautious side.',
        board: {
          title: 'One Joist Under the Tub',
          lines: [
            'w = (92 + 10) psf × 1.33 ft = 136 lb/ft',
            'M = wL² ÷ 8 = 136(10²) ÷ 8 = 1,700 lb-ft = 20,400 lb-in',
            'A 2×10 is 1.5 × 9.25 in: S = b d² ÷ 6 = 21.4 in³',
            'σ = M ÷ S = 20,400 ÷ 21.4 = 954 psi',
            'Common #2 lumber: roughly 800 to 1,100 psi allowable',
          ],
        },
      },
      { say: 'That is right at the limit for one joist, with no room left for load factors, wet wood or age. And so far we have looked at nothing but the joists.' },
      { say: 'What else carries the tub? The beam, the posts, the footings and the bolts to the house. A deck fails at its weakest link.' },
      {
        check: {
          ask: 'The joist stress came out near the allowable. What is the right conclusion for the client?',
          replies: ['It passes, so go ahead and install the tub', 'Marginal on the joists alone, the rest unchecked: get a licensed engineer to check it', 'Add a fourth person; the margin looks big enough'],
          right: 1,
          why: 'A screening can say no, or not without a full check. It cannot say yes, because the beam, posts, footings and connections are all unchecked.',
        },
      },
      {
        say: 'Notice what you did not do. You did not say it was safe. Only a full design, signed by a licensed engineer after a site visit, can say yes.',
        board: {
          title: 'The Reply to the Client',
          lines: [
            'Answer first: not yet, and why in one sentence',
            'Give the key number: 92 psf against 40 psf',
            'List what must be checked: joists, beam, posts, footings',
            'Say who does it: a licensed engineer, on site',
            'Offer a next step you can really help with',
          ],
        },
      },
      { pause: 'Any questions so far? A screening check is a new idea for many students, so ask if the line between screening and design is unclear.' },
      { say: 'Before you write the reply, one practice number. A smaller joist, a bigger moment, and the stress you would have to put in the note.' },
      {
        solve: {
          title: 'Stress in a smaller joist',
          prompt: 'A 2×8 joist is really 1.5 in wide and 7.25 in deep. The moment on it is 1,200 lb-ft. Using σ = M ÷ S with S = b d² ÷ 6, what is the bending stress, in psi?',
          answer: 1096,
          tolerance: 5,
          unit: 'psi',
          hints: [
            'Convert the moment first: 1,200 lb-ft × 12 = 14,400 lb-in.',
            'S = 1.5 × 7.25² ÷ 6 = 13.14 in³. Divide 14,400 by it.',
          ],
          solution: 'M = 1,200 × 12 = 14,400 lb-in. S = 1.5 × 52.56 ÷ 6 = 13.14 in³. σ = 14,400 ÷ 13.14 = 1,096 psi, right at the top of the 800 to 1,100 psi range, so a 2×8 would be marginal or worse here.',
          after: '1,096 psi, and the units trap, foot-pounds into inch-pounds, is the one people miss.',
        },
      },
      { say: 'Now your reply. Keep it short, kind and honest. Lead with the answer, give the one number that matters, and name who has to check the rest.' },
      {
        code: {
          title: 'Reply to the client',
          kind: 'write',
          prompt: 'Write 4 to 8 sentences to the client. Say the deck should not take the tub yet, give the 92 psf against 40 psf, mention the joists, and say a licensed engineer must check it.',
          starter: 'Hi! Your deck is fine, go ahead and buy the tub. Thanks.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: '4 to 9 sentences', sentences: [4, 9] },
            { name: 'Gives the tub load as 92 psf', uses: '92\\s*psf' },
            { name: 'Gives the design load as 40 psf', uses: '40\\s*psf' },
            { name: 'Mentions the joists', uses: 'joists?', flags: 'i' },
            { name: 'Says an engineer must check it', uses: 'engineer', flags: 'i' },
            { name: 'Makes no guarantee', lacks: '\\b(definitely|guarantee|no problem)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks, then the answer: not yet.',
            'Give the numbers: about 4,500 lb on 49 square feet is 92 psf, and the deck was built for 40 psf.',
            'Close with what to do: do not install it until a licensed engineer has visited and checked every part.',
          ],
          solution: 'Thanks for asking before buying the tub. My quick check says not yet. A full tub, shell and bathers weighs about 4,500 lb on 49 square feet, which is 92 psf, and your deck was built for 40 psf. Even one joist under the tub comes out near its limit, and I have not looked at the beam, posts, footings or the ledger. Please do not install it until a licensed engineer visits the deck and checks every part. I can recommend someone, or help you list what to ask.',
          review: 'The professor looks for the answer first, the one number that matters, joists named, the unchecked parts listed, a licensed engineer named, and no promise that it is safe.',
          after: 'That is a reply a client can act on, and one you could stand behind if anyone asked later.',
        },
      },
      { say: 'Keep your numbers, your assumptions and the date with a copy of the reply. If the tub goes in anyway, the record shows what you said.' },
      {
        explain: {
          ask: 'Explain why a screening check can say no, or not yet, but can never say yes.',
          look: ['screening', 'full check', 'engineer', 'beam', 'weakest'],
          model: 'A screening looks at one part with rough numbers. A deck can fail at any link, the beam, posts, footings or connections, so only a full design by a licensed engineer can say yes.',
        },
      },
      { say: 'That is the job: a small question, careful numbers, and an honest answer in writing.' },
    ],
    recap: [
      'A screening check compares a new load with the design load; it can say no or not yet, never yes.',
      'Turn a heavy object into psf by dividing its weight by its footprint: 4,500 lb on 49 ft² is 92 psf.',
      'Check one member, then list everything else the load reaches: beams, posts, footings and connections.',
      'Reply with the answer first, the key number, what must be checked and who will do it; keep a copy and the date.',
    ],
    words: [
      { term: 'screening check', means: 'a quick hand calculation that flags a problem but does not approve a design' },
      { term: 'footprint', means: 'the floor area an object’s weight is spread over' },
      { term: 'on center (o.c.)', means: 'the spacing between joists, measured from the middle of one to the next' },
      { term: 'ledger', means: 'the board bolted to a house wall that holds one side of a deck' },
      { term: 'licensed engineer', means: 'an engineer legally able to sign and seal a design for the public' },
    ],
    homework: {
      deed: 'Write a one-page screening note on the heaviest thing in your home',
      how: '1) Pick the heaviest object you own that sits on a floor: a filled aquarium, a bookcase full of books, a safe, a big appliance. 2) Find its weight (a label, a spec sheet, or a bathroom scale for small parts; 8.3 lb a gallon for water). 3) Measure its footprint and divide to get psf. 4) Compare with 40 psf, the usual live load for homes (30 for bedrooms). 5) Write five lines: the object, its psf, the comparison, what else the load reaches, and whether you would ask a professional. Do not move heavy things yourself without help. Keep the page.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ce301-10',
    title: 'Case: the model says one thing, your hand check says another',
    minutes: 13,
    goals: [
      'Run quick hand checks on a computer model’s output',
      'Spot a modeling error from a reaction that does not look right',
      'Report what you checked and found in a short message',
    ],
    steps: [
      {
        say: 'Almost no one analyzes a real building by hand. Offices use programs. The job is knowing when the program is wrong, and you can do that now.',
        board: {
          title: 'On the Job: Trust, but Check',
          lines: [
            'Software does the arithmetic, not the thinking',
            'Wrong input gives a confident wrong answer',
            'Hand checks: sums, shapes and bounds',
            'Ten minutes of checking beats a redesign',
            'Report what you checked and what you found',
          ],
        },
      },
      { say: 'Common programs are RISA, SAP2000, ETABS and RAM, and many offices use a spreadsheet for small jobs. All run the same matrix math.' },
      {
        say: 'Case: you are the junior engineer. You modeled two roof beams over three supports, 15 ft each span, 2 kip/ft. Your senior asks, do these look right?',
        board: {
          title: 'The Model’s Output',
          lines: [
            'Two spans of 15 ft, uniform load 2 kip/ft',
            'Reactions printed: A = 15, B = 30, C = 15 kips',
            'Moment over B printed: 0 kip-ft',
            'Largest sagging moment printed: 56.3 kip-ft',
            'It looks tidy. Is it right?',
          ],
        },
      },
      { say: 'Check one: do the reactions add up? 15 + 30 + 15 is 60 kips, and the load is 2 × 30 ft, also 60. Good. But that check proves very little.' },
      {
        check: {
          ask: 'The reactions add up to the total load. What does that prove about the model?',
          replies: ['That the model is right', 'Only that vertical balance holds; the shares could still be wrong', 'Nothing, since loads never match reactions'],
          right: 1,
          why: 'Reactions must add to the load in any model, right or wrong. The check catches missing loads, but not wrong supports, wrong releases or wrong stiffness.',
        },
      },
      { say: 'Check two: shape and share. A continuous beam sends over half its load to the middle support. Exactly half, 30 of 60, smells like two separate beams.' },
      {
        say: 'So run the hand numbers you know from lesson eight.',
        board: {
          title: 'Hand Check: Two Equal Spans',
          lines: [
            'Expect R_B = 5wL/4 = 5(2)(15)/4 = 37.5 kips',
            'Ends: 3wL/8 = 11.25 kips each',
            'Sum: 37.5 + 11.25 + 11.25 = 60 ✓',
            'Expect hogging M_B = wL²/8 = 56.3 kip-ft; sag peaks near 31.6',
            'Printed 30, 15, 15 and M_B = 0: it does not agree',
          ],
        },
      },
      { say: 'The printed answer is exactly two simple spans: 15 at each end, 30 in the middle, no moment over B. The model lost continuity at the middle.' },
      { say: 'The printed sag of 56.3 equals the true support moment only by coincidence. The peak looked fine; the shares and the zero gave the error away.' },
      { say: 'In most programs that means a moment release at the support, or two beams entered separately and never joined. You open the model and look.' },
      { say: 'Sure enough: a pin release at B on both beams. You remove it and rerun, and the program prints 37.5, 11.25 and 56.3. Now it agrees.' },
      {
        check: {
          ask: 'Which input error would make a continuous beam print the reactions of two separate simple spans?',
          replies: ['A moment release at the middle support', 'A wrong value for E', 'Loads entered in the wrong units'],
          right: 0,
          why: 'A release at the middle support lets each beam rotate freely there, so no moment passes between the spans. Wrong units would scale every number, not change the shares.',
        },
      },
      {
        say: 'Keep a few checks in your pocket and use them on every model, however small.',
        board: {
          title: 'The Checks',
          lines: [
            'Sum of reactions equals the total load',
            'Sketch the deflected shape: does it look right?',
            'Bounds: sagging moment between wL²/24 and wL²/8',
            'Recompute one value by hand',
            'Units: kips and inches, or kips and feet, never mixed',
          ],
        },
      },
      { say: 'The result goes to a person: a few lines to your senior on what you checked, found and changed. That note is part of the project record.' },
      {
        say: 'Here is a short message of the right kind.',
        board: {
          title: 'A Short Message to the Senior',
          lines: [
            'Subject: Roof beam model, reactions corrected',
            'Found: pin releases at B made two simple spans',
            'Hand check: R_B should be 37.5 kips, not 30',
            'Fixed and rerun: R_B = 37.5, M_B = 56.3 kip-ft',
            'Attached: hand calc page, before and after output',
          ],
        },
      },
      { pause: 'Any questions so far? Hand checks feel slow until the first time one saves you, so ask what you want to see.' },
      { say: 'Two problems on the same kind of error. In both, the program printed the simple-span answer for a continuous beam.' },
      {
        solve: {
          title: 'What should the middle reaction be?',
          prompt: 'A program prints reactions of 12, 24 and 12 kips for two equal 10 ft spans carrying 2.4 kip/ft. Using R_B = 5wL/4, what should the middle reaction be, in kips?',
          answer: 30,
          tolerance: 0.2,
          unit: 'kips',
          hints: [
            'w = 2.4 kip/ft and L = 10 ft for one span.',
            '5 × 2.4 × 10 = 120. Divide by 4.',
          ],
          solution: 'R_B = 5wL/4 = 5 × 2.4 × 10 ÷ 4 = 30 kips. The printed 24 is wL, the answer for two simple spans. The ends should be 3wL/8 = 9 kips each, not 12.',
          after: '30 kips, not 24. The program’s number equals wL, the signature of a lost continuity.',
        },
      },
      {
        solve: {
          title: 'What should the moment over B be?',
          prompt: 'The program also prints M_B = 0 for the same beam. What should the moment over the middle support be, using wL²/8, in kip-ft?',
          answer: 30,
          tolerance: 0.2,
          unit: 'kip-ft',
          hints: [
            'L is one span, 10 ft, and w is 2.4 kip/ft.',
            '10² = 100. 2.4 × 100 = 240, and 240 ÷ 8 is the answer.',
          ],
          solution: 'M_B = wL²/8 = 2.4 × 100 ÷ 8 = 30 kip-ft, hogging. A printed zero over an interior support of a continuous beam is always a red flag.',
          after: '30 kip-ft. A zero where a hogging moment belongs tells you the beam was cut.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three quick hand checks you would run on any computer model of a beam.',
          example: 'Add the reactions and compare them with the total load, sketch the deflected shape, and recompute one number by hand from a standard formula.',
        },
      },
      { say: 'The program is a tool, and you are the engineer. It does not get to be right just because it printed something.' },
    ],
    recap: [
      'Programs do the arithmetic but trust your input; a wrong release, support or unit produces a confident wrong answer.',
      'Summing reactions to the load is necessary but proves little: check the shares, the shape and the bounds as well.',
      'For two equal spans the middle reaction should be 5wL/4; a printed value of wL means continuity was lost.',
      'Report each check in a few lines: what you checked, what you found and what you changed.',
    ],
    words: [
      { term: 'hand check', means: 'a quick calculation done independently to test a computer result' },
      { term: 'release', means: 'a setting that stops a member from passing moment at a joint' },
      { term: 'model', means: 'the set of members, supports and loads entered into analysis software' },
      { term: 'bound', means: 'a quick upper or lower limit an answer must fall between' },
      { term: 'deflected shape', means: 'a sketch of how a structure bends under load' },
    ],
    homework: {
      deed: 'Build a beam spreadsheet and check it against wL²/8',
      how: '1) Open a spreadsheet (Excel, or Google Sheets, which is free). 2) Put span L, uniform load w, and a point load P at distance a in labeled cells. 3) Compute the reactions R_A and R_B with moments. 4) Make a column of x from 0 to L every 0.5 ft. 5) In the next columns compute shear V(x) = R_A − w x − P (if x > a) and moment M(x) = R_A x − w x²/2 − P (x − a) (if x > a). 6) Chart V and M. 7) With P = 0, check that the largest M matches wL²/8, and with w = 0 that it matches P a b ÷ L. Save the file; it is the first tool of your own.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ce301-11',
    title: 'Field problem: the plumber’s notch',
    minutes: 14,
    goals: [
      'Judge a notch or hole in a joist by where it sits along the span',
      'Estimate how much a notch raises the bending stress',
      'Write the field report and the repair in terms a contractor can use',
    ],
    steps: [
      {
        say: 'Real problems arrive from the field, not from a textbook. Today a contractor texts you photos, and you have to say whether a floor is in trouble.',
        board: {
          title: 'On the Job: A Field Problem',
          lines: [
            'Look, measure and photograph first',
            'Ask: how big, how deep and where along the span?',
            'Then calculate, not before',
            'Give a repair the contractor can build',
            'Write it up with photos and numbers',
          ],
        },
      },
      { say: 'The case: a plumber notched the bottom of two 2×10 floor joists to run a drain pipe. The owner says the floor now feels bouncier. What do you do?' },
      { say: 'Before any math, go and look, with a tape and a camera. Measure the notch’s depth and length, and where it sits along the span.' },
      { say: 'Where matters as much as how big. Moment peaks at midspan and is zero at the supports. A notch near an end spares the moment; midspan hits it hard.' },
      {
        say: 'The residential code puts limits on exactly this. Check the edition your jurisdiction has adopted, but the rule of thumb looks like this.',
        board: {
          title: 'Notches and the Code (IRC)',
          lines: [
            'Notch on top or bottom: no deeper than 1/6 the depth',
            'And never in the middle third of the span',
            'Notch at the end of a joist: no deeper than 1/4 the depth',
            'Bored hole: no wider than 1/3 the depth',
            'And at least 2 in from the top and bottom edges',
          ],
        },
      },
      { say: 'A 2×10 is 9.25 in deep, so a sixth is about 1.5 in. This plumber cut 2 in, at midspan: past the limit, in the worst possible spot.' },
      {
        say: 'Now put a number on it. The moment at midspan is unchanged, but the section there is smaller, and section modulus goes as depth squared.',
        board: {
          title: 'What the Notch Does',
          lines: [
            'Depth 9.25 in; a 2 in notch leaves 7.25 in',
            'S = b d² ÷ 6 falls from 21.4 to 13.1 in³',
            'Stress rises by (9.25 ÷ 7.25)² = 1.63 times',
            'About 63% more stress at the worst section',
            'Same moment, much smaller section',
          ],
        },
      },
      { say: 'And that is a generous estimate. Square corners at a notch concentrate stress, and a crack can start in the corner and run along the grain.' },
      {
        check: {
          ask: 'A notch at midspan leaves 0.8 of a joist’s depth. How does the bending stress at that section compare?',
          replies: ['About 25% higher', 'About 56% higher', 'About 20% higher'],
          right: 1,
          why: 'S is proportional to depth squared, so it falls to 0.8² = 0.64 of its value. The stress rises by 1 ÷ 0.64 = 1.56 times, about 56% more.',
        },
      },
      { say: 'Now the same notch near a support. The moment there is small, so bending is no problem. But shear is largest there, and the notch removes wood.' },
      {
        check: {
          ask: 'A notch 6 inches from a joist’s end, in the bottom. Which worry is larger?',
          replies: ['Bending, because the notch is deep', 'Shear, because it is largest near a support and the notch cuts wood there', 'Neither matters near a support'],
          right: 1,
          why: 'Moment is small near a support, so bending is not the issue. Shear is greatest there, so the cut wood and the notch’s corners are what to look at.',
        },
      },
      {
        say: 'The usual repair is to sister the joist: fasten a new full-depth board alongside the damaged one to carry the load past the notch.',
        board: {
          title: 'The Repair: Sistering',
          lines: [
            'New board the same depth, same or better grade',
            'Runs past the notch well beyond each side',
            'Glued and fastened as the engineer specifies',
            'Bears on the supports, or well beyond the notch',
            'The pipe stays: it passes through a drilled hole, not a notch',
          ],
        },
      },
      { say: 'Do not guess at a repair. Fastener type and spacing matter. Your sketch should say exactly what to build, so the inspector can check it.' },
      {
        say: 'Then the written record. Contractors and inspectors work from what is on paper, and so does anyone who comes later.',
        board: {
          title: 'The Field Report',
          lines: [
            'Date, address, who was present',
            'What you saw: photos with a tape in the picture',
            'What you measured: depths, lengths and positions',
            'What it means: stress or sag against the limit',
            'What to do: the repair, with a sketch',
          ],
        },
      },
      { pause: 'Any questions so far? If you wonder how an engineer decides what is safe to leave alone, ask me now.' },
      {
        lab: {
          title: 'Measuring a floor’s sag with a level',
          at: 2,
          intro: 'Walk over to the survey line. Ezra has a level set up and a rod ready to read the floor over the joists, to measure the sag the owner feels.',
          steps: [
            {
              do: 'Read the rod at each end of a joist',
              see: 'The rod stood on the floor over the bearing reads 4.52 ft at both ends. The two readings fix a straight line between the supports.',
            },
            {
              do: 'Read the rod at midspan',
              see: 'At midspan the 14 ft joist reads 4.57 ft. A bigger reading means the rod stands lower, so the joist has sagged below the line.',
            },
            {
              do: 'Work out the sag',
              ask: 'The sag is the midspan reading minus the end reading. How many inches is that?',
              replies: ['0.05 in', '0.6 in', '5 in'],
              right: 1,
              why: '4.57 − 4.52 = 0.05 ft. The rod reads feet, so 0.05 × 12 = 0.6 in.',
            },
            {
              do: 'Compare with the limit',
              ask: 'The span is 168 in and the total-load limit is L ÷ 240. Is 0.6 in within it?',
              replies: ['Yes: the limit is 0.70 in', 'No: the limit is 0.47 in', 'No: the limit is 0.07 in'],
              right: 0,
              why: '168 ÷ 240 = 0.70 in, so 0.6 in is within it. A floor can pass the sag limit and still feel lively, which is a stiffness question for the engineer.',
            },
            {
              do: 'Read the notched joist',
              see: 'A notched joist reads 4.60 ft at midspan: 0.08 ft, about 1.0 in of sag, past the 0.70 in limit. The notch has cost real stiffness, and the level proves it.',
            },
          ],
          record: 'In your own words: why measure the sag before deciding on a repair?',
          after: 'A number on paper turns a worry into a fact, and it gives the repair a target to beat.',
        },
      },
      { say: 'Two problems from the field: the stress at a notch, and the limit you compare the sag with.' },
      {
        solve: {
          title: 'Stress at the notch',
          prompt: 'A 2×10 joist (1.5 in wide) is notched to 7.25 in deep at midspan, where the moment is 1,500 lb-ft. Using S = b d² ÷ 6, what is the bending stress there, in psi?',
          answer: 1370,
          tolerance: 10,
          unit: 'psi',
          hints: [
            'Convert the moment: 1,500 lb-ft × 12 = 18,000 lb-in.',
            'S = 1.5 × 7.25² ÷ 6 = 13.14 in³. Divide 18,000 by it.',
          ],
          solution: 'M = 1,500 × 12 = 18,000 lb-in. S = 1.5 × 52.56 ÷ 6 = 13.14 in³. σ = 18,000 ÷ 13.14 = 1,370 psi. That is above the 800 to 1,100 psi range of common lumber, so the notched section is overstressed.',
          after: '1,370 psi, well past the range. The notch is a real problem at midspan.',
        },
      },
      {
        solve: {
          title: 'The sag limit',
          prompt: 'A joist spans 12 ft. The total-load deflection limit is L ÷ 240. What is the limit, in inches?',
          answer: 0.6,
          tolerance: 0.01,
          unit: 'in',
          hints: [
            'Convert the span to inches first: 12 ft = 144 in.',
            '144 ÷ 240 is the limit.',
          ],
          solution: 'L = 12 × 12 = 144 in. 144 ÷ 240 = 0.6 in. A measured sag of 0.45 in would be within it, and 0.8 in would not.',
          after: '0.6 in. Always convert the span to inches before you divide.',
        },
      },
      {
        note: {
          prompt: 'In your own words: where on a joist a notch does the least harm, and why.',
          example: 'Near a support, where the bending moment is small. Never at midspan, where the moment is largest and a smaller section means much higher stress.',
        },
      },
      { say: 'A field problem is solved by looking, measuring, calculating and writing it down. The math is the short part.' },
    ],
    recap: [
      'Where a notch sits matters: moment peaks at midspan and shear peaks at the supports, so notch near the ends if at all.',
      'The IRC limits a top or bottom notch to 1/6 of the depth, outside the middle third; end notches 1/4; holes 1/3 of the depth.',
      'Stress goes up as the square of the lost depth: a notch leaving 0.8 of the depth gives about 56% more stress.',
      'Measure first, write a field report with photos and numbers, and give the contractor a repair sketch such as a sistered joist.',
    ],
    words: [
      { term: 'joist', means: 'one of the parallel beams that carry a floor or ceiling' },
      { term: 'notch', means: 'a cut taken out of the edge of a member' },
      { term: 'sistering', means: 'fastening a new member alongside a damaged one to share its load' },
      { term: 'field report', means: 'a written record of a site visit with photos, measurements and findings' },
      { term: 'bearing', means: 'the place where a member rests on its support' },
      { term: 'inspector', means: 'an official who checks that work meets the adopted code' },
    ],
    homework: {
      deed: 'Measure the sag of a shelf, floor or rail and write a field note',
      how: '1) Pick a long shelf, a tabletop, a floor across a room, or a porch rail you can safely reach. 2) Pull a string tight along it from end to end, or lay a long straightedge on it. 3) Measure the gap at the middle with a ruler, and the span with a tape. 4) Compute L ÷ 360 and L ÷ 240 in inches and compare. 5) Take a photo with the tape in it. 6) Write a one-page field note: date, what, measurements, comparison, and what you would do. If you see cracks, rot or a floor sagging past L ÷ 240, tell the owner and ask a professional. Do not climb or open walls. Keep the note.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ce301-12',
    title: 'The calc package, the checker and the duty to speak up',
    minutes: 13,
    goals: [
      'Lay out a calculation sheet another engineer can follow',
      'Recompute a key number to check a colleague’s work',
      'Say what you do when you find an error in work already sent out',
    ],
    steps: [
      {
        say: 'So far you can find forces. Employers care just as much about three more things: calculations anyone can follow, a checker, and speaking up.',
        board: {
          title: 'On the Job: What Makes It Professional',
          lines: [
            'Every result lives in a written calculation',
            'Someone else checks it',
            'A licensed engineer signs and seals the design',
            'Public safety comes first',
            'Errors found early cost little; found late, a lot',
          ],
        },
      },
      { say: 'A calculation sheet has the same parts on every job. A cold reader should see in two minutes what you computed and whether it passes.' },
      {
        say: 'Here are the parts, top to bottom.',
        board: {
          title: 'A Calculation Sheet',
          lines: [
            'Header: project, member, date, your initials',
            'Purpose: what is checked, in one line',
            'Inputs: loads, spans and materials, with their sources',
            'Work: the formula first, then numbers with units',
            'Result: demand against capacity, PASS or FAIL',
          ],
        },
      },
      { say: 'Look at inputs. Write where each number came from: "live load 40 psf, IRC table" or "span measured on site, 3/4". A number with no source is a guess.' },
      {
        say: 'Here is a short sheet for the floor beam of lesson five, set out the way an office would.',
        board: {
          title: 'Sheet: Floor Beam B2',
          lines: [
            'Check: simple span 24 ft, beams 8 ft apart',
            'Loads: D = 60 psf, L = 50 psf (given by the architect)',
            'w_u = 1.2(0.48) + 1.6(0.40) = 1.216 kip/ft',
            'M_u = w_u L² ÷ 8 = 1.216(24²) ÷ 8 = 87.6 kip-ft',
            'Capacity 110 kip-ft: ratio 0.80, PASS',
          ],
        },
      },
      {
        check: {
          ask: 'Which entry on a calculation sheet makes it easiest for a checker to find a mistake?',
          replies: ['Only the final answer, to save space', 'The source and units of every input', 'A paragraph on how hard the problem was'],
          right: 1,
          why: 'A checker works from your inputs. If each has a source and units, a wrong value, a wrong unit or a missing load stands out at once.',
        },
      },
      { say: 'Next, the checker. On a real job a second engineer checks the first one’s work. Anyone can slip, and a bridge is no place for a typo.' },
      { say: 'A good check is independent. The checker does not just reread. She recomputes a key number another way, such as from the other end.' },
      { say: 'In the U.S., plans for most buildings and bridges must be signed and sealed by a Professional Engineer, a PE, who takes legal responsibility.' },
      { say: 'To become one you pass the FE exam, work under a PE for years, usually about four, and pass the PE exam. States differ; check your board.' },
      {
        say: 'Engineers’ codes of ethics put public safety first. That is not decoration. It tells you what to do when something goes wrong.',
        board: {
          title: 'The Duty to Speak Up',
          lines: [
            'Public safety comes first, ahead of schedule and cost',
            'Found an error? Tell your supervisor at once',
            'Write down what you found, when, and what you did',
            'Never hide a mistake or bend a number to pass',
            'A real danger that is ignored goes further up',
          ],
        },
      },
      { say: 'The fallen walkway on the wall is the reminder. A change in how the hanger rods connected doubled one joint’s load, and no one checked it.' },
      {
        check: {
          ask: 'You find an arithmetic error in your own calculation after the drawings have gone out. What is the right move?',
          replies: ['Tell your supervisor now, document it and correct the drawings', 'Wait to see if the contractor notices', 'Quietly fix it on the next set and say nothing'],
          right: 0,
          why: 'Public safety comes first. Report it at once, record what and when, and correct the drawings. Hiding an error only makes it costlier and more dangerous later.',
        },
      },
      { pause: 'Any questions so far? Ethics can feel abstract, so ask for any example you want me to walk through.' },
      { say: 'Two problems in the role of the checker. First recompute someone’s number, then judge a ratio.' },
      {
        solve: {
          title: 'Check a colleague’s sheet',
          prompt: 'A sheet says: simple span 18 ft, uniform load 1.2 kip/ft, M_max = 97.2 kip-ft. Recompute M_max = wL² ÷ 8, in kip-ft.',
          answer: 48.6,
          tolerance: 0.1,
          unit: 'kip-ft',
          hints: [
            '18² = 324. 1.2 × 324 = 388.8.',
            'Divide 388.8 by 8.',
          ],
          solution: 'M_max = 1.2 × 324 ÷ 8 = 48.6 kip-ft. The sheet’s 97.2 is exactly double: the author divided by 4 instead of 8. A checker who recomputes catches that in thirty seconds.',
          after: '48.6, so the sheet is wrong by a factor of two. Time to call the author, kindly.',
        },
      },
      {
        solve: {
          title: 'Demand against capacity',
          prompt: 'A member has a factored demand of 87.6 kip-ft and a design capacity of 110 kip-ft. What is the demand-to-capacity ratio? A ratio over 1.0 fails.',
          answer: 0.8,
          tolerance: 0.01,
          hints: [
            'Ratio = demand ÷ capacity.',
            '87.6 ÷ 110.',
          ],
          solution: 'Ratio = 87.6 ÷ 110 = 0.796, or 0.80. That is under 1.0, so the member passes with 20 percent to spare.',
          after: '0.80: a pass. Engineers often write the ratio on the sheet so anyone can see the margin at a glance.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what makes a calculation checkable, and what you do when you find a mistake in work already sent.',
          example: 'Each input has a source and units, and the formula is shown before the numbers. If I find a mistake, I tell my supervisor at once, record it and correct the drawings.',
        },
      },
      { say: 'Clear sheets, honest checking and the nerve to speak up are what make a good engineer. The math is only the start.' },
    ],
    recap: [
      'A calculation sheet has a header, a purpose, sourced inputs with units, the work and a result with a pass or fail.',
      'A real check is independent: the checker recomputes a key number by another route rather than rereading.',
      'In the U.S., a licensed Professional Engineer signs and seals a design after the FE exam, years of experience and the PE exam.',
      'Public safety comes first: report a found error at once, record it, and correct the drawings; never hide it.',
    ],
    words: [
      { term: 'calculation sheet', means: 'a written record of the inputs, work and result of an engineering check' },
      { term: 'demand-to-capacity ratio', means: 'the load effect divided by the member’s design strength; over 1.0 fails' },
      { term: 'PE', means: 'Professional Engineer, a licensed engineer who may sign and seal designs' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a license' },
      { term: 'independent check', means: 'a second person’s recomputation by a different route' },
    ],
    homework: {
      deed: 'Write one calc sheet for a real beam and have someone check it',
      how: '1) Choose a real beam or shelf at home: a shelf, a curtain rod, a bed slat, a porch rail. 2) Write the sheet: header, purpose, inputs with sources (measured span, weight from a scale), the formula, the numbers with units, and the result. 3) Compute the moment wL² ÷ 8 or PL ÷ 4. 4) Give the page to a friend or family member and ask them to recompute just the moment by themselves, without looking at your answer. 5) Compare, fix any difference, and have them write their initials as checker. Keep the signed sheet.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ce301-13',
    title: 'Project: plan a craft-stick truss bridge',
    minutes: 14,
    goals: [
      'Set a brief, a shape and two success numbers for a small truss bridge',
      'Predict the force in every member per pound of load',
      'Write a safe, fair test plan before building anything',
    ],
    steps: [
      {
        say: 'Unit four is one project, yours to keep. You will design a small truss bridge, predict its forces by hand, build it, test it carefully and report it.',
        board: {
          title: 'Your Project',
          lines: [
            'A craft-stick truss bridge: analyze, build, test, report',
            'Four lessons: plan, build, improve, show',
            'You predict first, then the bridge answers',
            'About $10 and a few evenings',
            'Keep every number: it becomes your portfolio',
          ],
        },
      },
      { say: 'Why this project? It uses everything: load paths, truss forces, stiffness, a hand check and a written report. And an employer can see it in one photo.' },
      {
        say: 'First the brief. A project without one is a hobby, and an engineer writes the brief down before cutting anything.',
        board: {
          title: 'The Brief',
          lines: [
            'Span: 12 in between two stacks of books',
            'Load: a bucket hung from the middle bottom joint',
            'Material: craft sticks and white wood glue',
            'Two identical trusses side by side, tied together',
            'Goal: carry as much as possible; know how it sags',
          ],
        },
      },
      {
        say: 'Here is the shape: the same Warren truss you solved in lesson six, at a smaller size. Three bottom joints, two top joints, seven members.',
        board: {
          title: 'The Shape (inches)',
          lines: [
            'A(0,0)  B(6,0)  C(12,0)  D(3,4.5)  E(9,4.5)',
            'Bottom chord AB and BC; top chord DE',
            'Diagonals AD, DB, BE, EC',
            'Diagonal length √(3² + 4.5²) = 5.41 in',
            'Double every length for a 24 in span',
          ],
        },
      },
      { say: 'Two trusses stand side by side, so each carries half the bucket. Analyze one truss with half the load, then double the result for the whole bridge.' },
      {
        say: 'The load hangs at joint B. By symmetry the reactions are each half of it, and joint A gives the rest. Here are the forces per pound on one truss.',
        board: {
          title: 'Forces Per Pound on One Truss',
          lines: [
            'Load P hangs at B; reactions P/2 each',
            'Top chord DE: 0.667 P, compression',
            'End diagonals AD and EC: 0.601 P, compression',
            'Inner diagonals DB and BE: 0.601 P, tension',
            'Bottom chord AB and BC: 0.333 P, tension',
          ],
        },
      },
      {
        check: {
          ask: 'One truss carries 12 lb at its bottom middle joint, with the same shape as ours. What is the force in the top chord DE?',
          replies: ['4 lb tension', '8 lb compression', '8 lb tension'],
          right: 1,
          why: 'DE carries 0.667 P in compression: 0.667 × 12 = 8 lb. The top chord squeezes, as in any bending member, and it is the long compression member to watch.',
        },
      },
      { say: 'Now predict the weak links. Squeezed members can buckle sideways, and glued joints often let go first. Your test will tell you which.' },
      { say: 'Next, a test plan. Safety goes in writing at the start. An employer would want to see that you thought about it before you loaded anything.' },
      {
        say: 'Here is a plan that is safe, simple and fair.',
        board: {
          title: 'Test Plan and Safety',
          lines: [
            'Rest the bridge on two stacks of books, 12 in apart',
            'Bucket on a string at joint B; add water in steps',
            'Weigh every step; cap the test near 25 lb',
            'Safety glasses on; hands and face clear of the bridge',
            'Cushions below, so nothing lands on a foot or floor',
          ],
        },
      },
      { say: 'The cap matters. If it holds 25 pounds, you stop, and the result is "held 25 pounds" with its sag. That is a fine result, and nobody gets hurt.' },
      { say: 'A fair test uses the same steps every time, reads the sag at the same spot, and changes one thing at a time. Write those rules now.' },
      {
        check: {
          ask: 'Which of these is a good success criterion for the bridge?',
          replies: ['Holds 25 lb with a sag under 1/8 in', 'It looks strong', 'It uses as many sticks as possible'],
          right: 0,
          why: 'A success criterion is a number you can measure. "Looks strong" cannot be tested, and more sticks says nothing about whether the bridge works.',
        },
      },
      { say: 'L over 360 for a 12 inch span is 0.033 inches, too small to read with a ruler. So choose a sag you can measure, like an eighth of an inch.' },
      { pause: 'Any questions so far? Plan the project now, while it is cheap to change, and ask me anything about the brief.' },
      { say: 'Two numbers for your plan. The first is a member length for your cutting list, the second a force for your table.' },
      {
        solve: {
          title: 'Cutting list: a diagonal',
          prompt: 'The bridge has span 12 in and depth 4.5 in. Diagonal AD runs from A (0, 0) to D (3, 4.5). How long is it, in inches?',
          answer: 5.41,
          tolerance: 0.02,
          unit: 'in',
          hints: [
            'Use Pythagoras: the horizontal run is 3 in and the rise is 4.5 in.',
            '3² + 4.5² = 9 + 20.25 = 29.25. Take the square root.',
          ],
          solution: 'Length = √(3² + 4.5²) = √29.25 = 5.41 in. Cut each diagonal to that length, and check it against your full-size drawing before gluing.',
          after: '5.41 in. Cut from your drawing, not by eye.',
        },
      },
      {
        solve: {
          title: 'Force in the top chord',
          prompt: 'The bucket and water weigh 15 lb, so each truss carries half. Using F_DE = 0.667 × the load on that truss, what is the force in DE of one truss, in lb?',
          answer: 5,
          tolerance: 0.05,
          unit: 'lb',
          hints: [
            'The load on one truss is 15 ÷ 2 = 7.5 lb.',
            '0.667 × 7.5 is the answer.',
          ],
          solution: 'Load on one truss = 15 ÷ 2 = 7.5 lb. F_DE = 0.667 × 7.5 = 5.0 lb, in compression. It is the largest force in the truss, so this is the member to build stout.',
          after: '5.0 lb of compression in the top chord: the member your test is most likely to challenge.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what you will measure, what the two success numbers are, and which member you predict will fail first.',
          example: 'I will measure the load carried and the sag at the middle joint. My goals are 25 lb and 1/8 in. I think the top chord will buckle first because it is squeezed.',
        },
      },
      { say: 'A good plan makes the rest easy. Next time, you build.' },
    ],
    recap: [
      'A project starts with a written brief: span, load, material, number of trusses and a goal you can measure.',
      'For this Warren truss, per pound at joint B: top chord 0.667 P in compression, diagonals 0.601 P, bottom chord 0.333 P in tension.',
      'Write the safety plan first: glasses, a load cap, clear hands and face, cushions below, and weigh every step.',
      'Choose success numbers you can read with a ruler and a scale, and plan a fair test before you build.',
    ],
    words: [
      { term: 'brief', means: 'the written statement of what a design must do' },
      { term: 'success criterion', means: 'a measurable number that says whether the design worked' },
      { term: 'cutting list', means: 'the list of parts and their lengths to cut before building' },
      { term: 'test plan', means: 'the steps, limits and safety rules written down before a test' },
      { term: 'fair test', means: 'a test that changes one thing at a time and repeats everything else' },
    ],
    homework: {
      deed: 'Draw your bridge, list materials and write the test plan',
      how: '1) Get about 60 jumbo craft sticks (6 in), white wood glue, string, a small bucket, a kitchen or bathroom scale, wax paper and safety glasses; this is about $10 to $15. If you cannot buy sticks, use stiff cardboard strips. 2) Draw the 12 in truss full size on paper with joints A to E. 3) Compute every member length and make a cutting list. 4) Make the force-per-pound table for one truss. 5) Write the test plan: steps, 25 lb cap, safety rules, how you will read the sag. 6) Write your two success numbers. Keep the pages.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ce301-14',
    title: 'Project: build the bridge and run the first test',
    minutes: 14,
    goals: [
      'Build two matching trusses to a drawing and tie them together',
      'Run a stepped load test and record the sag at each step',
      'Say where and how the bridge failed, if it did',
    ],
    steps: [
      {
        say: 'Today you build and test. Craft counts here: a joint a quarter inch off is a different truss. Do it carefully, and write everything down.',
        board: {
          title: 'Build, Then Test',
          lines: [
            'Build to your drawing, not by eye',
            'Weigh the bridge when it is done',
            'Let the glue cure fully before loading',
            'Load in small steps and record each one',
            'Stop at your cap, however well it holds',
          ],
        },
      },
      {
        say: 'Tape your full-size drawing to a table with wax paper over it, so the glue does not stick, and build each truss flat on top of it.',
        board: {
          title: 'Building Tips',
          lines: [
            'Cut and label every stick: AB, AD, DE and so on',
            'Lay them flat on the drawing; glue only at joints',
            'Add a second stick on the other face of each joint',
            'Use a little glue; too much just adds weight',
            'Cure each truss overnight before lifting it',
          ],
        },
      },
      { say: 'Joint design matters. Sticks overlapped and glued face to face pass force through a large area. Ends just touching are the weak way.' },
      {
        say: 'Build two identical trusses. Stand them upright 3 or 4 inches apart and tie them together at top and bottom with crosspieces.',
        board: {
          title: 'Two Trusses, Tied',
          lines: [
            'A truss is stiff in its own plane only',
            'Tie the top chords together with crosspieces',
            'Tie the bottom chords the same way',
            'Without ties, a squeezed chord bows sideways',
            'Check the trusses stand square and upright',
          ],
        },
      },
      {
        check: {
          ask: 'Two trusses stand side by side with no crosspieces. What is the danger under load?',
          replies: ['They tip or buckle sideways', 'They carry twice the load', 'Nothing, since trusses are flat'],
          right: 0,
          why: 'A truss is stiff only in its own plane. The squeezed top chord wants to bow out sideways, and crosspieces brace it against that.',
        },
      },
      { say: 'Weigh the finished bridge and write it down. The load carried divided by the bridge’s own weight is how contests compare bridges.' },
      {
        say: 'Now the sag. Stand a ruler upright beside joint B and tape a pencil to the joint, pointing at it. That is a simple gauge.',
        board: {
          title: 'Reading the Sag',
          lines: [
            'Ruler stands upright on the table beside joint B',
            'A pencil taped to B points at the ruler',
            'Read to the nearest 1/16 in, or 0.06 in',
            'Sag = loaded reading − unloaded reading',
            'Wait ten seconds after each step before reading',
          ],
        },
      },
      {
        say: 'Set up a table for the test and fill it in as you go.',
        board: {
          title: 'The Test Table',
          lines: [
            'Columns: step, water added, total load P in lb',
            'Next column: ruler reading and sag at B',
            'Notes: sounds, cracks, any joint that moves',
            'Step the load by about 5 lb up to your cap',
            'At the end: what failed first, or "held"',
          ],
        },
      },
      { say: 'Add the load slowly. After each step wait ten seconds, then read. Watch the joints as well as the ruler, and listen for creaks.' },
      {
        check: {
          ask: 'Why wait ten seconds after each load step before reading the sag?',
          replies: ['The bridge keeps settling, and an early reading is still changing', 'The ruler needs time to warm up', 'The glue needs to dry further under load'],
          right: 0,
          why: 'Wood and glued joints creep and settle under a new load. Reading at once gives a number that is still moving, so you could not repeat it.',
        },
      },
      { say: 'If something creaks or a joint opens, stop, take the load off and photograph it. A safe test is a test you can stop at any step.' },
      { say: 'When it fails, and it may not, look at where. A glued joint, or a squeezed stick bowed out? Write what you saw before you invent a story.' },
      { say: 'Failures are information. Keep the broken pieces and take photos. Every design rule you will ever use began as a test like this one.' },
      { pause: 'Any questions so far? Ask about the build or the test now, because the test only runs once on this bridge.' },
      {
        lab: {
          title: 'Two joints, one pull',
          at: 0,
          intro: 'Come over to the demonstration table. Nadia has two glued pairs of wood strips: one butted end to end, one lapped face to face. She will pull each.',
          steps: [
            {
              do: 'Pull the butt joint',
              see: 'The strips touch only at their end faces. It lets go at a small pull, and the glue line breaks clean, with almost no wood torn.',
            },
            {
              do: 'Predict the lap joint',
              ask: 'The strips overlap 1 in over their whole width. Which joint carries more, and why?',
              replies: ['The lap, with far more glued area to share the force', 'The butt, because the force goes straight through', 'Both the same, since glue is glue'],
              right: 0,
              why: 'Glue strength depends on how much surface is glued. A lap spreads the force over a much larger area than an end face.',
            },
            {
              do: 'Pull the lap joint',
              see: 'It holds until the wood itself tears. Torn fibers on both faces mean the joint was as strong as the wood, and you cannot ask more of a joint than that.',
            },
            {
              do: 'Compare the glued areas',
              ask: 'The strips are 1/2 in wide and 0.06 in thick. The butt glues 1/2 × 0.06 in², the lap 1/2 × 1 in². About how many times more area is that?',
              replies: ['About 2 times', 'About 17 times', 'About 100 times'],
              right: 1,
              why: '0.5 × 1 = 0.5 in² for the lap and 0.5 × 0.06 = 0.03 in² for the butt. 0.5 ÷ 0.03 is about 17 times more glued area.',
            },
          ],
          record: 'In your own words: why should your bridge’s joints overlap instead of butting?',
          after: 'That one fact is why real structures use lapped plates and bolts at connections, and not bare ends.',
        },
      },
      { say: 'Two practice numbers you will compute from your own test. Use these to see how the arithmetic goes.' },
      {
        solve: {
          title: 'Load to weight',
          prompt: 'A bridge weighs 0.4 lb and carried 25 lb before the test was stopped. How many times its own weight did it carry?',
          answer: 62.5,
          tolerance: 0.5,
          unit: 'times',
          hints: [
            'Divide the load carried by the bridge’s weight.',
            '25 ÷ 0.4.',
          ],
          solution: '25 ÷ 0.4 = 62.5. The bridge carried 62.5 times its own weight, a strong result for glued sticks, and it is the number contests rank by.',
          after: '62.5 times its weight. Your number depends on your build, and that is the point.',
        },
      },
      {
        solve: {
          title: 'Stiffness from a reading',
          prompt: 'The pointer reads 4.00 in with no load and 4.25 in at 15 lb. Stiffness is load ÷ sag. What is it, in lb per inch?',
          answer: 60,
          tolerance: 0.5,
          unit: 'lb/in',
          hints: [
            'Sag = 4.25 − 4.00 = 0.25 in.',
            '15 ÷ 0.25.',
          ],
          solution: 'Sag = 4.25 − 4.00 = 0.25 in. Stiffness k = 15 ÷ 0.25 = 60 lb per inch. A stiffer bridge has a bigger k.',
          after: '60 lb/in. Next lesson you will plot k over the whole test.',
        },
      },
      {
        explain: {
          ask: 'Explain how you make a bridge test fair and safe.',
          look: ['same', 'steps', 'one thing', 'safety', 'record'],
          model: 'Use the same load steps and the same place to read the sag every time, and change only one thing between tests. Wear glasses, cap the load, keep hands and face clear and record every step.',
        },
      },
      { say: 'You built it, you loaded it, you wrote it down. That is a real engineer’s afternoon.' },
    ],
    recap: [
      'Build to a full-size drawing, lap and double the joints, tie two trusses together and let the glue cure before loading.',
      'Weigh the bridge, load in steps, wait ten seconds, and read the sag at the same spot every time.',
      'Failures are data: photograph them, keep the pieces, and note which member or joint failed first.',
      'Stiffness is load ÷ sag; the strength-to-weight ratio is load carried ÷ the bridge’s own weight.',
    ],
    words: [
      { term: 'lap joint', means: 'a joint where two pieces overlap face to face and are glued or bolted' },
      { term: 'bracing', means: 'extra members that keep a structure from tipping or buckling sideways' },
      { term: 'stiffness', means: 'how much load it takes to bend a structure one inch: load ÷ sag' },
      { term: 'strength-to-weight ratio', means: 'the load a structure carries divided by its own weight' },
      { term: 'cure', means: 'the time glue needs to reach its full strength' },
    ],
    homework: {
      deed: 'Build the bridge, weigh it and run the first stepped test',
      how: '1) Build two trusses on your wax-paper drawing, doubling the joints, then let them cure overnight. 2) Stand them 3 to 4 in apart and tie top and bottom with crosspieces. 3) Weigh the bridge. 4) Set up the sag gauge (ruler and pencil) at joint B. 5) Rest the bridge on two book stacks 12 in apart. With glasses on and a cushion below, hang the bucket and add water in 5 lb steps, waiting ten seconds and recording the sag each time, up to 25 lb or the failure. 6) Photograph the result, especially any break. Fill in your test table. Stop at once if anything looks unsafe.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ce301-15',
    title: 'Project: compare, find the weak link, improve and retest',
    minutes: 13,
    goals: [
      'Plot load against sag and read stiffness from it',
      'Find the weak link from where the bridge failed',
      'Change one thing, retest and report the gain honestly',
    ],
    steps: [
      {
        say: 'You have data. Now the engineering begins. Did the bridge behave the way your hand analysis said it would, and where is it weak?',
        board: {
          title: 'Check and Improve',
          lines: [
            'Compare what you predicted with what happened',
            'Find the weak link from the break',
            'Change ONE thing and test again',
            'Report the gain in numbers',
            'Report the limits honestly too',
          ],
        },
      },
      { say: 'Your hand analysis said which members carry the most. A truss of craft sticks is too rough to predict the exact sag, so we check the pattern instead.' },
      {
        say: 'Start with the plot. It shows the bridge’s behavior at a glance, and it is the most useful picture in a test report.',
        board: {
          title: 'Plot the Test',
          lines: [
            'Load P along the bottom, sag up the side',
            'A straight line: the bridge is behaving elastically',
            'A bend: a joint is slipping or a member is yielding',
            'Stiffness k = load ÷ sag, the slope of the line',
            'The same slope on a retest means the same bridge',
          ],
        },
      },
      { say: 'Look at your plot. Early on it should be nearly straight. If it curves over, joints are creeping or sticks are cracking. That bend is a warning.' },
      {
        check: {
          ask: 'Your load and sag plot is a straight line up to 15 lb, then bends over. What does the bend suggest?',
          replies: ['The ruler is broken', 'The bridge got stiffer', 'Something in the bridge is starting to give'],
          right: 2,
          why: 'Steady slope means steady stiffness. A line that curves toward more sag per pound means a joint is slipping or a member is cracking or yielding.',
        },
      },
      { say: 'Now the weak link. From the break and your force table, list the three most loaded members, and compare them with where it actually failed.' },
      {
        say: 'The match, or mismatch, tells you what to fix.',
        board: {
          title: 'Finding the Weak Link',
          lines: [
            'Rank members by force per pound: DE, then AD and EC',
            'Mark on a photo where it failed',
            'Failed at a heavily loaded member: make it stronger',
            'Failed at a joint: the joint design is the weak link',
            'Failed sideways: it needs bracing',
          ],
        },
      },
      { say: 'Choose ONE improvement: a second layer on the top chord, longer laps at the joints, or bracing. Change only one thing, so you know what helped.' },
      {
        check: {
          ask: 'You thicken the top chord and also lengthen the laps, and the bridge holds more. What can you conclude?',
          replies: ['The top chord was the weak link', 'Longer laps are always better', 'Nothing certain: two changes at once hide which one mattered'],
          right: 2,
          why: 'With two changes you cannot tell which one helped, or whether one hurt. One change per test is how engineers learn what works.',
        },
      },
      { say: 'Build a twin with the one change, or strengthen your bridge if it held. Same sticks, glue, cure time, load steps and place to read the sag.' },
      { say: 'Report the improvement honestly. One test of one bridge is a data point, not proof. If you can build two of each, say how much they varied.' },
      {
        say: 'Here is the layout for a fair comparison.',
        board: {
          title: 'A Fair Comparison',
          lines: [
            'Original: weight, load carried, stiffness, what failed',
            'Improved: the same four numbers',
            'Change made: one sentence',
            'Gain: percent change in load and in weight',
            'Honest limits: one bridge each, hand-built',
          ],
        },
      },
      { say: 'Percent change is the new value minus the old, divided by the old. Say it went from 18 lb to 24 lb: six divided by eighteen is 33 percent.' },
      { pause: 'Any questions so far? Ask about the plot or the comparison, because the report in the next lesson builds on both.' },
      { say: 'Two numbers to practice on, the same two you will compute from your own tests.' },
      {
        solve: {
          title: 'Percent gain',
          prompt: 'The original bridge carried 18 lb. The improved bridge carried 24 lb. What is the percent gain in load?',
          answer: 33.3,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Gain = new − old = 24 − 18 = 6 lb.',
            'Divide by the old value, 18, and multiply by 100.',
          ],
          solution: 'Gain = 24 − 18 = 6 lb. 6 ÷ 18 = 0.333, so a 33.3 percent gain in load. Check the weight too: a gain bought with twice the sticks is a weaker result.',
          after: '33.3 percent. Always pair a gain in load with what it cost in weight.',
        },
      },
      {
        solve: {
          title: 'Stiffness from two points',
          prompt: 'At 5 lb the sag was 0.06 in, and at 15 lb it was 0.19 in. What is the stiffness between those two points, in lb per inch?',
          answer: 76.9,
          tolerance: 0.5,
          unit: 'lb/in',
          hints: [
            'Use the changes: ΔP = 15 − 5 = 10 lb and Δsag = 0.19 − 0.06 = 0.13 in.',
            '10 ÷ 0.13.',
          ],
          solution: 'ΔP = 10 lb and Δsag = 0.13 in. k = 10 ÷ 0.13 = 76.9 lb per inch. Using two points avoids any small offset in the first reading.',
          after: '76.9 lb/in. Two points, one slope, no zero error.',
        },
      },
      {
        note: {
          prompt: 'In your own words: where your bridge was weakest and the one change you will test.',
          example: 'My bridge failed at a glued joint at the top chord, so the joint design was the weak link. I will lap the joints longer and keep everything else the same.',
        },
      },
      { say: 'Test, find, change one thing, retest: that loop is the whole of engineering development. You just ran it.' },
    ],
    recap: [
      'Plot load against sag: a straight line means elastic behavior, a bend warns that something is giving, and its slope is the stiffness.',
      'Find the weak link by comparing where the bridge failed with the members that carried the most force.',
      'Change one thing, retest with identical steps, and report the gain as a percent along with the cost in weight.',
      'Say the limits: one hand-built bridge of each design is a data point, not proof.',
    ],
    words: [
      { term: 'weak link', means: 'the member or joint that fails first and so sets the strength of the whole' },
      { term: 'elastic', means: 'springing back when the load is removed, with sag proportional to load' },
      { term: 'percent gain', means: 'the change divided by the old value, times 100' },
      { term: 'retest', means: 'running the same test again after a single change' },
      { term: 'variation', means: 'the spread between repeated builds or tests of the same design' },
    ],
    homework: {
      deed: 'Plot your test, name the weak link, change one thing and retest',
      how: '1) Plot load against sag from your test table on paper or in a spreadsheet. 2) Find the slope between two points to get the stiffness. 3) Mark on a photo where it failed, or its most stressed part if it did not. 4) Decide the weak link and choose ONE change: a second layer on one chord, longer laps, or bracing. 5) Build the changed twin, or strengthen the original, and retest with the same steps, glasses and the same 25 lb cap. 6) Fill in the comparison table: weights, loads, stiffness, percent gain. If the first bridge held the full 25 lb, compare the sag at 25 lb and the bridge weights instead of the load carried. Keep the plots, photos and table.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ce301-16',
    title: 'Project: finish, report and show your work',
    minutes: 13,
    goals: [
      'Write a one-page report that gives the answer first',
      'Turn the project into a résumé line and a two-minute interview story',
      'Name what to learn next in structures',
    ],
    steps: [
      {
        say: 'The engineering is done. Now the part that gets you hired: telling it. Engineers write short reports, and the good ones fit on one page.',
        board: {
          title: 'Finish and Show',
          lines: [
            'One page that tells the whole story',
            'A photo, a table and a plot',
            'A résumé line with numbers',
            'A two-minute way to say it',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the page. A reader should know the result in five seconds and the details in two minutes.',
        board: {
          title: 'The One-Page Report',
          lines: [
            'Title and date, one clear line',
            'Goal: what you built and your two success numbers',
            'Method: the analysis, the build, the test steps',
            'Results: table and plot, prediction against measured',
            'Conclusion: what failed, what changed, what you learned',
          ],
        },
      },
      { say: 'Lead with the answer. The first lines say how much it held, how heavy it was and what you learned. The details follow for anyone who wants them.' },
      { say: 'Include one honest limit. "One bridge of each design, hand-built" beats claiming more than your test shows. People trust honest engineers.' },
      {
        check: {
          ask: 'Which belongs at the very top of a one-page report?',
          replies: ['A list of every tool you used', 'The result: a 0.4 lb bridge held 25 lb', 'Your school’s name in large letters'],
          right: 1,
          why: 'The reader’s first question is what happened. Put the result at the top with its key numbers, then the method and details below.',
        },
      },
      { say: 'Now the résumé. One line, with an action, a method and a number. The number is what makes it believable.' },
      {
        say: 'Here are three versions of the same line, from weak to best.',
        board: {
          title: 'Résumé Lines',
          lines: [
            'Weak: "Built a bridge for fun"',
            'Better: "Built and tested a craft-stick truss bridge"',
            'Best: add the method and the result, with numbers',
            'Name the tools: hand calculations, a spreadsheet',
            'Link the one-page report or photos',
          ],
        },
      },
      { say: 'A portfolio can be a shared folder or one page with your report, photos and calc sheets. Keep it organized so a reader can open it in seconds.' },
      {
        say: 'In an interview, tell it as a story. A common shape is called STAR, and it fits two minutes.',
        board: {
          title: 'The STAR Story',
          lines: [
            'Situation: what the project was',
            'Task: what you were trying to find out',
            'Action: what you analyzed, built and tested',
            'Result: the numbers, and what you changed',
            'Lesson: what you would do next time',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your bridge. Which answer is strongest?',
          replies: ['It was fun and it turned out well', 'I followed a video exactly', 'I predicted the top chord would fail; a joint did, so I lengthened the laps and gained 33%'],
          right: 2,
          why: 'It shows a prediction, a surprise, a reasoned change and a number. Interviewers want to hear how you think, not just that the project existed.',
        },
      },
      { say: 'Be ready to explain the analysis aloud: reactions first, then joints, then a check at a joint you did not use. You practiced that in lesson six.' },
      { say: 'What next? CE 305, Concrete & Steel Design, uses these forces to size real members. After graduating, the FE exam is the first step to licensure.' },
      { say: 'Beyond class, look for a student chapter of ASCE. Many run bridge and canoe contests, and a hand-built bridge is the perfect first entry.' },
      { say: 'Keep the broken pieces and the photos. One day you will set them on an interviewer’s table, and nobody will doubt you have done this.' },
      { pause: 'Any questions so far? Ask about the report, the résumé line or the interview, before you write them yourself.' },
      { say: 'One number for your line, then the line itself. First the ratio that makes it strong.' },
      {
        solve: {
          title: 'The number for your résumé line',
          prompt: 'Your bridge held 24 lb and weighs 0.4 lb. How many times its own weight did it carry?',
          answer: 60,
          tolerance: 0.5,
          unit: 'times',
          hints: [
            'Divide the load carried by the bridge’s weight.',
            '24 ÷ 0.4.',
          ],
          solution: '24 ÷ 0.4 = 60. The bridge carried 60 times its own weight. A number like that belongs on the page, because it is easy to remember and easy to check.',
          after: '60 times its weight. Use your own number from your own test.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences, 12 to 45 words, that say what you did on the bridge project with a number in it. Use an action verb and not "worked on".',
          starter: 'Worked on a bridge project for school.',
          tests: [
            { name: 'Between 12 and 45 words', words: [12, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Uses an action verb', uses: '(analy[sz]ed|built|tested|measured|designed)', flags: 'i' },
            { name: 'Names the bridge or truss', uses: '(truss|bridge)', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: '\\b(responsible for|worked on|helped with)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Analyzed, Built, Tested.',
            'Add the method (hand analysis, load test) and one number (the load, the weight, or the gain).',
          ],
          solution: 'Analyzed truss forces by hand, then built and load-tested a craft-stick bridge that held 24 lb at 0.4 lb own weight, 60 times its weight.',
          review: 'The professor looks for an action verb, the method, a real number and a plain, honest claim with no "worked on".',
          after: 'That line is true, specific and easy to check, which is what a reader looks for in the half minute they give a résumé.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the story of your project in three sentences, as you would tell it in an interview.',
          example: 'I wanted to know whether my truss analysis matched a real test, so I built a craft-stick bridge and loaded it in steps. A joint failed before the chord I predicted, so I lengthened the laps. It then held a third more.',
        },
      },
      { say: 'You analyzed, built, tested, improved and told it. That is the whole loop, and you now have something real to show for the course.' },
    ],
    recap: [
      'A one-page report leads with the result, then goal, method, table and plot, and one honest limit.',
      'A résumé line gives an action, a method and a number: analyzed by hand, built and load-tested, held 24 lb at 0.4 lb.',
      'Tell the project as a STAR story: situation, task, action, result and what you would change.',
      'Next steps: CE 305 for design, the FE exam toward licensure, and a student chapter of ASCE for contests.',
    ],
    words: [
      { term: 'one-page report', means: 'a short written summary that puts the result first' },
      { term: 'portfolio', means: 'a collection of your work that you can show an employer' },
      { term: 'STAR', means: 'a way to tell a story: situation, task, action, result' },
      { term: 'ASCE', means: 'the American Society of Civil Engineers, with student chapters at many colleges' },
      { term: 'licensure', means: 'the process of earning the legal right to sign engineering designs' },
    ],
    homework: {
      deed: 'Finish your report and résumé line, and show it to one person',
      how: '1) Write the one-page report: result at the top, then goal, method, your table and plot, the improvement, and one honest limit. 2) Add two photos, the original and the improved bridge. 3) Write your résumé line and a two-sentence version for an interview. 4) Put the report, photos and your calculation sheets in one folder you can share. 5) Tell the project aloud for two minutes to a friend, family member, teacher or mentor, and ask what they remember. 6) Keep the bridge. Optional reading on becoming an engineer: the FE exam page.',
      link: 'https://ncees.org/engineering/fe/',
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
  {
    ask: 'A floor beam carries a dead load of 0.4 kip/ft and a live load of 0.5 kip/ft. What is the LRFD factored load, 1.2D + 1.6L?',
    replies: ['0.90 kip/ft', '1.24 kip/ft', '1.28 kip/ft', '1.44 kip/ft'],
    right: 2,
    why: '1.2(0.4) + 1.6(0.5) = 0.48 + 0.80 = 1.28 kip/ft. No factors gives 0.90, swapped factors give 1.24, and 1.6 on the sum gives 1.44.',
  },
  {
    ask: 'A symmetric triangular truss has joints A(0,0), B(6,8) and C(12,0), a 20 kip load down at B, a pin at A and a roller at C. What is the force in the bottom chord AC?',
    replies: ['7.5 kips tension', '7.5 kips compression', '12.5 kips tension', '16.7 kips tension'],
    right: 0,
    why: 'Each reaction is 10 kips. AB rises 8 in a length of 10, so it carries 10 ÷ 0.8 = 12.5 kips in compression. Its horizontal part, 12.5 × 0.6 = 7.5, is balanced by AC in tension.',
  },
  {
    ask: 'A 10 ft simply supported beam carries 1 kip/ft over its whole length and a 6 kip load at midspan. What is the maximum moment?',
    replies: ['15.0 kip-ft', '27.5 kip-ft', '12.5 kip-ft', '55.0 kip-ft'],
    right: 1,
    why: 'By superposition the point load gives PL/4 = 15 kip-ft and the uniform load wL²/8 = 12.5 kip-ft. Both peak at midspan, so they add: 27.5 kip-ft.',
  },
  {
    ask: 'A simple span carries a uniform load. Its span grows 20% and the sag limit stays L/360. About how much more moment of inertia does it need?',
    replies: ['20% more', '44% more', '107% more', '73% more'],
    right: 3,
    why: 'Required I = 5wL⁴ ÷ (384E × L/360), so it grows as L³: 1.2³ = 1.73. If the limit stayed a fixed number of inches it would grow as L⁴, about 2.07 times.',
  },
  {
    ask: 'Two equal 20 ft spans carry 1.6 kip/ft over both. What is the reaction at the middle support, using R = 5wL/4?',
    replies: ['32 kips', '20 kips', '40 kips', '64 kips'],
    right: 2,
    why: 'R = 5wL/4 = 5 × 1.6 × 20 ÷ 4 = 40 kips. Two separate simple spans would give only wL = 32 kips at the middle; continuity pulls extra load onto it.',
  },
  {
    ask: 'A spa weighs 4,000 lb filled and sits on an 8 ft by 8 ft pad on a deck designed for 40 psf live load. What is the right first conclusion?',
    replies: [
      'It is 62.5 psf, above the 40 psf design, so a full check is needed before use',
      'It is 62.5 psf, but decks always have enough reserve, so it is fine',
      'It is 15.6 psf, far under 40, so it is fine',
      'It is 250 psf, so the deck must collapse',
    ],
    right: 0,
    why: '4,000 ÷ 64 = 62.5 psf, over 1.5 times the design live load. A screening says "not without a full check", never "it is probably fine".',
  },
  {
    ask: 'Two equal 15 ft spans carry 2 kip/ft. A program prints reactions of 15, 30 and 15 kips, but the hand value for the middle is 37.5. What is the likeliest cause?',
    replies: ['A wrong value for E', 'Continuity lost at the middle support, such as a release, so the spans act separately', 'The loads were entered twice', 'The deflection limit is too tight'],
    right: 1,
    why: '15, 30, 15 is exactly two simple spans: wL/2 at each end and wL in the middle. The reactions still add to 60 kips, so only a hand check against 5wL/4 caught the error.',
  },
  {
    ask: 'A joist is notched at midspan, removing one quarter of its depth, so the section is now 0.75 of the depth. About how much does the bending stress there rise?',
    replies: ['About 25% more', 'About 33% more', 'About 56% more', 'About 78% more'],
    right: 3,
    why: 'S depends on depth squared, so it falls to 0.75² = 0.56 of its value and the stress rises by 1 ÷ 0.56 = 1.78 times: about 78% more. Midspan is the worst place for a notch.',
  },
  {
    ask: 'You find an arithmetic error in your own calculation after the drawings have gone out. What is the right move?',
    replies: ['Wait to see if anyone notices', 'Quietly fix it on the next drawing set', 'Tell your supervisor at once, document it and correct the drawings', 'Delete the old sheet so no one is confused'],
    right: 2,
    why: 'Public safety comes first. Report it at once, record what and when, and correct the drawings. Hiding an error only makes it costlier and more dangerous later.',
  },
  {
    ask: 'After your craft-stick bridge breaks you add a second layer to the top chord and rebuild it. What makes the retest a fair comparison?',
    replies: [
      'Test it with a bigger bucket so the gain shows',
      'Change only that one thing and repeat the same load steps and the same sag-reading spot',
      'Load it faster so the glue has no time to creep',
      'Also lengthen the span to see how it copes',
    ],
    right: 1,
    why: 'To know what helped, change one thing and keep everything else the same: the sticks, glue, cure time, load steps and where the sag is read.',
  },
];
