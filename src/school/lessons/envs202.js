// ENVS 202 — Field Methods & GIS. Professor Bram Haverkamp, the Compass Room
// (the Hall of Natural Sciences). Planning a sampling design, measuring water,
// soil and air in the field, mapping with GIS (layers and coordinates), and
// analyzing and presenting spatial data. Stations: 0 the demonstration table
// (the wall maps: layers and a wrong sign), 1 the stream table (where to sample
// below a pipe), 2 the sample shelf (Marisol: soil by feel, a label that says
// too little). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'envs202-1',
    title: 'Planning a sampling design',
    minutes: 13,
    goals: [
      'Turn a vague worry into a question that data can answer',
      'Choose between random, systematic and stratified sampling',
      'Estimate how much a bigger sample tightens your answer',
    ],
    steps: [
      {
        say: "Welcome to the Compass Room. I'm Professor Haverkamp. Boots by the door are for borrowing. Today we plan the work before anyone gets muddy.",
        board: {
          title: 'ENVS 202 · Lesson 1: Planning a sampling design',
          lines: [
            'Start with a question that data can answer',
            'Population, sample and sampling unit',
            'Random, systematic and stratified designs',
            'How many samples, and the checks built in',
          ],
        },
      },
      { say: 'I counted salmon for years. Nobody can count every fish in a river. You count some, carefully, and say what that tells you about all of them.' },
      { say: "That is all sampling is. It's also where most field projects go wrong, long before any instrument touches the water." },
      { say: "Begin with the question. 'Is the creek okay?' is a worry. 'Is the creek warmer below the parking lot than above it, in July?' is a question." },
      {
        say: 'A good question names what you measure, where, when, and what you compare it with. Then you can tell if your plan would answer it.',
        board: {
          title: 'From worry to question',
          lines: [
            'Worry: "Is the creek okay?"',
            'Question: Is July water temperature higher just below',
            'the parking lot outfall than 200 m above it?',
            'Names: the measure, the place, the time, the comparison',
          ],
        },
      },
      {
        say: 'Now the vocabulary. The population is everything you want to know about. The sample is the part you actually measure.',
        board: {
          title: 'Population and sample',
          lines: [
            'Population: all the water in a reach, all the soil in a field',
            'Sampling unit: one piece you could measure (a 1 m² plot)',
            'Sample: the units you really measure',
            'Goal: a sample that stands in fairly for the population',
          ],
        },
      },
      { say: 'Fairly is the key word. The enemy is bias: a sample that leans one way. The easiest spots to reach are rarely typical of the whole.' },
      {
        check: {
          ask: 'A student samples a pond only where the shore is a short walk from the parking lot. The pond is large and has a marshy far side. What is the problem?',
          replies: [
            'Nothing, as long as the instruments are calibrated',
            'The sample is biased toward the easy shore, so it may not represent the pond',
            'The sample is too large',
          ],
          right: 1,
          why: 'Calibration fixes instrument error, not where you chose to stand. Convenient spots are often unlike the rest of the pond, so the average could be off in a way more samples will not cure.',
        },
      },
      {
        say: 'The fix for bias is chance. In simple random sampling every unit has an equal chance, and a random number picks it, not your eye.',
        board: {
          title: 'Three common designs',
          lines: [
            'Simple random: equal chance for each unit, picked by software',
            'Systematic: a regular grid, every 20 m, with a random start',
            'Stratified random: split into similar zones, then sample each',
            'Judgment sampling (you pick) is the one most likely to be biased',
          ],
        },
      },
      { say: 'A grid gives even coverage and is easy to walk. But if the land has a regular pattern, like ditches every 20 m, the grid can line up with it.' },
      { say: 'Stratified sampling is for land that is clearly of different kinds. Sample each kind separately, in proportion to its size, and combine.' },
      {
        check: {
          ask: 'A 40-acre farm is 30 acres of upland field and 10 acres of low, wet bottomland. You want to test soil nitrate and take 20 samples. Which plan is best?',
          replies: [
            '20 samples at random locations inside the bottomland only',
            '15 random samples in the upland and 5 in the bottomland, kept apart in the analysis',
            'All 20 along the farm road, which is easy to walk',
          ],
          right: 1,
          why: 'Upland and bottomland behave differently, so treat them as two strata. Matching samples to area (30:10 is 15:5) keeps it fair. One stratum or the road leaves the rest unknown.',
        },
      },
      {
        say: 'How many samples? More is better, but with diminishing returns. The standard error tells you how far your average is likely to wander.',
        board: {
          title: 'Standard error of the mean',
          lines: [
            'SE = s ÷ √n',
            's = standard deviation of your measurements',
            'n = number of independent samples',
            'Four times the samples cuts SE in half',
          ],
        },
      },
      { say: 'Say your nitrate readings spread out with a standard deviation of 3.0 mg/L. With 25 samples, take the square root of 25, which is 5, and divide.' },
      {
        solve: {
          title: 'How tight is the average?',
          prompt: 'Soil nitrate readings from 25 independent samples have a standard deviation of 3.0 mg/L. What is the standard error of the mean?',
          answer: 0.6,
          tolerance: 0.01,
          unit: 'mg/L',
          hints: [
            'Use SE = s ÷ √n. First find √25.',
            '√25 = 5. Now divide the standard deviation, 3.0, by 5.',
          ],
          solution: 'SE = s ÷ √n = 3.0 ÷ √25 = 3.0 ÷ 5 = 0.6 mg/L. To cut that to 0.3 you would need 100 samples, four times as many.',
          after: 'Notice the price of precision. Halving the error costs four times the field days, so plan the budget before the season.',
        },
      },
      {
        lab: {
          title: 'Where to stand below a pipe',
          at: 1,
          intro: "Come over to the stream table. We'll watch a pretend outfall, and you tell me where you would stand with a bottle.",
          steps: [
            {
              do: 'Run water through the stream table',
              see: 'A steady trickle runs down the sand channel and bends once. The water is slow and shallow on the inside of the bend, faster and deeper on the outside.',
            },
            {
              do: 'Drip dye in at the left bank',
              see: 'A thread of blue dye hugs the left bank for a long way downstream. It spreads across the channel only slowly.',
            },
            {
              do: 'Look across the channel just below the dye',
              ask: 'Just below the dye, you dip one bottle from the right bank. What does that sample tell you?',
              replies: [
                'The water looks clean, even though the left bank is not',
                'The water looks dirtier than the stream really is',
                'It matches the stream average exactly',
              ],
              right: 0,
              why: 'The plume has not mixed across the channel yet. One bank sample close to a source can miss it entirely, or catch only the plume. Water is not uniform until it has mixed.',
            },
            {
              do: 'Wait for the dye to mix',
              see: 'Farther down, the bend and the ripples stir the stream and the color evens out from bank to bank. Real streams can take hundreds of meters to mix.',
            },
            {
              do: 'Plan your sample points',
              ask: 'The question: does the pipe change the stream? Which plan answers it best?',
              replies: [
                'One sample, right at the pipe',
                'Samples above the pipe and well below it, spread across the channel',
                'Three samples, all below the pipe, along one bank',
              ],
              right: 1,
              why: 'A comparison needs an upstream reference, and the downstream sites must be far enough down for mixing and spread across the channel. The other plans have no comparison, or no spread.',
            },
          ],
          record: 'In your own words: why do you need a site above the pipe as well as below it?',
          after: 'That upstream site is your reference. Without one you can describe the water, but you cannot say the pipe did anything.',
        },
      },
      {
        say: 'A few checks get built into the design. A field duplicate is a second bottle taken the same way, to show how much your method wobbles.',
        board: {
          title: 'Built-in checks (QA/QC)',
          lines: [
            'Replicates / field duplicates: show your own scatter',
            'Blank: clean water you carry out and treat like a sample',
            'Reference site: a place not affected by your suspect',
            'Notebook: date, time, place, who, weather, method, units',
          ],
        },
      },
      {
        check: {
          ask: 'Your field blank, distilled water carried out and bottled like a sample, comes back with a clear reading of phosphate. What does that say?',
          replies: [
            'Phosphate is naturally present in all water, so ignore it',
            'Your gear or handling added phosphate, so real samples may carry it too',
            'The lab instrument is broken',
          ],
          right: 1,
          why: 'Distilled water should read about zero. A positive blank means the contamination came from your own process. That is exactly what a blank is for: it catches problems before you draw conclusions.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is one good-looking sample at the easiest spot worse than five samples chosen by chance?',
          look: ['bias', 'random', 'represent', 'chance'],
          model: 'The easy spot is chosen by convenience, so it can be unlike the rest and the error leans one way. Samples chosen by chance give every part of the site an equal shot, so on average they represent it and the error can be estimated.',
        },
      },
      { pause: PAUSE },
      { say: 'Before the boots go on, write the question, the design, the number of samples and the checks. If you cannot, the plan is not ready.' },
    ],
    recap: [
      'A field question names the measure, the place, the time and the comparison.',
      'Chance (random, grid or stratified) fights bias; picking by convenience invites it.',
      'Standard error is s ÷ √n, so four times the samples halves it.',
      'Build in a reference site, duplicates, blanks and a full notebook entry.',
    ],
    words: [
      { term: 'population', means: 'everything you want to learn about, such as all the soil in a field' },
      { term: 'sample', means: 'the part of the population you actually measure' },
      { term: 'bias', means: 'a systematic lean in a sample that makes it unlike the population' },
      { term: 'stratified sampling', means: 'splitting a site into similar zones and sampling each one' },
      { term: 'standard error', means: 'the typical wobble of a sample average, s ÷ √n' },
      { term: 'field blank', means: 'clean water carried out and handled like a sample, to catch contamination' },
      { term: 'reference site', means: 'a comparison place that your suspected cause does not touch' },
    ],
    homework: {
      deed: 'Write a sampling plan for a place near you',
      how: 'Pick a small stream, a pond or a lawn near home. On one page write your question (measure, place, time, comparison), your design (random, grid or stratified, and why), how many samples, and your blank and duplicate. Sketch the site and mark where each sample would go. Have a friend find one place where your plan could be biased.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'envs202-2',
    title: 'Measuring water, soil and air in the field',
    minutes: 13,
    goals: [
      'Take a water reading with a calibrated meter and record it properly',
      'Describe a soil by feel and by pH',
      'Say what a field reading means and how to check its quality',
    ],
    steps: [
      {
        say: 'Today the plan meets the water. Marisol, our field technician, has the gear out. Everything she does follows one rule: write it down, with units.',
        board: {
          title: 'ENVS 202 · Lesson 2: Measuring in the field',
          lines: [
            'Water: temperature, pH, oxygen, conductivity, clarity',
            'Soil: texture, pH, moisture',
            'Air: temperature, humidity, wind, small particles',
            'Calibrate first, record everything, check your quality',
          ],
        },
      },
      { say: 'Some things change once they leave the stream. Temperature and dissolved oxygen drift in minutes, so you measure them right in the water.' },
      { say: 'Others, like nutrients and bacteria, go into clean, labeled bottles, onto ice, and to a lab. Know which kind you are measuring before you leave.' },
      {
        say: 'Here are the usual field readings for water, and what each one tells you.',
        board: {
          title: 'Water: what the field meter tells you',
          lines: [
            'Temperature (°C): warm water holds less oxygen',
            'pH: acidity, a log scale. 7 is neutral, one step is 10×',
            'Dissolved oxygen (mg/L): fish and insects need it',
            'Conductivity (µS/cm): dissolved salts; road salt raises it',
            'Turbidity (NTU): cloudiness from silt and algae',
          ],
        },
      },
      { say: 'pH is logarithmic. Water at pH 6 is ten times more acidic than pH 7 and a hundred times more than pH 8. A small change on the meter is big.' },
      {
        check: {
          ask: 'A stream normally runs near pH 7.5. After a spill it reads 5.5. How much more acidic is it?',
          replies: [
            '2 times',
            '20 times',
            '100 times',
          ],
          right: 2,
          why: 'Each pH unit is a factor of 10. A drop of 2 units is 10 × 10 = 100 times. That is why a reading that looks only a little different can matter a great deal.',
        },
      },
      { say: 'A meter is only as good as its last calibration. For pH you dip it in buffers of known pH, usually 4, 7 and 10, and let it adjust. Do it on the day.' },
      { say: 'Rinse the probe between samples. Face upstream, and work from downstream to upstream so you never stir mud into water you have not yet measured.' },
      {
        check: {
          ask: 'You put your pH meter in the 7.00 buffer before you start, and it reads 7.40. What should you do?',
          replies: [
            'Subtract 0.40 from every reading in your head afterward',
            'Recalibrate it with the buffers, and note the problem in your book',
            'Go ahead; 0.4 is too small to matter',
          ],
          right: 1,
          why: 'A meter that misses a known standard has to be recalibrated, not corrected in your head. Because pH is logarithmic, 0.4 units is a factor of about 2.5. Record that you found it off.',
        },
      },
      {
        say: 'Oxygen next. Cold water holds more than warm. At sea level, fresh water at 20 °C holds at most about 9.09 mg/L. At 10 °C, about 11.3.',
        board: {
          title: 'Dissolved oxygen',
          lines: [
            '% saturation = measured ÷ saturation value × 100',
            'Fresh water at sea level, saturation: 10 °C: 11.29 mg/L',
            '20 °C: 9.09 mg/L · 25 °C: 8.26 mg/L',
            'Many fish stress below about 5 mg/L; trout need more',
          ],
        },
      },
      { say: 'So warm summer water is a double squeeze: it holds less oxygen, and warm water speeds up the decay that uses oxygen up.' },
      {
        solve: {
          title: 'How saturated is the stream?',
          prompt: 'At 20 °C at sea level, fresh water at full saturation holds 9.09 mg/L of dissolved oxygen. Your meter reads 7.5 mg/L. What percent saturation is that?',
          answer: 82.5,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Percent saturation = measured ÷ saturation value × 100.',
            '7.5 ÷ 9.09 is about 0.825.',
          ],
          solution: '7.5 mg/L ÷ 9.09 mg/L = 0.825, so the water is about 82.5% saturated. It is a healthy reading, but a hot afternoon could push it lower.',
          after: 'Above 100% would mean something is adding oxygen fast, like a swarm of algae in sunlight. Percent tells a different story than milligrams per liter.',
        },
      },
      {
        say: 'Soil is measured differently. Texture, how much sand, silt and clay it holds, is judged by feel in the field. Wet it, rub it, squeeze it, and read it.',
        board: {
          title: 'Soil texture by feel',
          lines: [
            'Sand: gritty; will not form a ball that stays',
            'Silt: smooth, floury, like talcum powder',
            'Clay: sticky; squeezed it makes a long ribbon',
            'Longer ribbon = more clay',
          ],
        },
      },
      {
        lab: {
          title: 'Reading soil, and the label',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has three bags from the north slope, and you can learn a lot with your thumbs and one bad label.',
          steps: [
            {
              do: 'Wet the pale sample and rub it',
              see: 'It feels gritty and will not hold together. When you squeeze it, it falls apart into loose grains. No ribbon forms.',
            },
            {
              do: 'Wet the dark sample and squeeze a ribbon',
              see: 'It holds a firm ball, and pressed between thumb and finger it slides out in a smooth sticky ribbon about 6 cm long before it breaks.',
            },
            {
              do: 'Decide what you have',
              ask: 'Which sample is clay-rich?',
              replies: [
                'The gritty one that falls apart',
                'The sticky one with the long ribbon',
                'The floury one with no ribbon',
              ],
              right: 1,
              why: 'Clay particles are tiny and cling together, so wet clay is sticky and ribbons well. Sand is gritty and falls apart, and silt feels smooth like flour but ribbons poorly.',
            },
            {
              do: 'Read the third bag’s label',
              see: 'It says only “north slope.” No date, no depth, no coordinates, no initials. Marisol sighs and holds it up without a word.',
            },
            {
              do: 'Decide what to add',
              ask: 'What is the least this label needs to be a usable sample?',
              replies: [
                'Date and time, site or coordinates, depth, and who collected it',
                'A tidier handwriting and a fresh bag',
                'Nothing, if you remember it later',
              ],
              right: 0,
              why: 'The label links the bag to a notebook entry. Without a date, place, depth and collector, the sample cannot be placed, repeated or trusted.',
            },
            {
              do: 'Measure soil pH',
              see: 'You stir 20 g of soil into 20 mL of distilled water, wait ten minutes, and dip the calibrated meter. It reads 5.8, a little acidic.',
            },
          ],
          record: 'In your own words: what would you write on the bag, and what in your notebook?',
          after: 'A sample without a location and a date is just dirt. Marisol says it every spring, and she is right.',
        },
      },
      { say: 'Air is mostly sensors. A small weather station gives temperature, humidity and wind. Fine particles, PM2.5, come from a light-scattering sensor.' },
      { say: 'Cheap particle sensors are useful for patterns but can read high in humid air. Whenever you can, compare your sensor with a nearby official monitor.' },
      {
        note: {
          prompt: 'Make a one-line field checklist: the five things you would do before you read a number off any meter.',
          example: 'Calibrate, rinse, face upstream, record units, take a duplicate.',
        },
      },
      { pause: PAUSE },
      { say: 'Good field work is dull in the best way. Same steps, same order, every site. That is how a March number can be compared with an August one.' },
    ],
    recap: [
      'Measure fast-changing things, like temperature, pH and oxygen, in place; bottle the rest.',
      'Calibrate on the day, rinse between samples, work upstream, and record units and conditions.',
      'pH is logarithmic, and warm water holds less oxygen: percent saturation is measured ÷ saturation.',
      'Soil texture is read by feel; every sample needs date, place, depth and collector.',
    ],
    words: [
      { term: 'calibration', means: 'checking a meter against a known standard and adjusting it' },
      { term: 'dissolved oxygen', means: 'oxygen gas dissolved in water, measured in mg/L' },
      { term: 'conductivity', means: 'how well water carries electricity; it rises with dissolved salts' },
      { term: 'turbidity', means: 'cloudiness of water from suspended particles' },
      { term: 'texture', means: 'the mix of sand, silt and clay in a soil' },
      { term: 'percent saturation', means: 'measured oxygen as a percent of the most the water could hold' },
    ],
    homework: {
      deed: 'Do a texture-by-feel and a jar test on soil from your yard',
      how: 'Dig a small sample from a bare spot, about 15 cm down. Wet a handful, rub it, make a ball and try for a ribbon, and write what you find: gritty, smooth or sticky, and ribbon length. Then put a cup of soil in a tall jar with water and a drop of dish soap, shake hard, and mark the layer height at 1 minute, 2 hours and the next day. Label the jar with the date and place.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'envs202-3',
    title: 'Mapping with GIS: layers and coordinates',
    minutes: 13,
    goals: [
      'Explain how a GIS stacks layers, and name points, lines, polygons and rasters',
      'Read and write a location in latitude and longitude',
      'Say why a layer lands in the wrong place, and how to fix it',
    ],
    steps: [
      {
        say: 'Look at the wall maps. A map used to be one flat sheet. A geographic information system, a GIS, makes it a stack of sheets you can switch on and off.',
        board: {
          title: 'ENVS 202 · Lesson 3: Mapping with GIS',
          lines: [
            'A GIS stores a map as layers',
            'Vector layers: points, lines, polygons',
            'Raster layers: a grid of cells',
            'Coordinates say where on Earth, and a CRS says how',
          ],
        },
      },
      { say: 'Every layer is a thing plus a table. The thing is the shape. The table, called attributes, says what each shape is: a site name, a pH, a date.' },
      {
        say: 'There are two ways to store a shape. Vector layers store exact points, lines and polygons. Raster layers store a grid of cells, each holding a value.',
        board: {
          title: 'Vector and raster',
          lines: [
            'Point: a sample site, a well, a tree',
            'Line: a stream, a road, a transect',
            'Polygon: a lake, a field, a county boundary',
            'Raster: a grid, like an elevation map or a satellite photo',
          ],
        },
      },
      { say: 'Your sample sites are points. The creek is a line. The watershed is a polygon. Satellite land cover is a raster. Stack them and patterns appear.' },
      {
        check: {
          ask: 'Which layer type is the best fit for the boundary of a wetland?',
          replies: ['A point layer', 'A line layer only', 'A polygon layer', 'A raster of elevation'],
          right: 2,
          why: 'A wetland has an area, so its edge makes a polygon. A polygon layer can also hold its acreage in its attribute table. A point can mark where you sampled but not the shape.',
        },
      },
      { say: 'Now the important question: where on Earth is a layer? Everything depends on coordinates, and the most familiar are latitude and longitude.' },
      {
        say: 'Latitude measures north or south of the equator, from 0° to 90°. Longitude measures east or west of the prime meridian, from 0° to 180°.',
        board: {
          title: 'Latitude and longitude',
          lines: [
            'Latitude: 0° equator, +90° north pole, −90° south pole',
            'Longitude: 0° Greenwich, +east, −west (the U.S. is negative)',
            'Degrees-minutes-seconds: 47° 36′ 22″ N',
            'Decimal degrees: 47.6061 (GIS prefers this)',
            '1° = 60′ and 1′ = 60″',
          ],
        },
      },
      {
        solve: {
          title: 'Degrees to decimal',
          prompt: 'A GPS gives a latitude of 47° 36′ 22″ N. Convert it to decimal degrees. Use decimal degrees = degrees + minutes ÷ 60 + seconds ÷ 3600.',
          answer: 47.6061,
          tolerance: 0.0003,
          unit: 'degrees',
          hints: [
            '36 minutes ÷ 60 = 0.6 degrees. 22 seconds ÷ 3600 = 0.00611 degrees.',
            'Add them to 47: 47 + 0.6 + 0.00611.',
          ],
          solution: '36 ÷ 60 = 0.6 and 22 ÷ 3600 = 0.0061, so 47 + 0.6 + 0.0061 = 47.6061° N. It is a point in downtown Seattle.',
          after: 'Four decimal places is about 11 meters of latitude. Anything fewer throws away real precision.',
        },
      },
      { say: 'How far is a degree? A degree of latitude is always about 111 km. A degree of longitude shrinks toward the poles, where the meridians crowd together.' },
      {
        check: {
          ask: 'Two of your sample sites differ by 0.01° in latitude and by nothing in longitude. About how far apart are they?',
          replies: ['About 1.1 km', 'About 11 km', 'About 110 m'],
          right: 0,
          why: 'A degree is about 111 km, so 0.01° is about 1.11 km. One hundredth of a degree is worth remembering: a bit over a kilometer, which is roughly a 15-minute walk.',
        },
      },
      {
        say: 'Earth is round and a map is flat, so every flat map bends something. The rule for turning a sphere into a flat sheet is a projection.',
        board: {
          title: 'CRS: datum plus projection',
          lines: [
            'Datum: a model of Earth’s shape (WGS 84 is what GPS uses)',
            'Projection: flattening it (Web Mercator, UTM)',
            'WGS 84 lat/long is EPSG:4326, in degrees',
            'UTM zones are in meters; easier for distance and area',
          ],
        },
      },
      { say: 'A datum and a projection together make a coordinate reference system, a CRS. Phone web maps use Web Mercator, which stretches areas near the poles.' },
      { say: 'For measuring distance and area in a small region, use a projected CRS in meters, like the UTM zone for your area. Degrees are not a unit of length.' },
      { say: 'Good GIS software, such as the free open-source QGIS, can re-project layers on the fly. But it can only do that if every layer says which CRS it uses.' },
      {
        lab: {
          title: 'Stacking layers on the wall map',
          at: 0,
          intro: 'Come over to the demonstration table. The wall maps are clear sheets: one valley, three layers, and one mistake waiting to be found.',
          steps: [
            {
              do: 'Lay the stream layer on the base sheet',
              see: 'A branching blue network of lines, the creek and its tributaries, falls over the valley outline. This is a line layer.',
            },
            {
              do: 'Add the land-use layer',
              see: 'Tan polygons for farm fields, gray ones for the town. Now you can see that the creek runs through farmland, then the town, then farmland again.',
            },
            {
              do: 'Add the sample points, colored by chloride',
              see: 'A dozen dots on the creek. The darkest, highest-chloride readings sit just downstream of the gray town polygon.',
            },
            {
              do: 'Read the pattern',
              ask: 'What can you honestly say about the dark dots below the town?',
              replies: [
                'Town runoff caused it; that is proven',
                'The map shows nothing useful',
                'High readings are downstream of the town, which fits road salt; test it with more data',
              ],
              right: 2,
              why: 'A map shows where and what lines up, not why. The pattern suggests a hypothesis, road salt, that you can then test with more samples above and below the town.',
            },
            {
              do: 'Plot the point 47.61, 122.33 exactly as written',
              see: 'The dot lands far across the Pacific, in northeast Asia. The notebook entry has dropped the minus sign on the longitude.',
            },
            {
              do: 'Decide the fix',
              ask: 'What fixes the point?',
              replies: [
                'Enter the longitude as −122.33, because west is negative',
                'Add a zero after 122.33',
                'Turn the sheet upside down',
              ],
              right: 0,
              why: 'In decimal degrees, west longitudes and south latitudes are negative. A dropped sign puts a U.S. point in Asia. Check one point on the map before you trust the table.',
            },
          ],
          record: 'In your own words: what is the first thing you check after you load new points?',
          after: 'The single most common GIS error is a point in the wrong place. Plot one, look, then trust the rest.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a vector layer and a raster layer, and when would you use each?',
          look: ['vector', 'raster', 'points', 'grid', 'cells'],
          model: 'A vector layer stores exact shapes (points, lines, polygons) with a table of attributes, good for sites, streams and boundaries. A raster stores a grid of cells with a value in each, good for things that vary continuously, like elevation or temperature.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we will turn those layers into answers: numbers, summaries and a map someone else can trust.' },
    ],
    recap: [
      'A GIS is a stack of layers; vector layers hold points, lines and polygons, and raster layers hold grids.',
      'Latitude and longitude are angles; west and south are negative in decimal degrees.',
      'A CRS is a datum plus a projection; measure distance and area in a projected CRS in meters.',
      'A pattern on a map suggests a cause; it does not prove one. Always check a point or two.',
    ],
    words: [
      { term: 'GIS', means: 'geographic information system: software that stores and maps data as layers' },
      { term: 'vector', means: 'layer type made of exact points, lines and polygons' },
      { term: 'raster', means: 'layer type made of a grid of cells, each with a value' },
      { term: 'attribute table', means: 'the table of facts behind each shape in a layer' },
      { term: 'latitude', means: 'angle north or south of the equator' },
      { term: 'longitude', means: 'angle east or west of the prime meridian' },
      { term: 'CRS', means: 'coordinate reference system: the datum and projection a layer uses' },
    ],
    homework: {
      deed: 'Map five places you know in QGIS or Google My Maps',
      how: 'Install free QGIS (or use Google My Maps in a browser). Add a base map, then five points you know: your home, school, a park and so on. Get their coordinates in decimal degrees, check each plots in the right place, and add a name column. Export or screenshot your map and write one sentence on its coordinate system.',
      link: 'https://qgis.org/download/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'envs202-4',
    title: 'Analyzing and presenting spatial data',
    minutes: 13,
    goals: [
      'Summarize field data with a mean, a median and a spread',
      'Estimate a value between sample points and say how far to trust it',
      'Build a map a stranger can read and trust',
    ],
    steps: [
      {
        say: 'You have your layers and your numbers. Today is the part consultants are paid for: turning them into an answer, and then showing it honestly.',
        board: {
          title: 'ENVS 202 · Lesson 4: Analyzing and presenting',
          lines: [
            'Summarize: center and spread',
            'Spatial tools: join, buffer, overlay',
            'Estimating between points (interpolation)',
            'A map a stranger can read and trust',
          ],
        },
      },
      { say: 'Summarize before you map. Look at the mean, the median and the spread of your readings. Know what is typical and what is not.' },
      { say: 'Spread matters as much as the center. Two creeks can share a mean of 5 mg/L, and one of them swings from 1 to 9. That one is a different creek.' },
      {
        say: 'The mean is the average. The median is the middle value when sorted. An outlier pulls the mean toward it but barely moves the median.',
        board: {
          title: 'Summary numbers',
          lines: [
            'Readings (mg/L): 3, 4, 5, 9, 40',
            'Mean = 61 ÷ 5 = 12.2',
            'Median = the middle one = 5',
            'Range = 40 − 3 = 37',
            'Standard deviation measures typical spread from the mean',
          ],
        },
      },
      { say: 'One reading of 40 dragged the mean up to 12.2, though four of five are under ten. Check an outlier: it may be a typo, a fluke, or the finding.' },
      {
        check: {
          ask: 'Five stream chloride readings: 20, 22, 21, 23, 95. Which statement is best?',
          replies: [
            'The median, 22, describes the typical reading better than the mean, 36',
            'The mean, 36, is the best because it uses every number',
            'The 95 should be deleted without comment',
          ],
          right: 0,
          why: 'The mean is 181 ÷ 5 = 36.2, pulled up by one reading. The median, 22, is typical. Never delete an outlier quietly: check it, and report it if it is real.',
        },
      },
      { say: 'GIS tools do the spatial version. A join attaches your table to points by a shared ID. A buffer draws a zone, say 100 m, around a stream or well.' },
      { say: 'An overlay combines layers. Ask which of your samples fall inside the farm polygons, and how many acres of wetland sit inside the 100-meter buffer.' },
      {
        say: 'Often you want a value where you took no sample. Interpolation guesses it from nearby ones. Inverse distance weighting lets closer points count more.',
        board: {
          title: 'Inverse distance weighting (IDW)',
          lines: [
            'weight = 1 ÷ distance²',
            'estimate = Σ(weight × value) ÷ Σ(weight)',
            'Closer samples count for more',
            'It can never guess beyond your highest or lowest reading',
          ],
        },
      },
      { say: 'A point has two neighbors. One, 100 m away, read 4 mg/L. The other, 200 m away, read 10. The closer one should count for more. How much more?' },
      {
        solve: {
          title: 'Estimate between two wells',
          prompt: 'Estimate nitrate at a point using inverse distance weighting, weight = 1 ÷ distance². Neighbor A is 100 m away and reads 4 mg/L. Neighbor B is 200 m away and reads 10 mg/L.',
          answer: 5.2,
          tolerance: 0.05,
          unit: 'mg/L',
          hints: [
            'A’s weight is 1 ÷ 100². B’s is 1 ÷ 200². The distance is squared, so B is far weaker.',
            'B’s weight is a quarter of A’s. Use weights 4 and 1: (4×4 + 1×10) ÷ (4 + 1).',
          ],
          solution: 'Weights: 1/100² = 0.0001 and 1/200² = 0.000025, a ratio of 4 to 1. Estimate = (4×4 + 1×10) ÷ 5 = 26 ÷ 5 = 5.2 mg/L, much closer to A’s 4 than to B’s 10.',
          after: 'An interpolated surface looks as crisp as a measurement. It is not one. Always say it is an estimate.',
        },
      },
      {
        check: {
          ask: 'Your interpolated map shows a smooth, clear nitrate peak in a corner with no samples. What is the right way to treat it?',
          replies: [
            'Report it; the software calculated it',
            'Treat it as a guess, because the edges away from the data are the least certain',
            'Delete the corner from the map and say nothing',
          ],
          right: 1,
          why: 'Interpolation is least reliable far from real points, and it can invent smooth patterns. Mark the sampled area, and say where the estimate is thin.',
        },
      },
      {
        say: 'Now presenting. A map of raw counts can lie. Two towns with different populations or areas need rates, not counts, to be compared fairly.',
        board: {
          title: 'Counts versus rates',
          lines: [
            'Town A: 60 failed septic systems of 1,200 → 5.0%',
            'Town B: 90 failed septic systems of 3,000 → 3.0%',
            'B has more failures, but A has the worse rate',
            'Map the rate (a percent), not the raw count',
          ],
        },
      },
      {
        say: 'Every map needs a title, a legend, a scale bar, a north arrow if north is not up, the data source and date, and the coordinate system.',
        board: {
          title: 'A map a stranger can trust',
          lines: [
            'Title that says what and where',
            'Legend, scale bar, north arrow',
            'Source, date and CRS in small print',
            'Color: light-to-dark for ordered data; colorblind-safe',
            'Say what you could not measure',
          ],
        },
      },
      {
        check: {
          ask: 'You are mapping percent of homes with failed septic systems by town. Which color scheme is the best choice?',
          replies: [
            'A rainbow of red, green, blue, yellow and purple',
            'One color from light to dark, with a legend giving the percent classes',
            'Black for the worst, white for the best, and no legend',
          ],
          right: 1,
          why: 'Ordered data reads best as one hue getting darker. A rainbow has no natural order and many readers cannot tell it apart. A legend gives the numbers behind the shades.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you could put on a map to be honest about its limits, such as how many samples it rests on.',
          example: 'Based on 14 samples taken July 2–9; values between sites are estimated.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole cycle: question, design, measure, map, summarize, present. You can carry it into any environmental job.' },
    ],
    recap: [
      'Summarize first: the median resists outliers, the mean does not; check outliers, never hide them.',
      'Joins, buffers and overlays turn layers into answers about where things are.',
      'IDW estimates between samples with weight 1 ÷ distance², but the estimate is only a guess.',
      'Map rates, not raw counts, and give every map its title, legend, scale, source, date and CRS.',
    ],
    words: [
      { term: 'median', means: 'the middle value when readings are sorted' },
      { term: 'outlier', means: 'a reading far from the rest, to be checked and not quietly dropped' },
      { term: 'buffer', means: 'a zone of a set distance drawn around a point, line or polygon' },
      { term: 'overlay', means: 'combining layers to see where they coincide' },
      { term: 'interpolation', means: 'estimating values between sample points' },
      { term: 'legend', means: 'the key on a map that says what its colors and symbols mean' },
    ],
    homework: {
      deed: 'Make a one-page map with a summary of ten numbers',
      how: 'Find ten data points about one place, such as temperatures at ten spots over a day or the distances to the nearest tree. Compute the mean, median and range. Plot them as points in QGIS or Google My Maps, color them from light to dark by value, and add a title, legend, source and date. Write two sentences on what the map shows and one on what it cannot.',
      link: 'https://qgis.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which question is ready to guide a field project?',
    replies: [
      'Is the lake healthy?',
      'Is the lake’s August surface temperature higher near the dam than at the inlet?',
      'What is wrong with the water?',
      'Why does pollution happen?',
    ],
    right: 1,
    why: 'A usable question names the measure, place, time and comparison. The others are worries too broad to turn into a sampling plan.',
  },
  {
    ask: 'A field has two very different soil zones, a sandy ridge and a clay hollow. Which design best estimates the field-wide average?',
    replies: [
      'Sample only the ridge, which is easy to reach',
      'A regular grid that happens to miss the hollow',
      'Stratified random: sample both zones in proportion to their size',
      'One composite scoop from the gate',
    ],
    right: 2,
    why: 'Two clearly different zones call for strata. Sampling each by chance and in proportion to size keeps the sample fair. The others are biased by convenience or by missing a zone.',
  },
  {
    ask: 'A study has 16 samples and a standard error of 2.0. Roughly how many samples would bring the standard error to 1.0?',
    replies: ['64', '17', '32', '8'],
    right: 0,
    why: 'SE falls with √n. To halve it you need four times as many samples: 16 × 4 = 64. Doubling to 32 would only cut it by about 30%.',
  },
  {
    ask: 'Your field blank (distilled water) reads a clear nitrate value. What should you do first?',
    replies: [
      'Subtract the blank value from everything and continue',
      'Look for contamination from gear, bottles or handling before trusting any sample',
      'Throw out the blank and report the other samples',
      'Assume the distilled water is naturally nitrate-rich',
    ],
    right: 1,
    why: 'A blank should read about zero. A positive one means your process added nitrate. Find out how before you report samples that could carry the same contamination.',
  },
  {
    ask: 'A stream’s pH falls from 7.0 to 5.0 after a spill. How many times more acidic is it?',
    replies: ['2 times', '10 times', '5 times', '100 times'],
    right: 3,
    why: 'pH is logarithmic. Two units is 10 × 10 = 100 times more acidic.',
  },
  {
    ask: 'Why do you measure dissolved oxygen in the stream rather than in a bottle back at the lab?',
    replies: [
      'Oxygen readings are not allowed in the lab',
      'It changes with temperature and exposure within minutes after sampling',
      'The lab has no meter for it',
      'Bottles block oxygen from entering water',
    ],
    right: 1,
    why: 'Dissolved oxygen and temperature shift quickly once water leaves the stream, so these are measured in place.',
  },
  {
    ask: 'A meter reads 6.0 mg/L dissolved oxygen in water at 20 °C, where saturation is 9.09 mg/L. About what percent saturated is the water?',
    replies: ['66%', '34%', '85%', '151%'],
    right: 0,
    why: '6.0 ÷ 9.09 = 0.66, so the water is about 66% saturated.',
  },
  {
    ask: 'Which layer type best holds a lake’s outline and its area in acres?',
    replies: ['Point', 'Line', 'Raster of elevation', 'Polygon'],
    right: 3,
    why: 'An outline that encloses an area is a polygon, and the area can sit in its attribute table.',
  },
  {
    ask: 'A point at 40.7° N, 74.0° W is typed into a GIS as (40.7, 74.0) and lands in Asia. What is the likely fix?',
    replies: [
      'Use a different base map',
      'Round the numbers to a whole degree',
      'Make the longitude −74.0, with x as longitude and y as latitude',
      'Switch from degrees to feet',
    ],
    right: 2,
    why: 'West longitudes are negative in decimal degrees. A dropped sign flips the point across the globe. Check that x is longitude and y is latitude.',
  },
  {
    ask: 'Town X has 30 failing wells out of 600. Town Y has 40 out of 1,600. Which statement is fair for a map?',
    replies: [
      'Y is worse because it has more failures',
      'Both are the same; counts are all that matter',
      'X is worse: its rate, 5%, is higher than Y’s, 2.5%',
      'Neither can be compared',
    ],
    right: 2,
    why: 'Compare rates. 30 ÷ 600 = 5% and 40 ÷ 1,600 = 2.5%. A map of counts would reward the larger town for its size.',
  },
];
