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

  // ═════════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agen301-5',
    title: 'Guidance on slopes, curves and headlands',
    minutes: 13,
    goals: [
      'Work out how far a tilted antenna puts the tractor off its line',
      'Choose a guidance pattern for a curved or odd-shaped field',
      'Run a pass-to-pass check and catch the common setup mistakes',
    ],
    steps: [
      {
        say: 'Unit 2: practice. You know how GPS and auto-steer work. Now we make them work on real ground: hills, curves, odd corners and tired settings.',
        board: {
          title: 'AGEN 301 · Lesson 5: Harder ground',
          lines: [
            'Slopes: the antenna leans, the wheels do not',
            'Curves and headlands: pick the right pattern',
            'Setup mistakes that cost a whole season',
            'The pass-to-pass check proves it',
          ],
        },
      },
      { say: 'Start with a slope. The antenna sits on the cab roof, about 3 to 4 meters up. Tip the tractor sideways and the antenna swings downhill.' },
      {
        say: 'The receiver reports where the antenna is, not where the wheels are. The error is the antenna height times the sine of the roll angle.',
        board: {
          title: 'Roll error on a side slope',
          lines: [
            'Sideways error = antenna height × sin(roll angle)',
            'Worked: 3.0 m × sin 4° = 3.0 × 0.070 = 0.21 m',
            '0.21 m is about 8 inches off the line',
            'Terrain compensation measures roll and corrects it',
          ],
        },
      },
      { say: 'That is the worked example. Now you do one. Keep the units straight: meters first, then change to inches at the end.' },
      {
        solve: {
          title: 'How far does the antenna lean?',
          prompt: 'An antenna is 3.5 m above the ground. The tractor crosses a side slope with a roll of 5°. sin 5° = 0.0872. With no terrain compensation, how many inches off the line does the receiver think the tractor is? (1 m = 39.37 in.)',
          answer: 12,
          tolerance: 0.3,
          unit: 'inches',
          hints: [
            'Error in meters = 3.5 × 0.0872.',
            'That is 0.305 m. Multiply by 39.37 to get inches.',
          ],
          solution: 'Error = 3.5 × 0.0872 = 0.305 m. 0.305 × 39.37 = 12.0 in. A foot of error on every slope, which is why terrain compensation is standard on auto-steer.',
          after: 'And it flips when you drive back the other way, so the gap between passes doubles. Always turn compensation on.',
        },
      },
      {
        check: {
          ask: 'On the trip back across the same slope, the roll is the other way. With no compensation, what happens between the two passes?',
          replies: ['The errors cancel out', 'The errors add, leaving a gap or overlap about twice as wide', 'Nothing; slopes only matter for speed', 'The receiver loses its fix'],
          right: 1,
          why: 'Going one way the antenna leans left of the wheels, coming back it leans right. The passes are pushed apart or together by both errors at once.',
        },
      },
      {
        say: 'Not every field is a rectangle. Guidance displays offer several patterns. Choose the one that fits the field, not the one you always use.',
        board: {
          title: 'Guidance patterns',
          lines: [
            'Straight AB: square fields, long passes',
            'A+ heading: a point and a compass bearing',
            'Curve: follows a fence, a terrace or a contour',
            'Pivot: circles for a center-pivot field',
            'Headland: passes around the edge, set first',
          ],
        },
      },
      { say: 'Headlands are where you turn. Make them a whole number of implement widths, so the last headland pass meets the field passes cleanly.' },
      { say: 'On a curve, each pass is offset from the one before. Tight curves shrink on the inside, so after a few passes they kink. Reset the curve then.' },
      {
        say: 'Now the mistakes that cost a season. Most come from the setup screen, not the satellites.',
        board: {
          title: 'Setup mistakes to catch',
          lines: [
            'Wrong implement width: skips or overlap every pass',
            'Antenna offsets not measured after a change',
            'Wheel angle sensor never calibrated',
            'Lines made on one base, driven on another',
            'Steering too aggressive (snakes) or too soft (slow)',
          ],
        },
      },
      { say: 'Width is the worst. Enter 60 feet for a planter that really covers 59.5 and every pass leaves a 6 inch strip. Measure the real width.' },
      {
        lab: {
          title: 'The pass-to-pass check',
          at: 0,
          intro: 'Come to the demonstration table. The receiver is on a stand that can tilt, and the tablet runs a scale model of a field. Let’s test the setup.',
          steps: [
            {
              do: 'Tilt the stand 5° with compensation off',
              see: 'The tablet shows you jump about a foot downhill, though the base of the stand never moved.',
            },
            {
              do: 'Turn terrain compensation on and calibrate it level',
              see: 'You set the stand level and press calibrate. Tilt it again: the offset stays within an inch.',
            },
            {
              do: 'Drive a pass, turn, drive back on the next line',
              ask: 'The two wheel tracks should be one implement width apart. They are 4 in too far apart. What do you check first?',
              replies: ['The implement width and the lateral antenna offset', 'The color of the display', 'The engine oil'],
              right: 0,
              why: 'A steady gap on every pass points to a setup number: the width entered, or the antenna not measured from the centerline. Measure both with a tape.',
            },
            {
              do: 'Raise the steering aggressiveness to maximum',
              see: 'The model weaves left and right across the line in a slow S. Too aggressive overcorrects. You lower it until it settles on the line.',
            },
          ],
          record: 'In your own words: how does a pass-to-pass check tell a setup mistake from satellite drift?',
          after: 'A steady error every pass is setup. A slow wander over hours is the signal. Check setup with a tape before you blame the sky.',
        },
      },
      {
        check: {
          ask: 'Lines made last spring now sit 3 ft to the side of the rows. The tractor uses a different RTK base this year. What is the most likely cause?',
          replies: ['The rows moved over the winter', 'The new base has slightly different coordinates from the old one', 'The tires wore down', 'The display needs a bigger screen'],
          right: 1,
          why: 'Lines are only as repeatable as the base they were made on. A different base, or one moved, shifts everything. Use the same base, or shift the lines to match.',
        },
      },
      { say: 'Check your own work every season: drive a pass, come back on the next, and measure between the tracks with a tape. Write the number down.' },
      { say: 'Do it again after any change: new tires, a new implement, a moved antenna, a software update. Each can shift the numbers the setup relies on.' },
      {
        note: {
          prompt: 'Write the setup checklist you would run on a tractor before planting, in your own words.',
          example: 'Measure the real implement width. Measure antenna height and offsets. Calibrate terrain compensation and the wheel angle sensor. Run a pass-to-pass check.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the yield data you collected with all this. Raw data lies a little, and we learn to clean it.' },
    ],
    recap: [
      'Sideways error on a slope = antenna height × sin(roll). A 3.5 m antenna at 5° is a foot off; terrain compensation fixes it.',
      'Match the pattern to the field: AB, A+, curve, pivot or headland, with headlands a whole number of widths.',
      'Most guidance errors are setup: width, antenna offsets, wheel angle sensor, a different base, steering tune.',
      'A pass-to-pass check with a tape finds a steady setup error; slow wander is the signal.',
    ],
    words: [
      { term: 'terrain compensation', means: 'a tilt sensor that corrects the position for the antenna leaning on a slope' },
      { term: 'roll', means: 'the sideways tilt of a tractor across a slope' },
      { term: 'A+ line', means: 'a guidance line set from one point and a compass heading' },
      { term: 'headland', means: 'the strip at the end or edge of a field where machines turn' },
      { term: 'wheel angle sensor', means: 'the sensor that tells auto-steer how far the front wheels are turned' },
      { term: 'pass-to-pass check', means: 'driving two neighboring passes and measuring the gap between them' },
    ],
    homework: {
      deed: 'Measure a slope with a phone app and work out the antenna error',
      how: 'Use any free level or clinometer app on your phone. Lay the phone on a driveway, path or gentle lawn slope where it is safe to stand, and read the tilt in degrees at three spots. For each, work out the sideways error for an antenna 3.5 m high: 3.5 × sin(angle), then × 39.37 for inches. Write a small table of angle and inches.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agen301-6',
    title: 'Cleaning and correcting yield data',
    minutes: 14,
    goals: [
      'Correct a yield for grain moisture to a standard bushel',
      'Find and remove the bad points in a raw yield file',
      'Work out how far a flow delay shifts the map',
    ],
    steps: [
      {
        say: 'You already know a yield monitor logs grain flow every second. Today you clean that data, the way an agronomist does before anyone trusts the map.',
        board: {
          title: 'AGEN 301 · Lesson 6: Clean data',
          lines: [
            'Wet grain weighs more: correct to a standard moisture',
            'Flow delay shifts every point behind the combine',
            'Ends of passes and partial headers read low',
            'Clean the file, then make the map',
          ],
        },
      },
      { say: 'First, moisture. Grain is sold dry. Corn in the U.S. is priced at 15.5 percent moisture, so wet corn is counted as less dry corn.' },
      {
        say: 'The water leaves, the dry matter stays. So you scale the weight by the dry part before and after.',
        board: {
          title: 'Moisture shrink, worked',
          lines: [
            'Dry lb = wet lb × (100 − wet %) ÷ (100 − 15.5)',
            'Worked: 10,000 lb at 20%: 10,000 × 80 ÷ 84.5',
            '= 9,467 lb of 15.5% corn',
            '÷ 56 lb a bushel = 169.1 bushels',
          ],
        },
      },
      {
        solve: {
          title: 'Correct a load to dry bushels',
          prompt: 'A load of corn weighs 12,000 lb at 21% moisture. Correct it to 15.5% moisture, then to bushels at 56 lb each. Use dry lb = wet lb × (100 − 21) ÷ (100 − 15.5).',
          answer: 200.3,
          tolerance: 0.5,
          unit: 'bushels',
          hints: [
            'Dry weight = 12,000 × 79 ÷ 84.5.',
            'That is about 11,219 lb. Divide by 56.',
          ],
          solution: 'Dry lb = 12,000 × 79 ÷ 84.5 = 11,218.9 lb. Bushels = 11,218.9 ÷ 56 = 200.3 bu. Without the correction you would have called it 214 bu.',
          after: 'Elevators also charge drying and shrink fees. Your monitor’s moisture sensor makes the same correction point by point.',
        },
      },
      { say: 'Second, flow delay. Grain takes about 10 to 15 seconds to travel from the header up to the sensor. Meanwhile the combine moves on.' },
      { say: 'If the software does not shift the points back, a wet hole shows up a long way past where it really is. Most software asks for the delay.' },
      {
        solve: {
          title: 'How far does the delay shift the map?',
          prompt: 'A combine harvests at 4.5 mph. Grain reaches the flow sensor 12 seconds after it is cut. 1 mph = 1.467 ft per second. How many feet past its true spot is each yield point logged?',
          answer: 79.2,
          tolerance: 0.5,
          unit: 'feet',
          hints: [
            'Speed in feet per second: 4.5 × 1.467.',
            'That is 6.6 ft/s. Multiply by 12 seconds.',
          ],
          solution: '4.5 × 1.467 = 6.6 ft/s. 6.6 × 12 = 79.2 ft. Each point is logged about 79 ft past where its grain was cut, so the software shifts it back.',
          after: 'On a field with short passes, an unshifted map puts every low spot in the wrong place.',
        },
      },
      {
        say: 'Third, the points that are simply wrong. A good cleaning pass removes or flags these before the map is drawn.',
        board: {
          title: 'Points to remove or flag',
          lines: [
            'Start and end of each pass: the elevator fills or empties',
            'Partial header: a narrow finish logged at full width',
            'Speed spikes: sudden stops, turns and backing up',
            'Points outside the field boundary',
            'Values far outside the field’s range',
          ],
        },
      },
      { say: 'A partial header is the sneaky one. Cut a 15 ft strip with a 30 ft header logged as full width and the yield reads half what it is.' },
      { say: 'Most monitors let the operator set a narrower width on the go, or shut header sections off. Many operators forget at midnight.' },
      {
        check: {
          ask: 'A map shows a thin stripe of very low yield along one edge of the field, one header wide. What is the most likely cause?',
          replies: ['A disease that grows in stripes', 'A last narrow pass logged at full header width', 'Too much fertilizer on the edge', 'The GPS lost its fix all season'],
          right: 1,
          why: 'A finishing pass often cuts only part of the header. Logged at full width, the same grain is spread over too many acres and reads low. Fix the width or drop it.',
        },
      },
      { say: 'Calibration ties it together. Weigh several loads on a scale at different flow rates, by changing speed, and set the monitor to match each.' },
      {
        say: 'Free tools help. The USDA’s Yield Editor and most farm software have filters for these errors. You still decide what to drop.',
        board: {
          title: 'A cleaning routine',
          lines: [
            '1. Keep the raw file untouched',
            '2. Set flow delay, then drop pass ends',
            '3. Fix or drop partial headers and speed spikes',
            '4. Clip to the boundary, flag wild values',
            '5. Write down every step and how many points went',
          ],
        },
      },
      {
        lab: {
          title: 'Cleaning a yield file',
          at: 0,
          intro: 'Come to the demonstration table. The tablet has a raw yield file from one 40-acre field. You will clean it step by step.',
          steps: [
            {
              do: 'Look at the raw map',
              see: 'Speckled red dots line the ends of every pass, a pale stripe runs down the east edge, and a few dots sit in the road outside the boundary.',
            },
            {
              do: 'Set the flow delay to 12 seconds',
              see: 'The wet hole in the southwest slides back about 80 ft toward the spot where that grain was really cut.',
            },
            {
              do: 'Drop pass ends and points outside the boundary',
              see: 'The red speckles at the ends vanish. 4 percent of the points are gone, and the field average rises from 182 to 189 bu/ac.',
            },
            {
              do: 'Check the east-edge stripe',
              ask: 'The stripe logged 30 ft of header, but the log shows the combine cut only 12 ft there. What do you do?',
              replies: ['Leave it; the map is close enough', 'Correct that pass to 12 ft or drop it', 'Delete the whole field'],
              right: 1,
              why: 'With the true width the yield on that strip comes back to normal. If you cannot correct it, flag and drop it, and write down what you did.',
            },
          ],
          record: 'In your own words: write down each cleaning step you took and why, as a note someone else could follow.',
          after: 'Keep the raw file and a note of every step. Someone must be able to repeat your cleaning.',
        },
      },
      {
        check: {
          ask: 'After cleaning, the field average rose 4 percent. Should the farmer report the cleaned average as the crop he sold?',
          replies: ['Yes, the cleaned number is always the true total', 'No; the scale tickets are the total, and the map shows the pattern', 'Yes, but only if it is higher', 'No; delete the map'],
          right: 1,
          why: 'Cleaning removes bad points so the pattern is right. The grain sold is measured by the scale. Use the map for where; use the tickets for how much.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must yield data be cleaned before a map is used to make decisions?',
          look: ['delay', 'ends', 'width', 'moisture', 'pattern'],
          model: 'Raw yield points are shifted by the flow delay, read low at the ends of passes and on narrow passes, and include stops and points outside the field. Cleaning removes or fixes them, so the map shows the true pattern before you act.',
        },
      },
      { pause: PAUSE },
      { say: 'A last word: clean data is how others come to trust you. Agronomists, lenders and landlords all ask how a map was made.' },
      { say: 'Next time we turn several years of clean maps into zones, and zones into a prescription you would put your name on.' },
    ],
    recap: [
      'Correct to standard moisture: dry lb = wet lb × (100 − wet %) ÷ (100 − 15.5) for corn, then ÷ 56 for bushels.',
      'Flow delay logs each point speed × delay past its true spot: 4.5 mph and 12 s is about 79 ft.',
      'Remove or fix pass ends, partial headers, speed spikes, points outside the field and wild values.',
      'Calibrate at several flow rates, keep the raw file and write down every cleaning step.',
    ],
    words: [
      { term: 'moisture shrink', means: 'the weight lost when wet grain is counted at a standard dry moisture' },
      { term: 'flow delay', means: 'the seconds grain takes to reach the sensor after it is cut' },
      { term: 'partial header', means: 'a pass that cuts less than the full header width' },
      { term: 'outlier', means: 'a value far from the rest that is likely an error' },
      { term: 'standard moisture', means: 'the moisture grain is priced at, 15.5 percent for corn in the U.S.' },
    ],
    homework: {
      deed: 'Clean a small table of yield points in a spreadsheet and log each step',
      how: 'Make a spreadsheet of 20 made-up yield points with columns for speed (mph), header width (ft) and yield (bu/ac). Put in 3 bad ones: a stop at 0.3 mph, a narrow pass logged at full width, and one wild value. Sort and flag them, compute the average before and after cleaning, and write one line per step you took.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agen301-7',
    title: 'Zones from several years, and a prescription to trust',
    minutes: 13,
    goals: [
      'Normalize yields across years to find stable zones',
      'Work out what a variable seed prescription saves',
      'Check a prescription file for units, small zones and a default rate',
    ],
    steps: [
      {
        say: 'You can clean a yield map. One year is one season’s weather, so today we stack years and build zones that hold up.',
        board: {
          title: 'AGEN 301 · Lesson 7: Zones you can trust',
          lines: [
            'Normalize: each year as a percent of its own average',
            'Average the years: stable high and low areas',
            'Zones become rates, then a file',
            'Check the file before it reaches the tractor',
          ],
        },
      },
      { say: 'You cannot average raw yields from a corn year and a soybean year, or a drought and a wet year. Each year is scaled to its own field mean.' },
      {
        say: 'Here is a worked example for one spot in the field.',
        board: {
          title: 'Normalized yield, worked',
          lines: [
            'Relative yield = spot yield ÷ field average × 100',
            'Year 1: 190 ÷ 200 = 95   Year 2: 52 ÷ 50 = 104',
            'Year 3: 207 ÷ 180 = 115',
            'Average: (95 + 104 + 115) ÷ 3 = 104.7',
            'Over 105: high · 95–105: middle · under 95: low',
          ],
        },
      },
      { say: 'Year 2 was soybeans, in bushels of beans. Scaled to its own mean it sits beside the corn years fairly. Now you try one.' },
      {
        solve: {
          title: 'Which zone is this spot in?',
          prompt: 'A spot yielded 170 bu (field average 200), then 45 bu of soybeans (field average 50), then 176 bu (field average 220). What is its average relative yield? Use relative = spot ÷ average × 100 for each year.',
          answer: 85,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Year by year: 170 ÷ 200 × 100 = 85. Do the other two the same way.',
            'The three are 85, 90 and 80. Average them.',
          ],
          solution: '170 ÷ 200 = 85. 45 ÷ 50 = 90. 176 ÷ 220 = 80. Average = (85 + 90 + 80) ÷ 3 = 85. Under 95 in every year: a stable low zone.',
          after: 'Look at how steady it is, too. A spot low every year is a real zone. One that swings high and low is not.',
        },
      },
      { say: 'Check stability, not only the average. A spot at 100 that was 70 one year and 130 the next is unstable. Do not give it a special rate.' },
      { say: 'Add other layers to explain the zones: soil survey, conductivity, elevation, imagery. A zone with a reason behind it is a zone you can trust.' },
      { say: 'Keep zones few and large: three to five per field. Ten tiny zones look clever and are mostly noise the machine cannot follow.' },
      {
        say: 'Now the rates. Corn seed is sold in units of 80,000 seeds, so you can price any prescription.',
        board: {
          title: 'Seed in units',
          lines: [
            'Seeds = acres × population',
            'Units = seeds ÷ 80,000 (one corn seed unit)',
            'Uniform 100 ac at 34,000 = 42.5 units',
            'Compare the prescription’s units to the uniform',
          ],
        },
      },
      {
        solve: {
          title: 'What does the prescription save in seed?',
          prompt: 'A 100-acre field: the uniform plan is 34,000 seeds/ac. The prescription is 30 ac at 28,000, 50 ac at 34,000 and 20 ac at 38,000. Seed is $320 a unit of 80,000 seeds. How many dollars of seed does the prescription save?',
          answer: 400,
          unit: 'dollars',
          hints: [
            'Prescription seeds: 30 × 28,000 + 50 × 34,000 + 20 × 38,000.',
            'That is 3,300,000 seeds, or 41.25 units, against 42.5 for the uniform plan. Price the difference.',
          ],
          solution: 'Uniform: 100 × 34,000 = 3,400,000 = 42.5 units. Prescription: 840,000 + 1,700,000 + 760,000 = 3,300,000 = 41.25 units. 1.25 units × $320 = $400.',
          after: '$4 an acre. Small. The real gain, if any, is yield in the right zones, so test it before you claim it.',
        },
      },
      {
        say: 'Before the file goes to the tractor, check it. These mistakes happen on real farms every spring.',
        board: {
          title: 'Check the file',
          lines: [
            'Units: lb or kg? Product or nutrient? Seeds or thousands?',
            'Smallest zone wider than the boom or planter section?',
            'A default rate for when GPS or the file is lost',
            'Boundary matches the field on the display',
            'File type the display reads: shapefile or ISO-XML',
          ],
        },
      },
      { say: 'Units are the classic error. 1 lb per acre is 1.12 kg per hectare. A kg/ha number typed into a lb/ac box puts on 12 percent too much.' },
      {
        check: {
          ask: 'A zone is 20 ft wide. The sprayer boom is 90 ft and changes rate for the whole boom at once. What happens?',
          replies: ['It applies the zone’s rate perfectly', 'It cannot hit a zone that narrow; merge it into a neighbor', 'It sprays nothing at all', 'It switches to RTK'],
          right: 1,
          why: 'A machine can only change the rate as finely as its smallest section. Zones narrower than that are noise. Merge them into a zone the machine can follow.',
        },
      },
      {
        lab: {
          title: 'Checking a prescription before it ships',
          at: 0,
          intro: 'Come to the demonstration table. A seed prescription from a client is on the tablet. Check it the way you would before loading it.',
          steps: [
            {
              do: 'Open the rate table',
              ask: 'The rates read 28, 34 and 38. The planter expects seeds per acre. What is wrong?',
              replies: ['The rates are in thousands of seeds and must be ×1,000', 'Nothing is wrong', 'The rates are in kilograms'],
              right: 0,
              why: 'Many tools write seed rates in thousands. A planter set to 28 seeds an acre would plant almost nothing. Match the units to what the display expects.',
            },
            {
              do: 'Measure the smallest zone',
              see: 'One zone is a 15 ft sliver along a waterway. The planter has an electric drive on each row, so it can follow it, but you note it.',
            },
            {
              do: 'Set the default rate',
              see: 'You set 32,000 as the rate outside any zone and if the file is lost, so the planter never runs empty or wild.',
            },
            {
              do: 'Overlay the boundary on the display’s field',
              see: 'The file’s boundary sits 40 ft north of the display’s. You match the field names and boundaries before you send it.',
            },
          ],
          record: 'In your own words: list the four things you checked in the file.',
          after: 'Five minutes of checking saves a field planted wrong. Make it a habit.',
        },
      },
      {
        check: {
          ask: 'A spot’s relative yield was 70, 130 and 100 in three years. How should it be treated?',
          replies: ['As a stable high zone', 'As a stable low zone', 'As unstable; give it the middle rate', 'Delete it from the map'],
          right: 2,
          why: 'The average is 100, but it swings with the weather. A special rate there would be right one year and wrong the next. The middle rate is the safer bet.',
        },
      },
      {
        note: {
          prompt: 'Write the steps from three years of yield maps to a checked prescription file, in your own words.',
          example: 'Clean each year. Scale each to its field average. Average the years and check they agree. Draw zones and explain them with soil and imagery. Set rates, then check units, small zones, the default rate and the boundary.',
        },
      },
      { pause: PAUSE },
      { say: 'Save each prescription with a clear name: farm, field, crop, year, version. Next spring you will want to know which one was planted.' },
      { say: 'Next time: did it work? We check our own work with strip trials and a calibrated sprayer.' },
    ],
    recap: [
      'Normalize each year: spot ÷ field average × 100. Average the years and keep only zones that stay high or low.',
      'Price a seed prescription in 80,000-seed units against the uniform plan; savings are often small.',
      'Check units, the smallest zone against the machine, a default rate and the boundary before sending.',
      'Unstable spots get the middle rate, not a special one.',
    ],
    words: [
      { term: 'normalized yield', means: 'a yield written as a percent of its own field’s average that year' },
      { term: 'stable zone', means: 'an area that yields high or low year after year' },
      { term: 'seed unit', means: 'a bag of 80,000 corn seeds, the way corn seed is sold' },
      { term: 'default rate', means: 'the rate a controller uses outside the zones or when the file is lost' },
      { term: 'shapefile', means: 'a common open file format for map shapes and their values' },
      { term: 'ISO-XML', means: 'the ISOBUS file format for task data, read by many displays' },
    ],
    homework: {
      deed: 'Normalize three years of made-up yields for five spots in a spreadsheet',
      how: 'In a spreadsheet make five rows (spots) and three yield columns (years), plus a field average for each year. Add a column for each year’s relative yield (spot ÷ average × 100), then the average and the range. Label each spot high, middle, low or unstable, and write one sentence on the rule you used.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agen301-8',
    title: 'Did it work? Strip trials and a calibrated sprayer',
    minutes: 14,
    goals: [
      'Set up a fair on-farm strip trial',
      'Work out a trial’s net return per acre',
      'Calibrate a sprayer’s rate with the nozzle formula',
    ],
    steps: [
      {
        say: 'You have built prescriptions. Now you check your own work: was the right rate really put down, and did it pay?',
        board: {
          title: 'AGEN 301 · Lesson 8: Check your work',
          lines: [
            'Calibrate: the machine puts on what the file says',
            'Compare: as-applied map against the prescription',
            'Test: strip trials, side by side, repeated',
            'Judge with your own numbers',
          ],
        },
      },
      { say: 'Start with the machine. A controller can only hit the rate if the nozzles, pump and meter do what it thinks. Sprayer tips wear.' },
      {
        say: 'This formula links the nozzle flow to the rate on the ground. It is in every extension sprayer guide.',
        board: {
          title: 'Sprayer rate, worked',
          lines: [
            'GPA = 5,940 × GPM ÷ (MPH × spacing in inches)',
            'GPM: one nozzle’s flow · spacing: nozzle to nozzle',
            'Worked: 0.40 GPM, 8 mph, 20 in',
            '5,940 × 0.40 ÷ (8 × 20) = 14.85 GPA',
          ],
        },
      },
      {
        solve: {
          title: 'What rate is the sprayer putting on?',
          prompt: 'You catch one nozzle for a minute: 0.30 gallons. The sprayer runs at 6 mph with nozzles 20 inches apart. Use GPA = 5,940 × GPM ÷ (MPH × spacing). How many gallons per acre is it applying?',
          answer: 14.85,
          tolerance: 0.1,
          unit: 'gallons per acre',
          hints: [
            'Top: 5,940 × 0.30. Bottom: 6 × 20.',
            '1,782 ÷ 120.',
          ],
          solution: '5,940 × 0.30 = 1,782. 6 × 20 = 120. 1,782 ÷ 120 = 14.85 GPA.',
          after: 'If the label says 15 GPA you are close. Check every nozzle: one worn tip can be 10 percent high.',
        },
      },
      {
        lab: {
          title: 'A catch test on the boom',
          at: 0,
          intro: 'Come to the demonstration table. There is a short three-nozzle boom on a small pump, water only. We will catch each nozzle for one minute.',
          steps: [
            {
              do: 'Run the pump at 40 psi and catch all three',
              see: 'The cups read 0.40, 0.41 and 0.46 gallons in one minute. The tip chart says 0.40 at 40 psi.',
            },
            {
              do: 'Compare each nozzle with the chart',
              ask: 'A common rule is to replace a tip more than 10 percent off its rated flow. Which one goes?',
              replies: ['The first, 0.40', 'The second, 0.41', 'The third, 0.46'],
              right: 2,
              why: '0.46 ÷ 0.40 = 1.15, 15 percent over. The others are within 3 percent. Worn tips spray more, and in a worse pattern.',
            },
            {
              do: 'Fit a new tip and catch again',
              see: 'The new tip gives 0.40. You write the date, pressure and all three readings in the sprayer log.',
            },
          ],
          record: 'In your own words: why catch each nozzle instead of trusting the display?',
          after: 'Calibration is cheap. A sprayer 15 percent off wastes product and can break the label’s limits.',
        },
      },
      { say: 'Do the catch test at the start of every season and when you change tips or pressure. Use clean water and wear gloves and eye protection.' },
      {
        say: 'Next, the as-applied map. Lay it over the prescription. Where they disagree, find out why: lag at zone lines, an empty tank, a plugged row.',
        board: {
          title: 'As-applied against prescription',
          lines: [
            'Lag at zone lines: normal, a second or two',
            'Rate low across a whole pass: an empty tank or a clog',
            'Rate wrong in one zone: a units or file mistake',
            'Total product used should match the bins and the bills',
          ],
        },
      },
      { say: 'Then check the totals. If the map says 9.2 tons went out and the dealer’s ticket says 10.1, something is off. Find it before the next field.' },
      { say: 'Now the big question: did the change pay? A vendor’s chart is not an answer. A fair test on your own field is.' },
      {
        say: 'A strip trial puts the new practice and the old one side by side, many times across the field, so soil and weather affect both.',
        board: {
          title: 'A fair strip trial',
          lines: [
            'Strips one machine width, the full length of the field',
            'Treatment and check side by side, in pairs',
            'At least 3 or 4 pairs, order picked at random',
            'Harvest each strip separately with a calibrated monitor',
            'Change one thing only',
          ],
        },
      },
      { say: 'One pair proves nothing. A low spot could fall under one strip by chance. Pairs repeated across the field are what make a result fair.' },
      { say: 'Universities and extension programs run on-farm trial networks and give free layouts and analysis. Ask your county office.' },
      {
        check: {
          ask: 'A farmer tries a new rate on the east half of the field and the old one on the west half. What is wrong with the test?',
          replies: ['Nothing, halves are fine', 'The halves differ in soil, so the rate is mixed up with the ground', 'It uses too much seed', 'It needs a drone'],
          right: 1,
          why: 'Any difference could be the soil, not the rate. Narrow paired strips repeated across the field put both rates on the same mix of ground.',
        },
      },
      {
        solve: {
          title: 'Did the treatment pay?',
          prompt: 'Four treated strips yielded 212, 206, 215 and 209 bu/ac. Their paired check strips yielded 204, 203, 210 and 199. Corn is $4.40 a bushel and the treatment costs $18 an acre. What is the net return per acre?',
          answer: 10.6,
          tolerance: 0.05,
          unit: 'dollars per acre',
          hints: [
            'Average the treated: (212 + 206 + 215 + 209) ÷ 4. Average the checks the same way.',
            'Treated 210.5, check 204: a 6.5 bu gain. 6.5 × $4.40 minus $18.',
          ],
          solution: 'Treated average = 842 ÷ 4 = 210.5. Check average = 816 ÷ 4 = 204. Gain = 6.5 bu × $4.40 = $28.60. Net = 28.60 − 18 = $10.60 an acre.',
          after: 'Look at the pairs too: 8, 3, 5 and 10 bushels, all the same direction. That consistency is what makes you believe it.',
        },
      },
      {
        check: {
          ask: 'In a trial, three pairs favor the treatment by 8, 1 and −6 bu. The average gain is 1 bu. What is the honest conclusion?',
          replies: ['The treatment clearly pays', 'No clear difference; the pairs disagree', 'The check strips are broken', 'Double the treatment next year'],
          right: 1,
          why: 'The gains point both ways and average near zero. That is no evidence of a real effect. Run it again next year before spending on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you prove to a farmer that a new rate pays on his own field?',
          look: ['strips', 'pairs', 'random', 'calibrate', 'cost'],
          model: 'Calibrate the machines first. Lay out treated and check strips in pairs, repeated across the field in random order, changing only the rate. Harvest each strip, compare the pairs, then weigh the gain in dollars against the cost.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a trial log: the field, the strips, what changed, the dates, the weather and the results. Two or three years of it are worth gold.' },
      { say: 'That ends Practice. Next unit, On the Job: real calls from real clients, and the documents that go with them.' },
    ],
    recap: [
      'GPA = 5,940 × GPM ÷ (MPH × nozzle spacing in inches); replace a tip more than 10 percent off its rating.',
      'Compare the as-applied map with the prescription and find the cause of each mismatch.',
      'A fair strip trial has paired strips, repeated 3 or 4 times in random order, changing one thing only.',
      'Net return = yield gain × price − cost; trust it when the pairs agree.',
    ],
    words: [
      { term: 'GPA', means: 'gallons per acre, the rate a sprayer applies' },
      { term: 'GPM', means: 'gallons per minute, one nozzle’s flow' },
      { term: 'strip trial', means: 'a test of a practice in long strips beside untreated check strips' },
      { term: 'replication', means: 'repeating each comparison several times so chance evens out' },
      { term: 'check strip', means: 'a strip left on the usual practice, to compare against' },
      { term: 'catch test', means: 'collecting a nozzle’s output for a set time to measure its flow' },
    ],
    homework: {
      deed: 'Time a garden hose nozzle into a bucket and work out its GPA',
      how: 'Outdoors, catch a garden hose spray nozzle into a bucket for 30 seconds and measure the water with a measuring cup (16 cups = 1 gallon). Double it for GPM. Pretend you walk at 2 mph covering a 20 inch strip, and compute GPA = 5,940 × GPM ÷ (2 × 20). Write down the numbers. Use plain water only.',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agen301-9',
    title: 'On the job: a service call for auto-steer',
    minutes: 14,
    goals: [
      'Work through a guidance complaint with a checklist, the way a dealer tech does',
      'Read a receiver’s status screen: fix, float, satellites and correction age',
      'Write up the call as a clear service ticket and bill it',
    ],
    steps: [
      {
        say: 'Unit 3: on the job. Precision ag specialists at equipment dealers take calls like this one every spring. Today you are that specialist.',
        board: {
          title: 'AGEN 301 · Lesson 9: The service call',
          lines: [
            'The call: "My tractor won’t hold the line"',
            'Ask first, drive second',
            'Read the status screen',
            'Fix it safely, then write the ticket',
          ],
        },
      },
      { say: 'Monday, 7 AM, planting season. A farmer calls: auto-steer wanders a foot off the line on one field, fine on the others. He is losing hours.' },
      {
        say: 'Ask before you drive out. Good questions on the phone solve many of these calls without the trip.',
        board: {
          title: 'The first five minutes on the phone',
          lines: [
            'What does the status light or screen say?',
            'Which fields, which hours, since when?',
            'Anything changed: tires, implement, update, antenna?',
            'Network RTK or his own base? Cell signal there?',
            'Ask him to send a photo of the status screen',
          ],
        },
      },
      { say: 'The photo comes in. The status reads RTK float, not RTK fixed, and the correction age jumps between 5 and 40 seconds.' },
      {
        say: 'Here is how to read that screen. Every brand shows the same few numbers, in its own words.',
        board: {
          title: 'Reading the status screen',
          lines: [
            'RTK fixed: about an inch · RTK float: inches to a foot',
            '3D or DGPS: several feet',
            'Correction age: a few seconds is healthy',
            'Satellites: more is better · PDOP: lower is better',
          ],
        },
      },
      {
        check: {
          ask: 'One field only, RTK float, correction age jumping to 40 seconds. The farm uses network RTK over cellular. What is the likely cause?',
          replies: ['A broken steering wheel', 'Weak cell signal in that field, so corrections arrive late', 'The planter is too heavy', 'Satellites are not visible in spring'],
          right: 1,
          why: 'Old corrections cannot hold a fix. One field, late corrections and a cellular network point to coverage. Check the signal there, then fix with a better antenna or a radio base.',
        },
      },
      { say: 'Fixes for coverage: a cell booster or an external modem antenna, a different carrier, or a radio base for that farm. Price each for him.' },
      {
        say: 'Before you touch anything on the tractor, make it safe. This is the rule in every dealer shop.',
        board: {
          title: 'Safe at the tractor',
          lines: [
            'Engine off, park brake on, key in your pocket',
            'Implement lowered to the ground, hydraulics relieved',
            'Nobody between the tractor and the implement',
            'Auto-steer off on any public road',
            'Test steering only in an open field, nobody near',
          ],
        },
      },
      { say: 'Auto-steer is a field tool. Manufacturers say to turn it off on roads, and a test drive with someone standing nearby is how people get hurt.' },
      {
        lab: {
          title: 'Diagnose the wandering tractor',
          at: 0,
          intro: 'Come to the demonstration table. The tablet replays the farmer’s log from that field. Work it the way you would in his cab.',
          steps: [
            {
              do: 'Play the log and watch the status',
              see: 'At the field’s north end the status drops from RTK fixed to float, and the correction age climbs to 38 seconds. The cell signal shows one bar.',
            },
            {
              do: 'Check the vehicle setup page',
              ask: 'The antenna height says 3.2 m. The tractor got bigger tires last week, and you measure 3.35 m. Does it matter?',
              replies: ['Yes; fix it, it changes the slope correction', 'No; height is never used', 'Only for road travel'],
              right: 0,
              why: 'Terrain compensation uses antenna height. A 15 cm error matters on slopes. It is not this complaint, but fix it while you are there and note it.',
            },
            {
              do: 'Fit the external modem antenna and replay',
              see: 'Signal rises to three bars. Correction age holds at 1 to 2 seconds and the status stays RTK fixed across the north end.',
            },
            {
              do: 'Run a pass-to-pass check in the field',
              see: 'You drive a pass, come back on the next, and tape the gap between tracks: within an inch of the implement width.',
            },
          ],
          record: 'In your own words: what was the cause, and how did you prove the fix worked?',
          after: 'Cause found, fix proven with a measurement. Now the part most new techs skip: the write-up.',
        },
      },
      {
        say: 'Dealers write service tickets in three parts, often called the three Cs. The next tech, the warranty clerk and the farmer all read it.',
        board: {
          title: 'The service ticket: three Cs',
          lines: [
            'Complaint: what the customer said, in his words',
            'Cause: what you found, with the numbers',
            'Correction: what you did and how you proved it',
            'Plus: parts, hours, miles, and anything to watch',
          ],
        },
      },
      {
        solve: {
          title: 'Bill the call',
          prompt: 'The call took 2.5 hours of labor at $135 an hour. You drove 48 miles round trip, billed at $1.75 a mile. The modem antenna is billed separately. What is the labor and travel total?',
          answer: 421.5,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Labor: 2.5 × $135.',
            'Labor is $337.50. Travel is 48 × $1.75 = $84. Add them.',
          ],
          solution: 'Labor = 2.5 × 135 = $337.50. Travel = 48 × 1.75 = $84.00. Total = $421.50, plus the antenna.',
          after: 'Tell the farmer the cost before the trip when you can. No one likes a surprise bill in planting season.',
        },
      },
      {
        code: {
          title: 'Write the service ticket',
          kind: 'write',
          prompt: 'Write the service ticket for this call in three labeled parts: Complaint, Cause and Correction. Include the numbers: the status, the correction age, and how you proved the fix.',
          starter: 'Complaint:\nCause:\nCorrection:',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Has a Complaint part', uses: 'complaint\\s*:', flags: 'i' },
            { name: 'Has a Cause part', uses: 'cause\\s*:', flags: 'i' },
            { name: 'Has a Correction part', uses: 'correction\\s*:', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'Mentions RTK or the correction signal', uses: 'rtk|correction age|signal', flags: 'i' },
          ],
          hints: [
            'Complaint is the farmer’s words: the tractor wanders about a foot on one field.',
            'Cause: RTK float at the north end, correction age up to 38 seconds, one bar of cell signal.',
            'Correction: fitted an external modem antenna, status held RTK fixed, pass-to-pass within 1 inch.',
          ],
          solution: 'Complaint: Customer reports auto-steer wanders about 1 ft off line on the home quarter only, other fields fine.\nCause: Receiver drops to RTK float at the north end; correction age climbs to 38 s with one bar of cell signal. Antenna height also set 3.2 m, measured 3.35 m after new tires.\nCorrection: Fitted external modem antenna; signal 3 bars, correction age 1 to 2 s, RTK fixed held. Set antenna height to 3.35 m. Pass-to-pass check within 1 in. 2.5 h labor, 48 mi.',
          review: 'A good ticket keeps the customer’s complaint, the cause with measured numbers, and a correction proven by a test. It is short and readable by another tech.',
          after: 'Another tech could pick that up tomorrow and know exactly what happened. That is the standard.',
        },
      },
      { say: 'Then tell the farmer in plain words: what was wrong, what you did, what to watch for, and what it cost. A short text or email is fine.' },
      {
        check: {
          ask: 'Which line belongs in the Cause part of the ticket?',
          replies: ['Customer says it wanders', 'RTK float at north end, correction age to 38 s, 1 bar of signal', 'Fitted a modem antenna', 'Customer was happy'],
          right: 1,
          why: 'The cause is what you found, with numbers. What the farmer said is the complaint, and what you did about it is the correction.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why ask questions on the phone before driving out to a guidance call?',
          look: ['status', 'changed', 'signal', 'time', 'photo'],
          model: 'The status screen, what changed, and where it happens often point to the cause. A photo and a few questions can solve it on the phone, or at least tell you which parts to bring, which saves the farmer time and money.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a log of every call. Patterns across farms, the same dead spot or the same update, show up there first and save you trips.' },
      { say: 'Next time you fly a drone for an agronomist: the rules, the flight plan and the report.' },
    ],
    recap: [
      'Ask first: the status screen, which fields, what changed, and the correction source. A photo saves trips.',
      'RTK fixed is about an inch, float is inches to a foot; old corrections, often from weak cell signal, break the fix.',
      'Make it safe: engine off, key out, implement down, nobody between; auto-steer off on roads.',
      'Write the ticket as Complaint, Cause, Correction, with the numbers and the proof.',
    ],
    words: [
      { term: 'RTK fixed', means: 'the receiver has resolved the carrier-wave cycle count and holds about an inch' },
      { term: 'RTK float', means: 'corrections are arriving but not fully solved; accuracy is inches to a foot' },
      { term: 'correction age', means: 'how many seconds old the latest correction is' },
      { term: 'PDOP', means: 'a number for how well the visible satellites are spread; lower is better' },
      { term: 'three Cs', means: 'Complaint, Cause, Correction: the parts of a service ticket' },
      { term: 'precision ag specialist', means: 'the dealer or co-op technician who sets up and fixes guidance and data systems' },
    ],
    homework: {
      deed: 'Write a three-Cs ticket for a real fix you made at home',
      how: 'Think of something you fixed or set up recently: a Wi-Fi problem, a bike, an app that would not sync. Write a service ticket in three parts. Complaint: what was wrong, in the words of whoever noticed. Cause: what you found, with any numbers. Correction: what you did and how you checked it worked. Keep it under 120 words.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agen301-10',
    title: 'On the job: drone scouting for an agronomist',
    minutes: 14,
    goals: [
      'Say what U.S. rules a paid farm drone flight must follow',
      'Plan a mapping flight: altitude, overlap, line spacing and batteries',
      'Report what the images show, and what they do not, to a client',
    ],
    steps: [
      {
        say: 'An agronomist calls. A 160-acre cornfield has yellow patches and she wants an NDVI map by Thursday. You are the drone operator.',
        board: {
          title: 'AGEN 301 · Lesson 10: Drone scouting',
          lines: [
            'The job: map 160 acres, find the problem areas',
            'Legal first: certificate, registration, airspace',
            'Plan the flight: altitude, overlap, batteries',
            'Report: map, spots to walk, and the limits',
          ],
        },
      },
      {
        say: 'Paid flights in the U.S. fall under the FAA’s Part 107. These are the core rules. They change, so check faa.gov before every season.',
        board: {
          title: 'Part 107, the core rules (U.S.)',
          lines: [
            'Remote pilot certificate: a knowledge test, then',
            'free online recurrent training every 24 months',
            'Drone registered, with Remote ID broadcasting',
            'Under 400 ft above the ground, in your line of sight',
            'Controlled airspace: authorization first (LAANC)',
          ],
        },
      },
      { say: 'Spray drones are a different job. They need an FAA Part 137 certificate, usually an exemption for weight, and a state pesticide license.' },
      {
        check: {
          ask: 'A friend offers you $200 to map his field with your drone. You have no certificate. What is right?',
          replies: ['Fine, if you stay under 400 ft', 'Get a Part 107 certificate first; paid flights need one', 'Fine, if it is a small drone', 'Fine, if you do not post the pictures'],
          right: 1,
          why: 'Flying for pay or business is a Part 107 operation in the U.S., whatever the drone’s size. Recreational rules do not cover a paid job.',
        },
      },
      { say: 'Next, permission and safety. You fly over the client’s land only, never over people, and you check the wind, rain and airspace that morning.' },
      {
        say: 'Now the flight plan. Mapping apps fly a lawnmower pattern of straight lines. You choose the altitude and the overlap.',
        board: {
          title: 'A mapping flight plan',
          lines: [
            'Altitude: higher covers more, with less detail',
            'Front overlap about 75%, side overlap about 70%',
            'Speed slow enough for sharp images',
            'Same time of day, sun high, for fair comparisons',
          ],
        },
      },
      { say: 'Why so much overlap? The software stitches hundreds of photos into one map, an orthomosaic. It needs each spot in several photos to match them.' },
      {
        say: 'Side overlap sets how far apart the flight lines are. Each photo covers a strip on the ground, its footprint.',
        board: {
          title: 'Line spacing, worked',
          lines: [
            'Spacing = footprint width × (1 − side overlap)',
            'Worked: 100 m footprint, 70% side overlap',
            '100 × 0.30 = 30 m between flight lines',
            'Lines = field width ÷ spacing, plus one',
          ],
        },
      },
      {
        solve: {
          title: 'How far apart are the lines?',
          prompt: 'At your chosen altitude each photo covers a strip 120 m wide on the ground. You want 70% side overlap. How many meters apart should the flight lines be?',
          answer: 36,
          tolerance: 0.5,
          unit: 'meters',
          hints: [
            'The part of each strip that is new is 1 − 0.70 = 0.30.',
            '120 × 0.30.',
          ],
          solution: 'Spacing = 120 × (1 − 0.70) = 120 × 0.30 = 36 m.',
          after: 'Too little overlap and the stitch fails over a uniform crop. Too much and you need more batteries. 70% is a common middle.',
        },
      },
      {
        solve: {
          title: 'Will one battery do it?',
          prompt: 'The plan has 16 flight lines, each 800 m long. The drone flies at 8 m per second. How many minutes of flying is that, not counting turns? (60 seconds in a minute.)',
          answer: 26.7,
          tolerance: 0.2,
          unit: 'minutes',
          hints: [
            'Total distance: 16 × 800 m.',
            '12,800 m ÷ 8 m/s = 1,600 s. Divide by 60.',
          ],
          solution: 'Distance = 16 × 800 = 12,800 m. Time = 12,800 ÷ 8 = 1,600 s = 26.7 min. With turns and a safe reserve, plan two batteries.',
          after: 'Land with at least a quarter of the battery left. A cold morning shortens every flight.',
        },
      },
      {
        lab: {
          title: 'The preflight checklist',
          at: 0,
          intro: 'Come to the demonstration table. A mapping drone, three batteries and the flight app are laid out. Run the preflight with me.',
          steps: [
            {
              do: 'Check airspace in the app',
              see: 'The field is 4 miles from a small airport, inside controlled airspace. The app requests a LAANC authorization to 200 ft and it is approved in a minute.',
            },
            {
              do: 'Check the weather',
              ask: 'Wind is 18 mph, gusting 28. The drone’s rated limit is about 22 mph. What do you do?',
              replies: ['Fly lower and hope', 'Wait or reschedule; the gusts are over its limit', 'Fly faster to beat the wind'],
              right: 1,
              why: 'Gusts over the drone’s limit risk losing it and blur the images. A good operator reschedules and tells the client why.',
            },
            {
              do: 'Inspect props, camera and batteries',
              see: 'One propeller has a nick at its tip. You swap it. Batteries read 100, 100 and 97 percent and are warm to the touch, not hot.',
            },
            {
              do: 'Take a reflectance panel photo before takeoff',
              see: 'You photograph the gray calibration panel. The software uses it to correct for today’s light, so NDVI from different days compares fairly.',
            },
          ],
          record: 'In your own words: list your preflight steps in order, as a checklist you would tape inside the case.',
          after: 'Pilots of every size of aircraft use checklists, because memory fails on busy mornings.',
        },
      },
      { say: 'After the flight, the software stitches the map and makes NDVI. You mark the three palest areas and walk them with the agronomist.' },
      {
        say: 'Your report is short. She has twenty fields to visit this week.',
        board: {
          title: 'The report to the agronomist',
          lines: [
            'The map, with date, time and altitude',
            'Three spots to walk, with GPS points and photos',
            'What the image shows: less green, not the cause',
            'Limits: one date, a little wind, edges unstitched',
          ],
        },
      },
      { say: 'Ethics: the images belong to your client. Do not post them. Stay over her land, and if neighbors ask, tell them who you are and why you fly.' },
      {
        check: {
          ask: 'The NDVI map shows pale patches. What should your report say about the cause?',
          replies: ['That it is nitrogen deficiency', 'Where the patches are; the cause needs a walk and a soil or tissue test', 'That the seed was bad', 'Nothing; send the map only'],
          right: 1,
          why: 'Pale can be nitrogen, water, disease, compaction or a sensor problem. The agronomist diagnoses on the ground. You deliver where, plainly and with the limits.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a drone scouting job legal, safe and useful to the client?',
          look: ['Part 107', 'airspace', 'overlap', 'weather', 'report'],
          model: 'Legal: a Part 107 certificate, a registered drone with Remote ID, and airspace authorization if needed. Safe: a preflight checklist, wind within limits, nobody underneath. Useful: enough overlap for a clean map and a short report with spots to walk.',
        },
      },
      { pause: PAUSE },
      { say: 'Many operators start with a Part 107 certificate and scouting work, then add GIS skills. The certificate is a few weeks of study.' },
      { say: 'Next time you write a nitrogen prescription for a client, with the rules and ethics that come with fertilizer.' },
    ],
    recap: [
      'Paid U.S. flights need a Part 107 certificate, a registered drone with Remote ID, under 400 ft, line of sight, airspace approval.',
      'Line spacing = footprint × (1 − side overlap): 120 m at 70% is 36 m. Plan battery time with a reserve.',
      'Run a preflight checklist: airspace, wind, props, batteries, and a reflectance panel photo.',
      'Report where, not why: the map, spots to walk and the limits. The images belong to the client.',
    ],
    words: [
      { term: 'Part 107', means: 'the FAA rule for small drones flown for work or business in the U.S.' },
      { term: 'Remote ID', means: 'a drone’s broadcast of its identity and location, required in the U.S.' },
      { term: 'LAANC', means: 'the FAA system that gives fast authorization to fly in controlled airspace' },
      { term: 'orthomosaic', means: 'one map stitched from many overlapping photos, corrected to true scale' },
      { term: 'side overlap', means: 'how much each flight line’s photos overlap the next line’s' },
      { term: 'reflectance panel', means: 'a gray target photographed before a flight to correct for the day’s light' },
    ],
    homework: {
      deed: 'Plan a mapping flight on paper for a real field near you',
      how: 'Find a field on a free online map and measure its length and width with the map’s ruler tool. Assume a 120 m photo footprint and 70% side overlap. Work out the line spacing, the number of lines, the total distance and the flying time at 8 m/s. Check the airspace there on the FAA’s drone maps. Write it on one page. Do not fly unless you hold the right certificate.',
      link: 'https://www.faa.gov/uas',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agen301-11',
    title: 'On the job: a nitrogen prescription for a client',
    minutes: 14,
    goals: [
      'Build a nitrogen rate from a regional tool and real credits',
      'Turn pounds of nitrogen into gallons of UAN per acre',
      'Deliver a prescription file that is checked, honest and legal',
    ],
    steps: [
      {
        say: 'A client farms 80 acres of corn after soybeans. He spread dairy manure last fall and wants variable-rate nitrogen side-dressed in June.',
        board: {
          title: 'AGEN 301 · Lesson 11: An N prescription',
          lines: [
            'The rate: a regional tool, then credits',
            'The product: UAN, in gallons per acre',
            'The zones: where to put more and less',
            'The file and the note to the client',
          ],
        },
      },
      {
        say: 'Fertilizer work follows the 4Rs, used by agronomists across the U.S. and Canada. Every recommendation should answer all four.',
        board: {
          title: 'The 4Rs of nutrient stewardship',
          lines: [
            'Right source: which product',
            'Right rate: how much',
            'Right time: when the crop needs it',
            'Right place: where the roots can reach it',
          ],
        },
      },
      { say: 'For the rate, many Corn Belt states use the free Corn Nitrogen Rate Calculator. It gives the most profitable rate from local trials and prices.' },
      { say: 'Careful: the calculator already counts the soybean crop before, by asking the rotation. Subtracting a soybean credit again counts it twice.' },
      {
        say: 'Manure is a real credit, but only from a lab analysis of that manure and the rate spread. Guessing is how fields get too much.',
        board: {
          title: 'From the rate to UAN, worked',
          lines: [
            'Calculator rate: 150 lb N/ac (corn after soybeans)',
            'Manure credit from the analysis: 40 lb N/ac',
            'Still needed: 150 − 40 = 110 lb N/ac',
            'UAN-32 holds about 3.54 lb N per gallon',
            '110 ÷ 3.54 = 31.1 gal/ac',
          ],
        },
      },
      {
        solve: {
          title: 'Gallons of UAN per acre',
          prompt: 'In a productive zone the calculator rate is 160 lb N/ac, and the manure credit is 40 lb N/ac. UAN-32 holds about 3.54 lb of nitrogen per gallon. How many gallons per acre of UAN-32 go on that zone?',
          answer: 33.9,
          tolerance: 0.2,
          unit: 'gallons per acre',
          hints: [
            'Nitrogen still needed: 160 − 40.',
            '120 lb N ÷ 3.54 lb N per gallon.',
          ],
          solution: 'Needed = 160 − 40 = 120 lb N/ac. 120 ÷ 3.54 = 33.9 gal/ac of UAN-32.',
          after: 'Write the units on everything: gallons of product, not pounds of N. That one slip ruins prescriptions.',
        },
      },
      { say: 'Zones for nitrogen: sandy, droughty ground often needs less or a split application, and wet spots lose nitrogen. Use the zones you trust.' },
      {
        solve: {
          title: 'Load the side-dress rig',
          prompt: 'The 80 acres split into two zones: 30 acres at 30 gal/ac of UAN-32 and 50 acres at 38 gal/ac. How many gallons must the rig carry for the whole field?',
          answer: 2800,
          tolerance: 5,
          unit: 'gallons',
          hints: [
            'Zone gallons: acres × rate. 30 × 30 = 900.',
            '50 × 38 = 1,900. Add them.',
          ],
          solution: 'Zone A = 30 × 30 = 900 gal. Zone B = 50 × 38 = 1,900 gal. Total = 2,800 gal. Order a little extra for the lines and the rinse.',
          after: 'Then check the total against the bill when the job is done, as you learned in Lesson 8.',
        },
      },
      {
        check: {
          ask: 'The rate calculator was set for corn after soybeans. A coworker also subtracts a 40 lb soybean credit. What is wrong?',
          replies: ['Nothing; credits always add up', 'The soybean effect is counted twice, so the corn may run short', 'Soybeans take nitrogen away', 'Credits only apply to wheat'],
          right: 1,
          why: 'The rotation is already in the calculator’s rate. Subtracting it again shorts the crop. Know what each tool already includes before you adjust it.',
        },
      },
      {
        say: 'Now the professional side. Your name goes on this, and fertilizer has rules and consequences.',
        board: {
          title: 'Standards and ethics',
          lines: [
            'Follow the state’s nutrient rules and any manure plan',
            'Many agronomists hold the CCA credential',
            'Some states license pesticide advisers: check yours',
            'If you sell the product, say so to the client',
            'Recommend what pays, not what sells',
          ],
        },
      },
      { say: 'Extra nitrogen the crop cannot use washes down as nitrate into wells and streams. The most profitable rate is usually also the gentler one.' },
      {
        lab: {
          title: 'Loading the prescription on the display',
          at: 0,
          intro: 'Come to the demonstration table. The tablet runs the same software as the side-dress rig’s display. Load the file and dry-run it.',
          steps: [
            {
              do: 'Import the file and read the product setup',
              ask: 'The file rates read 30 and 38, and the display’s product is set to "lb/ac". What do you do?',
              replies: ['Run it; units do not matter', 'Change the product to UAN-32 in gal/ac to match the file', 'Divide every rate by 3.54'],
              right: 1,
              why: 'The display must know the rate is gallons of UAN-32. Read as pounds of product, the rig would put on about a tenth of the nitrogen planned.',
            },
            {
              do: 'Set the default rate',
              see: 'You set 35 gal/ac, the field average (2,800 ÷ 80), for outside the zones or if the file is lost.',
            },
            {
              do: 'Dry-run the field in simulation',
              see: 'The icon crosses from zone A to zone B and the target rate steps from 30 to 38 gal/ac. The coverage total reads 2,800 gallons.',
            },
            {
              do: 'Export a PDF map for the client',
              see: 'One page: the zones in color, the rates, the total, the date and the product. You attach it to your note.',
            },
          ],
          record: 'In your own words: what could have gone wrong at the display if you had not checked the units?',
          after: 'A dry run takes two minutes and catches most mistakes before any nitrogen leaves the tank.',
        },
      },
      { say: 'Send the client a short note: the rates, the total gallons, the credits you used and why, and what you would check in July.' },
      {
        check: {
          ask: 'The display shows the product set to lb/ac while the file is in gallons of UAN-32. What happens if you run it?',
          replies: ['It applies far less nitrogen than planned', 'Exactly the planned nitrogen', 'Far too much water only', 'The rig refuses to start'],
          right: 0,
          why: '34 lb of UAN-32 holds about 11 lb of N; 34 gallons hold about 120 lb. Units must match, or the crop runs badly short.',
        },
      },
      { say: 'Later, check the result: in-season tissue tests or a late-season stalk nitrate test show whether the rate was short, right or high.' },
      {
        note: {
          prompt: 'Write the four things your note to the client must say about this prescription.',
          example: 'The rate in each zone and the total gallons. The manure credit and the analysis it came from. Why the zones differ. What to check later, such as a stalk nitrate test at harvest.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a copy of the file, the note and the analysis in the client’s folder. Next year’s plan starts from this year’s record.' },
      { say: 'Next time: a farm manager asks whether a new technology is worth buying. You give her a recommendation she can act on.' },
    ],
    recap: [
      'Follow the 4Rs. Start from a regional rate tool, subtract only real credits, and never count the rotation twice.',
      'UAN-32 is about 3.54 lb N a gallon: gallons = lb N needed ÷ 3.54. 120 lb N is 33.9 gal/ac.',
      'Check the display’s product and units, set a default rate and dry-run before applying.',
      'Follow state nutrient rules, disclose if you sell the product, and recommend what pays.',
    ],
    words: [
      { term: '4Rs', means: 'right source, rate, time and place: the standard for fertilizer decisions' },
      { term: 'UAN', means: 'urea ammonium nitrate, a liquid nitrogen fertilizer; UAN-32 is 32% N' },
      { term: 'side-dress', means: 'applying fertilizer beside the rows after the crop is up' },
      { term: 'manure credit', means: 'the nitrogen manure will supply, worked out from a lab analysis' },
      { term: 'CCA', means: 'Certified Crop Adviser, a professional credential for agronomists' },
      { term: 'nitrate leaching', means: 'nitrogen washing down through the soil into groundwater' },
    ],
    homework: {
      deed: 'Run the free Corn Nitrogen Rate Calculator for one state and write it up',
      how: 'Open the Corn Nitrogen Rate Calculator from Iowa State University. Pick a state, corn after soybeans, and today’s prices for nitrogen and corn. Write down the most profitable rate and the range. Then convert the rate to gallons per acre of UAN-32 (÷ 3.54). Write three sentences as if to a client, including one thing you would still check in the field.',
      link: 'https://cnrc.agron.iastate.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agen301-12',
    title: 'On the job: a buy-or-wait recommendation',
    minutes: 13,
    goals: [
      'Build a partial budget for a real purchase from a farm’s own records',
      'Test how the answer changes when an assumption changes',
      'Write a short recommendation a manager can act on',
    ],
    steps: [
      {
        say: 'A farm manager runs 1,200 acres of corn. A dealer quotes $28,000 for row-by-row shutoff on her 24-row planter. She asks you: buy now or wait?',
        board: {
          title: 'AGEN 301 · Lesson 12: Buy or wait?',
          lines: [
            'Her numbers, not the brochure’s',
            'A partial budget and a payback',
            'What if the assumptions are wrong?',
            'One page with a clear recommendation',
          ],
        },
      },
      {
        say: 'Get the numbers from her own records first. Most of them are already in the display and the books.',
        board: {
          title: 'The numbers to gather',
          lines: [
            'Overlap now: the display’s coverage report',
            'Seed cost per acre from last year’s invoices',
            'Acres planted each year',
            'The quote, the expected life and any fees',
          ],
        },
      },
      { say: 'Her coverage report shows 4 percent of the acres double-planted, in point rows and around waterways. Seed cost was $120 an acre.' },
      {
        say: 'Here is the partial budget. Count only what she can measure.',
        board: {
          title: 'The partial budget, worked',
          lines: [
            'Reduced cost: 4% × $120 × 1,200 ac = $5,760 a year',
            'Added cost: $28,000 ÷ 10 years = $2,800 a year',
            'Net: $5,760 − $2,800 = $2,960 a year',
            'Payback: $28,000 ÷ $5,760 = about 4.9 years',
          ],
        },
      },
      {
        solve: {
          title: 'Payback on the shutoff',
          prompt: 'Row shutoff costs $28,000. It saves 4% of seed on 1,200 acres at $120 an acre of seed. How many years of savings repay the price? Use payback = price ÷ yearly savings.',
          answer: 4.86,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Yearly savings = 0.04 × 120 × 1,200.',
            'That is $5,760. Then $28,000 ÷ $5,760.',
          ],
          solution: 'Savings = 0.04 × 120 × 1,200 = $5,760 a year. Payback = 28,000 ÷ 5,760 = 4.86 years.',
          after: 'Within the machine’s life, so it pays on her numbers. Now test them.',
        },
      },
      { say: 'Double-planted strips often yield less too, from crowding. Some studies find it. Leave it out unless her own yield maps show it.' },
      {
        say: 'A good adviser asks: what if I am wrong? Change one number at a time and watch the answer. This is a sensitivity check.',
        board: {
          title: 'Sensitivity: what if the overlap differs?',
          lines: [
            'Overlap 2%: savings $2,880, payback 9.7 years',
            'Overlap 4%: savings $5,760, payback 4.9 years',
            'Overlap 6%: savings $8,640, payback 3.2 years',
            'The decision turns on the overlap: measure it well',
          ],
        },
      },
      {
        check: {
          ask: 'At 2% overlap the payback is 9.7 years, close to the 10-year life. What does that tell the manager?',
          replies: ['Buy it; any payback is good', 'The case is weak unless the overlap is truly near 4% or more', 'The dealer is lying', 'Seed prices do not matter'],
          right: 1,
          why: 'If the real overlap is low, the gear barely pays before it wears out. The answer depends on the measured overlap, so check the coverage report before deciding.',
        },
      },
      { say: 'She asks about used units and a cheaper shutoff that works in sections of four rows. Price both. Options are part of a good answer.' },
      {
        say: 'Ethics. If the dealer pays you a commission, tell her. Give her the range, not only the best case, and say which numbers are guesses.',
        board: {
          title: 'The recommendation email',
          lines: [
            'First line: your recommendation',
            'The key numbers: savings, cost, payback',
            'The assumption that matters most, and its range',
            'Options: used, cheaper, or wait a year',
            'The next step, and your spreadsheet attached',
          ],
        },
      },
      { say: 'Attach the spreadsheet so she can change a number herself. A manager trusts what she can check.' },
      {
        code: {
          title: 'Write the recommendation',
          kind: 'write',
          prompt: 'Write a short email to the farm manager. Put your recommendation in the first sentence. Give the yearly savings and the payback, the assumption that matters most, and a next step.',
          starter: '',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'At least three paragraphs', paragraphs: [3, null] },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest)', flags: 'i' },
            { name: 'Gives the payback', uses: 'payback|pays? (for itself|back)', flags: 'i' },
            { name: 'Names the overlap assumption', uses: 'overlap', flags: 'i' },
            { name: 'Gives at least three numbers', count: '\\d[\\d,.]*', min: 3 },
          ],
          hints: [
            'Open with one sentence: I recommend buying the row shutoff, provided the overlap really is about 4 percent.',
            'Then the numbers: about $5,760 a year saved on seed, $28,000 cost, payback near 4.9 years.',
            'Then the risk: at 2 percent overlap payback is 9.7 years. End with a next step: check the coverage report from two seasons.',
          ],
          solution: 'Hi Karen,\n\nI recommend buying the row shutoff, provided your overlap really is near 4 percent.\n\nAt 4 percent overlap on 1,200 acres and $120 an acre of seed, it saves about $5,760 a year. At $28,000, payback is about 4.9 years, well inside a 10-year life.\n\nThe overlap is the number that matters. At 2 percent, payback stretches to 9.7 years. Next step: let us pull the coverage reports from the last two seasons to confirm it. My spreadsheet is attached.\n\nBest,\nSam',
          review: 'A good recommendation leads with the decision, gives savings and payback, names the key assumption and its range, and ends with a next step. It is short and honest.',
          after: 'Short, honest and checkable. A manager can say yes or no to that in two minutes.',
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the manager?',
          replies: ['Precision agriculture is a growing field with many benefits.', 'I recommend buying, if your overlap is near 4%; it pays back in about 5 years.', 'Please see the attached files.', 'Here is everything I found.'],
          right: 1,
          why: 'Busy readers want the answer first, with the condition it depends on. The other lines make her dig for it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why run a sensitivity check before recommending a purchase?',
          look: ['assumption', 'range', 'payback', 'measure', 'risk'],
          model: 'The answer rests on numbers that might be wrong, like the overlap. Changing each one shows which assumption decides the answer, so the manager knows what to measure and how much risk she is taking.',
        },
      },
      { pause: PAUSE },
      { say: 'Whatever she decides, write it down with the numbers. In two years you can check whether the savings came true.' },
      { say: 'Your job is to make the decision clear, not to make it for her. She knows things about her farm you do not.' },
      { say: 'That ends On the Job. Next unit is yours: a precision map of a real plot, carried from plan to finished report.' },
    ],
    recap: [
      'Build the partial budget from the farm’s own records: coverage report, invoices, acres, the quote.',
      'Payback = price ÷ yearly savings: $28,000 ÷ $5,760 is about 4.9 years.',
      'Run a sensitivity check on the key assumption; at 2% overlap payback is 9.7 years.',
      'Recommend in the first line, give the range and the options, disclose any commission, attach the sheet.',
    ],
    words: [
      { term: 'row shutoff', means: 'clutches that stop single planter rows over ground already planted' },
      { term: 'coverage report', means: 'the display’s summary of acres covered once, twice or missed' },
      { term: 'sensitivity check', means: 'changing one assumption at a time to see how the answer moves' },
      { term: 'point rows', means: 'short rows that end at an angle against a field edge or waterway' },
      { term: 'conflict of interest', means: 'gaining from a choice you advise on, which must be disclosed' },
    ],
    homework: {
      deed: 'Write a one-page buy-or-wait note for something you might buy',
      how: 'Pick something you are thinking of buying that should save money: a water bottle instead of bought drinks, a bus pass, a better phone plan. In a spreadsheet work out the yearly savings, the cost and the payback. Change your key assumption up and down and note the payback each way. Write a short email to yourself with your recommendation in the first line.',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agen301-13',
    title: 'Your project: plan a precision map of a real plot',
    minutes: 13,
    goals: [
      'Choose a real plot you may legally and safely study',
      'Set a question and a measurable success target',
      'Work out how many satellite pixels cover your plot',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four sittings you will make a precision map of one real plot: zones from free imagery, checked on the ground.',
        board: {
          title: 'AGEN 301 · Lesson 13: Plan the project',
          lines: [
            'The project: a zone map of one real plot',
            'Imagery from free satellites, checked on foot',
            'Sittings: plan, collect, check and improve, show',
            'You end with a one-page map report',
          ],
        },
      },
      { say: 'Pick a plot you can visit twice in the next two weeks: a family or neighbor’s field, a school farm, a community garden, a park lawn or a big yard.' },
      {
        say: 'Permission comes first. Never walk onto land without it, even to take one photo. A text from the owner saying yes is enough.',
        board: {
          title: 'Permission and safety',
          lines: [
            'Written permission from the owner or manager',
            'Walk field edges and lanes, not through growing crop',
            'Stay clear of machines, animals and sprayed fields',
            'Sun, water, ticks: dress for it; tell someone where',
            'No drone unless you hold the right certificate',
          ],
        },
      },
      { say: 'Now the question. Keep it to one: which parts of this plot grow best, and is there a reason I can see on the ground?' },
      {
        say: 'Set success in numbers, so you can tell at the end whether it worked.',
        board: {
          title: 'A success target',
          lines: [
            'A map with 2 to 4 zones that show on 2 of 3 dates',
            'At least 3 ground-truth points in each zone',
            '70% or more of the points agree with the map',
            'One recommendation, with its limits stated',
          ],
        },
      },
      { say: 'Your data, all free: Sentinel-2 imagery in the Copernicus Browser, the USDA’s Web Soil Survey, and a GPS app on your phone.' },
      { say: 'Sentinel-2 pixels are 10 meters on a side. That decides how big a plot you need. Too small, and the whole plot is a handful of pixels.' },
      {
        say: 'Count the pixels before you commit. Here is a worked example.',
        board: {
          title: 'How many pixels?',
          lines: [
            'One pixel: 10 m × 10 m = 100 m²',
            'One acre is about 4,047 m²: about 40 pixels',
            'Worked: 3 acres × 4,047 ÷ 100 = 121 pixels',
            'Aim for 2 acres or more: 80 pixels and up',
          ],
        },
      },
      {
        solve: {
          title: 'Pixels in your plot',
          prompt: 'Your plot is 5 acres. One acre is 4,047 m², and one Sentinel-2 pixel is 10 m × 10 m. About how many pixels cover the plot? Give a whole number.',
          answer: 202,
          tolerance: 1,
          unit: 'pixels',
          hints: [
            'Square meters first: 5 × 4,047.',
            '20,235 m² ÷ 100 m² per pixel.',
          ],
          solution: 'Area = 5 × 4,047 = 20,235 m². Pixels = 20,235 ÷ 100 = 202. Edge pixels mix in the road and fence, so about 150 are clean.',
          after: 'Enough to see zones. A quarter-acre yard would be ten pixels, too few for this method.',
        },
      },
      { say: 'Plot too small? Then swap the satellite for your phone: photos from the same spots on two dates, and a grid of points you walk.' },
      {
        say: 'Put the plan on one page now. You will fill it in as you go.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Plot: name, owner’s OK, area, crop or cover, a sketch',
            'Question and success target',
            'Data: three image dates, soil map, GPS app',
            'Points: how many, where, what you record at each',
            'Risks: clouds, no access, a mowed or harvested plot',
          ],
        },
      },
      { say: 'Choose three image dates with no clouds over the plot. For a crop, spread them through the season. For a lawn or pasture, spring, summer and fall.' },
      {
        lab: {
          title: 'Sketching the plot and its boundary',
          at: 0,
          intro: 'Come to the demonstration table. The tablet has a free map open. Practice drawing a plot boundary and checking its area before you do your own.',
          steps: [
            {
              do: 'Trace a field boundary along its fence',
              see: 'The tool reads 5.2 acres. You trace it again more carefully and it reads 5.0. Small wobbles in the line change the area.',
            },
            {
              do: 'Check the area another way',
              ask: 'The field is about 200 m by 100 m. Which area matches the traced one?',
              replies: ['About 2 acres', 'About 5 acres', 'About 20 acres'],
              right: 1,
              why: '200 × 100 = 20,000 m². ÷ 4,047 = 4.9 acres. A quick length-times-width check catches a boundary traced wrong.',
            },
            {
              do: 'Open the plot in the soil survey',
              see: 'Two soil map units cross the plot: a silt loam over most of it and a wetter clay loam in the low northeast corner.',
            },
          ],
          record: 'In your own words: write how you will check your own plot’s area two ways.',
          after: 'Two soils in one plot is a good sign: your zones may have a reason you can name.',
        },
      },
      {
        check: {
          ask: 'Which success target can you actually check at the end?',
          replies: ['Make a good map', '3+ points a zone, 70% agreeing with the map', 'Learn about precision farming', 'Find out everything about the plot'],
          right: 1,
          why: 'A target with a number and a test can be checked. The others are wishes. You will measure agreement in Lesson 15.',
        },
      },
      {
        check: {
          ask: 'You find a perfect field on the map, but you do not know who owns it. What do you do?',
          replies: ['Walk it early when no one is around', 'Study it from the imagery only, or find the owner and ask', 'Climb the fence quickly', 'Fly a drone over it'],
          right: 1,
          why: 'Imagery of any field is public and fine to study. Walking it needs permission. The county’s parcel map or a neighbor can often tell you whom to ask.',
        },
      },
      {
        note: {
          prompt: 'Write your plot, your question and your success target in your own words.',
          example: 'Plot: my uncle’s 5-acre hay field, he said yes by text. Question: which parts grow best, and why? Target: 2–4 zones on 2 of 3 dates, 3+ points a zone, 70% agreement.',
        },
      },
      { pause: PAUSE },
      { say: 'Put four dates on your calendar now, one for each sitting. Next time: you collect the images and walk the plot.' },
    ],
    recap: [
      'Choose a plot you have permission to walk, and keep to edges and lanes, safely.',
      'One question, and a success target in numbers: zones on 2 of 3 dates, 3+ points a zone, 70% agreement.',
      'A 10 m pixel is 100 m²; an acre is about 40 pixels. Plots of 2 acres or more work best.',
      'Write a one-page plan sheet with the plot, data, points and risks.',
    ],
    words: [
      { term: 'Sentinel-2', means: 'a pair of free European satellites that image the land in 10 m pixels every few days' },
      { term: 'pixel', means: 'one square of an image; for Sentinel-2, 10 m on a side' },
      { term: 'ground truth', means: 'what is really on the ground, checked in person' },
      { term: 'soil map unit', means: 'an area on a soil survey map with one named soil type' },
      { term: 'success target', means: 'a measurable goal that tells you whether a project worked' },
    ],
    homework: {
      deed: 'Write the one-page plan sheet for your precision map project',
      how: '1) Choose a plot and get the owner’s OK in writing, a text is fine. 2) Find it in the Copernicus Browser, trace or measure it, and work out its area and pixel count. 3) Look it up in Web Soil Survey and note the soil units. 4) Write your question, success target, data sources and two risks. 5) Put four sitting dates on your calendar. Keep the page.',
      link: 'https://browser.dataspace.copernicus.eu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agen301-14',
    title: 'Your project: collect the images and walk the plot',
    minutes: 14,
    goals: [
      'Pull clear NDVI images of your plot on three dates',
      'Draw two to four zones that hold across the dates',
      'Collect ground-truth points that can be trusted',
    ],
    steps: [
      {
        say: 'Today you do the work: three images, a zone map and a walk with your phone. Have your plan sheet beside you.',
        board: {
          title: 'AGEN 301 · Lesson 14: Collect',
          lines: [
            'Three clear NDVI images of the plot',
            'Zones drawn from what repeats',
            'Points placed inside the zones, not on edges',
            'A walk with notes and photos at each point',
          ],
        },
      },
      { say: 'Open the Copernicus Browser, find your plot and pick Sentinel-2. Set the cloud filter low, then look at each date for clouds or shadows on the plot.' },
      {
        say: 'For each date, follow the same steps so the three can be compared.',
        board: {
          title: 'For each date',
          lines: [
            'True color first: clouds, shadows, mowing, harvest?',
            'Then the NDVI layer, same zoom and the same legend',
            'Screenshot with the date and legend showing',
            'Name it: plot-date-ndvi.png',
          ],
        },
      },
      { say: 'Many tools also report the average NDVI of an area you draw. Write those numbers down. They make your map more than a picture.' },
      {
        say: 'Now the zones. Lay the three images side by side and look for what repeats. A patch pale on one date may be a cloud shadow or a mowing.',
        board: {
          title: 'Drawing zones',
          lines: [
            'A zone must show on at least 2 of the 3 dates',
            'Two to four zones, each many pixels wide',
            'Label them: high, middle, low',
            'Note any reason you can see: soil, low ground, shade',
          ],
        },
      },
      { say: 'Draw the zones on a printout or on the screenshot with any paint app. Exact lines matter less than honest ones.' },
      {
        solve: {
          title: 'The average NDVI of a zone',
          prompt: 'You read the NDVI at four spots in your high zone on one date: 0.62, 0.58, 0.66 and 0.70. What is the zone’s average NDVI?',
          answer: 0.64,
          tolerance: 0.005,
          hints: [
            'Add the four: 0.62 + 0.58 + 0.66 + 0.70.',
            'That is 2.56. Divide by 4.',
          ],
          solution: 'Sum = 0.62 + 0.58 + 0.66 + 0.70 = 2.56. Average = 2.56 ÷ 4 = 0.64.',
          after: 'Do the same for your low zone. The gap between the two averages is a number for your report.',
        },
      },
      { say: 'Now plan the walk. Put at least three points in each zone, spread out, and mark them on your map before you go.' },
      { say: 'Your phone’s GPS is good to about 5 meters under open sky, and a pixel is 10. So keep every point at least 15 meters inside its zone.' },
      {
        lab: {
          title: 'Placing points you can trust',
          at: 0,
          intro: 'Come to the demonstration table. The tablet shows a zone map and your phone’s GPS dot with its accuracy circle. Place the points.',
          steps: [
            {
              do: 'Stand on the line between two zones',
              see: 'The accuracy circle, 5 m in radius, covers both zones. A point here cannot be said to belong to either.',
            },
            {
              do: 'Walk 15 m into the low zone',
              ask: 'The circle now sits wholly inside the low zone. Is this a good point?',
              replies: ['Yes; it can only be in the low zone', 'No; points should always be on edges', 'Only if it is noon'],
              right: 0,
              why: 'With the whole accuracy circle inside one zone, the point belongs to that zone even with GPS error. That is why points go well inside, not on lines.',
            },
            {
              do: 'Record the point',
              see: 'You save the GPS position, take one photo facing north and one of the ground, and note plant height, color and how the soil feels.',
            },
          ],
          record: 'In your own words: why do points go well inside a zone and not on its edge?',
          after: 'Good points are planned before the walk, placed inside zones, and recorded the same way every time.',
        },
      },
      {
        say: 'At each point, record the same things. Same order, same words, every time.',
        board: {
          title: 'At each point',
          lines: [
            'Point number, GPS position, date and time',
            'Two photos: facing north, and the ground',
            'Plant height and color, gaps or weeds',
            'Soil: wet or dry, firm or soft, sandy or sticky',
            'Anything else: shade, a tire rut, standing water',
          ],
        },
      },
      { say: 'Walk only where the owner allowed, along edges and lanes. Do not trample a growing crop to reach a point; move the point instead.' },
      { say: 'Back home, copy the photos and the notes into one folder and back it up. A project lost on a phone is a project that never happened.' },
      {
        check: {
          ask: 'A low patch shows on one date only, and that date’s true color image shows a cloud nearby. What do you do?',
          replies: ['Make it a low zone anyway', 'Leave it out; it is likely a cloud shadow', 'Delete the other two dates', 'Average it with the high zone'],
          right: 1,
          why: 'A zone must repeat on at least two dates. One pale patch beside a cloud is most likely its shadow, not the ground.',
        },
      },
      {
        check: {
          ask: 'A planned point falls in the middle of a growing cornfield with no lane nearby. What is best?',
          replies: ['Push through the corn to reach it', 'Move the point to an edge or lane inside the same zone', 'Skip the whole zone', 'Guess what is there'],
          right: 1,
          why: 'Damaging a crop breaks the owner’s trust and the permission you were given. Moving a point within its zone keeps the sample fair and the crop whole.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did you decide where your zone lines go?',
          look: ['dates', 'repeat', 'NDVI', 'cloud', 'soil'],
          model: 'I compared NDVI on three clear dates and drew a zone only where the same pattern showed on at least two of them. I left out patches near clouds or mowing, and checked the soil map for a reason behind each zone.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check your map against your points, and improve it.' },
    ],
    recap: [
      'Use three cloud-free dates, the same NDVI legend and zoom, and named screenshots.',
      'Draw two to four zones that show on at least 2 of 3 dates; label them and note any visible reason.',
      'Place 3+ points a zone, at least 15 m inside; phone GPS is about 5 m.',
      'Record the same things at every point, keep to edges and lanes, and back up the folder.',
    ],
    words: [
      { term: 'cloud filter', means: 'a setting that hides images with too much cloud cover' },
      { term: 'zone map', means: 'a map of a plot divided into areas that behave alike' },
      { term: 'GPS accuracy', means: 'how far the true position may be from the one the phone reports' },
      { term: 'mixed pixel', means: 'a pixel that covers two kinds of ground, such as a field edge and a road' },
      { term: 'field notes', means: 'the written record of what you saw at each point' },
    ],
    homework: {
      deed: 'Pull three NDVI images, draw zones and walk your ground-truth points',
      how: '1) In the Copernicus Browser save true color and NDVI screenshots of your plot for three clear dates. 2) Draw two to four zones that repeat on at least two dates. 3) Mark at least three points per zone, 15 m inside. 4) With permission, walk to each point, save its GPS position, two photos and your notes. 5) Put everything in one folder and back it up.',
      link: 'https://browser.dataspace.copernicus.eu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agen301-15',
    title: 'Your project: check the map and improve it',
    minutes: 13,
    goals: [
      'Measure how well your zone map agrees with your ground truth',
      'Find the reasons for each disagreement',
      'Make one honest improvement and measure again',
    ],
    steps: [
      {
        say: 'Today you check your own work. A map is only as good as its agreement with the ground, and you have the points to test it.',
        board: {
          title: 'AGEN 301 · Lesson 15: Check and improve',
          lines: [
            'For each point: what the map says, what you saw',
            'Agreement = points that match ÷ all points',
            'Find why the others do not match',
            'Change one thing, then measure again',
          ],
        },
      },
      { say: 'Make a small table. One row per point: its number, the zone the map gives, and what you saw there, judged as high, middle or low.' },
      {
        say: 'Judge what you saw before you look at the map, if you can. Otherwise you will see what the map told you to see.',
        board: {
          title: 'The agreement table',
          lines: [
            'Point · map zone · what you saw · match?',
            '1 · high · tall, dark green · yes',
            '2 · low · thin, yellow, wet soil · yes',
            '3 · middle · tall, dark green · no',
          ],
        },
      },
      { say: 'Count the matches and divide by all the points. That is your agreement, and it is the first number in your report.' },
      {
        solve: {
          title: 'How well does the map agree?',
          prompt: 'You walked 13 points. At 10 of them what you saw matched the map’s zone. What percent agreement is that? Round to one decimal place.',
          answer: 76.9,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Agreement = matches ÷ points.',
            '10 ÷ 13 = 0.769. Multiply by 100.',
          ],
          solution: '10 ÷ 13 = 0.769 = 76.9%. Your target was 70%, so the map passes, with room to improve.',
          after: 'Now look hard at the three that did not match. They teach you more than the ten that did.',
        },
      },
      {
        say: 'Disagreements usually have a reason. Check each one against this list before you change the map.',
        board: {
          title: 'Why a point disagrees',
          lines: [
            'Near an edge: GPS error or a mixed pixel',
            'Date: the image is weeks older than your walk',
            'Something green that is not the crop: weeds, a tree',
            'A cloud shadow or a mowing on one image date',
            'The zone line drawn in the wrong place',
          ],
        },
      },
      { say: 'Do not delete points that disagree to raise your score. That is cheating your own test, and a reader trusts the map less for it.' },
      { say: 'Instead, improve the map for a reason you can state. Change one thing at a time, so you know what made the difference.' },
      {
        say: 'Common improvements, each with a reason behind it.',
        board: {
          title: 'One honest improvement',
          lines: [
            'Move a zone line to follow a soil boundary',
            'Merge a zone too small to matter',
            'Drop an image date spoiled by cloud or mowing',
            'Add a fourth date closer to your walk',
          ],
        },
      },
      { say: 'The soil map is your best friend here. If a zone line runs close to a soil boundary, follow the soil. It is a reason you can defend.' },
      {
        lab: {
          title: 'Points over the map',
          at: 0,
          intro: 'Come to the demonstration table. The tablet shows a student’s zone map with her 13 ground-truth points laid over it. Help her improve it.',
          steps: [
            {
              do: 'Find the three points that disagree',
              see: 'Two sit within 10 m of a zone line. The third is in a "high" zone, but her photo shows a tall hedge row beside it.',
            },
            {
              do: 'Lay the soil map over the zones',
              ask: 'The two edge points fall where the clay loam unit begins, 20 m from her line. What is the best change?',
              replies: ['Move the zone line to follow the soil boundary', 'Delete the two points', 'Add a fifth zone just for them'],
              right: 0,
              why: 'The soil gives a real reason for the line. Moving it to the boundary fixes both points honestly. Deleting points hides the problem.',
            },
            {
              do: 'Recount after the change',
              see: 'With the line moved, 12 of 13 points agree: 92.3%. The hedge point still disagrees; she notes the hedge’s green as the likely cause.',
            },
          ],
          record: 'In your own words: write the one change you will make to your own map, and its reason.',
          after: 'One change, one reason, measured before and after. That is how professionals improve a map.',
        },
      },
      { say: 'Then ask someone to read your map cold: a friend, a parent, the plot’s owner. Where they misread it, your legend or labels need work.' },
      { say: 'Write down the limits too: one season, three dates, 13 points. A map that states its limits is trusted more, not less.' },
      {
        check: {
          ask: 'Your map agrees at 8 of 12 points. Three of the four misses are near zone edges. What is the best first look?',
          replies: ['Delete the edge points', 'Check GPS error, mixed pixels and the soil boundary near those lines', 'Throw out the whole map', 'Add more zones until every point fits'],
          right: 1,
          why: 'Misses clustered at edges point to GPS error, mixed pixels or a line in the wrong place. Each has a fix with a reason. Deleting or over-fitting hides the truth.',
        },
      },
      {
        check: {
          ask: 'Why change only one thing before you measure agreement again?',
          replies: ['So you know which change made the difference', 'Because changes are expensive', 'Software allows one change only', 'To save battery'],
          right: 0,
          why: 'Change two things and the score moves, but you cannot say which helped. One at a time is a fair test, as with the strip trials in Lesson 8.',
        },
      },
      {
        note: {
          prompt: 'Write your agreement before and after your change, and what you changed and why.',
          example: 'Before: 10 of 13, 76.9%. I moved the northeast zone line 20 m to follow the clay loam boundary. After: 12 of 13, 92.3%. The last miss is beside a hedge.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish: a one-page report, a résumé line, and how to talk about it in an interview.' },
    ],
    recap: [
      'Agreement = points that match the map ÷ all points: 10 of 13 is 76.9%.',
      'Find the reason for each miss: edges, dates, weeds or trees, clouds, or a misplaced line.',
      'Never delete points to raise the score; make one change with a reason, then measure again.',
      'Have someone read the map cold to test your legend and labels.',
    ],
    words: [
      { term: 'agreement', means: 'the share of ground-truth points that match the map' },
      { term: 'accuracy assessment', means: 'testing a map against what is really on the ground' },
      { term: 'overfitting', means: 'adjusting a map to fit every point, so it describes noise instead of the plot' },
      { term: 'soil boundary', means: 'the line on a soil map where one soil type gives way to another' },
    ],
    homework: {
      deed: 'Score your zone map against your points, make one change, rescore',
      how: '1) Make a table of your points: the map’s zone and what you saw. 2) Compute the percent agreement. 3) For each miss, write its likely reason. 4) Make ONE change with a reason, such as following a soil boundary or dropping a cloudy date. 5) Recount and write a short paragraph: before, what you changed and why, after.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agen301-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Package your project as a one-page map report',
      'Turn it into a strong résumé line and an interview answer',
      'Name the jobs this skill leads to and what to learn next',
    ],
    steps: [
      {
        say: 'Now you finish. Today you turn the map into a one-page report, a résumé line and a story you can tell in two minutes.',
        board: {
          title: 'AGEN 301 · Lesson 16: Show your work',
          lines: [
            'One page: question, method, map, results, next step',
            'A real map: title, date, legend, north, scale, credit',
            'A résumé line and an interview answer',
            'Where this leads and what to learn next',
          ],
        },
      },
      { say: 'The report answers your question in the first lines: which parts of the plot grow best, how sure you are, and why you think so.' },
      {
        say: 'Keep it to one page. A reader should find your answer in ten seconds.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, your name, date and the plot (with the owner’s OK)',
            'Question and method: three dates, NDVI, 13 points',
            'The map with its zones',
            'Results: zone NDVI averages, agreement before and after',
            'Recommendation and its limits',
          ],
        },
      },
      { say: 'Put numbers where words would be vague. Say agreement rose from 76.9 to 92.3 percent, not that the map got better.' },
      {
        say: 'A map has its own rules. Without these, a reader cannot use it.',
        board: {
          title: 'Every map needs',
          lines: [
            'A title and the image dates',
            'A legend for the zone colors',
            'A north arrow and a scale bar',
            'The data credit: contains modified Copernicus data',
          ],
        },
      },
      { say: 'Credit the data. Copernicus asks for a line such as "Contains modified Copernicus Sentinel data" and the year. The soil map is USDA NRCS.' },
      { say: 'Share it privately with the owner first. Do not post a map that shows where someone’s farm is, or its yields, without their say-so.' },
      {
        solve: {
          title: 'How much of the plot is low?',
          prompt: 'Your 5-acre plot has a low zone of 1.2 acres. What percent of the plot is in the low zone?',
          answer: 24,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Share = low zone ÷ whole plot.',
            '1.2 ÷ 5 = 0.24. Multiply by 100.',
          ],
          solution: '1.2 ÷ 5 = 0.24 = 24%. A quarter of the plot behaves differently: a number an owner will care about.',
          after: 'Use your own real numbers on your page. This one is only the example.',
        },
      },
      {
        say: 'Now the résumé line. Start with a verb, say what you made, and end with a number and a result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb: mapped, analyzed, built, validated',
            'What: a zone map of a 5-acre field from satellite NDVI',
            'Number and result: 13 points, 92% agreement',
            'Weak: Helped with a farm map',
          ],
        },
      },
      { say: 'Claim only what you did and can explain. If an interviewer asks how you got 92 percent, walk through your agreement table.' },
      {
        say: 'Interviews love a story in four beats. Say yours out loud once before you need it.',
        board: {
          title: 'An interview answer, four beats',
          lines: [
            'Situation: a field that grew unevenly',
            'Task: find the zones and test them on the ground',
            'Action: three NDVI dates, a soil map, 13 GPS points',
            'Result: 77% agreement, then 92% after one honest fix',
          ],
        },
      },
      { say: 'Who does this work? Precision ag specialists at dealers and co-ops, agronomists, drone operators, GIS analysts and farm data managers.' },
      { say: 'What next? Learn QGIS, free mapping software. Study for the Part 107 drone test. Agronomists can aim for the CCA. Next in this hall: AGEN 302.' },
      { say: 'Keep a folder: plan sheet, images, field notes, the agreement table and the report. That folder is a portfolio piece an employer can open.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Worked on a map', 'Mapped a 5-acre field into 3 zones from NDVI; validated at 92% with 13 GPS points', 'Interested in precision farming', 'Responsible for a project'],
          right: 1,
          why: 'It starts with a verb, says what was made and how big, and ends with a measured result. The others say nothing a reader can check.',
        },
      },
      {
        check: {
          ask: 'The owner says you may show the method but not the field’s location. What do you do for your portfolio?',
          replies: ['Post it anyway; imagery is public', 'Remove the place names and coordinates, and say it was used with permission', 'Make up a different field', 'Leave the project off your résumé'],
          right: 1,
          why: 'You can show your skill without revealing what is not yours to share. Keeping a client’s data private is part of the job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell the story of your project in four beats.',
          look: ['situation', 'task', 'action', 'result', 'percent'],
          model: 'A field near me grew unevenly. I wanted to map its zones and test them. I compared three NDVI dates, used the soil map, and walked 13 GPS points. The map agreed at 77 percent, and 92 after I moved one line to follow the soil.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your precision map project. Start with a verb, say what you made and its size, and include a number and a result. Use your own real numbers; for practice you may use the sample: 5 acres, 13 points, 92% agreement.',
          starter: '',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(mapped|analyzed|built|validated|created|designed|measured|produced)\\b', flags: 'i' },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Is about the map or imagery', uses: 'map|NDVI|satellite|zone', flags: 'i' },
            { name: 'Avoids weak phrases like helped or worked on', lacks: '\\b(helped|responsible for|worked on|assisted)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Mapped, Analyzed or Validated.',
            'Say what you made and its size: a 3-zone map of a 5-acre field from satellite NDVI.',
            'End with a number and a result: validated with 13 GPS points at 92% agreement.',
          ],
          solution: 'Mapped a 5-acre field into 3 management zones from Sentinel-2 NDVI and the soil survey, validated with 13 GPS ground-truth points at 92% agreement.',
          review: 'A good bullet starts with a strong verb, states the size of the work, and ends with a measured result. It must be honest and defensible with his own agreement table.',
          after: 'That line is real because the work was real. Put it on your résumé.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of AGEN 301. You can steer by satellite, clean data, build and check a prescription, and prove a map on the ground. Well done.' },
    ],
    recap: [
      'One page: question, method, map, results with numbers, and a recommendation with its limits.',
      'Every map needs a title, dates, a legend, north, a scale and the data credit; share only with the owner’s OK.',
      'A résumé bullet: a verb, what and how big, a measured result. Tell it in four beats.',
      'Next: QGIS, the Part 107 test, the CCA path, and AGEN 302.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of finished work an employer can look at' },
      { term: 'legend', means: 'the key that explains a map’s colors and symbols' },
      { term: 'attribution', means: 'the credit line naming where a map’s data came from' },
      { term: 'QGIS', means: 'free, open-source software for making and analyzing maps' },
      { term: 'GIS analyst', means: 'a person who builds and studies maps and spatial data for a living' },
    ],
    homework: {
      deed: 'Finish your one-page map report and send it to the plot’s owner',
      how: '1) Lay out one page: title, question, method, the map with its legend, north arrow, scale and data credit, your zone averages and agreement before and after, and one recommendation with its limits. 2) Write your résumé bullet. 3) Say your four-beat story aloud once. 4) Send the report to the owner with a thank-you. 5) Save the folder as a portfolio piece, with private details removed.',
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
  {
    ask: 'An auto-steer antenna is 3.0 m up. The tractor rolls 6° on a side slope (sin 6° = 0.1045). With no terrain compensation, about how far off the line does it read?',
    replies: ['12.3 in', '3.7 in', '30 in', '0.3 in'],
    right: 0,
    why: '3.0 × 0.1045 = 0.314 m, × 39.37 = 12.3 in. The error is antenna height times the sine of the roll, and it flips on the way back.',
  },
  {
    ask: 'A load of corn weighs 10,000 lb at 25% moisture. Corrected to 15.5% moisture at 56 lb a bushel, about how many bushels is it?',
    replies: ['178.6 bu', '158.5 bu', '133.9 bu', '150.0 bu'],
    right: 1,
    why: '10,000 × 75 ÷ 84.5 = 8,876 lb of dry-basis corn, ÷ 56 = 158.5 bu. Dividing the wet weight by 56 gives 178.6, which counts the water as corn.',
  },
  {
    ask: 'Which layout gives a fair on-farm test of a new seeding rate?',
    replies: ['The new rate on the east half, the old on the west', 'One treated strip beside one check strip', 'Treated and check strips in four pairs, in random order, across the field', 'The new rate on the best soil only'],
    right: 2,
    why: 'Paired strips repeated across the field put both rates on the same mix of ground, so chance and soil even out. Halves and single pairs mix the rate up with the soil.',
  },
  {
    ask: 'A nozzle flows 0.40 GPM. The sprayer runs at 6 mph with nozzles 30 inches apart. Using GPA = 5,940 × GPM ÷ (MPH × spacing), what is the rate?',
    replies: ['19.8 GPA', '8.8 GPA', '39.6 GPA', '13.2 GPA'],
    right: 3,
    why: '5,940 × 0.40 = 2,376. 6 × 30 = 180. 2,376 ÷ 180 = 13.2 gallons per acre.',
  },
  {
    ask: 'A farmer’s status screen shows RTK float in one field, with correction age jumping to 45 seconds. What is the most likely cause?',
    replies: ['A wrong implement width', 'A dirty cab windshield', 'Low tire pressure', 'Corrections arriving too late to hold a fix, often from weak cell signal'],
    right: 3,
    why: 'A fix needs fresh corrections. Old ones in one field point to coverage there. A wrong width would show as a steady gap on every pass, in every field.',
  },
  {
    ask: 'In the U.S., what does a paid drone mapping flight over a client’s field require?',
    replies: ['Nothing, if it stays under 400 ft', 'Only a state pesticide license', 'A Part 107 remote pilot certificate and a registered drone with Remote ID', 'A private pilot license for airplanes'],
    right: 2,
    why: 'Flying for business falls under Part 107: a remote pilot certificate, registration and Remote ID, under 400 ft and in line of sight. Spraying adds Part 137 and a pesticide license.',
  },
  {
    ask: 'Each drone photo covers a strip 90 m wide on the ground. For 75% side overlap, how far apart should the flight lines be?',
    replies: ['67.5 m', '22.5 m', '90 m', '15 m'],
    right: 1,
    why: 'Spacing = footprint × (1 − side overlap) = 90 × 0.25 = 22.5 m. Multiplying by 0.75 gives 67.5, which leaves far too little overlap.',
  },
  {
    ask: 'A zone needs 140 lb N/ac, and a manure analysis credits 35 lb N/ac. UAN-32 holds about 3.54 lb N a gallon. How many gallons per acre?',
    replies: ['29.7 gal/ac', '39.5 gal/ac', '105 gal/ac', '32.8 gal/ac'],
    right: 0,
    why: '140 − 35 = 105 lb N still needed. 105 ÷ 3.54 = 29.7 gal/ac. Forgetting the credit gives 39.5; 105 is pounds of N, not gallons.',
  },
  {
    ask: 'You advise a farm on a purchase, and the dealer pays you a commission on that product. What should you do?',
    replies: ['Say nothing; commissions are normal', 'Refuse to give any numbers at all', 'Tell the client about the commission and give the full range of outcomes', 'Recommend only the cheapest product'],
    right: 2,
    why: 'A conflict of interest must be disclosed. With it in the open and the honest range of savings, the client can weigh your advice fairly.',
  },
  {
    ask: 'Your zone map agrees with 9 of 12 ground-truth points (75%). Which next step is honest?',
    replies: ['Delete the 3 points that disagree', 'Find a reason for each miss, make one change, then recount', 'Add zones until all 12 points fit', 'Report it as 100% since most points agree'],
    right: 1,
    why: 'Each miss has a cause: an edge, a date, a tree, a misplaced line. One change with a reason, measured again, improves the map. Deleting or over-fitting only hides the truth.',
  },
];
