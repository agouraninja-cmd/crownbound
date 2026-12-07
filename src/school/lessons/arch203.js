// ARCH 203 — Structures for Architects & Builders. Professor Meena Seshadri, the
// Cutaway Room, in the Sawtooth Studios. Sixteen lessons in four units and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'arch203-1',
    title: 'Forces, equilibrium and reactions',
    minutes: 13,
    goals: [
      'Trace a load from the roof to the ground, and name the kinds of load',
      'Use balance of forces and moments to find the reactions on a beam',
      'Turn a floor load in psf into a load per foot on one joist',
    ],
    steps: [
      {
        say: "Welcome to Structures. You don't need calculus. You need honest arithmetic, a habit of drawing the forces, and respect for gravity.",
        board: {
          title: 'Forces, Equilibrium and Reactions',
          lines: [
            'A load is a force, and it must reach the ground',
            'Equilibrium: nothing moves, so everything balances',
            'Reactions: what the supports push back with',
            'Every beam problem starts by finding them',
          ],
        },
      },
      { say: "We measure force in pounds. A kip is 1,000 pounds. Loads spread over an area are in pounds per square foot, psf; along a member, pounds per foot, plf." },
      {
        say: "Engineers sort loads by how they behave. The sorting matters, because the code treats each kind differently.",
        board: {
          title: 'Kinds of load',
          lines: [
            'Dead: weight of the building itself. It never leaves.',
            'Live: people, furniture, things that come and go',
            'Snow, wind, earthquake: from the weather and the ground',
            'U.S. residential code: 40 psf live (30 in bedrooms)',
            'A wood floor: roughly 10 psf dead. Check your code edition.',
          ],
        },
      },
      {
        check: {
          ask: 'A heavy tile floor is laid in a bedroom. Which load went up?',
          replies: ['Live load, because people walk on it', 'Dead load, because the tile stays for good', 'Wind load, because tile is heavy', 'None, because supports carry everything'],
          right: 1,
          why: 'Dead load is permanent weight. Tile and its mortar bed now add to it forever. The people walking on it are live load, and that has not changed.',
        },
      },
      {
        say: "Now the idea that runs this whole course: every load needs a continuous path to the ground. Break the path anywhere and something falls.",
        board: {
          title: 'A load path',
          lines: [
            'Snow on the roof sheathing',
            'rafters or trusses',
            'walls and headers',
            'floor beams and posts',
            'foundation, then the soil',
          ],
        },
      },
      { say: "In a house, I walk the path with my finger, top to bottom. Wherever my finger jumps into thin air, there's a beam missing." },
      {
        say: "Now balance. If a structure sits still, the forces on it add up to zero, and so do the turning effects. Those two statements solve beams.",
        board: {
          title: 'Equilibrium',
          lines: [
            'Forces: up = down (ΣFy = 0)',
            'Moment = force × distance, in lb-ft',
            'Turning: clockwise = counterclockwise (ΣM = 0)',
            'Pick any pivot point you like. Pick a helpful one.',
          ],
        },
      },
      { say: "Picture a seesaw. A 50-pound child sits 6 feet left of the pivot, a 75-pound child 4 feet right. 300 against 300. It balances." },
      { say: "Keep your units honest. Pounds times feet is pound-feet. Mixing inches and feet in one line is the slip I see most, so write the unit every time." },
      {
        say: "A simple beam rests on two supports. Each support pushes up. Those pushes are the reactions. Take moments about the left support.",
        board: {
          title: 'Beam, one point load',
          lines: [
            '12 ft beam, 600 lb at 4 ft from the left support',
            'Moments about left: R_right × 12 = 600 × 4',
            'R_right = 2400 ÷ 12 = 200 lb',
            'Forces: R_left = 600 − 200 = 400 lb',
            'The nearer support carries more. It makes sense.',
          ],
        },
      },
      {
        check: {
          ask: 'A 10 ft beam carries 1,000 lb at 2 ft from the left support. What are the reactions?',
          replies: ['Left 500 lb, right 500 lb', 'Left 200 lb, right 800 lb', 'Left 800 lb, right 200 lb', 'Left 1,000 lb, right 0'],
          right: 2,
          why: 'Moments about the left: R_right × 10 = 1,000 × 2, so R_right = 200. Then R_left = 800. The load is near the left, so the left carries most.',
        },
      },
      {
        say: "A floor load is spread out. A uniform load of w pounds per foot over a span L totals wL, acting at the middle. Each support takes half.",
        board: {
          title: 'Uniform load and tributary width',
          lines: [
            'w = 100 plf on 12 ft: total 1,200 lb, 600 lb each end',
            'A joist carries the strip halfway to each neighbor',
            'Joists at 16 in: w = psf × 16 ÷ 12',
            '50 psf × 1.33 ft = 66.7 plf on each joist',
          ],
        },
      },
      { pause: "Any questions so far? Moments trip up almost everyone the first time. Ask now." },
      {
        lab: {
          title: 'Weighing an air handler on its posts',
          at: 2,
          intro: "Come to the mechanical bay. Pilar has set an air handler on a beam with a scale under each post. Watch the scales while she moves it.",
          steps: [
            {
              do: 'Set the air handler at mid-span',
              see: 'The 300 lb unit sits halfway along a 10 ft beam. Both scales read 150 lb. Together they equal the unit. Nothing is lost or gained.',
            },
            {
              do: 'Slide it 2 ft from the left post',
              ask: 'Predict the left scale. Take moments about the right post.',
              replies: ['60 lb', '150 lb', '240 lb'],
              right: 2,
              why: 'R_left × 10 = 300 × 8, so R_left = 240 lb. The unit is 8 ft from the right post and only 2 ft from the left, so the left post carries most of it.',
            },
            {
              do: 'Read the right scale',
              see: 'It reads 60 lb. Add the two: 240 + 60 = 300. The reactions always add up to the load on the beam.',
            },
            {
              do: 'Push the unit right over the left post',
              see: 'The left scale reads 300 lb and the right one almost nothing. The load now goes straight down one post and the beam carries none of it.',
            },
            {
              do: 'Choose the post that needs the bigger footing',
              ask: 'With the unit near the left post, which footing is under more load?',
              replies: ['The left one', 'The right one', 'Both equally'],
              right: 0,
              why: 'The footing under the 240 lb reaction carries four times the 60 lb one. Reactions go down the post into the foundation, so size each footing to its own.',
            },
          ],
          record: 'In your own words: where does a load go when it sits close to one support?',
          after: 'That is the first step in every structural check. Find the reactions, then find what the members do.',
        },
      },
      { say: "Notice what you just did. You drew the loads down, the reactions up, and made the sums come out zero. That drawing has a name: the free body." },
      {
        solve: {
          title: 'One floor joist, one reaction',
          prompt: 'A floor carries 50 psf (dead plus live). Joists span 12 ft and sit 16 in apart. How many pounds does each end of ONE joist push up with? Use `w = psf × spacing in feet`.',
          answer: 400,
          unit: 'lb',
          hints: [
            'Spacing in feet is 16 ÷ 12 = 1.33 ft. So w = 50 × 1.33 = 66.7 plf.',
            'Total on the joist is 66.7 × 12 = 800 lb. A uniform load splits evenly between the two ends.',
          ],
          solution: 'w = 50 psf × (16 ÷ 12) ft = 66.7 plf. Total = 66.7 × 12 = 800 lb. Uniform load: each end carries half, so 400 lb.',
          after: '400 pounds at each end. That is the load the wall or beam under the joist must carry for every joist it touches.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a load path, and what two balance rules let you find reactions?',
          example: 'A load path is the chain of members that carries a load to the ground. The forces up equal the forces down, and the turning effects around any point cancel.',
        },
      },
      { say: "Next time we ask what the beam itself feels while it carries all this: where it is squeezed, where it is stretched, and why depth matters." },
    ],
    recap: [
      'Loads are dead (permanent), live (come and go) or environmental (snow, wind, quake). Each needs a continuous path to the ground.',
      'A structure at rest has forces summing to zero and moments summing to zero. Take moments about a support to find a reaction.',
      'A uniform load wL splits evenly between two end supports. Joist load per foot is psf times spacing in feet.',
    ],
    words: [
      { term: 'dead load', means: 'the permanent weight of the structure and finishes' },
      { term: 'live load', means: 'the weight of people and things that come and go' },
      { term: 'load path', means: 'the chain of members carrying a load to the ground' },
      { term: 'moment', means: 'a turning effect: force times its distance from a pivot' },
      { term: 'reaction', means: 'the upward push of a support against a load' },
      { term: 'tributary width', means: 'the strip of floor a single joist or beam carries' },
    ],
    homework: {
      deed: 'Weigh a plank on two bathroom scales to find reactions',
      how: 'Lay a long board (a 2x8 or a shelf) across two bathroom scales. Zero out the board if your scales allow, or note its weight. Stand or set a heavy bag at three spots: the middle, one third along, and near one end. Write both scale readings each time. Check that they add up to the load, and that each reading matches what moments predict.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'arch203-2',
    title: 'Beams and columns: bending, shear and buckling',
    minutes: 13,
    goals: [
      'Say where a loaded beam is in tension, compression and shear',
      'Explain why depth matters so much, and compute bending stress',
      'Explain why a slender column buckles, and what stops it',
    ],
    steps: [
      {
        say: "Last time we found the reactions. Now we ask what the member feels. That decides whether it holds, and how big it must be.",
        board: {
          title: 'Beams and Columns',
          lines: [
            'Three stresses: tension, compression, shear',
            'Bending: one face stretched, the other squeezed',
            'Depth is strength: deeper beams carry far more',
            'Slender columns buckle before they crush',
          ],
        },
      },
      { say: "Stress is force spread over the area that carries it, in pounds per square inch (psi). A member fails when stress reaches what the material can take." },
      {
        say: "Copy the three basic actions. Every structural member, however fancy, does some mix of these.",
        board: {
          title: 'Three basic actions',
          lines: [
            'Tension: pulled apart (hangers, cables, a beam’s bottom)',
            'Compression: squeezed (columns, a beam’s top)',
            'Shear: layers sliding past each other (bolts, beam ends)',
            'Stress = force ÷ area (psi)',
          ],
        },
      },
      { say: "Press a ruler between two books and push down in the middle. The top edge is squeezed shorter, the bottom stretched longer. Between, nothing." },
      {
        check: {
          ask: 'A plank bridges a ditch and sags under a walker. Which face of the plank is in tension?',
          replies: ['The top face', 'The bottom face', 'Only the two ends', 'Every part equally'],
          right: 1,
          why: 'A sagging beam stretches on the bottom and squeezes on top. That is why you never cut a notch in the bottom of a joist near its middle.',
        },
      },
      {
        say: "For a uniform load the worst bending is at the middle, the worst shear at the supports. Here are the formulas you'll use all course.",
        board: {
          title: 'Simple beam, uniform load w, span L',
          lines: [
            'Shear at the supports: V = wL ÷ 2',
            'Bending moment at the middle: M = wL² ÷ 8',
            'Stress from bending: f = M ÷ S  (S, section modulus)',
            'Sag grows with L⁴: double the span, sag ×16',
          ],
        },
      },
      {
        say: "S depends on the shape. For a rectangle of width b and depth d, S = b·d²/6. The depth is squared. That is the whole reason joists stand on edge.",
        board: {
          title: 'Depth is strength',
          lines: [
            'S = b × d² ÷ 6      (inches, so S is in in³)',
            '2x10 is really 1.5 × 9.25 in',
            'On edge: S = 1.5 × 9.25² ÷ 6 = 21.4 in³',
            'Flat: S = 9.25 × 1.5² ÷ 6 = 3.5 in³. Six times weaker.',
            'Stiffness grows even faster: depth cubed (about 38 times)',
          ],
        },
      },
      {
        say: "Put it together. A 2x10 joist spans 12 ft under 60 plf. Moment M = 60 × 144 ÷ 8 = 1,080 lb-ft. Convert to pound-inches: ×12, so 12,960.",
        board: {
          title: 'Bending stress, worked',
          lines: [
            'M = wL² ÷ 8 = 60 × 12² ÷ 8 = 1,080 lb-ft',
            'M = 1,080 × 12 = 12,960 lb-in',
            'f = M ÷ S = 12,960 ÷ 21.4 = 606 psi',
            'Joist lumber takes roughly a thousand psi, by grade',
            'So this joist works, with room to spare',
          ],
        },
      },
      { say: "Sag matters too. A floor can be strong and still bounce. Codes commonly limit sag under live load to the span divided by 360. Depth fights sag best." },
      {
        check: {
          ask: 'Same joist, same load per foot. The span goes from 8 ft to 16 ft. How much more does it sag?',
          replies: ['2 times as much', '4 times as much', '8 times as much', '16 times as much'],
          right: 3,
          why: 'Sag grows with the fourth power of the span. Doubling the span is 2 × 2 × 2 × 2 = 16. Moment only grows four times, but sag runs away faster.',
        },
      },
      { say: "Shear is worst near the supports. So never cut a big notch in a joist's end. Codes limit notches and holes, so check yours." },
      {
        say: "Now columns. A short, stout post crushes. A long, slender one bows sideways first, and suddenly. That bowing is buckling.",
        board: {
          title: 'Columns buckle',
          lines: [
            'Short and stout: crushes (limit is material strength)',
            'Long and slender: buckles (limit is stiffness)',
            'Euler: P = π² E I ÷ (K L)²',
            'Double the length: one quarter the load',
            'Brace it at mid-height (weak way): four times the load',
          ],
        },
      },
      { say: "In Euler's formula, E is the material's stiffness and I the shape's (moment of inertia). K sets how the ends are held, and L is the length." },
      {
        check: {
          ask: 'A wall of 2x4 studs is 8 ft tall. Why does nailing sheathing to them help the studs carry load?',
          replies: ['It makes each stud stronger in tension', 'It braces the thin direction so they cannot bow out', 'It adds dead load that holds them down', 'It keeps the studs from drying out'],
          right: 1,
          why: 'A stud is 1.5 in thick one way and 3.5 in the other. It buckles the thin way first. Sheathing nailed on holds it from bowing in that direction.',
        },
      },
      { pause: "Questions? Section modulus and moment of inertia are new words for many people. Better to ask now." },
      {
        lab: {
          title: 'Bending a foam beam, buckling a card',
          at: 0,
          intro: "Come to the demonstration table. I have a foam beam with lines drawn on it, a stack of books, and strips of card. We will see the stresses.",
          steps: [
            {
              do: 'Bend the foam beam over the books',
              see: 'The lines on the top crowd together. The lines on the bottom spread apart. A line through the middle keeps its length.',
            },
            {
              do: 'Decide where a crack would start',
              ask: 'Foam tears more easily when stretched. Where would the beam crack first?',
              replies: ['In the top face', 'In the bottom face', 'Exactly in the middle'],
              right: 1,
              why: 'The bottom is stretched, in tension, and the foam is weak there. Wood is the same: it fails first on the stretched face, which is why notching the bottom is risky.',
            },
            {
              do: 'Load a ruler lying flat, then on its edge',
              see: 'Flat, the ruler sags a full inch under the mug. On edge, with the same mug, it hardly moves. Same ruler, same weight, wildly different.',
            },
            {
              do: 'Stand a 6 in strip of stiff card on end and load it',
              see: 'It carries a small stack of coins without a change. The card itself is nowhere near crushing.',
            },
            {
              do: 'Try a 12 in strip of the same card, same stack',
              ask: 'Why did the long strip fail under a load the short one carried easily?',
              replies: ['It was weaker material', 'It buckled: it bowed sideways because it is slender', 'The book got heavier'],
              right: 1,
              why: 'Same card, same width. Length is the only change. Buckling load falls with the square of the length, so doubling it leaves a quarter of the capacity.',
            },
          ],
          record: 'In your own words: how do bending and buckling differ from crushing?',
          after: 'Buckling is sudden. A column does not warn you the way a sagging beam does, so engineers give it extra margin.',
        },
      },
      { say: "Look back at all three failures. Each began on a stretched face or in a slender direction. When something sags or bows, look there first." },
      {
        solve: {
          title: 'Bending stress in a 2x8',
          prompt: 'A 2x8 (really 1.5 × 7.25 in) stands on edge and spans 10 ft under 60 plf. Find the bending stress `f = M ÷ S`, with `M = wL²/8` converted to lb-in and `S = b·d²/6`.',
          answer: 685,
          tolerance: 5,
          unit: 'psi',
          hints: [
            'M = 60 × 10² ÷ 8 = 750 lb-ft. Times 12 gives 9,000 lb-in.',
            'S = 1.5 × 7.25² ÷ 6 = 13.14 in³. Divide 9,000 by 13.14.',
          ],
          solution: 'M = wL²/8 = 60 × 100 ÷ 8 = 750 lb-ft = 9,000 lb-in. S = 1.5 × 7.25² ÷ 6 = 13.14 in³. f = 9,000 ÷ 13.14 = about 685 psi.',
          after: 'About 685 psi, well under what joist lumber can take. The span table in lesson 4 is this same arithmetic done for you.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a deep, narrow beam beats a wide, shallow one, and what makes a column buckle.',
          look: ['depth', 'squared', 'stretched', 'squeezed', 'slender', 'sideways', 'buckle'],
          model: 'Depth is squared in section modulus, so a deeper beam resists bending far more than a wider one using the same wood. A slender column bows sideways under compression before the material crushes.',
        },
      },
      { say: "That's the member. Next we change its shape on purpose, so the material does the work and no bending is needed at all." },
    ],
    recap: [
      'A sagging beam is squeezed on top, stretched on the bottom, and sheared near the supports. Max moment is wL² over 8; max shear is wL over 2.',
      'Section modulus S = b·d²/6, so depth is squared. A joist on edge is six times stronger than flat, and stiffer still. Stress is M over S.',
      'Sag grows with span to the fourth power. Slender columns buckle, and load capacity falls with the square of the length. Bracing helps.',
    ],
    words: [
      { term: 'stress', means: 'force per area of material, in psi' },
      { term: 'section modulus', means: 'S, a shape’s resistance to bending: b·d²/6 for a rectangle' },
      { term: 'shear', means: 'a force trying to slide one part past another' },
      { term: 'deflection', means: 'how far a beam sags under load' },
      { term: 'buckling', means: 'sudden sideways bowing of a slender column in compression' },
      { term: 'neutral axis', means: 'the line in a bent beam that is neither stretched nor squeezed' },
    ],
    homework: {
      deed: 'Test a yardstick flat versus on edge, and a paper column',
      how: 'Rest a yardstick or long board between two stacks of books. Hang a bag of coins from the middle and measure the sag with the stick flat, then on its edge. Next roll a sheet of paper into a tube, tape it, and stand it on end under a book. Compare it with a flat sheet folded in half. Write down what you saw and the reason.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'arch203-3',
    title: 'Trusses, arches and cables: shape as structure',
    minutes: 13,
    goals: [
      'Explain why a triangle is rigid and a rectangle is not',
      'Find the force in a simple two-member truss',
      'Say how arches and cables carry load, and what they push on',
    ],
    steps: [
      {
        say: "A beam carries load by bending, and most of its material does little. Change the shape, and every piece can just push or pull. That is a better deal.",
        board: {
          title: 'Trusses, Arches and Cables',
          lines: [
            'Shape lets thin members carry big loads',
            'Truss: triangles, each member in tension or compression',
            'Arch: carries load in compression, but pushes out',
            'Cable: hangs in tension, and pulls inward',
          ],
        },
      },
      {
        say: "Take four sticks and four pins. You can push that rectangle into a leaning shape. Three sticks and three pins cannot change shape at all.",
        board: {
          title: 'Why triangles',
          lines: [
            '4 bars, 4 pins: it folds flat. Not rigid.',
            '3 bars, 3 pins: it cannot deform. Rigid.',
            'Add a diagonal to a rectangle: now two triangles',
            'Rigid shapes make members carry only push or pull',
          ],
        },
      },
      { say: "Think of a pin as a hinge. Hinges cannot pass bending along, so a pinned triangle can only pass push and pull. That's why trusses are so light." },
      {
        say: "A truss is a set of triangles loaded at the joints. Then every member is in pure tension or pure compression. Nothing bends.",
        board: {
          title: 'Parts of a roof truss',
          lines: [
            'Top chord: sloping, in compression under gravity',
            'Bottom chord: horizontal, in tension, holds feet together',
            'Webs: the diagonals between, pushed or pulled',
            'Load arrives at the joints, so members stay straight',
          ],
        },
      },
      { say: "Names like Pratt, Howe and Warren just describe how the diagonals are laid out. Don't memorize them. Each one is only a row of triangles." },
      {
        check: {
          ask: 'A plumber cuts the bottom chord of a roof truss to run a duct. What is the most likely result?',
          replies: ['Nothing: the chord only holds up the ceiling', 'The walls spread, the truss flattens and the roof sags', 'The truss gets lighter and stronger', 'The top chord goes into tension'],
          right: 1,
          why: 'The bottom chord is a tie. It holds the two feet together against the outward push. Cut it, and the feet spread, the peak drops and the roof can collapse.',
        },
      },
      {
        say: "Let's put numbers on the simplest truss: two rafters and a load at the peak. Each rafter rises 3 feet for every 4 feet of run.",
        board: {
          title: 'Two rafters and a peak load',
          lines: [
            'P = 1,200 lb at the peak. Rise 3, run 4: sin θ = 0.6',
            'Vertical: 2 × F × sin θ = P',
            'F = 1,200 ÷ (2 × 0.6) = 1,000 lb (compression)',
            'Push outward at each foot: F × cos θ = 1,000 × 0.8',
            '= 800 lb, taken by a tie across the feet in tension',
          ],
        },
      },
      { say: "A 1,200-pound load makes a 1,000-pound force in each rafter. And an 800-pound sideways push at each foot has to go somewhere." },
      {
        check: {
          ask: 'The same load sits on a flatter roof, 15° instead of about 37°. What happens to the rafter force and the push at the feet?',
          replies: ['Both drop, since the roof is lower', 'Both rise: flatter roofs push harder', 'Rafter force stays, outward push drops', 'Nothing changes, same load'],
          right: 1,
          why: 'The vertical part is shared through sin θ, which gets small as the roof flattens. So each rafter works much harder, and the sideways push gets bigger too.',
        },
      },
      {
        say: "Cables and arches follow the same idea. A hanging chain's curve, a catenary, is pure tension. Flip it over and you get an arch in pure compression.",
        board: {
          title: 'Cables and arches',
          lines: [
            'Cable: only tension, so it takes the shape of the load',
            'Flip a hanging chain over: an arch in pure compression',
            'Ends pull or push sideways: the horizontal thrust H',
            'H = w L² ÷ (8 d): w per ft, span L, sag or rise d',
            'Flatter means more thrust. Halve d, double H.',
          ],
        },
      },
      {
        say: "A worked case: w = 20 plf over L = 100 ft with a sag of 10 ft. H = 20 × 100² ÷ (8 × 10) = 200,000 ÷ 80 = 2,500 lb.",
        board: {
          title: 'Worked: thrust of a light cable',
          lines: [
            'w = 20 plf, L = 100 ft, d = 10 ft',
            'H = 20 × 10,000 ÷ 80 = 2,500 lb',
            'Vertical at each end: wL ÷ 2 = 1,000 lb',
            'Pull on the anchor: √(2,500² + 1,000²) ≈ 2,700 lb',
          ],
        },
      },
      { say: "That thrust has to land somewhere. Stone arches sit on heavy abutments. Steel arches often have a tie. Suspension bridges bury cables in anchorages." },
      {
        check: {
          ask: 'What does an arch need at its feet that a simple beam on two walls does not?',
          replies: ['Thicker insulation', 'A taller top', 'Nothing, since arches carry only vertical loads', 'Something to resist sideways thrust: abutment, buttress or tie'],
          right: 3,
          why: 'A beam only pushes straight down on its supports. An arch also pushes outward. If the feet can move apart, the arch drops, so the thrust needs a stout abutment or a tie.',
        },
      },
      { say: "Pulling needs little material, so ties and cables can be thin. Pushing invites buckling, so compression members must be thicker or braced." },
      { pause: "Questions? The thrust formula looks odd, but it just says that flatter shapes pull harder. Ask now if it doesn't feel right." },
      {
        lab: {
          title: 'Racking a frame, hanging a chain',
          at: 0,
          intro: "Come to the demonstration table. I have a pinned frame of sticks, a string, a hanging chain and two spring scales. Try to break the shape.",
          steps: [
            {
              do: 'Push the top of the plain rectangle sideways',
              see: 'The frame folds into a leaning parallelogram with almost no resistance. The pins turn freely.',
            },
            {
              do: 'Tie a string diagonally and push again',
              see: 'Pushing one way, the string pulls tight and the frame holds. Pushing the other way, the string goes slack and the frame folds again.',
            },
            {
              do: 'Decide how to brace both directions',
              ask: 'What stops the frame from folding in both directions?',
              replies: ['A second string, in the other diagonal', 'A heavier string', 'Pins that grip tighter'],
              right: 0,
              why: 'A string only works in tension. One diagonal handles one direction, so crossed diagonals, an X, handle both. We will use that in bracing.',
            },
            {
              do: 'Hang the chain with a scale on each end',
              see: 'It hangs in a smooth curve. Each scale reads 2 lb. A pencil line traced behind it is the shape a cable takes.',
            },
            {
              do: 'Move the hooks apart so the chain sags less',
              ask: 'Predict what the scales read as the chain gets flatter.',
              replies: ['Higher', 'Lower', 'The same'],
              right: 0,
              why: 'Thrust H equals wL² over 8d. As d shrinks, H grows. A flatter cable pulls harder on its anchors, and a perfectly flat one would need infinite pull.',
            },
          ],
          record: 'In your own words: why is a triangle rigid, and what does a flatter cable do to its anchors?',
          after: 'Flip that traced chain over and you have an arch. Gaudí built models like this: weights hung from strings, then turned upside down.',
        },
      },
      {
        solve: {
          title: 'Thrust of a cable',
          prompt: 'A cable spans 40 ft and carries a uniform 50 plf. Its sag is 5 ft. Find the horizontal pull at each anchor with `H = w × L² ÷ (8 × d)`.',
          answer: 2000,
          unit: 'lb',
          hints: [
            'L² = 40 × 40 = 1,600. Then w × L² = 50 × 1,600 = 80,000.',
            '8 × d = 8 × 5 = 40. Divide 80,000 by 40.',
          ],
          solution: 'H = w L² ÷ (8 d) = 50 × 1,600 ÷ (8 × 5) = 80,000 ÷ 40 = 2,000 lb. The same number would be the thrust of an arch with 5 ft of rise.',
          after: '2,000 pounds each side. That is why the anchor, not the cable, is often the hard part.',
        },
      },
      {
        note: {
          prompt: 'Name one truss, one arch and one cable you have seen in real life. For each, say what is pushed or pulled.',
          example: 'A roof truss at a gym: top chords pushed, bottom chord pulled. A stone bridge arch: pushed. A swing set chain: pulled.',
        },
      },
      { say: "Next we step back to whole buildings: sizing a joist from a table, choosing a system, and keeping wind and earthquakes from tipping it over." },
    ],
    recap: [
      'A triangle cannot change shape without a member changing length, so trusses made of triangles carry loads as pure tension or compression.',
      'In a two-rafter frame, F = P ÷ (2 sin θ). Flatter slopes mean larger forces, and a tie across the feet takes the outward push.',
      'Cables carry load in tension and arches in compression. Both push or pull sideways with H = wL² ÷ 8d, so ends need abutments, buttresses or ties.',
    ],
    words: [
      { term: 'truss', means: 'a rigid frame of triangles, each member only pushed or pulled' },
      { term: 'chord', means: 'the top or bottom edge member of a truss' },
      { term: 'tie', means: 'a member that holds two points together in tension' },
      { term: 'thrust', means: 'the sideways push or pull at the ends of an arch or cable' },
      { term: 'abutment', means: 'the mass that resists an arch’s sideways thrust' },
      { term: 'catenary', means: 'the curve of a chain hanging under its own weight' },
    ],
    homework: {
      deed: 'Find and sketch three truss, arch or cable examples nearby',
      how: 'Walk or drive around for 20 minutes. Find at least three triangles, arches or cables (a bridge, a roof, a crane, a power line, a tent). Photograph or sketch each, and mark which members are in tension (T) and which in compression (C). Note where the sideways thrust goes in each.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'arch203-4',
    title: 'Span tables, systems and bracing for wind and quakes',
    minutes: 14,
    goals: [
      'Read a span table to size a joist, and sanity-check the answer',
      'Choose a structural system for a job and know when to call an engineer',
      'Explain how wind and earthquakes load a building and how bracing resists them',
    ],
    steps: [
      {
        say: "This is the practical lesson. Which size joist, which system, and how do you keep it standing in a storm or a quake?",
        board: {
          title: 'Span Tables, Systems and Bracing',
          lines: [
            'Look the size up: span tables, not guesses',
            'Pick a system that fits the job',
            'Wind and quakes push sideways',
            'Brace it: shear walls, diagonals, ties',
          ],
        },
      },
      { say: "For houses and small buildings, you don't re-derive moments each time. The code and lumber industry publish span tables. You'll read them for years." },
      {
        say: "A span table answers: for this lumber, at this spacing, how far can it go? Always match all four things on the page to your job.",
        board: {
          title: 'Reading a span table',
          lines: [
            '1. Species and grade (stamped on the lumber)',
            '2. Loads (floors: 40 psf live, 10 psf dead)',
            '3. Spacing: 12, 16 or 24 in on center',
            '4. Row = size, column = spacing: the span it allows',
            'Spans are clear spans, between faces of the supports',
          ],
        },
      },
      {
        say: "A quick check for joists at 16 in: depth in inches is about half the span in feet, plus two. It catches drawing errors, and never replaces the table.",
        board: {
          title: 'Rule of thumb, 16 in spacing',
          lines: [
            'Depth (in) ≈ span (ft) ÷ 2 + 2',
            '12 ft: 6 + 2 = 8, so a 2x8',
            '16 ft: 8 + 2 = 10, so a 2x10',
            '10 ft: 5 + 2 = 7, round up to a 2x8',
            'Round up to the next lumber depth. Then check the table.',
          ],
        },
      },
      {
        check: {
          ask: 'A drawing shows 2x6 floor joists at 16 in spanning 14 ft. Using the rule of thumb, what do you say?',
          replies: ['Looks fine', 'Probably too small. About a 2x10 would be expected', 'Too big, use 2x4', 'Cannot tell without the paint color'],
          right: 1,
          why: '14 ÷ 2 + 2 = 9, so you would expect to round up to a 2x10. A 2x6 is far short, and the sag would be bouncy. Flag it and check the real table.',
        },
      },
      {
        solve: {
          title: 'Reading a practice span table',
          prompt: 'PRACTICE NUMBERS, not for design. Max span at 24 in spacing: 2x6 = 8 ft, 2x8 = 11 ft, 2x10 = 14 ft, 2x12 = 17 ft. A floor has a clear span of 15 ft at 24 in spacing. What is the smallest joist? Answer like `2x10`.',
          answer: '2x12',
          accept: ['2 x 12', '2×12', '2x12 joist'],
          hints: [
            'Find the first size whose max span is at least 15 ft.',
            '2x10 reaches only 14 ft, which is short by a foot.',
          ],
          solution: 'Check each size at 24 in: 2x8 reaches 11 ft, 2x10 reaches 14 ft, both short of 15 ft. The 2x12 reaches 17 ft, so it is the smallest that works.',
          after: 'Yes. The 2x10 fell a foot short, so you moved up. Never round a span in your favor. Real tables are in the code and from the American Wood Council.',
        },
      },
      {
        say: "Which system you choose depends on span, height, fire rating and budget. Every system is a way to answer the load path. Copy this down.",
        board: {
          title: 'Choosing a structural system',
          lines: [
            'Light wood frame: houses, small apartments; short spans',
            'Heavy timber post-and-beam: open rooms, exposed frame',
            'Steel frame: long spans, tall buildings, fast to erect',
            'Reinforced concrete: heavy, fire resistant, flat floors',
            'Masonry bearing wall: thick walls carry the floors',
          ],
        },
      },
      { say: "Rough spans: a wood joist floor to about 20 feet, steel and concrete 25 to 40. Long spans cost more, so a good plan keeps them short and repeated." },
      { say: "Beams and headers have tables too, using the same four things plus the width of floor each one carries. A joist is just a beam in a row." },
      { say: "One honest point: you sketch the system, and a licensed engineer designs and stamps it. Most buildings past a simple house need one. Check your state." },
      {
        say: "Now sideways loads. Wind pushes walls and sucks roofs. In a quake the ground shakes and the building's weight, trying to stay put, becomes the force.",
        board: {
          title: 'Sideways loads',
          lines: [
            'Wind: pressure × area. Roofs also get uplift.',
            'Quake: force is proportional to weight (V = C × W)',
            'C comes from the code, often 0.1 to 0.3 of the weight',
            'Wind 20 psf on a 30 × 10 ft wall: 6,000 lb',
            'Quake C = 0.15 on 80,000 lb: 12,000 lb',
          ],
        },
      },
      { say: "Floors and the roof act as stiff plates called diaphragms. They collect the sideways force and hand it to braced walls, then down to the foundation." },
      {
        say: "Shear walls are walls braced so they cannot rack. A rectangle of studs folds, as you saw. Something must stop that.",
        board: {
          title: 'Ways to stop racking',
          lines: [
            'Shear wall: plywood or OSB nailed to the studs',
            'Diagonal bracing: crossed straps or braces (X)',
            'Moment frame: stiff, fixed joints in steel or concrete',
            'Concrete or masonry walls',
            'Put walls on both axes and spread them around',
          ],
        },
      },
      {
        check: {
          ask: 'A house has a wide garage opening across most of its ground-floor front, with bedrooms above. What is the quake concern?',
          replies: ['The roof is too light', 'The ground floor is a soft story: too little bracing, and it can fold', 'The foundation is too level', 'The insulation is too thick'],
          right: 1,
          why: 'A soft story has far less lateral strength than the floors above. The weak floor racks first and the upper floors drop on it. Fix it with braced walls or a steel frame.',
        },
      },
      { say: "Tall, narrow walls try to tip and roofs try to lift. So the frame is strapped together: anchor bolts, hold-downs, and metal hurricane ties." },
      {
        check: {
          ask: 'After a hurricane, a roof is gone but the walls are still standing. Which detail was most likely missing?',
          replies: ['More insulation in the attic', 'Metal ties linking rafters to the walls', 'Thicker drywall', 'A deeper floor joist'],
          right: 1,
          why: 'Wind lifts a roof like a wing. Without ties from roof to walls to foundation, the load path breaks and the roof simply lifts off.',
        },
      },
      { pause: "Any questions? Bracing is the part that real buildings get wrong most often. Ask anything." },
      {
        lab: {
          title: 'Racking a wall, three ways',
          at: 1,
          intro: "Come to the wall section. Soren has framed a stud wall with loose nails, and sheets of plywood, a pair of steel straps and a hold-down.",
          steps: [
            {
              do: 'Push the top of the bare stud wall sideways',
              see: 'Wobbly: the nails rotate and the whole wall leans into a parallelogram. A hard shove would drop the roof it carries.',
            },
            {
              do: 'Nail a plywood sheet to the wall and push again',
              see: 'Stiff. The sheet resists turning, and the nails along its edges carry the shear into the studs. It moves a tiny fraction of an inch.',
            },
            {
              do: 'Take off the plywood and add crossed steel straps',
              ask: 'Why are two straps needed, in an X?',
              replies: ['A strap works only in tension, so each handles one direction', 'Two straps look better', 'One strap is stronger than two'],
              right: 0,
              why: 'Just as the string did at my table: a strap pulls but cannot push. An X means that whichever way the wall is shoved, one strap is in tension.',
            },
            {
              do: 'Make the wall tall and narrow, and push',
              see: 'It still resists racking, but the end lifts off the base and tries to tip. The wall needs something holding its end down.',
            },
            {
              do: 'Bolt a hold-down to the lifting end',
              ask: 'What does the hold-down resist?',
              replies: ['Racking', 'Uplift, the tipping of the wall', 'Moisture'],
              right: 1,
              why: 'It ties the end of the wall to the foundation and resists overturning. Racking is the sheathing’s job. The hold-down fixes the tip.',
            },
          ],
          record: 'In your own words: how do sheathing, straps and hold-downs each solve a different part of the wind problem?',
          after: 'Three different jobs. Sheathing resists racking, straps do the same job as a brace, hold-downs stop uplift. A well-braced building uses all of them.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how does a wind gust on the front of a house reach the ground?',
          look: ['wall', 'roof', 'diaphragm', 'shear wall', 'foundation', 'ties', 'path'],
          model: 'Wind loads the wall, which passes it to the roof and floors acting as diaphragms. Those hand it to shear walls, which carry it through ties and anchor bolts into the foundation and the soil.',
        },
      },
      { say: "A building stands up with sized members, a path for every load, and bracing both ways. Next time you walk into a room, look up and trace it." },
    ],
    recap: [
      'A span table needs your species and grade, loads, spacing and size. Read the clear span it allows, and round up, never down.',
      'Choose a system by span, height, fire and cost: wood, heavy timber, steel, concrete or masonry. Large jobs need a licensed engineer.',
      'Wind and quakes load a building sideways. Diaphragms pass force to shear walls or braces, and ties and hold-downs finish the path to the ground.',
    ],
    words: [
      { term: 'span table', means: 'a published chart giving the longest span a lumber size can carry' },
      { term: 'on center', means: 'the spacing between member centers, such as 16 in o.c.' },
      { term: 'diaphragm', means: 'a floor or roof acting as a stiff plate for sideways loads' },
      { term: 'shear wall', means: 'a wall braced to resist racking from wind or quakes' },
      { term: 'racking', means: 'a frame leaning over into a parallelogram' },
      { term: 'soft story', means: 'a floor much weaker sideways than those above it' },
      { term: 'hold-down', means: 'a steel connector that keeps a wall end from lifting' },
    ],
    homework: {
      deed: 'Look up a real span table and size a floor joist',
      how: 'Pick a room of any size and measure its clear span. Use the American Wood Council’s span calculator or the span tables in the International Residential Code to find a joist size at 16 in for your span. Compare the answer with the rule of thumb: depth ≈ span ÷ 2 + 2. Write both, and note which grade and loads you used.',
      link: 'https://www.awc.org/',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'arch203-5',
    title: 'Practice: loads and reactions on real framing',
    minutes: 13,
    goals: [
      'Find the load per foot on a header or beam from its tributary width',
      'Find the reactions on a beam carrying a uniform load and a point load',
      'Catch a reaction that pulls down, and check your own answers',
    ],
    steps: [
      {
        say: "Unit one gave you the tools. Now we use them on framing you would really meet, until finding reactions feels routine.",
        board: {
          title: 'Practice: Loads and Reactions',
          lines: [
            'A worked case, then you do one, then another',
            'Tributary width turns psf into plf',
            'Mixed loads: add up what each one does',
            'An overhang can pull a support down',
            'Every answer gets checked: up must equal down',
          ],
        },
      },
      { say: "Start with a header: the beam over a door or window that carries the floor above. Its load comes from the joists that land on it." },
      { say: "Where joists land from one side only, the header takes half their span. Where they land from both sides, it takes half of each." },
      {
        say: "Here is the worked case. Copy it. The step people skip is the tributary width, so I write it on its own line.",
        board: {
          title: 'Worked: a header under a floor',
          lines: [
            'Opening 6 ft. Joists land on it from one side only.',
            'They span 14 ft, so the header takes half: 7 ft',
            'Floor 50 psf (40 live + 10 dead): w = 50 × 7 = 350 plf',
            'Total: 350 × 6 = 2,100 lb',
            'Each end: 1,050 lb, down the jack studs to the floor',
          ],
        },
      },
      {
        check: {
          ask: 'Joists span 12 ft on each side of a center beam. What tributary width does the beam carry?',
          replies: ['6 ft', '12 ft', '24 ft', '3 ft'],
          right: 1,
          why: 'It takes half of each span: 6 ft from one side and 6 ft from the other, so 12 ft in all. Using a whole span from each side, 24 ft, doubles the load.',
        },
      },
      {
        solve: {
          title: 'A header over a wide window',
          prompt: 'A header spans an 8 ft window. Floor joists land on it from one side and span 16 ft. The floor is 50 psf. How many pounds does EACH end of the header carry?',
          answer: 1600,
          unit: 'lb',
          hints: [
            'The header carries half the 16 ft joist span: 8 ft. So w = 50 × 8 = 400 plf.',
            'Total = 400 × 8 = 3,200 lb. A uniform load splits evenly.',
          ],
          solution: 'Tributary width = 16 ÷ 2 = 8 ft. w = 50 psf × 8 ft = 400 plf. Total = 400 × 8 ft = 3,200 lb. Each end carries half: 1,600 lb.',
          after: '1,600 pounds at each end. That load goes down the jack studs, so they and the floor under them must carry it too.',
        },
      },
      { say: "Good. Notice you wrote the tributary width before multiplying. Keep doing that, and the most common mistake in framing checks never happens to you." },
      {
        say: "Real beams carry more than one load. A beam can hold a floor and a post from above at once. You find each load's share and add them.",
        board: {
          title: 'Mixed loads: one at a time',
          lines: [
            '12 ft beam, w = 200 plf, plus 1,200 lb at 3 ft from left',
            'Uniform: 2,400 lb, acting at mid-span (6 ft)',
            'Moments about left: R_R × 12 = 2,400 × 6 + 1,200 × 3',
            'R_R = (14,400 + 3,600) ÷ 12 = 1,500 lb',
            'R_L = 2,400 + 1,200 − 1,500 = 2,100 lb',
          ],
        },
      },
      { say: "Now the check that catches most mistakes. Add the reactions: 2,100 plus 1,500 is 3,600. Add the loads: 2,400 plus 1,200 is 3,600. They match." },
      { say: "If those two sums ever differ, stop. A load was dropped, an arm was measured from the wrong support, or a foot slipped into inches." },
      {
        solve: {
          title: 'A beam with a floor and a post on it',
          prompt: 'A 10 ft beam carries a uniform 300 plf along its whole length and a post load of 2,000 lb at 4 ft from the LEFT support. What is the RIGHT reaction?',
          answer: 2300,
          unit: 'lb',
          hints: [
            'The uniform load totals 300 × 10 = 3,000 lb, acting at 5 ft. Take moments about the left support.',
            'R_R × 10 = 3,000 × 5 + 2,000 × 4 = 15,000 + 8,000.',
          ],
          solution: 'Moments about the left: R_R × 10 = 3,000 × 5 + 2,000 × 4 = 23,000, so R_R = 2,300 lb. Then R_L = 3,000 + 2,000 − 2,300 = 2,700 lb. Check: 2,700 + 2,300 = 5,000. It matches.',
          after: '2,300 on the right and 2,700 on the left, and the two add up to the 5,000 pounds of load. Always do that last check.',
        },
      },
      {
        say: "Now a trap. A beam that runs past its support is a cantilever. A load on the end can lift the far support, so its reaction points down.",
        board: {
          title: 'An overhang',
          lines: [
            'Supports 10 ft apart; the beam runs 2 ft past the right',
            '500 lb on the tip, 12 ft from the left support',
            'About left: R_R × 10 = 500 × 12, R_R = 600 lb up',
            'R_L = 500 − 600 = −100 lb: it pulls DOWN',
            'A minus sign means uplift: tie it down',
          ],
        },
      },
      {
        check: {
          ask: 'You find a reaction of −100 lb at a deck beam’s back support. What does the minus sign tell you?',
          replies: ['You made a mistake, since reactions are never negative', 'The beam is too big', 'The support must hold the beam down, so it needs a tie, not just a seat', 'The load is zero there'],
          right: 2,
          why: 'A negative reaction means the beam wants to lift off that support. Resting on it is not enough: it needs a strap or bolt that resists uplift.',
        },
      },
      { say: "This is why deck ledgers and balcony joists are bolted and strapped, not just set on a ledge. The back end of a cantilever lifts." },
      { say: "A deck that pulls away from its house is one of the most common structural failures in the U.S. The cause is often a ledger that was only nailed." },
      {
        say: "Here are the slips I see most when students check framing. Read them twice.",
        board: {
          title: 'Mistakes that spoil a reaction',
          lines: [
            'Using the whole joist span instead of half',
            'Mixing inches and feet in one line',
            'Forgetting a post or wall that lands on the beam',
            'Dropping a minus sign, so uplift goes unseen',
            'Not adding up the reactions at the end',
          ],
        },
      },
      {
        note: {
          prompt: 'Which mistake on the board would you most likely make? Write how you will catch it on every problem.',
          example: 'I would forget to halve the joist span. I will write the tributary width on its own line before I multiply anything.',
        },
      },
      { pause: "Any questions? Tributary width and checking the sum are the two habits that matter most. Ask about either." },
      { say: "Next time we take those reactions and ask whether the beam is strong and stiff enough: bending, shear and sag, with real numbers." },
    ],
    recap: [
      'A beam carries half the span of the joists on each side. Load per foot is the floor load in psf times that tributary width.',
      'With mixed loads, take moments of each about one support, then find the other reaction from up = down.',
      'A negative reaction means uplift: the support must hold the beam down. Always check that the reactions add up to the loads.',
    ],
    words: [
      { term: 'header', means: 'a beam over a door or window opening' },
      { term: 'jack stud', means: 'a short stud that holds up the end of a header' },
      { term: 'point load', means: 'a load that lands at one spot, such as a post' },
      { term: 'cantilever', means: 'a beam or slab that runs past its support with a free end' },
      { term: 'uplift', means: 'a force that tries to lift a member off its support' },
    ],
    homework: {
      deed: 'Find the load on one real header in your home',
      how: '1. Pick a door or window in your home with a floor or a roof above it. 2. Measure the opening width. 3. Note which way the floor or ceiling framing runs (in a basement or garage you can often see it; otherwise guess from the house plan). 4. Assume 50 psf for a floor or 30 psf for a roof and half the joist span as the tributary width. 5. Work out the load per foot and the load at each end, and check that the two ends add up. Keep the page with a small sketch.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'arch203-6',
    title: 'Practice: checking a beam for bending, shear and sag',
    minutes: 14,
    goals: [
      'Check a joist for bending stress against an allowable stress',
      'Check the same joist for shear, and say when shear governs',
      'Find a deflection limit and know why floors are sized for sag',
    ],
    steps: [
      {
        say: "Reactions tell you what the supports do. Now we check the beam itself, three ways. A beam must pass all three to be used.",
        board: {
          title: 'Practice: Checking a Beam',
          lines: [
            'Bending: is the stress below what the wood allows?',
            'Shear: do the ends hold, where V is largest?',
            'Deflection: is the sag small enough to feel solid?',
            'Fail any one and you pick a bigger member',
          ],
        },
      },
      { say: "The wood's allowable stress comes from its species and grade, in a design standard. Today I use round practice values, not numbers to build from." },
      { say: "In the U.S. that standard is the National Design Specification for Wood Construction, the NDS. Its values change with size, moisture and load time." },
      {
        say: "The worked case: a 2x10 joist at 16 inches, spanning 14 feet, under 50 psf. Copy each line, because you will repeat the steps.",
        board: {
          title: 'Worked: 2x10 at 16 in, 14 ft, 50 psf',
          lines: [
            'w = 50 × 1.33 = 66.7 plf',
            'M = wL² ÷ 8 = 66.7 × 14² ÷ 8 = 1,634 lb-ft',
            'In inches: 1,634 × 12 = 19,608 lb-in',
            'f = M ÷ S = 19,608 ÷ 21.4 = 916 psi',
            'Practice allowable 1,000 psi: passes, 92% used',
          ],
        },
      },
      { say: "Notice the ×12. M is in pound-feet but S is in cubic inches. Skip that and your stress is twelve times too small, and it looks fine." },
      {
        check: {
          ask: 'A student finds M = 2,000 lb-ft and S = 20 in³, and writes f = 100 psi. What went wrong?',
          replies: ['Nothing, that is correct', 'S should be squared', 'M was not changed to lb-in. It should be 24,000 ÷ 20 = 1,200 psi', 'M should be divided by 8 again'],
          right: 2,
          why: 'Feet and inches were mixed. 2,000 lb-ft is 24,000 lb-in, and 24,000 ÷ 20 = 1,200 psi. The true stress is twelve times what the student wrote.',
        },
      },
      {
        solve: {
          title: 'Bending stress in a 2x12 beam',
          prompt: 'A 2x12 (really 1.5 × 11.25 in) spans 16 ft and carries a uniform 100 plf. Find the bending stress in psi. Use `M = wL² ÷ 8`, change it to lb-in, and `S = b·d² ÷ 6`.',
          answer: 1214,
          tolerance: 6,
          unit: 'psi',
          hints: [
            'M = 100 × 16² ÷ 8 = 3,200 lb-ft = 38,400 lb-in.',
            'S = 1.5 × 11.25² ÷ 6 = 31.64 in³. Divide M by S.',
          ],
          solution: 'M = 100 × 256 ÷ 8 = 3,200 lb-ft, × 12 = 38,400 lb-in. S = 1.5 × 126.56 ÷ 6 = 31.64 in³. f = 38,400 ÷ 31.64 = about 1,214 psi. Against a practice allowable of 1,000 psi it fails.',
          after: 'About 1,214 psi. Against a practice 1,000 it fails, so you would go deeper, use a stronger grade, or shorten the span.',
        },
      },
      { say: "Three fixes for a beam that fails bending: a deeper member, a stronger grade or material, or a shorter span. Depth is usually the cheapest." },
      {
        say: "Now shear, at the ends where V is biggest. For a rectangle the peak shear stress is one and a half times the average.",
        board: {
          title: 'Shear check, same 2x10',
          lines: [
            'V = wL ÷ 2 = 66.7 × 14 ÷ 2 = 467 lb',
            'Area A = 1.5 × 9.25 = 13.9 in²',
            'f_v = 1.5 × V ÷ A = 1.5 × 467 ÷ 13.9 = 50 psi',
            'Practice allowable 135 psi: passes easily',
            'Shear governs short, heavily loaded beams',
          ],
        },
      },
      { say: "For a long joist, shear almost never decides. For a short header under a big point load, it often does. So you always check both." },
      { say: "Shear failure in wood looks like a split running along the grain near the end. Big notches at the end of a joist make it far worse." },
      {
        say: "Last, the sag. Floors are usually sized by stiffness, not strength. A floor that bounces cracks tile and feels unsafe even when it is strong.",
        board: {
          title: 'Deflection limits (U.S. codes)',
          lines: [
            'Floors, live load: L/360',
            'Ceilings: L/240 with drywall, L/360 with plaster',
            'L in inches: 14 ft = 168 in, 168 ÷ 360 = 0.47 in',
            'Tile and stone floors often want L/480 or stiffer',
            'Sag under a uniform load grows with span to the 4th',
          ],
        },
      },
      {
        check: {
          ask: 'A joist passes its bending check easily, but the floor bounces when you walk. Which check did the design most likely skip?',
          replies: ['Deflection: the floor is strong but too flexible', 'Shear at the ends', 'The reactions', 'Uplift'],
          right: 0,
          why: 'Strength and stiffness are different. A floor can be far from breaking and still sag and bounce. That is why floor joists are sized to an L/360 limit.',
        },
      },
      {
        solve: {
          title: 'How much sag is allowed?',
          prompt: 'A floor joist spans 15 ft. The live-load deflection limit is L/360. What is the most the joist may sag under live load, in inches?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'in',
          hints: [
            'Change the span to inches first: 15 × 12.',
            '180 in ÷ 360.',
          ],
          solution: 'L = 15 ft × 12 = 180 in. Limit = 180 ÷ 360 = 0.5 in.',
          after: 'Half an inch. Span tables already build this limit in, which is one more reason to read them rather than guess.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what are the three checks on a beam, and why can a beam pass one and fail another?',
          look: ['bending', 'shear', 'deflection', 'stiffness', 'strength'],
          model: 'Bending checks the stress at mid-span, shear checks the ends, and deflection checks the sag. Strength and stiffness differ, so a beam can be strong enough and still sag too much.',
        },
      },
      { pause: "Any questions? Bending, shear and sag are the three checks on every beam. Ask about any of them." },
      { say: "Now let's see sag for ourselves, with a real joist and a gauge that reads a thousandth of an inch." },
      {
        lab: {
          title: 'Measuring sag with a dial gauge',
          intro: "Come to the demonstration table. A 2x6 stands on edge between two steel stands, 8 ft apart, with a dial gauge under its middle.",
          steps: [
            {
              do: 'Zero the gauge and hang 100 lb at mid-span',
              see: 'The needle swings and settles: 0.05 in of sag. Lift the weight off and it comes back to zero. The wood behaved like a spring.',
            },
            {
              do: 'Add a second 100 lb',
              ask: 'Predict the sag under 200 lb.',
              replies: ['0.05 in', '0.10 in', '0.20 in'],
              right: 1,
              why: 'Below its limit, wood sags in proportion to load. Double the load, double the sag: 0.10 in. The gauge agrees.',
            },
            {
              do: 'Compare with the floor limit',
              ask: 'The span is 96 in. Does 0.10 in pass L/360?',
              replies: ['Yes: 96 ÷ 360 = 0.27 in, more than 0.10', 'No: the limit is 0.05 in', 'It cannot be told without the wood species'],
              right: 0,
              why: 'L/360 is 96 ÷ 360 = 0.27 in. A sag of 0.10 in is under it, so this joist passes for this load.',
            },
            {
              do: 'Move the stands to 4 ft apart and hang 100 lb',
              see: 'The needle barely moves: under 0.01 in. Half the span, one eighth of the sag. For a load at one point, sag grows with the span cubed.',
            },
          ],
          record: 'In your own words: why does a short span feel so much stiffer than a long one?',
          after: 'That is a real load test, the kind labs run on new products. Span matters more than anything else you control.',
        },
      },
      { say: "Next time we follow the load further down: into posts and columns, and from them into footings and the soil." },
    ],
    recap: [
      'Bending: M = wL² ÷ 8, changed to lb-in, then f = M ÷ S. Compare with the wood’s allowable stress.',
      'Shear peaks at the ends: f_v = 1.5V ÷ A. It rarely governs long joists but often governs short, heavy beams.',
      'Floors are usually sized for stiffness. A common live-load limit is L/360, with L in inches.',
    ],
    words: [
      { term: 'allowable stress', means: 'the most stress a material may be designed for, from a standard' },
      { term: 'deflection', means: 'how far a member sags or moves under load' },
      { term: 'L/360', means: 'a sag limit: the span in inches divided by 360' },
      { term: 'stiffness', means: 'how much a member resists bending or sagging' },
      { term: 'governs', means: 'is the check that decides the size, the hardest one to pass' },
    ],
    homework: {
      deed: 'Check one real joist for bending and sag',
      how: '1. Take the joist you sized last time, or one you can see in a basement or garage. 2. Write its size, spacing and span. 3. Assume 50 psf, find w, then M in lb-in and the bending stress f = M ÷ S. 4. Find its sag limit at L/360. 5. Look up the same joist in the American Wood Council span calculator and see whether it is allowed. Write whether your stress check and the calculator agree.',
      link: 'https://awc.org/codes-standards/calculators-software/spancalc/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'arch203-7',
    title: 'Practice: posts, columns and footings',
    minutes: 13,
    goals: [
      'Find the load on a post from its tributary area, floor by floor',
      'Size a footing from the load and the soil’s bearing value',
      'Check a wood post for slenderness and for bearing at its ends',
    ],
    steps: [
      {
        say: "We follow the load path down. Beams hand their reactions to posts, posts to footings, and footings to the soil. Each link must hold.",
        board: {
          title: 'Practice: Posts and Footings',
          lines: [
            'A post carries a tributary AREA, not a width',
            'Loads add up floor by floor on the way down',
            'Footing area = load ÷ soil bearing value',
            'Slender posts buckle: check length ÷ width',
          ],
        },
      },
      { say: "A beam takes a strip of floor. A post takes a patch: halfway to the next post along the beam, times the beam's tributary width." },
      { say: "So a post's load is a reaction too. Two beams meeting on one post hand it both their end reactions, which is the same thing as its area." },
      {
        say: "The worked case is a basement post under a center beam. This is the most common post in an American house.",
        board: {
          title: 'Worked: a basement post',
          lines: [
            'Joists span 12 ft each side: beam takes 12 ft',
            'Posts 10 ft apart: post takes 12 × 10 = 120 ft²',
            'One floor at 50 psf: 120 × 50 = 6,000 lb',
            'Soil presumed 1,500 psf: 6,000 ÷ 1,500 = 4 ft²',
            'Footing: 2 ft × 2 ft at least',
          ],
        },
      },
      { say: "Where does 1,500 psf come from? U.S. home code presumes values by soil type; 1,500 is its lowest, for clays. Poor or filled soil needs a test." },
      {
        check: {
          ask: 'Posts stand 8 ft apart along a beam that carries 14 ft of floor. What tributary area does one post carry?',
          replies: ['22 ft²', '56 ft²', '112 ft²', '224 ft²'],
          right: 2,
          why: 'Area = the length of beam it carries times the beam’s tributary width: 8 × 14 = 112 ft². Adding the two numbers, or halving one of them, is the slip.',
        },
      },
      {
        say: "Now stack it. A post in a two-story house carries the floor above it, and that floor's posts carry the roof. The loads add up as you go down.",
        board: {
          title: 'Loads add up going down',
          lines: [
            'Roof: snow + dead, on its own tributary area',
            'Upper floor: 50 psf on its area',
            'Lower floor: 50 psf on its area',
            'The basement post carries the sum of all above it',
            'Posts must stack, or a beam must carry the offset',
          ],
        },
      },
      {
        solve: {
          title: 'A footing under two floors',
          prompt: 'A basement post carries 112 ft² of floor on EACH of two floors, at 50 psf per floor. The soil is rated 2,000 psf. What is the smallest footing area, in square feet?',
          answer: 5.6,
          tolerance: 0.05,
          unit: 'ft²',
          hints: [
            'Load = 112 × 50 × 2 floors = 11,200 lb.',
            'Area = 11,200 ÷ 2,000.',
          ],
          solution: 'Load = 112 ft² × 50 psf × 2 = 11,200 lb. Area = 11,200 ÷ 2,000 = 5.6 ft². A 2.5 ft square footing (6.25 ft²) would do it.',
          after: '5.6 square feet. You round up to a size the crew can form, here 2 ft 6 in square.',
        },
      },
      { say: "The footing must also sit below the frost line in cold places, or frozen soil heaves it. Your local building department publishes that depth." },
      {
        say: "Next, the post itself. A wood column that is long and thin buckles long before it crushes. The measure is length over its narrow width.",
        board: {
          title: 'Slenderness of a wood post',
          lines: [
            'Ratio = unbraced length ÷ least width (both in inches)',
            'Wood design standard: no more than 50',
            'A 4x4 is 3.5 in: at 8 ft, 96 ÷ 3.5 = 27, fine',
            'At 16 ft, 192 ÷ 3.5 = 55: too slender',
            'Bracing it halfway halves the unbraced length',
          ],
        },
      },
      {
        check: {
          ask: 'A porch needs a 15 ft tall post. A 4x4 has a slenderness ratio of 51. What is the best fix?',
          replies: ['Use a 4x4 of a higher grade', 'Use a 6x6 (5.5 in): 180 ÷ 5.5 = 33', 'Make the footing bigger', 'Use more nails at the top'],
          right: 1,
          why: 'A wider post cuts the ratio. 180 ÷ 5.5 = 33, well under 50. Bracing it partway up would also work. A higher grade, a bigger footing or more nails do little or nothing for slenderness.',
        },
      },
      {
        solve: {
          title: 'Is this post too slender?',
          prompt: 'A 4x6 post (really 3.5 × 5.5 in) stands 10 ft tall, braced only at top and bottom. What is its slenderness ratio? Use the narrow side.',
          answer: 34.3,
          tolerance: 0.2,
          hints: [
            'Length in inches: 10 × 12 = 120.',
            'It buckles about its weak axis, so divide by 3.5, not 5.5.',
          ],
          solution: 'Length = 120 in. Least width = 3.5 in. Ratio = 120 ÷ 3.5 = 34.3, under the limit of 50.',
          after: '34, so it passes. Using the 5.5 side would have given 22, which flatters the post. Buckling always picks the weak way.',
        },
      },
      { say: "Steel columns work the same way with their own limits. A steel pipe column in a basement is common, and its capacity comes from the maker's table." },
      { say: "One more link: bearing. U.S. code wants at least 1.5 inches of bearing for a joist or beam end on wood or metal, and 3 inches on concrete or masonry." },
      { say: "Short bearing crushes the wood across its grain or lets the member slip off. A beam end on a post needs a full seat and a connector." },
      {
        say: "And the slips I find on real jobs. A post is only as good as the thing under it.",
        board: {
          title: 'Mistakes at posts and footings',
          lines: [
            'Forgetting the floors and roof above',
            'A post set on a slab with no footing under it',
            'A footing on loose fill or frozen ground',
            'No post cap or base to hold the post in line',
            'Upper and lower posts that do not stack',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, trace a load from an upstairs floor down to the soil under a basement post.',
          look: ['joist', 'beam', 'post', 'footing', 'soil', 'area'],
          model: 'The floor load goes into the joists, which hand it to a beam. The beam passes a share to each post, set by its tributary area. The post adds the floors above and presses on a footing big enough to spread it over the soil.',
        },
      },
      { pause: "Any questions? Tributary area and the stacking of loads are what people miss. Ask now." },
      { say: "Next time, sideways again: wind and quakes, shear walls and hold-downs, with numbers this time." },
    ],
    recap: [
      'A post carries a tributary area: the length of beam it supports times the beam’s tributary width. Loads add up floor by floor.',
      'Footing area is the load divided by the soil’s bearing value. U.S. residential code presumes 1,500 psf for clays; poor soil needs a test.',
      'Check a wood post’s length over its least width against 50, and give every member end enough bearing.',
    ],
    words: [
      { term: 'tributary area', means: 'the patch of floor or roof a post or column carries' },
      { term: 'footing', means: 'the wide concrete pad that spreads a load over the soil' },
      { term: 'bearing value', means: 'the pressure a soil can safely carry, in psf' },
      { term: 'slenderness ratio', means: 'a post’s unbraced length divided by its least width' },
      { term: 'bearing length', means: 'how far a member’s end rests on its support' },
    ],
    homework: {
      deed: 'Size the footing under one real post or column',
      how: '1. Find a post or column you can see safely: a basement post, a porch post, a carport column. Do not climb or move anything. 2. Measure the spacing to the next posts and estimate the beam’s tributary width. 3. Count the floors and roof above it. 4. Work out its tributary area, its load at 50 psf a floor, and a footing size at 1,500 psf. 5. Check its slenderness ratio. Write it up with a sketch.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'arch203-8',
    title: 'Practice: shear walls, unit shear and hold-downs',
    minutes: 14,
    goals: [
      'Share a sideways load between shear walls and find the unit shear',
      'Compare the unit shear with a sheathing and nailing capacity',
      'Find the uplift a hold-down must resist at the end of a wall',
    ],
    steps: [
      {
        say: "Last practice lesson. We take wind and quake loads from unit one and do the arithmetic a designer does on every braced wall.",
        board: {
          title: 'Practice: Shear Walls',
          lines: [
            'The diaphragm hands the load to the shear walls',
            'Unit shear: the wall’s share ÷ its length, in plf',
            'Compare with the nailing schedule’s capacity',
            'Overturning: the wall’s end wants to lift',
            'Hold-down force ≈ share × height ÷ length',
          ],
        },
      },
      { say: "A simple roof diaphragm spanning between two end walls acts like a beam lying flat. Each end wall takes half, just like reactions." },
      { say: "The wall's share arrives along its top plate, runs down the sheathing through the nails, and leaves through anchor bolts into the foundation." },
      {
        say: "Worked case. The roof gathers 3,000 lb of wind and spans between two end walls. Each end wall is 10 ft long and 9 ft tall.",
        board: {
          title: 'Worked: one end wall',
          lines: [
            'Share: 3,000 ÷ 2 = 1,500 lb at the top of the wall',
            'Unit shear v = 1,500 ÷ 10 ft = 150 plf',
            'Overturning: 1,500 × 9 ft = 13,500 lb-ft',
            'Hold-down T ≈ 13,500 ÷ 10 ft = 1,350 lb',
            'Dead load on the wall helps, so this is conservative',
          ],
        },
      },
      { say: "Why divide by the length for the hold-down? The wall tips about one corner. The hold-down at the other end is the arm that holds it back." },
      { say: "Wind can blow from either side, so the wall can tip either way. That is why you see a hold-down at both ends of a shear wall." },
      {
        check: {
          ask: 'Two walls carry the same 1,500 lb share. One is 10 ft long, the other 5 ft long. How does the shorter wall’s unit shear compare?',
          replies: ['The same', 'Half as much', 'Twice as much: 300 plf', 'Four times as much'],
          right: 2,
          why: 'Unit shear is the share divided by the length: 1,500 ÷ 5 = 300 plf. A short wall works twice as hard, and its hold-downs pull twice as hard too.',
        },
      },
      {
        say: "The capacity comes from a table in the drawings or the wood standard: sheathing, nail size and nail spacing at the panel edges.",
        board: {
          title: 'A practice nailing schedule (not for design)',
          lines: [
            '7/16 in OSB, 8d nails at 6 in edges: about 260 plf',
            'Same, nails at 4 in edges: about 380 plf',
            'Same, nails at 3 in edges: about 490 plf',
            'Field nails (middle of the sheet): 12 in',
            'Closer edge nails = stronger wall',
          ],
        },
      },
      { say: "Edge nailing is everything. An inspector counts the nails along the panel edges with a tape. Missing nails are the common shear wall flaw." },
      {
        solve: {
          title: 'Unit shear on a short wall',
          prompt: 'A shear wall is 6 ft long and 8 ft tall. Wind delivers 1,800 lb to its top. What is the unit shear in plf?',
          answer: 300,
          unit: 'plf',
          hints: [
            'Unit shear is the load divided by the wall’s length.',
            '1,800 ÷ 6.',
          ],
          solution: 'v = 1,800 lb ÷ 6 ft = 300 plf. In the practice table, nails at 6 in give only 260, so you would tighten to 4 in edges (380 plf).',
          after: '300 plf. The 6 in nailing falls short, so the drawings would call for 4 in edges on this wall.',
        },
      },
      {
        check: {
          ask: 'Using the practice table, which nailing first carries 300 plf?',
          replies: ['8d at 6 in edges', '8d at 4 in edges', 'Field nails at 12 in', 'Any nailing, since walls never fail'],
          right: 1,
          why: '6 in edges give about 260 plf, short of 300. 4 in edges give about 380, the first that passes. Field nailing does not set the capacity.',
        },
      },
      {
        solve: {
          title: 'The hold-down on that wall',
          prompt: 'Same wall: 1,800 lb at the top, 8 ft tall, 6 ft long. Ignore the wall’s own weight. About what uplift must the hold-down resist? Use `T ≈ load × height ÷ length`.',
          answer: 2400,
          unit: 'lb',
          hints: [
            'Overturning moment = 1,800 × 8 = 14,400 lb-ft.',
            'Divide by the 6 ft length.',
          ],
          solution: 'Overturning = 1,800 × 8 = 14,400 lb-ft. T ≈ 14,400 ÷ 6 = 2,400 lb. A hold-down rated above that is bolted to the end post and anchored into the foundation.',
          after: '2,400 lb. Notice it is more than the load itself, because the wall is taller than it is long.',
        },
      },
      { say: "Hold-downs are bought as rated parts. The maker's catalog lists each model's allowed load and the bolts and screws it needs. Follow it exactly." },
      {
        say: "That is why tall, narrow walls have limits. Codes cap a wood shear wall’s height-to-length ratio, around 3.5 to 1, with less strength past 2 to 1.",
        board: {
          title: 'Checking your own lateral work',
          lines: [
            'Shares of all walls add up to the whole load',
            'Unit shear in plf: lb divided by FEET of wall',
            'Hold-down at both ends: wind can blow either way',
            'Height ÷ length within the code’s limit',
            'Walls on both axes, spread around the plan',
          ],
        },
      },
      { pause: "Any questions? This is the arithmetic behind every shear wall schedule you will read on the job next unit." },
      { say: "In a quake the math is the same, only the load comes from the building's weight. Heavy tile roofs make bigger quake loads than light ones." },
      {
        note: {
          prompt: 'In your own words: why does a short shear wall need closer nails and a bigger hold-down than a long one carrying the same load?',
          example: 'The same load is spread over fewer feet, so each foot works harder and needs more nails. And the wall tips about a shorter arm, so the end pulls up harder.',
        },
      },
      { say: "That ends the practice unit. Next unit we go on the job: a client who wants a wall gone, drawings to read, and an inspector at the door." },
    ],
    recap: [
      'A simple diaphragm hands each end wall half the sideways load. Unit shear is that share divided by the wall’s length, in plf.',
      'Compare unit shear with the nailing schedule. Closer edge nails carry more; missing edge nails are the common flaw.',
      'A wall’s end lifts by about the share times the height divided by the length. Hold-downs at both ends resist it.',
    ],
    words: [
      { term: 'unit shear', means: 'the sideways load a shear wall carries per foot of its length' },
      { term: 'edge nailing', means: 'the nails along the edges of a sheathing panel, which set its strength' },
      { term: 'overturning', means: 'the tendency of a pushed wall to tip over about one corner' },
      { term: 'nailing schedule', means: 'a table on the drawings giving nail size and spacing for each wall type' },
      { term: 'aspect ratio', means: 'a wall’s height divided by its length' },
    ],
    homework: {
      deed: 'Work the shear and hold-down for one wall of your home',
      how: '1. Choose an outside end wall of your home and measure its length and height (from inside is fine). 2. Assume the roof hands it 1,500 lb of wind. 3. Find the unit shear and the hold-down force with the formulas from class. 4. Look at the practice nailing table and write which spacing it would need. 5. Note any big openings in that wall, since they shorten its braced length. Keep the sheet.',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'arch203-9',
    title: 'On the job: the client who wants a wall gone',
    minutes: 14,
    goals: [
      'Read the clues that a wall is load-bearing',
      'Explain the steps to remove one safely: engineer, permit, shoring, beam',
      'Estimate the load on the new beam and write to the client clearly',
    ],
    steps: [
      {
        say: "This unit is the work itself. A homeowner wants the wall between her kitchen and living room gone. It's the most common request there is.",
        board: {
          title: 'On the Job: Taking Out a Wall',
          lines: [
            'The client: Ruth, a 1960s two-story house',
            'She wants one open room, kitchen to living room',
            'First question: does that wall carry anything?',
            'If yes: engineer, permit, shoring, beam, posts',
          ],
        },
      },
      { say: "You may be the designer, the builder, or the person she calls first. Your job is the same: never guess about a bearing wall." },
      { say: "Pipes, wires and ducts often run in the wall too. Those move as well, so the plumber and electrician are part of the plan from the start." },
      {
        say: "Here are the clues. No one clue proves it. Together they tell you how careful to be before an engineer confirms it.",
        board: {
          title: 'Signs a wall is bearing',
          lines: [
            'Joists above run across it, and lap or splice over it',
            'A wall stands right above it on the next floor',
            'A beam or wall sits right below it in the basement',
            'It runs down the middle of the house, under the ridge',
            'Outside walls are almost always bearing',
          ],
        },
      },
      { say: "In Ruth's basement you look up: the floor joists run front to back and overlap on a steel beam right under her wall. That settles it. It's bearing." },
      {
        check: {
          ask: 'Upstairs, a wall sits right above the one Ruth wants gone, and in the basement a beam runs under it. What do you tell her?',
          replies: ['It is just a partition, take it out', 'It is very likely bearing; we need an engineer before anything is cut', 'Walls never carry loads in houses', 'Only the drywall matters'],
          right: 1,
          why: 'A wall stacked between a wall above and a beam below is the classic bearing wall. Removing it needs a beam designed in its place, by an engineer or a code table.',
        },
      },
      {
        say: "The plan, in order. This is the sequence a good contractor follows. Skip a step and someone gets hurt or the ceiling sags.",
        board: {
          title: 'Removing a bearing wall',
          lines: [
            '1. Engineer sizes the beam, posts and footings',
            '2. Building permit, with the engineer’s drawing',
            '3. Temporary shoring walls on both sides',
            '4. Remove the wall, set the beam and its posts',
            '5. Inspection before the ceiling is closed up',
          ],
        },
      },
      { say: "Shoring is a temporary stud wall built tight under the joists, a couple of feet off the old wall, both sides. It holds the floor meanwhile." },
      { say: "Ruth gets a choice. A dropped beam hangs below the ceiling and costs less. A flush beam hides in the ceiling, its joists hung on metal hangers." },
      {
        say: "Now the load on the new beam. Same tools as unit two. Joists land from both sides, so the beam takes half of each span.",
        board: {
          title: 'Ruth’s beam, first estimate',
          lines: [
            'Joists span 12 ft each side: tributary 12 ft',
            'Floor 50 psf: w = 50 × 12 = 600 plf',
            'Opening 14 ft: total 600 × 14 = 8,400 lb',
            'Each end: 4,200 lb, a point load on a post',
            'The engineer adds the wall and roof above, if any',
          ],
        },
      },
      {
        solve: {
          title: 'The end load of a new beam',
          prompt: 'A new beam spans 16 ft where a wall came out. Joists land on it from both sides, each spanning 13 ft. The floor is 50 psf. What load does EACH end post carry, in pounds?',
          answer: 5200,
          unit: 'lb',
          hints: [
            'Tributary width = 13 ÷ 2 + 13 ÷ 2 = 13 ft, so w = 50 × 13 = 650 plf.',
            'Total = 650 × 16 = 10,400 lb. Each end takes half.',
          ],
          solution: 'Tributary width = 6.5 + 6.5 = 13 ft. w = 50 × 13 = 650 plf. Total = 650 × 16 = 10,400 lb. Each end post carries 5,200 lb.',
          after: '5,200 pounds on each post. A load like that must go all the way down to a footing, not stop on a floor.',
        },
      },
      { say: "That point load is the part people forget. The post needs solid blocking under it through each floor, and a real footing in the basement." },
      {
        note: {
          prompt: 'List the five steps of removing a bearing wall, in order, and who does each one.',
          example: 'The engineer sizes the beam and posts. We get the permit. The crew builds shoring both sides, then removes the wall and sets the beam. The inspector checks it before the ceiling closes.',
        },
      },
      {
        check: {
          ask: 'The new beam’s end post lands on the subfloor between two joists, with nothing under it. What is wrong?',
          replies: ['Nothing, the subfloor is plywood', 'The post is too tall', 'The load path breaks: it needs solid blocking below and a post down to a footing', 'The beam is too deep'],
          right: 2,
          why: 'A 4,000 to 5,000 lb point load would punch through the subfloor or sag the joists. The path must stay solid all the way to the soil.',
        },
      },
      { say: "Ethics, plainly: you never tell a client a wall is safe to remove because you think so. You tell her what you see, and who must confirm it." },
      { pause: "Any questions about the case? Next you write to Ruth, so be sure the steps are clear in your head first." },
      {
        code: {
          title: 'An email to Ruth',
          kind: 'write',
          prompt: 'Write Ruth a short email after your visit: the wall is likely bearing, what happens next (engineer, permit, shoring, a beam with posts), and one question for her. Use two or three paragraphs.',
          starter: 'Hi Ruth, no problem, we can knock it out Monday.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'Names the engineer', uses: 'engineer', flags: 'i' },
            { name: 'Names the permit', uses: 'permit', flags: 'i' },
            { name: 'Mentions shoring or temporary support', uses: 'shor|temporary', flags: 'i' },
            { name: 'Asks her a question', uses: '\\?' },
            { name: 'No careless promise', lacks: 'no problem', flags: 'i' },
          ],
          hints: [
            'Start with what you found in the basement, in one or two sentences.',
            'Then the steps in order: engineer, permit, temporary shoring walls, beam and posts, inspection. End with a question, such as a dropped or flush beam.',
          ],
          solution: 'Hi Ruth,\nThank you for showing me the house today. The wall between your kitchen and living room is very likely load-bearing: the floor joists above overlap on the steel beam right under it in the basement.\n\nIt can still come out. The next step is a structural engineer, who will size a new beam, its posts and their footings. We then get a building permit, build temporary shoring walls on both sides, remove the wall, set the beam, and have it inspected before the ceiling is closed.\n\nOne question for you: would you prefer a beam hidden in the ceiling, or a lower one below it that costs less?',
          review: 'Is it plain and honest? Does it say the wall is likely bearing and why, give the steps in order, avoid promising dates or prices it cannot know, and end with a real question?',
          after: 'That email protects Ruth and you both. It is clear, honest, and puts the engineer where she belongs.',
        },
      },
      { say: "Next time: the engineer's drawings arrive. We read them, and then we inspect framing against them." },
    ],
    recap: [
      'A wall is likely bearing if joists land or lap on it, a wall stands above it or a beam lies below it. An engineer confirms.',
      'Removal goes: engineer, permit, shoring both sides, beam and posts, inspection. A dropped beam is cheaper; a flush beam hides.',
      'The new beam’s ends are big point loads. Carry them down through solid blocking and posts to a real footing.',
    ],
    words: [
      { term: 'bearing wall', means: 'a wall that carries a floor or roof above it' },
      { term: 'partition', means: 'a wall that only divides space and carries no load' },
      { term: 'shoring', means: 'temporary supports that hold a structure while work is done' },
      { term: 'flush beam', means: 'a beam set within the ceiling, with joists hung from its sides' },
      { term: 'dropped beam', means: 'a beam hung below the joists, seen below the ceiling' },
      { term: 'joist hanger', means: 'a metal bracket that hangs a joist end from a beam' },
    ],
    homework: {
      deed: 'Find one bearing wall in your home and explain how you know',
      how: '1. Walk your home, or a friend’s with permission. Do not open walls or climb into an attic. 2. Pick one interior wall and look for the clues from class: a wall above it, a beam below it in a basement, joists landing on it, where it sits under the ridge. 3. Write a short note: bearing or not, which clues, and how sure you are. 4. Add one line on who would have to confirm it before anyone removed it.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'arch203-10',
    title: 'On the job: reading structural drawings and inspecting',
    minutes: 14,
    goals: [
      'Find your way around a set of structural drawings and their schedules',
      'Read a framing callout, a beam callout and a shear wall tag',
      'Check framing against the drawings and write a clear punch list',
    ],
    steps: [
      {
        say: "Ruth's engineer has sent the drawings. On a real job you read structural sheets every week, so let's learn where things live on them.",
        board: {
          title: 'On the Job: Structural Drawings',
          lines: [
            'S sheets: the structural part of a drawing set',
            'General notes: codes, loads, materials',
            'Plans: foundation, floor framing, roof framing',
            'Details and schedules: how and what, exactly',
            'Then the inspection: is it built as drawn?',
          ],
        },
      },
      {
        say: "Always read the general notes first. They tell you which code edition, which design loads and which lumber grade every number assumes.",
        board: {
          title: 'What the general notes say',
          lines: [
            'Code: the edition the building is designed to',
            'Loads: floor live, roof snow, wind speed, quake data',
            'Lumber: species and grade, such as DF-L No. 2',
            'Nails, bolts and connectors: sizes and makers',
            'Inspections the engineer requires',
          ],
        },
      },
      { say: "On the framing plan, an arrow with a line through it shows which way joists run. Beside it a callout says size and spacing: '2x10 @ 16 in o.c.'." },
      { say: "A detail is drawn bigger, to show exactly how parts connect. A bubble on the plan names the detail and the sheet where you will find it." },
      {
        say: "Engineered lumber is common now. Here is how callouts read. Learn them and the plans stop looking like code.",
        board: {
          title: 'Reading callouts',
          lines: [
            '2x10 @ 16" o.c.: joists, 16 in on center',
            '(2) 1-3/4 x 11-7/8 LVL: two LVL plies, nailed together',
            'HD1: a hold-down, its type in the schedule',
            'SW2: a shear wall type, its nailing in the schedule',
            'Dashed or solid beam lines: check the legend',
          ],
        },
      },
      {
        check: {
          ask: 'A plan shows "(3) 1-3/4 x 9-1/4 LVL". What is it?',
          replies: ['Three separate beams', 'One beam of three LVL plies, each 1-3/4 by 9-1/4 inches', 'Three joists at 9 ft', 'A steel beam'],
          right: 1,
          why: 'The number in parentheses counts plies fastened together into one beam: here 5-1/4 inches wide and 9-1/4 deep. The fastening pattern comes from the maker.',
        },
      },
      { say: "LVL means laminated veneer lumber: thin wood veneers glued in a stack. It is stronger and straighter than sawn lumber and comes in long lengths." },
      {
        say: "Most structural sets are ordered much like this, so you soon know where to look.",
        board: {
          title: 'A typical structural set',
          lines: [
            'S0: general notes and abbreviations',
            'S1: foundation plan, footings and anchor bolts',
            'S2: floor and roof framing plans',
            'S3: sections and details',
            'Schedules: beams, posts, shear walls, hold-downs',
          ],
        },
      },
      { say: "A schedule is a table. The shear wall schedule says, for SW2, which sheathing, nail size, edge spacing, field spacing and anchor bolts." },
      {
        solve: {
          title: 'How many joists to order',
          prompt: 'The framing plan shows joists at 16 in on center across a floor 20 ft long, with a joist at each end. How many joists is that?',
          answer: 16,
          unit: 'joists',
          hints: [
            '20 ft is 240 in. Divide by 16 to count the spaces.',
            '240 ÷ 16 = 15 spaces. One more joist than spaces.',
          ],
          solution: '20 ft = 240 in. 240 ÷ 16 = 15 spaces. With a joist at each end there is one more joist than spaces: 16 joists. Doubled joists under walls and at openings come extra.',
          after: 'Sixteen, plus any doubles the plan shows. Counting spaces instead of members is the classic slip.',
        },
      },
      { say: "When the drawings are unclear or disagree, you don't guess. You send a request for information, an RFI, and wait for the engineer's written answer." },
      {
        check: {
          ask: 'The framing plan says 2x10 joists, but the detail for the same floor shows 2x12. What do you do?',
          replies: ['Use whichever is cheaper', 'Send an RFI to the engineer and wait for a written answer', 'Use 2x10 because the plan wins', 'Ask the lumberyard'],
          right: 1,
          why: 'Conflicts go to the designer of record in writing. Guessing either way can leave a floor undersized or waste money, and the RFI creates a record.',
        },
      },
      { say: "Then inspection. The building inspector checks framing before walls are closed. Some jobs also need special inspections the engineer names." },
      { say: "Nothing gets covered until it passes. Drywall over uninspected framing can mean tearing it off again at the owner's cost, or yours." },
      { pause: "Any questions before we inspect? Bring the drawing in your head: shear wall SW2 is 7/16 OSB with 8d nails at 4 inches on the edges." },
      {
        lab: {
          title: 'Inspecting a wall against the drawings',
          at: 1,
          intro: "Come to the wall section. Soren has framed a shear wall to drawing SW2, with a few faults hidden in it. Find them like an inspector.",
          steps: [
            {
              do: 'Measure the nail spacing along a panel edge',
              ask: 'The tape reads nails at about 6 in. SW2 calls for 4 in edges. What do you write?',
              replies: ['Passes, close enough', 'Fails: add edge nails to 4 in o.c.', 'Passes if the nails are long'],
              right: 1,
              why: 'Edge spacing sets the wall’s strength. 6 in gives about a third less capacity than 4 in, so it must be renailed before cover.',
            },
            {
              do: 'Look at the nail heads',
              see: 'Several heads are driven deep into the OSB, past its face. Overdriven nails cut the panel and lose strength. You mark them: extra nails needed.',
            },
            {
              do: 'Check each end of the wall for its hold-down',
              ask: 'The left end has HD1 bolted on. The right end has none. Is that acceptable?',
              replies: ['Yes, one is enough', 'No: wind and quakes can tip it either way, so both ends need one', 'Yes, if the anchor bolts are close together'],
              right: 1,
              why: 'Overturning goes both ways. The drawings show HD1 at both ends, so the missing one goes on the punch list.',
            },
            {
              do: 'Look up at the joist hangers',
              see: 'One hanger has only half its holes nailed. Hangers are rated with every hole filled with the nail the maker specifies. Another item for the list.',
            },
          ],
          record: 'Write your punch list: each fault, where it is, and what fixes it.',
          after: 'A good punch list is specific: what, where, what fixes it. That list is how a building ends up built as it was designed.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you read first on any structural drawing set, and why.',
          example: 'The general notes for the loads and grades, the framing plan for sizes and directions, and the schedules for the nailing and hold-downs.',
        },
      },
      { say: "Next time: the plumber has been. We look at notches and holes, the most common damage to good framing." },
    ],
    recap: [
      'Read the general notes first: code edition, loads and grades. Plans show sizes and directions; schedules give exact nailing and hardware.',
      'A callout like (2) 1-3/4 x 11-7/8 LVL is one beam of two plies. Conflicts in the drawings go to the engineer as an RFI.',
      'Inspect against the drawings: edge nailing, overdriven nails, hold-downs at both ends, every hanger hole filled. Write a specific punch list.',
    ],
    words: [
      { term: 'general notes', means: 'the sheet of codes, loads and materials a structural design assumes' },
      { term: 'schedule', means: 'a table on the drawings listing types of members, walls or hardware' },
      { term: 'LVL', means: 'laminated veneer lumber: glued wood veneers, strong and straight' },
      { term: 'RFI', means: 'a request for information sent to the designer to settle a question' },
      { term: 'punch list', means: 'a list of things to fix before work is accepted' },
      { term: 'callout', means: 'a label on a drawing naming a member’s size or type' },
    ],
    homework: {
      deed: 'Read a real set of structural drawings and list five callouts',
      how: '1. Find a real drawing set: many cities post permit drawings online, and many libraries and plan services share sample house plans. 2. Find the general notes and write the floor live load and the lumber grade. 3. Find five callouts (a joist, a beam, a post, a shear wall, a hold-down) and write what each one means in plain words. 4. Write one question you would send as an RFI.',
      link: 'https://www.awc.org/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'arch203-11',
    title: 'On the job: notches, holes and the plumber’s saw',
    minutes: 13,
    goals: [
      'Know the U.S. code limits for notches and holes in joists and studs',
      'Spot cuts that break the rules, and know that trusses and I-joists differ',
      'Record a field problem and send it to the right person',
    ],
    steps: [
      {
        say: "The plumber, the electrician and the duct installer all need to pass through the framing. Good framing is ruined by bad cuts more than anything else.",
        board: {
          title: 'On the Job: Notches and Holes',
          lines: [
            'Pipes, wires and ducts must pass through framing',
            'Some cuts are allowed, by the code’s rules',
            'Trusses and I-joists follow the maker’s rules',
            'A bad cut is fixed by a repair, not hidden',
          ],
        },
      },
      { say: "Remember why from unit one. The top of a joist is squeezed, the bottom stretched, and the middle does little. So holes go in the middle." },
      { say: "And near the supports the bottom does little bending work, which is why a small notch is allowed at the ends but not in the middle third." },
      {
        say: "Here are the sawn-joist rules from the U.S. residential code. Copy them. Inspectors measure exactly these.",
        board: {
          title: 'Sawn joists (IRC)',
          lines: [
            'Notch top or bottom: no deeper than 1/6 of the depth',
            'No notch in the middle third of the span',
            'Notch at the end: no deeper than 1/4 of the depth',
            'Holes: no bigger than 1/3 of the depth',
            'Holes at least 2 in from top and bottom edges',
          ],
        },
      },
      {
        solve: {
          title: 'The biggest hole in a 2x10',
          prompt: 'A 2x10 joist is really 9.25 in deep. Under the U.S. residential code, what is the largest hole the plumber may bore through it, in inches?',
          answer: 3.08,
          tolerance: 0.03,
          unit: 'in',
          hints: [
            'Holes may be up to one third of the depth.',
            '9.25 ÷ 3.',
          ],
          solution: '9.25 ÷ 3 = 3.08 in. It must also stay at least 2 in from the top and bottom edges, which fits: 9.25 − 3.08 leaves about 3.1 in to split.',
          after: 'About 3 inches. A 3 inch drain pipe needs a hole a little bigger than that, so it often fits only in deeper joists.',
        },
      },
      {
        check: {
          ask: 'A plumber has notched the bottom of a 2x10 joist 2 inches deep at the middle of its span. Is it allowed?',
          replies: ['Yes, 2 in is small', 'Yes, if he glues a strip of wood over it', 'Yes, since it is in the bottom', 'No: no notches in the middle third, and 2 in is past 1/6 of 9.25 in'],
          right: 3,
          why: 'The bottom at mid-span is where tension is highest. The code forbids notches in the middle third, and 1/6 of 9.25 is about 1.5 in anyway. It needs a repair.',
        },
      },
      {
        say: "Studs have rules too. The numbers depend on whether the wall is bearing.",
        board: {
          title: 'Studs (IRC)',
          lines: [
            'Bearing or outside wall: notch up to 25% of the width',
            'Non-bearing wall: notch up to 40%',
            'Bore: 40% in bearing walls (60% if doubled), 60% others',
            'Keep 5/8 in of wood to each edge',
            'Steel plates guard wires and pipes near the face',
          ],
        },
      },
      { say: "A 2x4 is 3.5 inches wide. 25 percent is under an inch. So a bearing-wall notch for a pipe of any size usually means a different route." },
      { say: "Now the exceptions that matter most. Engineered I-joists and trusses are NOT sawn lumber. The sawn-joist rules do not apply to them." },
      {
        say: "For I-joists, the maker publishes a hole chart: where in the web, how big, how far from the supports. Never cut or notch the flanges.",
        board: {
          title: 'Trusses and I-joists',
          lines: [
            'I-joists: holes in the web, per the maker’s chart',
            'Never cut an I-joist flange, top or bottom',
            'Trusses: never cut, drill or notch any member',
            'A damaged truss needs a repair letter from its engineer',
            'If unsure, stop and ask before cutting',
          ],
        },
      },
      {
        check: {
          ask: 'An electrician wants to drill a 1 in hole through a roof truss chord. What do you tell him?',
          replies: ['Fine, it is a small hole', 'No: trusses are not to be cut or drilled unless the truss engineer approves', 'Fine, if he fills the hole with glue after', 'Fine, if it is in the middle'],
          right: 1,
          why: 'Truss members are sized tightly, and the plates and chords work as a unit. Any cut needs a written repair from the truss designer.',
        },
      },
      { say: "When you find a bad cut, the fix is a repair: sistering a new joist alongside, a steel plate, or an engineer's detail. Then it is inspected." },
      { say: "Plan the routes early. A designer who leaves a chase or soffit for the big drain and duct runs saves the framing from the saw later." },
      { say: "And the ethics. You never close up a damaged member behind drywall. Photograph it, mark it, report it. Hidden damage becomes someone's ceiling." },
      { pause: "Any questions about the rules? Ask about the numbers now, because you'll use them every time a trade walks through a frame." },
      {
        explain: {
          ask: 'In your own words, why are holes allowed in the middle of a joist’s depth, but notches forbidden in the middle third of its span?',
          look: ['tension', 'compression', 'middle', 'bending', 'bottom'],
          model: 'Bending stress is highest at the top and bottom faces and near mid-span, and close to zero at the middle of the depth. A hole near the center line takes little strength; a notch at the bottom near mid-span cuts the fibers working hardest.',
        },
      },
      { say: "Next time: an older house, an earthquake retrofit, and a question you have to send to the engineer in writing." },
    ],
    recap: [
      'Sawn joists: notches ≤ 1/6 of the depth and never in the middle third of the span; end notches ≤ 1/4; holes ≤ 1/3, at least 2 in from the edges.',
      'Studs: notch 25% in bearing walls, 40% in others; bore 40% in bearing (60% if doubled), 60% in others. Trusses: never cut.',
      'A bad cut gets a repair, a photo and a report. Never hide damage behind a finish.',
    ],
    words: [
      { term: 'notch', means: 'a cut taken out of the edge of a member' },
      { term: 'bore', means: 'to drill a hole through a member' },
      { term: 'I-joist', means: 'an engineered joist with wood flanges and a thin OSB web' },
      { term: 'flange', means: 'the top or bottom piece of an I-joist, doing most of its work' },
      { term: 'sister', means: 'to fasten a new member alongside a damaged one' },
      { term: 'repair letter', means: 'a written fix from an engineer for a damaged member' },
    ],
    homework: {
      deed: 'Make a notch-and-hole card for your phone',
      how: '1. Write the joist and stud rules from class on one card or phone note. 2. Work out the numbers for a 2x8, a 2x10 and a 2x12 joist: largest hole, deepest top or bottom notch, deepest end notch. 3. Work out the notch and bore limits for a 2x4 and a 2x6 stud. 4. Find one I-joist maker’s hole chart online and note the rule you found most surprising. Keep the card.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'arch203-12',
    title: 'On the job: a quake retrofit and a note to the engineer',
    minutes: 14,
    goals: [
      'Spot the common quake weaknesses of an older wood house',
      'Check anchor bolt spacing against the U.S. residential code',
      'Write a clear RFI to the engineer that gets a useful answer',
    ],
    steps: [
      {
        say: "A new case. The Parks own a 1940s house on the West Coast. They want to know if it would survive a strong earthquake, and what fixing it involves.",
        board: {
          title: 'On the Job: A Quake Retrofit',
          lines: [
            'Older wood houses fail in a few known ways',
            'Unbolted sill: the house slides off its foundation',
            'Cripple walls: short walls under the floor fold',
            'The fix: bolt it down and brace the cripple walls',
            'Standard guide: FEMA P-1100',
          ],
        },
      },
      { say: "Many houses built before about 1980 were simply set on the foundation. The wood sill plate rests there with few or no bolts holding it down." },
      {
        say: "Here is what a retrofit adds. Each step closes a gap in the sideways load path you traced in unit one.",
        board: {
          title: 'A typical house retrofit',
          lines: [
            'Anchor bolts or plates: sill tied to the foundation',
            'Plywood on the cripple walls: they become shear walls',
            'Framing clips: floor tied to the top of the cripple wall',
            'A water heater strapped to the wall',
            'Designed by an engineer or a prescriptive plan',
          ],
        },
      },
      { say: "A cripple wall is a short stud wall between the foundation and the first floor. Unbraced, it racks like the bare wall you pushed in unit one." },
      {
        check: {
          ask: 'In the Parks’ crawl space you see short stud walls with no sheathing, standing on the foundation under the floor. What is the risk?',
          replies: ['None, short walls are strong', 'The cripple walls can rack and fold, dropping the house', 'They will make the floor squeak', 'They carry too much insulation'],
          right: 1,
          why: 'Unbraced cripple walls are a classic quake failure. Plywood nailed to the studs turns them into shear walls, and bolts tie them to the foundation.',
        },
      },
      {
        say: "For new work, U.S. residential code sets anchor bolts. Retrofits follow the guide and the engineer, but these numbers are a good first check.",
        board: {
          title: 'Anchor bolts (IRC, new work)',
          lines: [
            '1/2 in bolts, at least 7 in into the concrete',
            'At most 6 ft apart along the sill',
            'One within 12 in of each end of every sill piece',
            'At least two bolts in each piece of sill plate',
            'Seismic areas add large square washers',
          ],
        },
      },
      {
        solve: {
          title: 'Counting anchor bolts',
          prompt: 'A sill plate is one piece, 40 ft long. Put a bolt 1 ft in from each end and space the rest evenly, no more than 6 ft apart. What is the fewest bolts?',
          answer: 8,
          unit: 'bolts',
          hints: [
            'The two end bolts are 40 − 2 = 38 ft apart.',
            '38 ÷ 6 = 6.3, so you need 7 spaces. Bolts are one more than spaces.',
          ],
          solution: 'End bolts at 1 ft from each end leave 38 ft between them. 38 ÷ 6 = 6.33, so round up to 7 spaces (5.4 ft each). Seven spaces need 8 bolts.',
          after: 'Eight bolts. Rounding the spaces down would leave a gap longer than 6 ft, so you always round the spaces up.',
        },
      },
      { say: "In a tight crawl space, retrofit crews often use steel foundation plates screwed to the side of the sill instead of drilling down through it." },
      {
        explain: {
          ask: 'In your own words, how does a quake push an unbolted house off its foundation, and how does a retrofit stop it?',
          look: ['sill', 'bolt', 'cripple wall', 'plywood', 'foundation', 'slide'],
          model: 'The ground moves and the house’s weight lags behind, so an unbolted sill slides or the cripple walls rack and fold. Bolts tie the sill down, and plywood turns the cripple walls into shear walls.',
        },
      },
      { say: "Some states help pay. California's Earthquake Brace and Bolt program offers grants for exactly this work on qualifying houses. Check your state." },
      { say: "Safety: a crawl space is a confined space, with wires, pests and sometimes asbestos in older houses. Only trained people with the right gear go in." },
      {
        say: "Now a question comes up. The plan says bolts at 4 ft, but a crawl-space pipe runs where two bolts should go. You write an RFI. Here is how.",
        board: {
          title: 'A good RFI',
          lines: [
            'One question per RFI, with a number and a date',
            'Where: sheet, detail, gridline or room',
            'What you found, with a photo or sketch',
            'Your suggested fix, if you have one',
            'When you need the answer, and what waits on it',
          ],
        },
      },
      {
        check: {
          ask: 'Which RFI is most likely to get a fast, useful answer?',
          replies: ['"Bolts don’t work. Please advise."', '"S2, north wall: a pipe blocks two bolts. Shift each 8 in? Photo attached."', '"Call me."', '"We changed the bolts."'],
          right: 1,
          why: 'It says where, what was found, proposes a fix and shows a photo. The engineer can answer in one line. The others start a phone chase or skip the engineer.',
        },
      },
      { say: "And respect the line between roles. You report what you find and suggest; the engineer of record decides and signs. That line protects everyone." },
      { say: "Keep a log: every RFI, its answer and its date. When the inspector asks why a bolt moved, you hand over the engineer's written reply." },
      { pause: "Any questions? Next you write the RFI yourself, so ask about anything in the case first." },
      {
        code: {
          title: 'An RFI to the engineer',
          kind: 'write',
          prompt: 'Write the RFI: on sheet S2, along the north foundation, a gas pipe sits where two anchor bolts at 4 ft are drawn. Say where, what you found, propose a fix, and say when you need an answer.',
          starter: 'Bolts don’t work. Please advise.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says the sheet', uses: 'S-?2', flags: 'i' },
            { name: 'Names the bolts', uses: 'bolt', flags: 'i' },
            { name: 'Says what is in the way', uses: 'pipe', flags: 'i' },
            { name: 'Proposes a fix', uses: 'propose|suggest|could we|can we|recommend', flags: 'i' },
            { name: 'Says when an answer is needed', uses: 'by |before |need', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
          ],
          hints: [
            'Lead with where: sheet S2, the north foundation wall, near which room or gridline.',
            'Then what you found, a proposed fix (shift each bolt about 8 in either side of the pipe), and a date, such as before the inspection on Friday.',
          ],
          solution: 'RFI 07, sheet S2, north foundation wall.\n\nAt the north wall under the kitchen, a gas pipe runs where two anchor bolts at 4 ft on center are drawn. The pipe is live, and moving it would need a licensed plumber and a separate permit.\n\nCould we shift those two bolts about 8 in to either side of the pipe, keeping every other spacing at 4 ft? A photo and a sketch with dimensions are attached.\n\nWe need an answer by Thursday, before the framing inspection on Friday.',
          review: 'Is the location exact, the problem stated plainly, a fix proposed, a deadline given, and is there one clear question the engineer can answer quickly?',
          after: 'That RFI can be answered in one line. Clear questions get fast answers, and the record protects the job.',
        },
      },
      { say: "That ends the job unit. Next unit is your own project: one real structure, studied from end to end." },
    ],
    recap: [
      'Older wood houses fail by sliding off unbolted sills and by unbraced cripple walls folding. FEMA P-1100 is the standard U.S. guide to retrofit them.',
      'New U.S. sills: 1/2 in bolts at most 6 ft apart, within 12 in of each end, at least two per piece. Round the spaces up.',
      'An RFI asks one question: where, what you found, a proposed fix, a photo and a date. The engineer of record decides.',
    ],
    words: [
      { term: 'sill plate', means: 'the wood board bolted to the top of a foundation wall' },
      { term: 'anchor bolt', means: 'a bolt set in concrete that ties the sill to the foundation' },
      { term: 'cripple wall', means: 'a short stud wall between the foundation and the first floor' },
      { term: 'retrofit', means: 'strengthening an existing building to a better standard' },
      { term: 'engineer of record', means: 'the licensed engineer responsible for a project’s structural design' },
    ],
    homework: {
      deed: 'Write a one-page quake or wind check for your own home',
      how: '1. Find your home’s age (county property records or the owner). 2. From outside, or in a basement you can stand in, look for the foundation type and any visible bolts or straps. Do not enter crawl spaces or attics. 3. Look up what hazard your area faces most (the USGS and FEMA have free maps). 4. Write one page: what you could see, what you could not, the likely weak spots, and who you would call to look properly.',
      link: 'https://www.fema.gov/emergency-managers/risk-management/earthquake',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'arch203-13',
    title: 'Your project: plan a load-path report',
    minutes: 13,
    goals: [
      'Choose a real space whose framing you can study safely',
      'Write a project question and the numbers you will gather',
      'Make a data sheet, a schedule and firm safety limits',
    ],
    steps: [
      {
        say: "The last unit is one project, yours, done in four sittings and kept. You will study how one real space in your life stands up.",
        board: {
          title: 'Your Project: Plan It',
          lines: [
            'The project: a one-page load-path report',
            'Lesson 13: plan it. Lesson 14: measure it.',
            'Lesson 15: check and improve it. Lesson 16: show it.',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: "The finished report has a framing sketch, the load path traced, one joist and one beam or post checked, the bracing you found, and honest limits." },
      { say: "Why this? Reading a real structure and explaining it on one page is exactly what a designer, builder or inspector does on a first site visit." },
      {
        say: "Choose a space where the framing can be seen or worked out without opening anything. Here are good choices.",
        board: {
          title: 'Good spaces to study',
          lines: [
            'An unfinished basement: joists, beam and posts in view',
            'A garage with an open ceiling or exposed rafters',
            'A backyard deck or porch, looked at from the ground',
            'A shed, a carport, or a park pavilion',
            'Your own room, if a basement below shows its floor',
          ],
        },
      },
      {
        check: {
          ask: 'Which space is best for this project?',
          replies: ['An attic you would reach by climbing over the joists', 'A neighbor’s garage you have not asked about', 'An unfinished basement in your home, where the joists and beam are in view', 'A building site after hours'],
          right: 2,
          why: 'It is yours, safe to stand in, and shows the framing. Attics, sites after hours and places you have no permission for are all out.',
        },
      },
      {
        say: "Now the question. A good one names the space, what you will find, and what you will check.",
        board: {
          title: 'A project question',
          lines: [
            'Weak: how does my house work?',
            'Strong: how does my kitchen floor reach the ground,',
            'and do its joists and center post pass a span check?',
            'A place, a load path, and a check you can show',
          ],
        },
      },
      { say: "Then list what you will gather. You already know the formulas. The project is mostly careful measuring and honest assumptions." },
      {
        say: "Make a data sheet now, on paper or in a spreadsheet, so the measuring day has a place for every number.",
        board: {
          title: 'The data sheet',
          lines: [
            'Joist size (measured), spacing and direction',
            'Clear span, face to face of the supports',
            'Beam and post sizes, post spacing, what is below',
            'Grade stamp if you can read it; else assume No. 2',
            'Bracing seen: sheathing, straps, bolts, hold-downs',
          ],
        },
      },
      { say: "Tools are cheap: a tape measure, a flashlight, a phone for photos and a compass, and graph paper or a free drawing app." },
      { say: "Pick a space small enough to finish: one floor, one deck, one shed. A whole house is a month of work. One room is an afternoon." },
      {
        say: "Safety and permission come first. Write these limits at the top of your plan today.",
        board: {
          title: 'Safe and legal limits',
          lines: [
            'Only spaces you can stand in. No attics or crawl spaces.',
            'No ladders above the second step; no roofs',
            'Open nothing, cut nothing, load-test nothing',
            'Ask the owner or landlord first',
            'Real damage seen? Tell the owner, suggest an engineer',
          ],
        },
      },
      {
        check: {
          ask: 'While planning, you notice a basement joist with a long crack and a sag. What does the plan say to do?',
          replies: ['Jack it up yourself to see if it moves', 'Photograph it, tell the owner, and recommend a licensed engineer or contractor', 'Ignore it, since it is only homework', 'Stand on it to test it'],
          right: 1,
          why: 'Your job here is to observe and report. Repairs and load tests need a professional. Telling the owner may be the most useful thing the project does.',
        },
      },
      { say: "Before you measure anything, make a first estimate. It tells you what size of numbers to expect, so a wrong measurement jumps out." },
      {
        solve: {
          title: 'The load on the floor you will study',
          prompt: 'Your floor is 12 ft by 14 ft. Use 40 psf live plus 10 psf dead. What is the total load the floor carries, in pounds?',
          answer: 8400,
          unit: 'lb',
          hints: [
            'Area = 12 × 14 = 168 ft². Total load per square foot is 40 + 10.',
            '168 × 50.',
          ],
          solution: 'Area = 12 × 14 = 168 ft². Load = 168 × (40 + 10) = 168 × 50 = 8,400 lb, shared out by the joists to their supports.',
          after: '8,400 pounds, about two cars. Every bit of it has to reach the soil. That is what your report will show.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, the space you chose, who gave permission, and how you will know the project is finished.',
          example: 'How does my kitchen floor reach the ground, and do its joists and post pass? The basement under it, with my parents’ OK. Done when a one-page report is shown to them.',
        },
      },
      { pause: "Any questions? The question and the safety limits are the two things to get right today. Ask about either." },
      { say: "Your homework is the plan: question, permission, data sheet, first estimate and dates for the next three sittings. Next time you measure." },
    ],
    recap: [
      'Your project is a one-page load-path report on one real space: a framing sketch, the path traced, members checked, bracing found, limits stated.',
      'Pick a space you may stand in, with permission. Write a question that names the space, the path and the check.',
      'Make a data sheet and a first estimate. Write firm limits: no attics, crawl spaces, ladders or roofs, nothing opened or loaded.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'data sheet', means: 'a page with a place for every measurement and assumption' },
      { term: 'first estimate', means: 'a rough answer worked out early, to check later numbers against' },
      { term: 'assumption', means: 'a value you choose when you cannot measure it, stated plainly' },
    ],
    homework: {
      deed: 'Write the plan for your load-path report',
      how: '1. Choose the space and ask the owner or landlord for permission. 2. Write your project question. 3. Copy the data sheet from the board onto paper or a spreadsheet. 4. Work out a first estimate of the total floor or roof load. 5. Write the safety limits at the top and put the next three sittings on a calendar. Keep the page for next lesson.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'arch203-14',
    title: 'Your project: measure the framing and trace the path',
    minutes: 14,
    goals: [
      'Measure joists, spacing, spans and supports accurately',
      'Read a lumber grade stamp and sketch a framing plan',
      'Trace the load path and work the first numbers',
    ],
    steps: [
      {
        say: "Today you measure. A careful hour on site beats a clever hour at the desk, because every later number comes from today's.",
        board: {
          title: 'Your Project: Measure It',
          lines: [
            'Measure: sizes, spacing, spans, supports',
            'Read: grade stamps and connectors',
            'Sketch: a framing plan with arrows',
            'Trace: the path from floor to soil',
            'Work: the first loads and reactions',
          ],
        },
      },
      { say: "Measure the joist itself, not its name. A 2x10 is 1.5 by 9.25 inches. Older houses may have full-size or odd lumber, so write what the tape says." },
      { say: "Direction first: in a basement you see it. Upstairs, rows of nail or screw heads in a bare subfloor follow the joists, so they show the direction." },
      { say: "Spacing: measure from one joist's edge to the next joist's same edge, over several joists, and divide. It's almost always 12, 16 or 24 inches." },
      {
        solve: {
          title: 'Spacing from a count',
          prompt: 'Along a 16 ft wall you count 13 joists, with one at each end. What is the spacing, in inches on center?',
          answer: 16,
          unit: 'in',
          hints: [
            '13 joists make 12 spaces.',
            '16 ft = 192 in. Divide by 12.',
          ],
          solution: '13 joists have 12 spaces between them. 16 ft = 192 in. 192 ÷ 12 = 16 in on center.',
          after: '16 inches, the most common spacing in U.S. houses. Counting spaces, not members, gets it right.',
        },
      },
      {
        say: "Span is the clear distance between the faces of the supports, not the joist's whole length. Measure at the bottom, where the joist bears.",
        board: {
          title: 'Measuring well',
          lines: [
            'Size: measure depth and width, write both',
            'Spacing: over several bays, then divide',
            'Clear span: face of one support to face of the next',
            'Note what each end sits on, and its bearing length',
            'Photograph everything with a tape in the shot',
          ],
        },
      },
      {
        check: {
          ask: 'A joist is 15 ft long, resting 3 in on a wall at one end and 3 in on a beam at the other. What is its clear span?',
          replies: ['15 ft 6 in', '15 ft', '14 ft 6 in', '14 ft'],
          right: 2,
          why: 'The clear span runs between the faces of the supports: 15 ft less 3 in at each end, so 14 ft 6 in. The bearing is not part of the span.',
        },
      },
      { pause: "Any questions about measuring before we read a stamp? Ask now, because tomorrow you do this alone." },
      {
        lab: {
          title: 'Reading a grade stamp and a joist',
          intro: "Come to the demonstration table. I have three offcuts of real joists here, stamps and all. Read them as you would on site.",
          steps: [
            {
              do: 'Tip the first board to the light and find the stamp',
              see: 'An inked stamp: a grading agency’s mark, a mill number, "No. 2", "S-P-F" and "KD-HT". Kiln dried and heat treated, spruce-pine-fir, grade No. 2.',
            },
            {
              do: 'Measure the board with the tape',
              ask: 'It is sold as a 2x8. What does the tape read?',
              replies: ['2 × 8 in', '1.5 × 7.25 in', '1.75 × 8.5 in'],
              right: 1,
              why: 'A 2x8 is dressed to 1.5 × 7.25 inches. Always use the real size in S and in span checks.',
            },
            {
              do: 'Read the second stamp',
              ask: 'It reads "DF-L Sel Str". What does that tell you?',
              replies: ['Douglas fir-larch, Select Structural, a high grade', 'Damaged, select for scrap', 'A metal joist'],
              right: 0,
              why: 'DF-L is Douglas fir-larch, and Select Structural is the top common grade. Species and grade set the span a table allows.',
            },
            {
              do: 'Look at the third board, painted over',
              see: 'No stamp shows. On site you would note "grade unknown" and use a conservative assumption, such as No. 2 SPF, in your checks.',
            },
          ],
          record: 'Write what each part of a grade stamp means, and what you will assume if you cannot find one.',
          after: 'That is how inspectors check lumber on site. When the stamp is hidden, you say so and assume low.',
        },
      },
      {
        say: "Now sketch. Draw the room's outline to scale on graph paper. Draw joists as an arrow across the span, labeled with size and spacing.",
        board: {
          title: 'The framing sketch',
          lines: [
            'Outline to scale, north arrow, the date',
            'Joists: an arrow across the span, "2x10 @ 16 in"',
            'Beams as heavy lines, posts as squares, with sizes',
            'Clear spans dimensioned',
            'Bracing and connectors noted where you saw them',
          ],
        },
      },
      { say: "Then trace the path in a second color: from the floor, into a joist, to the beam, into each post, down to the footing. Mark every hand-off." },
      {
        say: "A worked example of the path, written as you would write it beside your sketch.",
        board: {
          title: 'A load path, written out',
          lines: [
            'Floor: 50 psf on the kitchen, 12 × 14 ft',
            'Joists: 2x10 @ 16 in, 66.7 plf, 467 lb at each end',
            'Beam: steel, center of house, onto posts at 10 ft',
            'Post: 120 ft² × 50 psf = 6,000 lb',
            'Footing: assumed 2 × 2 ft, not seen',
          ],
        },
      },
      { say: "Where you can't see a link, a footing under a slab or a bolt behind finish, draw it dashed and write 'assumed'. That honesty is the point." },
      {
        check: {
          ask: 'You cannot see whether a basement post has a footing, because the slab covers it. What goes on your sketch?',
          replies: ['Draw a footing and say nothing', 'Leave the post off', 'Draw it dashed and note "footing assumed, not seen"', 'Remove part of the slab to check'],
          right: 2,
          why: 'Mark what you assumed and say so. Never break into a slab or wall for this project, and never pass off a guess as a fact.',
        },
      },
      { say: "Last, work the first numbers with unit two's tools: the load per foot on one joist, its end reaction, and the load on one post." },
      { say: "Compare each with your first estimate. If a reaction is ten times what you expected, look for a slipped unit before you look for a weak joist." },
      {
        explain: {
          ask: 'In your own words, how do you tell what you measured from what you assumed, and why does it matter in a report?',
          look: ['measured', 'assumed', 'dashed', 'photo', 'honest'],
          model: 'I write measured numbers with the tape in the photo, and mark anything I could not see as assumed, dashed on the sketch. A reader must know which parts are facts before relying on them.',
        },
      },
      { say: "Your homework is today's work in real life: measure, read stamps, sketch, trace, and the first numbers. Next time we check them." },
    ],
    recap: [
      'Measure the real size, spacing over several bays, and the clear span between support faces. Photograph with a tape in view.',
      'A grade stamp gives species, grade and drying. If it is hidden, say so and assume a conservative grade.',
      'Sketch to scale, trace the path in color, and draw anything unseen dashed and marked assumed.',
    ],
    words: [
      { term: 'grade stamp', means: 'the ink mark on lumber giving its species, grade and agency' },
      { term: 'clear span', means: 'the distance between the faces of a member’s supports' },
      { term: 'dressed size', means: 'the real size of lumber after planing, smaller than its name' },
      { term: 'framing plan', means: 'a drawing from above showing members, sizes and directions' },
      { term: 'Select Structural', means: 'a high visual grade of structural lumber' },
    ],
    homework: {
      deed: 'Measure your space and sketch its framing plan',
      how: '1. Go to your chosen space with permission, a tape, a flashlight and your data sheet. 2. Measure joist size, spacing over several bays, clear span and bearing at each end; the beam and post sizes and post spacing. 3. Look for a grade stamp. 4. Sketch the framing plan to scale and trace the load path in a second color, dashing anything assumed. 5. Work the load per foot on one joist, its end reaction and the load on one post. Photograph it all.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'arch203-15',
    title: 'Your project: check your numbers and improve the report',
    minutes: 13,
    goals: [
      'Check your joist against a real span table and the rule of thumb',
      'Check the post and footing, and test your own work for errors',
      'Decide what to recommend, including when to call a professional',
    ],
    steps: [
      {
        say: "You have measurements and first numbers. Today we check them three ways, find what is weak in the report, and fix it.",
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'Check 1: the joist against a real span table',
            'Check 2: the rule of thumb, as a sanity test',
            'Check 3: the post, its slenderness and footing',
            'Then: review your own work, and improve it',
          ],
        },
      },
      { say: "Start with the span table. Use the American Wood Council's free span calculator, or the code's tables, for your species, grade and spacing." },
      { say: "Enter the loads you assumed: usually 40 psf live and 10 dead for a floor, 30 psf live in sleeping rooms. Write exactly what you entered." },
      { say: "If the grade was hidden, run the calculator with your low assumption. If it passes there, it passes for any better grade too." },
      {
        say: "Then say how much of the allowed span you are using. It is one number a reader understands at once.",
        board: {
          title: 'Span used',
          lines: [
            'Span used = your clear span ÷ the allowed span',
            'Under 100%: the table allows it',
            'Near 100%: it works, with little to spare',
            'Over 100%: flag it for a professional to look at',
          ],
        },
      },
      {
        solve: {
          title: 'How much of the allowed span is used?',
          prompt: 'Your joist’s clear span is 13 ft 6 in. The span table allows 16 ft 1 in for its size, grade and spacing. What percent of the allowed span is used? Round to a whole percent.',
          answer: 84,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Change both to feet: 13.5 ft and 16.083 ft.',
            '13.5 ÷ 16.083, times 100.',
          ],
          solution: '13 ft 6 in = 13.5 ft. 16 ft 1 in = 16.083 ft. 13.5 ÷ 16.083 = 0.839, about 84% of the allowed span.',
          after: 'About 84 percent. Inside the table with room to spare, and now a reader knows it in one line.',
        },
      },
      { say: "Next the rule of thumb from unit one: depth about span over two, plus two. If it and the table disagree wildly, recheck your measurements." },
      {
        check: {
          ask: 'Your table check says a 2x6 at 16 in passes for a 15 ft span. The rule of thumb expects about a 2x10. What should you do first?',
          replies: ['Trust the table and move on', 'Recheck your inputs: the span, the size, and the table row and column you read', 'Average the two', 'Delete the rule of thumb'],
          right: 1,
          why: 'A gap that large means a mistake, most likely a misread row, the wrong spacing column or a span measured in the wrong units. Find it before you report.',
        },
      },
      {
        say: "Now the post: its tributary area and load, its slenderness ratio, and the footing it would need at 1,500 psf. Unit two's steps, once each.",
        board: {
          title: 'Checking your own work',
          lines: [
            'Reactions add up to the load?',
            'Units written on every line, feet and inches apart?',
            'Real sizes used, not names?',
            'Every assumption written down?',
            'Does the answer make sense next to the first estimate?',
          ],
        },
      },
      { say: "Then ask someone to retrace your load path from your sketch alone. Where they get lost, your sketch is unclear. That is a free peer review." },
      { say: "Keep the old numbers when you fix one. Cross it out with a line and write the new one beside it. A record of corrections shows careful work." },
      { pause: "Any questions about the checks? Ask, because the next part is judgment, not arithmetic." },
      {
        say: "Now decide what to recommend. Be honest about the limits of a visual study, and say who should look when something matters.",
        board: {
          title: 'Recommendations',
          lines: [
            'Passes with margin: say so, with the numbers',
            'Near or over the limit: suggest a licensed engineer',
            'Damage seen (rot, cracks, bad cuts): report it to the owner',
            'Bouncy floor: blocking or a mid-span beam, designed properly',
            'Never: "this is safe" from a visual study alone',
          ],
        },
      },
      {
        check: {
          ask: 'Your checks all pass with margin. Which sentence belongs in your report?',
          replies: ['"This floor is safe."', '"I certify this structure."', '"Joists use 84% of the allowed span (AWC, No. 2 SPF). Visual study only."', '"Everything is fine, trust me."'],
          right: 2,
          why: 'It states the result, the basis and the limit. A student study is not a certification, and only a licensed professional may certify a structure.',
        },
      },
      { say: "Improve the sketch last: a title, scale, north arrow, dimensions, a legend for dashed lines. A clean page earns trust before anyone reads a number." },
      {
        note: {
          prompt: 'Write the one weakness you found in your own report today, and exactly how you fixed it.',
          example: 'I had measured the joist’s whole length, not its clear span. I re-measured face to face, and the span used fell from 90% to 84%.',
        },
      },
      { say: "Your homework is to run the three checks in real life and write your recommendations. Next time you finish the report and show it." },
    ],
    recap: [
      'Check the joist in a real span table and give the share of allowed span used. Test it against the rule of thumb; a big gap means a mistake.',
      'Check the post, footing and your own arithmetic: sums, units, real sizes, assumptions, the first estimate. Have someone retrace your path.',
      'Recommend honestly. Visual studies never certify safety; near the limit or with damage seen, suggest a licensed professional.',
    ],
    words: [
      { term: 'span used', means: 'the clear span divided by the span a table allows, as a percent' },
      { term: 'peer review', means: 'another person checking your work for errors and gaps' },
      { term: 'margin', means: 'how far a result is from its limit' },
      { term: 'recommendation', means: 'what a report advises doing next, and who should do it' },
    ],
    homework: {
      deed: 'Check your joist and post and write your recommendations',
      how: '1. Enter your joist’s species, grade, spacing and loads in the AWC span calculator and record the allowed span and your percent used. 2. Compare with the rule of thumb. 3. Check the post: load, slenderness and footing size. 4. Ask a friend or family member to retrace your load path from the sketch, and fix what confused them. 5. Write three recommendations, each with who should act.',
      link: 'https://awc.org/codes-standards/calculators-software/spancalc/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'arch203-16',
    title: 'Your project: finish the report and show it',
    minutes: 13,
    goals: [
      'Lay out a clear one-page load-path report',
      'Show it to a real person and take their questions',
      'Describe the project in a résumé line and in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: "Last lesson. You finish the report, show it to someone real, and learn to talk about it when it counts: a portfolio, a résumé, an interview.",
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'One page: a reader understands it in two minutes',
            'Show it to the owner or someone who lives there',
            'A résumé line and a one-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: "Here is the layout. Everything else, your photos and calculation sheets, goes behind it as an appendix.",
        board: {
          title: 'The one-page report',
          lines: [
            'Title, place, date, your name; the question',
            'The framing sketch with the load path traced',
            'Key numbers: loads, span used, post and footing',
            'Findings and recommendations, each with who acts',
            'Limits: visual study, assumptions, not a certification',
          ],
        },
      },
      { say: "Put the answer to your question in the first two lines. Busy readers stop early, so the conclusion goes at the top, not the bottom." },
      {
        check: {
          ask: 'Where should the report’s main conclusion go?',
          replies: ['At the very end, as a surprise', 'In the appendix', 'Only in the photos', 'In the first two lines, under the question'],
          right: 3,
          why: 'Readers decide in seconds whether to read on. A conclusion up top, with the details below, is how engineers and inspectors write.',
        },
      },
      { say: "Keep the numbers few and clear. Three key numbers with their units beat a page of arithmetic. The arithmetic goes behind it, neatly." },
      { say: "A PDF travels well. Put the one page first and the photos and calculations after it, and keep the original sketch for your portfolio." },
      { say: "Then show it. Walk the owner or a family member through it in the space itself, pointing at the joist, the beam and the post as you go." },
      { say: "Say the limits out loud too: what you could not see and what you assumed. People trust a report more when it tells them where it stops." },
      { say: "Listen for their questions and write them down. A question you could not answer is the best guide to what you learn next." },
      {
        say: "Now, how to name the work. Be exact and modest, and lead with what you did.",
        board: {
          title: 'Naming it honestly',
          lines: [
            'Say: studied, measured, traced, checked, reported',
            'Give numbers: spans, loads, span used',
            'Say the tools: span tables, the AWC calculator, the IRC',
            'Do not say: designed, engineered, certified',
            '"Professional engineer" is licensed in every state',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['"Structural engineer for a residential project"', '"Traced a basement floor’s load path; checked joists at 84% of allowed span"', '"Certified a house as safe"', '"Did some building stuff"'],
          right: 1,
          why: 'It says what you did, with a number, in true words. Claiming to be an engineer or to certify is false and, for "engineer", can break state law.',
        },
      },
      { say: "In an interview, tell it as a story in about a minute: the question, what you measured, what you found, and the one thing you would do differently." },
      {
        explain: {
          ask: 'Tell your project in about a minute, out loud or in writing: the question, what you measured, what you found, and what you would do differently.',
          look: ['question', 'measured', 'load path', 'span', 'recommend', 'differently'],
          model: 'I asked how my kitchen floor reaches the ground. I measured 2x10 joists at 16 inches spanning 13.5 feet, traced them to a steel beam and posts, and found they use 84% of the allowed span. Next time I would photograph every measurement.',
        },
      },
      { pause: "Any questions about the report or the story? Ask, and then you write your own résumé line." },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write a résumé bullet for your project, then a blank line, then a two- or three-sentence summary of what you found and one thing you learned. Use real numbers.',
          starter: 'Engineered and certified a house.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Two paragraphs: the bullet, then the summary', paragraphs: [2, 2] },
            { name: 'Uses at least one number', uses: '\\d' },
            { name: 'Uses a plain action verb', uses: 'measured|traced|checked|studied|sketched|reported', flags: 'i' },
            { name: 'Names the load path or a member', uses: 'load path|joist|beam|post|footing', flags: 'i' },
            { name: 'Makes no false claim', lacks: 'engineered|certif|engineer\\b', flags: 'i' },
          ],
          hints: [
            'Start the bullet with a verb: Measured, Traced, Checked. Put one number in it.',
            'In the summary say what passed or did not, one recommendation, and one thing you learned, such as measuring clear span face to face.',
          ],
          solution: 'Measured and traced the load path of a 12 x 14 ft basement-ceiling floor; checked its 2x10 joists at 84% of allowed span and sized a footing for its center post.\n\nThe joists and post passed with margin, and I recommended blocking to stiffen a bouncy bay. I learned to measure clear span face to face and to mark every assumption on the sketch.',
          review: 'Is the bullet led by a plain verb, specific, with a number? Does the summary state the finding, a recommendation and a lesson, and avoid any claim to engineer or certify?',
          after: 'That is a line an employer reads and believes. Specific, honest, and with a number in it.',
        },
      },
      {
        say: "What next? If this class held you, these are the real roads from here.",
        board: {
          title: 'What to learn next',
          lines: [
            'ARCH 301: how buildings stay warm, cool and lit',
            'A statics and strength of materials course',
            'The IRC and NDS, read online for free',
            'Architects: NCARB’s AXP; engineers: the FE exam',
            'Builders: a framing crew or an inspector’s ride-along',
          ],
        },
      },
      { say: "You started this class tracing a load with your finger. Now you can do it on paper, check it, and explain it. Keep looking up at every ceiling." },
    ],
    recap: [
      'A one-page report: the question and answer up top, the sketch and load path, three key numbers, findings with who acts, and limits.',
      'Show it in the space to a real person, and write down their questions.',
      'Name it honestly: measured, traced, checked, with numbers. Never "engineered" or "certified" unless licensed.',
    ],
    words: [
      { term: 'appendix', means: 'the supporting pages placed behind a report: photos, calculations' },
      { term: 'portfolio', means: 'a collection of your work, shown to employers or schools' },
      { term: 'FE exam', means: 'Fundamentals of Engineering, the first exam toward a U.S. engineering license' },
      { term: 'AXP', means: 'NCARB’s Architectural Experience Program, the work hours toward an architect’s license' },
    ],
    homework: {
      deed: 'Finish your load-path report and show it to one person',
      how: '1. Lay out the one-page report as on the board, with your photos and calculations behind it. 2. Save it as a PDF. 3. Show it to the owner or someone who lives there, in the space, and write down their questions. 4. Write your résumé bullet and say your one-minute story out loud once, timing it. Keep it all in one folder for your portfolio.',
      link: 'https://www.ncarb.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'An 8 ft beam rests on two supports and carries 400 lb at 2 ft from the left support. What are the reactions?',
    replies: ['Left 300 lb, right 100 lb', 'Left 100 lb, right 300 lb', '200 lb each', 'Left 400 lb, right 0'],
    right: 0,
    why: 'Moments about the left: R_right × 8 = 400 × 2, so R_right = 100. Then R_left = 400 − 100 = 300. The load is near the left support, which carries more.',
  },
  {
    ask: 'Which of these is a dead load on a house?',
    replies: ['A party of 30 guests in the living room', 'The weight of the roof framing and shingles', 'Snow that falls overnight', 'A hurricane gust'],
    right: 1,
    why: 'Dead load is permanent weight: framing, roofing, finishes. Guests are live, snow and wind are environmental loads.',
  },
  {
    ask: 'Joists are 24 in on center and the floor carries 50 psf. What is the load per foot on one joist?',
    replies: ['25 plf', '50 plf', '100 plf', '150 plf'],
    right: 2,
    why: 'Each joist carries a strip 2 ft wide: 50 psf × 2 ft = 100 plf. Joists spaced wider carry a wider strip.',
  },
  {
    ask: 'A simply supported beam sags under a uniform load. Where is the beam in compression?',
    replies: ['At the bottom face', 'Only at the supports', 'Along the neutral axis', 'In the top face'],
    right: 3,
    why: 'A sagging beam is squeezed on top and stretched on the bottom. The neutral axis between them has almost no stress.',
  },
  {
    ask: 'A rectangular beam is made twice as deep with the same width. What happens to its bending strength?',
    replies: ['It doubles', 'It becomes four times larger', 'It becomes eight times larger', 'It stays the same'],
    right: 1,
    why: 'Section modulus S = b·d²/6, so doubling the depth multiplies it by four. Stiffness, which goes with depth cubed, rises eightfold.',
  },
  {
    ask: 'A post buckles at a given load. A same-size post, with the same end conditions, is made twice as long. About what load will it carry?',
    replies: ['Half as much', 'The same', 'One quarter as much', 'Twice as much'],
    right: 2,
    why: 'Buckling load falls with the square of the length. Twice as long means one quarter of the load. Bracing at mid-height does the opposite.',
  },
  {
    ask: 'In a simple triangular roof truss under gravity load, which member is in tension?',
    replies: ['The bottom chord holding the feet together', 'The top chord', 'Every web member', 'No member: trusses bend'],
    right: 0,
    why: 'The top chords push, in compression. The bottom chord is a tie and is pulled. Web diagonals alternate between push and pull.',
  },
  {
    ask: 'A cable carries a uniform load. The sag is cut in half and the span stays the same. What happens to the horizontal pull at its anchors?',
    replies: ['It is cut in half', 'It stays the same', 'It is four times larger', 'It is doubled'],
    right: 3,
    why: 'H = wL² ÷ 8d. Halve d and H doubles. Flatter cables and arches always push or pull harder at their ends.',
  },
  {
    ask: 'A building has a wide garage opening across the ground-floor front with two stories of living space above. What is the main earthquake risk?',
    replies: ['Too much insulation', 'A soft story: the open floor racks and the upper floors drop', 'The roof will lift off', 'The floors will bounce'],
    right: 1,
    why: 'The open ground floor has far less sideways strength than the floors above. It folds first. Braced walls or a frame at the opening fix it.',
  },
  {
    ask: 'You are reading a span table for a floor joist. Which set of information must match your project?',
    replies: ['Species and grade, loads, spacing and size', 'Siding color and roof pitch', 'Window count and door width', 'Wall height and room number'],
    right: 0,
    why: 'A span table is only valid for the species, grade, loads and spacing it lists. Then the row for your joist size gives the span you may use.',
  },
  {
    ask: 'A deck beam rests on two supports 8 ft apart and runs 3 ft past the right one. A 400 lb load sits on its tip. What happens at the left support?',
    replies: ['It pulls down 150 lb: the beam lifts there and must be tied down', 'It pushes up 400 lb', 'It carries nothing at all', 'It pushes up 550 lb'],
    right: 0,
    why: 'Moments about the left give R_right = 400 × 11 ÷ 8 = 550 lb up, so R_left = 400 − 550 = −150 lb. A negative reaction is uplift, and the support needs a tie.',
  },
  {
    ask: 'A joist has a bending moment of 1,500 lb-ft and a section modulus of 15 in³. What is its bending stress?',
    replies: ['100 psi', '1,200 psi', '22,500 psi', '8 psi'],
    right: 1,
    why: 'Change M to inches first: 1,500 × 12 = 18,000 lb-in. Then f = M ÷ S = 18,000 ÷ 15 = 1,200 psi. Forgetting the 12 gives 100, twelve times too small.',
  },
  {
    ask: 'A floor joist spans 12 ft. What is the most it may sag under live load at the common floor limit of L/360?',
    replies: ['0.03 in', '1 in', '0.4 in', '3.6 in'],
    right: 2,
    why: 'L must be in inches: 12 × 12 = 144 in. Then 144 ÷ 360 = 0.4 in. Floors are often sized by this stiffness limit rather than by strength.',
  },
  {
    ask: 'A basement post carries 9,000 lb. The soil is presumed to carry 1,500 psf. What is the smallest footing area?',
    replies: ['1.5 ft²', '9 ft²', '13.5 ft²', '6 ft²'],
    right: 3,
    why: 'Footing area = load ÷ soil bearing = 9,000 ÷ 1,500 = 6 ft². A 2.5 ft square footing, at 6.25 ft², would do.',
  },
  {
    ask: 'A shear wall 4 ft long and 8 ft tall receives 2,000 lb at its top. Ignoring its own weight, about what uplift must each hold-down resist?',
    replies: ['4,000 lb', '1,000 lb', '500 lb', '16,000 lb'],
    right: 0,
    why: 'Overturning = 2,000 × 8 = 16,000 lb-ft. Divided by the 4 ft length, T ≈ 4,000 lb. A tall, short wall pulls up harder than the load itself.',
  },
  {
    ask: 'Which set of clues most strongly suggests an interior wall is load-bearing?',
    replies: ['It has a light switch and an outlet', 'A wall stands above it and a beam lies right below it, with joists lapping over it', 'It is painted a darker color', 'It has a door in it'],
    right: 1,
    why: 'A wall stacked between a wall above and a beam below, with joists landing on it, is the classic bearing wall. An engineer still confirms before any removal.',
  },
  {
    ask: 'Under the U.S. residential code, what is the largest hole that may be bored through a sawn 2x12 joist, which is 11.25 in deep?',
    replies: ['About 1.9 in', 'About 2.8 in', 'About 3.75 in', 'About 5.6 in'],
    right: 2,
    why: 'Holes may be up to one third of the depth: 11.25 ÷ 3 = 3.75 in, kept at least 2 in from the top and bottom edges.',
  },
  {
    ask: 'An electrician asks to drill through the bottom chord of a roof truss. What is the right answer?',
    replies: ['Yes, if the hole is under 1 in', 'Yes, anywhere in the middle third', 'Yes, if it is sistered afterward', 'No, not without a written repair or approval from the truss engineer'],
    right: 3,
    why: 'Truss members are sized closely and work together. Sawn-joist hole rules do not apply; any cut needs the truss designer’s written approval.',
  },
  {
    ask: 'A new sill plate is one piece, 28 ft long. Bolts go 1 ft from each end and no more than 6 ft apart. What is the fewest anchor bolts?',
    replies: ['5', '6', '4', '7'],
    right: 1,
    why: 'The end bolts are 26 ft apart. 26 ÷ 6 = 4.3, so round up to 5 spaces, which need 6 bolts. Rounding spaces down leaves a gap over 6 ft.',
  },
  {
    ask: 'Your student load-path study shows joists at 84% of the allowed span. Which line belongs in your report?',
    replies: ['"The floor is certified safe."', '"Engineered by me."', '"Joists use 84% of the allowed span in the AWC table for No. 2 SPF. Visual study only."', '"No problems anywhere, guaranteed."'],
    right: 2,
    why: 'It states the result, its basis and its limit. Only a licensed professional may certify a structure, and "Professional Engineer" is a licensed title in every U.S. state.',
  },
];
