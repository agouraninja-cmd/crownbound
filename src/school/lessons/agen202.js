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
];
