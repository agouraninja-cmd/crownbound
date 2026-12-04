// AGEN 301 — Precision Agriculture Technology. Professor Henrik Eidsvaag, the Machine
// Shed (the Mill & Machine Shed). How satellites tell a tractor where it is and how it
// steers itself, how sensors, drones and yield monitors turn a field into a map, how a
// map becomes a variable-rate prescription, and how to judge the data, the privacy and
// the cost before buying any of it. Its stations: 0 the demonstration table (a GPS
// receiver and a tablet; a yield map and a drone image laid side by side; the planter row
// unit with an electric seed-meter drive; a data agreement to read). Stations 1 and 2
// (the engine frame, the irrigation model) belong to AGEN 201 and 202 and are not used
// here. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agen301-1',
    title: 'GPS, guidance and auto-steer',
    minutes: 13,
    goals: [
      'Explain how a receiver finds its position from satellites',
      'Say why RTK corrections reach an inch and plain GPS does not',
      'Work out what overlap costs and what guidance saves',
    ],
    steps: [
      {
        say: "Welcome back to the Machine Shed. This is the advanced class: the tractor learns where it is, what the field is doing, and what to do about it.",
        board: {
          title: 'AGEN 301 · Lesson 1: GPS and guidance',
          lines: [
            'Satellites send time; the receiver measures distance',
            'Four satellites fix a position and the clock',
            'Corrections shrink the error from feet to an inch',
            'Auto-steer turns the position into straight rows',
          ],
        },
      },
      { say: 'Not long ago a good driver kept a straight line by sighting along the hood at a fence post. Today the tractor steers itself to within an inch or two.' },
      { say: 'The first piece is the satellites. GPS is the American system; Europe, Russia and China run others. Together they are called GNSS.' },
      {
        say: 'Each satellite, about 20,200 km up, broadcasts the time it sent its signal. Your receiver subtracts that from its own clock to get travel time.',
        board: {
          title: 'Ranging: distance from time',
          lines: [
            'distance = speed of light × travel time',
            'Light travels about 300,000 km every second',
            'From straight overhead: about 0.067 s of travel',
            '1 millionth of a second of clock error = 300 m',
          ],
        },
      },
      { say: 'One distance puts you on a huge sphere around that satellite. Three spheres cross at two points, and only one is down on Earth. That is you.' },
      { say: 'Why four? A receiver’s clock is cheap, and a millionth of a second of error is a 300 meter mistake. The fourth satellite solves for the clock.' },
      {
        check: {
          ask: 'A receiver can see only three satellites. What is the main problem?',
          replies: ['It cannot tell which way north is', 'The signals arrive too slowly to use', 'It has no spare measurement to correct its own clock', 'Three satellites can never work, even in theory'],
          right: 2,
          why: 'Position needs three unknowns found, and the receiver’s clock error is a fourth unknown. Without a fourth satellite, the clock error leaks into the position.',
        },
      },
      {
        solve: {
          title: 'A clock that is a little off',
          prompt: 'A receiver’s clock is off by 1 microsecond (one millionth of a second). Light travels 299,792 km per second. By about how many meters does its distance to a satellite come out wrong?',
          answer: 300,
          tolerance: 1,
          unit: 'meters',
          hints: [
            'Distance = speed × time. Change kilometers per second to meters per second first: 299,792 km/s is 299,792,000 m/s.',
            '299,792,000 m/s × 0.000001 s ≈ 300 m.',
          ],
          solution: '1 microsecond = 0.000001 s. Light moves 299,792,000 m/s. 299,792,000 × 0.000001 = 299.8 m, about 300 m. This is why the fourth satellite matters.',
          after: 'Satellites carry atomic clocks. Your receiver does not, so it borrows the fourth satellite’s.',
        },
      },
      {
        say: 'Even with a perfect clock, plain GPS wanders: the atmosphere bends the signal, orbits are known only so well, and clocks drift.',
        board: {
          title: 'How good is the position?',
          lines: [
            'Plain GPS: several feet, and it wanders',
            'SBAS (WAAS in the U.S., free): better, but it drifts',
            'RTK: about 1 inch pass to pass',
            'Rows 30 in apart need the inch',
          ],
        },
      },
      { say: 'The cure is a correction. A receiver at a known spot sees the same errors as one nearby, and it broadcasts the difference.' },
      { say: 'RTK, real-time kinematic, also measures the carrier wave, about 19 centimeters long. A fraction of a wave is a centimeter or two.' },
      { say: 'Corrections come from your own base by radio, or from a station network over cellular. No signal, no network RTK, so check your fields.' },
      {
        check: {
          ask: 'You want to plant strip-till rows this year and drive exactly the same rows next year. Which signal fits?',
          replies: ['Plain GPS with no correction', 'Radio from a neighbor’s tractor', 'RTK, which stays repeatable from one year to the next', 'WAAS, because it is free every day'],
          right: 2,
          why: 'Free corrections can drift over hours and days. RTK is tied to a fixed base, so the rows come back where they were. Repeatable accuracy is why growers pay for it.',
        },
      },
      {
        say: 'Now the tractor. Mark point A, drive, mark point B. The system draws an AB line, and each pass runs one implement width from the last.',
        board: {
          title: 'The guidance ladder',
          lines: [
            'Lightbar: shows your offset; you steer',
            'Auto-steer: a controller turns the wheel or the valve',
            'Terrain sensor: corrects for roll and pitch on slopes',
            'Section control: shuts off part of a boom over covered ground',
          ],
        },
      },
      { say: 'The antenna sits high on the cab. On a slope it slides sideways while the wheels stay put, and a small tilt sensor corrects for it.' },
      {
        lab: {
          title: 'Being the tractor on an AB line',
          at: 0,
          intro: 'Come to the demonstration table. I have a receiver on a stand and a tablet with a field on it. You are the tractor. Carry the receiver.',
          steps: [
            {
              do: 'Tap A, walk, then tap B',
              see: 'A straight line appears on the tablet. Parallel lines fill the field at the implement width you typed in: 60 feet apart.',
            },
            {
              do: 'Read the offset on the tablet',
              ask: 'The tablet says you are 3 ft left of the line. Which way should you steer?',
              replies: ['Left, to follow the error', 'Right, back toward the line', 'Neither; three feet is close enough'],
              right: 1,
              why: 'The line is to your right, so you steer right. Auto-steer does this for you many times a second. Three feet would leave a gap or an overlap in every pass.',
            },
            {
              do: 'Switch to the free WAAS signal',
              see: 'The trail is smooth for a few minutes. A card on the table reads: "Come back after lunch. The same line can have slid sideways. That is drift."',
            },
            {
              do: 'Switch to RTK corrections',
              see: 'The status light changes from 3D to RTK fixed. The trail tightens to a thin line and the offset flickers around one inch.',
            },
            {
              do: 'Walk the next pass',
              ask: 'The tablet spaces your second pass from the first. What does it use?',
              replies: ['How fast you walk', 'The implement width you entered', 'The time since the first pass'],
              right: 1,
              why: 'Every pass is one implement width from the last, measured from the AB line. If the position is off by a foot, the whole pass is off by a foot.',
            },
          ],
          record: 'In your own words: why does an inch matter when the next pass is one implement width away?',
          after: 'That is guidance in miniature. A tractor does the same thing with a steering valve in place of your hands.',
        },
      },
      {
        say: 'What does it buy you? Mostly less waste. Drive by eye and you leave skips and double-cover strips. To avoid a skip you overlap on purpose.',
        board: {
          title: 'The cost of overlap',
          lines: [
            'Boom 90 ft, each pass advances only 84 ft: 6 ft overlap',
            'Area sprayed ÷ area of field = 90 ÷ 84 = 1.071',
            'About 7% more product than the field needs',
            '40 acres × 1.071 = 42.9 acres of product',
          ],
        },
      },
      { say: 'Guidance fixes the overlap between passes. Section control fixes it at the field edges and the waterways, where a boom would double-cover a wedge.' },
      {
        solve: {
          title: 'Overlap on a 160-acre field',
          prompt: 'A sprayer has a 90 ft boom, but driving by eye each pass advances only 84 ft. How many extra acres of spray are applied over a 160-acre field? Use area sprayed = field acres × 90 ÷ 84.',
          answer: 11.43,
          tolerance: 0.1,
          unit: 'acres',
          hints: [
            'The ratio of boom width to advance is 90 ÷ 84 = 1.0714.',
            '160 × 1.0714 = 171.43 acres sprayed. The field is 160, so subtract.',
          ],
          solution: 'Area sprayed = 160 × 90 ÷ 84 = 171.43 acres. Extra = 171.43 − 160 = 11.43 acres. At $18 an acre of product, that is about $206 wasted every time the field is sprayed.',
          after: 'Add fuel, time and the tired operator at midnight, and you see why farms buy guidance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does RTK get to an inch when plain GPS only gets to a few feet?',
          look: ['base', 'correction', 'error', 'carrier', 'same'],
          model: 'Plain GPS has errors from the atmosphere, orbits and clocks. A base station at a known spot sees the same errors, so it sends corrections. RTK also measures the carrier wave, which gives centimeters, so the tractor stays within about an inch.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the tractor learns what the field is doing: yield monitors, sensors, drones and maps.' },
    ],
    recap: [
      'A receiver measures its distance to satellites from signal travel time, and needs four to solve for position and its own clock.',
      'Plain GPS wanders by feet. A base station or network sends corrections, and RTK adds carrier-wave measurement to reach about an inch.',
      'Auto-steer follows an AB line and spaces passes by implement width; a tilt sensor corrects for slopes.',
      'Guidance and section control cut overlap: a 90 ft boom advancing 84 ft applies about 7 percent too much.',
    ],
    words: [
      { term: 'GNSS', means: 'the general name for satellite navigation systems: GPS and its European, Russian and Chinese counterparts' },
      { term: 'RTK', means: 'real-time kinematic: corrections from a base that bring a position to about an inch' },
      { term: 'AB line', means: 'the straight guide line set by marking two points; every pass runs parallel to it' },
      { term: 'auto-steer', means: 'a controller that steers the tractor along a guidance line' },
      { term: 'section control', means: 'switching parts of a sprayer or planter off over ground already covered' },
      { term: 'drift', means: 'the slow wandering of a position over hours, common in free correction signals' },
    ],
    homework: {
      deed: 'Walk one loop twice with a GPS app and compare the two tracks',
      how: 'Use any free GPS tracking app on your phone. Walk a loop of about 200 yards, then walk the same loop again at the same pace. Look at the two tracks on the map. Note where they differ and by about how many feet, and what accuracy the app claims. That wander is why farms pay for corrections.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agen301-2',
    title: 'Sensors, drones and field maps',
    minutes: 13,
    goals: [
      'Say how a yield monitor turns grain flow into bushels per acre',
      'Work out NDVI and say what it shows',
      'Read a map as a place to look, not a final answer',
    ],
    steps: [
      {
        say: 'Last time the tractor learned where it is. A position plus a number makes a map, and today we collect the numbers.',
        board: {
          title: 'AGEN 301 · Lesson 2: Sensors and maps',
          lines: [
            'The combine records yield at every second',
            'Soil and canopy sensors add more layers',
            'Drones and satellites see light we cannot',
            'A map shows where, not why',
          ],
        },
      },
      {
        say: 'A combine knows its position. Add a grain-flow sensor, a moisture sensor, header width and speed, and it logs yield every second or so.',
        board: {
          title: 'What a yield monitor records',
          lines: [
            'Grain flow (lb per second) from the elevator sensor',
            'Moisture from a sensor in the grain stream',
            'Header width × ground speed = area per second',
            'Position from the GPS receiver',
          ],
        },
      },
      {
        say: 'Yield is grain divided by area, then divided by the bushel weight. A bushel of shelled corn is 56 pounds. A bushel of soybeans or wheat is 60.',
        board: {
          title: 'Yield arithmetic',
          lines: [
            'Acre = 43,560 sq ft',
            '30 ft header × 1,452 ft of travel = 1 acre',
            'Corn: 56 lb a bushel; soybeans and wheat: 60 lb',
            '5,400 lb in 1 acre of soybeans = 90 bu/ac',
          ],
        },
      },
      { say: 'Raw points are messy. Grain takes seconds to travel from header to sensor, so readings lag, and turns and half-empty headers give false ones.' },
      { say: 'So calibrate: weigh real loads on a scale, adjust the monitor to match, then clean the data and drop the bad points before trusting the map.' },
      {
        check: {
          ask: 'A monitor totals 12,500 bushels for a field. Scale tickets for the same grain add up to 11,500. What do you do?',
          replies: ['Trust the monitor, since it uses GPS', 'Average the two numbers together', 'Trust neither and stop mapping', 'Adjust the calibration to match the scale, then correct the data'],
          right: 3,
          why: 'The scale is the reference. A monitor that reads about 9 percent high needs its calibration changed, and the logged data adjusted. Then the map’s relative picture is also trustworthy.',
        },
      },
      { say: 'Soil can be mapped too. A sensor pulled behind a vehicle measures electrical conductivity, which tracks clay and moisture.' },
      { say: 'Soil samples add chemistry, tagged with GPS. In season, sensors on a sprayer or drone read the crop by the light it reflects.' },
      {
        say: 'Plants absorb red light and bounce near-infrared back. A thick healthy canopy reflects a lot of near-infrared; thin or stressed plants, less.',
        board: {
          title: 'NDVI',
          lines: [
            'NDVI = (NIR − Red) ÷ (NIR + Red)',
            'NIR 0.50, red 0.10: 0.40 ÷ 0.60 = 0.67',
            'Dense healthy canopy: roughly 0.6 to 0.9',
            'Bare soil: roughly 0.1 to 0.2',
          ],
        },
      },
      { say: 'NDVI is a ratio, so it mostly cancels out changing sunlight. It shows how much green there is. It does not say why green is missing.' },
      {
        solve: {
          title: 'Compute an NDVI',
          prompt: 'A patch of the field reflects 0.45 of the near-infrared light and 0.15 of the red light. What is its NDVI? Use NDVI = (NIR − Red) ÷ (NIR + Red).',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'Subtract first: 0.45 − 0.15 = ?',
            '0.30 on top. Add the two for the bottom: 0.45 + 0.15 = 0.60. Divide.',
          ],
          solution: 'NIR − Red = 0.45 − 0.15 = 0.30. NIR + Red = 0.60. 0.30 ÷ 0.60 = 0.50.',
          after: 'A 0.5 is a healthy but not a thick canopy. Compare it with the patch beside it.',
        },
      },
      { say: 'A drone flies low and under clouds, so its pixels are small. A satellite covers everything with larger pixels, and clouds block it.' },
      { say: 'Free European Sentinel-2 satellites give pixels about 10 meters wide every few days. A drone can fly the same afternoon.' },
      {
        say: 'In the U.S., flying a drone for farm business generally means a Part 107 remote pilot certificate. Rules change, so check the FAA’s site.',
        board: {
          title: 'Drone rules in the U.S.',
          lines: [
            'Business use: generally a Part 107 certificate',
            'Stay below about 400 ft above the ground',
            'Keep the drone in your line of sight',
            'Check faa.gov: the rules change',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a yield map and a drone image',
          at: 0,
          intro: 'Come to the demonstration table. I laid a yield map and a drone image of the same 40-acre field side by side. Let’s read them.',
          steps: [
            {
              do: 'Read the yield map legend',
              ask: 'Red is under 140 bu/ac, green over 200. What does a red patch in the southeast corner tell you?',
              replies: ['That corner yielded poorly; the map does not say why', 'That corner is short of phosphorus', 'That corner needs more seed next year'],
              right: 0,
              why: 'A yield map tells you where yield was low. A low-yield patch can come from water, compaction, disease, soil or a dozen other causes. The map is where you start looking.',
            },
            {
              do: 'Lay the drone image over it',
              see: 'A pale, low-NDVI patch from July sits on the same southeast corner, with a thin pale strip along the east edge.',
            },
            {
              do: 'Check your field notes for that corner',
              see: 'Your notes say: low spot, water stood there for a week in June. Last year’s map shows the same corner low.',
            },
            {
              do: 'Decide the next step',
              ask: 'What do you do next?',
              replies: ['Double the fertilizer on that corner', 'Walk the corner and take soil samples first', 'Plant a different crop there next year'],
              right: 1,
              why: 'A map points you to a place. Standing in it, you can look at roots, drainage and soil, and sample. Two years of the same pattern is stronger evidence than one.',
            },
          ],
          record: 'In your own words: why walk a spot before you act on what the map says?',
          after: 'Maps tell you where to look. The walking tells you what you are looking at.',
        },
      },
      { say: 'A single map is one season’s weather. Stack several years and layers: yield, conductivity, elevation, imagery. Trust patterns that hold.' },
      {
        check: {
          ask: 'A hilltop yields low in three dry years and high in two wet ones. What is the best reading?',
          replies: ['The hilltop soil is always infertile', 'The yield monitor is broken on hills', 'The hilltop holds little water, so rain decides its yield', 'The sensor reads high in wet years'],
          right: 2,
          why: 'The pattern follows the rain, not the fertility. A hill with thin soil holds less water. Knowing that changes what you do there: seed rate, hybrid or water, not just fertilizer.',
        },
      },
      {
        solve: {
          title: 'Yield from a pass',
          prompt: 'A combine with a 30 ft header drives 1,452 ft of one pass and takes in 11,200 lb of shelled corn. A bushel of corn is 56 lb. What is the yield in bushels per acre?',
          answer: 200,
          unit: 'bu/ac',
          hints: [
            'Area first: 30 ft × 1,452 ft = 43,560 sq ft. How many acres is that?',
            'That is 1 acre. Now 11,200 lb ÷ 56 lb per bushel.',
          ],
          solution: 'Area = 30 × 1,452 = 43,560 sq ft = 1 acre. Bushels = 11,200 ÷ 56 = 200. Yield = 200 bu/ac.',
          after: 'The monitor does this sum every second, for every point on the map.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a yield map a place to start looking, not an answer?',
          look: ['where', 'why', 'cause', 'scout', 'walk'],
          model: 'A yield map shows where yield was low or high, but not the cause. Many things can make a spot low: water, soil, disease or compaction. You use the map to choose where to walk, sample and compare other layers.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn maps into action: changing the seed and fertilizer rate across the field.' },
    ],
    recap: [
      'A yield monitor logs grain flow, moisture, speed, header width and position about once a second; calibrate it against scale weights.',
      'Yield = pounds ÷ bushel weight ÷ acres. A bushel of corn is 56 lb; soybeans and wheat are 60 lb.',
      'NDVI = (NIR − Red) ÷ (NIR + Red): dense healthy canopy is high, bare soil low. It shows how much green, not why.',
      'Drones give fine detail under clouds; satellites cover everything with larger pixels. A map shows where to look, so walk the spot.',
    ],
    words: [
      { term: 'yield monitor', means: 'the combine’s sensors and computer that log grain flow and position' },
      { term: 'calibration', means: 'adjusting a sensor’s reading until it matches a known weight or value' },
      { term: 'NDVI', means: 'a ratio of near-infrared and red light that shows how much green plants cover' },
      { term: 'electrical conductivity', means: 'how easily soil carries a current; it tracks clay and moisture' },
      { term: 'ground truthing', means: 'walking the field to check what a map or image seems to show' },
    ],
    homework: {
      deed: 'Compare true color and NDVI views of one field on two dates',
      how: 'Open the free EO Browser from Sentinel Hub. Zoom to any farm field, ideally one near you. Look at the true color view, then switch to the NDVI layer. Do it for one date in spring and one in summer. Write down what changed and one thing you would walk the field to check.',
      link: 'https://apps.sentinel-hub.com/eo-browser/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agen301-3',
    title: 'Variable-rate seeding and fertilizer',
    minutes: 14,
    goals: [
      'Go from layered maps to zones and a prescription',
      'Turn a nutrient need into pounds of fertilizer product',
      'Work out seed spacing and a field’s total fertilizer load',
    ],
    steps: [
      {
        say: 'The field is not average. A uniform rate is the average rate, so it puts too much in the poor spots and too little in the best ones.',
        board: {
          title: 'AGEN 301 · Lesson 3: Variable rate',
          lines: [
            'Maps become zones',
            'Zones become a prescription file',
            'A controller changes the rate as the tractor moves',
            'The log shows what was really applied',
          ],
        },
      },
      { say: 'Start with the soil test. Many farms sample on a grid, about one sample every few acres, each tagged with GPS. Zone sampling uses fewer.' },
      { say: 'A management zone is part of a field that behaves alike. Draw them from yield, conductivity, elevation and imagery: three to five is common.' },
      {
        say: 'A prescription map gives each zone a rate, saved as a file. The controller reads its position, looks up the rate and drives the pump or meter.',
        board: {
          title: 'The variable-rate loop',
          lines: [
            'Layers → zones → prescription file',
            'Controller: where am I? What rate is here?',
            'It drives the valve, pump or seed meter',
            'As-applied map: what was really put down',
          ],
        },
      },
      { say: 'Machines lag: a pump or seed meter needs a second or two to change speed. The as-applied map records what truly went down.' },
      {
        say: 'Fertilizer is sold by grade: percent nitrogen, phosphate (P2O5) and potash (K2O). Phosphate and potash are replaced by what the crop removes.',
        board: {
          title: 'Grade and product',
          lines: [
            'Grade N–P2O5–K2O: 18-46-0 has 46% P2O5',
            'Product (lb) = nutrient needed ÷ percent as a decimal',
            'Need 69 lb P2O5 with 18-46-0: 69 ÷ 0.46 = 150 lb',
            'Corn removes about 0.37 lb P2O5 per bushel (a common value)',
          ],
        },
      },
      {
        check: {
          ask: 'Potash is 0-0-60. How many pounds of potash supply 90 lb of K2O per acre?',
          replies: ['54 lb', '150 lb', '90 lb', '5,400 lb'],
          right: 1,
          why: 'The bag is 60 percent K2O, or 0.60. 90 ÷ 0.60 = 150 lb. Multiplying by 0.6 instead of dividing gives 54, which is far too little.',
        },
      },
      {
        solve: {
          title: 'Replace what the crop removed',
          prompt: 'A zone yields 200 bu/ac of corn. The crop removes about 0.37 lb of P2O5 for each bushel. How many pounds of 18-46-0 per acre replace it? (18-46-0 is 46% P2O5.)',
          answer: 160.9,
          tolerance: 1,
          unit: 'lb per acre',
          hints: [
            'Removal first: 200 bu × 0.37 lb per bu = ? lb of P2O5.',
            'That is 74 lb of P2O5. Divide by 0.46 to get pounds of product.',
          ],
          solution: 'Removal = 200 × 0.37 = 74 lb P2O5. Product = 74 ÷ 0.46 = 160.9 lb of 18-46-0 per acre.',
          after: 'In a 150 bu zone the same sum gives about 120 lb. That difference is what variable rate is about.',
        },
      },
      { say: 'Seed works the same way. A planter row unit with an electric drive on the seed meter can change the population on the go, row by row.' },
      {
        say: 'The planter’s spacing in the row follows from the population and the row width. An acre is 6,272,640 square inches.',
        board: {
          title: 'Seed spacing',
          lines: [
            'In-row spacing = 6,272,640 ÷ (row width × population)',
            '30 in rows, 32,000 seeds/ac: 6,272,640 ÷ 960,000 = 6.5 in',
            'More seeds per acre: seeds sit closer together',
          ],
        },
      },
      {
        lab: {
          title: 'Changing the seed rate on a row unit',
          at: 0,
          intro: 'Come to the demonstration table. This planter row unit has an electric drive on its seed meter. We will change the rate from the tablet.',
          steps: [
            {
              do: 'Set 28,000 seeds per acre, 30 in rows',
              see: 'The meter turns slowly. Seeds drop onto the tray about 7.5 inches apart. 6,272,640 ÷ (30 × 28,000) is about 7.5.',
            },
            {
              do: 'Set 34,000 seeds per acre',
              ask: 'Predict the spacing now.',
              replies: ['About 6.1 in', 'About 7.5 in', 'About 9.1 in'],
              right: 0,
              why: '6,272,640 ÷ (30 × 34,000) = 6.15 in, about 6.1. More seeds per acre means a shorter gap between them. Check the sum before you trust the display.',
            },
            {
              do: 'Cross a zone line in the prescription',
              see: 'The tablet’s tractor icon crosses the line from 28,000 to 34,000. The meter needs a moment to speed up, so the rate catches up a second or two after the line.',
            },
            {
              do: 'Open the as-applied log',
              ask: 'The log shows 34,000 planned but 31,500 applied for the first 20 ft past the line. Why?',
              replies: ['The seed was bad', 'The meter was still catching up', 'The GPS was off by a mile'],
              right: 1,
              why: 'A drive takes a moment to change speed. Good prescriptions allow for that, and the log shows how much of the rate you really got near the line.',
            },
          ],
          record: 'In your own words: what must the planter know to change its rate at the right spot?',
          after: 'Position plus a file of rates gives you the right rate in the right place.',
        },
      },
      { say: 'Nitrogen is different: it moves with water, and need follows the weather. Many use a regional rate tool plus a canopy sensor to adjust.' },
      { say: 'Variable seeding has a limit: corn’s response to population is flat near the top, so gains are modest. It pays where zones differ a lot.' },
      {
        check: {
          ask: 'A field has a deep, productive loam and a thin sandy knoll that dries out. Where does variable seeding have the best chance to pay?',
          replies: ['A field whose soil is the same everywhere', 'A field with every zone testing high in P and K', 'A field with strongly different zones that stay different year to year', 'A field with no maps at all'],
          right: 2,
          why: 'Variable rate pays when the zones truly differ and the difference lasts. If the whole field behaves alike, a uniform rate is as good, and costs less to run.',
        },
      },
      {
        say: 'Sometimes the best prescription is zero. A zone testing high in phosphorus gains nothing from more, and the extra can wash into streams.',
        board: {
          title: 'When it pays, when it does not',
          lines: [
            'Pays: zones that differ a lot and stay different',
            'Pays: some zones need none, others need a lot',
            'Little gain: a uniform field, a flat response',
            'Unstable zones: a pattern that changes every year',
          ],
        },
      },
      {
        solve: {
          title: 'Load the spreader',
          prompt: 'A 120-acre field has three zones of 18-46-0: zone A, 40 acres at 120 lb/ac; zone B, 60 acres at 160 lb/ac; zone C, 20 acres at 200 lb/ac. How many tons must you load for the whole field? A ton is 2,000 lb.',
          answer: 9.2,
          tolerance: 0.05,
          unit: 'tons',
          hints: [
            'Pounds a zone needs: acres × rate. Zone A: 40 × 120 = 4,800 lb.',
            'B is 9,600 and C is 4,000. Add the three, then divide by 2,000.',
          ],
          solution: 'A = 40 × 120 = 4,800 lb. B = 60 × 160 = 9,600 lb. C = 20 × 200 = 4,000 lb. Total 18,400 lb ÷ 2,000 = 9.2 tons.',
          after: 'The average is about 153 lb per acre. A flat rate of that would use the same total. The gain is in where it goes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a field map become a variable-rate application?',
          look: ['zones', 'prescription', 'controller', 'position', 'rate'],
          model: 'Layers like yield, soil and imagery are combined into zones. Each zone gets a rate in a prescription file. The controller reads its GPS position, looks up the rate for that spot and drives the pump or meter. The log records what was applied.',
        },
      },
      { pause: PAUSE },
      { say: 'Next is our last lesson: who sees your data, and does the technology pay?' },
    ],
    recap: [
      'Layers become management zones, zones become a prescription file, and a controller reads its position and sets the rate.',
      'Product = nutrient needed ÷ percent as a decimal: 74 lb of P2O5 from 18-46-0 is 160.9 lb of product.',
      'In-row spacing = 6,272,640 ÷ (row width × population); drives lag a moment at zone lines.',
      'Variable rate pays most when zones differ a lot and stay different; sometimes the right rate is zero.',
    ],
    words: [
      { term: 'management zone', means: 'a part of a field that behaves alike and gets one rate' },
      { term: 'prescription map', means: 'a file giving the rate for each place in a field' },
      { term: 'as-applied map', means: 'the log of what the machine really put down, and where' },
      { term: 'grade', means: 'the three numbers on fertilizer: percent N, P2O5 and K2O' },
      { term: 'population', means: 'seeds planted per acre' },
      { term: 'grid sampling', means: 'taking soil samples at regular spacing, each tagged with a position' },
    ],
    homework: {
      deed: 'Work out the price per pound of nitrogen from a bag of urea',
      how: 'Find a price for urea (46-0-0) from any farm supply website, per ton or per bag. Work out the price per pound of nitrogen: price per bag ÷ (bag weight × 0.46). Then find the price of another nitrogen fertilizer and compare the cost per pound of N. Write down both and which is cheaper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agen301-4',
    title: 'Farm data, privacy and the cost of technology',
    minutes: 13,
    goals: [
      'Ask who controls a farm’s data before agreeing to share it',
      'Back up and protect field data in practice',
      'Work out a breakeven and a payback for a technology',
    ],
    steps: [
      {
        say: 'Last lesson. A machine can map and steer all day, but two questions decide whether it is worth having: who sees the data, and does it pay?',
        board: {
          title: 'AGEN 301 · Lesson 4: Data and cost',
          lines: [
            'Every pass makes data worth money',
            'Control matters more than the word "owns"',
            'Count only the benefits you can measure',
            'Breakeven acres and payback decide it',
          ],
        },
      },
      { say: 'Every pass makes data: yield, rates, boundaries, tracks, soil tests. It is valuable to you, and to dealers, suppliers, lenders and rivals.' },
      { say: 'Who owns it? In the U.S. no single farm-data law covers it. The contract does: the terms of service and privacy policy you click through.' },
      {
        say: 'Ownership is less useful than control. Ask what the company can do with your data, and what you can do with it.',
        board: {
          title: 'Ask before you sign',
          lines: [
            'Who can see my data, and for what purpose?',
            'Can it be sold or shared, even without my name?',
            'Can I export it in a usable format, and delete it?',
            'What happens if I leave, or the company is sold?',
          ],
        },
      },
      { say: 'Farm organizations have published privacy principles and standard questions, so you can compare companies in plain words.' },
      {
        lab: {
          title: 'Reading a data agreement',
          at: 0,
          intro: 'Come to the demonstration table. I have printed a sample agreement from a farm data service. Read three clauses with me.',
          steps: [
            {
              do: 'Read clause 4: sharing',
              ask: '"We may use aggregated, de-identified data for any purpose and share it with partners." What does that allow?',
              replies: ['Nothing; it is just a courtesy', 'Your name is sold to your neighbors', 'Your numbers pooled with others, without your name, can be used and shared'],
              right: 2,
              why: 'Aggregated and de-identified means combined with others’ data and stripped of your name. It can still be used for the company’s purposes. Know that before you agree.',
            },
            {
              do: 'Read clause 7: leaving',
              see: 'It says: "On cancellation, data is kept for 24 months and may be deleted at our discretion." Nothing about a download or a delete on request.',
            },
            {
              do: 'Read clause 9: export',
              ask: 'It allows only a PDF of maps. What problem could that cause?',
              replies: ['PDFs use too much paper', 'You may not be able to move your data to another system', 'It makes the maps less colorful'],
              right: 1,
              why: 'A PDF is a picture. A new system needs the data itself, in a format like a shapefile or an ISO-XML file. A one-way door is a cost you pay later.',
            },
          ],
          record: 'In your own words: which clause would worry you most, and what would you ask the company?',
          after: 'You will not always win a change to the contract. You can at least choose with your eyes open.',
        },
      },
      { say: 'Interoperability matters too. ISOBUS, ISO 11783, lets a tractor, display and implement from different makers share one plug and language.' },
      {
        say: 'Protect your files: keep your own copy, use strong passwords and two-step sign-in, and back up three copies, two media, one off the farm.',
        board: {
          title: 'Protect your data',
          lines: [
            'Keep your own copy of every file',
            'Backups: 3 copies, 2 kinds of media, 1 off the farm',
            'Strong password and two-step sign-in',
            'Install updates on the tablet and display',
          ],
        },
      },
      { say: 'Think about coverage too. RTK over cellular needs signal. In a dead spot the tractor falls back to a coarser position. Know where that is.' },
      {
        check: {
          ask: 'You switch from one brand’s monitor to another’s. What would have made the move easy?',
          replies: ['Having exported your files in an open format each season', 'Buying the new machine from the same dealer', 'Printing the maps and scanning them', 'Waiting until the old company asks'],
          right: 0,
          why: 'If you hold your own copies in an open format, a new system can read them. If the data lives only inside one company’s account, the company controls whether you can leave.',
        },
      },
      { say: 'Now cost. A technology costs a purchase price, yearly subscriptions, training, repairs and time. It earns by saving inputs, fuel and time.' },
      { say: 'Count only benefits you can measure on your farm. A vendor’s claim is an average from other places, soils and farmers.' },
      {
        say: 'A partial budget is a fair test. List what the change adds and what it takes away, then net it out.',
        board: {
          title: 'The partial budget',
          lines: [
            'Added returns + reduced costs = the gains',
            'Added costs + reduced returns = the losses',
            'Net = gains − losses (per year, per acre)',
            'Use your numbers, not the brochure’s',
          ],
        },
      },
      {
        say: 'The fixed costs spread over acres. Breakeven acres is the annual cost divided by the net benefit per acre.',
        board: {
          title: 'Breakeven acres',
          lines: [
            'Annual cost = price ÷ years of life + subscription',
            'Breakeven acres = annual cost ÷ benefit per acre',
            '$12,000 ÷ 6 yr + $600 = $2,600 a year',
            '$2,600 ÷ $5 an acre = 520 acres',
          ],
        },
      },
      {
        solve: {
          title: 'Breakeven for auto-steer',
          prompt: 'A system costs $18,000 and lasts 8 years with no resale value. The correction subscription is $800 a year. You estimate a net benefit of $6.50 an acre. How many acres must you farm to break even each year?',
          answer: 469.2,
          tolerance: 1,
          unit: 'acres',
          hints: [
            'Straight-line: $18,000 ÷ 8 years = $2,250 a year. Then add the subscription.',
            'Annual cost is $3,050. Divide by $6.50 an acre.',
          ],
          solution: 'Annual cost = 18,000 ÷ 8 + 800 = 2,250 + 800 = $3,050. Breakeven = 3,050 ÷ 6.50 = 469.2 acres.',
          after: 'The $6.50 is an assumption for this exercise. In real life it is the number you must defend.',
        },
      },
      {
        solve: {
          title: 'Simple payback',
          prompt: 'The same $18,000 system on a 900-acre farm: net benefit $6.50 an acre before the $800 subscription. How many years does it take for the net savings to repay the price?',
          answer: 3.56,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Yearly gain before the subscription: 900 × $6.50 = $5,850.',
            'Subtract the $800 subscription, leaving $5,050. Then $18,000 ÷ $5,050.',
          ],
          solution: 'Yearly benefit = 900 × 6.50 = $5,850. Net of the subscription = 5,850 − 800 = $5,050. Payback = 18,000 ÷ 5,050 = 3.56 years.',
          after: 'Payback ignores how long the equipment lasts and what interest costs. It is a quick first look, not a verdict.',
        },
      },
      {
        check: {
          ask: 'Your farm is 200 acres, well below breakeven for the full system. What is the most sensible thing to look into?',
          replies: ['Buy it anyway and hope for the best', 'Rent the guidance, hire a custom operator, or buy a simpler level', 'Skip precision farming entirely, forever', 'Ask the dealer to lower the price by half'],
          right: 1,
          why: 'Fixed costs bite hardest on small acreage. A cheaper level, a used unit or a custom hire may keep most of the benefit for much less money. Run the numbers for each.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what three questions would you ask a dealer before buying a precision technology?',
          look: ['data', 'cost', 'acres', 'export', 'subscription'],
          model: 'Who can see and share my data, and can I take it with me? What is the full yearly cost, including subscriptions? How many acres do I need for it to break even, based on my own numbers?',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. Technology is a tool. Position, maps, rates, data and cost all have to line up for it to pay. Keep asking where, why and how much.' },
    ],
    recap: [
      'Farm data is governed mostly by contract. Ask who can see it, share it, export it and delete it.',
      'Keep your own copies in open formats, use strong sign-in, and back up three copies, two media, one off the farm.',
      'Do a partial budget with your own numbers, not the brochure’s.',
      'Breakeven acres = annual cost ÷ benefit per acre; payback = price ÷ yearly net benefit.',
    ],
    words: [
      { term: 'de-identified', means: 'with your name and farm taken off, though the numbers may still be used' },
      { term: 'ISOBUS', means: 'ISO 11783, the standard that lets tractors, displays and implements from different makers work together' },
      { term: 'partial budget', means: 'a test that lists what a change adds and what it takes away' },
      { term: 'breakeven', means: 'the acres at which a technology’s yearly benefit equals its yearly cost' },
      { term: 'payback', means: 'the years of savings needed to repay the price' },
      { term: 'subscription', means: 'a yearly fee, such as for RTK corrections or software' },
    ],
    homework: {
      deed: 'Read one app’s terms and answer four data questions',
      how: 'Pick one farm data service, or any app you use. Find its terms of service and privacy policy, which are on its website. Answer: who can see your data, can it be shared or sold, can you export it, and what happens when you leave? Write a sentence for each, and note anything you could not find.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A GPS receiver sees four satellites. What does the fourth one let it solve for?',
    replies: ['Its own clock error', 'Which way is north', 'The speed of light', 'Its elevation only'],
    right: 0,
    why: 'Three satellites fix position if the clock is perfect. The receiver’s clock is cheap, and 1 microsecond of error is about 300 m, so the fourth satellite lets it solve for the clock too.',
  },
  {
    ask: 'Why can RTK reach an inch when plain GPS only reaches a few feet?',
    replies: ['It uses stronger satellites', 'It is only measured while parked', 'A base sends corrections and RTK measures the carrier wave', 'It averages a full day of readings'],
    right: 2,
    why: 'A fixed base sees the same errors as the tractor and sends corrections. RTK also measures the carrier wave, which is about 19 cm long, so it can resolve a centimeter or two.',
  },
  {
    ask: 'A sprayer has a 60 ft boom and each pass advances 56 ft. About how much extra product does it apply?',
    replies: ['4%', '7%', '10%', '14%'],
    right: 1,
    why: '60 ÷ 56 = 1.071, so it applies about 7 percent more than the field needs. The 4 ft overlap is about 7 percent of the 56 ft of new ground each pass covers.',
  },
  {
    ask: 'A combine with a 30 ft header travels 1,452 ft and takes in 5,400 lb of soybeans. A bushel is 60 lb. What is the yield?',
    replies: ['60 bu/ac', '100 bu/ac', '120 bu/ac', '90 bu/ac'],
    right: 3,
    why: '30 × 1,452 = 43,560 sq ft = 1 acre. 5,400 ÷ 60 = 90 bushels, so 90 bu/ac.',
  },
  {
    ask: 'A yield monitor reads 4 percent high against scale tickets. What is the right fix?',
    replies: ['Ignore it, because the map is only relative', 'Throw away the yield data', 'Replace the GPS receiver', 'Recalibrate the monitor against the scale weights'],
    right: 3,
    why: 'The scale is the reference. Recalibrate, correct the logged data and clean the bad points. The GPS is not the reason for a bushel total being off.',
  },
  {
    ask: 'A patch has NIR reflectance 0.60 and red reflectance 0.20. What is its NDVI?',
    replies: ['0.40', '0.50', '0.75', '3.0'],
    right: 1,
    why: '(0.60 − 0.20) ÷ (0.60 + 0.20) = 0.40 ÷ 0.80 = 0.50. Subtracting alone gives 0.40, and dividing the two gives 3.',
  },
  {
    ask: 'A map shows a low-yield patch two years in a row. What should you do first?',
    replies: ['Double the fertilizer there', 'Walk it, sample the soil and check other layers', 'Plant a different hybrid everywhere', 'Assume the combine was broken'],
    right: 1,
    why: 'A yield map shows where but not why. The causes could be water, compaction, soil or disease, and the right action depends on which. Two years of the same pattern is worth the walk.',
  },
  {
    ask: 'You need 100 lb of K2O per acre. Potash is 0-0-60. How much product is that?',
    replies: ['60 lb', '100 lb', '167 lb', '600 lb'],
    right: 2,
    why: '100 ÷ 0.60 = 167 lb of potash. Multiplying by 0.6 gives 60, which is too little.',
  },
  {
    ask: 'A row unit plants 30 in rows at 36,000 seeds per acre. About how far apart are the seeds in the row?',
    replies: ['5.8 in', '7.2 in', '8.7 in', '4.1 in'],
    right: 0,
    why: '6,272,640 ÷ (30 × 36,000) = 6,272,640 ÷ 1,080,000 = 5.8 in.',
  },
  {
    ask: 'A system costs $12,000, lasts 6 years with no resale, and has a $600 yearly subscription. Net benefit is $5 an acre. What is the breakeven acreage?',
    replies: ['400 acres', '480 acres', '520 acres', '2,400 acres'],
    right: 2,
    why: 'Annual cost = 12,000 ÷ 6 + 600 = $2,600. $2,600 ÷ $5 = 520 acres. Forgetting the subscription gives 400.',
  },
];
