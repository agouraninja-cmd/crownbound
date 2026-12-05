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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr102-5',
    title: 'Reading views like a builder',
    minutes: 12,
    goals: [
      'Rebuild a part in your head from three views, one feature at a time',
      'Tell a through hole from a blind one, and spot a misplaced or missing line',
      'Work out how much sheet a set of views needs at a given scale',
    ],
    steps: [
      {
        say: 'Unit one taught you to draw views. Now read them, the way a machinist does. Most mistakes hide where one view disagrees with its neighbors.',
        board: {
          title: 'Reading Views',
          lines: [
            'Read every view, then match them up',
            'Every feature shows in at least two views',
            'Dashed lines are clues, not clutter',
            'A drawing that disagrees with itself is wrong',
          ],
        },
      },
      {
        say: 'Here is the routine. Do it in this order and you will not skip a feature.',
        board: {
          title: 'The reading routine',
          lines: [
            '1. Find the outline of each view',
            '2. Run light lines between views to match features',
            '3. Solid = visible edge, dashed = hidden edge',
            '4. Build the part one feature at a time',
            '5. Sketch it in isometric and see if it makes sense',
          ],
        },
      },
      { say: 'Projection lines are your best friend. A feature at some width in the front view sits at that same width in the top view. Slide a pencil straight up.' },
      { say: 'On bridge plans, the sheets I trusted had every line accounted for. If one view showed something the others did not, I stopped and asked.' },
      { say: 'Picture a block with a round hole drilled from the top. The top view shows a solid circle. The side views show the hole as two dashed lines.' },
      {
        check: {
          ask: 'The front view of a block shows two dashed vertical lines that stop halfway down. The top view shows a circle. What is the feature?',
          replies: [
            'A through hole from top to bottom',
            'A blind hole from the top, about half the block deep',
            'A slot cut across the whole top',
            'A round boss standing on top',
          ],
          right: 1,
          why: 'Dashes that stop halfway mean the hole stops halfway. A through hole shows dashes the full height. A boss would show solid lines above the top face.',
        },
      },
      { say: 'Hidden lines take discipline. Draw them in every view where the feature sits behind a surface, or a reader may never learn the hole exists.' },
      {
        say: 'Now the mistakes real people make. I have seen every one of these on a shop floor.',
        board: {
          title: 'Mistakes in views',
          lines: [
            'A view placed on the wrong side of the front view',
            'Hidden lines left out, so a hole seems to vanish',
            'A visible edge drawn dashed, or the reverse',
            'Views drawn at different scales on one sheet',
            'No note saying which projection angle is used',
          ],
        },
      },
      {
        check: {
          ask: 'A visible edge was drawn dashed by accident. What is the likely result?',
          replies: [
            'Nothing; the dimensions fix it',
            'The shop may read the edge as hidden and misjudge the shape',
            'The part comes out stronger',
            'The sheet will not print',
          ],
          right: 1,
          why: 'Line types are a language. A dashed line tells the reader the edge is behind a surface. Draw it wrong and the shop may build a different part.',
        },
      },
      { say: 'Outside the U.S. you will meet first-angle projection. There the top view goes below the front view, and the right view goes to the left.' },
      {
        check: {
          ask: 'A drawing arrives with the top view below the front view. What should you do first?',
          replies: [
            'Assume the drawer made a mistake and redraw it',
            'Look for the projection symbol in the title block',
            'Turn the sheet upside down',
            'Ignore the layout; the dimensions are enough',
          ],
          right: 1,
          why: 'First-angle and third-angle drawings are both legitimate. The projection symbol in the title block says which one this is. Guess wrong and you can build the wrong shape.',
        },
      },
      {
        say: 'Another practical question: will the views fit on the sheet? Count it before you start. Dimensions need room between the views, so leave a gap.',
        board: {
          title: 'Will it fit?',
          lines: [
            'Drawn size = real size × scale',
            'Layout width = front width + gap + right view width',
            'The right view is as wide as the part is deep',
            'Layout height = top view + gap + front height',
            'The top view is as tall on paper as the part is deep',
          ],
        },
      },
      {
        solve: {
          title: 'Layout width at half size',
          prompt: 'A part is 120 mm wide, 60 mm tall and 50 mm deep. You draw it at scale 1:2 with a 20 mm gap between the front and right views. How wide, in mm, is the front-plus-right layout?',
          answer: 105,
          unit: 'mm',
          hints: [
            'At 1:2 every drawn length is half the real one. The front view is 120 wide, the right view is as wide as the depth.',
            'Front: 120 × 1/2 = 60. Right: 50 × 1/2 = 25. Add the 20 mm gap.',
          ],
          solution: 'Front view: 120 × 1/2 = 60 mm. Right view is as wide as the depth: 50 × 1/2 = 25 mm. Layout width = 60 + 20 + 25 = 105 mm.',
          after: 'A hundred and five millimeters. It fits easily on a sheet, so there is room left for dimensions.',
        },
      },
      {
        solve: {
          title: 'Layout height at full size',
          prompt: 'A different part is 80 mm wide, 45 mm tall and 35 mm deep. At scale 1:1 with a 25 mm gap, how tall, in mm, is the layout of the top view, the gap and the front view?',
          answer: 105,
          unit: 'mm',
          hints: [
            'Height is the top view, then the gap, then the front view. At 1:1 nothing is scaled.',
            'The top view is as tall on paper as the part is deep: 35. The front view is 45 tall.',
          ],
          solution: 'Top view height equals the depth: 35 mm. Front view height: 45 mm. Layout height = 35 + 25 + 45 = 105 mm.',
          after: 'Same count, new part. Dimensions on the sheet would still be the real sizes.',
        },
      },
      { say: 'Let us put the routine to work on a block I made for exactly this. Come to the demonstration table.' },
      {
        lab: {
          title: 'Find the hidden feature',
          at: 0,
          intro: 'Here is a block with a feature you cannot see from outside. Read its views to find out what it is.',
          steps: [
            { do: 'Look at the front view', see: 'A plain rectangle, 60 wide and 40 tall, with two dashed vertical lines in the middle running from the top edge to the bottom edge.' },
            { do: 'Look at the top view', see: 'A rectangle with one solid circle in the middle, 12 across.' },
            {
              do: 'Decide what the feature is',
              ask: 'What is the feature?',
              replies: ['A 12 mm through hole', 'A 12 mm blind hole', 'A 12 mm round boss'],
              right: 0,
              why: 'The dashes run edge to edge in the front view, so the hole goes all the way through. The top-view circle is solid because you see it straight on.',
            },
            {
              do: 'Predict the right view',
              ask: 'What should the right view show for the hole?',
              replies: ['Two dashed vertical lines, edge to edge', 'A solid circle', 'No sign of the hole'],
              right: 0,
              why: 'Seen from the side the hole is hidden behind the surface, so it shows as dashes. Both side views carry it, which is how you cross-check.',
            },
          ],
          record: 'In your own words: how can you tell a through hole from a blind one in a side view?',
          after: 'Dashes edge to edge: through. Dashes that stop short: blind. Now you can read it like a builder.',
        },
      },
      { pause: 'Questions? Pick any view that confuses you and tell me which line you cannot match.' },
      {
        note: {
          prompt: 'Find a part diagram in a product manual or on hardware packaging. Name two features and the views where each one shows.',
          example: 'A shelf bracket: the screw holes show as circles in the top view and as dashed lines in the side view.',
        },
      },
      { say: 'To check your own drawing, read it like a stranger. Hand it over cold and ask what the part looks like. A wrong guess is a drawing problem.' },
      { say: 'Next time we dimension a real bracket, and watch for the traps that make a shop call you.' },
    ],
    recap: [
      'Read views in order: outlines, projection lines, solid versus dashed, then build the part feature by feature.',
      'Dashes edge to edge mean a through hole; dashes that stop short mean a blind one.',
      'Check the projection symbol before reading a layout from another country.',
      'Layout width is front plus gap plus right view; drawn size is real size times the scale.',
    ],
    words: [
      { term: 'through hole', means: 'a hole that goes all the way through the part' },
      { term: 'blind hole', means: 'a hole that stops partway, with a bottom' },
      { term: 'first-angle projection', means: 'the layout used in much of the world: top below the front' },
      { term: 'projection line', means: 'a light line that carries a feature from one view to another' },
      { term: 'projection symbol', means: 'the title block mark that says first-angle or third-angle' },
    ],
    homework: {
      deed: 'Read and redraw a part’s views from a real diagram',
      how: '1. Find a drawing with three views of a part: a hardware package, a product manual or a free CAD library page. 2. On paper, copy the three views. 3. Use light projection lines to match each feature across the views. 4. Sketch the part in isometric. 5. Show it to someone and ask whether it looks like the real thing. Keep the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr102-6',
    title: 'Dimensioning a real bracket',
    minutes: 13,
    goals: [
      'Choose between chain and baseline dimensions and say what each does to errors',
      'Spot dimensions that are doubled, missing or badly placed',
      'Write hole notes the way a shop expects: diameter, depth, count',
    ],
    steps: [
      {
        say: 'Today you dimension a flat bracket, well and badly. The bad version is how most real drawings go wrong, so learn to see it.',
        board: {
          title: 'Dimensioning Practice',
          lines: [
            'One flat bracket, dimensioned two ways',
            'Chain and baseline dimensions',
            'Hole notes a shop can read',
            'A checklist for your own sheets',
          ],
        },
      },
      { say: 'Our bracket is a flat plate, 120 long, 40 wide and 8 thick, with four holes in a row along its length. Everything today uses it.' },
      {
        say: 'Two ways to place the holes. In a chain, each hole is dimensioned from the one before. In a baseline set, every hole is dimensioned from one edge.',
        board: {
          title: 'Chain vs baseline',
          lines: [
            'Chain: 20, 30, 30, 30, each from the last',
            'Baseline: 20, 50, 80, 110, all from the left edge',
            'Chain errors add up along the row',
            'Baseline errors stay small: one step from the datum',
            'Pick the one that matches how the part must fit',
          ],
        },
      },
      { say: 'The left edge is a datum, a surface everything is measured from. A good datum is a flat edge the part really rests on when it is made and used.' },
      {
        check: {
          ask: 'Four holes must line up with a mating part to within a small tolerance of the left edge. Which dimensioning keeps the last hole’s error smallest?',
          replies: [
            'Chain dimensions, each ±0.1',
            'Baseline dimensions, each from the left edge, ±0.1',
            'Either one; they give identical results',
            'Chain, because it has fewer numbers',
          ],
          right: 1,
          why: 'In a chain every step adds its tolerance, so the last hole can be off by four times as much. Baseline measures each hole from one datum, so each carries only its own.',
        },
      },
      {
        solve: {
          title: 'Chain error, worst case',
          prompt: 'The four holes are dimensioned as a chain: 20, 30, 30 and 30 from the left edge, each step ±0.1 mm. At worst, how far, in mm, can the last hole’s position be off?',
          answer: 0.4,
          unit: 'mm',
          tolerance: 0.01,
          hints: [
            'Worst case adds the steps. Count how many dimensions lead to the last hole.',
            'There are four chain steps at ±0.1 each. 4 × 0.1.',
          ],
          solution: 'The last hole sits at the end of four chained dimensions. Worst case adds their tolerances: 4 × 0.1 = 0.4 mm.',
          after: 'Plus or minus 0.4. Measured from the left edge in a baseline set, it would be 0.1.',
        },
      },
      {
        say: 'A second trap is the extra dimension. Show the overall length and every chain step, and the sheet can disagree with itself.',
        board: {
          title: 'Redundant dimensions',
          lines: [
            'Chain 20+30+30+30+10 = 120, and 120 overall as well',
            'If any carries a tolerance, they can fight',
            'Drop one, or show it as a reference: (120)',
            'Parentheses mean “for information only”',
            'Never make the shop do the arithmetic',
          ],
        },
      },
      {
        check: {
          ask: 'The overall length and every chain step are all dimensioned, each ±0.1. What is the problem?',
          replies: [
            'Nothing; more dimensions are always safer',
            'The numbers can disagree, so one part can be right and wrong at once',
            'The shop cannot see the dimensions',
            'The units are missing',
          ],
          right: 1,
          why: 'Five steps at ±0.1 can add up to ±0.5, while the overall allows only ±0.1. Leave one out, or make it a reference dimension in parentheses.',
        },
      },
      {
        say: 'Now hole notes. A hole is a diameter, a depth and a count. Say all three, and say them once.',
        board: {
          title: 'Hole notes',
          lines: [
            'Ø8 THRU: a hole all the way through',
            'Ø8 × 12 DEEP: a blind hole to a depth',
            '4X Ø6: four identical holes, written once',
            'Counterbore: Ø12 wide, 5 deep, around a Ø6 hole',
            'Threaded: M6 × 1, six mm across, one mm pitch',
          ],
        },
      },
      { say: 'Put the count in front, 4X Ø6, and dimension just one hole. The reader sees the other three are the same, and the sheet stays clean.' },
      { say: 'Keep dimension lines out in the gaps between views, with short extension lines, and avoid crossing them. A tidy sheet is easier to check.' },
      { say: 'Tolerances ride along. A general note covers every unmarked size, so write one. Only the few sizes that really matter get a tolerance of their own.' },
      { say: 'Dimension where the shape shows. A hole is a circle in the top view, so its diameter goes on that circle, not on dashed lines in a side view.' },
      {
        solve: {
          title: 'Spacing from baseline numbers',
          prompt: 'A baseline drawing places three holes at 15, 47 and 79 mm from the left edge. How far apart, in mm, are the first and third holes?',
          answer: 64,
          unit: 'mm',
          hints: [
            'Each number is measured from the same edge, so the spacing is the difference between two of them.',
            'Take the third hole’s distance and subtract the first: 79 − 15.',
          ],
          solution: 'Both distances start at the left edge, so the spacing is the difference: 79 − 15 = 64 mm.',
          after: 'Sixty-four. With baseline numbers the shop never has to add a string of small ones.',
        },
      },
      { pause: 'Questions? Tell me where you would put the datum on a part you have at home.' },
      {
        note: {
          prompt: 'Pick a flat part at home with two or more holes. Say how you would dimension the holes, baseline or chain, and why.',
          example: 'A hinge leaf: baseline from the long edge, because the holes must line up with another hinge.',
        },
      },
      {
        say: 'Before you release any sheet, run this checklist. It takes two minutes and saves the call from the shop.',
        board: {
          title: 'Dimension checklist',
          lines: [
            'Every feature dimensioned once, none missing',
            'No dimension to a hidden line',
            'Units noted on the sheet',
            'Holes: diameter, depth or THRU, and count',
            'A clear datum edge to measure from',
          ],
        },
      },
      { say: 'A drawing that makes the shop phone you has already cost you time. A good one is quiet. Next we tighten the screws on fits and stacks.' },
    ],
    recap: [
      'Baseline dimensions measure every feature from one datum; a chain adds the tolerance of every step.',
      'Never dimension the same feature twice; use a reference dimension in parentheses if the number is useful.',
      'A hole note gives diameter, depth or THRU, and count, such as 4X Ø6.',
      'Dimension where the shape shows, and run the checklist before release.',
    ],
    words: [
      { term: 'datum', means: 'a reference surface or edge that other sizes are measured from' },
      { term: 'chain dimensioning', means: 'each size measured from the previous feature' },
      { term: 'baseline dimensioning', means: 'every size measured from one datum' },
      { term: 'reference dimension', means: 'a size in parentheses shown for information, not for making' },
      { term: 'counterbore', means: 'a flat-bottomed wider hole that seats a screw head' },
    ],
    homework: {
      deed: 'Dimension a real flat part two ways and compare',
      how: '1. Choose a flat object with at least three holes in a row, such as a hinge or a shelf bracket. 2. Measure it with a ruler or caliper. 3. Sketch it twice and dimension it as a chain on one and baseline on the other. 4. Add hole notes with counts. 5. Write one sentence on which version you would give a shop and why.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr102-7',
    title: 'Fits and stacks, with harder numbers',
    minutes: 13,
    goals: [
      'Work out the minimum and maximum clearance of a hole and shaft, including a press fit',
      'Add up a worst-case stack of four parts and test it against a requirement',
      'Choose a gauge fine enough to check a tolerance band',
    ],
    steps: [
      {
        say: 'Unit one gave you fits and stacks. Today they get harder, with a press fit and four parts in a row. Go slowly and write each step.',
        board: {
          title: 'Fits and Stacks',
          lines: [
            'Clearance: smallest hole minus largest shaft',
            'Stacks: add the tolerances, then test the gap',
            'Measure with a tool ten times finer than the band',
            'Write each step, check the arithmetic twice',
          ],
        },
      },
      {
        say: 'First the formulas. Pair the extremes that make the gap smallest and largest.',
        board: {
          title: 'Fit formulas',
          lines: [
            'Min clearance = smallest hole − largest shaft',
            'Max clearance = largest hole − smallest shaft',
            'Negative clearance means interference',
            'Both negative: always a press fit',
            'One of each sign: a transition fit',
          ],
        },
      },
      { say: 'People swap the pairs. They take the largest hole minus the largest shaft, which tells you nothing. Pair the extremes, and sign matters.' },
      {
        check: {
          ask: 'A hole is Ø10.00 to 10.02 and the shaft is Ø10.01 to 10.03. What kind of fit is it?',
          replies: [
            'A clearance fit',
            'A transition fit',
            'An interference fit',
            'Not enough information',
          ],
          right: 1,
          why: 'Minimum clearance is 10.00 − 10.03 = −0.03, and maximum is 10.02 − 10.01 = +0.01. One negative and one positive means some pairs fit loose and some tight: transition.',
        },
      },
      { say: 'Transition fits locate parts that must stay put but come apart for service, often with a light tap. Not loose, not pressed.' },
      { say: 'A fit is a choice, not an accident. A bearing seat wants interference; a sliding pin wants clearance. Pick the fit for the job, then the tolerances.' },
      { say: 'Always write the pairing before you subtract. Hole limits on one line, shaft limits on the next. That habit alone prevents most arithmetic slips.' },
      {
        solve: {
          title: 'Least interference in a press fit',
          prompt: 'A bushing hole is Ø20.00 to 20.02 mm. The shaft is Ø20.03 to 20.05 mm. What is the LEAST interference, in mm: the smallest amount the shaft can exceed the hole?',
          answer: 0.01,
          unit: 'mm',
          tolerance: 0.002,
          hints: [
            'Least interference pairs the smallest shaft with the largest hole.',
            'Smallest shaft 20.03, largest hole 20.02. Subtract.',
          ],
          solution: 'Smallest shaft minus largest hole: 20.03 − 20.02 = 0.01 mm. The most is 20.05 − 20.00 = 0.05 mm, so the shaft is always bigger than the hole.',
          after: 'One hundredth of a millimeter is the least. The housing must still survive the 0.05 maximum.',
        },
      },
      { say: 'Press fits hold bearings and bushings. Too little interference and the part spins loose. Too much and the housing can crack, so you check both ends.' },
      {
        say: 'Now a stack of four parts in a housing. A snap ring needs the gap that is left over.',
        board: {
          title: 'A stack of four',
          lines: [
            'Housing inside length: 60.0 ± 0.15',
            'Bearing 20.0 ± 0.05, two washers 15.0 ± 0.05 each',
            'Gap = housing − (bearing + two washers)',
            'Nominal gap = 60 − 50 = 10',
            'Worst case: add all four tolerances',
          ],
        },
      },
      {
        solve: {
          title: 'Smallest gap in the stack',
          prompt: 'Use the stack on the board. Add all four tolerances, 0.15, 0.05, 0.05 and 0.05, to get the worst case. What is the SMALLEST gap, in mm?',
          answer: 9.7,
          unit: 'mm',
          tolerance: 0.005,
          hints: [
            'The gap varies by the sum of all four tolerances around the nominal 10.',
            '0.15 + 0.05 + 0.05 + 0.05 = 0.30. Subtract it from 10.',
          ],
          solution: 'Worst case adds every tolerance: 0.15 + 0.05 + 0.05 + 0.05 = 0.30. The gap runs from 10 − 0.30 = 9.70 to 10 + 0.30 = 10.30 mm. The smallest is 9.7.',
          after: 'Nine point seven. Whether that is enough depends on the snap ring, which is the next question.',
        },
      },
      {
        check: {
          ask: 'The snap ring needs a gap of at least 9.8 mm. Does the worst-case stack pass?',
          replies: [
            'Yes, the nominal gap is 10',
            'No, the smallest worst-case gap is 9.7, below 9.8',
            'Yes, tolerances cancel each other out',
            'Cannot tell without a new drawing',
          ],
          right: 1,
          why: 'Worst case adds every tolerance in the unlucky direction, giving 9.70 to 10.30. The nominal gap is not the test. Tighten a tolerance or change the design.',
        },
      },
      { say: 'Some use a statistical stack, root sum of squares: about ±0.17 here, not ±0.30. It assumes independent variation. Use worst case where failure hurts.' },
      {
        say: 'Measuring matters too. A band 0.04 wide leaves almost no room for a tool reading 0.01. A common rule: use a gauge ten times finer than the band.',
        board: {
          title: 'The rule of ten',
          lines: [
            'Band width ÷ 10 = the finest reading you need',
            'Pin 12.00 ± 0.02: band 0.04, so read to 0.004',
            'Ruler: 1 mm. Caliper: 0.01 mm',
            'Micrometer: 0.001 mm',
          ],
        },
      },
      { say: 'Maribel has two pins at the bench and two gauges. Come to the testing machine and use the rule.' },
      {
        lab: {
          title: 'Is the pin in tolerance?',
          at: 2,
          intro: 'Maribel has two pins to check against 12.00 ± 0.02 mm, a caliper and a micrometer. Let us pick the gauge, then judge.',
          steps: [
            { do: 'Read pin A with the caliper', see: 'The caliper shows 12.01. It only reads to 0.01, so the true size could be a hair either side.' },
            {
              do: 'Choose the gauge',
              ask: 'The band is 0.04 wide. Which gauge follows the rule of ten?',
              replies: ['A ruler marked in millimeters', 'A caliper reading to 0.01 mm', 'A micrometer reading to 0.001 mm'],
              right: 2,
              why: 'The band divided by ten is 0.004. Only the micrometer, at 0.001, reads finely enough. The caliper is fine for rough work but too coarse to judge this band.',
            },
            { do: 'Read pin B with the micrometer', see: 'The micrometer shows 12.027 mm. The top of the band is 12.020.' },
            {
              do: 'Judge pin B',
              ask: 'Is pin B in tolerance?',
              replies: ['Yes, it is within 0.03 of 12', 'No, 12.027 is above 12.020', 'Yes, because pin A passed'],
              right: 1,
              why: 'The limit is 12.02. At 12.027 the pin is 0.007 too big. Closeness to nominal does not matter; only the limits do.',
            },
          ],
          record: 'In your own words: why did the caliper reading not settle whether pin A was good?',
          after: 'Pin B is out, and you knew it because the gauge was fine enough. That is the whole point of the rule of ten.',
        },
      },
      { pause: 'Questions? Ask about any pairing in a fit or any step in a stack that did not click.' },
      {
        explain: {
          ask: 'Explain in your own words why the worst-case gap is not the same as the nominal gap.',
          look: ['add', 'tolerance', 'worst', 'nominal'],
          model: 'The nominal gap assumes every part is exactly its stated size. Real parts vary, and in the worst case every variation pushes the same way, so you add all the tolerances. The gap can be smaller or larger than nominal by that sum.',
        },
      },
      { say: 'Next we model a bracket and check the model by hand, so you can trust what the computer tells you.' },
    ],
    recap: [
      'Min clearance is smallest hole minus largest shaft; max is largest hole minus smallest shaft. Negative means interference.',
      'A worst-case stack adds every tolerance and tests the extreme gaps, not the nominal one.',
      'Press fits need both the least and the greatest interference checked.',
      'Use a gauge about ten times finer than the tolerance band.',
    ],
    words: [
      { term: 'interference', means: 'negative clearance: the shaft is bigger than the hole' },
      { term: 'transition fit', means: 'a fit that may be slightly loose or slightly tight' },
      { term: 'worst case', means: 'the extreme result when every tolerance goes the same bad way' },
      { term: 'rule of ten', means: 'use a gauge about ten times finer than the tolerance band' },
      { term: 'nominal', means: 'the stated, ideal size' },
    ],
    homework: {
      deed: 'Check a real fit and a real stack with your own numbers',
      how: '1. Find a bolt or pin and a hole it goes through. 2. Measure the pin and the hole as well as you can, with a caliper if you have one, and write the readings. 3. Work out the clearance. 4. Stack three flat items, such as coins or washers, and measure the stack. 5. Compare it with the sum of single measurements. Note how much the readings disagree.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr102-8',
    title: 'Modeling for edits, then checking by hand',
    minutes: 13,
    goals: [
      'Build a part so it survives later edits, using constraints and a sensible feature order',
      'Compute a part’s volume and mass by hand to check a model',
      'Name the common modeling mistakes and how to catch them',
    ],
    steps: [
      {
        say: 'A model is only as good as what happens when someone edits it. Today you build a bracket for change, then check it on paper.',
        board: {
          title: 'Modeling Practice',
          lines: [
            'Build for edits, not just for today',
            'Big features first, small ones last',
            'Check the model against a hand calculation',
            'Know the mistakes before you make them',
          ],
        },
      },
      { say: 'Our part is an L-bracket: a long leg of 50, a short leg of 30, a thickness of 5, and a width of 40. Two holes go through the long leg.' },
      {
        say: 'Plan the model before you click. Order is half the skill.',
        board: {
          title: 'Plan the model',
          lines: [
            'Sketch the L profile on the front plane',
            'Dimension: legs 50 and 30, thickness 5',
            'Extrude 40 mm for the width',
            'Two Ø6 holes, centered across the width',
            'Fillet the inside corner last',
          ],
        },
      },
      { say: 'Ask what must stay true after an edit. If the width becomes 60, should the holes stay centered? Then constrain the centers; do not type a number.' },
      { say: 'The tool you use matters less than you think. Onshape, FreeCAD and SolidWorks all follow this plan. The buttons change; the habits do not.' },
      {
        check: {
          ask: 'The bracket’s width changes from 40 to 60. The holes were placed by typing 20 from one edge. What happens?',
          replies: [
            'They stay centered',
            'They stay 20 from the edge, so they are now off center',
            'The program refuses the change',
            'They jump to the corner',
          ],
          right: 1,
          why: 'A typed distance does not know your intent. Constrain the hole centers to the part’s midline and they follow the width on their own.',
        },
      },
      { say: 'Order matters. Sketch, extrude, holes, and the fillet last. A fillet added early can fail to rebuild if you later change the corner it sits on.' },
      { say: 'Now check by hand. Before you trust a model’s mass, work it out on paper. If the two differ by more than a few percent, one of them is wrong.' },
      {
        say: 'Here is the hand check for the bracket before the holes. An L is two rectangles, so add their areas.',
        board: {
          title: 'Hand check, no holes',
          lines: [
            'Area of the L: 50×5 + (30 − 5)×5 = 375 mm²',
            'Volume = area × width = 375 × 40 = 15,000 mm³',
            '1 cm³ = 1,000 mm³, so 15 cm³',
            'Aluminum is about 2.70 g per cm³',
            'Mass = 15 × 2.70 = 40.5 g',
          ],
        },
      },
      {
        solve: {
          title: 'Mass with two holes',
          prompt: 'Now drill two Ø6 mm holes straight through the 5 mm thickness of the long leg. Starting from 15,000 mm³, what is the bracket’s mass in aluminum (2.70 g per cm³)? Answer in grams to one decimal.',
          answer: 39.7,
          unit: 'g',
          tolerance: 0.2,
          hints: [
            'Each hole is a cylinder: π × radius² × length. The radius is 3 mm and the length is the 5 mm thickness.',
            'One hole: π × 9 × 5 ≈ 141.4 mm³. Two: 282.7. Volume left: 15,000 − 282.7, then convert to cm³ and multiply by 2.70.',
          ],
          solution: 'Two holes remove 2 × π × 3² × 5 ≈ 282.7 mm³. Volume left = 15,000 − 282.7 = 14,717.3 mm³ = 14.717 cm³. Mass = 14.717 × 2.70 ≈ 39.7 g.',
          after: 'Thirty-nine point seven grams. If your CAD says something very different, hunt for the reason.',
        },
      },
      { say: 'Sanity checks catch what your eyes miss. Does the model look right? Is its mass near your hand figure? Do the sizes read what you typed?' },
      {
        check: {
          ask: 'A part you expected to be 100 mm wide reads 3.94 mm in your CAD. What most likely happened?',
          replies: [
            'Inches were read as millimeters',
            'Millimeters were read as inches',
            'The fillet was too large',
            'The sketch is under-constrained',
          ],
          right: 0,
          why: '100 mm is 3.94 inches. A model built in inches and opened in millimeters shows 3.94 mm. Check the units first; it is the commonest cause of a wildly wrong size.',
        },
      },
      {
        say: 'Learn the common mistakes so you can name them when you meet them.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Sketch not closed, so it will not extrude',
            'Under-constrained: it wobbles when dragged',
            'Over-constrained: two dimensions fight',
            'Wrong units, or the wrong material for the mass',
            'Features out of order, so edits break the tree',
          ],
        },
      },
      { say: 'When a program says a constraint conflicts, undo the last one you added, not a random one. The newest is usually the one that fights.' },
      {
        solve: {
          title: 'The same bracket in steel',
          prompt: 'The two-hole bracket has a volume of about 14.717 cm³. What is its mass in steel, at 7.85 g per cm³? Answer in grams to one decimal.',
          answer: 115.5,
          unit: 'g',
          tolerance: 0.3,
          hints: [
            'The volume does not change, only the material does.',
            'Multiply 14.717 by 7.85.',
          ],
          solution: 'Mass = volume × density = 14.717 cm³ × 7.85 g/cm³ ≈ 115.5 g. Steel is nearly three times as heavy as aluminum for the same shape.',
          after: 'A hundred and fifteen grams. Same shape, nearly three times the weight.',
        },
      },
      { pause: 'Questions? Ask about any step in the plan or any mistake on the board.' },
      {
        note: {
          prompt: 'Pick a part near you. Write the design intent you would capture in CAD and which sizes you would constrain rather than type.',
          example: 'A drawer pull: the two screw holes stay 96 mm apart and centered on the bar; everything else follows from those.',
        },
      },
      { say: 'Unit three is the working world: how shops, managers and checkers use what you now know. First up, the shop reads your drawing.' },
    ],
    recap: [
      'Constrain what you mean, such as centered, equal and tangent, instead of typing numbers that only fit today.',
      'Build big features first and small ones, like fillets, last, so edits rebuild cleanly.',
      'Check a model’s volume and mass by hand: area times length, then times density.',
      'Wrong units are the usual cause of a wildly wrong size.',
    ],
    words: [
      { term: 'design intent', means: 'what a model is supposed to do when it is edited' },
      { term: 'fully constrained', means: 'a sketch with no freedom left to move' },
      { term: 'over-constrained', means: 'a sketch with two rules that contradict each other' },
      { term: 'density', means: 'mass per unit volume, such as g per cm³' },
      { term: 'sanity check', means: 'a quick test that a result is the right size' },
    ],
    homework: {
      deed: 'Model a simple bracket and check its mass by hand',
      how: '1. Open a free CAD program such as Onshape or FreeCAD. 2. Sketch an L profile with legs 50 and 30 and thickness 5, and extrude it 40. 3. Add two Ø6 holes through the long leg, constrained to center. 4. Read the model’s volume and mass, set to aluminum. 5. Do the hand calculation and write the difference as a percent. Save a screenshot.',
      link: 'https://www.freecad.org',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr102-9',
    title: 'A request for quote: what the shop reads',
    minutes: 13,
    goals: [
      'List what a machine shop reads on a drawing to price a job',
      'Spot the missing or conflicting items that stop a quote',
      'Write a clear question email to the designer',
    ],
    steps: [
      {
        say: 'Welcome to the working world. First case: you are the estimator at a small machine shop, and a customer wants a price for 50 aluminum brackets.',
        board: {
          title: 'Request for Quote',
          lines: [
            'The case: 50 aluminum brackets for a customer',
            'What the estimator checks first',
            'Tolerances and corners drive the price',
            'Ask before you guess',
          ],
        },
      },
      { say: 'The email says: please quote 50 brackets, drawing and 3D file attached, delivery in three weeks. That is an RFQ, a request for quote.' },
      {
        say: 'An RFQ is how much of the world buys made parts: a drawing, a quantity, a date and usually a model file. Here is what the estimator reads.',
        board: {
          title: 'What the estimator reads',
          lines: [
            'Material and form: say, 6061 aluminum plate',
            'Overall size, to choose the raw stock',
            'Features: pockets, deep holes, threads',
            'Tolerances and surface finish',
            'Quantity, finish such as anodizing, inspection',
          ],
        },
      },
      { say: 'Most of the price is machine time. Every setup, tool change and tight tolerance adds minutes. An estimator turns a drawing into minutes.' },
      {
        check: {
          ask: 'Which change to a drawing is most likely to raise the price of a machined part?',
          replies: [
            'A note that says the units are millimeters',
            'Tightening many tolerances from ±0.5 to ±0.01',
            'Adding a part number',
            'Moving the title block to the corner',
          ],
          right: 1,
          why: 'Tight tolerances mean slower cuts, special tools and more inspection. Make only the sizes that need it tight, and let everything else use a loose general tolerance.',
        },
      },
      {
        say: 'The sheet’s notes matter as much as its lines. They tell the shop what rules you are playing by.',
        board: {
          title: 'Standards and notes',
          lines: [
            'ASME Y14.5: the U.S. rules for dimensions and tolerances',
            'A general tolerance note covers unmarked sizes',
            'ISO 2768 is a common general-tolerance standard abroad',
            'Material, finish and units belong in the notes',
            'The drawing is usually the authority over the model',
          ],
        },
      },
      { say: 'Corners matter. A milling cutter is round, so an inside corner in a pocket cannot be perfectly sharp. It carries at least the cutter’s radius.' },
      {
        check: {
          ask: 'A pocket on the drawing has square inside corners. What does the shop know?',
          replies: [
            'It can be cut square with an ordinary end mill',
            'The corners will be rounded at least to the cutter’s radius, so ask',
            'The shop will weld the corners square',
            'Square corners are cheaper',
          ],
          right: 1,
          why: 'A rotating cutter leaves a radius. Truly square corners need another process, such as EDM, or a design change. The right move is to ask for a corner radius.',
        },
      },
      { say: 'Now the money. Say the shop charges $80 an hour. Setup takes 90 minutes once, and each bracket takes 12 minutes on the machine. Ignore material.' },
      {
        solve: {
          title: 'Machining cost per bracket',
          prompt: 'Setup is 90 minutes once, then 12 minutes per bracket, for 50 brackets, at $80 an hour. What is the machining cost per bracket, in dollars?',
          answer: 18.4,
          unit: 'dollars',
          tolerance: 0.05,
          hints: [
            'Total minutes = setup + 50 × 12. Convert minutes to hours, then multiply by the rate.',
            '90 + 600 = 690 minutes = 11.5 hours. 11.5 × 80 = $920. Divide by 50.',
          ],
          solution: 'Total time = 90 + 50 × 12 = 690 minutes = 11.5 hours. Cost = 11.5 × $80 = $920. Per bracket: 920 ÷ 50 = $18.40.',
          after: 'Eighteen forty each. Now watch what happens to a smaller order.',
        },
      },
      {
        say: 'The setup is spread over every part. Order fewer, and each part carries more of it.',
        board: {
          title: 'Setup spreads out',
          lines: [
            'Setup 90 min, then 12 min per part',
            '50 parts: 690 min, $18.40 each',
            '5 parts: 150 min, $40.00 each',
            'Small orders cost more per part',
          ],
        },
      },
      { say: 'A shop will nearly always email questions rather than guess. A wrong guess costs a whole batch. A day’s delay costs far less.' },
      { say: 'Quote the job from the drawing, not from memory of the last one. Customers change things between orders, and the estimator who assumes loses money.' },
      { say: 'Back to our RFQ. No material note, no general tolerance, and the model has a hole at Ø8.0 where the drawing says Ø8.5. You cannot quote that.' },
      {
        code: {
          title: 'Email the designer',
          kind: 'write',
          prompt: 'Write a short email to the designer, 55 to 150 words. Ask three things: the material, the general tolerance, and which hole size is right, 8.0 from the model or 8.5 from the drawing. Say you will send the quote when you hear back.',
          starter: '',
          tests: [
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Asks about the material', uses: 'material' },
            { name: 'Asks about the general tolerance', uses: 'toleranc' },
            { name: 'Names the 8.0 hole size', uses: '8\\.0' },
            { name: 'Names the 8.5 hole size', uses: '8\\.5' },
            { name: 'Says when the quote will follow', uses: 'quote' },
          ],
          hints: [
            'Start with thanks and say you cannot quote yet. Then list the three questions one by one.',
            'Use the exact numbers, 8.0 and 8.5, so the designer sees which conflict you mean. End by promising the quote.',
          ],
          solution: 'Hi Dana,\n\nThank you for the bracket RFQ. Before I can quote, I need three answers. First, what material should we use? The drawing does not say. Second, what general tolerance applies to sizes that have none of their own? Third, the 3D model shows the hole at Ø8.0, but the drawing says Ø8.5. Which one is right?\n\nI will send the quote as soon as I hear back. Thanks, Sam',
          review: 'Look for three clear, closed questions, the exact conflicting numbers, a polite tone, and a promise of the quote.',
          after: 'Short, specific and polite. A designer can answer that in two minutes.',
        },
      },
      { pause: 'Questions? Ask about any part of the quote, or what a shop would ask about your drawings.' },
      {
        note: {
          prompt: 'List three questions you would ask before quoting a job of your own, and why each one changes the price.',
          example: 'Material: it sets the stock cost and cutting speed. Tolerance: tight ones need slower cuts. Quantity: setup is spread over more parts.',
        },
      },
      { say: 'A good email states the problem, asks closed questions and says what happens next. That is also the shape of a good drawing note. Next case: a change.' },
    ],
    recap: [
      'An RFQ is a drawing, a quantity, a date and usually a model; the estimator reads material, size, features, tolerances and finish.',
      'Tight tolerances, sharp inside corners and special finishes raise the price.',
      'Setup time is spread over the order, so small orders cost more per part.',
      'When something is missing or conflicting, a shop asks before it quotes.',
    ],
    words: [
      { term: 'RFQ', means: 'request for quote: a customer’s ask for a price on a job' },
      { term: 'estimator', means: 'the person who turns a drawing into a price' },
      { term: 'setup', means: 'the work of preparing a machine for a job before cutting' },
      { term: 'general tolerance', means: 'the default tolerance for every size with none of its own' },
      { term: 'stock', means: 'the raw bar or plate a part is cut from' },
    ],
    homework: {
      deed: 'Write an RFQ question list for a drawing you made',
      how: '1. Take a sketch or drawing from earlier in this class. 2. Read it as the estimator would. 3. List everything missing or unclear: material, finish, general tolerance, units, corners, quantity. 4. Write the short email you would send the designer. 5. Fix the drawing so the email is not needed. Keep both the email and the fixed sheet.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr102-10',
    title: 'Change control: revising a released drawing',
    minutes: 13,
    goals: [
      'Follow the steps of an engineering change from request to release',
      'Say what a revision letter and a change note must tell the shop',
      'Work out what a change will cost before approving it',
    ],
    steps: [
      {
        say: 'Case two: a manager wants a bracket’s hole enlarged after parts are made. Who tells whom, and how do you stop the shop building the wrong one?',
        board: {
          title: 'Change Control',
          lines: [
            'The case: a bigger hole after parts are made',
            'Request, review, approve, release',
            'A revision tells everyone what changed',
            'Count the cost before you say yes',
          ],
        },
      },
      { say: 'Here it is. The pin we ordered is Ø10, not Ø8, so open the bracket hole up to a Ø10.5 clearance hole. But 200 brackets are already made with Ø8 holes.' },
      { say: 'Designs change all the time, and uncontrolled change is how the wrong part gets built. Companies run every change through a process.' },
      {
        say: 'The names vary by company: ECR, ECO, ECN. The steps are nearly always the same.',
        board: {
          title: 'The change process',
          lines: [
            '1. Request: what and why (an ECR)',
            '2. Review: what does it touch, what does it cost?',
            '3. Approve: someone with authority signs',
            '4. Update model and drawing, raise the revision',
            '5. Release it and tell everyone using the old one',
          ],
        },
      },
      { say: 'Review is the heart of it. How many parts are in stock, on order, on machines? Which assemblies use this part? Does the new hole leave enough metal?' },
      {
        check: {
          ask: 'Revision C of a drawing is released. Revision B copies are still taped up in the shop. What is the right action?',
          replies: [
            'Leave them; the shop will figure it out',
            'Remove or mark the old copies obsolete and issue Rev C',
            'Write a C over the B on each sheet by hand',
            'Wait until a part comes out wrong',
          ],
          right: 1,
          why: 'Old copies are how wrong parts get made. Withdraw or stamp them obsolete and put the new revision in their place. Never edit a released sheet by hand.',
        },
      },
      {
        say: 'A revision is a record. It says what changed so nobody has to guess.',
        board: {
          title: 'What a revision records',
          lines: [
            'A new letter: A, B, C, and so on',
            'A revision block: letter, date, what changed, who',
            'Old versions kept, but marked obsolete',
            'Parts that cannot swap with the old get a new part number',
            'The file name carries it: BRK-100_RevC.pdf',
          ],
        },
      },
      { say: 'Small teams keep files in a shared folder with strict names. Bigger ones use PDM, product data management software, which locks files once released.' },
      {
        say: 'Now a change note. It is short, and it answers the questions a shop will have.',
        board: {
          title: 'A good change note',
          lines: [
            'What changed, from what, to what',
            'Why it changed',
            'Which revision it creates',
            'What happens to parts already made',
          ],
        },
      },
      { say: 'Back to the 200 brackets. Each can be saved by opening its hole to Ø10.5, at four minutes a bracket. A technician costs $60 an hour. Find the rework.' },
      {
        solve: {
          title: 'Cost of the rework',
          prompt: 'Opening up the holes takes 4 minutes per bracket, for 200 brackets, at $60 an hour. What is the total rework cost, in dollars?',
          answer: 800,
          unit: 'dollars',
          hints: [
            'Total minutes first: 200 brackets × 4 minutes.',
            '800 minutes is 13⅓ hours. Multiply by $60. Or notice that 4 minutes at $60 an hour is $4 a bracket.',
          ],
          solution: 'Four minutes at $60 an hour is $4 a bracket. 200 × $4 = $800.',
          after: 'Eight hundred dollars. If the brackets cost $15 each, scrapping them would cost $3,000 and need new parts.',
        },
      },
      { say: 'Rework wins, as long as the bigger hole still leaves enough metal at the edge. That question belongs to the engineer, so it goes in the review.' },
      {
        check: {
          ask: 'Which question belongs in a change review?',
          replies: [
            'Who drew the first version?',
            'How many existing parts will be wrong, and what do we do with them?',
            'What color is the title block?',
            'Can we skip approval because it is small?',
          ],
          right: 1,
          why: 'A review finds what the change touches: stock, orders, assemblies and cost. Small changes get approved too, because small changes cause plenty of expensive mistakes.',
        },
      },
      { say: 'Ethics lives here. Never change a released drawing quietly. Someone built from the old one, and a safety margin may depend on that hole.' },
      { say: 'Even working alone, keep a one-line log of every version you save. Next month you will not remember why the hole grew.' },
      {
        code: {
          title: 'Write the change note',
          kind: 'write',
          prompt: 'Write the change note, 40 to 130 words. The bracket hole goes from Ø8 to Ø10.5 in revision C, because the new pin is Ø10. Say what happens to the parts already made.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names the revision', uses: 'rev', flags: 'i' },
            { name: 'Gives the new size, 10.5', uses: '10\\.5' },
            { name: 'Says why: the pin', uses: 'pin' },
            { name: 'Covers parts already made', uses: 'existing|already|in stock|on hand' },
          ],
          hints: [
            'Say what changed, from what, to what: the hole, Ø8 to Ø10.5.',
            'Give the reason, the new pin, then say what happens to the 200 parts that already exist.',
          ],
          solution: 'Change note, bracket BRK-100, Rev B to Rev C. The mounting hole changes from Ø8 to Ø10.5, because the new pin is Ø10 and needs a clearance hole. The drawing and model are updated and released as Rev C. The 200 existing brackets in stock will be opened up to Ø10.5, then checked. Please remove all copies of Rev B from the shop floor.',
          review: 'Look for what changed from and to, the reason, the new revision letter, and a plan for parts already made.',
          after: 'A shop could act on that note without a single phone call.',
        },
      },
      { pause: 'Questions? Ask about any step of the process or what you would do in your own project.' },
      {
        explain: {
          ask: 'Explain why a released drawing should never be changed without a new revision.',
          look: ['revision', 'shop', 'wrong', 'old'],
          model: 'People build from the released drawing. If it changes silently, some parts are built to the old version and some to the new, and nobody knows which is which. A new revision letter and a note make the change visible and let old copies be withdrawn.',
        },
      },
      { say: 'Next case: your design leaves the screen. Which file you send, and what you design for the process, decide whether it works.' },
    ],
    recap: [
      'A change goes request, review, approve, update and release, with the shop told.',
      'A revision letter, a revision block and a change note say what changed; old copies are withdrawn.',
      'If old and new parts cannot swap, the new one needs a new part number.',
      'Review the cost and the existing parts before approving, and never edit a release quietly.',
    ],
    words: [
      { term: 'ECO', means: 'engineering change order: the approved record of a change' },
      { term: 'revision', means: 'a labeled version of a drawing or model' },
      { term: 'obsolete', means: 'replaced and no longer to be used' },
      { term: 'PDM', means: 'product data management: software that controls released files' },
      { term: 'rework', means: 'fixing parts already made so they meet the new design' },
    ],
    homework: {
      deed: 'Run a mock change on a drawing of your own',
      how: '1. Take a sketch or CAD drawing you made earlier. 2. Pick one change, such as a bigger hole or a shorter leg. 3. Write a change note: from, to, why, effect on parts already made. 4. Make a revision block and mark the sheet Rev B. 5. Save both versions with the revision in the file names. Keep the note.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr102-11',
    title: 'From model to shop: files and design for making',
    minutes: 13,
    goals: [
      'Pick the right file for a shop: PDF, STEP, DXF or STL',
      'Apply a few design-for-making rules to a bracket',
      'Work out a tap drill and the stock a part removes',
    ],
    steps: [
      {
        say: 'Case three: your bracket is done on screen and you want it made. Shops want files. Which file, and what in the design will cost you?',
        board: {
          title: 'Model to Shop',
          lines: [
            'The case: sending a bracket out to be made',
            'Files: PDF, STEP, DXF, STL',
            'Design for the process you will use',
            'Standard sizes save money',
          ],
        },
      },
      {
        say: 'Learn what each file is for. Sending the wrong one is the most common first mistake.',
        board: {
          title: 'Files and what they are for',
          lines: [
            'PDF: the drawing, with tolerances and notes',
            'STEP (.step): the 3D solid, opens in any CAD',
            'DXF: a flat 2D outline for laser or waterjet cutting',
            'STL: a triangle mesh for 3D printing, no units',
            'Native files (.sldprt, .f3d) open in one program only',
          ],
        },
      },
      { say: 'An STL carries no units, so the reading program must guess. Read millimeters as inches and the part prints 25 times too big. Check the size on screen.' },
      {
        check: {
          ask: 'A shop will laser-cut a flat plate from sheet steel. Which file do you usually send?',
          replies: [
            'An STL mesh',
            'A photo of your sketch',
            'A DXF of the flat outline',
            'A native file only your CAD can open',
          ],
          right: 2,
          why: 'Laser and waterjet follow a flat 2D outline, and DXF is the common format for it. Send a PDF with it for the material, thickness and quantity.',
        },
      },
      { say: 'Now design for the process. Milling, 3D printing and laser cutting each have rules. Break them and the price climbs or the part fails.' },
      {
        say: 'Start with milling. A cutter is round and turns on a spindle, and these rules follow from that.',
        board: {
          title: 'Milling rules of thumb',
          lines: [
            'Inside corners get a radius, never sharp',
            'Deep, narrow pockets are slow and costly',
            'Use standard drill sizes where you can',
            'Thin walls chatter and bend while cutting',
            'Reach features from as few sides as possible',
          ],
        },
      },
      {
        say: 'A 3D printer builds in layers, so its rules differ. These are rules of thumb; test with a small print first.',
        board: {
          title: '3D printing rules of thumb',
          lines: [
            'Walls at least two nozzle widths: about 0.8 mm',
            'Overhangs steeper than about 45° may need support',
            'Layers are weak between each other; orient for load',
            'Holes often print slightly small: test a size',
            'Large flat parts can warp as they cool',
          ],
        },
      },
      {
        check: {
          ask: 'A 3D-printed hook snaps along a layer line when loaded. What would most improve it?',
          replies: [
            'Print it again exactly the same',
            'Orient it so the load runs along the layers, not pulling them apart',
            'Make the walls thinner',
            'Print it faster',
          ],
          right: 1,
          why: 'The weak plane of a printed part is between layers. Turn the part so the main load runs along layers instead of pulling them apart, and it can be much stronger.',
        },
      },
      { say: 'Threaded holes next. The hole is drilled smaller than the thread so there is metal to cut the thread into. That drill is the tap drill.' },
      { say: 'A good rule for metric threads: tap drill is the thread’s major diameter minus its pitch. You will see it in every shop’s drill chart.' },
      {
        solve: {
          title: 'Tap drill for an M10 thread',
          prompt: 'An M10 × 1.5 thread has a major diameter of 10 mm and a pitch of 1.5 mm. Using major diameter minus pitch, what tap drill size, in mm, is needed?',
          answer: 8.5,
          unit: 'mm',
          tolerance: 0.02,
          hints: [
            'M10 means 10 mm across. × 1.5 is the pitch, the distance between thread crests.',
            'Subtract the pitch from the major diameter: 10 − 1.5.',
          ],
          solution: 'Tap drill = major diameter − pitch = 10 − 1.5 = 8.5 mm. That is the standard tap drill for M10 × 1.5.',
          after: 'Eight and a half. On the drawing you write the thread; the shop picks the drill.',
        },
      },
      { say: 'Design around stock sizes. A part a hair over 50 mm wide may force the shop to cut it from a much bigger bar, and you pay for what is thrown away.' },
      { say: 'A machinist starts with a block bigger than your part and cuts the rest away. The more that is cut away, the more time and chips.' },
      { say: 'Also ask what the shop can do. Every shop has its own machines and limits, and the best drawing is made for the shop that will build it.' },
      {
        solve: {
          title: 'How much is cut away',
          prompt: 'A part is cut from a block 85 × 55 × 25 mm. The finished part has a volume of 50,000 mm³. What percent of the block is cut away? Answer to one decimal.',
          answer: 57.2,
          unit: '%',
          tolerance: 0.3,
          hints: [
            'Block volume is 85 × 55 × 25. Removed volume is block minus part.',
            'Block = 116,875 mm³. Removed = 66,875. Divide removed by block, times 100.',
          ],
          solution: 'Block volume = 85 × 55 × 25 = 116,875 mm³. Removed = 116,875 − 50,000 = 66,875 mm³. 66,875 ÷ 116,875 = 0.572, so 57.2 % is cut away.',
          after: 'More than half is chips. That is why shops like designs that fit the stock closely.',
        },
      },
      { pause: 'Questions? Ask about any file, any rule of thumb, or how a shop would see your part.' },
      {
        note: {
          prompt: 'Pick a part you might want made. Which process would you use, which file would you send, and which design rule matters most?',
          example: 'A flat phone stand: laser-cut aluminum, a DXF plus a PDF, and the bend radius is the rule I would check.',
        },
      },
      { say: 'Next case: before anything leaves the building, someone checks it. We look at design review, safety and your responsibility.' },
    ],
    recap: [
      'Send a PDF for the drawing, STEP for a 3D solid, DXF for a flat cut and STL for printing; STL has no units.',
      'Milling leaves rounded inside corners; printing is weak between layers, so orient the load.',
      'Tap drill for a metric thread is about its major diameter minus its pitch.',
      'Fit the part to stock sizes so less of the block becomes chips.',
    ],
    words: [
      { term: 'STEP', means: 'a neutral 3D file format that most CAD programs can open' },
      { term: 'DXF', means: 'a 2D drawing file used to cut flat shapes' },
      { term: 'STL', means: 'a mesh of triangles used for 3D printing, with no units' },
      { term: 'tap drill', means: 'the drill size made before cutting a thread' },
      { term: 'pitch', means: 'the distance from one thread crest to the next' },
    ],
    homework: {
      deed: 'Export your model in the right files and read them back',
      how: '1. Open a model you built in this class. 2. Export it as STEP, and as STL if it could be printed. 3. Open the STEP file in a second program or the same one, and check its size against your drawing. 4. Export the drawing to PDF. 5. Make a folder with the three files and a one-line note on which process you would use and why.',
      link: 'https://www.freecad.org',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr102-12',
    title: 'Design review, safety and responsibility',
    minutes: 14,
    goals: [
      'Check a drawing set against a short review checklist',
      'Explain why a drawing carries safety and legal weight',
      'Report a problem to a designer plainly and politely',
    ],
    steps: [
      {
        say: 'Case four: a coworker asks you to check a drawing set before release. A checker is a second pair of eyes, and a good one saves a great deal.',
        board: {
          title: 'Review and Responsibility',
          lines: [
            'The case: you check a coworker’s drawing set',
            'A checklist beats a glance',
            'Drawings carry safety and legal weight',
            'Say what is wrong, clearly and kindly',
          ],
        },
      },
      {
        say: 'Never check by feel. Work down a list, the same one every time.',
        board: {
          title: 'The checker’s list',
          lines: [
            'Title block: number, revision, material, units',
            'Views match; projection symbol present',
            'Every feature dimensioned once, none missing',
            'Tolerances and fits make sense together',
            'Parts list matches the assembly balloons',
          ],
        },
      },
      { say: 'Many companies require a second person to check before any release. The author reads what he meant; the checker reads what is actually on the sheet.' },
      { say: 'Start with the title block. A missing material or unit note is the easiest error to find and the costliest to miss.' },
      { say: 'Then read the views against each other, as you did in unit two. A line in one view with no partner in the others is a question for the designer.' },
      {
        check: {
          ask: 'The assembly drawing shows balloons 1 to 6, but the parts list has only five items. What is this?',
          replies: [
            'A normal gap; item 6 is a spare',
            'A mismatch: the list or the picture is wrong',
            'A printing error that can be ignored',
            'The parts list always has one fewer',
          ],
          right: 1,
          why: 'Every balloon must match a line in the parts list. Either a part is missing from the list, so it will not be ordered, or a balloon is extra. Flag it.',
        },
      },
      { say: 'Drawings carry legal and safety weight. If a bracket holds a shelf over people and fails, the drawing is part of the story.' },
      {
        say: 'This is why engineering has codes of conduct, and why some work is licensed.',
        board: {
          title: 'Responsibility',
          lines: [
            'Engineers’ codes put public safety first',
            'In the U.S., some work must be sealed by a licensed PE',
            'Check your state’s rules for what needs a seal',
            'Your name on a sheet means you stand behind it',
            'Raise a safety doubt; do not sit on it',
          ],
        },
      },
      { say: 'Ask what happens if it fails. A bracket for a desk lamp and a bracket for a lifting hook are different worlds, even with the same drawing skills.' },
      {
        check: {
          ask: 'You spot a possible error in a bracket that holds a heavy load over a walkway. The designer says it is probably fine. What do you do?',
          replies: [
            'Let it go; he is the designer',
            'Raise it in writing to the responsible engineer and hold the release',
            'Fix the drawing yourself and say nothing',
            'Wait to see whether it fails',
          ],
          right: 1,
          why: 'A doubt about safety is never dropped because someone is confident. Put it in writing to the engineer responsible and hold the release until it is answered.',
        },
      },
      { say: 'Another duty is ownership. Drawings made at work usually belong to your employer. Do not copy a company’s drawings or pass off others’ work as yours.' },
      {
        say: 'Say it kindly and exactly. A review note finds the place, the problem, why it matters and a fix.',
        board: {
          title: 'A good finding',
          lines: [
            'Where: sheet 2, the title block',
            'What: no revision letter',
            'Why it matters: the shop cannot tell the version',
            'Fix: add Rev A and the date',
          ],
        },
      },
      { say: 'A review is not a fight. The designer wants the same thing you do: a drawing that works. Let us check one for real.' },
      {
        lab: {
          title: 'Check one truss joint’s drawing',
          at: 1,
          intro: 'Come to the loaded truss. Jonah has the drawing set for one joint and wants a check before the team orders parts.',
          steps: [
            { do: 'Check the title block', see: 'The part name and material are there. The revision box is empty and no units are noted.' },
            {
              do: 'Compare balloons to the parts list',
              ask: 'The drawing shows 3 washer balloons, but the parts list says quantity 2 for washers. What do you do?',
              replies: [
                'Order 2; the list is the authority',
                'Flag it: one is wrong, and ask the designer',
                'Order 3 and say nothing',
              ],
              right: 1,
              why: 'The two disagree and neither is known to be right. Ordering either way risks a wrong count. Flag it and let the designer answer.',
            },
            { do: 'Check the bolt and hole sizes', see: 'The bolts are M12. The holes are Ø13, a standard close clearance hole for an M12 bolt.' },
            {
              do: 'Judge whether the set is ready',
              ask: 'Is the set ready to release?',
              replies: [
                'Yes, the bolts and holes are fine',
                'No: fix the revision box, the units and the washer count first',
                'Yes, an empty revision box is normal',
              ],
              right: 1,
              why: 'Good hole sizes do not rescue a sheet with no revision, no units and a count that disagrees. Those three go back to the designer first.',
            },
          ],
          record: 'In your own words: which of the three problems could have cost the most if nobody caught it?',
          after: 'Three findings, none of them dramatic, all of them expensive if missed. That is what a good checker does.',
        },
      },
      { pause: 'Questions? Ask about the checklist, the ethics, or how to tell someone their drawing is wrong.' },
      {
        code: {
          title: 'Write the review note',
          kind: 'write',
          prompt: 'Write a polite review note to Jonah, 45 to 130 words. List three findings: the revision box is empty, the units are not noted, and the washer count is 3 on the drawing but 2 in the parts list. Say the set is not ready to release.',
          starter: '',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Names the empty revision box', uses: 'revision' },
            { name: 'Names the missing units', uses: 'units' },
            { name: 'Names the washer count', uses: 'washer' },
            { name: 'Says it is not ready to release', uses: 'not ready|hold|before release|not yet' },
          ],
          hints: [
            'Number your three findings so Jonah can tick them off, and say where each one is.',
            'Finish by saying the set is not ready to release, and offer to look again after the fixes.',
          ],
          solution: 'Hi Jonah, thanks for the joint drawings. I found three things. 1. The revision box on the title block is empty. Please add Rev A and the date. 2. No units are noted anywhere on the sheet. Please add ALL DIMENSIONS IN MM. 3. The drawing shows 3 washers, but the parts list says 2. Which is right? The set is not ready to release until these are fixed. Happy to look again afterwards.',
          review: 'Look for three specific findings with their places, a kind tone, and a clear statement that the set is not ready.',
          after: 'Clear, kind and complete. Jonah can fix all three in ten minutes.',
        },
      },
      {
        note: {
          prompt: 'What would you check first on a drawing sheet you were handed, and why?',
          example: 'The title block: if the material, units and revision are missing, nothing else can be trusted.',
        },
      },
      { say: 'Unit four is yours: one real project, from plan to finish. You will use all of this. First step, choose the part.' },
    ],
    recap: [
      'Check with a list: title block, matching views, each feature once, sensible fits, and a parts list that matches the balloons.',
      'Drawings carry safety and legal weight; raise a safety doubt in writing and hold the release.',
      'In the U.S., some work must be sealed by a licensed engineer; check your state.',
      'A good finding says where, what, why it matters and the fix, kindly.',
    ],
    words: [
      { term: 'checker', means: 'the second person who reviews a drawing before release' },
      { term: 'parts list', means: 'a table of every numbered part, its quantity and material' },
      { term: 'balloon', means: 'a circled number on a drawing that points to a parts list item' },
      { term: 'PE', means: 'professional engineer: a licensed engineer who may seal drawings' },
      { term: 'release', means: 'to approve a drawing for use by the shop' },
    ],
    homework: {
      deed: 'Review a real drawing with the checklist and write the note',
      how: '1. Find a drawing: one of your own, or a free CAD library part with a drawing, or a classmate’s with permission. 2. Go down the checker’s list item by item. 3. Write every finding as where, what, why and fix. 4. Send or show it to the author, or keep it as a practice note. 5. Save the checklist with your ticks.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr102-13',
    title: 'Your project: choose a part and plan it',
    minutes: 12,
    goals: [
      'Choose a small real part and write what “done” means for it',
      'Plan the tools and the measurements',
      'Predict the part’s mass before measuring anything',
    ],
    steps: [
      {
        say: 'For the next four lessons you build one thing: a drawing set and 3D model of a small real part from your own life. Today you choose it and plan.',
        board: {
          title: 'Your Project',
          lines: [
            'One project, four sittings',
            'Measure a real part, model it, draw it',
            'Plan, do, check, show',
            'Today: choose the part and write the plan',
          ],
        },
      },
      {
        say: 'The part decides how the project goes. Choose well and it is easy and satisfying. Choose badly and you will fight it.',
        board: {
          title: 'Choose the part',
          lines: [
            'Small enough to hold in one hand',
            'One rigid piece: no moving parts',
            'A flat face plus two or more holes, or a step',
            'Mostly straight edges, few curves',
            'Yours to measure: a bracket, a clip, a drawer pull',
          ],
        },
      },
      { say: 'Skip threads, springs and curves, like a toy figure. Weigh it too: on a 1 g scale choose a part over 40 g, or borrow a 0.1 g scale.' },
      { say: 'Pick something that survives handling: nothing fragile, sharp or in use. You should be able to leave it on a table for a week.' },
      { say: 'Ask what the part does and what it is made of. Plastic is about 1.0 to 1.4 g per cm³, aluminum 2.70, steel 7.85. Its job picks the key sizes.' },
      { say: 'Choose a part with at least three sizes you can check twice. A few checkable numbers are better than one clever shape you cannot verify.' },
      { say: 'Tools. A digital caliper is inexpensive and reads to 0.01 mm. A ruler works, loosely. A kitchen scale gives grams, but many read only to 1 g.' },
      { say: 'For CAD, Onshape and FreeCAD are both free. Onshape’s free plan keeps documents public; FreeCAD stays on your computer. Either suits a practice part.' },
      {
        check: {
          ask: 'You want to confirm a hole position to within ±0.5 mm. By the rule of ten, how finely should your tool read?',
          replies: ['1 mm', '0.1 mm', '0.5 mm', '5 mm'],
          right: 1,
          why: 'A band of ±0.5 is 1.0 wide, and one tenth of that is 0.1. A caliper reading 0.01 qualifies. A ruler reading 1 mm does not.',
        },
      },
      {
        say: 'Now write what done means, before you start. Without it a project drifts, and you never know when to stop.',
        board: {
          title: 'Your done-list',
          lines: [
            'Model sizes within ±0.5 mm of the real part',
            'Model mass within 5% of the weighed mass',
            'A drawing set: three views, dimensions, title block',
            'Another person can read it without asking you',
            'Finished by the end of lesson sixteen',
          ],
        },
      },
      { say: 'Before touching the part, predict its mass. If the prediction and the scale disagree later, you have something to investigate, not a vague worry.' },
      {
        solve: {
          title: 'Predict the mass',
          prompt: 'A plastic tag is 40 mm long, 30 mm wide and 6 mm thick, with two Ø5 mm holes straight through. ABS plastic is about 1.04 g per cm³. What is its predicted mass in grams, to one decimal?',
          answer: 7.2,
          unit: 'g',
          tolerance: 0.1,
          hints: [
            'Block volume is 40 × 30 × 6. Subtract two cylinders: π × 2.5² × 6 each.',
            'Block 7,200 mm³. Holes 2 × 117.8 = 235.6. Left 6,964 mm³, which is 6.964 cm³. Multiply by 1.04.',
          ],
          solution: 'Block = 40 × 30 × 6 = 7,200 mm³. Two holes = 2 × π × 2.5² × 6 ≈ 235.6 mm³. Volume = 6,964 mm³ = 6.964 cm³. Mass = 6.964 × 1.04 ≈ 7.2 g.',
          after: 'Seven point two grams. Do the same for your part, then weigh it in lesson fifteen. A 7 g tag needs a scale that reads 0.1 g.',
        },
      },
      {
        say: 'Put four sittings on your calendar now, about half an hour each. A project with no dates drifts.',
        board: {
          title: 'The four sittings',
          lines: [
            '13: plan: part, tools, done-list, sketch',
            '14: do: measure it and build the model',
            '15: check: compare, fix, run the checklist',
            '16: finish: package it and say it well',
          ],
        },
      },
      {
        check: {
          ask: 'Which part is the best choice for this project?',
          replies: [
            'A toy figure with curved limbs',
            'A spring-loaded clip',
            'A part from a running car engine',
            'A small plastic bracket with two screw holes',
          ],
          right: 3,
          why: 'A rigid bracket with straight edges and round holes is easy to measure and model. Curves and springs are hard, and anything near a running engine is unsafe and not yours.',
        },
      },
      { pause: 'Questions? Tell me which part you are thinking about, and I will tell you what to watch for.' },
      {
        note: {
          prompt: 'List your part’s features, such as holes, steps and edges, and the measurement each one needs.',
          example: 'Two screw holes: diameter and distance from the left edge each. A step: its height. Overall length, width, thickness.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 55 to 150 words: the part you chose, the tools you will use to measure and to model, and what done means, including the mass check.',
          starter: '',
          tests: [
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Mentions mass or a scale', uses: 'mass|weigh|scale', flags: 'i' },
            { name: 'Names a measuring tool', uses: 'caliper|ruler|tape', flags: 'i' },
            { name: 'Names a CAD program', uses: 'CAD|Onshape|FreeCAD|Fusion|SolidWorks', flags: 'i' },
            { name: 'States a tolerance or a target', uses: 'toleranc|0\\.5|within|percent|%', flags: 'i' },
          ],
          hints: [
            'Name the part and what it does, in one sentence.',
            'Then say how you will measure it, how you will model it, and finish with the done-list: sizes within ±0.5 mm and mass within 5%.',
          ],
          solution: 'I will document the plastic bracket that holds my desk lamp to the shelf. It has two screw holes and one step. I will measure it with a digital caliper and weigh it on a kitchen scale, then model it in FreeCAD. The project is done when my model’s sizes are within 0.5 mm of the real part, its mass is within 5 percent of the weighed mass, and the drawing set has three views, dimensions and a title block that a stranger can read.',
          review: 'Look for a real part, named tools for measuring and modeling, and a done-list with numbers, including the mass check.',
          after: 'That is a plan with an end. You will know when you have finished.',
        },
      },
      { say: 'Next time you measure and model it for real. Bring your caliper, your scale and your sketch.' },
    ],
    recap: [
      'Choose a small, rigid part with flat faces and a few holes or a step, and one that is yours to measure.',
      'Write the done-list first: sizes within ±0.5 mm, mass within 5%, a readable drawing set.',
      'Use a tool about ten times finer than your tolerance; predict the mass before you weigh.',
      'Plan four short sittings and put them on the calendar.',
    ],
    words: [
      { term: 'done-list', means: 'a short list of tests that tell you the project is finished' },
      { term: 'caliper', means: 'a tool with jaws that measures lengths and diameters to 0.01 mm' },
      { term: 'prediction', means: 'a number worked out in advance, to compare with the real one' },
      { term: 'scope', means: 'how much a project includes, and what it leaves out' },
    ],
    homework: {
      deed: 'Pick your project part and write the plan',
      how: '1. Choose your part by the board’s rules. 2. Take two photos of it with a ruler beside it. 3. Sketch its three views with empty dimension lines. 4. List the tools you will use. 5. Write the done-list and your predicted mass. 6. Put the next three sittings on your calendar. Keep the photos and the page.',
      link: 'https://www.freecad.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr102-14',
    title: 'Your project: measure it and build the model',
    minutes: 14,
    goals: [
      'Measure a part carefully and record it so it can be modeled',
      'Turn hole and edge readings into centers and spacings',
      'Build the model with constraints and a sensible feature order',
    ],
    steps: [
      {
        say: 'Today you measure the part and model it. Measure on paper first, before you open CAD. A model built from guesses is a guess.',
        board: {
          title: 'Measure and Model',
          lines: [
            'Measure from datums, three times',
            'Edges and diameters become centers',
            'Model: sketch, constrain, extrude, features',
            'Save a version at each milestone',
          ],
        },
      },
      {
        say: 'Good measuring is a handful of habits. They cost seconds and save the whole day.',
        board: {
          title: 'Measuring well',
          lines: [
            'Zero the caliper with the jaws closed',
            'Measure each size three times, use the average',
            'Do not squeeze: soft plastic gives',
            'Pick a datum edge, measure from it',
            'Write the number and its unit at once',
          ],
        },
      },
      { say: 'Draw a rough sketch of the part with empty dimension lines, then fill them in. The sketch is your data sheet.' },
      { say: 'No caliper? A ruler reads to about half a millimeter. Say so on your sheet, and loosen your done-list to ±1 mm. Honest is better than pretending.' },
      { say: 'Take photos of the part with a ruler beside it. They are cheap insurance if you later forget a size.' },
      { say: 'Set the part flat on paper and trace around it first. That outline is a free check on your model later, and a handy sketch now.' },
      { say: 'Number each reading to match your sketch. Labeled data beats a pile of numbers, especially a day later.' },
      {
        lab: {
          title: 'Measure a stepped block',
          at: 0,
          intro: 'Come to the demonstration table. I have a stepped block and a caliper. Measure it the way you will measure your part.',
          steps: [
            { do: 'Close the jaws and read the display', see: 'It reads 0.02. You press the zero button, and now it reads 0.00.' },
            {
              do: 'Measure the block’s width three times',
              ask: 'The readings are 40.12, 40.08 and 40.10. Which value goes on your sheet?',
              replies: ['40.12', '40.10, the average', '40.08'],
              right: 1,
              why: 'The average of three readings is the best estimate, and the spread of 0.04 shows the measurement is repeatable. Do not pick the one you like.',
            },
            { do: 'Measure a hole with the inside jaws', see: 'The caliper reads 6.04 mm. A hole is rarely exactly its drill size, so you record what you read.' },
            {
              do: 'Measure the step height',
              ask: 'Why use the depth rod and not the jaws for the step?',
              replies: [
                'The rod reaches the bottom of a step the jaws cannot',
                'It is more attractive',
                'It never needs zeroing',
              ],
              right: 0,
              why: 'The rod slides out from the end of the caliper and touches the bottom of a step or hole. The jaws cannot reach it from the top.',
            },
          ],
          record: 'In your own words: why measure three times and use the average?',
          after: 'Zero it, measure three times, record at once. Do that on every size of your own part.',
        },
      },
      {
        say: 'A hole’s center is not something you can touch. You measure edges and diameters, then calculate.',
        board: {
          title: 'From edges to centers',
          lines: [
            'Center = edge to near side of hole + radius',
            'Spacing = outside span − one diameter',
            'Always write the arithmetic next to the reading',
            'Check by adding it back to the outside span',
          ],
        },
      },
      {
        solve: {
          title: 'Hole center from the edge',
          prompt: 'The hole’s near side is 12.0 mm from the left edge, and the hole is Ø5.0 mm. How far is the hole’s center from the left edge, in mm?',
          answer: 14.5,
          unit: 'mm',
          tolerance: 0.01,
          hints: [
            'The center is half a diameter beyond the near side of the hole.',
            'Radius = 5.0 ÷ 2 = 2.5. Add it to 12.0.',
          ],
          solution: 'Radius = 5.0 ÷ 2 = 2.5 mm. Center = 12.0 + 2.5 = 14.5 mm from the left edge.',
          after: 'Fourteen and a half. That is the number the model’s hole will be constrained to.',
        },
      },
      {
        solve: {
          title: 'Hole spacing from outside edges',
          prompt: 'Across two holes, from the outer side of the first to the outer side of the second, the caliper reads 40.0 mm. Both holes are Ø5.0 mm. What is the center-to-center spacing, in mm?',
          answer: 35,
          unit: 'mm',
          hints: [
            'The span includes half of each hole beyond the centers.',
            'Subtract one radius at each end, which is one diameter in all: 40.0 − 5.0.',
          ],
          solution: 'The span runs from the outer side of hole 1 to the outer side of hole 2, so it includes a radius at each end: 2.5 + 2.5 = 5.0. Spacing = 40.0 − 5.0 = 35 mm.',
          after: 'Thirty-five. Notice the spacing mattered more than either hole’s position on its own.',
        },
      },
      { say: 'Now the model. Follow the plan from unit two: outline first, constrain it, extrude, then holes, then fillets, saving a version as you go.' },
      {
        say: 'Order protects you. Big shape first, small details last.',
        board: {
          title: 'Model in this order',
          lines: [
            '1. Sketch the outline of the widest face',
            '2. Dimension every line; aim for fully constrained',
            '3. Extrude to the thickness',
            '4. Add holes, constrained to your datum edge',
            '5. Fillets and chamfers last; save a version',
          ],
        },
      },
      {
        check: {
          ask: 'Your caliper readings for the thickness are 5.98, 6.01 and 6.00. What do you model?',
          replies: [
            '5.98',
            '6.01',
            '6.00, the average',
            '7, to be safe',
          ],
          right: 2,
          why: 'The average, 5.997, rounds to 6.00. Measurement has a little noise, and you model the part, not the noise. Padding to 7 would make the model wrong.',
        },
      },
      {
        check: {
          ask: 'Your first extrude refuses to run. The sketch has a tiny gap at one corner. What is the fix?',
          replies: [
            'Close the sketch by joining the two ends, with a coincident constraint',
            'Extrude a bit more',
            'Change the units',
            'Delete the whole sketch and give up',
          ],
          right: 0,
          why: 'A sketch must be a closed loop to become a solid. A gap, even a tiny one, stops the extrude. Join the ends with a coincident constraint and try again.',
        },
      },
      { say: 'Save a named version at each milestone: outline done, holes done, finished. If you break something, you go back instead of starting over.' },
      { pause: 'Questions? Ask about any reading, any calculation, or any step of the model.' },
      {
        note: {
          prompt: 'Write your measurements list: each size, its three readings and the value you will model.',
          example: 'Width: 40.12, 40.08, 40.10, so model 40.10. Hole diameter: 6.04, 6.05, 6.03, so model 6.04.',
        },
      },
      { say: 'Your homework is the real thing: measure your part and build the first version of the model.' },
    ],
    recap: [
      'Zero the caliper, measure each size three times, use the average and write the unit at once.',
      'Hole center is the edge distance plus the radius; spacing is the outside span minus one diameter.',
      'Model the outline, constrain it, extrude, add holes, then fillets, saving versions as you go.',
      'Model the part, not the measurement noise: round the average sensibly.',
    ],
    words: [
      { term: 'zeroing', means: 'setting a caliper to read exactly 0 with the jaws closed' },
      { term: 'average', means: 'the sum of readings divided by how many there are' },
      { term: 'datum edge', means: 'the edge you measure everything from' },
      { term: 'depth rod', means: 'the thin rod on a caliper that measures steps and depths' },
      { term: 'milestone', means: 'a checkpoint at which you save a version' },
    ],
    homework: {
      deed: 'Measure your part and build the first model',
      how: '1. Zero your caliper or ruler. 2. Measure every size on your sketch three times and write them down. 3. Calculate hole centers and spacings with the arithmetic beside them. 4. Open your CAD program and build the outline, extrude, holes and fillets in order. 5. Save a version, and a screenshot of the model. Keep the measurements page.',
      link: 'https://learn.onshape.com',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr102-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Compare your model to the real part by mass and by a full-size printout',
      'Run a drawing checklist and fix the biggest problems first',
      'Test your drawing on a stranger',
    ],
    steps: [
      {
        say: 'The model is built. Now try to prove it wrong. Good engineers hunt for their own mistakes before anyone else does.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Does the model match the part?',
            'Does the drawing say what you mean?',
            'Fix big problems before small ones',
            'Test it on another person',
          ],
        },
      },
      {
        say: 'Three checks, each catching a different kind of mistake.',
        board: {
          title: 'Three checks',
          lines: [
            'Mass: model mass against weighed mass',
            'Fit: print the drawing at 100% and lay the part on it',
            'Read: hand the drawing to someone cold',
          ],
        },
      },
      { say: 'Start with mass. Give the CAD the real material, weigh the real part and compare them as a percent. A 1 g scale on a 7 g part is already 14% off.' },
      {
        say: 'Compare against the real part, not the model. The real part is the truth.',
        board: {
          title: 'Percent difference',
          lines: [
            'difference = (model − real) ÷ real × 100',
            'Within 5%: good',
            'Over 5%: look for the cause',
            'Causes: wrong material, missed hole or pocket, wrong size',
            'Fix the cause, never just the number',
          ],
        },
      },
      {
        solve: {
          title: 'How far off is the model?',
          prompt: 'Your model’s mass is 7.05 g. The real part weighs 7.4 g. What is the percent difference from the real mass, as a positive number to one decimal?',
          answer: 4.7,
          unit: '%',
          tolerance: 0.1,
          hints: [
            'Find the difference, 7.4 − 7.05, then divide by the real mass.',
            '0.35 ÷ 7.4 = 0.0473. Multiply by 100.',
          ],
          solution: 'Difference = 7.4 − 7.05 = 0.35 g. 0.35 ÷ 7.4 = 0.0473, so 4.7 %. That is just inside a 5 % target.',
          after: 'Four point seven percent: inside the line, but close. Worth a second look at the thickest dimension.',
        },
      },
      {
        check: {
          ask: 'A model weighs 7.2 g and the real part weighs 9.1 g. What is the best next step?',
          replies: [
            'Raise the CAD density until it reads 9.1',
            'Look for a missing feature, a wrong size or a different material',
            'Decide the scale is broken',
            'Accept it; masses never match',
          ],
          right: 1,
          why: 'A gap that large is not noise. Changing the density would hide the problem, not fix it. Check each size and feature, and what the part is really made of.',
        },
      },
      { say: 'Next, the printout test. Print the drawing at 100%, not “fit to page”, and lay the real part on its views. Edges and holes should line up.' },
      { say: 'The printer’s “fit to page” scaling is a classic trap. If a size does not measure as written, check the print scale before you blame the drawing.' },
      {
        solve: {
          title: 'What scale did the printer use?',
          prompt: 'You print a drawing, and a dimension that says 100 mm measures 92 mm on the paper with a ruler. What percent scale did the printer use?',
          answer: 92,
          unit: '%',
          hints: [
            'Printed length divided by real length gives the scale.',
            '92 ÷ 100 = 0.92.',
          ],
          solution: 'Printed ÷ drawn = 92 ÷ 100 = 0.92, so the printer scaled the page to 92 %. Print again at 100 %, or “actual size”.',
          after: 'Ninety-two percent. It was the printer, not the drawing.',
        },
      },
      {
        say: 'Now the drawing checklist. It is the same one a checker uses, aimed at your own sheet.',
        board: {
          title: 'Drawing checklist',
          lines: [
            'Title block: name, number, revision, material, units',
            'Projection symbol; three views lined up',
            'Every feature dimensioned once; none to hidden lines',
            'Hole notes: diameter, THRU or depth, count',
            'Datum edge clear; general tolerance noted',
          ],
        },
      },
      {
        check: {
          ask: 'You find a missing unit note, a hole dimensioned twice and a font slightly too small. Which do you fix first?',
          replies: [
            'The small font',
            'The missing units and the doubled hole dimension',
            'Whichever is easiest',
            'Only the font, because it is visible',
          ],
          right: 1,
          why: 'Fix what can make a part wrong first: missing units and conflicting sizes. Cosmetic problems come last.',
        },
      },
      { say: 'Then the stranger test. Hand a friend the drawing cold. Ask them to describe the part and read one size. Where they hesitate, the drawing is weak.' },
      { say: 'Do not defend the drawing. Write down every hesitation and fix it. You will not stand beside the shop when they read it, so confusion is your bug.' },
      { say: 'Make fixes one at a time and recheck after each. Then you know which change did what, and you can undo one that made things worse.' },
      { say: 'Keep a short log: what you checked, what you found, what you changed. It becomes your best material for the interview story next lesson.' },
      { pause: 'Questions? Tell me what your mass check found, or where the checklist caught you.' },
      {
        explain: {
          ask: 'Explain why you fix a mass mismatch by finding its cause, instead of adjusting the density.',
          look: ['cause', 'hide', 'material', 'feature'],
          model: 'Changing the density would make the numbers match without making the model right. A missing hole or a wrong size would still be there. Finding the cause fixes the real error, and it teaches you which mistakes you tend to make.',
        },
      },
      { say: 'Homework is the check itself, done for real on your own part. Next time you finish it and learn to show it.' },
    ],
    recap: [
      'Compare model mass with the weighed mass as a percent; within 5% is good, and a big gap needs a cause, not a tweak.',
      'Print the drawing at 100% and lay the real part on it; “fit to page” changes the scale.',
      'Fix what could make a part wrong first, then the cosmetic problems.',
      'A stranger’s hesitation shows where the drawing is unclear.',
    ],
    words: [
      { term: 'percent difference', means: 'the gap between two values as a share of the real one' },
      { term: 'overlay test', means: 'laying the real part on a 100% printout to compare' },
      { term: 'stranger test', means: 'giving a drawing to someone cold to see if they can read it' },
      { term: 'cause', means: 'the real reason behind a mismatch' },
    ],
    homework: {
      deed: 'Check your model and drawing three ways and fix what you find',
      how: '1. Weigh your part on a kitchen scale. Read your model’s mass for the same material. Work out the percent difference. 2. Print your drawing at 100% and lay the part on it. 3. Run the drawing checklist. 4. Give the sheet to a friend and ask them to describe the part. 5. Fix the biggest problems first. Keep your log of findings and fixes.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr102-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Package the project: drawing PDF, model file and a one-page summary',
      'Write a résumé line that is specific and true',
      'Tell the project as a short interview story and name what to learn next',
    ],
    steps: [
      {
        say: 'The work is done and checked. Work nobody can find or understand counts for little. Today you package it and learn to talk about it.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Package: drawing, model, summary',
            'A résumé line with a number',
            'A sixty-second story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Make a package someone can open in a minute. Fewer, cleaner files beat a pile.',
        board: {
          title: 'The package',
          lines: [
            'PDF: dimensioned drawing sheet, one or two pages',
            'Model file: STEP, plus your own CAD file',
            'One page: photo of the part, render, what you checked',
            'File names with a revision: BRACKET_RevA',
            'All in one folder you can send in one click',
          ],
        },
      },
      { say: 'Put a photo of the real part beside a screenshot of the model. A reader sees at once that they match. That picture does more than a paragraph.' },
      { say: 'Add a short readme line: what the files are, the date, the program and its version. Future you will not remember, and a reader never knew.' },
      { say: 'Keep private things out. Crop names, addresses and anything that belongs to an employer or school. Your own part is fine to share.' },
      {
        check: {
          ask: 'Which set of files is best to send a hiring manager?',
          replies: [
            'Only your own CAD file',
            'A PDF drawing, a STEP file and a one-page summary with photos',
            'Fifty screenshots in a zip',
            'A link to your whole computer',
          ],
          right: 1,
          why: 'A PDF opens anywhere, a STEP file opens in any CAD, and a one-page summary shows what you did and found. Fewer, clearer files get read.',
        },
      },
      {
        say: 'A résumé line is short, specific and true. Aim for an action, the thing, the tool and a result you measured.',
        board: {
          title: 'A résumé line',
          lines: [
            'Formula: action + what + tool + a measured result',
            'Modeled a plastic bracket in FreeCAD from caliper data',
            'Produced a dimensioned three-view drawing',
            'Model mass within 3% of the weighed part',
            'Claim only what you did, with numbers you measured',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Good at CAD and drawings',
            'Modeled and dimensioned a bracket in FreeCAD; mass matched the real part within 3%',
            'Responsible for engineering graphics',
            'Worked on a CAD project',
          ],
          right: 1,
          why: 'It names the action, the thing, the tool and a measured result. The others are vague claims anyone could write, and no one can check them.',
        },
      },
      { say: 'Interviews run on stories. A simple shape works: situation, task, action, result. End with a result someone can see or count.' },
      {
        say: 'Here is a sixty-second story built from your own project.',
        board: {
          title: 'Your sixty-second story',
          lines: [
            'Situation: I wanted to learn to document a real part',
            'Task: a drawing set a stranger could build from',
            'Action: measured, modeled, checked by mass and printout',
            'Result: mass within x%; a stranger read the drawing',
            'What I would do differently next time',
          ],
        },
      },
      { say: 'Mention a mistake you caught. “My first print was fit-to-page, so sizes were eight percent off” shows you check your work. Honest mistakes impress.' },
      { say: 'What next? Your drawing used the basics of ASME Y14.5. The full standard adds GD&T, which controls a part’s form, position and runout.' },
      {
        say: 'Here is where this road leads, depending on what interests you.',
        board: {
          title: 'What to learn next',
          lines: [
            'GD&T: position, flatness, perpendicularity',
            'Statics (ENGR 201): the forces your part carries',
            'Mechanics of Materials (ENGR 204): will it break?',
            'Make the part for real: 3D printing or sheet metal',
            'Optional: CAD user certifications vendors offer',
          ],
        },
      },
      {
        check: {
          ask: 'Which fact belongs in an interview story about this project?',
          replies: [
            'That the part was easy',
            'That your drawing is perfect',
            'A mistake you caught and what you changed',
            'A part you never actually made',
          ],
          right: 2,
          why: 'A real mistake and how you fixed it shows care and honesty. “Perfect” and “easy” sound untrue, and a part you did not make is not your project.',
        },
      },
      { pause: 'Questions? Ask about packaging, your résumé line or your story.' },
      {
        code: {
          title: 'Résumé line and story',
          kind: 'write',
          prompt: 'Write your résumé line on one line, then a blank line, then a story of 3 to 5 sentences: what you made, one mistake you caught, and the result. Use your own numbers, or realistic ones for practice. 60 to 180 words in all.',
          starter: '',
          tests: [
            { name: 'Between 60 and 180 words', words: [60, 180] },
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'Mentions mass', uses: 'mass', flags: 'i' },
            { name: 'Gives a measured result', uses: 'within|percent|%|mm', flags: 'i' },
            { name: 'Mentions a mistake or a fix', uses: 'mistake|fixed|caught|corrected|wrong', flags: 'i' },
          ],
          hints: [
            'Write the résumé line first: action, what, tool, a number. Then leave a blank line.',
            'In the story, say what you made, the one mistake you caught and what you did about it, and end with a measured result.',
          ],
          solution: 'Modeled and dimensioned a plastic bracket in FreeCAD from caliper data; model mass within 3% of the real part.\n\nI wanted to learn to document a real part, so I measured my desk-lamp bracket and built a drawing set from it. When I printed my first sheet, the sizes came out about eight percent small. I had printed it fit-to-page, and I fixed it by printing at 100 percent. My model mass ended within 3 percent of the weighed part, and a friend read the drawing without help.',
          review: 'Look for a résumé line with action, thing, tool and a number; then a short honest story with a caught mistake and a measured result.',
          after: 'Specific, honest and short. That is a project you can put in front of anyone.',
        },
      },
      {
        note: {
          prompt: 'Write the next skill you will learn and one small step toward it this week.',
          example: 'GD&T: read the free introduction to position tolerances and try it on my bracket.',
        },
      },
      { say: 'You started this class sketching a block on paper. You finish it with a real part, a real drawing and a story. That is what engineers do.' },
    ],
    recap: [
      'Package a PDF drawing, a STEP file and a one-page summary with a photo and a render beside each other.',
      'A résumé line is an action, the thing, the tool and a result you measured; claim only what you did.',
      'Tell the project as situation, task, action and result, including a mistake you caught.',
      'Next steps include GD&T, statics and mechanics of materials, and making the part for real.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work you can show others' },
      { term: 'GD&T', means: 'geometric dimensioning and tolerancing: control of form and position' },
      { term: 'résumé line', means: 'a one-line statement of something you did, with a result' },
      { term: 'STAR story', means: 'situation, task, action, result: a shape for interview answers' },
    ],
    homework: {
      deed: 'Package your project and write your résumé line and story',
      how: '1. Export the drawing to PDF and the model to STEP. 2. Make a one-page summary with a photo of the part beside a screenshot of the model, and the mass check result. 3. Put everything in one folder with revision names. 4. Write your résumé line and a sixty-second story. 5. Show the package to one real person and ask what was unclear. Keep the folder: it is your portfolio piece.',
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
  {
    ask: 'A part is 90 mm wide and 40 mm deep. You draw it at scale 1:2 with a 10 mm gap between the front and right views. How wide is the front-plus-right layout?',
    replies: ['65 mm', '75 mm', '140 mm', '100 mm'],
    right: 1,
    why: 'Front: 90 × 1/2 = 45. Right view is as wide as the depth: 40 × 1/2 = 20. Add the 10 mm gap: 45 + 10 + 20 = 75 mm. Forgetting the gap gives 65.',
  },
  {
    ask: 'Five holes are dimensioned as a chain, each step ±0.05 mm from the one before. At worst, how far can the last hole be from where the first step puts it?',
    replies: ['±0.05 mm', '±0.10 mm', '±0.25 mm', '±0.50 mm'],
    right: 2,
    why: 'In a chain every step adds its tolerance: 5 × 0.05 = 0.25 mm. Baseline dimensions from one datum would keep each hole to its own ±0.05.',
  },
  {
    ask: 'A hole is Ø16.00 to 16.04 mm and the shaft is Ø15.95 to 15.98 mm. What is the largest clearance?',
    replies: ['0.02 mm', '0.06 mm', '0.07 mm', '0.09 mm'],
    right: 3,
    why: 'Largest clearance is the largest hole minus the smallest shaft: 16.04 − 15.95 = 0.09. The smallest, 16.00 − 15.98, is 0.02.',
  },
  {
    ask: 'You model a 2-inch part in inches, and a colleague’s CAD reads the file as millimeters. How will the part look to him?',
    replies: [
      'About 25 times too small',
      'About 25 times too large',
      'The same size',
      'Mirrored left to right',
    ],
    right: 0,
    why: 'The 2 inches are read as 2 mm, but the part is really 50.8 mm. It looks about 25 times too small. Check units first when a size is wildly off.',
  },
  {
    ask: 'A shop is asked to quote a part, but the drawing has no material note. What should the shop do?',
    replies: [
      'Quote aluminum, the most common choice',
      'Quote the cheapest material to win the job',
      'Ask which material, then quote',
      'Return the drawing without a word',
    ],
    right: 2,
    why: 'Material changes the stock cost and the cutting time, so a guess can lose money. Shops ask first, in a short, clear email, and quote once they know.',
  },
  {
    ask: 'A machinist is found cutting parts to Rev B, though Rev C was released last week. What should happen first?',
    replies: [
      'Finish the batch, since it is half done',
      'Stop, check the parts against Rev C and report it',
      'Write a C on the Rev B sheet',
      'Do nothing; revisions rarely matter',
    ],
    right: 1,
    why: 'Parts built to an old revision may be wrong. Stop, check them against the current release, report it, and withdraw the old copies so it cannot happen again.',
  },
  {
    ask: 'You will 3D-print a hook. Which file does a slicer program usually take?',
    replies: [
      'A PDF of the drawing',
      'A DXF of the flat outline',
      'A native file that only your CAD opens',
      'An STL mesh of the 3D model',
    ],
    right: 3,
    why: 'Slicers read a mesh file such as STL. It carries no units, so check the size on screen before printing.',
  },
  {
    ask: 'Which résumé line best describes a small drawing project?',
    replies: [
      'Modeled and dimensioned a bracket in FreeCAD; model mass within 3% of the real part',
      'Good at CAD',
      'Expert in engineering drawing',
      'Worked on drawings',
    ],
    right: 0,
    why: 'It names the action, the thing, the tool and a measured result. The others are vague claims with nothing to check.',
  },
  {
    ask: 'You think a drawing for a load-bearing bracket has an error. The designer says it is probably fine. What is the best response?',
    replies: [
      'Say nothing; he is the designer',
      'Quietly change the drawing yourself',
      'Raise it in writing to the responsible engineer and ask to hold the release',
      'Wait to see whether the bracket fails',
    ],
    right: 2,
    why: 'A safety doubt is put in writing to the engineer responsible, and the release is held until it is answered. Changing it quietly or staying silent is the wrong way round.',
  },
  {
    ask: 'Your model of a part has a mass of 6.0 g, but the real part weighs 8.1 g. What is the best response?',
    replies: [
      'Raise the CAD density until it reads 8.1',
      'Look for a missing feature, a wrong size or a different material',
      'Accept it; masses never match',
      'Delete the model and start again',
    ],
    right: 1,
    why: 'A gap of that size is not noise. Adjusting density hides the problem. Check each size and feature, and what the part is made of, to find the real cause.',
  },
];
