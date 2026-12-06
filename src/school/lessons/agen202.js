// AGEN 202 — Soil & Water Engineering. Professor Henrik Eidsvaag, the Machine Shed
// (the Mill & Machine Shed). How water is held and moves in soil and how it is
// measured, how sprinkler, pivot and drip systems compare, how fields are drained
// and protected from erosion, and how a pump, a pipe and a schedule are sized.
// Its stations: 0 the demonstration table (soil columns, a rainfall tray),
// 1 the engine frame (not used here — AGEN 201's), 2 the irrigation model
// (Arjun: the pump, the sprinkler and drip lines, the valve and gauges). Soil
// texture itself is AG 102's; sensors and variable-rate irrigation are AGEN 301's.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agen202-1',
    title: 'Water movement in soil and how to measure it',
    minutes: 13,
    goals: [
      'Say how much water a soil holds and how much a crop can use',
      'Measure soil water by mass and turn it into inches',
      'Explain what an infiltration rate is and why it matters',
    ],
    steps: [
      {
        say: "Welcome back to the Machine Shed. Today there's no engine. Today we meet the thing every irrigation system exists to manage: water in soil.",
        board: {
          title: 'AGEN 202 · Lesson 1: Water in soil',
          lines: [
            'Soil is a sponge with a few set points',
            'Available water = what the crop can actually use',
            'Measuring: weigh it, dry it, or feel it',
            'Infiltration: how fast water goes in',
          ],
        },
      },
      { say: 'You learned soil texture in Soil Science. Here we use it. Sand, silt and clay decide how much water a soil keeps and how fast it moves.' },
      {
        say: 'Think of a soil as a sponge with three marks. Soaked, drained, and too dry for roots to pull any more. Each mark has a name.',
        board: {
          title: 'The three set points',
          lines: [
            'Saturation: every pore is full of water',
            'Field capacity: what is left after gravity drains it',
            '(a day or two after a soaking rain; about −33 kPa)',
            'Wilting point: roots cannot pull more (about −1,500 kPa)',
            'Available water = field capacity − wilting point',
          ],
        },
      },
      { say: 'Water between field capacity and the wilting point is the crop’s fuel tank. Above the top mark it drains away. Below the bottom, plants wilt.' },
      {
        say: 'A soil’s tank size depends on texture. These are rough values in inches of water per foot of soil. Your own soil survey gives the real ones.',
        board: {
          title: 'Available water, rough values',
          lines: [
            'Sand: about 0.5–1 inch per foot of soil',
            'Sandy loam: about 1.5 in/ft',
            'Silt loam: about 2–2.5 in/ft',
            'Root zone × in/ft = total available water',
            'Irrigate before half of it is used (MAD ≈ 50%)',
          ],
        },
      },
      { say: 'MAD is management allowed depletion. Most crops stay comfortable until about half the available water is gone. Wait longer and yield starts to drop.' },
      {
        check: {
          ask: 'A soil has field capacity 0.32 and wilting point 0.14 (water by volume). Today it reads 0.23. How much of its available water is left?',
          replies: ['72%', '50%', '23%', '9%'],
          right: 1,
          why: 'Available = 0.32 − 0.14 = 0.18. What is left = 0.23 − 0.14 = 0.09. Half of 0.18 is 0.09, so 50 percent: right at the usual trigger to irrigate.',
        },
      },
      {
        say: 'How do you measure it? The most honest way is the oldest. Take a sample, weigh it wet, dry it in an oven, weigh it again.',
        board: {
          title: 'Soil water by weighing',
          lines: [
            'Gravimetric = (wet − dry) ÷ dry mass',
            '150 g wet, 120 g dry: 30 ÷ 120 = 25%',
            'Volumetric = gravimetric × bulk density (g/cm³)',
            '25% × 1.3 = 32.5% of the soil volume is water',
            'Inches in a 12 in layer = volumetric × 12',
          ],
        },
      },
      { say: 'Why convert? A crop cares about depth of water, in inches, because that is what rain and irrigation deliver. Volumetric times layer depth gives it.' },
      {
        lab: {
          title: 'Three soils, one pour of water',
          at: 0,
          intro: 'Come to the demonstration table. Three clear columns stand here: sand, loam and clay, packed alike. We pour the same water on each.',
          steps: [
            {
              do: 'Pour a cup on each column',
              see: 'Water runs through the sand in seconds and drips out the bottom. In the loam it moves down slowly. On the clay it sits in a puddle at the top.',
            },
            {
              do: 'Wait until they stop dripping',
              see: 'The sand stops first. The clay is still dripping slowly long after. That drained state is field capacity, and each column reached it at its own pace.',
            },
            {
              do: 'Weigh each column and compare',
              ask: 'After draining, which column holds the most water in total?',
              replies: ['Sand: the big pores hold plenty', 'The clay', 'They all hold the same'],
              right: 1,
              why: 'Fine pores hold water against gravity. Clay keeps the most, but a lot of it is held too tightly for roots to pull out. Loam holds the most that a crop can actually use.',
            },
            {
              do: 'Squeeze a handful of each, slightly damp',
              see: 'The sand falls apart. The loam holds a loose ball. The clay forms a ribbon between your fingers. This is the field “feel” test for moisture and texture.',
            },
            {
              do: 'Plan a watering for the sand',
              ask: 'The sand holds the least. How should you water it?',
              replies: ['Small amounts, often', 'One very large amount, rarely', 'Never, it drains by itself'],
              right: 0,
              why: 'A small tank means a shallow reserve. Water too much at once and it runs past the roots. Sandy fields get lighter, more frequent irrigations.',
            },
          ],
          record: 'In your own words: why do sand and clay need different watering schedules?',
          after: 'That is exactly the call an irrigator makes field by field, across a whole farm.',
        },
      },
      {
        say: 'Last piece: infiltration, how fast water enters the soil surface. It starts fast on dry soil and slows to a steady rate, the basic infiltration rate.',
        board: {
          title: 'Infiltration',
          lines: [
            'Rate = inches of water entering per hour',
            'Starts high, drops, then levels off',
            'Sands: an inch or more per hour',
            'Clays: often well under a quarter inch per hour',
            'Water delivered faster than this runs off',
          ],
        },
      },
      { say: 'To measure it, use a double ring. Drive two metal rings into the ground, one inside the other. Fill both with water and track the inner ring’s level.' },
      { say: 'Why two rings? The outer one stops the inner water spreading sideways, so you measure straight down. Read it when the rate stops changing.' },
      {
        solve: {
          title: 'From a soil sample to inches of water',
          prompt: 'A sample from the top foot weighs 180 g wet and 150 g oven-dry. Its bulk density is 1.4 g/cm³. How many inches of water are in that 12 in layer?',
          answer: 3.36,
          tolerance: 0.03,
          unit: 'inches',
          hints: [
            'Gravimetric = (180 − 150) ÷ 150 = 0.20. Then multiply by the bulk density of 1.4.',
            'Volumetric is 0.20 × 1.4 = 0.28. Multiply by the 12 in layer depth.',
          ],
          solution: 'Gravimetric = 30 ÷ 150 = 0.20. Volumetric = 0.20 × 1.4 = 0.28. Inches = 0.28 × 12 = 3.36 in of water in the top foot.',
          after: 'Now you can compare it with that soil’s field capacity and wilting point and decide whether to irrigate.',
        },
      },
      {
        check: {
          ask: 'An irrigation system applies water at 1.5 inches an hour on a field whose steady infiltration rate is 0.3 inches an hour. What happens?',
          replies: ['The soil soaks it all up with time', 'It all evaporates before it matters', 'The extra ponds and runs off', 'The soil’s infiltration rate speeds up'],
          right: 2,
          why: 'The soil can take 0.3 inches an hour. The other 1.2 inches an hour has nowhere to go, so it ponds or runs off, and it may carry soil with it. Match application to the soil.',
        },
      },
      {
        note: {
          prompt: 'Write down the three set points and what each one means for a crop, in your own words.',
          example: 'Saturation: all pores full, roots may lack air. Field capacity: the most the soil holds against gravity. Wilting point: below this plants cannot get water.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we deliver that water: sprinklers, pivots and drip.' },
    ],
    recap: [
      'Available water is the soil’s water between field capacity and the wilting point. Irrigate near half depletion.',
      'Weigh a wet sample, dry it, and compute gravimetric water. Times bulk density gives volumetric. Times depth gives inches.',
      'Texture decides the tank: sand holds little and drains fast, clay holds a lot and drains slowly.',
      'Infiltration is how fast water enters. Apply water faster than the soil takes it and you get runoff.',
    ],
    words: [
      { term: 'field capacity', means: 'the water a soil holds after gravity has drained the excess' },
      { term: 'wilting point', means: 'the soil water level below which plant roots cannot extract water' },
      { term: 'available water', means: 'the water between field capacity and the wilting point' },
      { term: 'bulk density', means: 'the dry mass of soil per volume, in g/cm³' },
      { term: 'infiltration', means: 'the movement of water into the soil from the surface' },
      { term: 'MAD', means: 'management allowed depletion: how much available water you let a crop use before irrigating' },
    ],
    homework: {
      deed: 'Do a soil moisture test with a kitchen scale and oven',
      how: 'Take a cup of soil from a garden or yard, 4 to 6 inches down. Weigh it in a clean container, bake it at about 220 °F (labs dry soil at 105 °C) for several hours until the weight stops falling, and weigh it again. Compute (wet − dry) ÷ dry. If you can, look up your soil’s available water on the free USDA Web Soil Survey.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agen202-2',
    title: 'Irrigation systems: sprinkler, drip and pivot',
    minutes: 13,
    goals: [
      'Compare surface, sprinkler, pivot and drip systems on efficiency and cost',
      'Find the area a center pivot irrigates',
      'Turn a net water need into the amount you must apply',
    ],
    steps: [
      {
        say: 'Last time we saw how much water soil holds. Now how to put it there. Four families of systems cover most of the world’s irrigation.',
        board: {
          title: 'AGEN 202 · Lesson 2: Delivering water',
          lines: [
            'Surface: flood or furrow, gravity does the work',
            'Sprinkler: pressure throws water through the air',
            'Center pivot: a rotating sprinkler line',
            'Drip: slow water right at the roots',
          ],
        },
      },
      { say: 'Surface irrigation is the oldest: open a gate and let water run down furrows or flood a basin. It is cheap to run, but hard to control.' },
      { say: 'Water arrives sooner at the top of a furrow than at the bottom. The top gets more than it needs, or the bottom gets too little.' },
      {
        say: 'Efficiency is the share of applied water left in the root zone for the crop. These are typical, not promises. Management matters as much as hardware.',
        board: {
          title: 'Typical application efficiency',
          lines: [
            'Surface (furrow, flood): about 50–70%',
            'Sprinkler about 65–85%, center pivot about 75–90%',
            'Drip: about 85–95%',
            'Gross water = net need ÷ efficiency',
            '1.5 in needed at 75% efficiency: 1.5 ÷ 0.75 = 2.0 in',
          ],
        },
      },
      { say: 'Cost matters as much as efficiency. Surface is usually cheapest to build. Labor, energy and the price of water decide what pays back.' },
      { say: 'The lost water is evaporation, wind drift, runoff, and deep drainage past the roots. Each system wastes water in its own way.' },
      {
        say: 'A center pivot is a pipe on wheeled towers, pivoting around a point in the field. Each tower has its own motor. The outer tower runs fastest.',
        board: {
          title: 'The center pivot',
          lines: [
            'Area = π × radius² (feet), ÷ 43,560 = acres',
            'Quarter-mile pivot: R = 1,320 ft',
            'π × 1,320² = 5.47 million ft² = 125.7 acres',
            'A radius of 660 ft: 31.4 acres',
            'Corners of the square are left dry',
          ],
        },
      },
      { say: 'The outer end covers far more ground each minute, so it needs more water per foot. Its nozzles are bigger or closer. The inside towers need less.' },
      { say: 'A quarter section is 160 acres. A pivot there waters about 126, which is π over 4 of the square. Corner kits or other systems may reach the rest.' },
      { say: 'Small or odd-shaped fields use hand-move or solid-set sprinkler lines on risers. Hand-move is cheap to buy but costly in labor; solid-set the reverse.' },
      {
        check: {
          ask: 'A pivot has a radius of 1,000 feet. About how many acres does it water?',
          replies: ['72 acres', '144 acres', '23 acres', '95 acres'],
          right: 0,
          why: 'Area = π × 1,000² = 3,141,593 ft². Divide by 43,560: 72.1 acres. Doubling the radius would quadruple the area, which is why bigger pivots are so productive.',
        },
      },
      {
        lab: {
          title: 'Sprinkler vs drip on the model',
          at: 2,
          intro: 'Come to the irrigation model. Arjun has a sprinkler head and a drip line on the table, with catch cans and a clear tray of soil.',
          steps: [
            {
              do: 'Switch on the sprinkler head',
              see: 'A fan of water arcs out and lands in a circle. Arjun has set out catch cans. After a minute, the cans near the head hold more than the ones at the edge.',
            },
            {
              do: 'Add a second head beside the first',
              ask: 'Why do sprinklers get placed so their circles overlap?',
              replies: ['To even out the edges, which get less water', 'To double the water at every spot', 'Because the spacing is random'],
              right: 0,
              why: 'One head applies the least at the edge of its throw. Overlap lets each head’s thin edge fill in the neighbor’s, so the whole field gets close to even coverage.',
            },
            {
              do: 'Switch to the drip line',
              see: 'Single drops swell at each emitter. After a few minutes a damp onion-shaped zone has spread through the clear soil tray under each one. The leaves above stay dry.',
            },
            {
              do: 'Look at the dry soil between emitters',
              ask: 'Why does a drip system use less water for the same crop?',
              replies: ['It wets only the root zone, with little evaporation', 'The emitters make water stronger', 'Plants need less water under drip'],
              right: 0,
              why: 'Water goes where roots are, and almost none is lost to wind or open-air evaporation. The crop needs the same water, but little is wasted.',
            },
            {
              do: 'Check a clogged emitter',
              ask: 'One emitter has stopped dripping. Arjun finds algae in it. What would have helped?',
              replies: ['A fine filter on the supply line', 'More pressure', 'Larger holes in every emitter'],
              right: 0,
              why: 'Emitter holes are tiny and clog with sand, algae and mineral scale. Drip systems always carry a filter and are flushed on a schedule.',
            },
          ],
          record: 'In your own words: what are two advantages and two limits of drip compared with a sprinkler?',
          after: 'Drip costs more to install and needs care, but where water or labor is scarce it pays back.',
        },
      },
      { say: 'Drip can also carry fertilizer in the water, which is called fertigation. Emitters are rated in gallons per hour, often 0.5, 1 or 2.' },
      {
        say: 'So which system? The crop, the shape and slope of the field, the soil and the water supply decide it.',
        board: {
          title: 'Choosing a system',
          lines: [
            'Row crops, big flat fields: pivot',
            'Orchards, vegetables, vines: drip',
            'Steep or odd-shaped ground: sprinkler or drip',
            'Low-cost, flat, plenty of water: surface',
            'Soil intake sets the maximum application rate',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the pivot?',
          prompt: 'A center pivot rotates with its last tower 1,320 ft from the center. How many acres does it water? Use π × radius² in square feet, and 43,560 ft² per acre.',
          answer: 125.7,
          tolerance: 0.3,
          unit: 'acres',
          hints: [
            'Radius squared: 1,320 × 1,320 = 1,742,400 ft². Multiply by π (3.1416).',
            '1,742,400 × π is about 5,473,900 ft². Divide by 43,560.',
          ],
          solution: '1,320² = 1,742,400 ft². × π = 5,473,900 ft². ÷ 43,560 = 125.7 acres.',
          after: 'That is the classic size: the "quarter-section" pivot. Everything about its pumping starts from this area.',
        },
      },
      {
        check: {
          ask: 'A pivot applies 1.2 in an hour at its far end, over soil that takes 0.4 in an hour. Which is the best fix?',
          replies: ['Run at the same rate and hope', 'Add a lot more pressure', 'Water only on windy days', 'Use nozzles that spread water over a wider area'],
          right: 3,
          why: 'The outer end applies water fastest. Nozzles that spread the water out cut the rate per square foot so the soil can keep up. A faster rate only adds runoff.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do two systems with the same crop need different amounts of water pumped?',
          look: ['efficiency', 'gross', 'net', 'loss', 'evaporation'],
          model: 'The crop needs the same net water, but systems lose different shares to wind, evaporation, runoff and deep drainage. Gross water is the net need divided by the efficiency, so a less efficient system must pump more.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the opposite problem: too much water, and water on the move.' },
    ],
    recap: [
      'Surface, sprinkler, pivot and drip differ in cost and efficiency. Typical ranges: surface 50–70%, pivot 75–90%, drip 85–95%.',
      'Gross water = net need ÷ efficiency.',
      'A pivot waters π × R² square feet. A 1,320 ft radius is about 126 acres.',
      'The application rate must stay below the soil’s infiltration rate, or water runs off.',
    ],
    words: [
      { term: 'application efficiency', means: 'the share of applied water stored in the root zone, where the crop can use it' },
      { term: 'center pivot', means: 'a rotating sprinkler line on motorized towers around a fixed center' },
      { term: 'emitter', means: 'the small fitting on a drip line that lets water out slowly' },
      { term: 'fertigation', means: 'putting fertilizer on a crop through the irrigation water' },
      { term: 'net irrigation requirement', means: 'the depth of water the crop needs from irrigation' },
      { term: 'gross application', means: 'the depth you must pump to deliver the net need, after losses' },
    ],
    homework: {
      deed: 'Measure the sprinkler uniformity of a yard or garden sprinkler',
      how: 'Set 6 to 8 straight-sided cups (tuna cans work) in a line from the sprinkler outward. Run it for 30 minutes. Measure the depth in each cup with a ruler and note which got the most and the least. Then compute the average depth.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agen202-3',
    title: 'Drainage design and erosion control',
    minutes: 14,
    goals: [
      'Say why fields are drained and how surface and tile drainage differ',
      'Turn a drainage coefficient into a pipe flow',
      'Use the soil loss equation to compare practices',
    ],
    steps: [
      {
        say: 'Sometimes the problem is too much water. Roots need air as well as water. A soil full of water has none, and a crop in it suffers within days.',
        board: {
          title: 'AGEN 202 · Lesson 3: Drainage and erosion',
          lines: [
            'Drainage: get extra water off or out of the field',
            'Surface drainage and tile drainage',
            'Flow = drainage coefficient × area',
            'Erosion: water moving soil, and how to stop it',
          ],
        },
      },
      { say: 'Surface drainage shapes the land so water runs off: grading, ditches, shallow channels. It works best on flat ground where water stands in pockets.' },
      { say: 'Subsurface drainage puts perforated plastic pipe, called tile, under the soil. Water seeps in through the slots and runs to an outlet ditch.' },
      {
        say: 'Tile does not suck water. It gives the water table somewhere to fall. The field dries in the days after rain, and a seedbed can be worked sooner.',
        board: {
          title: 'Tile drainage basics',
          lines: [
            'Depth: commonly about 3–4 feet',
            'Spacing: close in tight soil, wide in open soil',
            '(roughly 30 ft up to 100 ft or more)',
            'Needs an outlet lower than the pipes, and some grade',
            'Drainage coefficient: often 3/8 to 1/2 inch a day',
          ],
        },
      },
      { say: 'Water needs somewhere to go. A drainage outlet must sit below the pipes. Where it cannot, a pump lifts the water out, which adds cost.' },
      { say: 'The drainage coefficient is how fast the system should remove water, in inches off the whole field per day. It sets how big the pipe has to be.' },
      {
        say: 'An acre-inch is one inch of water over one acre: 27,154 gallons. Flow in gallons a minute is a day’s water divided by 1,440 minutes.',
        board: {
          title: 'Tile flow from the coefficient',
          lines: [
            '1 acre-inch = 27,154 gallons',
            'gpm = coefficient (in/day) × acres × 27,154 ÷ 1,440',
            '3/8 in/day × 20 acres = 7.5 acre-inches',
            '7.5 × 27,154 = 203,655 gal/day ÷ 1,440 = 141 gpm',
          ],
        },
      },
      {
        lab: {
          title: 'Rain on bare soil and on residue',
          at: 0,
          intro: 'Come to the demonstration table. Two sloped trays of soil sit under a rainfall simulator. One is bare. The other is covered in straw.',
          steps: [
            {
              do: 'Start the rain on both trays',
              see: 'Drops hit the bare soil and splash it. A skin of fine particles seals the surface. The straw tray takes the same drops softly.',
            },
            {
              do: 'Catch the runoff from each tray',
              see: 'The bare tray sends down a brown stream. The straw tray’s jar holds much less, and the water is nearly clear.',
            },
            {
              do: 'Compare the jars',
              ask: 'Why does the covered tray lose less soil?',
              replies: ['Cover absorbs the drop impact and slows the water', 'Straw makes water heavier', 'It rained less on the straw'],
              right: 0,
              why: 'A raindrop is a tiny bomb on bare soil: it breaks aggregates loose. Cover takes the hit and slows runoff, so more water soaks in and less soil is carried away.',
            },
            {
              do: 'Tilt the bare tray steeper and repeat',
              see: 'The runoff speeds up and carries visibly more soil. Little channels called rills start to cut down the tray.',
            },
            {
              do: 'Think about the cheapest fix',
              ask: 'The slope cannot change. Which practice does the most for the least money?',
              replies: ['Leave residue on the surface, or plant a cover crop', 'Build a concrete channel on every field', 'Plow deeper in the fall'],
              right: 0,
              why: 'Cover is the cheapest practice and works almost everywhere. Practices like terraces and waterways are for the steeper, longer slopes where cover alone is not enough.',
            },
          ],
          record: 'In your own words: how does a raindrop start erosion, and how does cover stop it?',
          after: 'Soil is made over centuries and lost in a season. That is why every conservation plan starts with cover.',
        },
      },
      { say: 'Erosion comes in stages. Sheet erosion peels a thin layer evenly. Rills are small channels. Gullies are too deep to smooth with ordinary tillage.' },
      {
        say: 'To predict erosion, engineers use the Revised Universal Soil Loss Equation, RUSLE. It multiplies the factors that drive and fight erosion.',
        board: {
          title: 'The soil loss equation',
          lines: [
            'A = R × K × LS × C × P  (tons per acre per year)',
            'R: rainfall energy · K: how erodible the soil is',
            'LS: slope length and steepness',
            'C: cover and crop management · P: support practice',
            '150 × 0.30 × 1.2 × 0.20 × 1.0 = 10.8 t/ac/yr',
          ],
        },
      },
      { say: 'You cannot change the rain or the soil much. You can change C and P: how the ground is covered, and whether you farm on the contour or build terraces.' },
      { say: 'Contour rows run across the slope and slow the water. Terraces cut a long slope into short ones. A grassed waterway carries the rest off in grass.' },
      {
        check: {
          ask: 'A farmer leaves corn stalks on the surface instead of plowing them under. Which RUSLE factor changes most?',
          replies: ['R, the rainfall factor', 'K, the soil factor', 'C, the cover factor', 'LS, the slope factor'],
          right: 2,
          why: 'Residue is cover, which is the C factor. Rain (R), soil type (K) and slope (LS) stay as they were. C and P are the ones a farmer can change most easily.',
        },
      },
      { say: 'The goal is the tolerable loss, called T. It is often 1 to 5 tons per acre per year, set by how fast the soil can rebuild. Stay under it.' },
      {
        solve: {
          title: 'Drainage flow for a field',
          prompt: 'A 40-acre field is drained with a drainage coefficient of 1/2 inch per day. One acre-inch is 27,154 gallons. What flow must the main carry, in gallons per minute?',
          answer: 377,
          tolerance: 3,
          unit: 'gpm',
          hints: [
            '0.5 in × 40 acres = 20 acre-inches a day. Convert to gallons with 27,154.',
            '20 × 27,154 = 543,080 gallons a day. A day is 1,440 minutes.',
          ],
          solution: '0.5 × 40 = 20 acre-inches. 20 × 27,154 = 543,080 gal/day. ÷ 1,440 min = 377 gpm.',
          after: 'In real design that flow sets the pipe size, taking its slope and roughness into account.',
        },
      },
      {
        solve: {
          title: 'What does no-till and contouring do?',
          prompt: 'R = 150, K = 0.30, LS = 1.2. Plowed, C = 0.20 and P = 1.0 (10.8 t/ac/yr). Now no-till, C = 0.05, and farming on the contour, P = 0.6. What is the new soil loss?',
          answer: 1.62,
          tolerance: 0.02,
          unit: 'tons per acre per year',
          hints: [
            'Multiply the first three: 150 × 0.30 × 1.2 = 54.',
            '54 × C (0.05) = 2.7. Then × P (0.6).',
          ],
          solution: '150 × 0.30 × 1.2 = 54. × 0.05 = 2.7. × 0.6 = 1.62 tons per acre per year, down from 10.8.',
          after: 'Two changes cut the loss by 85 percent, down to a level many soils can tolerate.',
        },
      },
      {
        check: {
          ask: 'A tile line in clay soil is spaced 40 ft apart. For the same drying speed, how might spacing change in a sandy loam that drains freely?',
          replies: ['Closer, say 20 ft', 'The same, always 40 ft', 'Much closer, say 5 ft', 'Wider, maybe 80 ft'],
          right: 3,
          why: 'Water moves slowly through clay, so lines must be close to dry it. In open soil water travels farther to a pipe, so lines can be farther apart and cost less per acre.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do residue cover, contour farming and a grassed waterway each reduce erosion?',
          look: ['cover', 'slow', 'runoff', 'concentrated', 'contour'],
          model: 'Residue cover shields soil from raindrops and slows runoff. Contour rows run across the slope, so they hold water instead of letting it run downhill. A grassed waterway lets concentrated flow leave the field without cutting a gully.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the machines that make water move, and the schedule that tells them when.' },
    ],
    recap: [
      'Surface drainage reshapes the land; tile drainage buries perforated pipe so the water table can fall.',
      'Tile flow in gpm = coefficient (in/day) × acres × 27,154 ÷ 1,440.',
      'RUSLE: A = R × K × LS × C × P. Farmers can change C and P most easily.',
      'Residue, cover crops, contour farming, terraces and grassed waterways each cut soil loss.',
    ],
    words: [
      { term: 'tile drainage', means: 'buried perforated pipe that carries extra water out of a field' },
      { term: 'drainage coefficient', means: 'the depth of water, in inches per day, that a drainage system is designed to remove' },
      { term: 'acre-inch', means: 'the volume of one inch of water over one acre: 27,154 gallons' },
      { term: 'RUSLE', means: 'Revised Universal Soil Loss Equation: A = R × K × LS × C × P' },
      { term: 'grassed waterway', means: 'a shaped channel kept in grass so concentrated runoff can leave a field without cutting a gully' },
      { term: 'tolerable soil loss (T)', means: 'the most erosion per year that a soil can lose and still keep its productivity' },
    ],
    homework: {
      deed: 'Look for erosion on a slope near you, and write what would stop it',
      how: 'After a rain, walk a slope, field edge or construction site near you. Look for muddy runoff, rills or bare spots. Take two photos, write which RUSLE factor you would change, and name the practice you would use.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agen202-4',
    title: 'Pumps, pipes and an irrigation schedule',
    minutes: 14,
    goals: [
      'Add up the head a pump must overcome and find its horsepower',
      'Check pipe velocity and see why a small pipe costs more to run',
      'Work out how often to irrigate from crop water use',
    ],
    steps: [
      {
        say: 'Arjun said it best: pumps push, pipes fight back, and the design lives where the two balance. Today we find that balance, then schedule it.',
        board: {
          title: 'AGEN 202 · Lesson 4: Pump, pipe, schedule',
          lines: [
            'Total head: lift + friction + pressure',
            'Pump horsepower from flow and head',
            'Pipe velocity and friction',
            'Crop water use sets the schedule',
          ],
        },
      },
      { say: 'Pumps are measured in how much they lift and how much they move. Lift is called head, and it is measured in feet of water, however you get it.' },
      {
        say: 'A pump must do three things at once. Raise water, push it through pipe against friction, and arrive with the pressure the sprinklers need.',
        board: {
          title: 'Total dynamic head',
          lines: [
            '1 psi = 2.31 ft of head',
            'TDH = lift + friction loss + pressure head',
            '20 ft lift + 15 ft friction + 40 psi (92.4 ft)',
            'TDH = 20 + 15 + 92.4 = 127.4 ft',
          ],
        },
      },
      {
        say: 'Then horsepower. Water horsepower is the power given to the water. The pump is not perfect, so the brake (shaft) horsepower it takes is higher.',
        board: {
          title: 'Pump horsepower',
          lines: [
            'water hp = gpm × head (ft) ÷ 3,960',
            'brake hp = water hp ÷ pump efficiency',
            '500 gpm at 127.4 ft: 63,700 ÷ 3,960 = 16.1 water hp',
            'At 70% efficiency: 16.1 ÷ 0.70 = 23.0 hp',
          ],
        },
      },
      { say: 'The motor or engine must supply that brake horsepower, with a margin. On an irrigated farm, the pumping power bill is often one of the biggest costs.' },
      {
        check: {
          ask: 'A pump lifts water 30 ft, loses 10 ft to pipe friction, and must deliver 50 psi at the sprinklers. About what total head is that?',
          replies: ['90 ft', '40 ft', '155 ft', '115 ft'],
          right: 2,
          why: '50 psi × 2.31 = 115.5 ft. Add 30 for lift and 10 for friction: 155.5 ft. The pressure term is the biggest, and it is the one people forget to convert to feet.',
        },
      },
      {
        solve: {
          title: 'How much horsepower does the pump need?',
          prompt: 'A pump delivers 500 gpm against a total head of 200 ft. Its efficiency is 70 percent. What brake horsepower does it need? Use gpm × head ÷ 3,960 ÷ efficiency.',
          answer: 36.1,
          tolerance: 0.2,
          unit: 'hp',
          hints: [
            'Water horsepower = 500 × 200 ÷ 3,960. That is 100,000 ÷ 3,960.',
            'It comes to 25.25 water hp. Divide by 0.70 for the brake hp.',
          ],
          solution: '500 × 200 = 100,000. ÷ 3,960 = 25.25 water hp. ÷ 0.70 = 36.1 brake horsepower.',
          after: 'That is a good-sized motor. Raise the head or the flow and the power climbs fast.',
        },
      },
      {
        say: 'Pipes next. Water speeds up in a small pipe. Velocity in feet per second is 0.408 times the flow in gpm, over the diameter in inches squared.',
        board: {
          title: 'Pipe velocity',
          lines: [
            'V (ft/s) = 0.408 × gpm ÷ diameter² (inches)',
            '500 gpm in 8 in pipe: 0.408 × 500 ÷ 64 = 3.2 ft/s',
            '500 gpm in 6 in pipe: 0.408 × 500 ÷ 36 = 5.7 ft/s',
            'Common limit: keep it under about 5 ft/s',
          ],
        },
      },
      { say: 'Real designs also count the fittings, valves and elbows along the line. Each one adds a small friction loss to the total.' },
      { say: 'Friction loss climbs steeply with speed. Drop from 8 inch to 6 inch pipe at the same flow and friction goes up about four times.' },
      { say: 'It’s a trade. Small pipe is cheaper to buy, but you pay for its friction in power, every hour the pump runs. A designer balances both.' },
      {
        lab: {
          title: 'The pump, the valve and the gauges',
          at: 2,
          intro: 'Come to the irrigation model again. Arjun has the pump running with a flow meter, a pressure gauge and a valve downstream. Try the valve.',
          steps: [
            {
              do: 'Open the valve fully',
              see: 'The flow meter reads high and the pressure gauge reads low. Water moves fast, and the pump works with little back-pressure.',
            },
            {
              do: 'Close the valve halfway',
              ask: 'What happens to the flow and the pressure at the pump?',
              replies: ['Flow drops and pressure rises', 'Both rise', 'Both drop'],
              right: 0,
              why: 'A centrifugal pump gives up flow as the head it works against grows. Throttling the valve adds head, so flow falls and pressure climbs.',
            },
            {
              do: 'Listen to the pump',
              see: 'Arjun pinches a suction line to starve it. The pump starts to rattle like gravel in a can. That is cavitation: bubbles forming and collapsing, which pits the impeller.',
            },
            {
              do: 'Decide what to do',
              ask: 'The pump is rattling. What is the right response?',
              replies: ['Open the discharge valve more', 'Shut down and fix the suction side', 'Run it harder to clear it'],
              right: 1,
              why: 'Cavitation damages the impeller. Check for suction blockage, air leaks or too much lift, and never run the pump dry.',
            },
            {
              do: 'Read the soil sensor on the tray',
              see: 'The tray’s moisture probe shows about half the available water used. Arjun says the pump should start when the soil, not the calendar, asks for water.',
            },
          ],
          record: 'In your own words: why does closing a valve raise the pressure but lower the flow?',
          after: 'A good designer picks a pump that runs near its best point, not one that needs throttling.',
        },
      },
      {
        say: 'Now the schedule. Weather sets how fast a crop drinks. ETo is the water use of standard grass. Crop use is ETo times a crop coefficient, Kc.',
        board: {
          title: 'Crop water use',
          lines: [
            'ETc = ETo × Kc  (inches per day)',
            'Corn at peak: Kc about 1.15',
            'ETo 0.30 in/day: ETc = 0.30 × 1.15 = 0.345 in/day',
            'Days between irrigations = usable water ÷ ETc',
            '2.7 in ÷ 0.345 = 7.8 days',
          ],
        },
      },
      { say: 'Usable water is the root zone’s available water times MAD. A 3-foot zone at 1.8 in/ft is 5.4 inches. Half of that is 2.7 inches.' },
      {
        solve: {
          title: 'How often should it be watered?',
          prompt: 'In a hot week ETo is 0.32 in/day and corn’s Kc is 1.1. The root zone has 2.8 inches of usable water. How many days until the next irrigation?',
          answer: 7.95,
          tolerance: 0.1,
          unit: 'days',
          hints: [
            'Crop use per day: ETc = 0.32 × 1.1.',
            'ETc is 0.352 in/day. Divide 2.8 by it.',
          ],
          solution: 'ETc = 0.32 × 1.1 = 0.352 in/day. Days = 2.8 ÷ 0.352 = 7.95, so about 8 days. Irrigate a little before.',
          after: 'In a cooler or cloudier week, that interval stretches. Rain counts too, so subtract what the soil actually took in.',
        },
      },
      {
        check: {
          ask: 'A farmer waters every Monday no matter what. A cool, rainy week comes. What is the problem with a calendar schedule?',
          replies: ['Plants cannot use water on Monday', 'It wastes water when the crop needs less', 'It uses too little water', 'Pumps work better on a schedule'],
          right: 1,
          why: 'Crop use follows weather, not the calendar. Watering by date wastes water and power in cool weeks and falls short in hot ones. Track soil water or ETc instead.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps of a simple schedule: how much the crop uses, how much the soil holds, and how often.',
          example: 'Crop use = ETo × Kc. Usable water = root zone × in/ft × MAD. Days between = usable water ÷ crop use.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole chain: water in soil, how to deliver it, how to drain it, and how to pump and time it. That is what an irrigation engineer does.' },
    ],
    recap: [
      'Total head = lift + friction loss + pressure head, with 1 psi = 2.31 ft of head.',
      'Water hp = gpm × head ÷ 3,960. Brake hp = water hp ÷ pump efficiency.',
      'Pipe velocity = 0.408 × gpm ÷ D², and a smaller pipe costs more in friction and power.',
      'Crop use ETc = ETo × Kc. Days between irrigations = usable water ÷ ETc.',
    ],
    words: [
      { term: 'head', means: 'pressure or lift expressed as a height of water in feet' },
      { term: 'friction loss', means: 'the pressure that water loses to the pipe walls as it flows' },
      { term: 'brake horsepower', means: 'the power a motor must supply to the pump shaft' },
      { term: 'cavitation', means: 'vapor bubbles forming and collapsing in a pump, which damages the impeller' },
      { term: 'evapotranspiration', means: 'the water lost from a field by evaporation from the soil and transpiration from the plants' },
      { term: 'crop coefficient (Kc)', means: 'the factor that turns reference ET into a crop’s own water use at a growth stage' },
    ],
    homework: {
      deed: 'Build a one-page irrigation schedule for a crop',
      how: 'Pick a crop and a soil. Look up the soil’s available water in inches per foot and a rooting depth. Find a recent ETo for your area from a state or university weather site. Use Kc about 1.0 and work out the days between irrigations at 50 percent MAD. Write the numbers on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agen202-5',
    title: 'Water in a layered root zone',
    minutes: 13,
    goals: [
      'Add up the available water of a root zone made of several layers',
      'Find how many inches a field is depleted from a probe reading',
      'Catch the usual slips in layer-by-layer water math',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the set points. Now we use them on a real field, where the soil changes with depth and roots reach down through every layer.',
        board: {
          title: 'AGEN 202 · Lesson 5: Layered soils',
          lines: [
            'A root zone is a stack of layers, not one soil',
            'Total available water = the layers added up',
            'Depletion = how far below field capacity you are',
            'Irrigate when depletion reaches the MAD limit',
          ],
        },
      },
      { say: 'Dig a hole in most fields and the top foot is not the same as the third. Sandy loam over loam over clay loam is common. Each layer is its own tank.' },
      {
        say: 'Work one layer at a time. Field capacity minus wilting point, times the layer’s thickness in inches. Then add the layers up.',
        board: {
          title: 'Worked example: three layers, 12 in each',
          lines: [
            '0–12 in sandy loam: (0.20 − 0.08) × 12 = 1.44 in',
            '12–24 in loam: (0.28 − 0.12) × 12 = 1.92 in',
            '24–36 in clay loam: (0.32 − 0.16) × 12 = 1.92 in',
            'Total available water = 1.44 + 1.92 + 1.92 = 5.28 in',
            'At MAD 50%, irrigate at 2.64 in of depletion',
          ],
        },
      },
      { say: 'That total is the size of the tank for this field. The top layer is the smallest, so it runs low first, and that is where seedlings drink.' },
      {
        say: 'Now a reading. A probe tells you today’s water in each layer. Depletion is how many inches are missing compared with field capacity.',
        board: {
          title: 'Depletion, layer by layer',
          lines: [
            'Probe today: 0.14, 0.20, 0.26 (water by volume)',
            'Top: (0.20 − 0.14) × 12 = 0.72 in missing',
            'Middle: (0.28 − 0.20) × 12 = 0.96 in missing',
            'Bottom: (0.32 − 0.26) × 12 = 0.72 in missing',
            'Depletion = 2.40 in. Limit is 2.64 in: 0.24 in to go',
          ],
        },
      },
      { say: 'Look at the top layer. It has lost 0.72 of its 1.44 inches, exactly half, while the whole profile still has room. Shallow roots feel a dry top first.' },
      { say: 'Count only the layers the roots actually reach. Young corn may root 12 inches deep. The same crop at tasseling may draw from four feet down.' },
      {
        say: 'People make the same slips again and again. Run through this list before you trust any number.',
        board: {
          title: 'Common slips',
          lines: [
            'Using the percent as inches: always multiply by depth',
            'Counting soil below the roots',
            'Mixing volumetric and gravimetric readings',
            'Averaging layers without weighting by thickness',
            'A reading below wilting point: suspect the sensor',
          ],
        },
      },
      { say: 'The last one matters. A healthy crop will not stand in soil drier than its wilting point, so the sensor is probably off. Check it in soil you know.' },
      {
        check: {
          ask: 'A probe reads 0.07 in a layer whose wilting point is 0.10, and the plants look fine. What is the most likely explanation?',
          replies: ['The sensor or its calibration is off', 'The layer holds extra water for roots', 'The crop is using water below wilting point', 'The wilting point must be wrong'],
          right: 0,
          why: 'Below the wilting point roots cannot pull water, so healthy plants and that reading cannot both be true. Check the sensor’s calibration and placement first.',
        },
      },
      {
        lab: {
          title: 'Probe three layers of a field box',
          at: 0,
          intro: 'Come to the demonstration table. A cutaway field box stands here with three labeled layers, a moisture probe and a card of set points.',
          steps: [
            {
              do: 'Push the probe into the top layer',
              see: 'The meter reads 0.14. The card says this layer’s field capacity is 0.20 and its wilting point is 0.08. The layer is 12 inches thick.',
            },
            {
              do: 'Work out the top layer’s depletion',
              ask: 'How many inches are missing from field capacity in this layer?',
              replies: ['0.72 in', '0.06 in', '1.68 in'],
              right: 0,
              why: '(0.20 − 0.14) × 12 = 0.72 in. The 0.06 is the difference before multiplying by depth, and 1.68 is the water present, not the water missing.',
            },
            {
              do: 'Move the probe to the bottom layer',
              see: 'It reads 0.26 in the clay loam, close to that layer’s field capacity of 0.32. The bottom of the field box is much wetter than the top.',
            },
            {
              do: 'Decide where the roots would feel it',
              ask: 'Seedlings root only in the top layer. Should you decide from the whole profile?',
              replies: ['No. The top layer decides, since that is where the roots are', 'Yes. The whole profile still has water', 'Only if it has rained'],
              right: 0,
              why: 'Roots can only drink where they are. For a seedling, the depletion of the layers it reaches is the number that counts, not the whole profile’s.',
            },
          ],
          record: 'In your own words: why add the layers one at a time instead of averaging them?',
          after: 'That habit keeps you honest. Every real field has layers, and the layers decide the schedule.',
        },
      },
      { say: 'Now one on your own. Same method, two layers. Write each layer on its own line and add at the end.' },
      {
        solve: {
          title: 'How much water to put back?',
          prompt: 'A root zone has two 12 in layers. Top: field capacity 0.24, wilting point 0.10, reading 0.15. Bottom: field capacity 0.30, wilting point 0.14, reading 0.20. How many inches refill it to field capacity?',
          answer: 2.28,
          tolerance: 0.02,
          unit: 'inches',
          hints: [
            'For each layer, missing water = (field capacity − reading) × 12.',
            'Top: 0.09 × 12 = 1.08. Bottom: 0.10 × 12 = 1.20. Add them.',
          ],
          solution: 'Top: (0.24 − 0.15) × 12 = 1.08 in. Bottom: (0.30 − 0.20) × 12 = 1.20 in. Total = 2.28 in to refill the root zone.',
          after: 'That depletion is also what to put back. Add much more and the extra drains past the roots.',
        },
      },
      { say: 'Refill to field capacity and the tank is full. Water beyond that only drains below the roots, wasting water and power.' },
      {
        check: {
          ask: 'A grower irrigates young beans, whose roots reach 12 inches, using the water of the whole 36 inch profile. What is the mistake?',
          replies: ['Counting soil the roots cannot reach yet', 'Using inches instead of percent', 'Forgetting the infiltration rate', 'Using the wilting point twice'],
          right: 0,
          why: 'Only the root zone counts. The deep layers are full of water the beans cannot touch, so the top foot may be dry while the whole profile looks fine.',
        },
      },
      {
        note: {
          prompt: 'Write the steps for finding a root zone’s depletion from probe readings, in order.',
          example: 'For each layer: (field capacity − reading) × thickness. Add the layers the roots reach. Compare with the MAD limit.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn these inches into run times and pump flows.' },
    ],
    recap: [
      'Available water is added layer by layer: (field capacity − wilting point) × thickness.',
      'Depletion = Σ (field capacity − reading) × thickness, counting only layers the roots reach.',
      'Irrigate when depletion reaches the MAD limit, and put back about what is missing.',
      'A reading below the wilting point in a healthy crop usually means a bad sensor.',
    ],
    words: [
      { term: 'root zone', means: 'the depth of soil from which a crop’s roots take their water' },
      { term: 'depletion', means: 'the water missing from the root zone compared with field capacity, in inches' },
      { term: 'profile', means: 'the stack of soil layers from the surface down' },
      { term: 'calibration', means: 'checking a sensor’s reading against a known value' },
    ],
    homework: {
      deed: 'Probe a garden or yard soil at three depths and log what you find',
      how: '1) Pick a spot in a yard, garden bed or planter. 2) Push a screwdriver or a thin rod in until it stops, and note how deep. 3) With a hand trowel, take a pinch of soil at 2, 6 and 10 inches and do the feel test: ball, ribbon or crumbles. 4) Write a three-row table of depth, feel and guessed texture. Stay shallow with a trowel; for anything deeper call 811 first.',
      link: 'https://call811.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agen202-6',
    title: 'Application rates, run times and uniformity',
    minutes: 14,
    goals: [
      'Find a sprinkler’s application rate and a set’s run time',
      'Turn a field’s depth need into a required pump flow',
      'Judge uniformity from a catch-can test',
    ],
    steps: [
      {
        say: 'Last lesson ended with inches to put back. Now: how long to run, and how much to pump. Both start from a rate.',
        board: {
          title: 'AGEN 202 · Lesson 6: Rates and run times',
          lines: [
            'Application rate: inches per hour the system puts down',
            'Run time = gross depth ÷ application rate',
            'Flow needed = 452.6 × acres × inches ÷ hours',
            'Uniformity: how evenly the water lands',
          ],
        },
      },
      { say: 'Start with a single sprinkler. It covers a rectangle set by its spacing. More flow or a smaller rectangle means a faster rate.' },
      {
        say: 'The rate comes from one formula. The 96.3 only converts gallons a minute over an area in square feet into inches an hour.',
        board: {
          title: 'Sprinkler application rate',
          lines: [
            'PR (in/hr) = 96.3 × gpm ÷ (spacing × spacing, feet)',
            'Example: a 4 gpm head on a 30 × 40 ft spacing',
            '96.3 × 4 = 385.2, then ÷ 1,200 = 0.32 in/hr',
            'Compare with the soil: 0.32 is under 0.5 in/hr intake',
          ],
        },
      },
      { say: 'That 0.32 is below what the soil takes, so nothing runs off. If the soil took only 0.2, you would need smaller nozzles or a wider spacing.' },
      {
        say: 'Now run time. Turn the net need into a gross depth, then divide by the rate.',
        board: {
          title: 'From net need to run time',
          lines: [
            'Net 0.9 in, efficiency 75%: gross = 0.9 ÷ 0.75 = 1.2 in',
            'Run time = 1.2 in ÷ 0.32 in/hr = 3.75 hours',
            'Convert the decimal: 0.75 hour × 60 = 45 minutes',
            'So the set runs 3 hours 45 minutes',
            'Never read 3.75 hours as 3 hours 75 minutes',
          ],
        },
      },
      { say: 'That last line catches people. A decimal hour is not clock time. Multiply the part after the point by sixty to get minutes.' },
      {
        say: 'Then the pump’s side. A whole field needs a flow. One acre-inch an hour is about 452.6 gallons a minute. That is the bridge number.',
        board: {
          title: 'System flow for a field',
          lines: [
            '1 acre-inch per hour = 452.6 gpm',
            'gpm = 452.6 × acres × inches per day ÷ hours per day',
            '125 acres, 0.25 in/day gross, running 20 hours a day',
            '452.6 × 125 × 0.25 ÷ 20 = 707 gpm',
            'Run more hours a day and the pump can be smaller',
          ],
        },
      },
      { say: 'That is why growers run pivots nearly all day in July. Peak demand sets the pump, not the average, so size comes from the hottest week.' },
      {
        say: 'Now uniformity. Set out catch cans, run the system, measure every can. A good design puts nearly the same depth in each.',
        board: {
          title: 'Distribution uniformity (DU)',
          lines: [
            'DU = average of the driest quarter ÷ average of all',
            'Cans (in): .40 .45 .50 .52 .55 .58 .60 .62',
            'Driest two: average .425. All eight: average .5275',
            'DU = .425 ÷ .5275 = 0.81, or 81%',
          ],
        },
      },
      { say: 'A DU near 80 percent is decent for sprinklers. To get enough to your driest spot you must over-water the rest, so low uniformity wastes real water.' },
      {
        lab: {
          title: 'A catch-can test on the model',
          at: 2,
          intro: 'Come to the irrigation model. Arjun has set ten catch cans in a line out from a sprinkler head and has run it for 20 minutes.',
          steps: [
            {
              do: 'Read the cans near the head',
              see: 'The nearest cans hold the most, about 0.60 inch. Arjun says a single head always puts down more close in than far out.',
            },
            {
              do: 'Read the cans at the edge of the throw',
              see: 'The far cans hold only about 0.20 inch. Arjun points to the gap and says the field edge would be short of water.',
            },
            {
              do: 'Add a second head and run it again',
              ask: 'What should happen to the spread between wet and dry cans?',
              replies: ['It narrows, because the overlap fills the far edges', 'It widens', 'It stays exactly the same'],
              right: 0,
              why: 'Each head’s weak outer edge is topped up by its neighbor. Overlap is the main tool for raising uniformity, which is why spacing is part of the design.',
            },
            {
              do: 'Judge the new result',
              ask: 'The driest quarter now averages 0.45 inch and the overall average is 0.50. What is the DU?',
              replies: ['90%', '45%', '111%'],
              right: 0,
              why: 'DU = driest quarter ÷ overall average = 0.45 ÷ 0.50 = 0.90. The 111% flips the ratio; DU can never be over 100 percent.',
            },
          ],
          record: 'In your own words: why does a lower DU mean you must use more water?',
          after: 'Uniformity is the quiet number behind water bills. Every farm audit starts with cans like these.',
        },
      },
      {
        check: {
          ask: 'A 5 gpm head sits on a 20 × 30 ft spacing over soil that takes 0.5 in/hr. What is the rate, and is it a problem?',
          replies: ['0.80 in/hr: faster than the soil takes, so it runs off', '0.32 in/hr: fine for this soil', '8.0 in/hr: far too fast for any soil', '0.80 in/hr: fine, since it is under 1 inch'],
          right: 0,
          why: '96.3 × 5 ÷ 600 = 0.80 in/hr, more than the 0.5 the soil takes. The extra ponds or runs off. Use a smaller nozzle or a wider spacing.',
        },
      },
      { say: 'Two on your own. Convert units before you multiply, and keep your decimals honest.' },
      {
        solve: {
          title: 'How long should the set run?',
          prompt: 'A head puts down 0.40 in/hr. The net need is 1.0 inch and efficiency is 80%. How many minutes should a set run?',
          answer: 187.5,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Gross depth = 1.0 ÷ 0.80 = 1.25 in. Then divide by 0.40 in/hr.',
            '1.25 ÷ 0.40 = 3.125 hours. Multiply by 60 to get minutes.',
          ],
          solution: 'Gross = 1.0 ÷ 0.80 = 1.25 in. Time = 1.25 ÷ 0.40 = 3.125 hours. × 60 = 187.5 minutes, or about 3 hours 8 minutes.',
          after: 'And 0.125 hour is 7.5 minutes, not 12.5. Decimal hours trip everyone once.',
        },
      },
      {
        solve: {
          title: 'How uniform was the test?',
          prompt: 'Eight catch cans read 0.30, 0.36, 0.40, 0.44, 0.46, 0.48, 0.50 and 0.54 inch. Find the DU: driest quarter (two cans) average ÷ overall average. Give the percent.',
          answer: 75.9,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The driest two are 0.30 and 0.36, so their average is 0.33.',
            'All eight add to 3.48, so the average is 0.435. Divide 0.33 by 0.435.',
          ],
          solution: 'Driest quarter: (0.30 + 0.36) ÷ 2 = 0.33. Overall: 3.48 ÷ 8 = 0.435. DU = 0.33 ÷ 0.435 = 0.759, or about 76%.',
          after: 'Under 80 percent. A grower would check nozzles, pressure and spacing before blaming the weather.',
        },
      },
      {
        check: {
          ask: 'A set must run 2.5 hours. Which timer setting is right?',
          replies: ['2 hours 30 minutes', '2 hours 50 minutes', '2 hours 5 minutes', '2 hours 25 minutes'],
          right: 0,
          why: 'Half an hour is 30 minutes. Reading 2.5 as 2:50 treats the decimal as minutes, which runs the set 20 minutes too long every time.',
        },
      },
      {
        note: {
          prompt: 'Write the chain from a net water need to a run time, in your own words.',
          example: 'Gross = net ÷ efficiency. Rate = 96.3 × gpm ÷ (spacing × spacing). Time = gross ÷ rate, then convert to minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the water you do not want: runoff, tile and soil loss on harder ground.' },
    ],
    recap: [
      'Sprinkler rate (in/hr) = 96.3 × gpm ÷ (spacing × spacing). Keep it under the soil’s intake rate.',
      'Run time = gross depth ÷ rate. Decimal hours must be converted to minutes.',
      'Field flow in gpm = 452.6 × acres × inches per day ÷ hours per day.',
      'DU = driest-quarter average ÷ overall average. A low DU means you must over-water.',
    ],
    words: [
      { term: 'application rate', means: 'the depth of water a system puts down each hour, in inches per hour' },
      { term: 'spacing', means: 'the distance between sprinklers along and across the lines' },
      { term: 'catch can', means: 'a straight-sided can set out to measure how much water lands' },
      { term: 'distribution uniformity', means: 'how evenly water lands: the driest quarter’s average over the overall average' },
    ],
    homework: {
      deed: 'Time a hose to fill a bucket and work out its flow and run time',
      how: '1) Use a bucket with gallon marks, or pour in 5 gallons from a jug. 2) Open the hose or spigot as you normally use it and time how long it takes to fill 5 gallons. Do it three times. 3) Flow in gpm = 5 ÷ minutes. Average the three. 4) Measure a lawn or garden patch in square feet. How many minutes would that hose take to put 1 inch of water on it? (1 inch over 1 square foot is 0.623 gallons.) Write it on one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agen202-7',
    title: 'Runoff, tile and soil loss on harder ground',
    minutes: 14,
    goals: [
      'Estimate peak runoff with the rational method',
      'Add up tile flows down a drainage network',
      'Find the cover factor that brings soil loss under the limit',
    ],
    steps: [
      {
        say: 'Now the water you do not want. A storm lands in minutes, so we size for the peak flow, then check that soil loss stays under its limit.',
        board: {
          title: 'AGEN 202 · Lesson 7: Runoff, tile, soil loss',
          lines: [
            'Rational method: Q = C × i × A',
            'Q in cfs, i in inches per hour, A in acres',
            'A tile main carries the sum of what joins it',
            'Soil loss: choose C and P to land under T',
          ],
        },
      },
      { say: 'The rational method is the quick tool for a small drainage area, like a field. It gives the peak runoff rate, not the storm’s total volume.' },
      {
        say: 'Three factors. C is the runoff coefficient, from a table. i is rainfall intensity for the storm you design for. A is the acres draining to the point.',
        board: {
          title: 'Peak runoff, the rational method',
          lines: [
            'C: from a table, 0 to 1. Bare ground high, pasture low',
            'i: intensity (in/hr) of the design storm',
            'A: acres draining to the point you are sizing',
            'C 0.40 × i 3.0 in/hr × A 15 acres = 18 cfs',
          ],
        },
      },
      { say: 'Why cfs? Culverts, ditches and waterways are rated in cubic feet per second. One cfs is about 449 gallons a minute, so 18 cfs is roughly 8,000 gpm.' },
      { say: 'The intensity comes from the storm you design for. A 10-year storm has a 10 percent chance of happening in any year. The owner chooses the risk.' },
      { say: 'Intensity is not a storm’s total rain. Treating 3 inches of total rain as 3 inches an hour is a classic slip. Intensity depends on how long it rains.' },
      {
        say: 'Tile systems add up. Each lateral carries what its own acres give. The main below carries the sum.',
        board: {
          title: 'Tile lines add up',
          lines: [
            '3 laterals, 8 acres each, coefficient 3/8 in/day',
            'Each: 8 × 0.375 = 3 acre-in a day',
            '3 × 27,154 ÷ 1,440 = 56.6 gpm per lateral',
            'The main below the last lateral: 3 × 56.6 = 170 gpm',
            'Size each pipe for the flow it carries',
          ],
        },
      },
      { say: 'Real pipe size comes from the maker’s capacity chart, using flow and slope. And always check that the outlet can take the full flow of the main.' },
      {
        say: 'Soil loss next. The goal is simple: keep A at or under T. If the soil and rain are fixed, solve for the cover factor you need.',
        board: {
          title: 'Meeting the tolerable loss',
          lines: [
            'A = R × K × LS × C × P, and the goal is A ≤ T',
            'Needed C = T ÷ (R × K × LS × P)',
            'R 120, K 0.30, LS 1.5, P 1.0, T 4 t/ac/yr',
            'C = 4 ÷ (120 × 0.30 × 1.5) = 4 ÷ 54 = 0.074',
            'No-till and a cover crop can bring C into that range',
          ],
        },
      },
      { say: 'A conservation planner reads real C values for crops and residue from published tables. Your math sets the target. The tables show how to hit it.' },
      { say: 'The final check is outdoors. After a heavy rain, walk the field. Rills, a muddy outlet or a young gully say the paper design is not holding yet.' },
      {
        lab: {
          title: 'Contours, a strip and a waterway',
          at: 0,
          intro: 'Come to the demonstration table. Three sloped trays sit under the rain simulator: straight rows, contour rows, and a grass strip at the foot.',
          steps: [
            {
              do: 'Run the rain on the straight-row tray',
              see: 'Water follows the rows straight downhill, picks up speed and cuts a small rill. The jar at the bottom fills with brown water.',
            },
            {
              do: 'Run it on the contour-row tray',
              see: 'Each row holds water for a moment, and much less reaches the jar. One low spot in a row spills over and starts a small rill.',
            },
            {
              do: 'Look at the broken row',
              ask: 'What does one overtopped contour row show?',
              replies: ['Rows only slow water, so big storms need a safe outlet', 'Contour rows never work', 'The rain was too gentle'],
              right: 0,
              why: 'Contour rows slow water but cannot hold a big storm. Steeper fields add terraces and a grassed outlet so the overflow goes somewhere safe.',
            },
            {
              do: 'Run it with the grass strip at the foot',
              see: 'Water slows in the grass and drops its soil there. The jar below the strip runs nearly clear.',
            },
            {
              do: 'Pick the fix for the gully',
              ask: 'Water still concentrates and cuts down the middle of the tray. What carries it off safely?',
              replies: ['A grassed waterway', 'Deeper tillage', 'Straight rows downhill'],
              right: 0,
              why: 'A shaped channel kept in grass carries concentrated flow without cutting, and the grass holds the soil in place.',
            },
          ],
          record: 'In your own words: what does each of these do: contour rows, a grass strip, a waterway?',
          after: 'Slow it, filter it, carry it off. Most conservation plans are those three moves in some order.',
        },
      },
      {
        check: {
          ask: 'A 20-acre field has C = 0.35 and the design storm is 2.0 in/hr. What is the peak flow?',
          replies: ['14 cfs', '7 cfs', '0.14 cfs', '70 cfs'],
          right: 0,
          why: 'Q = 0.35 × 2.0 × 20 = 14 cfs. Dropping the area gives 0.7, and an arithmetic slip gives the others. Multiply all three factors.',
        },
      },
      { say: 'Two on your own. Write the formula first, then put the numbers in, with the units beside them.' },
      {
        solve: {
          title: 'Peak flow for a culvert',
          prompt: 'A culvert drains 24 acres with C = 0.30. The design storm is 2.5 in/hr. What peak flow must it carry, in cfs?',
          answer: 18,
          tolerance: 0.2,
          unit: 'cfs',
          hints: [
            'Use Q = C × i × A with C = 0.30, i = 2.5 and A = 24.',
            '0.30 × 2.5 = 0.75. Then multiply by 24.',
          ],
          solution: 'Q = 0.30 × 2.5 × 24 = 18 cfs. That is about 8,000 gallons a minute, so the culvert is not a small pipe.',
          after: 'An engineer picks a culvert from a chart for 18 cfs and then checks the outlet for erosion.',
        },
      },
      {
        solve: {
          title: 'What cover factor do you need?',
          prompt: 'R = 150, K = 0.28, LS = 1.0, P = 0.8. The tolerable loss T is 3 tons per acre per year. What C brings the loss down to T? Give C to three decimals.',
          answer: 0.089,
          tolerance: 0.003,
          hints: [
            'Rearrange A = R × K × LS × C × P to C = T ÷ (R × K × LS × P).',
            'Bottom: 150 × 0.28 × 1.0 × 0.8 = 33.6. Then 3 ÷ 33.6.',
          ],
          solution: 'R × K × LS × P = 150 × 0.28 × 1.0 × 0.8 = 33.6. C = 3 ÷ 33.6 = 0.089. Any C at or below that meets T.',
          after: 'A planner would then pick a crop and residue practice from the tables whose C is at or below 0.089.',
        },
      },
      {
        check: {
          ask: 'Tile lateral A carries 40 gpm and lateral B carries 55 gpm. Both join one main. What flow does the main carry below the junction?',
          replies: ['95 gpm', '55 gpm', '47.5 gpm', '2,200 gpm'],
          right: 0,
          why: 'Flows in a network add: 40 + 55 = 95 gpm. The average, 47.5, would make the main too small to carry both.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a tile main need a bigger pipe than any single lateral that feeds it?',
          look: ['sum', 'flow', 'laterals', 'capacity', 'carries'],
          model: 'Each lateral adds its flow to the main, so the main carries the sum of all of them. A pipe sized for one lateral would be overwhelmed, so the capacity must grow as the flows join.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the machine that does the work: pumps, pipe and the power bill.' },
    ],
    recap: [
      'Peak runoff Q (cfs) = C × i × A, with i the storm’s intensity in in/hr and A in acres.',
      'In a tile network, flows add: a main carries the sum of the laterals joining it.',
      'To meet the tolerable loss, solve for C = T ÷ (R × K × LS × P).',
      'Contours slow water, strips filter it, waterways carry the rest off safely.',
    ],
    words: [
      { term: 'rational method', means: 'a quick formula for peak runoff from a small drainage area: Q = C × i × A' },
      { term: 'runoff coefficient', means: 'the share of rainfall that runs off, from 0 to 1' },
      { term: 'rainfall intensity', means: 'how hard it rains, in inches per hour' },
      { term: 'cfs', means: 'cubic feet per second, the usual unit for ditch and culvert flows' },
      { term: 'lateral', means: 'a small tile line that feeds a larger main' },
    ],
    homework: {
      deed: 'Estimate the peak runoff from a roof or small lot near you',
      how: '1) Choose a roof, driveway or small lot and measure its area in square feet. Divide by 43,560 for acres. 2) Use C = 0.9 for a roof or pavement, or 0.3 for lawn. 3) Use i = 3 in/hr as a practice storm. 4) Compute Q = C × i × A in cfs, and multiply by 449 for gpm. 5) Note where a downspout or slope sends the water, with a photo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agen202-8',
    title: 'Pump choices, pipe sizes and the power bill',
    minutes: 14,
    goals: [
      'Check a pump’s operating point and size the motor',
      'Choose a pipe size by velocity',
      'Turn brake horsepower into a season’s power cost',
    ],
    steps: [
      {
        say: 'The design lives where pump and pipe meet, and you pay for it every hour it runs. Today: check a pump point, choose a pipe and price the power.',
        board: {
          title: 'AGEN 202 · Lesson 8: Pumps, pipes, power',
          lines: [
            'A pump has a curve: more flow means less head',
            'Check pipe velocity before you accept a size',
            'kW in = brake hp × 0.746 ÷ motor efficiency',
            'Cost = kWh × price per kWh',
          ],
        },
      },
      { say: 'A pump curve is a chart from the maker. Flow in gpm runs across, head in feet runs up. The line slopes down: more flow, and the pump lifts less.' },
      { say: 'Find the flow and head you need on the chart. Your point should sit near the pump’s best efficiency point. Far from it, you pay in power and wear.' },
      {
        say: 'A worked check. Read the efficiency off the chart at your point, then work backward to the horsepower the shaft needs.',
        board: {
          title: 'A worked pump check',
          lines: [
            'Need 300 gpm at 140 ft of total head',
            'Water hp = 300 × 140 ÷ 3,960 = 10.6',
            'Chart efficiency at that point: 65%',
            'Brake hp = 10.6 ÷ 0.65 = 16.3 hp',
            'Next standard motor with margin: 20 hp',
          ],
        },
      },
      { say: 'Motors come in standard sizes, so you round up. A little margin covers a hotter year. A much bigger motor costs more and runs less efficiently.' },
      {
        say: 'Now the pipe. Check velocity at your flow before you accept a size. Fast water means friction, noise and surges.',
        board: {
          title: 'Pipe size by velocity',
          lines: [
            'V = 0.408 × gpm ÷ D² (D in inches)',
            '300 gpm in 6 in: 0.408 × 300 ÷ 36 = 3.4 ft/s',
            '300 gpm in 5 in: 0.408 × 300 ÷ 25 = 4.9 ft/s',
            '300 gpm in 4 in: 0.408 × 300 ÷ 16 = 7.7 ft/s',
            'Keep under about 5 ft/s: 6 in is safe, 5 in is close',
          ],
        },
      },
      { say: 'Fast water in a small pipe also brings surges when a valve shuts. That is water hammer, and it can crack pipe and fittings.' },
      {
        say: 'Then the power bill. Motors waste a little too, so the power drawn from the wall is more than the brake horsepower.',
        board: {
          title: 'What the power bill really is',
          lines: [
            'Brake hp 16.3, motor efficiency 90%',
            'kW = 16.3 × 0.746 ÷ 0.90 = 13.5 kW',
            '400 hours a season: 13.5 × 400 = 5,400 kWh',
            'At $0.11 per kWh: about $594 a season',
            'Rates differ by utility: use the one on the real bill',
          ],
        },
      },
      { say: 'Compare two choices. A 5 inch pipe is cheaper to buy but burns more power every hour. Over ten years the bigger pipe often wins. Price both sides.' },
      { say: 'A diesel engine drives some pumps. Then you price fuel, not kilowatt-hours. The flow and head math is the same. Only the last step changes.' },
      {
        lab: {
          title: 'Read an operating point on the model',
          at: 2,
          intro: 'Come to the irrigation model. Arjun has put a flow meter, a gauge and the maker’s pump curve on the board beside the pump.',
          steps: [
            {
              do: 'Read the flow meter and the gauge',
              see: 'The meter reads 300 gpm and the gauge reads 60 psi at the pump outlet. Arjun converts it: 60 psi is about 139 feet of head.',
            },
            {
              do: 'Mark the point on the pump curve',
              see: 'The point sits close to the peak of the efficiency line. Arjun says that is where this pump wastes the least.',
            },
            {
              do: 'Close the valve until flow falls to 150 gpm',
              ask: 'The point slides along the curve. What happens to the head the pump makes?',
              replies: ['It rises', 'It falls', 'It stays the same'],
              right: 0,
              why: 'On a centrifugal pump’s curve, less flow means more head, which is why the gauge climbs as you throttle. It also moves away from the best-efficiency point.',
            },
            {
              do: 'Think about the energy',
              ask: 'Throttling a valve cuts the flow. Is that an efficient way to use a pump?',
              replies: ['No, the pump still burns power making head the valve wastes', 'Yes, because flow falls', 'Yes, because head rises'],
              right: 0,
              why: 'A valve burns the extra head as heat and noise. A trimmed impeller or a variable-speed drive matches the pump to the load with far less waste.',
            },
          ],
          record: 'In your own words: why is a point near the best efficiency worth finding?',
          after: 'That is how a technician reads a pump: three numbers and a curve.',
        },
      },
      { say: 'Two on your own. First the pipe, then the bill. Convert units before you multiply.' },
      {
        solve: {
          title: 'Is this pipe fast?',
          prompt: 'A line carries 240 gpm in a 4 inch pipe. What is the velocity in feet per second? Use V = 0.408 × gpm ÷ D².',
          answer: 6.1,
          tolerance: 0.1,
          unit: 'ft/s',
          hints: [
            'D squared is 4 × 4 = 16.',
            '0.408 × 240 = 97.9. Divide by 16.',
          ],
          solution: 'V = 0.408 × 240 ÷ 16 = 97.92 ÷ 16 = 6.1 ft/s. That is over the usual 5 ft/s limit, so go to a 5 or 6 inch pipe.',
          after: 'Over the limit means more friction, more noise and a real risk of surges.',
        },
      },
      {
        solve: {
          title: 'What does a season of pumping cost?',
          prompt: 'A pump needs 20 brake hp. The motor is 90% efficient and runs 500 hours at $0.12 per kWh. What is the season’s power cost? Use 1 hp = 0.746 kW.',
          answer: 995,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'kW drawn = 20 × 0.746 ÷ 0.90.',
            'That is 16.58 kW. Multiply by 500 hours, then by $0.12.',
          ],
          solution: '20 × 0.746 ÷ 0.90 = 16.58 kW. × 500 h = 8,289 kWh. × $0.12 = $995 a season.',
          after: 'A 5 percent gain in efficiency would save about $50 a year here, and the savings pile up over the pump’s life.',
        },
      },
      {
        check: {
          ask: 'A flow of 400 gpm must stay under 5 ft/s. What is the smallest of these sizes that does it?',
          replies: ['4 inch', '5 inch', '6 inch', '8 inch'],
          right: 2,
          why: 'V = 0.408 × 400 ÷ D². At 5 inch it is 6.5 ft/s, too fast. At 6 inch it is 4.5 ft/s, which passes. The 8 inch works but costs more than needed.',
        },
      },
      {
        check: {
          ask: 'A farmer says: the pump is 60% efficient, so it only needs 60% of the water horsepower. Is that right?',
          replies: ['No. Brake hp is water hp divided by 0.60, so it needs more', 'Yes, that is what efficiency means', 'No, efficiency does not change the horsepower', 'Yes, but only for a new pump'],
          right: 0,
          why: 'Losses mean the shaft must supply more than the water receives. Divide water horsepower by efficiency, so 10 water hp at 60% needs about 16.7 hp at the shaft.',
        },
      },
      {
        note: {
          prompt: 'Write the steps from a flow and a head to a season’s power cost, in order.',
          example: 'Water hp = gpm × head ÷ 3,960. Brake hp = that ÷ pump efficiency. kW = brake hp × 0.746 ÷ motor efficiency. Cost = kW × hours × price.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Unit 2. Next unit we go to work: real clients, real documents and the rules of the job.' },
    ],
    recap: [
      'A pump’s curve slopes down: more flow, less head. Aim near its best efficiency point.',
      'Pick the smallest pipe that stays under about 5 ft/s, and price energy as well as pipe.',
      'kW drawn = brake hp × 0.746 ÷ motor efficiency. Cost = kW × hours × price per kWh.',
      'Throttling a valve wastes energy as heat. Match the pump to the load instead.',
    ],
    words: [
      { term: 'pump curve', means: 'the maker’s chart of how much head a pump gives at each flow' },
      { term: 'best efficiency point', means: 'the flow at which a pump wastes the least energy' },
      { term: 'water hammer', means: 'a pressure surge when flowing water is stopped suddenly' },
      { term: 'kilowatt-hour', means: 'the energy of one kilowatt used for one hour, the unit electricity is sold in' },
    ],
    homework: {
      deed: 'Price the electricity of a household pump or appliance for a season',
      how: '1) Find a motor or appliance with a nameplate or label that gives watts, amps or horsepower: a sump pump, fan, well pump label on paper, or a window air conditioner. Do not open anything or touch wiring. 2) Convert to kW (1 hp = 0.746 kW; watts ÷ 1,000; if only amps are given, watts = amps × volts, about 120 for a household plug). 3) Guess honest hours of use for one season. 4) Find your price per kWh on your electric bill. 5) Cost = kW × hours × price. Write the steps on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agen202-9',
    title: 'On the job: reading a soil report for a client',
    minutes: 13,
    goals: [
      'Pull the four soil properties an irrigation plan needs from a soil survey',
      'Turn a report into a root zone size and a watering interval',
      'Write a short, honest reply to the client',
    ],
    steps: [
      {
        say: 'From here on it is the job. A client calls. Dana has six acres of orchard and wants to know if her soil can carry drip. You start with a map.',
        board: {
          title: 'AGEN 202 · Lesson 9: The soil report',
          lines: [
            'Start with the free USDA Web Soil Survey (U.S. only)',
            'Mark the client’s land as an area of interest',
            'Read four properties: water, drainage, speed, slope',
            'Tell the client what it means and what you still must check',
          ],
        },
      },
      { say: 'Web Soil Survey is run by the USDA’s Natural Resources Conservation Service. Farmers, engineers and planners use it daily, and it costs nothing.' },
      { say: 'You draw the area of interest, the AOI, on an aerial photo. The site lists the soil map units inside it and how much land each covers.' },
      {
        say: 'Then you pull reports for the AOI. These four properties answer most irrigation questions.',
        board: {
          title: 'Four properties to pull',
          lines: [
            'Available water capacity, in inches for the layers you pick',
            'Drainage class: well drained to poorly drained',
            'Hydrologic soil group, A to D: how fast water soaks in',
            'Saturated hydraulic conductivity (Ksat) of each layer',
            'Slope, in percent, for each map unit',
          ],
        },
      },
      { say: 'Group A is sandy soil with fast intake and little runoff. Group D is clay or shallow soil over rock: slow intake and a lot of runoff.' },
      { say: 'A map unit is an average. It can hide small patches of other soils. So the report guides your first look, and your own probe in the field confirms it.' },
      {
        say: 'Now turn the report into numbers the client can use. The same chain from Unit 2 applies: root zone, usable water, then days.',
        board: {
          title: 'Turning the report into numbers',
          lines: [
            'Available water capacity: 0.14 in/in, top 30 inches',
            'Usable water = 0.14 × 30 × 0.50 (MAD) = 2.1 in',
            'Peak orchard use: 0.28 in/day',
            'Days between irrigations: 2.1 ÷ 0.28 = 7.5 days',
            'Drainage class well drained: tile is unlikely to be needed',
          ],
        },
      },
      { say: 'Write down your limits too. A shallow layer or a slow Ksat deep down means the real root zone is smaller than the 30 inches you assumed.' },
      {
        say: 'Now the reply. Dana did not ask for a lecture. Lead with the answer, and be honest about what you do not yet know.',
        board: {
          title: 'The reply to the client',
          lines: [
            'Lead with the answer: yes, drip fits, with one caution',
            'Two or three numbers, in plain words',
            'What you assumed and what you will confirm on site',
            'The next step, with a date',
            'Keep her land and her figures private',
          ],
        },
      },
      { say: 'Client information is private. A farm’s soil, yields and bills are the owner’s business. Never post her map or numbers without her permission.' },
      { say: 'On the visit, bring the report, a probe and a tape. Walk the area and check the map unit boundaries by feel before you trust the lines on the screen.' },
      {
        lab: {
          title: 'Read a soil profile card',
          at: 0,
          intro: 'Come to the demonstration table. A cutaway block of a field soil stands here with a printed profile card beside it, like a survey report.',
          steps: [
            {
              do: 'Read the profile card',
              see: 'The block shows loam over a clay layer that starts at 20 inches. The card gives 0.17 in/in for the loam and 0.12 in/in for the clay, and a drainage class: moderately well drained.',
            },
            {
              do: 'Find the root zone limit',
              ask: 'Roots will reach 30 inches, but the clay starts at 20. How should you count the layers?',
              replies: ['Use each layer’s own thickness and value', 'Use 0.17 for the whole 30 inches', 'Ignore the clay entirely'],
              right: 0,
              why: 'Roots do enter the clay, so it counts at its own value: 20 × 0.17 + 10 × 0.12 = 4.6 inches total. Using one value for both layers hides the difference.',
            },
            {
              do: 'Look at the mottles in the clay',
              see: 'The card explains that gray and orange mottles mark a layer that stays wet for part of the year. The clay in the block is streaked with both.',
            },
            {
              do: 'Decide what to tell the client',
              ask: 'The clay layer may stay wet in spring. What is the best note for the client?',
              replies: ['Check spring drainage on site before planting', 'Say the soil is perfect and needs no checks', 'Advise tile everywhere right away'],
              right: 0,
              why: 'A report points to something worth checking, not a final answer. Say it, and look in the field before the client spends money.',
            },
          ],
          record: 'In your own words: why does a soil report guide a site visit instead of replacing it?',
          after: 'That is the right habit. Data first, then boots on the ground.',
        },
      },
      {
        check: {
          ask: 'A soil report lists hydrologic soil group D for a field. What should you expect when you design the sprinklers?',
          replies: ['Slow intake and high runoff, so use low application rates', 'Fast intake, so apply water quickly', 'No runoff problem at all', 'Water drains straight through, so water often'],
          right: 0,
          why: 'Group D soils take water slowly and shed more of it. Pick low application rates and shorter sets so the soil can keep up and the water does not run off.',
        },
      },
      {
        solve: {
          title: 'From a report to a watering interval',
          prompt: 'A report gives available water capacity of 0.16 in/in over a 24 in root zone. MAD is 50% and peak crop use is 0.24 in/day. How many days between irrigations?',
          answer: 8,
          tolerance: 0.1,
          unit: 'days',
          hints: [
            'Usable water = 0.16 × 24 × 0.50.',
            'That is 1.92 inches. Divide by 0.24 in/day.',
          ],
          solution: 'Usable = 0.16 × 24 × 0.50 = 1.92 in. Days = 1.92 ÷ 0.24 = 8 days at the peak. The interval is longer when use is lower.',
          after: 'Eight days at the peak. In spring, with lower use, the interval stretches. Put both in the email.',
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the reply to Dana?',
          replies: ['Yes, drip fits your soil. I want to check one wet layer on site first.', 'Attached is a 12-page report of everything about your soil.', 'Soil is complicated. It depends on many things.', 'I cannot tell you anything until I visit.'],
          right: 0,
          why: 'It answers her question first, gives one honest caution, and names the next step. The long report and the vague replies make her do the work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you confirm a soil report on the ground before you promise a design?',
          look: ['average', 'map unit', 'patches', 'confirm', 'probe'],
          model: 'A map unit is an average and can hide patches of other soil. A probe or a hole on site confirms what the report says, so the design rests on the real ground and not only on a map.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, Marisol’s garden: a design and a price.' },
    ],
    recap: [
      'Web Soil Survey is the free place to start: mark the AOI, then pull water, drainage, soil group, Ksat and slope.',
      'Usable water = available water capacity × root depth × MAD. Days between irrigations = usable water ÷ crop use.',
      'A report is an average of a map unit. Confirm it with a probe or a hole on site.',
      'Reply to the client with the answer first, two or three numbers, your assumptions and the next step.',
    ],
    words: [
      { term: 'area of interest (AOI)', means: 'the piece of land you outline on Web Soil Survey to get its reports' },
      { term: 'map unit', means: 'a mapped area of one soil, or a mix of soils, on a soil survey' },
      { term: 'hydrologic soil group', means: 'a letter A to D that tells how fast water soaks in and how much runs off' },
      { term: 'Ksat', means: 'saturated hydraulic conductivity: how fast water moves through a soil when it is full' },
    ],
    homework: {
      deed: 'Run Web Soil Survey on your own address and write a client-style email',
      how: '1) Open Web Soil Survey, find a place you know (U.S. only), and draw a small area of interest. 2) Pull the Soil Map, available water capacity, drainage class, hydrologic soil group and slope. 3) Compute usable water for a 24 inch root zone at 50% MAD. 4) Write a short email to a pretend client: the answer first, two or three numbers, one thing to check on site. Keep a copy.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agen202-10',
    title: 'On the job: a drip design and a quote',
    minutes: 14,
    goals: [
      'Count a drip system’s demand and split it into zones',
      'List the parts in the right order from the spigot',
      'Write a quote with parts, labor and a margin',
    ],
    steps: [
      {
        say: 'Marisol runs a community garden with twelve raised beds. Hand watering is not working. She wants drip, and she wants a price.',
        board: {
          title: 'AGEN 202 · Lesson 10: A drip design and quote',
          lines: [
            'Ask first: beds, crops, water source, budget, upkeep',
            'Measure the supply: pressure and flow at the spigot',
            'Design in zones the supply can carry',
            'Write the quote: parts, labor, a margin for surprises',
          ],
        },
      },
      { say: 'Questions come before pipe. How big are the beds, what grows in them, and who will fix a clog in August? A design nobody can maintain fails.' },
      { say: 'Measure the supply next. A bucket test at the spigot gives flow in gpm. A pressure gauge on the spigot gives psi.' },
      {
        say: 'Then count the demand. Every emitter draws its rated flow, and they all draw at once.',
        board: {
          title: 'Count the demand',
          lines: [
            'Each bed: 2 lines × 8 emitters × 0.5 gph = 8 gph',
            '12 beds: 12 × 8 = 96 gph, which is 1.6 gpm',
            'Spigot test: 5 gpm. Plan on only 75%: 3.75 gpm',
            '1.6 is under 3.75, so one zone carries all 12 beds',
            'Over the limit? Split the beds into zones',
          ],
        },
      },
      { say: 'Why only 75 percent? Flow and pressure vary through the day, and long runs lose pressure. Leave room so the last bed still gets its share.' },
      { say: 'Zones run one at a time. A timer opens each valve in turn. More zones cut the demand at any moment, but cost more valves and a longer cycle.' },
      {
        say: 'Parts go in a set order from the spigot. Each one protects what comes after it.',
        board: {
          title: 'Parts, in order from the spigot',
          lines: [
            'Backflow preventer: protects the drinking water',
            'Shutoff valve and timer',
            'Filter (often about 150 mesh)',
            'Pressure regulator (many drip kits want about 25 psi)',
            'Main line, drip lines, and end caps you can open to flush',
          ],
        },
      },
      { say: 'Drip tubing is built for low pressure. A spigot can give 60 psi or more. The regulator keeps the tubing from blowing apart at its fittings.' },
      { say: 'Follow the maker’s instructions for the kit you buy. Mesh size, order and pressure differ by brand, and the warranty depends on them.' },
      {
        say: 'Now the quote. A client wants to read it in two minutes and know exactly what she is paying for.',
        board: {
          title: 'A quote a client can read',
          lines: [
            'Line items: part, quantity, unit price, line total',
            'Labor: hours × hourly rate. Be honest about hours',
            'Contingency of about 10% for what you cannot see',
            'What is not included: spigot repairs, extra beds',
            'A date until which the prices hold',
          ],
        },
      },
      { say: 'Prices change. Take them from a supplier’s catalog the day you write the quote, and write that date on the quote.' },
      {
        lab: {
          title: 'Zones and a manifold on the model',
          at: 2,
          intro: 'Come to the irrigation model. Arjun has a two-valve manifold, a filter, a regulator and two beds of drip line on the table.',
          steps: [
            {
              do: 'Open zone 1 only',
              see: 'The drip lines on the left bed start to bead and the gauge settles near 25 psi. Zone 2 stays dry.',
            },
            {
              do: 'Open both zones together',
              see: 'The gauge sags and the beads shrink. Both beds are now getting less than they should.',
            },
            {
              do: 'Think about the sag',
              ask: 'Why did the pressure fall when both valves opened?',
              replies: ['The supply was asked for more flow than it could carry', 'The regulator broke', 'Water prefers lower pressure'],
              right: 0,
              why: 'A supply delivers only so much flow at a given pressure. Doubling the demand pulls the pressure down, which is why you split a system into zones.',
            },
            {
              do: 'Open the end cap of a drip line',
              see: 'Brown water runs for a few seconds, then clears. That is flushing: the dirt that got past the filter leaves through the end.',
            },
          ],
          record: 'In your own words: why run zones one at a time?',
          after: 'That is design: match the demand to what the supply can carry.',
        },
      },
      {
        check: {
          ask: 'Using the order on the board, which is right, starting at the spigot?',
          replies: ['Backflow preventer, timer, filter, regulator, drip line', 'Drip line, regulator, filter, timer, backflow preventer', 'Regulator, drip line, backflow preventer, filter', 'Filter, drip line, timer, backflow preventer'],
          right: 0,
          why: 'Backflow preventer first to guard the supply, then control, cleaning, and pressure reduction before the tubing. Some kits put the timer first: follow the maker’s sheet.',
        },
      },
      {
        solve: {
          title: 'How many zones?',
          prompt: 'A client’s garden has 400 emitters at 1 gph each. The spigot gives 5 gpm and you plan on 75% of it. What is the least number of zones?',
          answer: 2,
          tolerance: 0.1,
          unit: 'zones',
          hints: [
            'Total demand = 400 gph, which is 400 ÷ 60 gpm.',
            'That is 6.67 gpm. The usable supply is 5 × 0.75 = 3.75 gpm. How many times does 3.75 go into 6.67?',
          ],
          solution: '400 gph ÷ 60 = 6.67 gpm. Usable supply = 5 × 0.75 = 3.75 gpm. 6.67 ÷ 3.75 = 1.8, so round up to 2 zones.',
          after: 'Always round zones up. Two zones of 200 emitters each draw 3.3 gpm, under the limit.',
        },
      },
      {
        solve: {
          title: 'What is the quote?',
          prompt: 'Example prices: materials $212.50 and labor of 5 hours at $35 an hour. Add 10% contingency on the total. What is the quote in dollars?',
          answer: 426.25,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Labor = 5 × 35 = 175. Add the materials.',
            'Subtotal is 387.50. Multiply by 1.10.',
          ],
          solution: 'Labor = 5 × $35 = $175. Subtotal = $212.50 + $175 = $387.50. With 10% contingency: $387.50 × 1.10 = $426.25.',
          after: 'Round to a clean number in the real quote, and list each part so she can see where it goes.',
        },
      },
      {
        check: {
          ask: 'A client asks you to guarantee the new drip system will double her harvest. What is the best reply?',
          replies: ['Promise the water delivery you control, not the harvest', 'Agree. Clients like confidence', 'Tell her harvests are always unpredictable and leave it', 'Guarantee it only in writing'],
          right: 0,
          why: 'You control the water: even delivery and the schedule. Weather, seed, pests and soil also set a harvest. Promise what you control, and never write a promise you cannot keep.',
        },
      },
      {
        note: {
          prompt: 'List what a good irrigation quote contains, in your own words.',
          example: 'Parts with quantities and prices, labor hours and rate, a contingency, what is left out, and a date the prices hold until.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, Joe’s farm: the rules and the safety of the job.' },
    ],
    recap: [
      'Count demand as emitters × gph, convert to gpm, and plan on about 75% of the supply’s measured flow.',
      'Split into zones when demand tops that limit. Always round the zone count up.',
      'Order from the spigot: backflow preventer, valve and timer, filter, regulator, tubing.',
      'A quote lists parts, labor and a contingency, what it leaves out, and when prices expire.',
    ],
    words: [
      { term: 'zone', means: 'a group of emitters or sprinklers watered together by one valve' },
      { term: 'manifold', means: 'a pipe fitting that splits one supply into several valve-controlled lines' },
      { term: 'regulator', means: 'a fitting that holds pressure down to a set level' },
      { term: 'contingency', means: 'extra money in a quote for costs you cannot see yet' },
      { term: 'flushing', means: 'opening a line’s end to let dirt wash out' },
    ],
    homework: {
      deed: 'Price a drip kit for a garden bed in a spreadsheet, without buying',
      how: '1) Measure a garden bed or planter you know, or choose a pretend one. 2) On a retailer’s website, find a drip kit and the parts to cover it: backflow preventer, timer, filter, regulator, tubing and emitters. Note each price and the date. 3) In Excel or Google Sheets, make columns for part, quantity, unit price and total. 4) Add labor hours and a 10% contingency, and show the total. Do not buy anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agen202-11',
    title: 'On the job: permits, backflow and safety',
    minutes: 14,
    goals: [
      'Name the rules to ask about before a water project',
      'Say why backflow matters when fertilizer goes through the system',
      'Follow a safe shutdown order before working on a pump',
    ],
    steps: [
      {
        say: 'Joe farms 40 acres. He wants to drain a wet corner, pump from a creek and feed fertilizer through the system. Each wish has a rule.',
        board: {
          title: 'AGEN 202 · Lesson 11: Rules and safety',
          lines: [
            'Water rights: who may take water, and how much',
            'Wetlands and drainage: permits and farm programs',
            'Backflow: nothing dirty may flow back into clean water',
            'Pumps, power and ditches: the hazards of the job',
          ],
        },
      },
      { say: 'In the U.S. the rules differ by state and county. Your job is not to know them all. It is to know which question to ask and who answers it.' },
      { say: 'Water rights first. Out West a water right is often ranked by date. In the wetter East it often goes with land beside the water. Check your state.' },
      { say: 'Taking water from a creek, a pond or a well can need a permit or a registered right. Ask your state’s water agency before you buy a pump.' },
      {
        say: 'Then the wet corner. A low spot that stays wet may be a wetland, and draining a wetland can be illegal without a permit.',
        board: {
          title: 'The wet corner',
          lines: [
            'Draining a wetland can need a permit',
            'Federal rules (Clean Water Act, Swampbuster) may apply',
            'Swampbuster can cost a farm its program payments',
            'Ask the local NRCS office before you dig or lay tile',
            'NRCS practice standards are numbered: 412 grassed waterway',
          ],
        },
      },
      { say: 'NRCS standards are the engineer’s playbook. Number 412 is the grassed waterway and 449 is irrigation water management. Read the one for your job.' },
      {
        say: 'Fertilizer through the system is fertigation. It needs two things: a calculation and backflow protection.',
        board: {
          title: 'Backflow and fertigation',
          lines: [
            'Backflow: water running backward into the supply line',
            'It can pull fertilizer or creek water into drinking water',
            'A backflow preventer stops it. Local code sets the type',
            'Pounds of product = pounds of N ÷ share of N in the product',
            '40 lb N × 12 acres = 480 lb N. At 20% N: 2,400 lb product',
          ],
        },
      },
      { say: 'Over-applying fertilizer through irrigation washes nitrate to creeks and wells. Apply small doses, and check soil water first.' },
      {
        say: 'Now the hazards. These five come up again and again in irrigation work.',
        board: {
          title: 'Hazards on the job',
          lines: [
            'Electricity: a licensed electrician wires and tests motors',
            'Lockout: switch off, lock the disconnect, then work',
            'Pressure: bleed to zero on the gauge before opening a fitting',
            'Digging: call 811 first. Trenches can collapse',
            'Water: ponds, ditches and canals cause drownings',
          ],
        },
      },
      { say: 'Never trust a switch alone. Put your own lock on the disconnect, press the start button to prove it is dead, and keep the key in your pocket.' },
      { say: 'Hand Joe a one-page checklist: what to ask, backflow, lockout, 811. Keep it short enough that he will really use it, and sign and date it.' },
      {
        lab: {
          title: 'Shut a pump down safely',
          at: 2,
          intro: 'Come to the irrigation model. Arjun must change a gasket on the discharge line. First we do the shutdown, in order.',
          steps: [
            {
              do: 'Stop the pump at its switch',
              see: 'The motor spins down. The gauge falls but does not reach zero, because the line is still full and under pressure.',
            },
            {
              do: 'Lock and tag the disconnect',
              see: 'Arjun clips his own padlock on the disconnect and hangs a tag with his name and the date. No one can switch it on by mistake while he works.',
            },
            {
              do: 'Prove that it is dead',
              ask: 'How does Arjun prove the pump is off before he starts?',
              replies: ['Press the start button and see that nothing happens', 'Trust the tag alone', 'Ask a friend if it looks off'],
              right: 0,
              why: 'The lock and tag are the barrier, and the try-it test is the proof. Never trust a switch’s position or a tag alone.',
            },
            {
              do: 'Relieve the pressure',
              ask: 'What must the gauge read before he opens the line?',
              replies: ['Zero', '10 psi, which is safe', 'Whatever it reads'],
              right: 0,
              why: 'Pressure left in a pipe can spray a gasket or a fitting into your face. Open a bleed valve and wait until the gauge reads zero.',
            },
            {
              do: 'Open the line',
              see: 'With the gauge at zero Arjun opens the flange. A little water trickles out and stops. He changes the gasket and starts the steps again in reverse.',
            },
          ],
          record: 'In your own words: list the four steps of a safe pump shutdown.',
          after: 'Stop, lock, test, relieve. A short rule that has saved fingers and lives.',
        },
      },
      {
        check: {
          ask: 'Joe wants to lay tile to drain a corner that stays wet every spring. What is the first step?',
          replies: ['Ask the local NRCS office whether it is a wetland', 'Rent a trencher this weekend', 'Lay the tile and ask later', 'Check the price of pipe'],
          right: 0,
          why: 'Ask before you dig. If it is a wetland, tiling it can break the law and cost the farm its program payments. A phone call is cheap, and a fine is not.',
        },
      },
      {
        solve: {
          title: 'How much fertilizer product?',
          prompt: 'A client wants 30 pounds of nitrogen per acre on 25 acres. The product is 28% nitrogen by weight. How many pounds of product does she need?',
          answer: 2679,
          tolerance: 2,
          unit: 'pounds',
          hints: [
            'Total nitrogen = 30 × 25 = 750 pounds.',
            'Divide 750 by 0.28, the share that is nitrogen.',
          ],
          solution: 'N needed = 30 × 25 = 750 lb. Product = 750 ÷ 0.28 = 2,679 lb. Dividing by the share, not multiplying, is the step people miss.',
          after: 'Then it goes in over several waterings, not at once, and always behind a backflow preventer.',
        },
      },
      {
        check: {
          ask: 'Why must a system that injects fertilizer have backflow protection?',
          replies: ['If pressure drops, fertilizer could flow back into the water supply', 'It makes the fertilizer stronger', 'It keeps emitters from clogging', 'The pump needs it to prime'],
          right: 0,
          why: 'A pressure drop upstream can pull water backward. Without a preventer, fertilizer or creek water can end up in a well or in the drinking water line.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what three questions would you ask Joe before you start his project?',
          look: ['permit', 'wetland', 'water', '811', 'backflow', 'safety'],
          model: 'Is the wet corner a wetland and who must I ask? Do you have the right to take creek water? Will fertilizer go through the line, so we need backflow protection? And before any digging, have we called 811?',
        },
      },
      { pause: PAUSE },
      { say: 'Next, Priya’s pivot: finding what is wrong and handing it back.' },
    ],
    recap: [
      'Ask before you pump or dig: water rights, wetland and drainage rules, and your local NRCS office.',
      'Fertigation needs a backflow preventer. Pounds of product = pounds of N ÷ the share of N.',
      'Safe shutdown: stop, lock and tag, prove it dead, relieve pressure to zero.',
      'Call 811 before digging, and keep clear of deep trenches and open water.',
    ],
    words: [
      { term: 'water right', means: 'the legal permission to take a stated amount of water from a source' },
      { term: 'backflow', means: 'water flowing backward in a pipe, which can carry contamination into clean water' },
      { term: 'lockout', means: 'a lock and tag on a power disconnect so no one can switch the machine on' },
      { term: 'Swampbuster', means: 'a U.S. farm program rule that can end payments if a wetland is drained or cropped' },
      { term: 'practice standard', means: 'NRCS’s numbered written standard for a conservation practice, such as a waterway' },
    ],
    homework: {
      deed: 'Make a one-page "who to ask" sheet for water projects in your state',
      how: '1) Search for your state’s water resources agency and note what it says about taking surface water or drilling a well. 2) Find the 811 number and your local NRCS or conservation district office. 3) Write a one-page checklist: water rights, wetlands, backflow, lockout, 811. 4) Include the phone numbers or web pages. This is a reference sheet only; do not call anyone about a real project unless you have one.',
      link: 'https://call811.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agen202-12',
    title: 'On the job: troubleshooting and the handoff',
    minutes: 14,
    goals: [
      'Find a fault by measuring pressure and flow, not by guessing',
      'Match common symptoms to their first checks',
      'Write a short handoff note and keep a maintenance log',
    ],
    steps: [
      {
        say: 'Priya manages a farm. She texts you: the far end of her pivot looks dry. Do not guess. Measure, find the cause, fix one thing and write it down.',
        board: {
          title: 'AGEN 202 · Lesson 12: Troubleshoot and hand off',
          lines: [
            'Measure before you touch anything',
            'Compare pressure and flow to the design values',
            'Walk the system from the pump out',
            'Log what you found, what you did and what is next',
          ],
        },
      },
      { say: 'Guessing wastes days. A far end can run dry from low pressure, a leak, clogged nozzles, a worn pump or a partly closed valve.' },
      { say: 'The tools are simple. A pressure gauge, a flow meter or a bucket and stopwatch, catch cans, and a notebook or spreadsheet for the log.' },
      {
        say: 'Start with pressure along the line. Read it at the pump, after the filter and at the far end, and compare each to design.',
        board: {
          title: 'Pressure along a system',
          lines: [
            'Pump outlet 45 psi, design 45: pump looks fine',
            'After the filter 33 psi, design 42: a 12 psi drop',
            'End of the line 30 psi, design 38',
            'A clean filter costs a few psi. A big jump means plugged',
            'Big drops show where the problem sits',
          ],
        },
      },
      { say: 'Read the numbers as a story. Pressure falls where something resists the water. A drop far above design, right at one fitting, points at that fitting.' },
      { say: 'Then check flow. Time how long the line takes to fill a bucket of known size. Five gallons in 24 seconds is 12.5 gallons per minute.' },
      {
        say: 'Common symptoms have common first checks. Work down the list before you start replacing parts.',
        board: {
          title: 'Symptom and first check',
          lines: [
            'Low pressure everywhere: pump wear, suction, a big leak',
            'A big drop at one fitting: a plugged filter or valve',
            'Low flow, normal pressure: clogged nozzles or emitters',
            'Wet spot in a dry field: a leak, so walk the line',
            'Rattle at the pump: cavitation, shut down, check suction',
          ],
        },
      },
      { say: 'Leaks are quiet thieves. A pipe leaking 3 gallons a minute loses 4,320 gallons a day, and nobody sees it unless they walk the line.' },
      { say: 'Change one thing at a time. If you clean the filter and fix a leak together, you will not know which one fixed it.' },
      {
        say: 'Then you hand the system back. Priya will not read a long report. Give her three short parts: what you found, what you fixed, what to watch.',
        board: {
          title: 'The handoff note',
          lines: [
            'Date, system, who reported it, what they saw',
            'What you measured: pressures and flow, with units',
            'What you found and what you changed',
            'What you did not fix and what to watch',
            'Who to call if it comes back',
          ],
        },
      },
      { say: 'A maintenance log is also a money tool. Filter cleanings, flushes and pump hours show when a part is wearing out, before the season is lost.' },
      {
        lab: {
          title: 'Find the fault on the model',
          at: 2,
          intro: 'Come to the irrigation model. Arjun has hidden a fault in the line. Gauges stand at the pump, after the filter and at the end of the line.',
          steps: [
            {
              do: 'Read the three gauges',
              see: 'Pump 45 psi, after the filter 33 psi, end of the line 30 psi. The design values on the card are 45, 42 and 38.',
            },
            {
              do: 'Find where the extra drop happens',
              ask: 'Where is the pressure being lost?',
              replies: ['Across the filter', 'At the end of the line', 'At the pump itself'],
              right: 0,
              why: 'The design allows a 3 psi drop across the filter (45 to 42) but it is 12 psi here. A plugged filter resists the water and costs pressure downstream.',
            },
            {
              do: 'Open the filter and look',
              see: 'The screen is caked with fine silt. Arjun rinses it and puts it back. The gauges move to 45, 42 and 38, right on design.',
            },
            {
              do: 'Decide what goes in the log',
              ask: 'What should the log entry say?',
              replies: ['The readings before and after, the cause, the fix and a date', 'Fixed it', 'Nothing. The problem is gone'],
              right: 0,
              why: 'Numbers let the next person see a pattern. If the filter plugs every week, the cure is a coarser pre-filter or a cleaner source, not another rinse.',
            },
          ],
          record: 'In your own words: what are the three parts of a good handoff note?',
          after: 'Found, fixed, watch. Three words that build trust.',
        },
      },
      {
        check: {
          ask: 'A drip line shows normal pressure at both ends, but the beds are dry and flow is low. What is the likely cause?',
          replies: ['Clogged emitters', 'A worn pump', 'Too much pressure', 'A leaking pump seal'],
          right: 0,
          why: 'Pressure is fine, so the pump and pipe are carrying water. Low flow at normal pressure means something small is blocking it: emitters or a plugged screen.',
        },
      },
      {
        solve: {
          title: 'How much flow is the line giving?',
          prompt: 'A line fills a 5 gallon bucket in 24 seconds. What is its flow in gallons per minute?',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'gpm',
          hints: [
            'Gallons per second is 5 ÷ 24.',
            'Multiply by 60 to turn seconds into minutes.',
          ],
          solution: '5 ÷ 24 = 0.2083 gallons per second. × 60 = 12.5 gpm. If the design flow is 15 gpm, the line is giving about 83% of it.',
          after: 'Now Priya has a number: 83% of design. That tells you where to look next.',
        },
      },
      {
        solve: {
          title: 'What is the leak costing?',
          prompt: 'A buried line leaks 3 gallons a minute all day and night. How many gallons does it lose in 24 hours?',
          answer: 4320,
          tolerance: 5,
          unit: 'gallons',
          hints: [
            'There are 24 × 60 = 1,440 minutes in a day.',
            'Multiply 1,440 by 3.',
          ],
          solution: '24 hours × 60 minutes = 1,440 minutes. 1,440 × 3 gpm = 4,320 gallons a day. That is about 0.16 acre-inch every day.',
          after: 'A small leak, a big number. That is why finding it is worth a walk.',
        },
      },
      {
        check: {
          ask: 'You clean a filter and tighten a leaking fitting on the same visit. Flow improves. What do you know?',
          replies: ['That one or both fixes helped, but not which', 'That the filter fixed it', 'That the fitting fixed it', 'That neither made a difference'],
          right: 0,
          why: 'Two changes at once blur the cause. Change one thing, measure, then change the next. Your log should say which step moved the number.',
        },
      },
      {
        note: {
          prompt: 'Write a three-sentence handoff note for the plugged filter on the model: found, fixed, watch.',
          example: 'Found the filter plugged: 12 psi drop against 3 designed. Rinsed it and pressure came back to design. Watch it weekly; if it plugs again, add a coarser pre-filter.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Unit 3. Next, you carry one project of your own from plan to finish.' },
    ],
    recap: [
      'Measure first: pressure at the pump, after the filter and at the end, and flow with a bucket and stopwatch.',
      'Symptoms point to first checks: a big drop at a fitting is a plug, low flow at normal pressure is clogged outlets.',
      'Change one thing at a time so you know what fixed it.',
      'A handoff note says what you found, what you fixed and what to watch, and the log keeps the numbers.',
    ],
    words: [
      { term: 'troubleshooting', means: 'finding the cause of a fault by measuring and testing in order' },
      { term: 'pressure drop', means: 'the pressure lost as water passes through a fitting, filter or length of pipe' },
      { term: 'bucket test', means: 'timing how long a flow takes to fill a container of known size' },
      { term: 'maintenance log', means: 'a dated record of readings, cleanings and repairs on a system' },
    ],
    homework: {
      deed: 'Run a 15-minute check on a home water system and log it',
      how: '1) Pick a hose, a sprinkler, a drip line or a rain barrel setup at home. 2) Look for leaks at every joint, and note any spot that stays wet. 3) Do a bucket test and note the flow in gpm. 4) Look at any filter screen or sprinkler nozzle: is it clean? 5) Write a three-part handoff note (found, fixed, watch) and start a log in a notebook or spreadsheet. Do not work on electrical or gas parts.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agen202-13',
    title: 'Your project: plan a water system for a garden bed',
    minutes: 13,
    goals: [
      'Set a measurable target for a real garden bed’s water plan',
      'List the measurements and the plan sheet you need',
      'Work out a bed’s weekly water in gallons',
    ],
    steps: [
      {
        say: 'Today your project begins. You will plan a water system for one real garden bed, build it, test it and show it. Four sittings, one page.',
        board: {
          title: 'AGEN 202 · Lesson 13: Plan the project',
          lines: [
            'The project: a water plan for one real garden bed',
            'Sittings: plan, build and run, test and improve, show',
            'No bed? Use pots, a window box or a friend’s garden',
            'Success: soil stays between field capacity and half depletion',
          ],
        },
      },
      { say: 'Pick a bed you can reach every day for two weeks. Bigger is not better. A 4 by 8 foot bed or six pots is plenty. Finishing is the point.' },
      { say: 'Set success in numbers first. Without a target you cannot tell if it worked. Ours: no wilting, no runoff, and a weekly water use you can state.' },
      {
        say: 'Then the plan sheet. One page, five parts. You will fill it from what you learned in Units 1 to 3.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Site: sketch, area in sq ft, sun, crop',
            'Soil: texture, probe readings, water capacity from the survey',
            'Source: bucket-test flow in gpm for the hose or can',
            'Need: crop use per day, then weekly gallons',
            'Method: hand, soaker or drip, plus a schedule',
          ],
        },
      },
      { say: 'Take the measurements this week with tools you already know: a bucket test for flow, the probe for soil, and a tape for area.' },
      {
        say: 'The key calculation turns inches into gallons for a small bed. One number does it.',
        board: {
          title: 'From inches to gallons for a small bed',
          lines: [
            '1 inch of water on 1 sq ft = 0.623 gallons',
            'Bed 4 × 8 = 32 sq ft',
            'Net 1.75 in a week: 1.75 × 32 × 0.623 = 34.9 gal',
            'Drip, 90% efficient: gross = 34.9 ÷ 0.90 = 38.8 gal',
            'Hand watering may be 60–75%: your test will say',
          ],
        },
      },
      { say: 'Where does 0.623 come from? One inch over one square foot is 144 cubic inches. A gallon is 231 cubic inches. 144 divided by 231 is 0.623.' },
      { say: 'Crop use comes from ETo, from a state or university weather site, times Kc near 1.0 for a garden. A plain 0.25 inch a day is a fair summer guess.' },
      { say: 'Choose your method now, and keep it simple. A watering can, a soaker hose or a small drip kit. The plan matters more than the hardware.' },
      {
        say: 'Think about what can go wrong now, while it is cheap. Write each risk and its fix on the sheet.',
        board: {
          title: 'Plan the risks',
          lines: [
            'A kinked line, a clogged emitter, a rainy week',
            'Your fix for each, written on the sheet',
            'A date on your calendar for each sitting',
            'A photo of the bed before you change anything',
          ],
        },
      },
      { say: 'Take that before photo. You will want it at the end, and it proves where you started, which makes your improvement a real number.' },
      {
        check: {
          ask: 'Which is the best success target for the project?',
          replies: ['The garden looks nice', 'Soil stays above 50% available water with no runoff for two weeks', 'Use as much water as possible', 'Buy a drip kit'],
          right: 1,
          why: 'A good target has numbers you can measure and a time. Looks and spending cannot be checked, and using more water is not a goal at all.',
        },
      },
      {
        solve: {
          title: 'Weekly gallons for the bed',
          prompt: 'A 4 × 8 ft bed needs 1.75 inches net a week. Drip is 90% efficient and 1 inch on 1 sq ft is 0.623 gallons. How many gross gallons a week?',
          answer: 38.8,
          tolerance: 0.5,
          unit: 'gallons',
          hints: [
            'Area is 32 sq ft. Net gallons = 1.75 × 32 × 0.623.',
            'That is 34.9 gallons. Divide by 0.90 to get the gross.',
          ],
          solution: 'Net = 1.75 × 32 × 0.623 = 34.9 gal. Gross = 34.9 ÷ 0.90 = 38.8 gal a week, about 5.5 gallons a day.',
          after: 'That is your first number. Keep it. In two weeks you will compare it with what you really used.',
        },
      },
      {
        check: {
          ask: 'Why measure the spigot or hose flow before choosing a drip kit?',
          replies: ['Zone size is limited by the flow the supply can give', 'To pick the color of the tubing', 'The kit does not need any flow', 'Flow only matters for lawns'],
          right: 0,
          why: 'Emitters draw their flow all at once. If the supply cannot carry them, the far end starves. A bucket test tells you the limit before you buy.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s success target and two things that could go wrong, in your own words.',
          example: 'Target: soil above half depletion for two weeks with no runoff. Risks: a clogged emitter, and a week of rain that makes my schedule wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting: build it, measure it, and start the log.' },
    ],
    recap: [
      'A project needs a target in numbers and a plan sheet: site, soil, source, need and method.',
      '1 inch on 1 sq ft is 0.623 gallons. Net gallons = inches × area × 0.623. Gross = net ÷ efficiency.',
      'Measure the flow, the soil and the area before you choose hardware.',
      'Write the risks and a fix for each, and take a before photo.',
    ],
    words: [
      { term: 'plan sheet', means: 'one page that holds the site, soil, source, need and method for a water plan' },
      { term: 'success target', means: 'a measurable goal that tells you whether a project worked' },
      { term: 'baseline', means: 'the starting measurement you compare later results with' },
      { term: 'gross gallons', means: 'the water you must apply to deliver the net need after losses' },
    ],
    homework: {
      deed: 'Write the one-page plan sheet for your garden bed project',
      how: '1) Choose a bed, pots or a friend’s garden you can visit daily for two weeks, and take a before photo. 2) Measure its area in square feet and sketch it. 3) Do a bucket test on the hose or note the can’s size. 4) Probe the soil and note the feel at 6 inches, and look up the soil’s water capacity on Web Soil Survey if you can. 5) Work out weekly gross gallons, pick a method, and write your target and two risks. Keep the page.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agen202-14',
    title: 'Your project: build it, test it and start the log',
    minutes: 14,
    goals: [
      'Test your method’s real output instead of trusting the label',
      'Turn a bed’s need into a run time in minutes',
      'Keep a daily log that you can use later',
    ],
    steps: [
      {
        say: 'Today is build day. You set up the water, measure what it really does, and begin a log. Doing beats planning, but only with notes.',
        board: {
          title: 'AGEN 202 · Lesson 14: Build and run',
          lines: [
            'Set up the method and test it before you trust it',
            'Measure the output: flow, run time, depth delivered',
            'Probe the soil and note the reading daily',
            'The log is the project: date, minutes, soil, weather',
          ],
        },
      },
      { say: 'Start with a leak check. Turn the water on and look at every joint. A small drip at a fitting wastes more than you think over a week.' },
      { say: 'Then measure what the method really delivers. For drip, catch one emitter for ten minutes. A 1 gph emitter should give about 630 milliliters.' },
      {
        say: 'Compare what you catch with the label. A gap tells you something about the pressure or a clog.',
        board: {
          title: 'Does it match the label?',
          lines: [
            '1 gph emitter = 3,785 mL an hour = 63 mL a minute',
            'In 10 minutes: about 630 mL',
            'Far less: clogged. Far more: wrong emitter or pressure',
            'For a can or hose: time the fill of a bucket',
            'Write the measured number, not the label',
          ],
        },
      },
      { say: 'Now turn the plan into minutes. Gross gallons per watering, divided by the gallons an hour you deliver, gives hours. Convert to minutes.' },
      {
        say: 'Here is the run time for the 4 by 8 bed, with sixteen half-gallon emitters.',
        board: {
          title: 'Run time for one watering',
          lines: [
            'Bed 32 sq ft, 0.5 in net a watering, 90% efficient',
            'Gross: 0.5 × 32 × 0.623 ÷ 0.90 = 11.1 gal',
            '16 emitters × 0.5 gph = 8 gph',
            'Time: 11.1 ÷ 8 = 1.39 hours = 83 minutes',
            'Set a timer. Watering by guess is how beds go wrong',
          ],
        },
      },
      { say: 'Water in the morning when you can. Less is lost to evaporation, leaves dry quickly, and plants meet the hot day with a full tank.' },
      { say: 'Probe the soil at the same hour and depth each day. Write the feel: dry, damp or wet. A ball of soil that holds together in your hand is moist.' },
      {
        say: 'The log is the heart of the project. Make it easy to fill in, or you will skip it.',
        board: {
          title: 'Your log columns',
          lines: [
            'Date and time',
            'Weather: hot, mild, rain (inches if you have a gauge)',
            'Minutes watered, or gallons given',
            'Soil at 4–6 in: dry, damp or wet',
            'One line: plants fine, droopy or too wet',
          ],
        },
      },
      { say: 'A rain gauge helps. A straight-sided cup on a post works. Measure after each rain and subtract the rain from what you water.' },
      { say: 'Do not water on a day the soil is already damp at four inches. Skipping is part of the schedule, and the log will show how often it happens.' },
      {
        lab: {
          title: 'Set up a drip line on the model',
          at: 2,
          intro: 'Come to the irrigation model. Arjun lets you lay out a small drip bed from parts, the same steps you will use at home.',
          steps: [
            {
              do: 'Check the supply and flush the line',
              see: 'You open the end cap with the water running. Brown water runs out, then clears. You close the cap. A drip line should always be flushed before use.',
            },
            {
              do: 'Catch one emitter for a minute',
              ask: 'The cup holds 55 mL after one minute from a 1 gph emitter. What does that tell you?',
              replies: ['About right: the label says 63 mL a minute', 'It gives far too much', 'It is badly clogged'],
              right: 0,
              why: '1 gph is 63 mL a minute, and 55 is within the ordinary spread from pressure and tubing. Check several emitters, not just one.',
            },
            {
              do: 'Look at a slow emitter',
              see: 'One emitter gives only a few drops in the same minute. Arjun taps it, rinses it in clean water and it gives its flow again.',
            },
            {
              do: 'Set the run time',
              ask: 'Measured flow is a little below the label. What should you do to the run time?',
              replies: ['Run a little longer', 'Run a little shorter', 'Leave it exactly as planned'],
              right: 0,
              why: 'Less water an hour needs more hours for the same depth. Use the measured flow, not the label, so the depth you give is the depth you planned.',
            },
          ],
          record: 'In your own words: why test an emitter before you trust the label?',
          after: 'Test, then trust. That is how a technician commissions a system.',
        },
      },
      {
        check: {
          ask: 'A 1 gph emitter fills a cup with only 250 mL in ten minutes. What does that tell you?',
          replies: ['It is badly clogged: it should give about 630 mL', 'It is working perfectly', 'The pressure is too high', 'The emitter is sized for 2 gph'],
          right: 0,
          why: '1 gph is about 630 mL in ten minutes. Less than half of that means a clog or a pressure problem. Rinse it or replace it before you plan around it.',
        },
      },
      {
        solve: {
          title: 'Minutes to run',
          prompt: 'A 32 sq ft bed needs 0.5 inch net. Drip is 90% efficient. Sixteen emitters of 0.5 gph give 8 gph. How many minutes should it run? Use 0.623 gal per inch per sq ft.',
          answer: 83,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Gross gallons = 0.5 × 32 × 0.623 ÷ 0.90.',
            'That is 11.08 gallons. Divide by 8 gph, then multiply by 60.',
          ],
          solution: 'Gross = 0.5 × 32 × 0.623 ÷ 0.90 = 11.08 gal. Hours = 11.08 ÷ 8 = 1.385. Minutes = 1.385 × 60 = 83.',
          after: 'Eighty-three minutes. Set a timer, and do the same at home with your own numbers.',
        },
      },
      {
        check: {
          ask: 'Your probe at 4 inches shows wet soil on a day your schedule says to water. What should you do?',
          replies: ['Water anyway, because the plan says so', 'Skip it, log it, and check again tomorrow', 'Water twice as long to be sure', 'Stop the project'],
          right: 1,
          why: 'The schedule serves the soil. Wet soil at 4 inches means the tank is not low. Skip it, write why, and the log shows how the plan matches real weather.',
        },
      },
      {
        note: {
          prompt: 'Write the setup steps you will do at home, in order.',
          example: 'Check for leaks. Flush the line. Catch one emitter for ten minutes. Work out the run time from the measured flow. Set a timer. Start the log.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting: you compare what happened with what you planned, and improve it.' },
    ],
    recap: [
      'Test your method’s output: catch an emitter for ten minutes, or time a bucket. Use measured flow.',
      'Run time = gross gallons ÷ gallons per hour, then convert hours to minutes.',
      'Probe the soil daily at the same depth, and skip a watering when the soil is already damp.',
      'The log records date, weather, minutes watered and soil feel, so you can improve later.',
    ],
    words: [
      { term: 'commissioning', means: 'testing a new system and adjusting it before it goes into regular use' },
      { term: 'emitter output', means: 'how much water a drip emitter really gives each hour' },
      { term: 'run time', means: 'how long a system runs to give the planned depth of water' },
      { term: 'log', means: 'a dated record of what you did and what you saw' },
    ],
    homework: {
      deed: 'Set up your bed’s watering, test it and log the first watering',
      how: '1) Check every joint for leaks. 2) For drip, flush the line and catch one emitter for ten minutes in a measuring cup. For a can or hose, time a bucket fill. Write the measured flow. 3) Work out the run time for your bed from your plan sheet. 4) Water once with a timer and probe the soil at 4 to 6 inches the same day and the next. 5) Start the log with the columns from the board, and keep it daily for a week.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agen202-15',
    title: 'Your project: check the results and improve them',
    minutes: 14,
    goals: [
      'Compare your log with your plan and find the biggest gap',
      'Change one thing and measure the effect in a number',
      'Judge a result fairly and say how sure you are',
    ],
    steps: [
      {
        say: 'A week of numbers is in your log. Now you become your own inspector. Compare what happened with what you planned, then change one thing.',
        board: {
          title: 'AGEN 202 · Lesson 15: Check and improve',
          lines: [
            'Compare: plan versus log, line by line',
            'Find the biggest gap and its likely cause',
            'Change one thing, keep logging',
            'Put the change in a number',
          ],
        },
      },
      { say: 'Look for patterns. Did the soil dry faster than planned? Did plants droop before the next watering? Did you skip any? Count each of them.' },
      { say: 'The plan said 0.25 inches a day. What did the soil really use? Read it from your log: how long did it take to go from damp to dry between waterings?' },
      {
        say: 'Here is a worked example from a log, using the soil’s usable water from your plan sheet.',
        board: {
          title: 'Measured use versus planned use',
          lines: [
            'Planned use: 0.25 in/day',
            'Soil went from full to half depleted in 6 days',
            'Usable water in the root zone: 2.1 in',
            'Measured use: 2.1 ÷ 6 = 0.35 in/day',
            'The plan under-estimated. Shorten the interval',
          ],
        },
      },
      { say: 'Why might use be higher than planned? A hot spell, wind, a sunny wall, a loose bed, or a Kc a bit above 1. The log shows which.' },
      { say: 'Now change one thing. Shorten the interval, add mulch, or lengthen the run. Only one. Then you know what caused any difference.' },
      {
        say: 'Mulch is a cheap change that often helps. It shades the soil and slows evaporation.',
        board: {
          title: 'Mulch: a cheap change',
          lines: [
            'Two inches of straw, wood chips or leaves',
            'Shades soil and slows evaporation',
            'Keep it a hand’s width off plant stems',
            'Measure before and after, in similar weather',
            'Even a 15% drop in use is worth knowing',
          ],
        },
      },
      { say: 'A fair test uses the same method a week later with the same crop. Rain or heat can fool you. Note the weather and compare similar days.' },
      { say: 'Do not stop at it seems better. Put a number on it: gallons a week before and after, or days between waterings before and after.' },
      {
        say: 'Here is the same example after adding mulch. Notice how a percent is built.',
        board: {
          title: 'Before and after',
          lines: [
            'Before: 6 days between waterings, 0.35 in/day',
            'After mulch: 8 days between waterings',
            'New use: 2.1 ÷ 8 = 0.2625 in/day',
            'Drop: (0.35 − 0.2625) ÷ 0.35 = 25%',
            'Say it plainly: use fell about a quarter',
          ],
        },
      },
      { say: 'Write down what did not work too. A fix that did nothing is still a result. Engineers keep those notes because they save the next person a week.' },
      {
        lab: {
          title: 'Mulch versus bare soil',
          at: 0,
          intro: 'Come to the demonstration table. Two identical soil trays sit under a heat lamp. One has mulch on top and one is bare. We weigh both.',
          steps: [
            {
              do: 'Weigh both trays at the start',
              see: 'Both read 2,000 grams. The scale lets us track water loss by weight.',
            },
            {
              do: 'Wait an hour under the lamp',
              see: 'The bare tray’s surface looks dry and pale. The mulched soil stays dark and cool to the touch.',
            },
            {
              do: 'Weigh both trays again',
              ask: 'The bare tray lost 85 g and the mulched tray lost 40 g. How much less water did mulch lose?',
              replies: ['About 53% less', 'About 47% less', 'About 2% less'],
              right: 0,
              why: '(85 − 40) ÷ 85 = 0.53. Divide by the bare tray, the baseline. The 47% is the mulched tray’s share of the loss, not the saving.',
            },
            {
              do: 'Judge the test',
              ask: 'One tray, one hour, one lamp. How sure can you be of the result?',
              replies: ['Fairly, but repeat it to be sure', 'Completely sure', 'Not at all'],
              right: 0,
              why: 'One clean run is a good sign. A repeat shows it was not luck, which is why real tests are repeated.',
            },
          ],
          record: 'In your own words: why divide by the bare tray when you compute the saving?',
          after: 'Always divide the change by where you started. That is what makes a percent mean something.',
        },
      },
      {
        check: {
          ask: 'You shortened the interval and added mulch on the same day, and water use fell. What do you know?',
          replies: ['That one or both helped, but not which', 'That mulch did it', 'That the interval did it', 'That nothing made a difference'],
          right: 0,
          why: 'Two changes at once blur the cause. Change one, measure, then change the next. Then your log can say what moved the number.',
        },
      },
      {
        solve: {
          title: 'How often now?',
          prompt: 'The root zone has 2.1 inches of usable water. Your log shows the crop using 0.35 inch a day. How many days between waterings?',
          answer: 6,
          tolerance: 0.05,
          unit: 'days',
          hints: [
            'Days between = usable water ÷ use per day.',
            'Divide 2.1 by 0.35.',
          ],
          solution: '2.1 ÷ 0.35 = 6 days. That is shorter than the planned interval of 8.4 days at 0.25 inch a day.',
          after: 'Your plan met the real soil, and the real soil won. Update the plan sheet with the new number.',
        },
      },
      {
        solve: {
          title: 'How big was the change?',
          prompt: 'Before your change the crop used 0.35 in/day. After, it used 0.28 in/day. By what percent did use fall?',
          answer: 20,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The drop is 0.35 − 0.28.',
            'Divide that by the starting 0.35.',
          ],
          solution: 'Drop = 0.35 − 0.28 = 0.07. 0.07 ÷ 0.35 = 0.20, so use fell by 20 percent.',
          after: 'A number you can defend. That goes straight onto your one-page report.',
        },
      },
      {
        check: {
          ask: 'Week 2 had two rainy days and week 1 had none. Is comparing the weeks’ total watering fair?',
          replies: ['Not fully: rain changed what the plants needed', 'Yes, totals are always fair', 'Yes, because rain does not matter', 'No, never compare weeks'],
          right: 0,
          why: 'Rain did some of the watering, so week 2’s total is lower for a reason other than your change. Compare similar days, or subtract rain.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you show a friend your change really worked?',
          look: ['before', 'after', 'number', 'same', 'one change', 'log'],
          model: 'I would change one thing, keep everything else the same, and show before and after numbers from my log, like days between waterings or gallons a week, noting the weather so the comparison is fair.',
        },
      },
      { pause: PAUSE },
      { say: 'Last sitting: you finish, package and show it.' },
    ],
    recap: [
      'Compare plan against log and find the biggest gap. Measured use = usable water ÷ days to deplete it.',
      'Change one thing at a time so you know what caused the effect.',
      'Percent change = (before − after) ÷ before. Divide by where you started.',
      'Judge fairly: similar weather, a repeat if you can, and note what did not work.',
    ],
    words: [
      { term: 'baseline', means: 'the starting measurement a change is compared with' },
      { term: 'percent change', means: 'the difference between before and after, divided by before' },
      { term: 'mulch', means: 'a layer of straw, chips or leaves laid on the soil to cut evaporation' },
      { term: 'fair test', means: 'a comparison where only one thing changes' },
    ],
    homework: {
      deed: 'Review your log, make one change and measure it',
      how: '1) Read your week of log entries and write the biggest gap between the plan and what happened. 2) Work out how many days the soil took to dry and compute your measured use in inches a day. 3) Make ONE change: mulch, a shorter interval or a longer run. 4) Keep logging for several more days under similar weather. 5) Compute the before and after numbers and the percent change. Write a short paragraph: what you changed, why, and what happened.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agen202-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Package your project as a one-page report',
      'Turn it into a strong résumé line and an interview answer',
      'Name where this skill leads and what to learn next',
    ],
    steps: [
      {
        say: 'Now you finish. A project nobody can see is only a hobby. Today you package it, turn it into a résumé line and learn to say it aloud.',
        board: {
          title: 'AGEN 202 · Lesson 16: Show your work',
          lines: [
            'One page: problem, method, numbers, result, next step',
            'A résumé line: verb, what, number, result',
            'An interview answer in four beats',
            'Where this leads and what to learn next',
          ],
        },
      },
      { say: 'The one-page report has five parts: the problem you started with, what you did, what you measured, what changed, and what you would do next.' },
      {
        say: 'Keep it to one page. A reader should find your result in ten seconds.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, date, your name and the site',
            'Problem: the bed, the crop, how it was watered before',
            'Method: soil, flow and schedule, with key numbers',
            'Results: a small table and a before and after photo',
            'Next: one honest thing you would improve',
          ],
        },
      },
      { say: 'Put numbers where words would be vague. Say 39 gallons a week instead of less water. Employers read numbers first, and trust them.' },
      { say: 'A folder with the photo, plan sheet, log and report is a portfolio piece. Share only what you are happy to make public, and leave out your address.' },
      {
        say: 'Now the résumé line. One strong sentence beats a paragraph. Start with a verb and end with a result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: designed, measured, built, cut',
            'Say what you made and its size',
            'Add a number and a result',
            'Weak: Helped water a garden',
            'Strong: Cut water use 25% on a 32 sq ft bed',
          ],
        },
      },
      { say: 'Claim only what you did and can explain. If an interviewer asks how you got 39 gallons, you should walk through the numbers on your plan sheet.' },
      { say: 'Interviews love a story. Use four beats: the situation, your task, what you did, the result. It keeps you short and shows your judgment.' },
      {
        say: 'Here it is for your project. Say it out loud once before you need it.',
        board: {
          title: 'An interview answer, four beats',
          lines: [
            'Situation: a bed watered by guess, with dry spells',
            'Task: keep soil above half depletion with less water',
            'Action: probe, bucket test, schedule, one change',
            'Result: use fell 25% and the soil stayed in range',
            'Finish with what you would do differently',
          ],
        },
      },
      { say: 'Who uses this work? Irrigation technicians, landscape and farm irrigation designers, conservation district and NRCS technicians, and ag engineers.' },
      { say: 'In the U.S., a licensed Professional Engineer needs an accredited degree, exams and years of supervised experience. Many irrigation jobs do not.' },
      { say: 'The Irrigation Association offers certifications for designers and auditors. Your county conservation district can tell you what local work exists.' },
      { say: 'Next in this hall: AGEN 301 on precision agriculture and sensors, and AGEN 302 on farm structures and energy. Your soil science sits under all of it.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Helped with a garden', 'Worked on watering plants at home', 'Cut weekly water use 25% (52 to 39 gal) on a 32 sq ft bed with a tested drip schedule', 'Responsible for a drip project'],
          right: 2,
          why: 'It opens with a verb, names what was done and its size, and gives a number and a result. The others say nothing a reader can check.',
        },
      },
      {
        check: {
          ask: 'Which interview answer follows the four beats of situation, task, action and result?',
          replies: ['Gardens are hard. I like water.', 'The bed dried out, so I set a target, measured, ran a schedule and cut use 25%.', 'I did a project. It was fine.', 'I would do everything differently.'],
          right: 1,
          why: 'It names the situation, the task, the actions and the result in a few words. The others have no story, and none gives the interviewer a number.',
        },
      },
      {
        solve: {
          title: 'Percent saved',
          prompt: 'Hose watering used 52 gallons a week and your plan used 39. By what percent did weekly water use fall?',
          answer: 25,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The saving is 52 − 39 gallons.',
            'Divide the saving by the starting 52.',
          ],
          solution: '52 − 39 = 13 gallons. 13 ÷ 52 = 0.25, so use fell by 25 percent.',
          after: 'Use your own real numbers on your page. The 25 is only the example.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell the story of your project in four beats.',
          look: ['situation', 'task', 'action', 'result', 'number'],
          model: 'My garden bed dried out between waterings. I wanted to keep the soil above half depletion with less water. I probed the soil, measured flow, set a schedule and made one change. Use fell about a quarter.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your garden water project. Start with a verb, say what you made and its size, and include a number and a result. Use your own real numbers. For practice only, you may use the sample: 32 sq ft, 52 to 39 gallons a week. Never put numbers on a résumé that you did not measure.',
          starter: '',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(cut|reduced|designed|built|measured|tested|planned|improved|saved|created)\\b', flags: 'i' },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Is about water or irrigation', uses: 'water|irrigat|drip|soaker', flags: 'i' },
            { name: 'Avoids weak phrases like helped or worked on', lacks: '\\b(helped|responsible for|worked on|assisted)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Designed, Cut, Built or Measured.',
            'Say what you made and how big it was: a drip plan for a 32 sq ft bed.',
            'End with a number and a result: use fell 25%, from 52 to 39 gallons a week.',
          ],
          solution: 'Designed, built and tested a drip watering plan for a 32 sq ft garden bed, cutting weekly water use 25% (52 to 39 gallons) while the soil stayed above half depletion.',
          review: 'A good bullet starts with a strong verb, states the size of the work, and ends with a measured result. It should be honest and defensible with the numbers on his plan sheet.',
          after: 'That line is real because the work was real. Put it on your résumé.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of AGEN 202. You can read soil, size a system, work a site and finish a project. Well done.' },
    ],
    recap: [
      'A one-page report holds the problem, method, numbers, result and next step, with a before and after photo.',
      'A résumé bullet starts with a verb, names the size of the work, and ends with a number and a result.',
      'An interview answer has four beats: situation, task, action, result.',
      'Next steps: AGEN 301 and 302, irrigation certifications, and conservation district or NRCS work.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'résumé bullet', means: 'one line on a résumé that states what you did and what it achieved' },
      { term: 'four beats', means: 'situation, task, action and result: a short way to tell a story in an interview' },
      { term: 'certification', means: 'a credential from an organization showing you passed its test of a skill' },
    ],
    homework: {
      deed: 'Finish your one-page report and write your résumé line',
      how: '1) Gather your before photo, plan sheet, log and the before and after numbers. 2) Write the one-page report: problem, method, results, next step. 3) Write one résumé bullet with a verb, the size of the work and a number. 4) Practice the four-beat interview answer out loud twice. 5) Save it all in one folder you can show. Share only what you are comfortable making public.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A soil sample weighs 130 g wet and 100 g after oven drying. What is its gravimetric water content?',
    replies: ['23%', '30%', '77%', '130%'],
    right: 1,
    why: '(wet − dry) ÷ dry = 30 ÷ 100 = 30%. Dividing by the wet mass gives 23%, a common slip: always divide by the dry mass.',
  },
  {
    ask: 'Field capacity is 0.32, wilting point is 0.12 and today’s reading is 0.17 (all by volume). How much available water is left?',
    replies: ['53%', '17%', '25%', '5%'],
    right: 2,
    why: 'Available is 0.32 − 0.12 = 0.20. Left is 0.17 − 0.12 = 0.05. 0.05 ÷ 0.20 = 25%: well below the usual 50% trigger, so irrigate now.',
  },
  {
    ask: 'A sprinkler applies 1.5 in/hr to soil with a steady infiltration rate of 0.3 in/hr. What happens after the soil surface fills?',
    replies: ['Water ponds and runs off', 'The soil speeds up to match', 'The water all soaks in anyway', 'It all evaporates before any runoff'],
    right: 0,
    why: 'Soil can take 0.3 in/hr. The rest cannot enter and pools or runs downhill. Lower the rate, shorten the sets, or spread the water out.',
  },
  {
    ask: 'A pivot has a radius of 800 ft. About how many acres does it irrigate?',
    replies: ['23 acres', '92 acres', '74 acres', '46 acres'],
    right: 3,
    why: 'π × 800² = 2,010,619 ft². ÷ 43,560 = 46.2 acres. Using the diameter, 1,600, as the radius would give four times too much.',
  },
  {
    ask: 'A crop needs 1.8 inches net. The system is 90% efficient (drip). How many inches must be applied?',
    replies: ['1.62', '2.0', '2.7', '1.9'],
    right: 1,
    why: 'Gross = net ÷ efficiency = 1.8 ÷ 0.90 = 2.0 in. Multiplying instead, 1.62, would leave the crop short.',
  },
  {
    ask: 'Which best explains why drip irrigation often uses less water than a sprinkler for the same crop?',
    replies: ['It wets mainly the root zone, with less evaporation and drift', 'Plants under drip need less water', 'The emitters boost the water’s strength', 'It uses higher pressure to reach deeper'],
    right: 0,
    why: 'The crop’s need is the same. Drip puts water at the roots in small amounts, so less is lost to wind, open-air evaporation and wet leaves.',
  },
  {
    ask: 'A 20-acre field has a drainage coefficient of 1/2 in per day. About what flow must its tile main carry? (1 acre-inch = 27,154 gal)',
    replies: ['94 gpm', '377 gpm', '566 gpm', '189 gpm'],
    right: 3,
    why: '0.5 × 20 = 10 acre-inches. × 27,154 = 271,540 gal/day. ÷ 1,440 = 189 gpm. The 377 gpm choice is the answer for 40 acres.',
  },
  {
    ask: 'R = 120, K = 0.25, LS = 1.5, C = 0.10, P = 1.0. What is the predicted soil loss in tons per acre per year?',
    replies: ['45', '0.45', '4.5', '9.0'],
    right: 2,
    why: '120 × 0.25 × 1.5 × 0.10 × 1.0 = 4.5 tons per acre per year. Multiply all five factors together.',
  },
  {
    ask: 'A pump lifts water 30 ft, loses 20 ft to friction, and must deliver 30 psi. About what is the total dynamic head?',
    replies: ['119 ft', '80 ft', '149 ft', '50 ft'],
    right: 0,
    why: '30 psi × 2.31 = 69.3 ft. Add 30 and 20: 119.3 ft. Leaving the pressure out gives 50 ft, which would badly undersize the pump.',
  },
  {
    ask: 'ETo is 0.25 in/day and the crop’s Kc is 1.0. The root zone has 2.0 inches of usable water. About how many days until irrigation?',
    replies: ['4 days', '8 days', '12 days', '16 days'],
    right: 1,
    why: 'ETc = 0.25 × 1.0 = 0.25 in/day. Days = 2.0 ÷ 0.25 = 8. Watering by calendar instead of this number wastes water or stresses the crop.',
  },
  {
    ask: 'Two 12 in layers. Top: field capacity 0.26, reading 0.18. Bottom: field capacity 0.30, reading 0.22. How many inches of depletion in all?',
    replies: ['0.96 in', '1.92 in', '3.84 in', '0.16 in'],
    right: 1,
    why: 'Each layer is missing 0.08 of its volume: 0.08 × 12 = 0.96 in. Two layers make 1.92 in. The 0.16 forgets to multiply by depth.',
  },
  {
    ask: 'A 3 gpm sprinkler head sits on a 20 × 30 ft spacing. What is its application rate? Use 96.3 × gpm ÷ (spacing × spacing).',
    replies: ['0.48 in/hr', '0.15 in/hr', '0.96 in/hr', '4.8 in/hr'],
    right: 0,
    why: '96.3 × 3 = 288.9, and 20 × 30 = 600, so the rate is 0.48 in/hr. Forgetting the 96.3 conversion gives a rate far too small.',
  },
  {
    ask: 'A system applies 0.4 in/hr and the gross need is 1.0 inch. What should the timer be set to?',
    replies: ['0.4 hour', '2 hours 50 minutes', '4 hours', '2 hours 30 minutes'],
    right: 3,
    why: '1.0 ÷ 0.4 = 2.5 hours, which is 2 hours 30 minutes. Reading 2.5 hours as 2:50 treats the decimal as minutes.',
  },
  {
    ask: 'A culvert drains 10 acres with C = 0.30 in a 2.0 in/hr storm. What peak flow must it carry?',
    replies: ['0.6 cfs', '60 cfs', '6 cfs', '20 cfs'],
    right: 2,
    why: 'Q = C × i × A = 0.30 × 2.0 × 10 = 6 cfs. Slipping a decimal gives 0.6 or 60, so check that the size makes sense.',
  },
  {
    ask: 'A pump needs 10 brake hp. The motor is 90% efficient, runs 300 hours and power costs $0.10 per kWh. What is the season’s cost?',
    replies: ['$224', '$249', '$2,487', '$75'],
    right: 1,
    why: '10 × 0.746 ÷ 0.90 = 8.29 kW. × 300 h = 2,487 kWh. × $0.10 = $249. The $224 forgets the motor’s efficiency.',
  },
  {
    ask: 'A soil survey lists hydrologic soil group D for a field. What should that tell you when you pick sprinklers?',
    replies: ['It takes water fast, so apply it quickly', 'It has no runoff problem', 'It drains straight through, so water often', 'It takes water slowly and sheds more, so use low rates'],
    right: 3,
    why: 'Group D soils have slow intake and high runoff. Use low application rates and shorter sets so the soil keeps up.',
  },
  {
    ask: 'A garden has 300 emitters at 1 gph. The spigot gives 4 gpm and you plan on 75% of it. What is the least number of zones?',
    replies: ['1 zone', '3 zones', '2 zones', '5 zones'],
    right: 2,
    why: '300 gph is 5 gpm. The usable supply is 4 × 0.75 = 3 gpm. 5 ÷ 3 = 1.7, so round up to 2 zones.',
  },
  {
    ask: 'You must change a gasket on the discharge line of an electric pump. Which order is right?',
    replies: ['Stop it, lock and tag the disconnect, prove it dead, relieve the pressure, then open the line', 'Open the line, then stop the pump and lock it', 'Relieve pressure, run the pump to test it, then lock it', 'Lock it, open the line, then relieve the pressure'],
    right: 0,
    why: 'Stop, lock, test, relieve, open. Opening a pressurized line or working on a pump that could start can injure you.',
  },
  {
    ask: 'Your garden log shows the soil reaching 50% depletion on day 5, but your plan said day 7. What is the best next step?',
    replies: ['Ignore the probe. The plan is the plan', 'Shorten the interval to about 5 days and keep logging', 'Change the interval, the mulch and the run time at once', 'Stop logging because the plan was wrong'],
    right: 1,
    why: 'The measured use is higher than planned, so use the real number. Change one thing, keep logging, and measure the result.',
  },
  {
    ask: 'Which résumé line is strongest for a garden irrigation project?',
    replies: ['Helped with a garden', 'Worked on watering plants at home', 'Cut weekly water use 25% (52 to 39 gallons) on a 32 sq ft bed with a tested drip schedule', 'Responsible for a drip project'],
    right: 2,
    why: 'It starts with a verb, states the size and gives a number and a result. The others say nothing a reader can check.',
  },
];
