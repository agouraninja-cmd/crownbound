// ENGR 102 — Engineering Graphics & CAD. Professor Dariusz Pelczar, the
// Statics Lab, in the Forge Hall. Four lessons and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr102-1',
    title: 'Sketching and orthographic views',
    minutes: 13,
    goals: [
      'Sketch an object in isometric and in simple perspective',
      'Draw the front, top and right views of a part, lined up in third-angle projection',
      'Use the standard line types and work out a view\'s size at a given scale',
    ],
    steps: [
      {
        say: 'Welcome to Graphics. A drawing is a message to a stranger who will build your idea without ever asking you a question. Make it clear.',
        board: {
          title: 'Sketching and Views',
          lines: [
            'Sketching is thinking, not art',
            'Pictorial sketches: isometric and perspective',
            'Orthographic views: front, top, right',
            'Lines tell the reader what is edge, hidden or center',
          ],
        },
      },
      { say: 'Start with the pencil. A sketch is freehand, with light lines, in good proportion. No ruler needed. Grid paper helps. Speed matters more than polish.' },
      { say: 'Engineers sketch to think. On a napkin, a whiteboard, the back of a form. I drew my first bridge repair on the back of an inspection report.' },
      {
        say: 'The easiest picture of a 3D object is an isometric sketch. Vertical edges stay vertical. The other two directions run at 30 degrees from horizontal.',
        board: {
          title: 'Isometric sketch',
          lines: [
            'Vertical edges: straight up and down',
            'Width and depth edges: 30° above the horizontal',
            'Parallel edges stay parallel (no vanishing)',
            'Lengths along the three axes are drawn at true scale',
          ],
        },
      },
      {
        check: {
          ask: 'You sketch a box in isometric. The box\'s height edges should be drawn…',
          replies: [
            'At 30 degrees, like the width edges',
            'Vertical, straight up and down',
            'At 60 degrees from the page',
            'Converging toward a point',
          ],
          right: 1,
          why: 'In isometric, only the two horizontal directions tilt, at 30 degrees. Vertical edges stay vertical, and every set of parallel edges stays parallel.',
        },
      },
      { say: 'Perspective is how the eye sees. Parallel lines that run away from you appear to meet at a vanishing point on the horizon, so far things look smaller.' },
      { say: 'In one-point perspective, draw the front face as a true rectangle, then run its corners back to one vanishing point. Think of a hallway.' },
      { say: 'Pictures lie a little. A pictorial hides the back and distorts lengths. A builder needs true sizes. That is the job of orthographic views.' },
      {
        say: 'Orthographic means you look straight at one face of the part. In the United States we use third-angle projection. Learn this layout cold.',
        board: {
          title: 'Third-angle projection',
          lines: [
            'FRONT view in the middle',
            'TOP view directly above the front',
            'RIGHT view directly to the right of the front',
            'Front and top share the same width',
            'Front and right share the same height',
          ],
        },
      },
      { say: 'Every view shows two of the three dimensions. The front shows width and height, the top shows width and depth, the right side shows depth and height.' },
      {
        say: 'Lines carry meaning. Learn the three you will use all the time.',
        board: {
          title: 'The alphabet of lines',
          lines: [
            'Thick solid: visible edges you can see',
            'Dashed: hidden edges behind a surface',
            'Long-short-long, thin: centerlines of holes and circles',
          ],
        },
      },
      {
        check: {
          ask: 'A hole drilled through a block from the top is not visible in the front view. How does the front view show it?',
          replies: [
            'It does not show it at all',
            'With dashed hidden lines where the hole would be',
            'With a thick solid circle',
            'With a centerline only, drawn on the outside',
          ],
          right: 1,
          why: 'The hole is behind the front surface, so its edges are drawn as short dashes. The top view shows the same hole as a solid circle, where you can see it straight on.',
        },
      },
      {
        lab: {
          title: 'Three views of a stepped block',
          at: 0,
          intro: 'Come to the demonstration table. I have a stepped block: a long low base with a tall block on its left end. Let us draw it three ways.',
          steps: [
            { do: 'Look straight at the front face', see: 'You see an L shape: a long low base across the bottom and a tall block rising at the left end.' },
            { do: 'Look straight down from above', see: 'A plain rectangle with one line across it, where the tall block ends. From above you cannot tell how tall anything is.' },
            {
              do: 'Look straight at the right side',
              ask: 'Which drawing matches the right side view?',
              replies: [
                'An L shape',
                'A tall rectangle with a line across it where the base meets the tall block',
                'A short flat rectangle',
              ],
              right: 1,
              why: 'From the right you see two faces: the base face low down and the tall block\'s face higher, set back. The outline is one tall rectangle, with a line where the two faces meet.',
            },
            { do: 'Slide the three views into their places', see: 'Top above the front, right beside it. Lines run up from the front\'s left and right edges to the top view, and across from its top to the right view. Everything lines up.' },
          ],
          record: 'In your own words: which view told you the part\'s height, and which could not?',
          after: 'Three views, lined up. A stranger can now build this block. Notice you need at least two views to know all three dimensions.',
        },
      },
      {
        say: 'Pick the front view that shows the most shape, and use few views: a washer may need one, a bracket three. Then pick a scale that fits the sheet.',
        board: {
          title: 'Scale',
          lines: [
            'Scale 1:1 is full size; 1:2 is half size; 2:1 is double',
            'Drawing length = real length × scale',
            'Dimensions always show the REAL size, not the drawn one',
          ],
        },
      },
      { pause: 'Questions? Third-angle layout confuses everyone at first, so ask about any view that does not line up.' },
      {
        solve: {
          title: 'The right view at half size',
          prompt: 'A part is 90 mm wide, 50 mm tall and 30 mm deep. You draw it at scale 1:2. How wide, in mm, is its RIGHT side view on the paper?',
          answer: 15,
          unit: 'mm',
          hints: [
            'The right side view shows depth and height. Its width on paper is the part\'s depth.',
            'Depth is 30 mm. At scale 1:2 the drawing is half size: 30 × 1/2.',
          ],
          solution: 'The right side view shows depth (across) and height (up). Its width is the part\'s depth, 30 mm. At 1:2 the drawn length is 30 × 1/2 = 15 mm.',
          after: 'Fifteen millimeters on paper. The dimension you write on the drawing would still say 30.',
        },
      },
      {
        note: {
          prompt: 'Pick a small object near you. Describe, in words, what its front, top and right views would each look like.',
          example: 'A coffee mug: front shows a rectangle with a handle on the right; top shows a circle with a bump; right shows a rectangle with the handle seen end-on in the middle.',
        },
      },
      { say: 'Next time we add the numbers: how to say how big every feature is, and how much it may vary.' },
    ],
    recap: [
      'Sketching is thinking: freehand, light lines, good proportion. Isometric uses vertical edges and 30-degree width and depth edges.',
      'In the U.S., third-angle projection puts the top view above the front and the right view to its right.',
      'Thick lines show visible edges, dashed lines hidden edges, and long-short-long lines centerlines.',
      'Scale 1:2 means the drawing is half size; dimensions always show real size.',
    ],
    words: [
      { term: 'orthographic view', means: 'a drawing of a part seen straight on from one side, with no perspective' },
      { term: 'isometric sketch', means: 'a 3D-looking sketch with vertical edges and the other two axes at 30 degrees' },
      { term: 'third-angle projection', means: 'the U.S. layout: top above front, right beside front' },
      { term: 'hidden line', means: 'a dashed line showing an edge behind a surface' },
      { term: 'centerline', means: 'a long-short-long thin line marking the center of a hole or circle' },
      { term: 'scale', means: 'the ratio of drawn size to real size, like 1:2' },
    ],
    homework: {
      deed: 'Sketch a real object in three views and in isometric',
      how: 'Choose a small object with at least one step or hole: a stapler base, a mug, a tape dispenser. On paper, sketch its front, top and right views lined up in third-angle layout, using dashed lines for anything hidden. Then sketch it once in isometric. Check that widths and heights line up between views.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr102-2',
    title: 'Dimensions, tolerances and standards',
    minutes: 13,
    goals: [
      'Place dimensions on a drawing the standard way, once each and readable',
      'Read limit and plus-minus tolerances, and classify a fit',
      'Work out clearance and the worst-case tolerance of a stack',
    ],
    steps: [
      {
        say: 'A drawing without dimensions is a picture. With dimensions it is an order. Today drawings become instructions someone can machine from.',
        board: {
          title: 'Dimensions and Tolerances',
          lines: [
            'Dimensions say how big, tolerances say how exact',
            'Standards make a drawing readable by anyone',
            'Fits: clearance, transition, interference',
            'Tighter tolerance costs more',
          ],
        },
      },
      { say: 'Drawing standards are agreements. In the U.S. the main one is ASME Y14.5, for dimensioning and tolerancing. Much of the world uses ISO standards.' },
      {
        say: 'Good dimensioning follows a few rules. Copy them. They save machinists hours.',
        board: {
          title: 'Dimensioning rules',
          lines: [
            'Dimension every feature ONCE, never twice',
            'Put dimensions outside the view, between the views',
            'Dimension where the shape shows (not to hidden lines)',
            'Ø for a diameter, R for a radius',
            'A note gives the units: "ALL DIMENSIONS IN MM"',
          ],
        },
      },
      { say: 'Why only once? If a size appears twice and the copies drift apart, the shop cannot tell which to believe. A drawing must never argue with itself.' },
      {
        check: {
          ask: 'A hole\'s diameter is written on the top view and again on the right view, 10 mm and 10.5 mm. What is wrong?',
          replies: [
            'Nothing; more dimensions are always safer',
            'The hole should be drawn dashed',
            'The two sizes conflict, and a feature should be dimensioned once',
            'The hole needs a radius, not a diameter',
          ],
          right: 2,
          why: 'Conflicting copies leave the builder guessing. Dimension each feature once, in the view where it shows best, and the drawing can never contradict itself.',
        },
      },
      { say: 'Now the hard truth. No machine makes a part exactly 20 mm. A tolerance says how far from the nominal size a part may be and still work.' },
      {
        say: 'There are three ways to write a tolerance. Learn to read all of them.',
        board: {
          title: 'Ways to write a tolerance',
          lines: [
            'Plus-minus: 20.00 ± 0.05  (19.95 to 20.05)',
            'Limits: 20.05 / 19.95  (just write the two ends)',
            'One-sided: 20.00 +0.05 / −0.00 (20.00 to 20.05)',
            'A title block gives a general tolerance for all the rest',
          ],
        },
      },
      { say: 'Tolerance costs money. Holding ±0.5 mm is cheap. Holding ±0.01 mm needs better machines, slower cuts and more inspection. Be tight only where needed.' },
      { say: 'I keep real parts at the demonstration table. Come see how a shop decides whether a part is good.' },
      {
        lab: {
          title: 'Is the pin in tolerance?',
          at: 0,
          intro: 'Come to the demonstration table. The drawing says the pin is 12.00 ± 0.05 mm. We have calipers and a snap gauge, so let us inspect three pins.',
          steps: [
            { do: 'Read the tolerance on the drawing', see: '12.00 ± 0.05 mm. The pin is good anywhere from 11.95 to 12.05 mm. Outside that range it is scrap or must be reworked.' },
            {
              do: 'Measure pin A with the calipers',
              ask: 'Pin A reads 12.02 mm. Accept or reject?',
              replies: ['Accept', 'Reject'],
              right: 0,
              why: '12.02 is between 11.95 and 12.05, so it is within the tolerance. It is a good part even though it is not exactly 12.00.',
            },
            {
              do: 'Measure pin B with the calipers',
              ask: 'Pin B reads 12.07 mm. Accept or reject?',
              replies: ['Accept', 'Reject'],
              right: 1,
              why: '12.07 is above the upper limit of 12.05, so it is too big. It is only 0.02 mm out, and still it fails. A tolerance is a hard line.',
            },
            { do: 'Try pin A in the snap gauge', see: 'The snap gauge has two gaps: GO at 12.05 and NO-GO at 11.95. Pin A slides through the GO gap and will not enter the NO-GO gap. That is the signature of a good pin.' },
            {
              do: 'Try pin C, measured at 11.93 mm',
              ask: 'What does the snap gauge show for pin C?',
              replies: [
                'It passes the GO gap but not the NO-GO gap',
                'It passes through both gaps, so reject it: it is too small',
                'It fits neither gap',
              ],
              right: 1,
              why: 'Pin C is smaller than the NO-GO gap of 11.95, so it slips through both. A good pin must pass GO and fail NO-GO; this one passes both, so it is too small.',
            },
          ],
          record: 'In your own words: why does a drawing give a range for a size rather than one exact number?',
          after: 'That is a real inspection. Shops check thousands of parts a day this way, without ever debating whether a part feels right.',
        },
      },
      {
        say: 'Now tolerance meets assembly. When a shaft goes into a hole, the fit depends on both tolerances. Work out the smallest and biggest gaps.',
        board: {
          title: 'Fits: hole 20.00–20.05, shaft 19.90–19.97',
          lines: [
            'Min clearance = smallest hole − largest shaft',
            '            = 20.00 − 19.97 = 0.03',
            'Max clearance = largest hole − smallest shaft',
            '            = 20.05 − 19.90 = 0.15',
            'Always loose, so this is a CLEARANCE fit',
          ],
        },
      },
      { say: 'If the shaft is always bigger than the hole, you press it in: an interference fit. If it could go either way, it is a transition fit.' },
      {
        check: {
          ask: 'A hole is 10.00 to 10.02 mm. A shaft is 10.01 to 10.04 mm. What kind of fit is this?',
          replies: [
            'A clearance fit, because both are about 10 mm',
            'An interference fit: the shaft is always larger than the hole',
            'A transition fit: it could be loose or tight',
            'A bad drawing, because the numbers overlap',
          ],
          right: 2,
          why: 'The ranges overlap. A 10.01 shaft in a 10.02 hole has clearance; a 10.04 shaft in a 10.00 hole has interference. When either can happen it is a transition fit.',
        },
      },
      { pause: 'Questions? The fit calculation, smallest hole minus largest shaft, is the one to practice until it is automatic.' },
      {
        solve: {
          title: 'Smallest clearance',
          prompt: 'A hole is 16.00 to 16.04 mm. A shaft is 15.94 to 15.98 mm. What is the MINIMUM clearance between them, in mm?',
          answer: 0.02,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'Minimum clearance happens with the smallest hole and the largest shaft.',
            'Smallest hole is 16.00. Largest shaft is 15.98. Subtract.',
          ],
          solution: 'Minimum clearance = smallest hole − largest shaft = 16.00 − 15.98 = 0.02 mm. (The maximum is 16.04 − 15.94 = 0.10 mm.) Always clearance, so it is a clearance fit.',
          after: 'Even at its tightest the shaft still has two hundredths of a millimeter to move. That is what makes it slide.',
        },
      },
      {
        say: 'Tolerances also add up. Stack three parts end to end and their errors can add. The worst case is every part at its extreme together.',
        board: {
          title: 'Tolerance stack, worst case',
          lines: [
            'Parts: 10.0 ± 0.1,  20.0 ± 0.2,  15.0 ± 0.1',
            'Nominal total = 10.0 + 20.0 + 15.0 = 45.0',
            'Worst-case tolerance = 0.1 + 0.2 + 0.1 = ± 0.4',
            'Total length: 44.6 to 45.4',
          ],
        },
      },
      {
        solve: {
          title: 'Stack three blocks',
          prompt: 'Three blocks are stacked: 25.0 ± 0.20, 12.0 ± 0.10 and 8.0 ± 0.05 mm. What is the worst-case tolerance of the total stack, as ± mm?',
          answer: 0.35,
          tolerance: 0.005,
          unit: 'mm',
          hints: [
            'In a worst-case stack, the tolerances simply add.',
            '0.20 + 0.10 + 0.05.',
          ],
          solution: 'Worst case: every part is at its limit in the same direction, so add the tolerances: 0.20 + 0.10 + 0.05 = 0.35. The stack is 45.0 ± 0.35 mm.',
          after: 'Plus or minus 0.35. A designer asks: is that small enough for the part that sits on top of this stack?',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a drawing gives a tolerance instead of one exact size, and why tighter ones cost more.',
          look: ['machine', 'exact', 'range', 'cost', 'inspect'],
          model: 'No machine makes a part exactly one size, so a tolerance gives the range that still works. Tighter ranges need better machines, slower cuts and more inspection, so they cost more.',
        },
      },
      { say: 'You can now read a dimensioned drawing and ask whether its parts will fit. Next we build the parts on the computer.' },
    ],
    recap: [
      'Dimension every feature once, outside the view, with Ø for diameters and a note for the units. ASME Y14.5 is the U.S. standard.',
      'A tolerance is the range a size may have: plus-minus, limits, or one-sided. Tighter tolerances cost more.',
      'Minimum clearance is the smallest hole minus the largest shaft; maximum is largest hole minus smallest shaft.',
      'Worst-case tolerances in a stack simply add up.',
    ],
    words: [
      { term: 'dimension', means: 'a number on a drawing that gives the size or location of a feature' },
      { term: 'tolerance', means: 'how far a size may vary from nominal and still be acceptable' },
      { term: 'nominal size', means: 'the named size, like 20 mm, that the tolerance is applied around' },
      { term: 'clearance fit', means: 'a fit where the shaft is always smaller than the hole' },
      { term: 'interference fit', means: 'a fit where the shaft is always larger than the hole, so it is pressed in' },
      { term: 'tolerance stack', means: 'the tolerances of parts end to end, adding up in the total length' },
      { term: 'ASME Y14.5', means: 'the U.S. standard for dimensioning and tolerancing drawings' },
    ],
    homework: {
      deed: 'Measure a real part and write its dimensions and tolerances properly',
      how: 'Pick a small object with a hole or a pin: a bolt and nut, a coin and slot, a marker and cap. Measure it with a ruler or calipers. Draw one view and dimension it, each feature once, with a units note. For one fit, give a hole and a shaft each a tolerance, then compute the minimum and maximum clearance.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr102-3',
    title: 'Modeling a part in 3D CAD',
    minutes: 13,
    goals: [
      'Describe the workflow of building a part: sketch, constrain, extrude, add features',
      'Explain design intent, constraints and the feature tree',
      'Use CAD-style numbers to compute a part\'s volume and mass, and know why to add a fillet',
    ],
    steps: [
      {
        say: 'Now we leave the paper. CAD, computer-aided design, means you build the part on screen in 3D. Any drawing can then come from the model.',
        board: {
          title: '3D CAD Modeling',
          lines: [
            'Sketch a profile, constrain it, give it a size',
            'Extrude, revolve, cut, add holes and fillets',
            'The feature tree is the recipe, in order',
            'Capture design intent, so edits do not break the model',
          ],
        },
      },
      { say: 'CAD programs include SolidWorks, Fusion, Onshape, Inventor and the free FreeCAD. The buttons differ. The ideas in this lesson are the same in all.' },
      {
        say: 'Almost every part begins the same way. Learn this workflow and you can start in any program.',
        board: {
          title: 'The workflow',
          lines: [
            '1. Choose a plane and draw a 2D sketch',
            '2. Constrain it: dimensions and relationships',
            '3. Extrude the sketch into a solid',
            '4. Add features: holes, cuts, fillets, chamfers',
            '5. Check the mass and the fit, then save',
          ],
        },
      },
      { say: 'The sketch is where design happens. Lines, arcs and circles on a flat plane, drawn roughly first and given exact sizes afterward.' },
      { say: 'Why constrain? A loose sketch can wobble when you change anything. Constraints like horizontal, equal, tangent and concentric lock the shape.' },
      { say: 'A fully constrained sketch has no freedom left. Change one dimension and it resizes predictably. Many programs show this by changing the lines\' color.' },
      {
        check: {
          ask: 'You want a hole always exactly centered on a plate, even if the plate is resized later. How should you define it?',
          replies: [
            'Type the number 37.5 for the distance from the left edge',
            'Constrain the hole\'s center to the plate\'s center with a constraint',
            'Draw the hole by eye so it looks centered',
            'Leave the hole unconstrained so it can move',
          ],
          right: 1,
          why: 'A typed number is correct only for the plate\'s size today. A center constraint encodes what you MEAN, so the hole follows when the plate grows. That is design intent.',
        },
      },
      { say: 'The feature tree lists what you did, in order: sketch, extrude, hole, fillet. Change an early dimension and every later step rebuilds from it.' },
      {
        check: {
          ask: 'You change the plate\'s thickness at the very start of the feature tree. What happens to the later steps?',
          replies: [
            'Nothing; they are frozen once made',
            'They are deleted',
            'They rebuild from the new value, and may need checking',
            'The program refuses the change',
          ],
          right: 2,
          why: 'The tree is a recipe. Change an early step and every later step is rerun. It usually works, but a hole or fillet may now land somewhere you did not intend, so look.',
        },
      },
      { say: 'Order matters. Round an edge before cutting a hole through it and the hole meets it differently. Build big shapes first, small details last.' },
      {
        say: 'One detail deserves a close look: the fillet, a rounded inside corner. Come to the testing machine, where Maribel has two notched bars.',
        board: {
          title: 'Fillet and chamfer',
          lines: [
            'Fillet: rounds an edge or corner with a radius',
            'Chamfer: cuts a corner at an angle',
            'Sharp inside corners concentrate stress',
            'Add a fillet at an inside corner that carries load',
          ],
        },
      },
      {
        lab: {
          title: 'Why a sharp corner cracks first',
          at: 2,
          intro: 'Come to the testing machine. Maribel has two matching steel bars with a notch cut in the edge, one with a sharp inside corner and one rounded.',
          steps: [
            { do: 'Cycle the sharp-corner bar at a modest load', see: 'The load is far below what would permanently stretch the bar. After many thousands of cycles a hairline crack starts at the sharp corner, grows each cycle, and the bar breaks.' },
            {
              do: 'Look at the rounded notch bar',
              ask: 'The same notch with a generous round at the inside corner, cycled at the same load. What do you expect?',
              replies: [
                'It breaks after the same number of cycles, because rounding changes nothing',
                'It lasts many times longer, because the stress spreads around the curve',
                'It breaks sooner, because the corner is thinner',
              ],
              right: 1,
              why: 'A sharp inside corner makes the stress pile up at one point, and cracks start there. A radius spreads the stress out, so the bar lasts far longer under repeated loads.',
            },
            { do: 'Cycle the rounded notch bar the same way', see: 'It runs on long after the sharp bar broke, for many times as many cycles, before a crack finally starts. The only difference is the radius.' },
            {
              do: 'Decide where to put fillets on a bracket',
              ask: 'Where would a designer add fillets on a loaded steel bracket?',
              replies: [
                'At every outside edge, for looks',
                'At the sharp inside corners that carry load',
                'Nowhere; sharp corners are stronger',
              ],
              right: 1,
              why: 'Fillets belong at inside corners where the load turns. That is where stress concentrates and cracks begin. Outside edges are rounded for safety, not strength.',
            },
          ],
          record: 'In your own words: why does rounding a corner help a part last longer, when it barely changes how much material there is?',
          after: 'The bolts on the shelf cracked this way, from sharp corners and threads. When you model a part, round the corners that carry load.',
        },
      },
      {
        say: 'A CAD model gives volume and mass once you choose a material. Check it against your own estimate. If they disagree, someone made a mistake.',
        board: {
          title: 'Mass from a model',
          lines: [
            'Plate 100 × 60 × 10 mm: volume = 60,000 mm³',
            'Steel density 7.85 g/cm³ (1 cm³ = 1,000 mm³)',
            'Mass = volume (cm³) × density',
            '60 cm³ × 7.85 = 471 g',
          ],
        },
      },
      { say: 'Same plate, now cut a hole through it. Removing material removes volume. The hole\'s volume is a cylinder: pi times radius squared times length.' },
      { pause: 'Questions? The workflow of sketch, constrain, extrude and add features is the heart of every CAD program.' },
      {
        solve: {
          title: 'Volume of a plate with a hole',
          prompt: 'A plate is 100 × 60 × 10 mm with a 20 mm diameter hole drilled straight through its 10 mm thickness. What is the volume of the plate, in cm³? (1 cm³ = 1000 mm³.)',
          answer: 56.86,
          tolerance: 0.05,
          unit: 'cm³',
          hints: [
            'Plate volume is 100 × 60 × 10 = 60,000 mm³. The hole is a cylinder with radius 10 mm and length 10 mm.',
            'Hole volume = π × 10² × 10 = 3,141.6 mm³. Subtract it, then divide by 1000.',
          ],
          solution: 'Plate = 100 × 60 × 10 = 60,000 mm³. Hole = π × 10² × 10 ≈ 3,141.6 mm³. Remaining = 56,858.4 mm³ = 56.86 cm³.',
          after: 'About 56.9 cm³. The hole removed only about five percent of the plate.',
        },
      },
      {
        solve: {
          title: 'Its mass in steel',
          prompt: 'That plate is steel with density 7.85 g/cm³, and its volume is 56.86 cm³. What is its mass, in grams?',
          answer: 446.3,
          tolerance: 1,
          unit: 'grams',
          hints: [
            'Mass = volume × density.',
            '56.86 × 7.85.',
          ],
          solution: 'Mass = 56.86 cm³ × 7.85 g/cm³ ≈ 446.3 g. Sanity check: the solid plate would be 471 g, and the hole removes a little, so a bit under 471 is right.',
          after: 'About 446 grams. A CAD program gives the same number in a click, and now you know how to check it.',
        },
      },
      { say: 'Files matter too. A native file opens only in its own program. STEP is a neutral format others read. A 3D printer\'s slicer takes an STL mesh.' },
      {
        note: {
          prompt: 'In your own words: what are design intent and the feature tree, and why do they matter when a part has to change?',
          example: 'Design intent is what I mean, like a hole centered on the plate. The feature tree is the ordered recipe, so changing one early dimension rebuilds everything after it.',
        },
      },
      { say: 'You can now describe, check and plan any part in a CAD program. Next we put parts together and make the drawings a shop can use.' },
    ],
    recap: [
      'A part starts as a constrained 2D sketch, extruded into a solid, then given features like holes and fillets.',
      'Constraints capture design intent: a hole tied to the plate\'s center stays centered when the plate is resized.',
      'The feature tree is an ordered recipe. Changing an early step rebuilds everything after it.',
      'Sharp inside corners concentrate stress, so a fillet there makes a part last longer under repeated loads. Check a model\'s mass by hand.',
    ],
    words: [
      { term: 'CAD', means: 'computer-aided design: building parts as 3D models on a computer' },
      { term: 'constraint', means: 'a rule in a sketch, like horizontal, equal or concentric, that locks its shape' },
      { term: 'design intent', means: 'what you mean the model to do when it changes, such as staying centered' },
      { term: 'feature tree', means: 'the ordered list of steps (sketch, extrude, hole, fillet) that built a part' },
      { term: 'extrude', means: 'push a 2D sketch out into a 3D solid of a chosen thickness' },
      { term: 'fillet', means: 'a rounded edge or inside corner, used to spread stress' },
      { term: 'chamfer', means: 'a corner cut at an angle instead of rounded' },
    ],
    homework: {
      deed: 'Model a simple plate with a hole in free CAD and read its mass',
      how: 'Install FreeCAD (free) or open Tinkercad in your browser. Model a plate 100 × 60 × 10 mm with a 20 mm hole in its center, tied to the plate\'s center if the program allows. Add a fillet to the plate\'s corners. If you can set the material to steel, read the mass; if not, read the volume and multiply by 7.85 g/cm³. Compare it with 446 g: the rounded corners take off a gram or two. Save a screenshot.',
      link: 'https://www.freecad.org',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr102-4',
    title: 'Assemblies and a complete drawing set',
    minutes: 14,
    goals: [
      'Build an assembly with mates, and say how many degrees of freedom remain',
      'Describe section views, title blocks and a bill of materials',
      'Check a drawing set the way a manufacturer would',
    ],
    steps: [
      {
        say: 'A machine is never one part. It is dozens, fitted together. Today we assemble parts on the computer, then package everything so a shop can build it.',
        board: {
          title: 'Assemblies and Drawing Sets',
          lines: [
            'Mates place parts and remove freedom',
            'Check for interference before anyone cuts metal',
            'Section views show the inside',
            'A set: assembly, part drawings, parts list',
          ],
        },
      },
      { say: 'In an assembly you bring in parts and place them with mates. A mate is a rule like "these two faces touch" or "these two holes share a center."' },
      {
        say: 'A free part in space can move in six ways: three slides and three turns. Each mate takes some of those away.',
        board: {
          title: 'Degrees of freedom',
          lines: [
            'A free part has 6: slide x, y, z and turn about x, y, z',
            'The first part is usually fixed in place (grounded)',
            'A mate removes some freedom: a hinge pin leaves 1',
            'Fully mated and fixed: 0 left',
          ],
        },
      },
      {
        check: {
          ask: 'A bolt passes through a hole and is mated concentric to it, but nothing else is mated. Is it fully fixed?',
          replies: [
            'Yes, because it is inside the hole',
            'No, it can still slide along the hole and spin about its own axis',
            'No, it can still move in all six ways',
            'Yes, a concentric mate removes all six',
          ],
          right: 1,
          why: 'Concentric removes sideways motion and tilting, but the bolt can still slide in and out and rotate. Add a face-touching mate under its head to remove the slide.',
        },
      },
      { say: 'A model can hide a mistake a flat drawing cannot: two parts in the same place. We call that interference, and the computer can find it.' },
      { say: 'Assemblies use standard parts. A bolt comes from a library, like M8 × 1.25: 8 mm across, with a thread pitch of 1.25 mm.' },
      { say: 'Now Jonah\'s favorite lesson: seeing it for real. The truss joints are an assembly. Come over and look at one.' },
      {
        lab: {
          title: 'One truss joint as an assembly',
          at: 1,
          intro: 'Come to the truss. Jonah is pointing at one joint, where two bars and a plate are held together by a single bolt, a washer and a nut.',
          steps: [
            { do: 'Look at the joint closely', see: 'Two bars and a flat steel plate meet at one point. A single bolt runs through a hole in each, held by a washer and a nut. The bolt and nut are standard parts.' },
            {
              do: 'Count what must line up',
              ask: 'Two bars and one plate share one bolt. How many holes must be concentric?',
              replies: ['2', '3', '6'],
              right: 1,
              why: 'Each bar has a hole and the plate has one: three holes must share a center, on the bolt\'s axis, for the bolt to pass through all of them. A CAD assembly mates each hole to the bolt.',
            },
            {
              do: 'Try an oversize bolt in the model',
              ask: 'A 12 mm bolt is mated into a hole drawn at 11.9 mm. What does the interference check show?',
              replies: [
                'The parts overlap, so they cannot be assembled as drawn',
                'Clearance: the bolt slides in easily',
                'Nothing; interference checks only look at colors',
              ],
              right: 0,
              why: 'The bolt is bigger than the hole, so the two solids occupy the same space. An interference check finds this on the screen, before a shop cuts a single part.',
            },
            { do: 'Pull the joint apart in an exploded view', see: 'The nut, washer, bolt, plate and bars slide apart along the bolt\'s axis with thin lines showing how they go back. Each piece has a number balloon.' },
            {
              do: 'Find the parts list on the drawing',
              ask: 'Which part of the drawing says how many bolts, nuts and washers are needed?',
              replies: [
                'The title block',
                'The bill of materials, or parts list',
                'The revision table',
              ],
              right: 1,
              why: 'The bill of materials lists each numbered part with its name, quantity and material. The balloons on the exploded view point to its item numbers.',
            },
          ],
          record: 'In your own words: how does an assembly drawing connect the picture to the parts list?',
          after: 'Balloons point to the list, the list says how many. That is how a buyer orders and a worker builds from the same sheet.',
        },
      },
      {
        say: 'Sometimes the inside matters. A section view cuts the part along a plane and hatches the cut material with thin diagonal lines.',
        board: {
          title: 'Section view',
          lines: [
            'A cutting plane line marks where the cut is made',
            'Cut material is hatched with thin 45° lines',
            'Hollow spaces and holes are left empty',
            'Label it: SECTION A-A',
          ],
        },
      },
      {
        say: 'Every sheet needs a title block. It tells the shop which part this is, its material, scale, units, projection and revision.',
        board: {
          title: 'A title block holds',
          lines: [
            'Part name and number',
            'Material and finish',
            'Scale, units and projection (third angle)',
            'General tolerance, drawn by, date',
            'Revision: A, B, C … each change recorded',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a drawing carry a revision letter?',
          replies: [
            'So the printer can tell color from black and white',
            'So everyone knows they are working from the latest version of the design',
            'To show how many copies were printed',
            'Because the standard requires the alphabet',
          ],
          right: 1,
          why: 'Designs change. A revision letter and a record of changes prevent a shop from machining parts to an old drawing, which is a classic and expensive mistake.',
        },
      },
      { say: 'Not every view fits on one sheet. A detail view blows up a small area, like a thread or a corner, at a larger scale so its numbers are readable.' },
      { say: 'Who dimensions what? Part drawings carry the sizes and tolerances. The assembly drawing shows how things fit, with balloons and a few overall sizes.' },
      { pause: 'Questions? Next is the test every drawing set must pass: could a stranger build this without calling me?' },
      {
        solve: {
          title: 'Freedom left by a hinge',
          prompt: 'A door is mated to a frame with a hinge pin, so it can only swing about the pin. Starting from 6 degrees of freedom, how many does the door have left?',
          answer: 1,
          hints: [
            'The door can only turn about the pin. It cannot slide and cannot turn any other way.',
            'Count the motions still allowed: one turn.',
          ],
          solution: 'A free part has 6 degrees of freedom. The hinge pin allows only one motion: turning about its own axis. So 6 − 5 = 1 degree of freedom remains.',
          after: 'One. Fewer degrees of freedom usually means more control, and a hinge is exactly one.',
        },
      },
      {
        solve: {
          title: 'How many washers on the bill',
          prompt: 'A table frame has 4 legs, each fastened to the top with 2 bolts. Each bolt gets 1 nut and 2 washers. How many washers must the bill of materials list?',
          answer: 16,
          hints: [
            'First find the number of bolts: legs times bolts per leg.',
            '4 legs × 2 bolts = 8 bolts. Each takes 2 washers.',
          ],
          solution: 'Bolts: 4 legs × 2 = 8. Washers: 8 bolts × 2 = 16. The list would also show 8 bolts and 8 nuts.',
          after: 'Sixteen. A wrong count here means a stalled assembly line, so counting the hardware is real work.',
        },
      },
      {
        say: 'Before release, run the manufacturer test. A new person reads only your drawings. Can they find every size, material and quantity without asking you?',
        board: {
          title: 'Release checklist',
          lines: [
            'Every feature dimensioned once, with tolerance',
            'Units, material, scale, revision in the title block',
            'Views enough to show every feature; sections where needed',
            'Assembly drawing + parts list + each part\'s drawing',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how the pieces of a drawing set fit together: the assembly, the parts and the bill of materials.',
          look: ['assembly', 'parts', 'list', 'balloon', 'quantity'],
          model: 'The assembly drawing shows how parts go together, with numbered balloons. The parts list gives each one\'s name and quantity. Each part has its own drawing with dimensions and tolerances.',
        },
      },
      { say: 'You can now sketch, dimension, model and package a design. Everything a team builds in this hall begins with a drawing set like this one.' },
    ],
    recap: [
      'A mate places a part and removes freedom. A free part has 6 degrees of freedom; a hinge pin leaves 1.',
      'Check an assembly for interference on screen before manufacture; standard parts come from a library.',
      'A section view cuts the part and hatches the cut material; a title block gives name, material, scale, units and revision.',
      'A drawing set is the assembly drawing, the parts list and each part drawing. The test: could a stranger build it?',
    ],
    words: [
      { term: 'assembly', means: 'a model or drawing of several parts fitted together' },
      { term: 'mate', means: 'a rule that places one part against another, like touching faces or shared centers' },
      { term: 'degree of freedom', means: 'one independent way a part can still move: three slides, three turns' },
      { term: 'interference', means: 'two parts overlapping in space, so they cannot actually go together' },
      { term: 'section view', means: 'a view of the part cut open along a plane, with hatching on the cut material' },
      { term: 'bill of materials', means: 'the list of every part in an assembly with its number, name and quantity' },
      { term: 'title block', means: 'the box on a drawing with part name, material, scale, units and revision' },
    ],
    homework: {
      deed: 'Build and document a two-part assembly with a parts list',
      how: 'Choose something with two or three parts, like a hinge, a box with a lid, or a bolt through a plate. In free CAD (FreeCAD or Tinkercad), model the parts and assemble them, then check that nothing overlaps. On paper or in a document, write a bill of materials with item numbers, names, quantities and material, and a title block with scale and units.',
      link: 'https://www.tinkercad.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'In third-angle projection, as used in the U.S., where is the top view drawn?',
    replies: [
      'Directly above the front view',
      'Directly below the front view',
      'To the left of the front view',
      'To the right of the front view',
    ],
    right: 0,
    why: 'Third-angle layout puts the top view above the front and the right view to the right of it. Front and top share a width; front and right share a height.',
  },
  {
    ask: 'On a drawing, a thin line of short dashes means…',
    replies: [
      'The centerline of a hole',
      'An edge you can see',
      'A hidden edge behind a surface',
      'A cutting plane',
    ],
    right: 2,
    why: 'Thin short dashes mark hidden edges. Visible edges are thick solid lines, and centerlines are thin long-short-long lines.',
  },
  {
    ask: 'A part is 120 mm long and drawn at scale 1:4. How long is that edge on the paper, and what number goes in the dimension?',
    replies: [
      '30 mm on paper; dimension 30',
      '480 mm on paper; dimension 480',
      '120 mm on paper; dimension 120',
      '30 mm on paper; dimension 120',
    ],
    right: 3,
    why: 'Drawing length = 120 × 1/4 = 30 mm. But dimensions always give the real size, so the number written is 120.',
  },
  {
    ask: 'A drawing shows one hole\'s diameter as 8 mm in two places and a third place says 8.5 mm. What is the standard rule it breaks?',
    replies: [
      'Holes must always be drawn dashed',
      'Each feature should be dimensioned once, so the drawing cannot contradict itself',
      'Diameters must be written as radii',
      'Every view needs at least three dimensions',
    ],
    right: 1,
    why: 'Repeated dimensions can disagree, and the shop cannot tell which to follow. Dimension a feature once, in the view where it shows best.',
  },
  {
    ask: 'A shaft is specified 30.00 +0.00 / −0.04 mm. Which sizes are acceptable?',
    replies: [
      '30.00 to 30.04 mm',
      '29.96 to 30.00 mm',
      '29.96 to 30.04 mm',
      '30.04 mm only',
    ],
    right: 1,
    why: 'The plus tolerance is zero and the minus is 0.04. So the size may go no higher than 30.00 and no lower than 29.96 mm.',
  },
  {
    ask: 'A hole is 25.00 to 25.04 mm and a shaft is 24.95 to 24.98 mm. What is the minimum clearance?',
    replies: ['0.02 mm', '0.05 mm', '0.09 mm', '0.04 mm'],
    right: 0,
    why: 'Minimum clearance = smallest hole − largest shaft = 25.00 − 24.98 = 0.02 mm. The maximum is 25.04 − 24.95 = 0.09 mm.',
  },
  {
    ask: 'A designer ties a hole to the plate\'s center with a constraint instead of typing a distance. Why?',
    replies: [
      'Typed numbers are not allowed in CAD',
      'The model draws faster that way',
      'The constraint stores design intent, so the hole stays centered when the plate changes size',
      'It makes the hole stronger',
    ],
    right: 2,
    why: 'A typed number is right only for today\'s size. A center constraint records what you mean, so later edits keep the hole centered.',
  },
  {
    ask: 'A steel bracket cracks at a sharp inside corner after repeated loading. What CAD feature most directly helps?',
    replies: [
      'A chamfer on every outside corner',
      'A fillet at the inside corner',
      'A bigger hole near the corner',
      'A thinner section at the corner',
    ],
    right: 1,
    why: 'Sharp inside corners concentrate stress and cracks start there. A fillet spreads the stress, so the part lasts much longer under repeated loads.',
  },
  {
    ask: 'A free part in an assembly can move in how many independent ways, before any mates?',
    replies: ['3', '4', '12', '6'],
    right: 3,
    why: 'Three slides (x, y, z) plus three turns about those axes make six degrees of freedom. Each mate removes some of them.',
  },
  {
    ask: 'A shop gets a drawing set. Which part of it tells them how many of each bolt to buy for the assembly?',
    replies: [
      'The section view',
      'The revision table',
      'The tolerance note',
      'The bill of materials',
    ],
    right: 3,
    why: 'The bill of materials lists every numbered part with its name, quantity and material. The balloons on the assembly drawing point to its items.',
  },
];
