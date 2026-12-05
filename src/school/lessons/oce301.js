// OCE 301 — Hydrostatics & Ship Stability. Professor Yusuf Tarhan, the Wing &
// Wave Room, in the Survey Hall. Four lessons and the final test; the shape is
// written at the top of ./index.js. One running hull — a box barge, 30 m long,
// 12 m wide, drawing 3 m in seawater — carries the numbers of all four lessons.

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
];
