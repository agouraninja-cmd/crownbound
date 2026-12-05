// ARCH 203 — Structures for Architects & Builders. Professor Meena Seshadri, the
// Cutaway Room, in the Sawtooth Studios. Four lessons and the final test; the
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
];
