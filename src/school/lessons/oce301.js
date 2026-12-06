// OCE 301 — Hydrostatics & Ship Stability. Professor Yusuf Tarhan, the Wing &
// Wave Room, in the Survey Hall. Sixteen lessons in four units and the final test;
// the shape is written at the top of ./index.js. One running hull — a box barge, 30 m long,
// 12 m wide, drawing 3 m in seawater — carries the numbers of unit 1 and returns later.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'oce301-1',
    title: 'Buoyancy, displacement and hull geometry',
    minutes: 12,
    goals: [
      'Compute a hull’s displaced volume, displacement and draft',
      'Use tonnes per centimeter immersion to predict sinkage',
      'Locate the center of buoyancy and state the condition for floating',
    ],
    steps: [
      {
        say: "Welcome to Hydrostatics. A steel ship weighs thousands of tonnes and floats. In this class you will prove that on paper, then prove she stays upright.",
        board: {
          title: 'Why anything floats',
          lines: [
            'Buoyancy = weight of the water displaced',
            'A ship floats when buoyancy = her weight',
            'And the two forces act on one vertical line',
            'Displacement Δ = ρ × ∇  (density × volume)',
          ],
        },
      },
      { say: "Archimedes found it: a body in water is pushed up by the weight of the water it moves aside. A ship sinks until she displaces her own weight." },
      {
        say: "Meet our barge: a plain box, 30 m long, 12 m wide, floating at a draft of 3 m in seawater. Copy the numbers; we use them all week.",
        board: {
          title: 'The box barge, in seawater',
          lines: [
            'L = 30 m,  B = 12 m,  draft T = 3 m',
            'Volume ∇ = L × B × T = 30 × 12 × 3 = 1,080 m³',
            'Seawater ρ = 1.025 t/m³ (fresh water: 1.000)',
            'Displacement Δ = 1.025 × 1,080 = 1,107 tonnes',
          ],
        },
      },
      { say: "Naval architects say tonnes of displacement, a mass. As a force it is Δ times g: 1,107 × 9.81 is about 10,860 kilonewtons, pushing up under the barge." },
      { say: "Draft is how deep the keel sits below the waterline. Freeboard is the height of the deck above water. Both change with load and with the water." },
      {
        check: {
          ask: 'The loaded barge motors from the sea into a river of fresh water. Its mass is the same. What happens to its draft?',
          replies: ['It stays the same, since the mass is the same', 'It decreases, since fresh water is lighter', 'It increases, since fresh water is less dense', 'It cannot be told without the length'],
          right: 2,
          why: 'Same weight means the same buoyant force, so it must displace the same mass of water. Fresh water is less dense, so it needs more volume: the barge sinks deeper.',
        },
      },
      {
        say: "Real hulls are not boxes, so we describe them with coefficients. The block coefficient says how full the hull is compared with the box around it.",
        board: {
          title: 'Hull coefficients',
          lines: [
            'Block coefficient  Cb = ∇ / (L × B × T)',
            'Waterplane coefficient  Cwp = Aw / (L × B)',
            'Box barge: Cb = 1, and Aw = L × B = 360 m²',
            'Full tanker: Cb about 0.8 or more; a fast ferry nearer 0.5',
          ],
        },
      },
      { say: "Next, where the buoyancy acts. It acts through the center of buoyancy B, the centroid of the underwater shape. Height above the keel is KB." },
      { say: "For our box the underwater shape is a rectangle, so its centroid is halfway down: KB = 3 ÷ 2 = 1.5 m. Weight acts at G, the center of gravity." },
      { say: "Two traps for beginners: confusing mass with force, and forgetting density. Write ρ beside ∇ every time. Check units: m³ × t/m³ gives tonnes." },
      { say: "Dana pins one rule above the tank: draw the waterline first. Every hydrostatics problem starts from where the water meets the hull." },
      {
        lab: {
          title: 'Float a model and read the draft',
          at: 2,
          intro: "Come over to the wave tank. Dana has a plain box model, 0.60 m by 0.20 m, to float in the tank's fresh water. We will predict its draft first.",
          steps: [
            { do: 'Float the bare model, mass 3.6 kg', see: 'The model settles with its waterline 30 mm above the keel. That is ∇ = 3.6 kg ÷ 1,000 kg/m³ = 0.0036 m³ over an area of 0.12 m².' },
            { do: 'Predict the draft with 1.2 kg added', ask: 'Total mass 4.8 kg, area 0.12 m². What will the draft be in fresh water?', replies: ['40 mm', '36 mm', '48 mm'], right: 0, why: 'Volume = 4.8 ÷ 1,000 = 0.0048 m³, and draft = 0.0048 ÷ 0.12 = 0.040 m = 40 mm. Draft grows linearly with load for a box.' },
            { do: 'Drop in the 1.2 kg of lead', see: 'The waterline climbs to 40 mm, just as predicted. A box hull has constant waterplane area, so each kilogram sinks it by the same amount.' },
            { do: 'Stir salt in until density is 1.025', see: 'The model rises about a millimeter, to roughly 39 mm. Denser water gives the same buoyant force from less volume.' },
          ],
          record: 'In your own words: why does the same ship sit lower in a river than in the sea?',
          after: "That is the Plimsoll idea, too: ships carry a mark for fresh water and for saltwater, because they float at different drafts.",
        },
      },
      {
        say: "Now a fast way to predict sinkage. Tonnes per centimeter immersion, TPC, is how many tonnes sink the ship by one centimeter.",
        board: {
          title: 'TPC: tonnes per centimeter',
          lines: [
            'TPC = ρ × Aw / 100   (Aw in m², ρ in t/m³)',
            'Barge: 1.025 × 360 / 100 = 3.69 t per cm',
            'Sinkage (cm) = added mass (t) ÷ TPC',
            'Valid for small changes where the sides are vertical',
          ],
        },
      },
      { say: "TPC works because a thin slice at the waterline has a fixed area. For a hull with flared sides it changes with draft, so read it from her tables." },
      {
        check: {
          ask: 'A ship has TPC 20 tonnes per centimeter. She discharges 300 tonnes of cargo. How does her draft change?',
          replies: ['It rises 15 cm', 'It rises 6 cm', 'It drops 15 cm', 'It rises 1.5 cm'],
          right: 0,
          why: 'Removing weight raises her. 300 t ÷ 20 t/cm = 15 cm. Add for loading, subtract for discharge; the units always check this one.',
        },
      },
      {
        solve: {
          title: 'Sinkage of the barge',
          prompt: 'Our barge has TPC 3.69 t/cm. A crane lowers a 55.35-tonne load onto the deck, centered. By how many centimeters does the barge sink?',
          answer: 15,
          unit: 'cm',
          hints: [
            'Sinkage in cm is added mass divided by TPC.',
            '55.35 ÷ 3.69. Notice that 3.69 × 15 is 55.35.',
          ],
          solution: 'Sinkage = 55.35 t ÷ 3.69 t/cm = 15 cm. New draft = 3.00 + 0.15 = 3.15 m. As a check, the added volume is 55.35 ÷ 1.025 = 54 m³, and 54 ÷ 360 m² = 0.15 m.',
          after: "Fifteen centimeters. That is why a ship loads with her draft marks in sight: the marks are a scale.",
        },
      },
      {
        note: {
          prompt: "In your words: what two conditions must be true for a floating body to be in balance?",
          example: 'Buoyancy equals weight, and the lines of action are the same: B directly below or above G.',
        },
      },
      { pause: "Any questions? Everything this term stands on three symbols: Δ for weight, G for where it acts, B for where it is held up." },
      { say: "Next lesson we ask the real question. A ship floats. But when she leans, does the water push her back upright, or push her over?" },
    ],
    recap: [
      'A floating body displaces its own weight of water: Δ = ρ × ∇, with seawater about 1.025 t/m³ and fresh water 1.000.',
      'A box hull has Cb = 1; real hulls have a block coefficient below 1, measuring fullness.',
      'TPC = ρ × Aw ÷ 100, and sinkage in centimeters is added tonnes divided by TPC.',
      'Buoyancy acts at B, the centroid of the underwater volume; weight acts at G. They must align for balance.',
    ],
    words: [
      { term: 'displacement', means: 'The mass of water a floating ship pushes aside, equal to her weight.' },
      { term: 'draft', means: 'The depth from waterline to the keel.' },
      { term: 'freeboard', means: 'The height of the deck above the waterline.' },
      { term: 'block coefficient', means: 'Underwater volume divided by length × beam × draft.' },
      { term: 'center of buoyancy', means: 'The centroid of the underwater volume, where buoyancy acts.' },
      { term: 'TPC', means: 'Tonnes needed to sink a ship by one centimeter.' },
    ],
    homework: {
      deed: 'Float a container and compare its draft to your prediction',
      how: 'Find a straight-sided plastic box. Measure its length and width, and predict its draft for loads of 0.5 and 1.0 kg of water bottles using draft = mass ÷ (1,000 × area). Float it in a sink or tub, load it, and measure the draft with a ruler. Compare.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'oce301-2',
    title: 'Metacentric height and initial stability',
    minutes: 13,
    goals: [
      'Compute BM, KM and GM for a box-shaped hull',
      'Use the sign of GM to judge whether a vessel is stable at small angles',
      'Find GM from an inclining experiment',
    ],
    steps: [
      {
        say: "Floating is easy. Floating upright is hard. A ship that leans must be pushed back, and the number that says how hard is the metacentric height, GM.",
        board: {
          title: 'Will she come back?',
          lines: [
            'When a ship heels, the center of buoyancy B moves',
            'M, the metacenter, is where the new buoyancy line crosses',
            'GM = KM − KG',
            'GM > 0: stable.   GM < 0: she falls further over',
          ],
        },
      },
      { say: "Heel the barge a few degrees. A wedge of hull goes under on one side and comes out on the other, so B slides toward the low side." },
      { say: "Draw the new buoyancy line straight up from B. It crosses the centerline at M, the metacenter. At small angles M stays put, like a pivot above G." },
      {
        say: "If G is below M, the buoyancy force acts to one side of G and rolls the barge back. Here is the arithmetic. Copy it.",
        board: {
          title: 'The metacentric height',
          lines: [
            'KM = KB + BM',
            'BM = I / ∇   (I: waterplane second moment about centerline)',
            'Rectangle: I = L × B³ / 12,  so box BM = B² / (12T)',
            'GM = KM − KG',
          ],
        },
      },
      {
        say: "Put numbers on the barge. The waterplane is a rectangle, 30 by 12. Then take G at 4.5 meters above the keel, as it is when she is loaded.",
        board: {
          title: 'Barge: 30 × 12 × 3, KG = 4.5 m',
          lines: [
            'KB = 3 / 2 = 1.5 m',
            'I = 30 × 12³ / 12 = 4,320 m⁴,   ∇ = 1,080 m³',
            'BM = 4,320 / 1,080 = 4.0 m,   KM = 1.5 + 4.0 = 5.5 m',
            'GM = 5.5 − 4.5 = 1.0 m   → stable',
          ],
        },
      },
      { say: "Units help: I is in m⁴ and the volume ∇ in m³, so BM = I ÷ ∇ comes out in meters. If your BM is not a length, something is wrong." },
      { say: "Stability is three heights: KB, BM and KG. Two come from the hull's shape and draft; the third comes from how she is loaded. Keep them in mind." },
      {
        check: {
          ask: 'The same barge is loaded with cargo stacked high, so KG becomes 6.0 m. KM is still 5.5 m. What is the result?',
          replies: ['GM = +0.5 m, stable', 'GM = −0.5 m, unstable', 'GM = +11.5 m, very stable', 'GM = 0, neutral'],
          right: 1,
          why: 'GM = KM − KG = 5.5 − 6.0 = −0.5 m. Negative means G is above M, and she heels over to an angle of loll, or capsizes. Same hull, bad loading.',
        },
      },
      { say: "That is the lesson of high stowage. The hull did not change; the weight went up. Raising G always lowers GM, and many casualties start there." },
      {
        say: "How strong is the push back? At small angles the righting arm is GZ = GM × sin φ, and the righting moment is Δ times g times GZ.",
        board: {
          title: 'Small-angle righting',
          lines: [
            'GZ ≈ GM × sin φ',
            'Righting moment = Δ × g × GZ',
            'Bigger GM: a stiff ship, quick to return, harsh rolling',
            'Small GM: a tender ship, slow rolls, little margin',
          ],
        },
      },
      { say: "A bigger GM is not simply better. A stiff ship snaps back fast and rolls briskly, which tires crew and shifts cargo. Aim for enough, not the most." },
      { say: "Notice BM grows with the beam squared. Widen a hull and she gets stable fast. That is why a catamaran is hard to tip while a narrow canoe is touchy." },
      {
        say: "How do you find KG on a finished ship? You cannot weigh every pipe. Shift a known weight across the deck and watch her heel: an inclining experiment.",
        board: {
          title: 'The inclining experiment',
          lines: [
            'Move weight w sideways by distance d',
            'A long pendulum shows tan φ = deflection / length',
            'GM = w × d / (Δ × tan φ)',
            'Then KG = KM − GM',
          ],
        },
      },
      {
        lab: {
          title: 'Incline a model hull',
          at: 2,
          intro: "Back to the wave tank. Dana has rigged her 0.60 by 0.20 m box model with a plumb line one meter long and a small weight to slide across the deck.",
          steps: [
            { do: 'Ballast the model to 10 kg total', see: 'The model floats level, drawing about 83 mm. The plumb line hangs straight down over the zero mark on the scale. The displacement is Δ = 10 kg.' },
            { do: 'Slide the 0.05 kg weight 0.30 m across', see: 'The model leans and the plumb bob swings 75 mm along the scale. The pendulum is 1.00 m long, so tan φ = 0.075, about 4.3 degrees.' },
            { do: 'Work out GM from the readings', ask: 'Heeling moment = 0.05 × 0.30 = 0.015 kg·m. With Δ = 10 kg and tan φ = 0.075, what is GM?', replies: ['0.020 m', '0.20 m', '0.0020 m'], right: 0, why: 'GM = w d ÷ (Δ tan φ) = 0.015 ÷ (10 × 0.075) = 0.020 m, or 20 mm. A small model has a small GM; the angle stays small, so the formula holds.' },
            { do: 'Lift 2 kg of the ballast 2 cm higher', see: 'The same weight shift now swings the bob farther, about 94 mm. Raising G cut GM to about 0.016 m, so she leans more for the same push.' },
          ],
          record: 'In your own words: why is a long pendulum and a small heel angle used in an inclining experiment?',
          after: "That is how the real thing is done. Shipyards incline every new vessel to learn her true KG.",
        },
      },
      {
        check: {
          ask: 'A 2,000-tonne ship shifts a 10-tonne weight 8 m across and heels with tan φ = 0.02. What is GM?',
          replies: ['0.2 m', '0.5 m', '4.0 m', '2.0 m'],
          right: 3,
          why: 'GM = w d ÷ (Δ tan φ) = (10 × 8) ÷ (2,000 × 0.02) = 80 ÷ 40 = 2.0 m.',
        },
      },
      {
        solve: {
          title: 'GM of a new barge',
          prompt: 'A box barge is 40 m long and 10 m wide and floats at a draft of 2 m. Its KG is 3.5 m above the keel. What is its GM in meters? (BM = B² ÷ (12T) for a box.)',
          answer: 1.667,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'KB = T ÷ 2 = 1.0 m. BM = 10² ÷ (12 × 2) = 100 ÷ 24.',
            'BM = 4.167 m, so KM = 5.167 m. Then subtract KG.',
          ],
          solution: 'KB = 2 ÷ 2 = 1.0 m. BM = B² ÷ (12T) = 100 ÷ 24 = 4.167 m. KM = 1.0 + 4.167 = 5.167 m. GM = KM − KG = 5.167 − 3.5 = 1.667 m, which is positive and stable.',
          after: "A healthy GM. Notice the length never entered BM: for a box, stability depends on the beam and the draft alone.",
        },
      },
      { pause: "Questions? GM is the number every stability booklet on every ship starts with, so take your time with it." },
      {
        explain: {
          ask: "In your own words: what is the metacenter, and why does a negative GM make a ship fall over?",
          look: ['metacenter', 'G', 'above', 'buoyancy', 'heel', 'moment'],
          model: "When a ship heels, B shifts and the new buoyancy line crosses the centerline at M. If G is above M, the buoyant force acts on the wrong side of G and pushes her further over.",
        },
      },
    ],
    recap: [
      'GM = KM − KG, and KM = KB + BM, where BM = I ÷ ∇ and a rectangular waterplane has I = L B³ ÷ 12.',
      'For a box hull, KB = T ÷ 2 and BM = B² ÷ (12T). Beam matters most for stability.',
      'Positive GM is stable at small angles; negative GM means she heels away from upright. Raising G lowers GM.',
      'An inclining experiment finds GM = w d ÷ (Δ tan φ), and so KG = KM − GM.',
    ],
    words: [
      { term: 'metacenter', means: 'The point where the buoyancy line crosses the centerline after a small heel.' },
      { term: 'metacentric height', means: 'GM, the distance from G up to M.' },
      { term: 'righting arm', means: 'GZ, the horizontal distance that makes the righting moment.' },
      { term: 'angle of loll', means: 'The angle at which a ship with negative GM comes to rest.' },
      { term: 'inclining experiment', means: 'Shifting a known weight to measure heel and find GM.' },
      { term: 'KG', means: 'Height of the center of gravity above the keel.' },
    ],
    homework: {
      deed: 'Test heel with a weight high and low on a floating box',
      how: 'Float a plastic box in a tub. Set a coin or small weight low on the center and tilt the box by hand, releasing it. Then tape the same weight high on a stick and repeat. Compare how quickly the box rights itself. Write two sentences about why.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'oce301-3',
    title: 'Large-angle stability and righting curves',
    minutes: 13,
    goals: [
      'Read a righting-arm curve: maximum, range and angle of vanishing stability',
      'Compute GZ for a wall-sided hull at a given angle',
      'Estimate the area under a curve and compare it with stability criteria',
    ],
    steps: [
      {
        say: "GM only describes the first few degrees. In a storm a ship rolls twenty or thirty degrees. For that, we use the whole righting curve.",
        board: {
          title: 'The righting-arm curve',
          lines: [
            'GZ plotted against heel angle φ',
            'Slope at the origin is GM',
            'Peak: the largest righting arm and the angle it occurs',
            'Range: from 0 to the angle where GZ reaches zero',
          ],
        },
      },
      { say: "GZ is the horizontal distance between the line of weight through G and the line of buoyancy through B. Times Δ g, it is the righting moment." },
      { say: "For a hull with vertical sides, there is a tidy formula. It works as long as the deck edge is not yet in the water and the bilge is not yet out of it." },
      {
        say: "Here it is, with the barge's numbers worked at 10 degrees. Copy it, and try the arithmetic on your calculator.",
        board: {
          title: 'Wall-sided formula, barge at 10°',
          lines: [
            'GZ = sin φ × ( GM + ½ BM tan²φ )',
            'GM = 1.0 m,  BM = 4.0 m',
            'sin 10° = 0.1736,  tan²10° = 0.0311',
            'GZ = 0.1736 × (1.0 + 2.0 × 0.0311) = 0.184 m',
          ],
        },
      },
      { say: "Compare with the small-angle rule: GM sin 10° = 0.174 m. The wall-sided result is slightly bigger, because B keeps moving outward as she heels." },
      {
        check: {
          ask: 'A box barge 12 m wide has a freeboard of 1.5 m. Deck-edge immersion occurs at tan φ = 2 × freeboard ÷ B. At about what angle?',
          replies: ['About 7 degrees', 'About 14 degrees', 'About 26 degrees', 'About 37 degrees'],
          right: 1,
          why: 'tan φ = 2(1.5) ÷ 12 = 0.25, so φ = 14 degrees. The wall-sided formula is good only up to there. After that, the deck edge is under and the curve changes.',
        },
      },
      { say: "Freeboard matters. Once the deck edge is under, the waterplane stops growing and the righting arm flattens, then falls. Low sides run out sooner." },
      {
        say: "For a real ship, designers compute the full curve on a computer and tabulate it. Here is a ship's curve as heel angle and GZ. Copy it.",
        board: {
          title: 'A ship’s GZ curve (meters)',
          lines: [
            'φ:    0     10    20    30    40    50    60    70',
            'GZ:   0    0.18  0.40  0.55  0.50  0.35  0.15  −0.05',
            'Max GZ 0.55 m at 30°',
            'GZ crosses zero near 67.5° (vanishing stability)',
          ],
        },
      },
      { say: "Check the start: 0.18 m at 10 degrees (0.1745 rad) is a slope near 1.03, so her GM is about 1 meter. The curve begins at last lesson's number." },
      { say: "Wind, waves, turns and tows all push a ship over. That is why we want margin in angle, in peak and in area, and not only a positive GM." },
      {
        check: {
          ask: 'A ship’s GZ is positive from 0 to 62 degrees, peaks at 0.4 m at 35 degrees, and is negative beyond 62. What is her range of stability?',
          replies: ['35 degrees', '0.4 degrees', '62 degrees', '97 degrees'],
          right: 2,
          why: 'The range of stability runs from upright to the angle of vanishing stability, where GZ reaches zero: 62 degrees. The peak angle (35) is not the range.',
        },
      },
      { say: "A curve is drawn for one displacement and one KG. Change the load and the curve changes, so every loading case needs its own check." },
      {
        lab: {
          title: 'Heel a model and read GZ',
          at: 2,
          intro: "Back at the tank. Dana's 1:10 model sits on a tilting rig with a spring scale that reads the righting arm directly, in millimeters.",
          steps: [
            { do: 'Heel the model to 10 degrees', see: 'The scale reads 18 mm of righting arm. This matches the full-size 0.18 m, scaled down by ten.' },
            { do: 'Heel it to 30 degrees', see: 'The reading is 55 mm. The model pushes back hardest here, so this is near the peak of the curve.' },
            { do: 'Heel it to 50 degrees, then 70', see: 'At 50 degrees the reading falls to 35 mm. At 70 degrees it is −5 mm: the scale pushes the model further over instead of back.' },
            { do: 'Release the model at 70 degrees', ask: 'What does the model do when let go at 70 degrees?', replies: ['Returns upright', 'Capsizes', 'Stays at 70 degrees'], right: 1, why: 'GZ is negative beyond the angle of vanishing stability, so the moment pushes her over, not back. She capsizes.' },
          ],
          record: 'Write what the curve told you about a ship in a storm: where she is stiff, and where she runs out of margin.',
          after: "That is a real stability curve. Reading it tells you how far a wave or a gust can push a ship and still not win.",
        },
      },
      {
        say: "The area under the curve is energy: the work a wave or a gust must do to heel her. Regulators set minimum areas. Copy the main criteria.",
        board: {
          title: 'IMO intact criteria (general ships)',
          lines: [
            'Area 0–30° at least 0.055 m·rad',
            'Area 0–40° at least 0.090 m·rad; 30–40° at least 0.030',
            'GZ at least 0.20 m at 30° or more',
            'Max GZ at 25° or more; initial GM at least 0.15 m',
          ],
        },
      },
      { say: "These come from the IMO's intact stability code. Some vessel types have their own rules and numbers, so check the one that applies." },
      {
        solve: {
          title: 'Area under the ship’s curve',
          prompt: 'Use the ship’s GZ values: 0, 0.18, 0.40 and 0.55 m at 0, 10, 20 and 30 degrees. Estimate the area under the curve from 0 to 30 degrees with the trapezoid rule, in m·rad. (10° = 0.1745 rad.)',
          answer: 0.149,
          tolerance: 0.002,
          unit: 'm·rad',
          hints: [
            'Trapezoid rule: step × (first ÷ 2 + middle values + last ÷ 2).',
            '0.1745 × (0 + 0.18 + 0.40 + 0.275) = 0.1745 × 0.855.',
          ],
          solution: 'Area ≈ 0.1745 × (0 ÷ 2 + 0.18 + 0.40 + 0.55 ÷ 2) = 0.1745 × 0.855 = 0.149 m·rad. That is well over the 0.055 m·rad minimum.',
          after: "About 0.149, nearly three times the minimum. With max GZ 0.55 m at 30 degrees, this ship passes the general criteria.",
        },
      },
      { pause: "Any questions? Next lesson the curve gets worse: weights shift, tanks slosh, and compartments flood." },
      {
        note: {
          prompt: "In your words: what would make a righting curve shrink: name two things and say why.",
          example: 'Raising G lowers every GZ value. Low freeboard or open doors that flood early cut the curve off sooner.',
        },
      },
    ],
    recap: [
      'GZ against heel angle is the righting curve: its slope at the start is GM, and it ends at the angle of vanishing stability.',
      'For a wall-sided hull, GZ = sin φ (GM + ½ BM tan²φ) until the deck edge goes under.',
      'The area under the curve is the energy a heeling force must supply, so area is a safety margin.',
      'The IMO general criteria set minimum areas, a minimum GZ at 30°, a maximum at 25° or more, and GM at least 0.15 m.',
    ],
    words: [
      { term: 'righting curve', means: 'A plot of the righting arm GZ against the heel angle.' },
      { term: 'range of stability', means: 'The heel angles from upright to the point where GZ is zero.' },
      { term: 'angle of vanishing stability', means: 'The heel angle where GZ returns to zero.' },
      { term: 'deck-edge immersion', means: 'The heel at which the deck edge touches the water.' },
      { term: 'dynamic stability', means: 'The area under the righting curve, the energy to heel her.' },
      { term: 'wall-sided', means: 'A hull with vertical sides at the waterline.' },
    ],
    homework: {
      deed: 'Draw a GZ curve from the table and mark its features',
      how: 'On graph paper, plot the ship’s GZ values (0, 0.18, 0.40, 0.55, 0.50, 0.35, 0.15, −0.05 at 0 to 70 degrees in tens). Join the points, mark the peak and the angle of vanishing stability, and compute the area from 0 to 40 degrees with the trapezoid rule.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'oce301-4',
    title: 'Damage, flooding and loading a vessel',
    minutes: 14,
    goals: [
      'Find the new KG after loading, unloading or shifting weights',
      'Estimate the free-surface loss of GM from a slack tank',
      'Estimate sinkage after a compartment floods',
    ],
    steps: [
      {
        say: "A ship is a living load: cargo goes on, fuel burns off, tanks slosh, and sometimes the sea gets in. Today we check stability through each of those.",
        board: {
          title: 'Three ways stability is lost',
          lines: [
            'Weights added, removed or moved: G shifts',
            'Free liquid in tanks: GM is reduced',
            'Flooding: buoyancy is lost and the ship sinks',
            'Check each before sailing',
          ],
        },
      },
      { say: "Start with weights. A new center of gravity is the weighted average of heights: sum weight times height, then divide by the total weight." },
      {
        say: "Example: a ship of 2,000 tonnes has KG 6.0 m. She loads 200 tonnes of cargo with its own center at 10.0 m. Copy the sum.",
        board: {
          title: 'Loading a weight',
          lines: [
            'Moments: 2,000 × 6.0 = 12,000;  200 × 10.0 = 2,000',
            'New Δ = 2,200 t,   total moment = 14,000 t·m',
            'New KG = 14,000 / 2,200 = 6.36 m',
            'GM falls by about 0.36 m (KM roughly unchanged)',
          ],
        },
      },
      { say: "Loose cargo shifts. A weight moved sideways heels her, and a weight moved up costs GM. That is why lashing matters as much as the arithmetic." },
      {
        check: {
          ask: 'A 2,000-tonne ship moves a 100-tonne weight straight up 5 meters. How far does her KG rise?',
          replies: ['0.05 m', '0.10 m', '0.50 m', '0.25 m'],
          right: 3,
          why: 'Shifting a weight w a height d moves G by w d ÷ Δ: 100 × 5 ÷ 2,000 = 0.25 m. The heavier the ship, the less any one weight moves G.',
        },
      },
      { say: "Liquids in tanks are special. A full tank acts as a solid weight. A partly filled one has a free surface, and the liquid runs low as she heels." },
      {
        say: "That sloshing acts like raising G, even though no weight moves. The loss grows with the tank's width cubed. Copy this.",
        board: {
          title: 'Free surface effect',
          lines: [
            'i = l × b³ / 12   (tank length l, width b)',
            'Loss of GM:  GGfs = ρ(liquid) × i / Δ',
            'Tank 12 × 10 m, water, ship 2,000 t:  i = 1,000 m⁴',
            'GGfs = 1.0 × 1,000 / 2,000 = 0.50 m lost',
          ],
        },
      },
      { say: "Two things to notice. The loss does not depend on how much liquid there is, if the surface is free. And b is cubed, so a bulkhead helps hugely." },
      { say: "Split that tank with a centerline bulkhead. Two tanks 5 m wide: i = 12 × 125 ÷ 12 = 125 m⁴ each, 250 in all. The loss falls to 0.125 m, a quarter." },
      {
        check: {
          ask: 'A slack tank is replaced by one twice as wide, same length and liquid. What happens to its free surface loss of GM?',
          replies: ['It doubles', 'It halves', 'It is four times larger', 'It is eight times larger'],
          right: 3,
          why: 'The loss depends on b³, and 2³ = 8. This is why ships use narrow tanks, baffles, and pressed-up (full) tanks to keep the free surface small.',
        },
      },
      { say: "Now flooding. A hole lets the sea into a compartment. Its volume no longer gives buoyancy, so the ship sinks until the rest makes up the loss." },
      {
        say: "Use the lost buoyancy method. Permeability μ is the fraction of a compartment that water can fill. Take μ = 0.95 for an empty one.",
        board: {
          title: 'Lost buoyancy: barge, 6 m compartment',
          lines: [
            'Lost volume = μ l B T = 0.95 × 6 × 12 × 3 = 205.2 m³',
            'New waterplane = 360 − 0.95 × 6 × 12 = 291.6 m²',
            'Sinkage = 205.2 / 291.6 = 0.704 m',
            'New draft 3.704 m; deck at 5 m leaves 1.296 m freeboard',
          ],
        },
      },
      { say: "The stability booklet checks the whole voyage: full departure, half-fuel, arrival with ballast. A ship must pass at every stage, not just one." },
      {
        lab: {
          title: 'Flood a compartment in the model',
          at: 2,
          intro: "Last time at the wave tank. Dana's barge model has a removable panel in its side, so we can open a compartment to the water.",
          steps: [
            { do: 'Predict the sinkage of a centered hole', ask: 'Model 0.60 × 0.20 m, draft 40 mm, a compartment 0.12 m long open to the sea (μ = 1). New draft?', replies: ['50 mm', '45 mm', '60 mm'], right: 0, why: 'Lost volume = 0.12 × 0.20 × 0.04 = 0.00096 m³. New area = 0.12 − 0.024 = 0.096 m². Sinkage = 0.00096 ÷ 0.096 = 0.010 m, so the draft is 50 mm.' },
            { do: 'Pull the panel in the middle of the hull', see: 'Water rushes in and the model settles evenly, its waterline rising to 50 mm on the scale. It stays level because the hole is on the centerline.' },
            { do: 'Open a compartment on one side only', see: 'This time the model sinks and also leans toward the open side, because buoyancy was lost off-center. Asymmetric flooding heels the ship.' },
            { do: 'Add loose water on deck, then shift the weight', see: 'The sloshing water follows the heel, and the model leans clearly farther than with the same weight shift and no water on deck.' },
          ],
          record: 'In your words: name three ways flooding makes a ship less safe, using what you saw.',
          after: "That is why ships are split by watertight bulkheads: to keep a hole in one compartment from becoming a hole in the ship.",
        },
      },
      { say: "Passenger ships must survive flooding of set compartments, under rules such as SOLAS for international voyages. Check the rule for the vessel." },
      {
        solve: {
          title: 'Flooded compartment',
          prompt: 'The barge (L = 30 m, B = 12 m, T = 3 m) floods an empty 9 m compartment open to the sea, with permeability 0.95. Use lost buoyancy. By how many meters does she sink?',
          answer: 1.196,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Lost volume = 0.95 × 9 × 12 × 3 = 307.8 m³.',
            'Remaining waterplane = 360 − 0.95 × 9 × 12 = 257.4 m². Divide.',
          ],
          solution: 'Lost volume = 0.95 × 9 × 12 × 3 = 307.8 m³. Remaining waterplane area = 360 − 0.95 × 9 × 12 = 257.4 m². Sinkage = 307.8 ÷ 257.4 = 1.196 m. New draft 4.196 m, leaving 0.8 m of freeboard on a 5 m hull.',
          after: "Nearly 1.2 meters. A longer hole costs far more than a short one, because the lost volume rises while the waterplane that helps shrinks.",
        },
      },
      { pause: "Any questions? This is the last class on the topic, and the checks are the same ones that go into a real stability booklet." },
      {
        explain: {
          ask: "In your own words: why is a half-full tank worse for stability than a full tank or an empty one?",
          look: ['free surface', 'slosh', 'GM', 'liquid', 'heel', 'width'],
          model: "A partly filled tank has a free surface: the liquid runs to the low side as she heels, which acts like raising G and cuts GM. A full or empty tank has no free surface, so it does not.",
        },
      },
    ],
    recap: [
      'The new KG after loading is the sum of weight × height divided by the new total weight; moving a weight up w d raises KG by w d ÷ Δ.',
      'A slack tank loses GM by ρ i ÷ Δ, with i = l b³ ÷ 12. It grows with width cubed and is cut by bulkheads.',
      'Lost buoyancy: sinkage = μ l B T ÷ (L B − μ l B) for a flooded box compartment, with μ the permeability.',
      'Off-center flooding also heels the ship. Watertight subdivision and damage rules exist to keep the margin.',
    ],
    words: [
      { term: 'free surface', means: 'The top of liquid in a partly filled tank that can shift as she heels.' },
      { term: 'permeability', means: 'The fraction of a compartment’s volume that flood water can fill.' },
      { term: 'lost buoyancy method', means: 'Treating a flooded compartment as no longer helping to float.' },
      { term: 'watertight bulkhead', means: 'A wall that keeps flood water from spreading.' },
      { term: 'downflooding', means: 'Water entering the hull through an opening that has gone under.' },
      { term: 'stability booklet', means: 'The ship’s file of loading cases and stability checks.' },
    ],
    homework: {
      deed: 'Do a loading and free-surface check for a model or small boat',
      how: 'Choose a real small boat or a toy boat. List its weights and heights above the keel (estimate), then compute KG with the moment method. Then add 1 kg of water in a tray inside and describe, in two sentences, what it would do to the GM and why.',
    },
  },

  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'oce301-5',
    title: 'Practice: a real hull by Simpson’s rule',
    minutes: 13,
    goals: [
      'Find a waterplane area from half-breadths with Simpson’s first rule',
      'Find a displaced volume from sectional areas the same way',
      'Catch the common slips: halves, multipliers and an odd count',
    ],
    steps: [
      {
        say: "Unit one used a box. Real hulls curve, so their areas come from measured offsets. Today you integrate one by hand, as naval architects check software.",
        board: {
          title: 'OCE 301 · Lesson 5: Simpson’s rule',
          lines: [
            'Offsets: half-breadths measured at stations',
            'Multipliers 1, 4, 2, 4, 2, … 4, 1',
            'Area = (h / 3) × Σ (multiplier × ordinate)',
            'Needs an even number of intervals',
          ],
        },
      },
      { say: "An offset table lists the hull's half-breadth at each station, from the centerline out to the skin. It is the oldest document in ship design." },
      { say: "Simpson's first rule fits a curve through each set of three points. It is exact for a parabola and very close for a smooth waterline." },
      {
        say: "Here is a worked example. A 40 m hull, five stations 10 m apart. Copy the table and the sum.",
        board: {
          title: 'Worked: waterplane of a 40 m hull',
          lines: [
            'Half-breadths (m): 0, 4.0, 5.0, 4.6, 1.0',
            'Products: 0, 16.0, 10.0, 18.4, 1.0 → Σ = 45.4',
            'Half area = (10 / 3) × 45.4 = 151.3 m²',
            'Whole waterplane Aw = 2 × 151.3 = 302.7 m²',
          ],
        },
      },
      { say: "The most common slip is right there in the last line. Half-breadths give half an area. Forget to double it and every later number is half wrong." },
      {
        check: {
          ask: 'A student has six stations, so five intervals. What is wrong with using Simpson’s first rule as it stands?',
          replies: ['Nothing; any number of stations works', 'The rule needs an even number of intervals', 'The rule needs exactly five stations', 'The multipliers must all be 4'],
          right: 1,
          why: 'Simpson’s first rule takes the intervals in pairs, so it needs an odd number of stations. With five intervals, use the 3/8 rule for three of them, or add a station.',
        },
      },
      { say: "Always check the answer against the box around it. 40 by 10 m is 400 m², so Cwp = 302.7 ÷ 400 = 0.76. A normal value, so the sum is probably right." },
      {
        solve: {
          title: 'Waterplane area of a second hull',
          prompt: 'A 60 m hull has half-breadths of 0, 5.0, 6.0, 5.5 and 2.0 m at five stations 15 m apart. Use Simpson’s first rule. What is the whole waterplane area, in m²?',
          answer: 560,
          tolerance: 1,
          unit: 'm²',
          hints: [
            'Multiply by 1, 4, 2, 4, 1: 0 + 20 + 12 + 22 + 2 = 56.',
            'Half area = (15 ÷ 3) × 56 = 280 m². Then double it.',
          ],
          solution: 'Σ = 1×0 + 4×5.0 + 2×6.0 + 4×5.5 + 1×2.0 = 56. Half area = (15 ÷ 3) × 56 = 280 m². Whole Aw = 2 × 280 = 560 m². Check: 60 × 12 = 720 m², so Cwp = 0.78, a normal value.',
          after: "That is the area that sets TPC. With it you can predict sinkage on a hull that is not a box.",
        },
      },
      { say: "From that area, TPC follows as before: 1.025 × 560 ÷ 100 = 5.74 tonnes per centimeter. One integration, and the sinkage tool is ready." },
      {
        say: "The same rule gives volume. Integrate the underwater sectional areas along the length, and you have the displaced volume.",
        board: {
          title: 'Worked: volume from sectional areas',
          lines: [
            'Areas (m²) at 0, 10, 20, 30, 40 m: 0, 12, 20, 16, 0',
            'Products: 0, 48, 40, 64, 0 → Σ = 152',
            '∇ = (10 / 3) × 152 = 506.7 m³',
            'Δ = 1.025 × 506.7 = 519.3 t',
          ],
        },
      },
      { say: "Here sectional areas are already whole sections, port and starboard, so there is nothing to double. Know what your ordinates stand for before you sum." },
      {
        check: {
          ask: 'Your hand total for displacement is 519 t, and the yard’s software says 1,038 t for the same draft. What is the likeliest slip?',
          replies: ['Seawater density was used twice', 'Someone doubled whole sectional areas as if they were halves', 'Simpson’s rule cannot be used for volume', 'The software is always right'],
          right: 1,
          why: 'Exactly twice the answer points to a doubling. Whole sectional areas need no factor of 2. Hand checks exist to catch such slips, in either direction.',
        },
      },
      {
        solve: {
          title: 'Displacement from sections',
          prompt: 'A 48 m hull has underwater sectional areas of 0, 15, 24, 18 and 3 m² at five stations 12 m apart. Using Simpson’s first rule, what is her displacement in seawater (1.025 t/m³), in tonnes?',
          answer: 750.3,
          tolerance: 1,
          unit: 'tonnes',
          hints: [
            'Σ = 1×0 + 4×15 + 2×24 + 4×18 + 1×3 = 183.',
            '∇ = (12 ÷ 3) × 183 = 732 m³. Then multiply by 1.025.',
          ],
          solution: 'Σ = 0 + 60 + 48 + 72 + 3 = 183. ∇ = (12 ÷ 3) × 183 = 4 × 183 = 732 m³. Δ = 1.025 × 732 = 750.3 t.',
          after: "Volume first, then density. Keep the two steps apart and the units guide you.",
        },
      },
      {
        say: "Simpson's first rule is not the only tool. Here is when to use which. Copy it.",
        board: {
          title: 'Which rule?',
          lines: [
            'Even number of intervals: Simpson’s first rule',
            'Three intervals: Simpson’s second (3/8) rule, 1, 3, 3, 1',
            'Quick check: trapezoid rule, ends ½, the rest 1',
            'Uneven spacing near the ends: add half-stations',
          ],
        },
      },
      { say: "Hydrostatics programs do this integration at hundreds of waterlines in a second. Your hand sum at one draft shows the model was entered right." },
      { say: "One more slip to watch: the multipliers. People write 1, 4, 4, 2 or forget the end ones. Write them in a column beside the ordinates, every time." },
      {
        note: {
          prompt: 'Write your own three-line checklist for any Simpson’s rule sum, so you never make today’s slips.',
          example: 'Odd number of stations? Multipliers 1, 4, 2 … 4, 1 written out? Half-breadths doubled at the end, whole sections not?',
        },
      },
      { pause: "Questions on Simpson's rule? It looks old-fashioned, but every hydrostatics program still needs a person who can check it by hand." },
      { say: "Next time we load a real ship from a weights table, and find her true GM with tanks part full." },
    ],
    recap: [
      'Simpson’s first rule: area = (h ÷ 3) × Σ(multiplier × ordinate), multipliers 1, 4, 2 … 4, 1, with an even number of intervals.',
      'Half-breadths give half the waterplane; double it. Whole sectional areas give the volume directly.',
      'Check any result against the box around the hull: a coefficient between about 0.5 and 0.9 is normal.',
    ],
    words: [
      { term: 'offset table', means: 'A table of a hull’s half-breadths and heights at set stations and waterlines.' },
      { term: 'half-breadth', means: 'The distance from the centerline out to the hull at a station.' },
      { term: 'station', means: 'One of the evenly spaced cross sections along a hull’s length.' },
      { term: 'Simpson’s first rule', means: 'A way to integrate a curve from evenly spaced points with multipliers 1, 4, 2 … 4, 1.' },
      { term: 'sectional area', means: 'The underwater area of one whole cross section of the hull.' },
    ],
    homework: {
      deed: 'Find the waterplane area of a real boat shape with Simpson’s rule',
      how: 'Trace the outline of a bar of soap, a shoe sole or a toy boat on squared paper. Draw a centerline and five evenly spaced stations. Measure the half-breadths, apply Simpson’s first rule, and double. Count the squares inside the outline as a check. Write both results and the percent difference on the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'oce301-6',
    title: 'Practice: KG from a loading table',
    minutes: 13,
    goals: [
      'Build a weights table and find a loaded ship’s KG',
      'Read KM from hydrostatic tables by interpolation',
      'Correct GM for free surface and judge the result',
    ],
    steps: [
      {
        say: "In lesson four you added one weight. A real ship carries dozens. Today you set them out in a weights table, the way a chief mate does before sailing.",
        board: {
          title: 'OCE 301 · Lesson 6: the loading table',
          lines: [
            'Item  |  weight (t)  |  VCG (m)  |  moment (t·m)',
            'Start with lightship, then add every item',
            'KG = Σ moments ÷ Σ weights',
            'GM fluid = KM − KG − Σ FSM ÷ Δ',
          ],
        },
      },
      { say: "Lightship is the empty ship, ready for sea but with no cargo, fuel, water, stores or crew. It comes from her inclining test and sits in the booklet." },
      { say: "Everything she carries is deadweight. Each item gets a weight and a vertical center, VCG, measured above the keel." },
      { say: "Where does a VCG come from? For a tank, from its tables at its sounding. For cargo, from where it is stowed: the hold's floor plus half the stack." },
      {
        say: "Here is a worked condition. Copy it, then do the sums down the columns.",
        board: {
          title: 'Worked: departure condition',
          lines: [
            'Lightship 1,500 t at 6.0 m  → 9,000 t·m',
            'Cargo 800 t at 4.0 m  → 3,200 t·m',
            'Fuel 200 t at 1.5 m  → 300 t·m;  stores 50 t at 8.0 m → 400',
            'Δ = 2,550 t,  Σ = 12,900 t·m',
            'KG = 12,900 ÷ 2,550 = 5.06 m',
          ],
        },
      },
      { say: "The classic slip is leaving out lightship. Without it you would get a KG of about 3.7 m and a ship that looks far safer than she is." },
      { say: "A second slip: mixing up VCG and LCG, the longitudinal center. Both sit in the same booklet. Label your columns and the mix-up cannot happen." },
      {
        say: "KM is read from her hydrostatic table at her displacement. When it falls between two rows, interpolate in a straight line.",
        board: {
          title: 'Reading KM',
          lines: [
            'Table: 2,500 t → KM 6.24 m;  2,600 t → KM 6.16 m',
            'At 2,550 t, halfway: KM = 6.20 m',
            'GM solid = 6.20 − 5.06 = 1.14 m',
          ],
        },
      },
      {
        check: {
          ask: 'You read KM from the row for 2,600 t instead of 2,550 t. Is the error large here?',
          replies: ['No: 0.04 m, but it is still a slip to fix', 'Yes: it changes GM by a meter', 'It makes GM negative', 'KM does not depend on displacement'],
          right: 0,
          why: 'KM changes slowly with displacement, so here the error is 0.04 m. On a ship with GM near the minimum, 0.04 m can be the margin. Interpolate.',
        },
      },
      {
        solve: {
          title: 'KG of a new condition',
          prompt: 'Lightship 1,200 t at KG 5.5 m. She loads 600 t of cargo at 3.5 m, 150 t of fuel at 1.0 m and 50 t of fresh water at 2.0 m. What is her KG, in meters?',
          answer: 4.475,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Moments: 6,600 + 2,100 + 150 + 100.',
            'Σ moments = 8,950 t·m; Σ weights = 2,000 t. Divide.',
          ],
          solution: 'Moments: 1,200 × 5.5 = 6,600; 600 × 3.5 = 2,100; 150 × 1.0 = 150; 50 × 2.0 = 100. Σ = 8,950 t·m. Δ = 2,000 t. KG = 8,950 ÷ 2,000 = 4.475 m.',
          after: "Columns first, then one division. A table makes every number visible to the next person who checks it.",
        },
      },
      { say: "Now the tanks. Each slack tank adds its free surface moment, ρ times i, to a separate column. Their sum, over Δ, is the loss of GM." },
      { say: "The booklet's tank tables give each tank's free surface moment, already worked out. You still check the biggest one by hand, once per voyage." },
      {
        say: "In the worked condition the fuel tank is slack: i = 600 m⁴, fuel 0.95 t/m³. Copy the correction.",
        board: {
          title: 'Free surface correction',
          lines: [
            'FSM = 0.95 × 600 = 570 t·m',
            'Loss = 570 ÷ 2,550 = 0.22 m',
            'GM fluid = 1.14 − 0.22 = 0.92 m',
            'Judge the fluid GM, never the solid one',
          ],
        },
      },
      {
        check: {
          ask: 'A mate adds the free surface moment into the moment column and also subtracts the loss from GM. What happens?',
          replies: ['The result is correct', 'The free surface is counted twice, so GM looks too small', 'The free surface is ignored', 'KM changes'],
          right: 1,
          why: 'Free surface can go in as a virtual rise of KG or as a GM loss, but once. Counting it twice is safe-sided but wrong, and it can stop a ship sailing for nothing.',
        },
      },
      {
        solve: {
          title: 'Fluid GM',
          prompt: 'The 2,000 t condition above has KM 5.30 m from her tables. One slack ballast tank of seawater (1.025 t/m³) has i = 400 m⁴. What is her fluid GM, in meters?',
          answer: 0.62,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'GM solid = 5.30 − 4.475 = 0.825 m.',
            'Loss = 1.025 × 400 ÷ 2,000 = 0.205 m. Subtract.',
          ],
          solution: 'GM solid = 5.30 − 4.475 = 0.825 m. FSM = 1.025 × 400 = 410 t·m; loss = 410 ÷ 2,000 = 0.205 m. GM fluid = 0.825 − 0.205 = 0.62 m.',
          after: "A fifth of a meter, from one tank. That is why tanks are pressed full or emptied before sailing when they can be.",
        },
      },
      { say: "Last habit: read the answer. A GM of 0.62 m on a 2,000 t coaster is ordinary. If you got 6 m or less than zero, find the slip first." },
      {
        explain: {
          ask: 'Explain why a chief mate builds a full weights table instead of adding up only the cargo.',
          look: ['lightship', 'deadweight', 'moment', 'KG'],
          model: 'KG depends on every weight aboard, and lightship is the biggest of them. A table lists each weight and its height, so the moments and the final KG can be checked line by line.',
        },
      },
      { pause: "Any questions about the loading table? It is the same arithmetic as lesson four, done carefully for a whole ship." },
    ],
    recap: [
      'KG of a loaded ship = Σ(weight × VCG) ÷ Σ weights, starting from lightship.',
      'Read KM from the hydrostatic table at the actual displacement, interpolating between rows.',
      'Subtract Σ FSM ÷ Δ once to get the fluid GM, and judge the ship on that.',
      'Sense-check every answer: a wildly large or negative GM usually means a slip.',
    ],
    words: [
      { term: 'lightship', means: 'The weight of the empty ship ready for sea, without cargo, fuel, stores or crew.' },
      { term: 'deadweight', means: 'Everything a ship carries: cargo, fuel, water, stores, crew and ballast.' },
      { term: 'VCG', means: 'Vertical center of gravity of an item, measured above the keel.' },
      { term: 'free surface moment', means: 'ρ × i for a slack tank; divided by Δ it gives the loss of GM.' },
      { term: 'fluid GM', means: 'GM after the free surface correction; the one used to judge stability.' },
    ],
    homework: {
      deed: 'Build a loading table in a spreadsheet and find KG',
      how: 'Open a free spreadsheet (Google Sheets or LibreOffice Calc). Make columns for item, weight, VCG and moment. Enter the lesson’s lightship and three deadweight items, and let formulas give Δ, the moment sum and KG. Add a free surface column and a fluid GM cell. Change the cargo’s VCG and watch GM move. Save the file.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'oce301-7',
    title: 'Practice: list, loll and putting her upright',
    minutes: 14,
    goals: [
      'Find the angle of list from a sideways shift of weight',
      'Work out how much ballast to move to correct a list',
      'Tell list from loll, and correct each the right way',
    ],
    steps: [
      {
        say: "A ship that leans at rest is either listed or lolling. They look alike from the dock, and the cure for one can capsize the other.",
        board: {
          title: 'OCE 301 · Lesson 7: list and loll',
          lines: [
            'List: G moved off the centerline, GM positive',
            'Loll: G above M, so GM negative when upright',
            'List angle: tan φ = GG₁ ÷ GM',
            'Loll angle (wall-sided): tan φ = √(2 |GM| ÷ BM)',
          ],
        },
      },
      { say: "A weight moved sideways moves G sideways by w times d over Δ. The ship heels until B sits under the new G." },
      { say: "Note the GM in the bottom of that fraction. A ship with small GM lists a lot from a small shift. Large lists at the dock are a warning about GM." },
      {
        say: "Worked example, using last lesson's ship: Δ 2,550 t, fluid GM 0.92 m. Twenty tonnes shift 6 m to starboard.",
        board: {
          title: 'Worked: list from a shift',
          lines: [
            'GG₁ = 20 × 6 ÷ 2,550 = 0.047 m',
            'tan φ = 0.047 ÷ 0.92 = 0.051',
            'φ = 2.9° to starboard',
          ],
        },
      },
      {
        solve: {
          title: 'List after a cargo shift',
          prompt: 'A ship of 4,000 t has a fluid GM of 0.80 m. A 40 t piece of cargo shifts 5 m to port. What is her angle of list, in degrees?',
          answer: 3.58,
          tolerance: 0.05,
          unit: 'degrees',
          hints: [
            'GG₁ = 40 × 5 ÷ 4,000 = 0.05 m.',
            'tan φ = 0.05 ÷ 0.80 = 0.0625. Take the arctangent.',
          ],
          solution: 'GG₁ = w d ÷ Δ = 200 ÷ 4,000 = 0.05 m. tan φ = 0.05 ÷ 0.80 = 0.0625, so φ = 3.58° to port.',
          after: "Under four degrees from one loose crate. Lashings are stability equipment.",
        },
      },
      { say: "To correct a list, make an equal and opposite moment. Pump ballast across, or move cargo, until the sideways moments cancel." },
      {
        say: "Here is the routine mates use to correct a list. Copy it.",
        board: {
          title: 'Correcting a list',
          lines: [
            'First find the cause: shift, tank, or loll?',
            'Listing moment = Δ × GM × tan φ',
            'Correcting weight = moment ÷ distance moved',
            'Move it in steps, watching the clinometer',
          ],
        },
      },
      {
        solve: {
          title: 'Ballast to correct the list',
          prompt: 'The list above comes from a moment of 200 t·m to port. Her wing ballast tanks have centers 10 m apart. How many tonnes must be pumped from the port tank to the starboard tank to bring her upright?',
          answer: 20,
          unit: 'tonnes',
          hints: [
            'Moving w tonnes 10 m across makes a moment of 10w.',
            'Set 10w = 200.',
          ],
          solution: 'The correcting moment must equal 200 t·m. Moving w tonnes 10 m: 10w = 200, so w = 20 t from port to starboard.',
          after: "Twenty tonnes. Pump it in steps and watch the clinometer, because a slack tank adds its own free surface while it moves.",
        },
      },
      {
        lab: {
          title: 'List, then loll, in the model',
          at: 2,
          intro: "Come over to the wave tank. Dana's model has a pendulum and a sliding weight. We will make her list, then make her loll, and feel the difference.",
          steps: [
            { do: 'Slide the weight 0.10 m to one side', see: 'She heels about 3 degrees and settles. Push her upright by hand and let go: she rolls straight back to 3 degrees on the same side.' },
            { do: 'Center the weight; stack weight high on deck', see: 'With G now above M she will not stand upright. She flops to about 12 degrees on one side.' },
            { do: 'Push her past upright to the other side', see: 'She settles at about 12 degrees on the other side. A lolling ship rests at the same angle to either side.' },
            { do: 'Decide how to correct the loll', ask: 'She lolls to port. What is the right first move?', replies: ['Lower G: add low weight, starting on the low side', 'Move weight to starboard, the high side', 'Remove the lowest weight'], right: 0, why: 'Loll is a G problem, not a sideways one. Moving weight to the high side can throw her over to the other side, harder. Lower G and she comes upright.' },
          ],
          record: 'How could you tell, in the tank, that the second lean was loll and not list?',
          after: "Same lean, different cause. Find the cause before you pump a single tonne.",
        },
      },
      {
        check: {
          ask: 'A ship leans 8° to port at the dock with no weight off center. Pushed upright, she flops to 8° to starboard. What is it?',
          replies: ['A list from a cargo shift', 'Loll: her GM is negative when upright', 'Normal rolling in calm water', 'A trim by the stern'],
          right: 1,
          why: 'A list always returns to the same side. Resting at the same angle either way, with nothing off center, is the sign of loll: G above M.',
        },
      },
      { say: "Why does a lolling ship find a resting angle at all? As she heels, B moves out further than the small-angle rule says, and GZ comes back to zero." },
      {
        say: "For a wall-sided hull you can find that angle. Take the barge loaded badly, with GM minus 0.5 m and BM 4.0 m.",
        board: {
          title: 'Worked: angle of loll',
          lines: [
            'tan φ = √(2 × 0.5 ÷ 4.0) = √0.25 = 0.5',
            'φ = 26.6°',
            'Her real GM at that angle: 2 × |GM| ÷ cos φ',
            'Small GZ reserve left: one wave can finish her',
          ],
        },
      },
      { say: "The right cure for loll is to lower G. Fill a small, divided double-bottom tank on the low side first, so the new free surface stays small." },
      { say: "The wrong cure is to treat it as list and pump to the high side. She comes up, passes upright and lurches over to the other side, often further." },
      { say: "Loll often creeps up at sea: fuel burns from low tanks, ice builds on deck, rain soaks deck cargo. Each raises G a little, until one day she lolls." },
      {
        check: {
          ask: 'Which mistake is most dangerous when correcting a ship that is lolling?',
          replies: ['Moving weight toward the high side', 'Lowering weight in the hold', 'Pressing a low tank full', 'Burning fuel from a high tank'],
          right: 0,
          why: 'Shifting weight to the high side does nothing for the real problem, a high G, and can make her lurch over to the other side. Lowering G is the cure.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write how to tell list from loll and the right cure for each.',
          example: 'List: G off center, same side every time; cure with an opposite moment. Loll: G above M, either side; cure by lowering G.',
        },
      },
      { pause: "Questions on list and loll? Mates learn this by heart, because the two can look the same at the dock." },
      { say: "Next lesson we turn from side to side to end to end: trim, and the drafts at bow and stern." },
    ],
    recap: [
      'A sideways shift moves G by w d ÷ Δ, and the list angle is tan φ = GG₁ ÷ GM.',
      'Correct a list with an equal and opposite moment: ballast moved across, or cargo shifted.',
      'Loll means G is above M: the ship rests at the same angle either way. Cure it by lowering G, never by shifting weight to the high side.',
    ],
    words: [
      { term: 'list', means: 'A steady heel caused by G being off the centerline.' },
      { term: 'angle of loll', means: 'The angle where a ship with negative upright GM comes to rest.' },
      { term: 'clinometer', means: 'An instrument on the bridge that shows the angle of heel.' },
      { term: 'wing tank', means: 'A tank at the side of a ship, used to trim the list with ballast.' },
    ],
    homework: {
      deed: 'Make a model list and correct it, and log the readings',
      how: 'Float a plastic food box in a sink with some coins as ballast. Tape a thread with a small nut on it to a stick as a pendulum. Shift a few coins to one side and measure the swing. Then move other coins across to bring it upright. Log the shifts and readings, and write whether it listed or lolled, and why.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'oce301-8',
    title: 'Practice: trim and drafts fore and aft',
    minutes: 13,
    goals: [
      'Find MCTC for a hull and the change of trim from a moment',
      'Split a trim change between forward and aft drafts',
      'Check your own answers with quick estimates',
    ],
    steps: [
      {
        say: "Everything so far was side to side. Today we go end to end. A ship's trim sets her drafts at bow and stern, and they must stay inside limits.",
        board: {
          title: 'OCE 301 · Lesson 8: trim',
          lines: [
            'Trim = draft aft − draft forward',
            'MCTC = Δ × GML ÷ (100 × L)   (t·m per cm)',
            'Change of trim (cm) = trimming moment ÷ MCTC',
            'It pivots about F, the center of flotation',
          ],
        },
      },
      { say: "Longitudinal stability works like transverse stability, with the length in place of the beam. GML is huge, often longer than the ship." },
      { say: "Because GML is so large, nobody worries about a ship capsizing end over end when intact. The work is all in getting the drafts right." },
      {
        say: "Worked example, our box barge. BML uses the length squared. Copy it.",
        board: {
          title: 'Worked: barge MCTC',
          lines: [
            'BML = L² ÷ (12T) = 900 ÷ 36 = 25 m',
            'KML = 1.5 + 25 = 26.5 m;  GML = 26.5 − 4.5 = 22 m',
            'MCTC = 1,107 × 22 ÷ (100 × 30) = 8.12 t·m/cm',
          ],
        },
      },
      {
        check: {
          ask: 'Why is GML so much larger than GM for an ordinary ship?',
          replies: ['Because ships are longer than they are wide, and BM goes with the size squared', 'Because G is lower lengthways', 'Because seawater is denser at the ends', 'It is not; they are about equal'],
          right: 0,
          why: 'BM = I ÷ ∇, and I goes with the cube of the dimension across the axis. Length is several times the beam, so BML is many times BM.',
        },
      },
      {
        solve: {
          title: 'MCTC of a second barge',
          prompt: 'A box barge 40 m long and 10 m wide floats at 2 m in seawater, KG 3.5 m. Find BML = L² ÷ (12T), KML = KB + BML, GML, and then MCTC = Δ × GML ÷ (100 L), in t·m per cm.',
          answer: 13.15,
          tolerance: 0.05,
          unit: 't·m/cm',
          hints: [
            'Δ = 1.025 × 40 × 10 × 2 = 820 t. BML = 1,600 ÷ 24 = 66.67 m.',
            'KML = 1.0 + 66.67 = 67.67; GML = 64.17 m. MCTC = 820 × 64.17 ÷ 4,000.',
          ],
          solution: 'Δ = 1.025 × 800 = 820 t. BML = 1,600 ÷ 24 = 66.67 m. KML = 1.0 + 66.67 = 67.67 m. GML = 67.67 − 3.5 = 64.17 m. MCTC = 820 × 64.17 ÷ 4,000 = 13.15 t·m/cm.',
          after: "That number is in every ship's hydrostatic table, row by row. Now you know where it comes from.",
        },
      },
      { say: "Now the drafts. A box barge has F at midships, so a trim change splits evenly: half goes on aft, half comes off forward." },
      {
        say: "Back to our barge. Move a 50 t load 12 m aft. Copy the result.",
        board: {
          title: 'Worked: moving a load aft',
          lines: [
            'Moment = 50 × 12 = 600 t·m',
            'Trim change = 600 ÷ 8.12 = 73.9 cm by the stern',
            'Aft draft 3.00 + 0.37 = 3.37 m',
            'Forward draft 3.00 − 0.37 = 2.63 m',
          ],
        },
      },
      { say: "Real ships have F a little off midships. Then the aft share is trim change times the distance from F to the forward perpendicular, over L." },
      {
        say: "Here is the general rule for any hull, with F wherever her table puts it. Copy it.",
        board: {
          title: 'Splitting the trim',
          lines: [
            'Change aft = trim change × (distance F to bow) ÷ L',
            'Change forward = trim change − change aft',
            'Box or F at midships: half and half',
            'Add sinkage (added mass ÷ TPC) if weight is loaded',
          ],
        },
      },
      {
        solve: {
          title: 'New aft draft',
          prompt: 'Our barge (MCTC 8.12 t·m/cm, F at midships) floats level at 3.00 m. A 40 t pump is moved 15 m forward. What is her new aft draft, in meters?',
          answer: 2.63,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Moment = 40 × 15 = 600 t·m forward; trim change = 600 ÷ 8.12 = 73.9 cm by the head.',
            'Half comes off aft: 0.37 m.',
          ],
          solution: 'Trim change = 600 ÷ 8.12 = 73.9 cm by the head. With F at midships the aft draft falls by half: 3.00 − 0.37 = 2.63 m; forward rises to 3.37 m.',
          after: "Same moment as the example, opposite way. Check the direction before the size.",
        },
      },
      { say: "How do you check your own trim answer? The mean draft at F does not change for a shift of weight. If your two drafts' average moved, you slipped." },
      {
        check: {
          ask: 'You move weight aft on a box barge and get drafts of 3.40 m aft and 2.70 m forward, from 3.00 m level. What does the quick check say?',
          replies: ['Fine: the stern went down', 'Wrong: the mean draft changed to 3.05 m, so there is a slip', 'Fine: trim is 0.70 m', 'Wrong: the bow must also go down'],
          right: 1,
          why: 'A shift of weight does not change the displacement, so with F at midships the mean draft must stay 3.00 m. 3.40 and 2.70 average 3.05: recheck the split.',
        },
      },
      { say: "Second habit: estimate first. Here 600 ÷ 8 is about 75. If your calculator says 7.4 or 740, you know before you write it down." },
      { say: "Trim matters at work. Too much by the head and the propeller lifts and the bow slams; too deep aft and she may not clear a channel or a sill." },
      {
        explain: {
          ask: 'Explain how you would check a trim answer of your own without redoing the whole sum.',
          look: ['mean draft', 'estimate', 'direction', 'MCTC'],
          model: 'First the direction: weight aft means trim by the stern. Then a rough estimate of moment ÷ MCTC. Finally the mean draft at F should not change for a shift of weight.',
        },
      },
      { pause: "Questions on trim? That ends the practice unit. Next unit, you use all of it the way people are paid to." },
      { say: "Next time you are the chief mate of a small cargo ship, with a loading computer, a booklet and a sailing time." },
    ],
    recap: [
      'MCTC = Δ × GML ÷ (100 L), and change of trim in cm = trimming moment ÷ MCTC.',
      'The trim change pivots about F; with F at midships it splits evenly fore and aft.',
      'A shift of weight leaves the mean draft at F unchanged: a quick check on any answer.',
      'Estimate first and check the direction, so a slip shows before it is written down.',
    ],
    words: [
      { term: 'trim', means: 'The difference between the drafts aft and forward.' },
      { term: 'MCTC', means: 'Moment to change trim one centimeter, in tonne-meters.' },
      { term: 'center of flotation', means: 'The centroid of the waterplane, F, about which a ship trims.' },
      { term: 'GML', means: 'Longitudinal metacentric height, much larger than GM.' },
      { term: 'by the head', means: 'Trimmed with the bow deeper than the stern.' },
    ],
    homework: {
      deed: 'Trim a model box with a weight and check it against MCTC',
      how: 'Float a long plastic box in a sink with a known mass. Measure draft at each end with a ruler taped inside. Move a 100 g weight a measured distance toward one end and measure the drafts again. Work out the box’s MCTC (use ρ = 1,000 kg/m³ and BML = L² ÷ 12T) and compare the predicted trim with what you measured. Write both down.',
    },
  },

  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'oce301-9',
    title: 'On the job: the chief mate’s departure check',
    minutes: 14,
    goals: [
      'Check a loading condition against the intact stability criteria',
      'Fix a failing condition with ballast and prove the fix',
      'Report the condition to the master in a short, clear message',
    ],
    steps: [
      {
        say: "Today you are chief mate of a 4,000-tonne general cargo ship. Loading ends in three hours. Before she sails, you must prove she is stable.",
        board: {
          title: 'OCE 301 · Lesson 9: the departure check',
          lines: [
            'The case: a cargo ship, sailing tonight',
            'The tools: stability booklet, loading computer',
            'The check: drafts read against drafts computed',
            'The result: a message to the master',
          ],
        },
      },
      { say: "Every cargo ship carries an approved stability booklet. It holds her lightship, hydrostatic tables, tank tables, sample conditions and the criteria." },
      { say: "Most ships also have a loading computer: a program approved for that one ship. You enter every weight and tank; it gives drafts, GM and the GZ curve." },
      { say: "The program does the same sums you did in unit two. Your job is to feed it the truth and to notice when its answer cannot be right." },
      {
        say: "Here are the criteria it checks, from the IMO's 2008 Intact Stability Code. You saw most of them in lesson three. Copy them as a checklist.",
        board: {
          title: 'IMO intact criteria: the checklist',
          lines: [
            'GM fluid ≥ 0.15 m',
            'Area 0–30° ≥ 0.055 m·rad;  0–40° ≥ 0.090;  30–40° ≥ 0.030',
            'GZ ≥ 0.20 m at 30° or more',
            'Peak GZ at 25° or more',
            'Plus the weather criterion for wind and rolling',
          ],
        },
      },
      {
        say: "Tonight's computer printout reads as follows. Copy it, and tick each line against the checklist.",
        board: {
          title: 'Printout: departure, as loaded',
          lines: [
            'Δ 4,000 t,  KG 6.80 m,  KM 7.30 m,  FSM 320 t·m',
            'GM fluid 0.42 m',
            'Areas: 0.061 / 0.095 / 0.034 m·rad',
            'GZ at 30°: 0.18 m;  peak at 28°',
          ],
        },
      },
      {
        check: {
          ask: 'Which line of tonight’s printout fails the checklist?',
          replies: ['GM fluid of 0.42 m', 'The area from 0 to 30 degrees', 'GZ of 0.18 m at 30 degrees', 'Peak GZ at 28 degrees'],
          right: 2,
          why: 'GZ at 30° must be at least 0.20 m, and she has 0.18 m. Every other line passes, but one failure means she may not sail in this condition.',
        },
      },
      { say: "A failure is not a disaster; it is a decision. You can lower G. The cheapest way is to fill an empty double-bottom tank with seawater ballast." },
      { say: "Fill it right up, pressed full, so it adds no free surface. Then check the new condition by hand before you trust the computer's new numbers." },
      {
        solve: {
          title: 'KG after ballasting',
          prompt: 'She is 4,000 t at KG 6.80 m. You press full a double-bottom tank with 150 t of seawater, its center 0.60 m above the keel. What is her new KG, in meters?',
          answer: 6.576,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Moments: 4,000 × 6.80 = 27,200; 150 × 0.60 = 90.',
            '27,290 ÷ 4,150.',
          ],
          solution: 'New moment = 27,200 + 90 = 27,290 t·m. New Δ = 4,150 t. KG = 27,290 ÷ 4,150 = 6.576 m. With KM 7.28 m at 4,150 t and FSM 320 ÷ 4,150 = 0.077 m, GM fluid = 0.63 m.',
          after: "G down by more than 0.2 m. The computer now shows GZ of 0.24 m at 30°, and every line passes.",
        },
      },
      { say: "Ballast costs something: she sinks by 150 t ÷ TPC and burns a little more fuel. Check the new drafts against the channel and the load line too." },
      {
        say: "Then the most useful check of all: read her real drafts and compare them with the computer's. Copy the rule.",
        board: {
          title: 'Read the marks, then trust the numbers',
          lines: [
            'Read drafts forward, midships and aft, both sides',
            'Compare with the drafts the computer predicts',
            'A gap of more than a few cm: find out why',
            'A wrong tank entry often shows up here first',
          ],
        },
      },
      {
        check: {
          ask: 'The computer predicts a mean draft of 6.20 m. You read 6.45 m on the marks. What should you do?',
          replies: ['Sail; the computer is approved', 'Find the 25 cm of missing weight before sailing', 'Pump out ballast until the marks read 6.20 m', 'Ignore it; marks are hard to read'],
          right: 1,
          why: 'At this ship’s TPC, 25 cm is a few hundred tonnes nobody entered. Something is aboard that the computer does not know about, and its GM may be wrong too.',
        },
      },
      { say: "Under the ISM Code the master has the final word on safety. Your job is to give the master true numbers and say plainly when something fails." },
      {
        say: "The message to the master is short. It says what was checked, what failed, what you did and what it shows now.",
        board: {
          title: 'A good stability report',
          lines: [
            'Condition checked, and with what',
            'What failed, by how much',
            'What you did about it',
            'The result now, and drafts read against computed',
          ],
        },
      },
      {
        code: {
          title: 'Your message to the master',
          kind: 'write',
          prompt: 'Write the short message to the master: what failed, what you did, and the new GM. Use the numbers from today’s case.',
          starter: 'Captain, all is fine, we can sail.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names GM', uses: '\\bGM\\b' },
            { name: 'Gives a number in meters', uses: '\\d\\.\\d+ ?m\\b' },
            { name: 'Says what was done with ballast', uses: 'ballast', flags: 'i' },
            { name: 'Mentions the drafts', uses: 'draft', flags: 'i' },
            { name: 'Three to seven sentences', sentences: [3, 7] },
          ],
          hints: [
            'Start with what failed: GZ at 30 degrees was 0.18 m, below the 0.20 m minimum.',
            'Then the fix and the result: 150 t of ballast pressed full in a double-bottom tank, GM fluid now 0.63 m, all criteria met, drafts read against computed.',
          ],
          solution: 'Captain, the departure condition as loaded failed one criterion: GZ at 30 degrees was 0.18 m against a minimum of 0.20 m. I have pressed full No. 2 double-bottom tank with 150 t of seawater ballast. The new KG is 6.58 m and GM fluid is 0.63 m, and the loading computer now shows every criterion met. Drafts read on the marks agree with the computed drafts within 3 cm. The printout is on your desk.',
          review: 'A good message is short and factual: the failure with its number, the action, the new GM and criteria, and a check of drafts against the computer.',
          after: "The master can read that in half a minute and trust it. That is the whole job of a report.",
        },
      },
      {
        note: {
          prompt: 'Write the four things you would check, in order, before telling a master a ship is ready to sail.',
          example: 'Every weight and tank entered; criteria all met; drafts read against computed; load line and channel depth.',
        },
      },
      { pause: "Questions about the departure check? On real ships this happens every port, and it is usually quiet, careful work." },
    ],
    recap: [
      'The approved stability booklet and loading computer hold the ship’s data; the mate must feed them true weights.',
      'Check every IMO intact criterion; one failure means she does not sail in that condition.',
      'Lower G with ballast pressed full in a low tank, and prove the fix by hand.',
      'Compare drafts read on the marks with the computed drafts; a gap means unknown weight.',
    ],
    words: [
      { term: 'stability booklet', means: 'The approved book of a ship’s stability data, conditions and criteria.' },
      { term: 'loading computer', means: 'A program approved for one ship that works out drafts, GM and the GZ curve.' },
      { term: 'pressed full', means: 'A tank filled completely, so it has no free surface.' },
      { term: 'draft marks', means: 'The numbered scales painted at bow, midships and stern.' },
      { term: 'ISM Code', means: 'The international code for the safe management of ships; it backs the master’s authority on safety.' },
    ],
    homework: {
      deed: 'Write a departure check for a real ship from its public data',
      how: 'Look up a cargo ship on a free ship-tracking site and note her draft, length and beam. Use the lesson’s checklist as a one-page form: list the criteria, the documents you would need, and the four checks before sailing. Fill in what the public data tells you and mark what only the ship would know. Save the page.',
      link: 'https://www.imo.org/en/OurWork/Safety/Pages/Stability.aspx',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'oce301-10',
    title: 'On the job: running an inclining experiment',
    minutes: 14,
    goals: [
      'Prepare a ship for a fair inclining experiment',
      'Find GM from the slope of tangents against moments',
      'Turn the result into lightship KG for the stability report',
    ],
    steps: [
      {
        say: "A 50-meter ferry has just had a refit: new seats, a new galley, a bigger generator. Before she carries people again, her lightship must be found anew.",
        board: {
          title: 'OCE 301 · Lesson 10: the inclining',
          lines: [
            'The case: a ferry after a refit',
            'The standard: ASTM F1321 in the U.S.',
            'Lightweight survey: what is aboard, and where',
            'Inclining: the weight shifts and readings',
          ],
        },
      },
      { say: "You met the inclining in lesson two. On the job it is a full day, run to a written standard, often with a Coast Guard or class surveyor watching." },
      { say: "In the U.S. the usual guide is ASTM F1321. The IMO's Intact Stability Code gives similar guidance. Check which one the authority wants." },
      {
        say: "The day goes wrong if the ship is not ready. Copy the preparation list. Each item removes an error you cannot fix afterward.",
        board: {
          title: 'Getting the ship ready',
          lines: [
            'Tanks empty or pressed full; few slack tanks',
            'Loose gear secured; people aboard listed',
            'Mooring lines slack; calm water and wind',
            'Drafts read; water density measured',
            'Two pendulums, or a pendulum and an inclinometer',
          ],
        },
      },
      { say: "The lightweight survey comes first. You walk the ship and list everything that should not be in lightship, and anything missing that should be." },
      {
        check: {
          ask: 'During the survey you find 2 tonnes of paint cans stored in a locker. What do you do with them?',
          replies: ['Leave them out of the record', 'Record their weight and position, and deduct them later', 'Add them to the lightship', 'Stop the test until next week'],
          right: 1,
          why: 'Paint is not part of the empty ship. You record it with its center, and the report deducts it, so lightship is the ship alone. Hiding it would bias KG.',
        },
      },
      {
        say: "Then the shifts. Test weights move across in steps, usually eight: out to one side, back, out to the other, back. A reading is taken at each.",
        board: {
          title: 'The shifts',
          lines: [
            'Heeling moment = w × d for each step',
            'tan φ = pendulum deflection ÷ length',
            'Plot tan φ against moment: a straight line',
            'Slope = 1 ÷ (Δ × GM)',
          ],
        },
      },
      {
        lab: {
          title: 'A full inclining on the model',
          at: 2,
          intro: "Come over to the wave tank. Dana has the model ballasted to 12 kg, with a 1.00 m pendulum. We will do four shifts and plot them.",
          steps: [
            { do: 'Shift 0.06 kg by 0.20 m to port', see: 'The bob swings 20 mm. Moment 0.012 kg·m, tan φ = 0.020.' },
            { do: 'Shift the second 0.06 kg to port too', see: 'The bob swings 40 mm. Moment 0.024 kg·m, tan φ = 0.040.' },
            { do: 'Return both, then repeat to starboard', see: 'The bob reads 0, then 20 mm and 40 mm the other way. The points lie on one straight line through zero.' },
            { do: 'Find GM from the slope', ask: 'Slope = 0.040 ÷ 0.024 = 1.67 per kg·m. With Δ = 12 kg, what is GM?', replies: ['0.050 m', '0.50 m', '0.020 m'], right: 0, why: 'GM = 1 ÷ (Δ × slope) = 1 ÷ (12 × 1.67) = 1 ÷ 20 = 0.050 m. A straight line through zero means the readings agree.' },
          ],
          record: 'Why is a plot of several shifts better than a single shift?',
          after: "One reading can be wrong. A line through eight points shows any bad one at once.",
        },
      },
      { say: "If one point sits off the line, you do not erase it. You note it, look for the cause, a person walking or a gust, and repeat that shift." },
      { say: "That is an ethics point as much as a technical one. A report that hides a bad reading can make a ship look safer than she is." },
      {
        solve: {
          title: 'GM from the ferry’s plot',
          prompt: 'On the ferry, Δ = 400 t at the test. The plot of tan φ against heeling moment is a straight line with slope 0.00125 per t·m. What is her GM in the test condition, in meters?',
          answer: 2,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Slope = 1 ÷ (Δ × GM), so GM = 1 ÷ (Δ × slope).',
            '400 × 0.00125 = 0.5. Then 1 ÷ 0.5.',
          ],
          solution: 'GM = 1 ÷ (Δ × slope) = 1 ÷ (400 × 0.00125) = 1 ÷ 0.5 = 2.0 m.',
          after: "Two meters, from a line through eight points. Now turn it into KG.",
        },
      },
      { say: "That GM includes the free surface of any slack tank aboard during the test. To get the solid KG, add the free surface loss back first." },
      {
        say: "Copy the step from measured GM to lightship. It is what the report hands on.",
        board: {
          title: 'From GM to lightship KG',
          lines: [
            'GM solid = GM measured + Σ FSM ÷ Δ',
            'KG = KM (from tables at the test draft) − GM solid',
            'Then deduct surveyed extras, add missing items',
            'Result: lightship weight and its KG and LCG',
          ],
        },
      },
      {
        solve: {
          title: 'KG of the ferry at the test',
          prompt: 'At the test draft her KM is 5.60 m. One slack tank had a free surface moment of 20 t·m. Her measured GM was 2.0 m and Δ = 400 t. What was her solid KG at the test, in meters?',
          answer: 3.55,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Free surface loss = 20 ÷ 400 = 0.05 m, so GM solid = 2.05 m.',
            'KG = 5.60 − 2.05.',
          ],
          solution: 'Loss = 20 ÷ 400 = 0.05 m. GM solid = 2.0 + 0.05 = 2.05 m. KG = KM − GM solid = 5.60 − 2.05 = 3.55 m. The surveyed extras are then deducted to give lightship.',
          after: "That KG goes in the new booklet. Every loading condition for years will start from it.",
        },
      },
      { say: "Lightship tends to grow over a ship's life: paint, cables, spares, refits. Many rules want it rechecked every few years and after big changes." },
      {
        check: {
          ask: 'The ferry’s new lightship KG is 0.12 m higher than before the refit. What does that mean for her operation?',
          replies: ['Nothing; lightship does not affect loading', 'Every condition loses about that much GM, so her limits may need to change', 'She becomes more stable', 'Only her trim changes'],
          right: 1,
          why: 'Lightship is the start of every condition. A higher KG takes GM from all of them, which may cut her passenger limit or require ballast.',
        },
      },
      { say: "The report lists the ship, the conditions, every reading, the plot, the survey and the result. Someone you never meet will rely on it." },
      {
        explain: {
          ask: 'Explain why a refitted ferry needs a new inclining experiment before it carries passengers again.',
          look: ['lightship', 'KG', 'refit', 'GM'],
          model: 'A refit adds and moves weight, so the lightship weight and KG change. Every loading condition starts from lightship, so a new inclining finds the true KG and keeps the GM figures honest.',
        },
      },
      { pause: "Questions about the inclining? It is one of the few times a naval architect weighs a whole ship." },
    ],
    recap: [
      'An inclining is run to a written standard, such as ASTM F1321 in the U.S., often with a surveyor watching.',
      'Prepare the ship: tanks empty or full, loose gear secured, lines slack, drafts and water density read.',
      'Plot tan φ against moment; GM = 1 ÷ (Δ × slope). Add free surface back, then KG = KM − GM solid.',
      'Survey extras are deducted to give lightship, the start of every future loading condition.',
    ],
    words: [
      { term: 'lightweight survey', means: 'A walk-through listing weights aboard that are not part of the empty ship, and items missing.' },
      { term: 'ASTM F1321', means: 'The U.S. standard guide for running a stability test and lightweight survey.' },
      { term: 'inclinometer', means: 'An electronic instrument that measures a ship’s angle of heel.' },
      { term: 'test weights', means: 'Known weights moved across the deck during an inclining.' },
      { term: 'refit', means: 'A period of repairs and changes to a ship, often adding weight.' },
    ],
    homework: {
      deed: 'Write a one-page inclining plan for a small boat',
      how: 'Pick a boat you know or one in a photo: a ferry, a fishing boat, a sailboat. Write a one-page plan: the preparation list, where the weights would move, how many shifts, what to record, and a blank table for readings. Use the ASTM F1321 title in your references. Do not board anyone’s boat for this; it is a paper plan.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'oce301-11',
    title: 'On the job: a charter boat owner’s request',
    minutes: 14,
    goals: [
      'Explain the U.S. rules that govern a small passenger vessel’s stability',
      'Check the heel from passengers crowding one side',
      'Answer a client honestly when a change needs approval',
    ],
    steps: [
      {
        say: "A charter boat owner emails you. She wants to add a fly bridge to her 16-meter boat and carry more passengers. She asks if it is fine.",
        board: {
          title: 'OCE 301 · Lesson 11: the client',
          lines: [
            'The case: a 16 m charter boat, 45 t',
            'The request: a fly bridge and more passengers',
            'The rules: U.S. Coast Guard, 46 CFR',
            'The answer: honest, with numbers',
          ],
        },
      },
      { say: "In the U.S. a boat carrying more than six paying passengers is an inspected small passenger vessel. Under 100 gross tons it falls under Subchapter T." },
      { say: "Her Certificate of Inspection, issued by the Coast Guard, states how many passengers she may carry. The owner cannot change that number herself." },
      {
        say: "Copy where her stability rules live. Small passenger vessels have their own part, which refers to the general stability rules.",
        board: {
          title: 'U.S. rules for her stability',
          lines: [
            '46 CFR Subchapter T: small passenger vessels',
            'Part 178: intact stability and seaworthiness',
            'Subchapter S (Parts 170–174): stability rules',
            'A simple proof test, or full calculations',
            'Changes that affect stability: Coast Guard review',
          ],
        },
      },
      { say: "Rules change, so always read the current text on the eCFR website rather than an old printout. Here we work the physics behind them." },
      {
        say: "First the fly bridge. It adds weight high up. Copy the sum: boat 45 t at KG 1.80 m, fly bridge 1.5 t at 4.5 m above the keel.",
        board: {
          title: 'Adding a fly bridge',
          lines: [
            'Moments: 45 × 1.80 = 81.0;  1.5 × 4.5 = 6.75',
            'New Δ = 46.5 t,  Σ = 87.75 t·m',
            'New KG = 87.75 ÷ 46.5 = 1.887 m',
            'G rises by about 9 cm, before any passenger boards',
          ],
        },
      },
      {
        check: {
          ask: 'Why is a fly bridge more of a stability concern than the same weight added in the bilge?',
          replies: ['It is heavier', 'It sits high, so it raises G and lowers GM', 'It changes the length', 'It adds free surface'],
          right: 1,
          why: 'Weight high up raises G. In the bilge, the same weight would lower G and add GM. Height matters as much as weight.',
        },
      },
      { say: "Next, the passengers. They are a moving weight. Current U.S. rules assume 185 pounds, about 84 kg, per person, more than older rules did." },
      { say: "That per-person weight was raised in the 2010s, because people had grown heavier. Some older boats lost passenger capacity when they were rechecked." },
      { say: "The worst case is everyone rushing to one rail to see a whale. The rules check that crowding heel against a limit." },
      {
        solve: {
          title: 'Heel from crowding',
          prompt: 'The boat, with fly bridge and full load, has Δ = 49 t and GM 1.10 m. Thirty passengers at 0.084 t each crowd 1.5 m to one side. What is the heel angle, in degrees?',
          answer: 4.0,
          tolerance: 0.05,
          unit: 'degrees',
          hints: [
            'w = 30 × 0.084 = 2.52 t. Moment = 2.52 × 1.5 = 3.78 t·m.',
            'tan φ = 3.78 ÷ (49 × 1.10) = 0.070. Take the arctangent.',
          ],
          solution: 'w = 2.52 t; moment = 3.78 t·m. tan φ = 3.78 ÷ (49 × 1.10) = 3.78 ÷ 53.9 = 0.070, so φ = 4.0°.',
          after: "A modest heel. But it only holds if her real GM is 1.10 m when fully loaded, and that needs the new KG proved.",
        },
      },
      { say: "So your numbers say it may work. But they are your estimate, not an approval. The real answer goes through the Coast Guard's marine inspection office." },
      { say: "The Coast Guard may ask for full calculations or a new stability test, and then reissue her certificate. Tell the owner that up front." },
      {
        check: {
          ask: 'The owner writes: “Just tell me it’s fine. The Coast Guard never checks.” What is the right reply?',
          replies: ['Agree, to keep the client', 'Say the numbers look promising, and that the change needs Coast Guard review first', 'Refuse to answer at all', 'Tell her to add ballast and not mention it'],
          right: 1,
          why: 'An engineer gives the honest result and the legal path. Signing off a change on passengers’ safety without review would put people at risk and break the rules.',
        },
      },
      {
        say: "A good reply to a client has a shape. Copy it.",
        board: {
          title: 'Replying to a client',
          lines: [
            'Thank her, and say what you checked',
            'Give the key numbers plainly',
            'Say what approval is needed, and why',
            'Offer the next step and its cost or time',
          ],
        },
      },
      {
        code: {
          title: 'Your reply to the owner',
          kind: 'write',
          prompt: 'Write the email to the charter boat owner: what you checked, the new KG or heel angle, and that the change needs Coast Guard review.',
          starter: 'Hi, it’s fine, go ahead.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the Coast Guard', uses: 'Coast Guard' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Mentions the fly bridge', uses: 'fly ?bridge', flags: 'i' },
            { name: 'Mentions passengers', uses: 'passenger', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
          ],
          hints: [
            'Open with thanks and what you looked at: the fly bridge weight and the passenger crowding.',
            'Give the KG rise of about 9 cm and the 4 degree heel, then say the Coast Guard must review the change before more passengers board.',
          ],
          solution: 'Thank you for sending the plans. I checked how the fly bridge and more passengers would affect her stability. The fly bridge raises her center of gravity by about 9 cm. If her GM is 1.1 m when fully loaded, thirty passengers crowding one rail would heel her about 4 degrees, which looks acceptable. These are my estimates, not an approval. Because the change affects stability, the Coast Guard must review it before she carries more passengers, and they may ask for a new stability test. I can prepare the calculations for their review next week.',
          review: 'A good reply is warm and honest: what was checked, the key numbers, and a clear statement that Coast Guard review is needed before the change is used.',
          after: "Clear, kind and honest. Clients trust the engineer who tells them the real path.",
        },
      },
      {
        note: {
          prompt: 'Write in your own words why an engineer’s estimate is not the same as an approval.',
          example: 'An estimate is my calculation; approval comes from the authority, here the Coast Guard, after it reviews the data and sometimes a test.',
        },
      },
      { pause: "Questions about the client case? Much of naval architecture is exactly this: a small boat, an owner and an honest answer." },
    ],
    recap: [
      'In the U.S., a small passenger vessel under 100 gross tons is inspected under 46 CFR Subchapter T; stability is in Part 178 and Subchapter S.',
      'Weight added high, like a fly bridge, raises KG and costs GM.',
      'Passenger crowding heel: tan φ = w d ÷ (Δ × GM), with the per-person weight the current rules set.',
      'Give clients honest numbers and the approval path; an estimate is not an approval.',
    ],
    words: [
      { term: 'Subchapter T', means: 'The U.S. rules for small passenger vessels under 100 gross tons.' },
      { term: 'Certificate of Inspection', means: 'The Coast Guard document that sets an inspected vessel’s limits, such as passengers.' },
      { term: 'fly bridge', means: 'An open upper steering deck added above a boat’s cabin.' },
      { term: 'passenger crowding', means: 'The heeling case where all passengers move to one side.' },
      { term: 'eCFR', means: 'The free official website of the current U.S. Code of Federal Regulations.' },
    ],
    homework: {
      deed: 'Find and summarize the current U.S. stability rule for a passenger boat',
      how: 'Go to the eCFR site and open Title 46, Part 178. Read its table of contents and one section on stability. Write half a page: who the rule covers, what kind of test or calculation it asks for, and one thing that surprised you. Save it with the date you read it, since rules change.',
      link: 'https://www.ecfr.gov/current/title-46/chapter-I/subchapter-T/part-178',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'oce301-12',
    title: 'On the job: learning from a capsize',
    minutes: 14,
    goals: [
      'Read a real marine casualty report and its stability finding',
      'Show how one wrong entry can take away a ship’s GM',
      'Write a short, fair finding for an investigation',
    ],
    steps: [
      {
        say: "Engineers learn the most from ships that were lost. Today you read a real U.S. case the way an investigator would: facts first, then cause.",
        board: {
          title: 'OCE 301 · Lesson 12: a real capsize',
          lines: [
            'The ship: vehicle carrier Golden Ray',
            'Where and when: St. Simons Sound, Georgia, 2019',
            'Who investigated: the NTSB',
            'What we look for: what failed, and why',
          ],
        },
      },
      { say: "On September 8, 2019, the Golden Ray left Brunswick, Georgia, loaded with cars. In a turn in the sound she heeled over and capsized." },
      { say: "All 24 people aboard survived. Four engine crew were trapped inside the hull and were cut free the next day. The wreck took over two years to remove." },
      {
        say: "The NTSB, America's independent investigators, published its report in 2021. Copy its main findings, in plain words.",
        board: {
          title: 'What the NTSB found',
          lines: [
            'Ballast was entered wrongly in the stability program',
            'So her real GM was too small for the criteria',
            'The turn heeled her past the point of recovery',
            'An open door low in the hull let water in',
            'No effective check on the stability figures',
          ],
        },
      },
      { say: "Notice what the cause was not. Not a storm, not a broken hull. A ship sailed with less GM than everyone thought, because of a data entry." },
      { say: "That is lesson nine's draft check in real life. The numbers on the screen and the ship in the water must agree, and someone must look." },
      {
        check: {
          ask: 'Which single habit from this class would most likely have caught the Golden Ray’s error before sailing?',
          replies: ['Simpson’s rule by hand', 'Comparing tank soundings and drafts with the computer’s inputs', 'A trim calculation', 'Reading the IMO code again'],
          right: 1,
          why: 'The computer was right about the numbers it was given. Checking real tank contents and drafts against its inputs is how a wrong entry is found.',
        },
      },
      {
        say: "Let us show how a wrong entry hides lost GM. These are teaching numbers, not the ship's. Copy the planned condition.",
        board: {
          title: 'Teaching example: planned condition',
          lines: [
            'Δ 30,000 t,  KG 12.00 m,  KM 13.00 m',
            'GM planned = 1.00 m',
            'Includes 600 t of ballast at VCG 1.0 m',
            'Really aboard: only 100 t of that ballast',
          ],
        },
      },
      {
        solve: {
          title: 'The GM that was really there',
          prompt: 'Take away the 500 t of ballast that was not there, at VCG 1.0 m, from the planned 30,000 t at KG 12.00 m. With KM still 13.00 m, what was her real GM, in meters?',
          answer: 0.814,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'Moments: 30,000 × 12.00 = 360,000; remove 500 × 1.0 = 500.',
            'KG = 359,500 ÷ 29,500 = 12.186 m. Then GM = 13.00 − KG.',
          ],
          solution: 'Moment = 360,000 − 500 = 359,500 t·m. Δ = 29,500 t. KG = 359,500 ÷ 29,500 = 12.186 m. GM = 13.00 − 12.186 = 0.814 m, about 0.19 m less than planned.',
          after: "Low ballast is what holds G down. Lose some on paper, and the real ship is less stable than the printout says.",
        },
      },
      { say: "A 0.19 m gap sounds small. On a tall car carrier with a big wind area, it can be the difference between passing and failing the criteria." },
      { say: "In a steady turn a ship heels outward, more at speed. With a healthy GM that heel is small. With too little, it grows and does not come back." },
      { say: "The second lesson is about doors. Stability sums assume openings are shut. Once water floods in through one, the curve you computed no longer holds." },
      {
        say: "Investigators write in a careful, fair voice. Copy the rules of a good finding.",
        board: {
          title: 'Writing a finding',
          lines: [
            'Facts first, each one checkable',
            'Cause stated plainly, without blame words',
            'What made it worse, separately',
            'A recommendation someone can act on',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence fits an investigation report best?',
          replies: ['The careless mate wrecked the ship', 'Ballast entered in the program did not match the tanks, so GM was overstated', 'Nobody could have known', 'Computers cannot be trusted'],
          right: 1,
          why: 'A finding states the fact and its effect without blame words. Investigations aim to prevent the next accident, not to punish.',
        },
      },
      { say: "NTSB reports are free online, with the full docket of data. Reading them is one of the best ways to learn this work. Many engineers read one a month." },
      {
        code: {
          title: 'A finding in your words',
          kind: 'write',
          prompt: 'Write a short finding on the Golden Ray in an investigator’s voice: what happened, the stability cause, what made it worse, and one recommendation.',
          starter: 'The crew messed up and the ship sank.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names GM or stability', uses: '\\bGM\\b|stability', flags: 'i' },
            { name: 'Names ballast', uses: 'ballast', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|should', flags: 'i' },
            { name: 'No blame words', lacks: 'careless|stupid|messed|incompetent', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
          ],
          hints: [
            'Start with the facts: the ship, the place, the date and the capsize during a turn.',
            'Then the cause: ballast was entered wrongly, so GM was smaller than calculated. Then the open door, then a recommendation about checking stability figures.',
          ],
          solution: 'On September 8, 2019, the vehicle carrier Golden Ray capsized during a turn in St. Simons Sound, Georgia. Ballast quantities entered in the stability program did not match what was in the tanks. As a result, her real GM was smaller than calculated and did not meet the stability criteria. An open door low in the hull let water in and made the capsize worse. Operators should require an independent check of stability inputs against tank soundings and draft readings before departure.',
          review: 'A good finding is factual and fair: the event, the stability cause with ballast and GM, what made it worse, and a practical recommendation, with no blame words.',
          after: "That is the voice of a report that prevents the next one.",
        },
      },
      {
        explain: {
          ask: 'Explain how a ship can capsize even though her loading computer said she was stable.',
          look: ['input', 'ballast', 'GM', 'check'],
          model: 'The computer only knows what it is told. If a tank entry is wrong, its KG and GM are wrong, and the real ship can have far less stability than the printout shows.',
        },
      },
      { pause: "Questions on the case? It is a hard one. Twenty-four people lived, and the lesson it teaches has saved others since." },
    ],
    recap: [
      'The Golden Ray capsized in 2019 because her real GM was smaller than calculated, after ballast was entered wrongly.',
      'Low weight counted on paper but not really aboard hides a higher real KG: a printout is only as good as its inputs.',
      'Open doors and openings invalidate the stability curve once water gets in.',
      'Findings state facts and causes fairly, without blame, and end in a recommendation.',
    ],
    words: [
      { term: 'NTSB', means: 'The National Transportation Safety Board, the U.S. independent accident investigator.' },
      { term: 'downflooding', means: 'Water entering the hull through an opening as a ship heels.' },
      { term: 'tank sounding', means: 'A measured depth of liquid in a tank, used to find how much it holds.' },
      { term: 'finding', means: 'A fact or cause an investigation states in its report.' },
      { term: 'docket', means: 'The public file of evidence and data behind an investigation.' },
    ],
    homework: {
      deed: 'Read an NTSB marine report and write a half-page finding',
      how: 'Go to the NTSB website and find a marine investigation report that involves stability, such as the Golden Ray or a fishing vessel capsize. Read the summary and probable cause. Write half a page in a fair investigator’s voice: facts, cause, what made it worse, and one recommendation. Note the report number.',
      link: 'https://www.ntsb.gov',
    },
  },

  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'oce301-13',
    title: 'Your project: plan a model barge and its booklet',
    minutes: 13,
    goals: [
      'Choose a model hull you can build and test safely at home',
      'Predict its draft, KB, BM and KM before it touches water',
      'Write a project plan with a question, a method and a data sheet',
    ],
    steps: [
      {
        say: "For four lessons you do one real project and keep it: a model barge, tested like a ship, with its own one-page stability booklet at the end.",
        board: {
          title: 'OCE 301 · Lesson 13: plan the project',
          lines: [
            '13 plan it: the hull, the predictions, the method',
            '14 do it: float it, read the draft, incline it',
            '15 check it: compare, find the errors, improve',
            '16 show it: a stability booklet you can share',
          ],
        },
      },
      { say: "The hull is a straight-sided plastic food box. It is free, it does not soak up water, and a box is exactly the hull you studied in unit one." },
      { say: "Keep the project small on purpose. A finished small project, checked and written up, is worth more than a grand one never done." },
      {
        say: "Here is the example box I will use beside yours. Copy it, then measure your own box the same way.",
        board: {
          title: 'The example model',
          lines: [
            'Box 0.20 m long, 0.14 m wide, 0.08 m high',
            'Box mass 0.10 kg; ballast: a 0.50 kg cup of washers',
            'Total Δ = 0.60 kg, in fresh water (1,000 kg/m³)',
            'Waterplane Aw = 0.20 × 0.14 = 0.028 m²',
          ],
        },
      },
      { say: "Measure the outside, and check the sides are really vertical. Many boxes taper a little. Note how much; it will matter in lesson fifteen." },
      { say: "Weigh the box and the ballast on a kitchen scale. Use a small cup packed with steel washers as ballast: heavy, cheap, and nothing in it sloshes." },
      {
        solve: {
          title: 'Predict the draft',
          prompt: 'The example model has Δ = 0.60 kg and a waterplane of 0.028 m², floating in fresh water at 1,000 kg/m³. What draft do you predict, in millimeters?',
          answer: 21.4,
          tolerance: 0.2,
          unit: 'mm',
          hints: [
            'Volume = 0.60 ÷ 1,000 = 0.0006 m³.',
            'Draft = 0.0006 ÷ 0.028 m. Convert to millimeters.',
          ],
          solution: 'Volume = 0.60 ÷ 1,000 = 0.0006 m³. Draft = 0.0006 ÷ 0.028 = 0.02143 m = 21.4 mm.',
          after: "About 21 millimeters. Write it on the data sheet now, before you float anything, so you cannot fool yourself later.",
        },
      },
      {
        say: "Now the stability numbers. They are the box formulas from lesson two, in millimeters. Copy them.",
        board: {
          title: 'Predicted stability',
          lines: [
            'KB = T ÷ 2 = 10.7 mm',
            'BM = B² ÷ (12T) = 140² ÷ (12 × 21.4)',
            'KM = KB + BM',
            'KG: found by the inclining next lesson',
          ],
        },
      },
      {
        solve: {
          title: 'Predict KM',
          prompt: 'With B = 140 mm and T = 21.4 mm, find BM = B² ÷ (12T), then KM = KB + BM, with KB = 10.7 mm. What is KM, in millimeters?',
          answer: 87,
          tolerance: 0.6,
          unit: 'mm',
          hints: [
            'BM = 19,600 ÷ 256.8 = 76.3 mm.',
            'KM = 10.7 + 76.3.',
          ],
          solution: 'BM = 140² ÷ (12 × 21.4) = 19,600 ÷ 256.8 = 76.3 mm. KM = 10.7 + 76.3 = 87.0 mm.',
          after: "KM is 87 mm, above the box's own height. That is normal for a wide, shallow hull.",
        },
      },
      {
        check: {
          ask: 'Your box is 80 mm high and KM is 87 mm. Where must G be for the model to float upright?',
          replies: ['Anywhere inside the box, since KM is higher', 'Below 87 mm, and the lower the better for stability', 'Exactly at 87 mm', 'Above 87 mm'],
          right: 1,
          why: 'Positive GM needs G below M. Any G inside an 80 mm box is below 87 mm, but how far below sets how stable it is.',
        },
      },
      { say: "Next, the method. You will float it, read the draft, then do an inclining: move a small known weight across and measure the heel." },
      { say: "It is the same test as the ferry's in lesson ten, at the scale of a sink. The physics does not care how big the hull is." },
      {
        say: "Copy the kit list. Everything is in most homes, and none of it is dangerous.",
        board: {
          title: 'The kit',
          lines: [
            'Sink, tub or storage bin of water',
            'Kitchen scale; ruler or calipers; tape',
            'Pendulum: thread and a small nut on a stick',
            'Or a free level app on your phone',
            'Coins or washers as the shifting weight',
          ],
        },
      },
      { say: "Safety is part of the plan. Wipe spills so nobody slips. If small children live with you, never leave the water standing, not even for a minute." },
      {
        check: {
          ask: 'Why write your predictions on the data sheet before the first test?',
          replies: ['It makes the sheet look full', 'So the test truly checks the theory, and you cannot adjust it afterward', 'Because the scale needs them', 'It is not needed'],
          right: 1,
          why: 'A prediction written first is a real test. Written after, it tends to drift toward what you saw, and you learn nothing.',
        },
      },
      {
        say: "Last, the data sheet. It has one row per reading, and a space to note anything odd. Copy its columns.",
        board: {
          title: 'The data sheet',
          lines: [
            'Reading | what moved | distance | deflection | tan φ',
            'Drafts: both ends, both sides',
            'Notes: ripples, sticking, anything odd',
          ],
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan: the hull and its size, your predicted draft and KM, the method, and one safety step.',
          starter: 'I will float a box.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives a predicted draft', uses: 'draft', flags: 'i' },
            { name: 'Names KM', uses: '\\bKM\\b' },
            { name: 'Names the inclining', uses: 'inclin', flags: 'i' },
            { name: 'Has a safety step', uses: 'safe|spill|child', flags: 'i' },
            { name: 'Three to seven sentences', sentences: [3, 7] },
          ],
          hints: [
            'Start with the hull: a plastic box, its size and mass with ballast.',
            'Then the numbers (draft 21.4 mm, KM 87 mm), the inclining method, and wiping spills or watching children.',
          ],
          solution: 'My hull is a plastic food box 0.20 m long, 0.14 m wide and 0.08 m high, ballasted to 0.60 kg. I predict a draft of 21.4 mm in fresh water and a KM of 87 mm. I will float it in a storage bin, read the draft at both ends, and then do an inclining with coins and a thread pendulum to find GM and KG. I will wipe up spills and empty the bin as soon as I finish.',
          review: 'A good plan names the hull and its measurements, gives the predicted draft and KM, describes the inclining method, and includes a real safety step.',
          after: "A plan someone else could follow. That is what makes it engineering.",
        },
      },
      {
        note: {
          prompt: 'Write the question your project answers, in one sentence.',
          example: 'How stable is my model barge, and does the measured GM match the one I predict from its shape and weights?',
        },
      },
      { pause: "Questions on the plan? Choose your box this week. Next lesson, it goes in the water." },
    ],
    recap: [
      'The project: a model barge tested like a ship, ending in a one-page stability booklet.',
      'Predict before you test: draft = Δ ÷ (ρ Aw), KB = T ÷ 2, BM = B² ÷ (12T), KM = KB + BM.',
      'A data sheet and a written method let anyone repeat the test.',
      'Safety first: wipe spills, and never leave standing water near small children.',
    ],
    words: [
      { term: 'project plan', means: 'A short page of the question, method, predictions and safety steps.' },
      { term: 'data sheet', means: 'A table prepared before a test to record every reading.' },
      { term: 'prediction', means: 'A number worked out before the test, to be checked by it.' },
      { term: 'ballast cup', means: 'In the project, a cup packed with washers used as a known, movable weight.' },
    ],
    homework: {
      deed: 'Choose your model hull, measure it and write the plan',
      how: 'Pick a straight-sided plastic box. Measure its length, width and height, and weigh it with the ballast you will use. Work out its predicted draft, KB, BM and KM. Write a one-page plan with the question, the kit, the method, a blank data sheet and your safety steps. Keep it for the next three lessons.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'oce301-14',
    title: 'Your project: float it and incline it',
    minutes: 14,
    goals: [
      'Read your model’s drafts and compare them with the prediction',
      'Run an inclining at home and record every reading',
      'Find your model’s GM and KG from the readings',
    ],
    steps: [
      {
        say: "Today the model goes in the water. You will read its draft, then incline it, and come out with its real GM and KG.",
        board: {
          title: 'OCE 301 · Lesson 14: do it',
          lines: [
            'Float it: read four drafts',
            'Incline it: shift a weight, read the heel',
            'GM = w × d ÷ (Δ × tan φ)',
            'KG = KM − GM',
          ],
        },
      },
      { say: "Lower the model in gently and let the water settle. Read the draft at both ends on both sides, then average. One side alone can fool you." },
      { say: "Tape a strip of paper ruler inside each end, or read from outside with the ruler held upright. Read at eye level with the water, not from above." },
      { say: "The example model reads 21, 22, 22 and 22 mm: about 21.8 mm, against 21.4 predicted. Under two percent apart. A good start." },
      {
        check: {
          ask: 'Your model reads 21 mm at one end and 27 mm at the other. What should you do before inclining?',
          replies: ['Incline it anyway', 'Center the ballast until it floats level, then read again', 'Add more ballast to the low end', 'Average them and go on'],
          right: 1,
          why: 'A big trim means the ballast is off center lengthways. Level the model first, so the waterplane is the one your sums assumed.',
        },
      },
      {
        say: "Set up the pendulum. Tape a stick upright to the box, hang a thread with a nut, and mark a scale under it. Copy the example setup.",
        board: {
          title: 'The example inclining',
          lines: [
            'Shifting weight w = 0.02 kg (a few coins)',
            'Moved d = 0.10 m across',
            'Pendulum length 0.20 m; deflection 16 mm',
            'tan φ = 16 ÷ 200 = 0.080',
          ],
        },
      },
      { say: "A phone level app works too. Lay the phone flat in the middle and read the angle. Take its tangent. Keep the phone's weight in Δ." },
      {
        lab: {
          title: 'Practice the home inclining',
          at: 2,
          intro: "Come over to the wave tank. Dana has a box model just like yours, with a thread pendulum. Practice the moves here before you do them at home.",
          steps: [
            { do: 'Float the box and let it settle', see: 'The thread hangs at zero. Small ripples make it sway; Dana waits until it is still.' },
            { do: 'Move the coins 0.10 m to one side', see: 'The box heels gently. The thread settles 16 mm off zero after a few seconds.' },
            { do: 'Move them back, then to the other side', see: 'The thread returns to zero, then reads 16 mm the other way. Both sides agree.' },
            { do: 'Choose what to record', ask: 'One reading was 19 mm while someone bumped the bin. What do you do?', replies: ['Note it, find the cause and repeat the shift', 'Erase it', 'Average it in'], right: 0, why: 'A bumped reading is a known error. Note it, then repeat. Erasing data is never right, and averaging it in spoils the result.' },
          ],
          record: 'Why do you shift the weight to both sides, not just one?',
          after: "Both sides agreeing tells you the model was upright and the readings are honest. Now do it at home.",
        },
      },
      {
        solve: {
          title: 'GM of the example model',
          prompt: 'The example model has Δ = 0.60 kg. Moving 0.02 kg across 0.10 m gives tan φ = 0.080. What is its GM, in millimeters?',
          answer: 41.7,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'GM = w d ÷ (Δ tan φ) = (0.02 × 0.10) ÷ (0.60 × 0.080).',
            '0.002 ÷ 0.048 m. Convert to millimeters.',
          ],
          solution: 'GM = 0.002 ÷ 0.048 = 0.0417 m = 41.7 mm.',
          after: "About 42 mm. Now the step every inclining exists for: KG.",
        },
      },
      {
        solve: {
          title: 'KG of the example model',
          prompt: 'The example model’s KM is 87.0 mm and its measured GM is 41.7 mm. There are no free surfaces. What is its KG, in millimeters?',
          answer: 45.3,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'KG = KM − GM.',
            '87.0 − 41.7.',
          ],
          solution: 'KG = KM − GM = 87.0 − 41.7 = 45.3 mm above the bottom of the box.',
          after: "That is the number you could not measure with a ruler. The water told you.",
        },
      },
      { say: "Do several shifts, not one: 1, 2 and 3 coins, both sides. Then plot tan φ against moment as in lesson ten. A straight line means good data." },
      {
        say: "Use the slope, as the shipyard did. Copy it.",
        board: {
          title: 'Using all the shifts',
          lines: [
            'Plot tan φ (up) against moment w × d (across)',
            'Draw the best straight line through zero',
            'GM = 1 ÷ (Δ × slope)',
            'A point off the line: note it and repeat',
          ],
        },
      },
      { say: "Take a photo of the setup and of the data sheet. Photos are part of the evidence, and your booklet will need them." },
      { say: "Keep the shifts small, so the heel stays a few degrees. At big angles the deck edge or the sides change things, and GM sin φ no longer holds." },
      {
        check: {
          ask: 'Your readings give GM = 42 mm from one shift and 41 mm from the slope of six shifts. Which do you report?',
          replies: ['The one shift, because it is bigger', 'The slope of six shifts, because it uses all the data', 'Neither', 'Their sum'],
          right: 1,
          why: 'The slope uses every reading and averages out small errors. Report it, and keep the single values in the data sheet.',
        },
      },
      { say: "If your GM came out negative, or the model will not stand upright, your G is too high. Lower the ballast and start again. That is data too." },
      {
        say: "Before you pack up, check your sheet has everything. Copy the list.",
        board: {
          title: 'Before you empty the bin',
          lines: [
            'Four drafts, and their mean',
            'Every shift: weight, distance, reading',
            'Δ, including pendulum and phone',
            'Photos of setup and sheet',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how your inclining found KG without measuring the center of gravity directly.',
          look: ['heel', 'GM', 'KM', 'moment'],
          model: 'A known moment heels the model by an angle that depends on GM, so GM = w d ÷ (Δ tan φ). KM comes from the hull shape, so KG = KM − GM.',
        },
      },
      { pause: "Questions before you try it at home? Take your time with each reading; still water is worth the wait." },
    ],
    recap: [
      'Read drafts at both ends and both sides, and level the model before inclining.',
      'GM = w d ÷ (Δ tan φ); with several shifts, GM = 1 ÷ (Δ × slope).',
      'KG = KM − GM gives the center of gravity you cannot measure with a ruler.',
      'Record every reading, note odd ones and repeat them; never erase data.',
    ],
    words: [
      { term: 'mean draft', means: 'The average of drafts read at several places on the hull.' },
      { term: 'pendulum deflection', means: 'How far the pendulum’s thread moves along its scale.' },
      { term: 'heeling moment', means: 'The shifted weight times the distance it moved.' },
      { term: 'best-fit line', means: 'The straight line that passes closest to all the plotted points.' },
    ],
    homework: {
      deed: 'Float and incline your model, and fill in the data sheet',
      how: 'Float your model in a sink or bin. Read four drafts and average them. Rig a thread pendulum or use a phone level app. Shift coins 1, 2 and 3 at a time to each side and record each reading. Work out GM from the slope and KG = KM − GM. Photograph the setup and the sheet. Wipe up and empty the water when done.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'oce301-15',
    title: 'Your project: check the result and improve it',
    minutes: 13,
    goals: [
      'Compare measured GM with GM predicted from weighed parts',
      'Name the likely sources of error and their size',
      'Improve the model’s stability and measure the gain',
    ],
    steps: [
      {
        say: "You have a measured GM. Now check it a second way, find out why the two disagree, and make the model better.",
        board: {
          title: 'OCE 301 · Lesson 15: check and improve',
          lines: [
            'Second method: KG from weighed parts',
            'Compare: percent difference',
            'Explain the gap: list the errors',
            'Improve: lower G, then measure again',
          ],
        },
      },
      { say: "The second method is the weights table from lesson six, in grams and millimeters. Weigh each part and estimate its center height." },
      { say: "Find a part's center height by balancing it on its side across a pencil. For the cup of washers, use half the stack's height plus the cup's base." },
      {
        say: "Copy the example table. The box's center is a little below half its height, since the bottom is thicker.",
        board: {
          title: 'KG from weighed parts',
          lines: [
            'Box 0.10 kg at 35 mm → 3.5 kg·mm',
            'Ballast cup 0.50 kg at 44 mm → 22.0 kg·mm',
            'KG = 25.5 ÷ 0.60 = 42.5 mm',
            'GM predicted = 87.0 − 42.5 = 44.5 mm',
          ],
        },
      },
      {
        solve: {
          title: 'How far apart?',
          prompt: 'Predicted GM is 44.5 mm and measured GM is 41.7 mm. What is the percent difference, relative to the measured value?',
          answer: 6.7,
          tolerance: 0.15,
          unit: '%',
          hints: [
            'Difference = 44.5 − 41.7 = 2.8 mm.',
            '2.8 ÷ 41.7 × 100.',
          ],
          solution: 'Difference = 2.8 mm. 2.8 ÷ 41.7 = 0.067, so about 6.7%.',
          after: "Under ten percent, with kitchen tools. Now ask why there is a gap at all.",
        },
      },
      { say: "Engineers do not hide a gap; they explain it. List each possible error, which way it pushes, and roughly how big it might be." },
      {
        say: "Here are the usual suspects for this project. Copy them, then add your own.",
        board: {
          title: 'Sources of error',
          lines: [
            'Sides that taper: Aw changes with draft',
            'Water splashed into the box: free surface',
            'Center heights guessed, not measured',
            'Pendulum read to ±1 mm out of 16',
            'Ripples and a thread that sticks',
          ],
        },
      },
      {
        check: {
          ask: 'Say you had used a half-full jar of water as ballast instead. Which way would that push the measured GM?',
          replies: ['Up, because water is heavy', 'Down: the sloshing water acts like a higher G', 'No effect at all', 'It only changes the draft'],
          right: 1,
          why: 'A half-full jar has a free surface, so the measured GM is the fluid GM, smaller than the solid one. Fill the jar to the top, or use sand.',
        },
      },
      { say: "Find the size. Say the jar is 60 mm across inside. For a round surface, i = π d⁴ ÷ 64 = 0.64 × 10⁻⁶ m⁴. The loss is ρ i ÷ Δ, about 1 mm." },
      { say: "A reading error of 1 mm in 16 is about 6 percent by itself. So most of our gap is probably the pendulum. Bigger shifts would shrink it." },
      {
        check: {
          ask: 'Which change would most improve the accuracy of your inclining?',
          replies: ['A longer pendulum, so the same heel gives a bigger reading', 'A smaller weight shift', 'Testing in moving water', 'Reading only one side'],
          right: 0,
          why: 'A longer pendulum magnifies the deflection, so the same ±1 mm reading error is a smaller share of it. Bigger, safe shifts help the same way.',
        },
      },
      { say: "Now improve the model itself. Its ballast cup stands on a block. Take the block out and set the cup on the floor of the box: 30 mm lower." },
      {
        solve: {
          title: 'GM after lowering the ballast',
          prompt: 'Lowering the 0.50 kg ballast cup by 30 mm in the 0.60 kg model lowers G by w d ÷ Δ. Starting from the measured GM of 41.7 mm, what should the new GM be, in millimeters?',
          answer: 66.7,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'G falls by 0.50 × 30 ÷ 0.60 = 25 mm.',
            'GM rises by the same: 41.7 + 25.',
          ],
          solution: 'G falls by 0.50 × 30 ÷ 0.60 = 25 mm. KM is unchanged, since Δ and the hull are the same, so GM = 41.7 + 25 = 66.7 mm.',
          after: "Predict it, then incline again. If you measure near 67 mm, your whole method holds up.",
        },
      },
      { say: "Notice the same rule as the loll in Dana's tank and the Golden Ray: keep weight low. The project shows it with your own hands." },
      { say: "Then incline it again, the same way, and compare the new GM with the prediction. Two conditions that both check out make a strong result." },
      {
        say: "Record the before and after side by side. Copy the layout.",
        board: {
          title: 'Before and after',
          lines: [
            'Condition | KG | GM predicted | GM measured',
            'As built:  42.5 | 44.5 | 41.7 mm',
            'Ballast lowered:  17.5 | 69.5 | (your reading)',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your own model’s two GM values, the percent difference, and the error you think matters most.',
          example: 'Predicted 44.5 mm, measured 41.7 mm, 6.7% apart. Largest error: reading the pendulum to ±1 mm on a 16 mm swing.',
        },
      },
      { pause: "Questions about checking and improving? This is the part most projects skip, and it is the part employers ask about." },
    ],
    recap: [
      'Check a measurement a second way: here, KG from weighed parts against KG from the inclining.',
      'Express the gap as a percent, then list each error, its direction and its rough size.',
      'A longer pendulum and bigger safe shifts cut reading error; a dry box, with no water inside, removes free surface.',
      'Lowering weight w by d lowers G by w d ÷ Δ and raises GM by the same amount.',
    ],
    words: [
      { term: 'percent difference', means: 'The gap between two values as a percent of the reference one.' },
      { term: 'source of error', means: 'Something in a test that can push the result away from the truth.' },
      { term: 'reading error', means: 'The uncertainty in reading a scale, such as ±1 mm.' },
      { term: 'validation', means: 'Checking a result by an independent second method.' },
    ],
    homework: {
      deed: 'Check your model’s GM a second way and improve it',
      how: 'Weigh each part of your model and estimate each center height. Work out KG and the predicted GM, and the percent difference from your measured GM. List three sources of error. Then lower your ballast, predict the new GM, incline the model again and record the result beside the prediction. Photograph the new setup.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'oce301-16',
    title: 'Your project: the booklet, and showing your work',
    minutes: 13,
    goals: [
      'Finish a one-page stability booklet for your model',
      'Set a safe loading limit from its hydrostatics',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: "Last lesson. You turn your work into a one-page stability booklet, like a real ship's, and learn how to talk about it.",
        board: {
          title: 'OCE 301 · Lesson 16: finish and show',
          lines: [
            'The booklet: one page, five parts',
            'A loading limit from the hydrostatics',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: "Copy the booklet's parts. Each is a small version of a real ship's booklet from lesson nine.",
        board: {
          title: 'Your stability booklet',
          lines: [
            'Particulars: size, lightship, photo',
            'Hydrostatics: draft, TPC, KB, BM, KM',
            'Inclining: readings, plot, GM, KG',
            'Conditions: as built and improved',
            'Limits: the most load it may carry',
          ],
        },
      },
      { say: "Particulars and hydrostatics you already have. Add the model's TPC: in fresh water each millimeter of sinkage takes 1,000 × 0.028 × 0.001 kg = 28 g." },
      {
        say: "Now a limit. Real ships keep freeboard. Set yours: the draft may not go past 50 mm, leaving 30 mm of the box's 80 mm side dry.",
        board: {
          title: 'A loading limit',
          lines: [
            'Maximum draft 50 mm (30 mm freeboard)',
            'Δ at 50 mm = 1,000 × 0.028 × 0.050 kg',
            'Allowed added load = that Δ − 0.60 kg',
            'Loaded low and centered only',
          ],
        },
      },
      {
        solve: {
          title: 'The most the model may carry',
          prompt: 'The example model has Aw = 0.028 m² and Δ = 0.60 kg, in fresh water. With a maximum draft of 50 mm, how many grams of load may be added?',
          answer: 800,
          tolerance: 5,
          unit: 'grams',
          hints: [
            'Δ at 50 mm = 1,000 × 0.028 × 0.050 = 1.40 kg.',
            '1.40 − 0.60 kg, in grams.',
          ],
          solution: 'Δ at the limit = 1,000 × 0.028 × 0.050 = 1.40 kg. Added load = 1.40 − 0.60 = 0.80 kg = 800 g. Check with TPC: (50 − 21.4) mm × 28 g/mm = 801 g.',
          after: "Eight hundred grams, with two methods agreeing. That limit goes in the booklet in bold.",
        },
      },
      {
        check: {
          ask: 'Why does the limit say “loaded low and centered only”?',
          replies: ['The draft limit says nothing about G; load placed high or off center changes GM', 'Because the scale reads only centered loads', 'It does not matter where the load goes', 'Because TPC changes off center'],
          right: 0,
          why: 'The draft limit checks freeboard only. A load placed high raises G and cuts GM; off center it causes a list. A real booklet states its assumptions too.',
        },
      },
      { say: "Make it one page. Clear headings, every number with its unit, photos small, and the limit easy to find. A reader should get it in a minute." },
      { say: "Put it somewhere people can see it: a PDF in your portfolio, a post with photos, or a printed page in a folder you bring to interviews." },
      { say: "Ask one person to read it cold, with no help from you. Every question they ask shows a line the booklet should answer on its own." },
      {
        say: "On a résumé, name what you did, the tools and the result. Copy the example, then write your own.",
        board: {
          title: 'On your résumé',
          lines: [
            'Built and inclined a model barge; found GM and KG',
            'Checked by a second method within 7%',
            'Raised GM 60% by lowering ballast',
            'Wrote a one-page stability booklet',
          ],
        },
      },
      {
        code: {
          title: 'Your project in a paragraph',
          kind: 'write',
          prompt: 'Write a short portfolio paragraph about your project: what you built, how you tested it, what you found and what you improved.',
          starter: 'I did a project about boats.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Names GM', uses: '\\bGM\\b' },
            { name: 'Names the inclining', uses: 'inclin', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what improved', uses: 'improv|raised|lowered|increased', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Start with the build: a model barge from a plastic box, ballasted to 0.60 kg.',
            'Then the inclining and GM, the 7% check, and the gain from lowering the ballast.',
          ],
          solution: 'I built a model barge from a plastic box ballasted to 0.60 kg and predicted its draft and KM from its shape. An inclining experiment with a thread pendulum gave a GM of 41.7 mm and a KG of 45.3 mm. A second estimate from weighed parts agreed within 7%. Lowering the ballast by 30 mm raised GM to about 67 mm, and I wrote a one-page stability booklet with a safe loading limit.',
          review: 'A good paragraph says what was built, the method, the key numbers and the improvement, briefly and without jargon a reader cannot follow.',
          after: "That paragraph shows a hiring manager you can test a thing, check it and say what it means.",
        },
      },
      { say: "In an interview, someone may ask you to explain GM to a non-engineer. Practice one sentence: how far below the tipping point the weight sits." },
      { say: "They may also ask about teamwork or tools. Say how you planned, recorded and checked, and that you used a spreadsheet for the weights table." },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the best answer?',
          replies: ['Nothing went wrong', 'Name a real error, its size, and what you changed because of it', 'Blame the equipment', 'Change the subject to the result'],
          right: 1,
          why: 'Interviewers want to see that you check your work and learn from it. A real error, measured and fixed, is a strong answer.',
        },
      },
      { say: "What next? OCE 303 takes you into resistance and propellers. SNAME, the naval architects' society, has student membership and free papers." },
      { say: "To go further, try a hull design program with a free version, such as DELFTship. Model your box, then a real boat, and compare the hydrostatics." },
      {
        note: {
          prompt: 'Write your one-sentence explanation of GM for a non-engineer, and one thing you want to learn next.',
          example: 'GM is how far the weight sits below the point a boat pivots around when it leans; more means it springs back harder. Next: propellers.',
        },
      },
      { pause: "Any last questions? You can now float a hull on paper, prove it stays upright, and show someone the proof." },
    ],
    recap: [
      'A stability booklet gives particulars, hydrostatics, the inclining, the conditions and the limits.',
      'A draft limit sets the most load: Δ at the limit draft minus the present Δ, checked with TPC.',
      'Show the project with numbers: what you built, how you tested and checked it, what you improved.',
      'Next steps: OCE 303, SNAME student membership, and a hull design program with a free version.',
    ],
    words: [
      { term: 'particulars', means: 'A vessel’s main facts: size, weight and type.' },
      { term: 'loading limit', means: 'The most a vessel may carry, set by freeboard, stability or strength.' },
      { term: 'portfolio', means: 'A collection of your work shown to employers or schools.' },
      { term: 'SNAME', means: 'The Society of Naval Architects and Marine Engineers.' },
    ],
    homework: {
      deed: 'Finish your one-page model stability booklet and share it',
      how: 'Make a one-page document with five parts: particulars with a photo, hydrostatics (draft, TPC, KB, BM, KM), the inclining with its plot, both conditions, and the loading limit. Save it as a PDF. Add your résumé line and portfolio paragraph to your own files, and show the booklet to one person and explain GM in a sentence.',
      link: 'https://www.sname.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A box barge 20 m long and 10 m wide floats at a draft of 2 m in seawater (1.025 t/m³). What is its displacement?',
    replies: ['400 tonnes', '410 tonnes', '205 tonnes', '820 tonnes'],
    right: 1,
    why: 'Volume = 20 × 10 × 2 = 400 m³. Displacement = 1.025 × 400 = 410 tonnes. Forgetting the density gives 400, which is volume, not mass.',
  },
  {
    ask: 'A ship floating in a river of fresh water sails into the open sea with her load unchanged. What happens to her draft?',
    replies: ['It decreases, because seawater is denser', 'It increases, because seawater is heavier', 'It stays the same, because her weight is the same', 'It increases, because seawater is salty'],
    right: 0,
    why: 'Her weight, and so the mass of water she displaces, stays the same. Denser seawater needs less volume, so she rises and her draft decreases.',
  },
  {
    ask: 'A ship has TPC 25 t/cm in the loaded condition. She loads 400 tonnes of cargo along her center. About how much deeper does she float?',
    replies: ['25 cm', '10 cm', '4 cm', '16 cm'],
    right: 3,
    why: 'Sinkage = added mass ÷ TPC = 400 ÷ 25 = 16 cm. Divide the mass by the tonnes it takes per centimeter.',
  },
  {
    ask: 'A box barge has beam B = 12 m and draft T = 3 m. Using BM = B² ÷ (12T), what is its BM?',
    replies: ['1.5 m', '8.0 m', '4.0 m', '12.0 m'],
    right: 2,
    why: 'BM = 12² ÷ (12 × 3) = 144 ÷ 36 = 4.0 m. BM is I ÷ ∇ for the barge, and it grows with the square of the beam.',
  },
  {
    ask: 'A vessel has KB = 2.0 m, BM = 3.5 m and KG = 5.8 m. What is true about her?',
    replies: ['GM = +0.3 m, stable', 'GM = −0.3 m, and she is unstable', 'GM = +9.3 m, very stable', 'GM = −3.8 m, stable'],
    right: 1,
    why: 'KM = 2.0 + 3.5 = 5.5 m. GM = 5.5 − 5.8 = −0.3 m. With G above M she heels away from upright to an angle of loll, or capsizes.',
  },
  {
    ask: 'In an inclining experiment, 4 tonnes are moved 6 m across an 800-tonne ship, and tan φ = 0.03. What is GM?',
    replies: ['1.0 m', '0.5 m', '0.1 m', '2.0 m'],
    right: 0,
    why: 'GM = w d ÷ (Δ tan φ) = (4 × 6) ÷ (800 × 0.03) = 24 ÷ 24 = 1.0 m.',
  },
  {
    ask: 'A ship’s righting curve rises from 0 to a peak of 0.6 m at 32°, then falls and crosses zero at 70°. Which statement is correct?',
    replies: ['Her range of stability is 32°', 'Her range of stability is 0.6 m', 'Her range of stability is 70°', 'Her range of stability is 38°'],
    right: 2,
    why: 'The range runs from upright to the angle where GZ returns to zero: 70°. The peak angle and peak height are separate features of the curve.',
  },
  {
    ask: 'Why is the area under a righting curve used as a stability criterion?',
    replies: ['It equals the ship’s displacement', 'It measures the draft of the ship', 'It gives the ship’s speed in waves', 'It is the energy needed to heel her to that angle'],
    right: 3,
    why: 'Area under GZ is the work (per unit Δ g) a wave or gust must do to heel her, so more area means more margin against capsize.',
  },
  {
    ask: 'A 3,000-tonne ship has a slack tank with i = 600 m⁴ holding fuel of density 0.85 t/m³. What is the free surface loss of GM?',
    replies: ['0.17 m', '0.20 m', '2.0 m', '0.85 m'],
    right: 0,
    why: 'GGfs = ρ i ÷ Δ = 0.85 × 600 ÷ 3,000 = 0.17 m. It does not depend on how much fuel is in the tank, only that the surface is free.',
  },
  {
    ask: 'A barge 30 m by 12 m has a draft of 3 m. A 6 m compartment floods (μ = 0.95). Which expression gives the sinkage?',
    replies: ['0.95×6×12 ÷ 360', '0.95×6×12×3 ÷ (360 − 0.95×6×12)', '6×12×3 ÷ 360', '0.95×6×12×3 ÷ 360'],
    right: 1,
    why: 'Lost volume μ l B T is regained by the remaining waterplane area, 360 − μ l B. That gives 205.2 ÷ 291.6 = 0.704 m.',
  },
  {
    ask: 'Half-breadths at five stations 10 m apart are 0, 4, 5, 4 and 0 m. Using Simpson’s first rule, what is the whole waterplane area?',
    replies: ['140 m²', '420 m²', '186.7 m²', '280 m²'],
    right: 3,
    why: 'Σ = 0 + 16 + 10 + 16 + 0 = 42. Half area = (10 ÷ 3) × 42 = 140 m², and the whole waterplane is twice that: 280 m². Half-breadths always need doubling.',
  },
  {
    ask: 'A ship of 5,000 t has KG 7.0 m. She loads 1,000 t of cargo at 4.0 m. What is her new KG?',
    replies: ['5.5 m', '6.5 m', '6.0 m', '7.5 m'],
    right: 1,
    why: 'Moments: 35,000 + 4,000 = 39,000 t·m over 6,000 t gives KG = 6.5 m. Low cargo pulls G down.',
  },
  {
    ask: 'A ship of 3,000 t with fluid GM 0.60 m has 30 t shift 6 m to port. What is her list, roughly?',
    replies: ['About 1°', 'About 3°', 'About 6°', 'About 11°'],
    right: 2,
    why: 'GG₁ = 30 × 6 ÷ 3,000 = 0.06 m. tan φ = 0.06 ÷ 0.60 = 0.10, so φ is about 5.7°, roughly 6°.',
  },
  {
    ask: 'A ship rests at 10° to starboard with nothing off center. Pushed upright, she flops to 10° to port. What is the right first action?',
    replies: ['Lower G, starting with a small low tank on the low side', 'Shift weight to the high side', 'Pump out double-bottom ballast', 'Do nothing; she is listed'],
    right: 0,
    why: 'Resting at the same angle either side is loll: G is above M. Lower G. Shifting weight to the high side can throw her over to the other side.',
  },
  {
    ask: 'A barge has MCTC 10 t·m/cm and F at midships. A 25 t load moves 20 m aft. How do her drafts change?',
    replies: ['Aft +50 cm, forward −50 cm', 'Aft +25 cm, forward −25 cm', 'Both sink 50 cm', 'Aft +50 cm, forward unchanged'],
    right: 1,
    why: 'Trim change = 500 ÷ 10 = 50 cm by the stern. With F at midships it splits evenly: 25 cm down aft and 25 cm up forward.',
  },
  {
    ask: 'Before sailing, a mate reads a mean draft 20 cm deeper than the loading computer predicts. What does that most likely mean?',
    replies: ['The marks are painted wrong', 'Nothing; small gaps are normal', 'Weight is aboard that the computer does not know, so its GM may be wrong', 'The ship is in fresh water'],
    right: 2,
    why: 'A draft gap of 20 cm is many tonnes of unknown weight. Find it before trusting the computer’s GM or criteria.',
  },
  {
    ask: 'In an inclining, tan φ plotted against heeling moment gives a straight line of slope 0.002 per t·m. Δ is 250 t. What is GM?',
    replies: ['0.5 m', '1.0 m', '4.0 m', '2.0 m'],
    right: 3,
    why: 'GM = 1 ÷ (Δ × slope) = 1 ÷ (250 × 0.002) = 1 ÷ 0.5 = 2.0 m.',
  },
  {
    ask: 'During a lightweight survey you find stores aboard that are not part of the empty ship. What is done with them?',
    replies: ['Their weight and position are recorded and deducted from the result', 'They are ignored', 'They are added to lightship', 'The inclining is cancelled'],
    right: 0,
    why: 'Lightship is the empty ship. Items that do not belong are recorded with their centers and deducted, so the lightship KG is true.',
  },
  {
    ask: 'In the U.S., a charter boat under 100 gross tons carrying more than six passengers for hire wants more passengers. Who must approve it?',
    replies: ['The owner alone', 'The boat’s insurer only', 'The U.S. Coast Guard, through its marine inspection office', 'The local harbor master'],
    right: 2,
    why: 'She is an inspected small passenger vessel under 46 CFR Subchapter T. Her Certificate of Inspection, issued by the Coast Guard, sets her passenger limit.',
  },
  {
    ask: 'The NTSB found that the Golden Ray capsized in 2019 mainly because of what?',
    replies: ['A collision with another ship', 'A storm beyond her design limits', 'A cracked hull', 'Ballast entered wrongly, so her real GM was too small'],
    right: 3,
    why: 'Wrong ballast figures in the stability program hid that her GM was too small. In a turn she heeled past recovery, and an open door let water in.',
  },
];
