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
            'The sample is biased toward the easy shore, so it may not represent the pond',
            'Nothing, as long as the instruments are calibrated',
            'The sample is too large',
          ],
          right: 0,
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
            'All 20 along the farm road, which is easy to walk',
            '15 random samples in the upland and 5 in the bottomland, kept apart in the analysis',
          ],
          right: 2,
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
            'Longitude: 0° Greenwich, +east, −west (lower 48: negative)',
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

  // ═══════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'envs202-5',
    title: 'Practice: a stratified survey, start to finish',
    minutes: 13,
    goals: [
      'Work out how many samples a target precision needs',
      'Split samples among strata in proportion to their area',
      'Place random points fairly and catch a biased plan',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In Lesson 1 you learned the designs. Today you build a real survey plan from a map, and then a second one on your own.',
        board: {
          title: 'ENVS 202 · Lesson 5: A stratified survey',
          lines: [
            'How many samples: n = (s ÷ SE)²',
            'Allocate by area across the strata',
            'Random points, placed by software',
            'Check your own plan for bias',
          ],
        },
      },
      { say: 'The client is a land trust. They own a 50-acre preserve, 35 acres of oak woods and 15 of old meadow, and want to know its soil carbon.' },
      { say: "They will use the answer to decide whether to keep mowing the meadow or let it grow back to woods. So the two kinds of ground must be compared fairly." },
      { say: 'First, how many samples? Last time you saw SE = s ÷ √n. Turn it around and you get the n you need for the precision you want.' },
      {
        say: 'You need a guess at s, the spread. Take it from a pilot study, an old report or a few test samples. Then square s over the target SE.',
        board: {
          title: 'Samples needed',
          lines: [
            'n = (s ÷ SE target)²',
            's: spread from a pilot or past data',
            'Example: s = 2.0%, target SE = 0.4% → (5)² = 25',
            'Round UP, and add a few for lost or broken samples',
          ],
        },
      },
      {
        solve: {
          title: 'Samples for a target precision',
          prompt: 'A pilot study of nitrate in a field gave a standard deviation of 4.0 mg/kg. The client wants a standard error of 0.5 mg/kg. How many samples do you need?',
          answer: 64,
          unit: 'samples',
          hints: [
            'Use n = (s ÷ SE)². First divide 4.0 by 0.5.',
            '4.0 ÷ 0.5 = 8. Now square it.',
          ],
          solution: 'n = (4.0 ÷ 0.5)² = 8² = 64 samples. Halving the target SE to 0.25 would need 256.',
          after: 'Sixty-four is a lot of holes. This is the moment to talk with the client about what precision they really need.',
        },
      },
      {
        say: 'Now allocate. Proportional allocation gives each stratum the same share of samples as its share of the area.',
        board: {
          title: 'Proportional allocation',
          lines: [
            'Samples in a stratum = total × (its area ÷ whole area)',
            'Woods: 35 of 50 acres = 70%',
            'Meadow: 15 of 50 acres = 30%',
            'Round so the parts add up to the total',
          ],
        },
      },
      {
        solve: {
          title: 'Split the samples',
          prompt: 'The preserve is 50 acres: 35 acres of woods and 15 of meadow. You can afford 30 soil cores. Using proportional allocation, how many go in the woods?',
          answer: 21,
          unit: 'cores',
          hints: [
            'The woods are 35 ÷ 50 of the preserve.',
            '35 ÷ 50 = 0.7, and 0.7 × 30 = ?',
          ],
          solution: 'Woods: 30 × 35/50 = 21 cores. Meadow: 30 × 15/50 = 9 cores. 21 + 9 = 30.',
          after: 'Twenty-one and nine. Keep the two strata apart in your table so you can report each one.',
        },
      },
      { say: 'Then place them. In QGIS, the Random Points in Polygons tool drops points inside each stratum. You do not choose them.' },
      { say: "Set a minimum distance between points, say 20 m, so two cores do not land in the same tree’s root zone. Then export the list to your phone." },
      { say: "In the field, a phone GPS walks you to each point. About 5 m is close enough for soil. Mark where you actually dug, not where you aimed." },
      {
        lab: {
          title: 'Random points on the wall map',
          at: 0,
          intro: 'Come to the demonstration table. The wall map shows the preserve, and I have a bag of numbered tiles for picking grid cells by chance.',
          steps: [
            {
              do: 'Lay the 10 × 10 grid over the meadow',
              see: 'The meadow fills 31 of the 100 cells. Cells half in the woods are marked as woods, so each cell belongs to one stratum only.',
            },
            {
              do: 'Draw tiles from the bag',
              see: 'You draw 47, 08, 63, 47 again, then 91. The repeat goes back in the bag, and you draw again until the meadow has nine distinct cells.',
            },
            {
              do: 'Look at where the nine landed',
              ask: 'Five of the nine meadow cells landed on the north side, near the trail. What should you do?',
              replies: [
                'Keep them; chance sometimes clusters, and moving them brings your eye back in',
                'Move three south so they look evenly spread',
                'Draw again until the pattern looks random',
              ],
              right: 0,
              why: 'Real random draws clump. Moving points or redrawing until it looks nice puts your judgment back in. If even coverage matters, choose a grid design at the start instead.',
            },
            {
              do: 'Write the cell numbers on the field sheet',
              see: 'Each point gets an ID (M-01 to M-09), its cell and its coordinates. A spare list of three backup cells sits below, drawn the same way, for a point that turns out to be a pond.',
            },
          ],
          record: 'In your own words: when may you swap a random point for a backup, and why must the backup also be random?',
          after: 'Backups drawn in advance let you replace a flooded point without choosing one by eye. Write down why each swap was made.',
        },
      },
      {
        check: {
          ask: 'A random point falls in the middle of a pond in the meadow. You are sampling soil. What is the right move?',
          replies: [
            'Sample the nearest dry spot you like',
            'Use the next point on your pre-drawn backup list and note why',
            'Skip it and report nine samples anyway',
          ],
          right: 1,
          why: 'A point that cannot be sampled is replaced from a list drawn by chance in advance, and the reason is recorded. Picking a spot you like brings bias back in.',
        },
      },
      { say: 'Now check your own plan. Read it as a skeptic would. Where could the samples lean? Roads, trails, the end of the day, one person doing all the work.' },
      {
        say: 'Here are the common mistakes in a real survey plan, and the fix for each.',
        board: {
          title: 'Mistakes to catch in your plan',
          lines: [
            'No pilot data, so n is a guess → run a small pilot',
            'Strata drawn after seeing results → draw them first',
            'Points moved "to be safe" → backups drawn in advance',
            'Woods sampled in June, meadow in October → same window',
          ],
        },
      },
      {
        check: {
          ask: 'You sample all 21 woods cores in a dry week and all 9 meadow cores after a week of rain. What is the problem?',
          replies: [
            'There is none; soil carbon does not change with weather',
            'Too few meadow cores',
            'Weather now differs between strata, so a woods–meadow difference could be the rain',
          ],
          right: 2,
          why: 'When one stratum is always sampled in different conditions, the conditions and the stratum are tangled. Mix the order, or sample both strata in the same window.',
        },
      },
      {
        note: {
          prompt: 'Write the five lines of your own preserve plan: question, strata, n, allocation and how points are placed.',
          example: 'Question: soil carbon in woods vs meadow. Strata: 2. n = 30. 21 woods, 9 meadow. Random points in polygons, three backups each.',
        },
      },
      { pause: PAUSE },
      { say: 'Do it once more on your own tonight. A plan you can defend line by line is half of every field job.' },
    ],
    recap: [
      'Samples needed: n = (s ÷ target SE)², rounded up, plus a few spares.',
      'Proportional allocation gives each stratum its share of the area.',
      'Software places random points; backups are drawn in advance, never picked by eye.',
      'Read your plan like a skeptic: timing, access and people can all bias it.',
    ],
    words: [
      { term: 'pilot study', means: 'a small first round of sampling used to estimate spread and test the method' },
      { term: 'proportional allocation', means: 'giving each stratum a share of samples equal to its share of the area' },
      { term: 'backup point', means: 'a spare random location drawn in advance to replace one that cannot be sampled' },
      { term: 'confounding', means: 'when two causes are tangled so you cannot tell which made the difference' },
    ],
    homework: {
      deed: 'Plan a stratified survey of a park near you',
      how: 'Open a free map (Google My Maps or QGIS) of a park near you. Draw two or three strata (lawn, woods, path edge) and estimate their areas with the measuring tool. Pick a total of 20 samples, allocate them by area, and place points by chance: number a grid and use a free random number site. Save the map and a five-line plan.',
      link: 'https://www.google.com/maps/about/mymaps/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'envs202-6',
    title: 'Practice: readings you can trust',
    minutes: 13,
    goals: [
      'Run a calibration check and decide whether a meter passes',
      'Judge a field duplicate with the relative percent difference',
      'Fill out a label and a chain-of-custody form without gaps',
    ],
    steps: [
      {
        say: 'In Lesson 2 you took readings. Today you check them. A number nobody can trust is worse than no number, because someone may act on it.',
        board: {
          title: 'ENVS 202 · Lesson 6: Readings you can trust',
          lines: [
            'Calibration check before and after',
            'Field duplicates and the RPD',
            'Labels, holding times and custody',
            'Catching your own mistakes on the sheet',
          ],
        },
      },
      { say: 'Calibrate the meter in the morning. Then check it against a known buffer or standard, and check it again at the end of the day.' },
      { say: "Write the check on the field sheet: the standard, what the meter read, and pass or fail. A check that is not written down did not happen." },
      {
        say: 'A check reads a known standard from a fresh pour, not the cup you calibrated in. Within your plan’s limit, the meter passes. If not, recalibrate.',
        board: {
          title: 'A calibration check',
          lines: [
            'Calibrate: pH 4, 7 and 10 buffers (per the manual)',
            'Check: read a fresh pH 7.00 buffer',
            'A common limit: within ± 0.1 pH unit',
            'End of day: check again; a drift flags the day’s data',
          ],
        },
      },
      {
        check: {
          ask: 'Your plan says a pH check must be within ± 0.1. The meter reads a fresh pH 7.00 buffer as 7.18. What do you do?',
          replies: [
            'Write down 7.18 and move on',
            'Subtract 0.18 from every reading in your head',
            'Recalibrate, check again, and note the failed check on the sheet',
          ],
          right: 2,
          why: '7.18 is 0.18 off, outside ± 0.1. Recalibrate and re-check before sampling. Write the failure down too: an honest record of a fixed problem builds trust.',
        },
      },
      { say: 'Now duplicates. Take two samples the same way, at the same place and time. They will never match exactly. The question is how far apart.' },
      { say: "Two numbers that match too perfectly can also be a warning. Someone may have copied one reading into both boxes." },
      {
        say: 'The relative percent difference measures it. Take the gap between the two, divide by their average, and multiply by 100.',
        board: {
          title: 'Relative percent difference (RPD)',
          lines: [
            'RPD = |A − B| ÷ ((A + B) ÷ 2) × 100',
            'Example: 8.2 and 7.4 mg/L',
            'Many plans accept up to about 20%',
            'Your project’s plan sets the real limit',
          ],
        },
      },
      {
        solve: {
          title: 'Judge a duplicate',
          prompt: 'A dissolved oxygen sample reads 8.2 mg/L and its field duplicate reads 7.4 mg/L. What is the relative percent difference?',
          answer: 10.26,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The gap is 8.2 − 7.4 = 0.8. The average is (8.2 + 7.4) ÷ 2.',
            'The average is 7.8. Now 0.8 ÷ 7.8 × 100.',
          ],
          solution: '|8.2 − 7.4| = 0.8. Average = 15.6 ÷ 2 = 7.8. RPD = 0.8 ÷ 7.8 × 100 = 10.3%, inside a 20% limit.',
          after: 'About 10%. The pair agrees well enough. Above the limit, you would flag both and look for the cause.',
        },
      },
      {
        solve: {
          title: 'One more on your own',
          prompt: 'Two turbidity readings from the same spot: 12 NTU and 18 NTU. What is the RPD, to the nearest whole percent?',
          answer: 40,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Gap = 6. Average = 15.',
            '6 ÷ 15 × 100 = ?',
          ],
          solution: 'Gap = 18 − 12 = 6. Average = 30 ÷ 2 = 15. RPD = 6 ÷ 15 × 100 = 40%, well outside a 20% limit. Flag both readings.',
          after: 'Forty percent. Was the stream stirred up by your own boots between the two? Write down what you think happened.',
        },
      },
      { say: 'Some samples have a clock. Bacteria and many nutrients must reach the lab on ice within hours. The lab and method set the limit; ask first.' },
      {
        lab: {
          title: 'The label and the custody form',
          at: 2,
          intro: 'Come over to the sample shelf. Marisol has a cooler of bottles back from yesterday, and the lab has sent one back with a question.',
          steps: [
            {
              do: 'Read the returned bottle’s label',
              see: 'It says "Creek 2, 7/14." No time, no sampler, no preservative, no test asked for. The lab cannot tell whether it is still inside its holding time.',
            },
            {
              do: 'Open the chain-of-custody form',
              see: 'Each bottle has a line: sample ID, date, time, matrix (water), tests wanted, preservative. At the foot, a signature and time for each hand it passed through.',
            },
            {
              do: 'Find the gap on the form',
              ask: 'The form was signed by Marisol at 3:10 PM and by the lab at 9:40 AM next day. Nobody signed between. Why does that matter?',
              replies: [
                'Nobody can say who had the cooler overnight or how it was kept',
                'It does not; only the lab signature counts',
                'The lab is closed at night, so it is fine',
              ],
              right: 0,
              why: 'An unbroken chain shows who held the samples and when. A gap means no one can vouch for the cooler, which can matter in court or a permit dispute. Sign whenever it changes hands.',
            },
            {
              do: 'Rewrite the label properly',
              see: 'CR-02-0714-A · 14 Jul · 10:25 · M. Ortiz · E. coli · on ice. Waterproof marker on a label that will not peel when wet.',
            },
          ],
          record: 'Write the six things every sample label should carry.',
          after: 'Labels and custody forms are dull, and they are exactly what makes your data stand up when someone pushes back.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a field duplicate tell you that a calibration check does not?',
          look: ['method', 'scatter', 'sample', 'meter'],
          model: 'A calibration check tests only the meter against a known standard. A duplicate tests the whole method, from how I took the sample to how it was handled, by showing how much two samples taken the same way differ.',
        },
      },
      {
        say: 'Here is what goes wrong most often with field data, in my years of reading other people’s sheets.',
        board: {
          title: 'Field-sheet mistakes',
          lines: [
            'A number with no unit: is 8.2 mg/L or percent?',
            'No time: holding time cannot be checked',
            'Readings copied later from memory',
            'Erasing a mistake: cross it out once, initial it',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote 9.1 for oxygen, then saw you had read the wrong line on the meter. It should be 8.1. What is the right fix?',
          replies: [
            'Erase 9.1 completely and write 8.1',
            'Cross 9.1 out with one line, write 8.1 beside it, and initial it',
            'Leave 9.1; it is close enough',
          ],
          right: 1,
          why: 'One line through the mistake keeps it readable, and your initials show who changed it. Erased or blacked-out numbers make a reviewer wonder what was hidden.',
        },
      },
      { say: 'Last, check your own sheet before you leave the site. Units on every number, a time on every sample, no blank boxes. Fix it there, not at your desk.' },
      { pause: PAUSE },
      { say: "Take a photo of each finished field sheet before you drive off. Paper gets wet, lost and coffee-stained." },
      { say: 'Calibration, duplicates and labels sound fussy. They are the difference between data and a rumor.' },
    ],
    recap: [
      'Calibrate, then check against a standard; a failed check means recalibrate and note it.',
      'RPD = gap ÷ average × 100; many plans accept about 20%, and yours sets the limit.',
      'Labels carry ID, date, time, sampler, test and preservative; custody is signed at every hand-off.',
      'Check the field sheet on site, before you leave.',
    ],
    words: [
      { term: 'calibration check', means: 'a reading of a known standard to confirm a meter is still accurate' },
      { term: 'relative percent difference', means: 'the gap between two duplicates as a percent of their average' },
      { term: 'holding time', means: 'the longest a sample may wait before analysis and still be valid' },
      { term: 'chain of custody', means: 'the signed record of everyone who held a sample, and when' },
      { term: 'preservative', means: 'a chemical or ice used to keep a sample from changing before analysis' },
    ],
    homework: {
      deed: 'Make a field sheet and a sample label template, then test them',
      how: 'Make a one-page field sheet (site, date, time, weather, who, readings with units, notes) and a sample label (ID, date, time, sampler, test, preservative). Use them to record five readings of anything you can measure safely at home, such as tap water temperature twice from the same tap. Compute the RPD of one pair. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'envs202-7',
    title: 'Practice: coordinates, scale and distance',
    minutes: 13,
    goals: [
      'Convert degrees, minutes and seconds to decimal degrees',
      'Measure distance on a UTM grid and on a paper map',
      'Spot and fix the common coordinate mistakes',
    ],
    steps: [
      {
        say: 'In Lesson 3 you met layers and coordinates. Today you use them by hand until they are easy, because a map is only as good as its points.',
        board: {
          title: 'ENVS 202 · Lesson 7: Coordinates by hand',
          lines: [
            'Degrees, minutes, seconds → decimal',
            'UTM: a grid in meters',
            'Map scale: 1:24,000',
            'Fixing swapped, flipped and wrong-datum points',
          ],
        },
      },
      { say: 'Old reports and many GPS units give degrees, minutes and seconds. A GIS wants decimal degrees. Sixty minutes to a degree, sixty seconds to a minute.' },
      { say: "Let me do one with you. 45 degrees, 30 minutes, 36 seconds north. Thirty minutes is half a degree. Thirty-six seconds is 36 over 3,600, a hundredth." },
      {
        say: 'Here is the recipe. Keep the sign for south and west on the end result.',
        board: {
          title: 'DMS to decimal degrees',
          lines: [
            'decimal = degrees + minutes ÷ 60 + seconds ÷ 3600',
            '45° 30′ 36″ N = 45 + 0.5 + 0.01 = 45.51',
            '122° 15′ 00″ W = −122.25',
            'Keep four to six decimals: 0.00001° ≈ 1 m',
          ],
        },
      },
      {
        solve: {
          title: 'Convert a latitude',
          prompt: 'An old well log gives the latitude as 38° 52′ 48″ N. What is it in decimal degrees?',
          answer: 38.88,
          tolerance: 0.001,
          unit: '°',
          hints: [
            '52 ÷ 60 = 0.8667 and 48 ÷ 3600 = 0.0133.',
            'Add them to 38.',
          ],
          solution: '38 + 52/60 + 48/3600 = 38 + 0.8667 + 0.0133 = 38.8800°. North, so it stays positive.',
        },
      },
      { say: "Now a longitude, west. Put a minus sign on it before you type it in, or the point lands on the other side of the world." },
      { say: 'Degrees are awkward for distance, because a degree of longitude shrinks toward the poles. For field work, many people switch to UTM.' },
      {
        say: 'UTM cuts the world into 60 zones, each 6° wide, and gives every point an easting and a northing in meters. Distance is then plain geometry.',
        board: {
          title: 'UTM: a grid in meters',
          lines: [
            'Zone (e.g. 10N), easting (m), northing (m)',
            'Distance = √(Δeasting² + Δnorthing²)',
            'Good within one zone; points in two zones need care',
            'Always write the zone and the datum',
          ],
        },
      },
      { say: "Here is one to work with me. Site A and site B are in the same zone. Subtract the eastings, subtract the northings, and use Pythagoras." },
      {
        solve: {
          title: 'Distance between two sites',
          prompt: 'In UTM zone 17N, site A is at easting 500,300 m, northing 4,200,400 m. Site B is at easting 500,600 m, northing 4,200,800 m. How far apart are they?',
          answer: 500,
          unit: 'meters',
          hints: [
            'Δeasting = 300 m and Δnorthing = 400 m.',
            '√(300² + 400²) = √(90,000 + 160,000).',
          ],
          solution: 'Δeasting = 300 m, Δnorthing = 400 m. Distance = √(90,000 + 160,000) = √250,000 = 500 m.',
          after: 'A 3-4-5 triangle. Real ones are rarely this tidy, but the method is the same.',
        },
      },
      {
        lab: {
          title: 'Reading the topo map on the wall',
          at: 0,
          intro: 'Come to the demonstration table. The wall holds a 1:24,000 topographic map, the kind the USGS has printed for most of the country.',
          steps: [
            {
              do: 'Find the scale in the margin',
              see: 'It reads 1:24,000. One inch on the map is 24,000 inches on the ground, which is 2,000 feet.',
            },
            {
              do: 'Measure the trail from the gate to the spring',
              ask: 'With a string, the trail measures 3.5 inches on the map. How far is it on the ground?',
              replies: ['700 feet', '7,000 feet', '24,000 feet', '3.5 miles'],
              right: 1,
              why: '3.5 inches × 2,000 feet per inch = 7,000 feet, about 1.3 miles. The trail winds, so the string beats a ruler.',
            },
            {
              do: 'Look at the blue grid ticks on the edge',
              see: 'Small ticks mark the UTM grid every 1,000 meters, with the zone and datum printed in the corner. A plastic grid reader lets you read a point to about 10 m.',
            },
            {
              do: 'Compare the datum note to your GPS',
              see: 'The map says NAD 27. Your phone uses WGS 84. In much of the U.S. the same coordinates on the two datums sit tens of meters, even 100 m or more, apart.',
            },
          ],
          record: 'Write the scale, the datum and the zone of this map, and why each one matters.',
          after: 'Scale, datum and zone are printed on every good map. Read them before you read anything else.',
        },
      },
      { say: "Paper maps still matter. Phones lose signal in canyons and woods, and batteries die. A topo map and a compass never need charging." },
      { say: "When you report a site, give the coordinates, the datum and how you got them: phone GPS, a survey-grade unit or read off a map." },
      {
        say: 'Now the mistakes. These four account for most bad points I have seen in a client’s data.',
        board: {
          title: 'The four common coordinate mistakes',
          lines: [
            'x and y swapped: latitude typed as longitude',
            'Missing minus sign: west becomes east',
            'Wrong datum or CRS: a steady shift of meters',
            'DMS typed as decimal: 45.3036 meant 45° 30′ 36″',
          ],
        },
      },
      {
        check: {
          ask: 'All 40 of your sample points sit about 60 m north-east of the stream they were taken in, in the same direction. What is the likely cause?',
          replies: [
            'GPS noise; it is random and nothing can be done',
            'A datum or coordinate system mismatch between the data and the map',
            'The stream has moved since the samples were taken',
          ],
          right: 1,
          why: 'Random GPS error scatters points every which way. A steady shift, all the same direction and distance, is the signature of the wrong datum or CRS. Set the right one; do not drag the points.',
        },
      },
      {
        check: {
          ask: 'A spreadsheet says a site in Oregon is at latitude 45.3036. The field sheet says 45° 30′ 36″. What happened?',
          replies: [
            'Someone typed the DMS digits as if they were decimal; 45° 30′ 36″ is 45.51',
            'Nothing; they are the same number',
            'Oregon is in the southern hemisphere',
          ],
          right: 0,
          why: '45.3036 reads the minutes and seconds as decimal digits. Converted properly, 45° 30′ 36″ is 45.51, about 23 km farther north. Check a few points by eye on the map.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line checklist you will run on any new table of coordinates before you trust it.',
          example: 'Do they land where they should on the map? Are west longitudes negative? What datum and CRS are they in?',
        },
      },
      { pause: PAUSE },
      { say: 'The best check is the oldest one: put the points on a map and look. A well in a lake or a creek on a hilltop tells you something is wrong.' },
    ],
    recap: [
      'Decimal degrees = degrees + minutes ÷ 60 + seconds ÷ 3600, minus for south and west.',
      'UTM gives meters, so distance is √(Δeasting² + Δnorthing²); always note zone and datum.',
      'On a 1:24,000 map, one inch is 2,000 feet.',
      'A steady shift means a datum or CRS mix-up; points far off often mean a swap or a lost minus.',
    ],
    words: [
      { term: 'DMS', means: 'degrees, minutes and seconds, the older way of writing latitude and longitude' },
      { term: 'UTM', means: 'Universal Transverse Mercator, a grid of 60 zones with coordinates in meters' },
      { term: 'easting', means: 'a UTM coordinate measured east within a zone, in meters' },
      { term: 'northing', means: 'a UTM coordinate measured north from the equator, in meters' },
      { term: 'map scale', means: 'the ratio of a distance on the map to the same distance on the ground' },
      { term: 'datum', means: 'the model of Earth’s shape that coordinates are measured against, such as WGS 84' },
    ],
    homework: {
      deed: 'Find three places in DMS, convert them and check them on a map',
      how: 'Find the coordinates of three landmarks near you in degrees, minutes and seconds (a park sign, a survey marker on the USGS site or a GPS app). Convert each to decimal degrees by hand, then type them into Google Maps (latitude, longitude) and check they land in the right place. Write down any that missed and why.',
      link: 'https://www.usgs.gov/programs/national-geospatial-program/topographic-maps',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'envs202-8',
    title: 'Practice: analysis and checking your own map',
    minutes: 13,
    goals: [
      'Estimate a value from three neighbors by inverse distance weighting',
      'Report how many samples exceed a standard, as a rate',
      'Review your own map against a checklist before it goes out',
    ],
    steps: [
      {
        say: 'In Lesson 4 you summarized data and made a map. Today you do it with harder data, and then you check your own work as a reviewer would.',
        board: {
          title: 'ENVS 202 · Lesson 8: Analysis and review',
          lines: [
            'IDW with three neighbors',
            'Exceedances: how many over a limit',
            'Buffers and overlays in a real question',
            'A review checklist for your own map',
          ],
        },
      },
      { say: 'Start with an estimate from three neighbors. The method is the same as with two: weight each by 1 over its distance squared.' },
      { say: "Software does this in a second, but do it by hand once. Then you will know when the software’s answer looks wrong." },
      {
        say: 'A trick: you only need the weights in proportion. Compare them to the farthest point, then multiply and divide.',
        board: {
          title: 'IDW, three neighbors',
          lines: [
            'A: 50 m, 6 mg/L · B: 100 m, 10 · C: 100 m, 2',
            'Weights 1/d²: A is 4 times B and C → 4, 1, 1',
            'Estimate = (4×6 + 1×10 + 1×2) ÷ (4 + 1 + 1)',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate from three wells',
          prompt: 'Using inverse distance weighting (weight = 1 ÷ distance²), estimate nitrate at a point. A is 50 m away and reads 6 mg/L; B is 100 m away and reads 10; C is 100 m away and reads 2.',
          answer: 6,
          tolerance: 0.05,
          unit: 'mg/L',
          hints: [
            'A is half as far as B and C, so its weight is 2² = 4 times theirs. Use weights 4, 1 and 1.',
            '(4×6 + 10 + 2) ÷ 6 = 36 ÷ 6.',
          ],
          solution: 'Weights 4, 1, 1. Estimate = (24 + 10 + 2) ÷ 6 = 36 ÷ 6 = 6.0 mg/L. B and C pull in opposite directions and cancel; the near well sets the answer.',
        },
      },
      { say: "Look at that. Two far wells, one high and one low, cancel each other out. The near well decides it." },
      { say: 'Next, a question clients ask every week: how many samples exceed the limit? The EPA drinking water limit for nitrate is 10 mg/L as nitrogen.' },
      {
        solve: {
          title: 'How many exceed?',
          prompt: 'Of 28 private wells sampled in a township, 7 read above the 10 mg/L nitrate limit. What percent exceed?',
          answer: 25,
          unit: '%',
          hints: [
            'Percent = exceeding ÷ total × 100.',
            '7 ÷ 28 = 0.25.',
          ],
          solution: '7 ÷ 28 × 100 = 25%. Report it with the count: 7 of 28 wells (25%) exceeded 10 mg/L.',
          after: 'Always give the count beside the percent. "25%" of four wells and of four hundred are different findings.',
        },
      },
      {
        say: 'Then combine layers. Say the question is: are the high wells near farm fields? Buffer the fields by 300 m, then count wells inside and outside.',
        board: {
          title: 'A buffer-and-overlay question',
          lines: [
            'Buffer: 300 m around crop fields',
            'Inside the buffer: 6 of 12 wells exceed (50%)',
            'Outside: 1 of 16 exceed (6%)',
            'A pattern, not proof: other causes may sit nearby',
          ],
        },
      },
      {
        check: {
          ask: 'Inside the buffer, 50% of wells exceed; outside, 6%. Which sentence is the honest one for the report?',
          replies: [
            'The farms caused the nitrate',
            'Exceedances were far more common within 300 m of crop fields; the cause was not tested',
            'The wells outside are safe',
          ],
          right: 1,
          why: 'An overlay shows where things coincide, not why. Septic systems or old wells could also sit near fields. Say what the data shows and what it does not.',
        },
      },
      { say: "When you find a pattern, look for a second explanation before anyone else does. A reviewer will." },
      {
        check: {
          ask: 'You buffer a stream by 100 m in a layer stored in degrees, not meters. What will likely go wrong?',
          replies: [
            'Nothing; GIS knows what you meant',
            'The buffer is drawn 100 degrees wide, covering much of the globe',
            'The buffer will be exactly 100 feet',
          ],
          right: 1,
          why: 'A buffer uses the layer’s units. In a geographic CRS the unit is degrees. Reproject to a CRS in meters, such as UTM, before you buffer or measure.',
        },
      },
      { say: 'Now review your own map, as if a stranger sent it to you. Most errors are caught by a slow second look with a list in your hand.' },
      {
        say: 'Here is my list. Run it on every map before it leaves your desk.',
        board: {
          title: 'Review checklist',
          lines: [
            'Do points land where they were taken?',
            'Do totals match the spreadsheet?',
            'Rates, not counts, for areas of different size',
            'Title, legend, scale, source, date, CRS',
            'Is every estimate marked as an estimate?',
          ],
        },
      },
      {
        lab: {
          title: 'Review a student’s draft map',
          at: 0,
          intro: 'Come to the demonstration table. Pinned up is a draft map of nitrate in the township, made by last year’s class. Review it with me.',
          steps: [
            {
              do: 'Count the dots against the table',
              ask: 'The table lists 28 wells. The map shows 26 dots. What is the first thing to check?',
              replies: [
                'Whether two wells have bad or missing coordinates',
                'Whether the printer ran out of ink',
                'Nothing; two dots is close enough',
              ],
              right: 0,
              why: 'Missing points usually have blank, swapped or wrong-sign coordinates and land off the map. Find them before anything else; two of 28 is 7% of the data.',
            },
            {
              do: 'Read the legend',
              see: 'The legend shows five colors from green to red, with classes 0–2, 2–5, 5–10, 10–20 and 20+. No units, and no date.',
            },
            {
              do: 'Look at the smooth surface behind the dots',
              see: 'An IDW surface fills the whole township, reaching a dark red peak in the north-west corner where there are no wells at all.',
            },
            {
              do: 'Write your three fixes',
              see: 'One: find the two missing wells. Two: add units (mg/L as N), the date and the source. Three: clip the surface to the sampled area, or mark the corner as unsampled.',
            },
          ],
          record: 'Write the one fix on this map you think matters most, and why.',
          after: 'Every one of those mistakes is common, and every one is easy to catch with a list. Use the list.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a percent of samples exceeding a limit always be reported with the count beside it?',
          look: ['count', 'percent', 'samples', 'trust'],
          model: 'A percent hides how many samples it rests on. 25% could be one of four or a hundred of four hundred, and the reader trusts those very differently. The count lets them judge the evidence.',
        },
      },
      { pause: PAUSE },
      { say: "Ask one other person to read your map cold. If they cannot tell you what it shows in ten seconds, fix the title and legend." },
      { say: 'That ends the practice unit. Next we go to work: real clients, real permits and the people who have to read what you send.' },
    ],
    recap: [
      'IDW with three neighbors: weights in proportion to 1 ÷ distance², then a weighted average.',
      'Report exceedances as a count and a percent: 7 of 28 (25%).',
      'Buffers and overlays show where things coincide, not what caused them.',
      'Review every map with a checklist before it goes out.',
    ],
    words: [
      { term: 'exceedance', means: 'a sample above a regulatory limit or standard' },
      { term: 'MCL', means: 'maximum contaminant level, a legal drinking-water limit set by the EPA' },
      { term: 'clip', means: 'to cut a layer to the boundary of another, such as the sampled area' },
      { term: 'peer review', means: 'a check of your work by someone else before it is used' },
    ],
    homework: {
      deed: 'Review a public environmental map with a checklist',
      how: 'Find a public environmental map online (your state’s water quality map, an air quality map on AirNow, or a county GIS viewer). Run the five-point review checklist from this lesson on it. Write what it does well, one thing missing, and one question you would ask its maker. Save it as a half-page note with the map’s address.',
      link: 'https://www.airnow.gov/',
    },
  },

  // ═══════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'envs202-9',
    title: 'On the job: a city’s outfall inventory',
    minutes: 14,
    goals: [
      'Plan a stormwater outfall survey with a mobile data form',
      'Screen an outfall in dry weather and measure a flow',
      'Report what you found to the program manager',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as people are paid to do it. Today you are a field tech for a small city, and your manager has a request.',
        board: {
          title: 'ENVS 202 · Lesson 9: An outfall inventory',
          lines: [
            'The client: a city stormwater program',
            'The task: map every outfall and screen it',
            'The tools: a phone form, GPS, a bucket and a watch',
            'The result: a map layer and an email',
          ],
        },
      },
      { say: 'In the U.S., many cities hold a stormwater permit under the Clean Water Act, called an MS4 permit. It asks them to find and stop illegal discharges.' },
      { say: 'Storm drains are meant to carry rain. A pipe running on a dry day may carry something else: a broken sewer line or a washer plumbed to the wrong pipe.' },
      {
        say: 'So the city wants every outfall, the end of a storm pipe at a stream, mapped and checked in dry weather. That job is called dry-weather screening.',
        board: {
          title: 'Dry-weather screening',
          lines: [
            'Wait at least 48–72 hours after rain (your permit says)',
            'At each outfall: flowing or dry?',
            'If flowing: flow, odor, color, foam, a quick test',
            'Photo, coordinates, condition of the pipe',
          ],
        },
      },
      { say: 'The work is done on a phone today. Survey123 from Esri, QField for QGIS, and the free Epicollect5 all build a form that drops each record on a map.' },
      {
        say: 'A good form decides the fields before anyone leaves the office. Choices from a list, not free typing, so the data can be counted.',
        board: {
          title: 'The outfall form',
          lines: [
            'ID (OF-001…), date, time, inspector',
            'Location: GPS point and its accuracy',
            'Pipe: material, size, condition (pick list)',
            'Flow: none / trickle / steady, and how much',
            'Odor, color, floatables; photo; notes',
          ],
        },
      },
      {
        check: {
          ask: 'Why should "pipe condition" be a pick list (good, cracked, collapsed) rather than a free text box?',
          replies: [
            'Lists are faster to read in the office, and nothing else',
            'So 200 records use the same words and can be counted and mapped',
            'Because inspectors cannot spell',
          ],
          right: 1,
          why: 'Free text gives "cracked", "crack", "some cracking" and "cracked?" for one thing. A pick list keeps the categories consistent, so the city can count and map them.',
        },
      },
      { say: 'Safety first. Outfalls sit on steep, slippery banks. Work in pairs, wear gloves, and never enter a pipe. That is work for trained crews.' },
      {
        lab: {
          title: 'A pipe running on a dry day',
          at: 1,
          intro: 'Come to the stream table. Marisol has set a small pipe into the bank. It has not rained in our pretend town for four days.',
          steps: [
            {
              do: 'Look at the outfall',
              see: 'A steady thin stream runs from the pipe. The water is slightly gray and there is a ring of white foam where it meets the channel.',
            },
            {
              do: 'Catch the flow in the measuring jug',
              see: 'You hold the jug under the pipe and Marisol starts the watch. The jug reaches the 2-liter line at 8 seconds.',
            },
            {
              do: 'Work out the flow',
              ask: 'Two liters in 8 seconds. What is the flow in liters per minute?',
              replies: ['4 L/min', '15 L/min', '16 L/min', '0.25 L/min'],
              right: 1,
              why: '2 ÷ 8 = 0.25 liters a second, and 0.25 × 60 = 15 liters a minute. Steady flow on a dry day is the sign the program is looking for.',
            },
            {
              do: 'Decide what to do next',
              ask: 'Gray water, foam and a steady flow after four dry days. What does a field tech do?',
              replies: [
                'Follow the pipe uphill and knock on doors to find the source',
                'Record it, photograph it and report it the same day as a suspected illicit discharge',
                'Pour a bleach test into the pipe',
              ],
              right: 1,
              why: 'Your job is to document and report. The city’s program, often with the sewer utility, traces the source. Never put anything into a pipe, and do not confront property owners.',
            },
          ],
          record: 'Write the field record for this outfall as you would type it into the form.',
          after: 'That is a real finding. Programs across the country find broken sewer laterals exactly this way.',
        },
      },
      { say: 'Check the GPS accuracy the phone reports. Under trees or near a tall bank it may say 15 m. Wait, step into the open, or note the accuracy honestly.' },
      {
        solve: {
          title: 'The day’s screening rate',
          prompt: 'On the survey, 60 outfalls were screened in dry weather and 9 were flowing. What percent were flowing?',
          answer: 15,
          unit: '%',
          hints: [
            'Percent = flowing ÷ screened × 100.',
            '9 ÷ 60 = 0.15.',
          ],
          solution: '9 ÷ 60 × 100 = 15%. Report it as "9 of 60 outfalls (15%) were flowing in dry weather."',
        },
      },
      { say: "Fifteen percent flowing is not fifteen percent polluting. Some flows are clean groundwater seeping in. The follow-up sorts them out." },
      { say: 'Then the report. Your manager does not want the whole table in an email. She wants what you found, what needs action, and where the data lives.' },
      {
        say: 'Here is the shape of a good field-day email. Short, specific and with the urgent thing first.',
        board: {
          title: 'The end-of-day email',
          lines: [
            'Subject: Outfall screening, Mill Creek, 14 Oct',
            'Urgent: OF-031 flowing gray with foam, 15 L/min',
            'Summary: 60 screened, 9 flowing, 3 pipes damaged',
            'Data: in the shared layer; photos attached',
            'Next: re-check the 9 in two weeks',
          ],
        },
      },
      {
        check: {
          ask: 'What should come first in the email to your manager?',
          replies: [
            'The suspected illicit discharge at OF-031, which needs action now',
            'A list of all 60 outfalls in order',
            'The weather that day',
          ],
          right: 0,
          why: 'Lead with what needs action. A busy manager may read only the first lines. The full table belongs in the shared data, not the body of the email.',
        },
      },
      {
        note: {
          prompt: 'Write the first two lines of your email to the manager about OF-031.',
          example: 'OF-031 on Mill Creek was flowing at about 15 L/min after four dry days, gray with foam. Photos and coordinates are in the shared layer.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now done a day of real municipal field work: plan, form, screen, report. Many environmental careers start right here.' },
    ],
    recap: [
      'MS4 permits require cities to find illegal discharges; dry-weather flow from a storm pipe is a key sign.',
      'A mobile form with pick lists keeps hundreds of records consistent and mappable.',
      'Flow by bucket and watch: volume ÷ time. Document and report; never enter a pipe or trace it yourself.',
      'The email leads with the urgent finding, then the summary and where the data is.',
    ],
    words: [
      { term: 'outfall', means: 'the end of a pipe where storm water or wastewater enters a stream or lake' },
      { term: 'MS4', means: 'a municipal separate storm sewer system, and the permit that covers it' },
      { term: 'illicit discharge', means: 'anything other than storm water entering a storm drain' },
      { term: 'dry-weather screening', means: 'checking outfalls for flow after a dry spell to find illicit discharges' },
      { term: 'mobile data form', means: 'a phone app form that records each observation with its GPS point' },
      { term: 'confined space', means: 'a space such as a pipe or vault that only trained, equipped crews may enter' },
    ],
    homework: {
      deed: 'Build a five-field mobile form and record three storm drains',
      how: 'In a free app (Epicollect5, or a Google My Maps layer), make a form with five fields: ID, date and time, location, condition (clear / partly blocked / blocked, as a pick list) and a photo. From the sidewalk only, never in the street, record three storm drains near you. Export or screenshot the map.',
      link: 'https://five.epicollect.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'envs202-10',
    title: 'On the job: a parcel screening for a client',
    minutes: 14,
    goals: [
      'Screen a property with public wetland, flood and stream layers',
      'Measure a regulatory buffer and its area',
      'Say clearly what a desktop screening can and cannot decide',
    ],
    steps: [
      {
        say: 'Today you work for a consulting firm. A client wants to buy a 5-acre lot to build on, and asks: are there wetlands, streams or flood zones on it?',
        board: {
          title: 'ENVS 202 · Lesson 10: A parcel screening',
          lines: [
            'The client: a buyer with a 5-acre lot',
            'Public layers: parcels, NWI, FEMA, streams',
            'A buffer from the local rule',
            'A memo with its limits stated',
          ],
        },
      },
      { say: 'Before anyone goes to the site, you do a desktop screening. It costs little and tells the client where the field work must focus.' },
      {
        say: 'These are the public layers almost every U.S. screening starts with. All are free.',
        board: {
          title: 'The layers you pull',
          lines: [
            'County parcels: the property line',
            'National Wetlands Inventory (US Fish & Wildlife)',
            'FEMA flood maps: the 1% annual chance flood',
            'USGS hydrography (NHD): streams and lakes',
            'Soil survey (NRCS): hydric soils',
          ],
        },
      },
      { say: 'Load them in QGIS, all in one coordinate system in meters or feet. Clip each to a little beyond the parcel, so you see what is next door too.' },
      { say: 'Here is what you see. A small stream crosses the back of the lot, with a thin NWI wetland along it. The front half is in FEMA zone X.' },
      {
        say: 'The county rule says: no building within 100 feet of a stream, on either side. So you buffer the stream by 100 feet and clip it to the parcel.',
        board: {
          title: 'The stream buffer',
          lines: [
            'Stream length inside the lot: 400 ft',
            'Buffer: 100 ft on each side',
            'Area ≈ length × 2 × width',
            '1 acre = 43,560 ft²',
          ],
        },
      },
      {
        solve: {
          title: 'How much of the lot is in the buffer?',
          prompt: 'A straight stream runs 400 ft through a lot. The county requires a 100-ft buffer on each side. About how many acres does the buffer cover? (1 acre = 43,560 ft²)',
          answer: 1.84,
          tolerance: 0.02,
          unit: 'acres',
          hints: [
            'The buffer is 400 ft long and 200 ft wide in all.',
            '400 × 200 = 80,000 ft². Divide by 43,560.',
          ],
          solution: '400 ft × (100 + 100) ft = 80,000 ft². 80,000 ÷ 43,560 = 1.84 acres, over a third of the 5-acre lot.',
          after: 'Nearly two acres the client cannot build on. That changes the price they should offer.',
        },
      },
      { say: 'Real streams bend, and a buffer’s ends are rounded. Let the GIS draw it and report the area. Your hand number checks the GIS is about right.' },
      {
        check: {
          ask: 'The GIS reports the buffer as 0.0007 square units. What is the most likely problem?',
          replies: [
            'The stream is very short',
            'The layer is in degrees, so the area is in square degrees, not feet',
            'The county rule is wrong',
          ],
          right: 1,
          why: 'An area of a tiny fraction of a unit is the mark of a geographic CRS. Reproject to a state plane or UTM coordinate system in feet or meters, and measure again.',
        },
      },
      {
        lab: {
          title: 'Layers that disagree',
          at: 0,
          intro: 'Come to the demonstration table. I have printed the lot on clear sheets, one layer each. Stack them and tell me where they agree.',
          steps: [
            {
              do: 'Lay the NWI wetland over the soil map',
              see: 'The wetland polygon follows the stream. The soil map shows a hydric soil there too, and also a second patch of hydric soil at the front corner where NWI shows nothing.',
            },
            {
              do: 'Lay the aerial photo on top',
              see: 'In the spring photo the front corner is darker and green, with what look like cattails. In the summer photo it looks like plain lawn.',
            },
            {
              do: 'Decide what to tell the client',
              ask: 'NWI shows no wetland at the front corner, but the soil and spring photo hint at one. What do you write?',
              replies: [
                'No wetland at the front corner, per NWI',
                'A possible wetland at the front corner; a field delineation is recommended there',
                'The front corner is certainly a protected wetland',
              ],
              right: 1,
              why: 'NWI is drawn mostly from aerial photos and misses many small wetlands. Two hints from other layers mean the corner needs a look on the ground. Do not claim more than the data shows either way.',
            },
          ],
          record: 'Write which layers agreed, which disagreed and what you recommend.',
          after: 'That is the heart of screening: let the layers check each other, and send the field crew to where they disagree.',
        },
      },
      { say: "Note the dates of every layer. NWI for many areas was mapped decades ago, and FEMA maps are revised; check the date of the panel you used." },
      {
        say: 'Here is the limit you must state every time. A desktop screening does not decide where a wetland’s legal edge is. People on the ground do that.',
        board: {
          title: 'What a screening cannot decide',
          lines: [
            'A wetland delineation: done in the field',
            'Three signs: wetland plants, hydric soil, water',
            'Done by a trained, often certified, wetland scientist',
            'Federal jurisdiction: decided by the Army Corps',
          ],
        },
      },
      {
        check: {
          ask: 'The client asks: "So I can build on the front half, right?" What is the honest answer?',
          replies: [
            'Yes, the maps show it is clear',
            'No mapped flood or wetland there, but a field check and the county must confirm it first',
            'No, nothing can ever be built on the lot',
          ],
          right: 1,
          why: 'A screening flags risks; it does not give permission. Say what the layers show and what still has to be confirmed, and by whom. Overpromising is how consultants get sued.',
        },
      },
      { say: "A delineation costs money and takes a site visit, often in the growing season. Your memo tells the client where it is needed and why." },
      { say: 'Ethics matter here. The client is paying you and wants a yes. Your memo must say what the data shows, even when that is not what they hoped.' },
      {
        explain: {
          ask: 'In your own words: why is the National Wetlands Inventory a starting point and not an answer?',
          look: ['aerial', 'miss', 'field', 'delineation'],
          model: 'NWI was mapped mostly from aerial photos at a coarse scale, so it misses small or seasonal wetlands and its edges are approximate. It tells you where to look; only a field delineation can say where a wetland really is.',
        },
      },
      { pause: PAUSE },
      { say: 'A one-page memo, a map with the buffer and the flags, and a plain list of limits. That is what the client pays for.' },
    ],
    recap: [
      'A desktop screening uses parcels, NWI, FEMA flood maps, USGS streams and soils, all in one CRS.',
      'Buffer area ≈ length × both widths; 1 acre is 43,560 ft². Let the GIS measure, and check by hand.',
      'Where layers disagree, recommend a field check there.',
      'A screening flags risk; a field delineation and the agencies decide. Say so in every memo.',
    ],
    words: [
      { term: 'desktop screening', means: 'a first review of a site using public maps and records, before field work' },
      { term: 'NWI', means: 'the National Wetlands Inventory, the U.S. Fish & Wildlife Service’s wetland map' },
      { term: 'wetland delineation', means: 'marking a wetland’s boundary in the field from plants, soil and water' },
      { term: 'hydric soil', means: 'soil formed under saturated conditions, a sign of a wetland' },
      { term: 'flood zone', means: 'an area on a FEMA map with a mapped chance of flooding, such as the 1% annual chance flood' },
      { term: 'setback', means: 'a distance from a feature, such as a stream, within which building is limited' },
    ],
    homework: {
      deed: 'Screen a lot near you with the wetland and flood maps',
      how: 'Pick a property you can find on a map, such as your own block or a park. Look it up on the U.S. Fish & Wildlife Wetlands Mapper and on the FEMA Flood Map Service Center. Write a half-page note: what each layer shows, where they agree or not, and what a field visit would need to confirm. This is practice only; it is not advice to anyone.',
      link: 'https://www.fws.gov/program/national-wetlands-inventory/wetlands-mapper',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'envs202-11',
    title: 'On the job: a stream monitoring day',
    minutes: 14,
    goals: [
      'Plan a field day with a safety plan and a gear list',
      'Decide whether a stream is safe to wade',
      'Score a stream from its insects with the EPT percent',
    ],
    steps: [
      {
        say: 'Today you join a state monitoring crew. Many states sample hundreds of streams a year to report on water quality, and they hire for this.',
        board: {
          title: 'ENVS 202 · Lesson 11: A monitoring day',
          lines: [
            'The plan: the protocol, the sites, the gear',
            'The safety plan, and the wading rule',
            'Water readings and a bug sample',
            'Scoring the stream, and the handoff',
          ],
        },
      },
      { say: 'The crew follows a written protocol, a standard operating procedure, so your site this year matches one sampled by someone else in ten years.' },
      { say: 'Before the trip, a safety plan: who is going, where, when you will be back, and who to call. Someone in the office has a copy.' },
      {
        say: 'This is what goes in the truck on a real monitoring day.',
        board: {
          title: 'Gear and safety list',
          lines: [
            'Meter, calibration standards, spare batteries',
            'Kick net, trays, sample jars, labels, cooler with ice',
            'Waders or boots, a wading belt, gloves, first aid kit',
            'Map, GPS, phone, the safety plan and an emergency contact',
          ],
        },
      },
      { say: 'The rule that has kept many field crews alive: if the water is fast and deep, you do not go in. There is a simple way to judge it.' },
      {
        say: 'Multiply depth in feet by speed in feet per second. A common rule in USGS training says 10 or more is too dangerous to wade.',
        board: {
          title: 'The wading rule of thumb',
          lines: [
            'Depth (ft) × velocity (ft/s)',
            'Under 10: may wade with care, in pairs, with a belt',
            '10 or more: do not wade',
            'Cold, high, cloudy water or bad footing: stay out anyway',
          ],
        },
      },
      {
        check: {
          ask: 'A riffle is 2 ft deep and flowing at 6 ft/s. Using the depth × velocity rule, what do you do?',
          replies: [
            'Wade; it is only knee deep on a tall person',
            'Stay out: 2 × 6 = 12, over the limit of 10',
            'Wade if you hold a partner’s hand',
          ],
          right: 1,
          why: '2 ft × 6 ft/s = 12, above 10. Fast water knocks people off their feet at depths that look harmless. Sample from the bank or come back another day.',
        },
      },
      { say: "Measure velocity with a flow meter, or float an orange over a measured 10 ft and time it. Depth comes from a marked wading rod, from the bank." },
      { say: 'Then the water readings, as in Lesson 2 and Lesson 6. Calibrate, check, read, record. Now the part many people love: the bugs.' },
      {
        lab: {
          title: 'A kick-net sample',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has a tray of creatures from a kick-net sample, kept cold and wet. We sort them.',
          steps: [
            {
              do: 'Pour the sample into the white tray',
              see: 'Leaves and grit, and among them small moving things: flat mayfly nymphs with three tails, stonefly nymphs with two, caddisflies in little cases of sand.',
            },
            {
              do: 'Sort into the ice-cube tray by kind',
              see: 'You sort 150 animals. Mayflies 25, stoneflies 8, caddisflies 12. The rest are midges, worms and snails, which tolerate more pollution.',
            },
            {
              do: 'Count the sensitive ones',
              ask: 'Mayflies, stoneflies and caddisflies are the EPT. How many EPT are in the 150?',
              replies: ['33', '45', '120', '8'],
              right: 1,
              why: '25 + 8 + 12 = 45. Those three orders need clean, oxygen-rich water, so their share is a quick score of stream health.',
            },
            {
              do: 'Return the rest to the stream',
              see: 'In the field, anything not kept for the lab goes back where it came from. Only the sample the protocol asks for is preserved.',
            },
          ],
          record: 'Write why insects can tell you about a stream when a single water reading cannot.',
          after: 'The insects live there all year. They remember a pollution event that a reading on one afternoon would miss.',
        },
      },
      {
        say: 'Here is how the insect score is worked out, and what it is for.',
        board: {
          title: 'Scoring a stream by its insects',
          lines: [
            'Mayflies (E), stoneflies (P), caddisflies (T)',
            'EPT % = EPT animals ÷ all animals × 100',
            'More EPT: cleaner, cooler, oxygen-rich water',
            'Compare with your state’s reference streams',
          ],
        },
      },
      {
        solve: {
          title: 'EPT percent',
          prompt: 'A kick-net sample holds 150 animals, of which 45 are mayflies, stoneflies or caddisflies (EPT). What percent are EPT?',
          answer: 30,
          unit: '%',
          hints: [
            'EPT percent = EPT ÷ total × 100.',
            '45 ÷ 150 = 0.3.',
          ],
          solution: '45 ÷ 150 × 100 = 30%. Each state compares this with its own reference streams to call it good, fair or poor.',
          after: 'Thirty percent. Whether that is good depends on the region, which is why states keep reference sites.',
        },
      },
      { say: "Many states use a fuller score, an index of several measures. EPT percent is one piece of it, and the easiest to learn first." },
      { say: 'At the end of the day comes the handoff: samples to the lab with their custody form, data uploaded the same day, and a note on anything odd.' },
      {
        check: {
          ask: 'At one site you saw a dead fish and an oily sheen, which were not on the protocol. What do you do?',
          replies: [
            'Ignore it; it is not on the form',
            'Photograph it, note place and time, and tell your supervisor the same day',
            'Collect the fish and take it home to examine',
          ],
          right: 1,
          why: 'Unexpected findings go in the notes and up the chain at once; your agency may need to respond. In the U.S., oil and chemical spills can also be reported to the National Response Center.',
        },
      },
      {
        note: {
          prompt: 'Write the safety plan for a stream visit of your own: who, where, when back, who to call, and the wading rule.',
          example: 'Me and Sam, Mill Creek at the Elm St bridge, 9–11 AM, back by noon. Mom has the plan. Bank only; depth × speed under 10 or we do not wade.',
        },
      },
      { pause: PAUSE },
      { say: 'Protocols, safety plans and handoffs are the job as much as the readings. Crews who do them well are the ones who get hired back.' },
    ],
    recap: [
      'Monitoring follows a written protocol so data matches across years and people.',
      'Always a safety plan; do not wade where depth (ft) × velocity (ft/s) is 10 or more.',
      'EPT percent (mayflies, stoneflies, caddisflies ÷ all) scores a stream from its insects.',
      'Hand off the same day: samples with custody, data uploaded, odd findings reported.',
    ],
    words: [
      { term: 'SOP', means: 'standard operating procedure, the written steps every crew follows' },
      { term: 'safety plan', means: 'who is going where, when they are due back and who to call' },
      { term: 'kick net', means: 'a net held downstream while the bed is stirred, to catch stream insects' },
      { term: 'macroinvertebrate', means: 'an animal without a backbone big enough to see, such as a stream insect' },
      { term: 'EPT', means: 'mayflies, stoneflies and caddisflies, insects sensitive to pollution' },
      { term: 'reference site', means: 'a little-disturbed stream used to judge what "good" looks like in a region' },
    ],
    homework: {
      deed: 'Write a one-page safety plan and gear list for a stream visit',
      how: 'Choose a stream or pond with a safe public bank near you. Write a one-page plan: who goes (never alone), the place and access point, times, who has a copy, the gear list, and your rules (bank only, the wading rule, wash hands after). If you go, stay on the bank and just look and record what you see. Keep the plan.',
      link: 'https://www.epa.gov/national-aquatic-resource-surveys/indicators-benthic-macroinvertebrates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'envs202-12',
    title: 'On the job: data, metadata and the report',
    minutes: 14,
    goals: [
      'Compare results with a water quality criterion using a geometric mean',
      'Package a map layer with its metadata and data dictionary',
      'Write a clear summary email to a client',
    ],
    steps: [
      {
        say: 'Last case of this unit. A lake association hired your firm to sample their swimming beach for E. coli all summer. Now they want the answer.',
        board: {
          title: 'ENVS 202 · Lesson 12: The deliverables',
          lines: [
            'Compare with the standard, the right way',
            'The data package: layer, dictionary, metadata',
            'The report and the email',
            'Honesty about limits and bad news',
          ],
        },
      },
      { say: 'Bacteria counts jump around by tenfold from day to day. So the EPA’s recreational criteria use a geometric mean, which handles big swings fairly.' },
      {
        say: 'The 2012 EPA criteria for E. coli: a geometric mean of 126 per 100 mL. States set their own standards, many based on this. Check your state.',
        board: {
          title: 'Geometric mean',
          lines: [
            'GM = (x₁ × x₂ × … × xₙ)^(1/n)',
            'Three samples: the cube root of their product',
            'EPA 2012: E. coli GM 126 cfu/100 mL',
            'Your state’s standard is the one that applies',
          ],
        },
      },
      {
        solve: {
          title: 'Is the beach over the line?',
          prompt: 'Three E. coli samples at the beach read 100, 200 and 400 cfu/100 mL. What is their geometric mean?',
          answer: 200,
          unit: 'cfu/100 mL',
          hints: [
            'Multiply them: 100 × 200 × 400 = 8,000,000.',
            'Take the cube root. 200 × 200 × 200 = 8,000,000.',
          ],
          solution: '100 × 200 × 400 = 8,000,000. The cube root is 200 cfu/100 mL, above the 126 benchmark. The ordinary mean would be 233.',
          after: 'Above 126. That is a finding the association must hear clearly, along with how few samples it rests on.',
        },
      },
      {
        check: {
          ask: 'Why do bacteria standards use a geometric mean instead of an ordinary average?',
          replies: [
            'It is always smaller, so beaches pass more often',
            'One huge count swamps an ordinary average; a geometric mean weighs fold-changes evenly',
            'It is easier to compute by hand',
          ],
          right: 1,
          why: 'Bacteria counts swing over orders of magnitude. An ordinary mean is pulled toward the one giant day; a geometric mean treats a tenfold rise and a tenfold fall evenly.',
        },
      },
      { say: "Report the number of samples beside the mean, and each week’s value in a table. A reader should be able to redo your math." },
      { say: 'Now the data package. The client, or an agency, may use your layer for years. It must make sense to someone who never met you.' },
      {
        say: 'A data dictionary says what every column means. Metadata says who made the data, when, how, and in what coordinate system.',
        board: {
          title: 'What goes in the package',
          lines: [
            'The layer: GeoPackage or shapefile, one CRS',
            'Data dictionary: each field, its unit, allowed values',
            'Metadata: who, when, method, CRS, accuracy, limits',
            'Standards: FGDC or ISO 19115 if an agency asks',
            'QA summary: duplicates, blanks, failed checks',
          ],
        },
      },
      { say: 'A GeoPackage is one open file holding layers and tables. A shapefile is older and is split into several files that must travel together.' },
      {
        check: {
          ask: 'A colleague emails only the .shp file of a shapefile. The client cannot open it. Why?',
          replies: [
            'A shapefile needs its companion files, such as .shx, .dbf and .prj, sent with it',
            'Shapefiles only open on the day they are made',
            'The client needs a paid GIS program',
          ],
          right: 0,
          why: 'A shapefile is several files with one name. Without .shx and .dbf it will not open, and without .prj the GIS does not know its coordinate system. Zip them together, or use a GeoPackage.',
        },
      },
      { say: 'The report has a fixed shape in most firms: summary, methods, results, discussion, limits, and appendices with the raw data and the QA results.' },
      {
        say: 'Then the email, which most people read instead of the report. Lead with the answer in plain words, then the action, then the limits.',
        board: {
          title: 'The client email',
          lines: [
            'Answer first: over the benchmark on 3 of 5 weeks',
            'What it means in plain words',
            'What to do: talk to the county health department',
            'Limits: how many samples, which weeks',
            'Where the report and data are',
          ],
        },
      },
      { say: "Name the standard you compared with, its source and its year. Standards change, and a reader next year must know which one you used." },
      { say: 'Bad news is part of the job. You do not soften a result to keep a client. You also do not scare them; you say what you know and what you do not.' },
      {
        code: {
          title: 'The summary email',
          kind: 'write',
          prompt: 'Write a short email to the lake association giving the result: the beach’s E. coli geometric mean was 200 cfu/100 mL against a benchmark of 126. Say what it means, one next step, and one limit.',
          starter: 'Hi, the beach is dirty. See attached.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Gives the result (200)', uses: '\\b200\\b' },
            { name: 'Names the benchmark (126)', uses: '\\b126\\b' },
            { name: 'Names a next step (health department, sample, sign)', uses: 'health|sample|resample|sign|advis', flags: 'i' },
            { name: 'States a limit (samples, weeks, only)', uses: 'limit|only|few|weeks|samples', flags: 'i' },
            { name: 'Does not say "dirty"', lacks: 'dirty', flags: 'i' },
          ],
          hints: [
            'Start with the result as a number and the benchmark it is compared with.',
            'Then one sentence on what it means, one on what to do next (talk to the county health department), and one on the limits (how many samples).',
          ],
          solution: 'Dear Lake Association board,\n\nOur summer sampling found an E. coli geometric mean of 200 cfu/100 mL at the swimming beach, above the EPA benchmark of 126 that many states use. In plain terms, swimmers there faced a higher risk of getting sick than the benchmark is meant to allow.\n\nWe recommend you share these results with the county health department, which decides on beach advisories, and keep sampling weekly next summer. One limit: this rests on fifteen samples over five weeks, so it shows a pattern, not a cause.\n\nThe full report and data are in the shared folder.\n\nBest regards,\nSam Rivera',
          review: 'Look for the result and benchmark as numbers first, a plain meaning, one next step and one honest limit, in a calm tone without alarm or vagueness.',
          after: 'Clear, calm and honest. That is the email a client keeps and forwards.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a data layer need a data dictionary and metadata before you hand it over?',
          look: ['units', 'method', 'coordinate', 'reuse'],
          model: 'Without them nobody else can tell what each column means, what units it is in, how it was collected or what coordinate system it uses, so the data cannot be checked or reused safely once I am gone.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Unit 3. Next is your own project, start to finish, done in real life in your own neighborhood.' },
    ],
    recap: [
      'Bacteria are judged by a geometric mean; EPA’s 2012 E. coli benchmark is 126 per 100 mL, and your state’s standard applies.',
      'A data package holds the layer, a data dictionary, metadata and the QA results.',
      'Send a shapefile with all its parts, or use one GeoPackage file.',
      'The email gives the answer first, the action, the limits and where the data is; bad news plainly.',
    ],
    words: [
      { term: 'geometric mean', means: 'the nth root of the product of n numbers, used for counts that swing widely' },
      { term: 'cfu', means: 'colony-forming units, a count of live bacteria grown from a sample' },
      { term: 'metadata', means: 'data about data: who made it, when, how and in what coordinate system' },
      { term: 'data dictionary', means: 'a list of every field in a table with its meaning, unit and allowed values' },
      { term: 'GeoPackage', means: 'an open, single-file format for map layers and tables' },
      { term: 'deliverable', means: 'something a client is promised and handed at the end of a job' },
    ],
    homework: {
      deed: 'Write a data dictionary and metadata page for your storm drain layer',
      how: 'Take the three storm drains you recorded in Lesson 9 (or any small table of your own). Write a data dictionary: each field, what it means, its unit or allowed values. Then a metadata paragraph: who made it, when, how, the coordinate system, how accurate the points are and one limit. Save both as one page.',
      link: 'https://www.fgdc.gov/metadata',
    },
  },

  // ═══════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'envs202-13',
    title: 'Project: plan a neighborhood storm drain survey',
    minutes: 14,
    goals: [
      'Write a project question and a study area you can reach safely',
      'Design the survey: which drains, which fields, how many',
      'Set up a free mobile form or map layer to record it',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, your own project. Over four sittings you will survey the storm drains in your neighborhood and map what you find.',
        board: {
          title: 'ENVS 202 · Lesson 13: Plan your survey',
          lines: [
            'The project: a mapped storm drain survey',
            'Plan (today) · Do · Check and improve · Show',
            'Every step done in real life, and yours to keep',
            'A map and one page anyone can read',
          ],
        },
      },
      { say: 'Why storm drains? What goes into them, from litter to leaves to oil, flows to the nearest stream with no treatment in most U.S. towns.' },
      { say: 'Blocked drains also flood streets. Cities want to know where the problems are, and a careful map from a resident is genuinely useful to them.' },
      { say: 'You will use everything from this class: a sampling design, a field form, coordinates, QA checks, a summary, a map and a short report.' },
      {
        say: 'Start with the question. Make it one you can answer from the sidewalk in an hour or two.',
        board: {
          title: 'A good project question',
          lines: [
            'Too big: "Is my town’s water polluted?"',
            'Better: "How many drains along my route are blocked,',
            'and how much litter lies within 3 m of each?"',
            'Names: the measure, the place, the time',
          ],
        },
      },
      {
        check: {
          ask: 'Which question suits this project best?',
          replies: [
            'On my 1 km loop, which drains are blocked and how much litter is near each, one weekend?',
            'Does storm water cause cancer?',
            'Where does all the water in my state go?',
          ],
          right: 0,
          why: 'It names the place (a 1 km loop), the measures (blocked or not, a litter count) and the time (one dry weekend), and it can be done in two sittings from a sidewalk. The others are far too big.',
        },
      },
      { say: 'Next the study area. Choose a loop of public sidewalk you can walk, about half a kilometer to two. Draw it on a map before you go.' },
      {
        say: 'The rules for safety and the law are short and not optional.',
        board: {
          title: 'Ground rules',
          lines: [
            'Public sidewalks only; never stand in the street',
            'Never lift a grate or reach into a drain',
            'Gloves if you touch anything; do not pick up sharps',
            'Daylight, and tell someone your route',
            'Do not photograph people or private yards',
          ],
        },
      },
      { say: 'Now the design. On a short loop you can take every drain, a census. On a long one, take every second or third drain, a systematic sample.' },
      {
        solve: {
          title: 'How many drains?',
          prompt: 'Your loop is 1,200 m of street, and on your block drains sit about every 80 m along one side. About how many drains will you survey on that side?',
          answer: 15,
          unit: 'drains',
          hints: [
            'Drains = length ÷ spacing.',
            '1,200 ÷ 80 = ?',
          ],
          solution: '1,200 ÷ 80 = 15 drains. A census of 15 is a fine size for one sitting; if both sides have drains, plan on about 30.',
          after: 'Fifteen to thirty is a good size: enough to see a pattern, few enough to do well.',
        },
      },
      {
        say: 'Then the form. Decide every field now, with pick lists where you can, as the city’s form did in Lesson 9.',
        board: {
          title: 'Your data dictionary',
          lines: [
            'ID (D-01…), date, time, GPS point and its accuracy',
            'Condition: clear / partly blocked / blocked',
            'Litter: count of items within 3 m of the grate',
            'Marked "drains to stream"? yes / no',
            'Photo of the grate; notes',
          ],
        },
      },
      { say: 'The litter count needs a rule, or two people count differently. Count items bigger than a bottle cap, within 3 m of the grate, on your side only.' },
      { say: 'Use a free tool: Epicollect5 builds a phone form with GPS; Google My Maps or QGIS with QField works too. Make the form now and try one record at home.' },
      {
        check: {
          ask: 'Why write the litter-count rule down before the first drain?',
          replies: [
            'So every drain is counted the same way, and someone else could repeat it',
            'So the form looks longer',
            'Because apps require it',
          ],
          right: 0,
          why: 'A rule fixed in advance keeps the counts comparable from drain to drain and person to person. Changing the rule halfway would make the early and late counts mean different things.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan in one short paragraph: the place (your loop), your question, your design (census or every nth drain), your counting rule and the tool you will record with.',
          starter: 'I will look at some drains.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Asks a question (a question mark)', uses: '\\?' },
            { name: 'Names the design (census, every, systematic)', uses: 'census|every|systematic', flags: 'i' },
            { name: 'Gives a distance for the counting rule (m or meters)', uses: '\\d+\\s*(m|meters|metres|feet|ft)\\b', flags: 'i' },
            { name: 'Names a tool (Epicollect, My Maps, QGIS, QField)', uses: 'Epicollect|My Maps|QGIS|QField|Survey123', flags: 'i' },
          ],
          hints: [
            'Say where the loop is and how long, then write the question ending in a question mark.',
            'Add: "I will take a census of every drain…", the rule ("items bigger than a bottle cap within 3 m of the grate") and the app.',
          ],
          solution: 'I will survey the storm drains on a 1.2 km loop of sidewalk around Oak Park, near my home. My question is: how many drains on this loop are blocked, and how much litter lies near each one on a dry weekend? I will take a census of every drain on both sides of the street, about 30 in all. At each drain I will count items bigger than a bottle cap within 3 m of the grate. I will record each drain with a photo and GPS point in Epicollect5.',
          review: 'Look for a reachable place, an answerable question, a stated design, a counting rule with a distance and a named tool.',
          after: 'That is a plan someone else could carry out. That is the test of a plan.',
        },
      },
      {
        note: {
          prompt: 'Write the four sittings of your project and what each will produce.',
          example: 'Plan: question, loop, form. Do: 30 drains recorded. Check: cleaned table, recount, map. Show: one-page map and summary.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself, made real: the loop drawn, the form built and tested. Next sitting, you walk it.' },
    ],
    recap: [
      'The project: a mapped survey of the storm drains on a loop you can walk.',
      'A question you can answer from the sidewalk: blocked or not, and litter near each.',
      'A census or every nth drain; a counting rule fixed in advance; a form with pick lists.',
      'Public sidewalks only, never in the street or a drain, in daylight, with someone told.',
    ],
    words: [
      { term: 'storm drain', means: 'a street inlet that carries rain to a stream, usually with no treatment' },
      { term: 'census', means: 'measuring every unit in the population, not a sample of them' },
      { term: 'study area', means: 'the boundary of the place your project covers' },
      { term: 'protocol', means: 'the written rules for how each measurement is taken' },
      { term: 'pilot record', means: 'a first trial entry, made to test the form before real data' },
    ],
    homework: {
      deed: 'Draw your survey loop and build and test your drain form',
      how: '1. Draw your loop on Google My Maps or QGIS and measure its length. 2. Write your question, design and counting rule on one page. 3. Build the form (ID, date and time, GPS, condition pick list, litter count, "drains to stream" mark, photo, notes) in Epicollect5 or a My Maps layer. 4. Make one test record at your own front door, then delete it. Keep the plan page.',
      link: 'https://five.epicollect.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'envs202-14',
    title: 'Project: walk the loop and record the drains',
    minutes: 14,
    goals: [
      'Record every drain on your loop with the same method',
      'Build in a recount of some drains as your duplicate',
      'Work out litter per 100 m of street from your counts',
    ],
    steps: [
      {
        say: 'Today you do the survey. Plan in hand, form on the phone, gloves in your pocket. Let us go through how a careful day in the field runs.',
        board: {
          title: 'ENVS 202 · Lesson 14: Do the survey',
          lines: [
            'Before you go: weather, battery, route, a person told',
            'At each drain: the same steps, every time',
            'The recount: your duplicate',
            'Before you leave: check the records',
          ],
        },
      },
      { say: 'Pick a dry day, ideally two or three days after rain, so a blocked drain is not just a puddle. Write down when it last rained.' },
      { say: 'Charge the phone. Open the form and the map, and check the GPS has a fix before the first drain. Note the accuracy it reports.' },
      {
        say: 'At every drain, the same steps in the same order. Doing them the same way is what makes 30 drains into one data set.',
        board: {
          title: 'At each drain',
          lines: [
            '1. Stand on the sidewalk, facing the grate',
            '2. Wait for the GPS; note its accuracy',
            '3. Condition from the pick list',
            '4. Count litter within 3 m by your rule',
            '5. Photo of the grate; save; next drain',
          ],
        },
      },
      {
        lab: {
          title: 'A practice drain at the table',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has laid out a grate and a 3-meter circle of tape with some rubbish in it. Practice your count here first.',
          steps: [
            {
              do: 'Count the items bigger than a bottle cap',
              see: 'Two cans, a chip bag, a plastic lid, three cigarette butts, a sandwich wrapper and a scatter of tiny bits of foam and paper.',
            },
            {
              do: 'Apply your rule to the cigarette butts',
              ask: 'Your rule is items bigger than a bottle cap. Cigarette butts are about that size. What should you do?',
              replies: [
                'Decide now, write the decision into the rule, and apply it at every drain',
                'Count them at drains that look dirty and skip them at clean ones',
                'Decide later at your desk',
              ],
              right: 0,
              why: 'Edge cases always turn up. Decide once, add it to the protocol, and apply it everywhere. If you change your mind later, every drain counted before must be recounted.',
            },
            {
              do: 'Count with butts included, foam bits left out',
              ask: 'Two cans, a bag, a lid, three butts and a wrapper. What is the count?',
              replies: ['5', '8', '9', '12'],
              right: 1,
              why: '2 + 1 + 1 + 3 + 1 = 8. The tiny foam and paper bits are below the rule’s size and are not counted, but you might mention them in notes.',
            },
            {
              do: 'Have Marisol count the same circle',
              see: 'She counts 8 as well. Two people, one rule, the same answer. That is what you are aiming for.',
            },
          ],
          record: 'Write your final counting rule, including what you decided about cigarette butts.',
          after: 'Rules meet the real world at the first drain. Write down every decision, and the data stays honest.',
        },
      },
      {
        say: "Write the edge cases into the protocol as you decide them. By the third drain you will have two or three.",
        board: {
          title: "Edge cases, decided once",
          lines: [
            "Cigarette butts: counted",
            "Leaves and twigs: not litter",
            "Item half inside the 3 m circle: counted",
            "Grate under a parked car: marked missing, noted",
          ],
        },
      },
      { say: 'Do not change the rule halfway. If you find a case it does not cover, decide, write it in your notes, and use the same decision for every drain after.' },
      { say: "If a car is parked over a drain, do not crawl under it. Mark it not reached, with the reason, and come back another day if you can." },
      { say: 'Now the duplicate. At the end, go back to about one drain in ten and count again without looking at your first number.' },
      {
        solve: {
          title: 'How many to recount?',
          prompt: 'You recorded 24 drains. You plan to recount 10% of them, rounding up to a whole drain. How many drains do you recount?',
          answer: 3,
          unit: 'drains',
          hints: [
            '10% of 24 = 2.4.',
            'Round up to the next whole drain.',
          ],
          solution: '24 × 0.10 = 2.4, rounded up to 3. Pick the three by chance from your list, not the three nearest the end of the walk.',
          after: 'Three recounts. Choose them by chance, as everything else.',
        },
      },
      {
        check: {
          ask: 'Which three drains should you recount?',
          replies: [
            'The three closest to home, to save time',
            'Three picked by chance from your list of 24',
            'The three that had the most litter',
          ],
          right: 1,
          why: 'Picking the closest or the dirtiest makes the check lean one way. A random three tests your method fairly across the loop.',
        },
      },
      { say: 'Also record the length of street you actually walked. Litter per drain depends on how far apart drains are; litter per 100 m of street does not.' },
      { say: "Walk at your own pace. Thirty drains take about an hour and a half. Rushing the last ten is how counts drift at the end of a day." },
      {
        say: 'Here is how to turn counts into a rate you can compare with a friend’s street or next month’s walk.',
        board: {
          title: 'Litter per 100 m of street',
          lines: [
            'rate = total items ÷ street length (m) × 100',
            'Example: 84 items along 600 m',
            '84 ÷ 600 × 100 = 14 items per 100 m',
            'Compare streets by the rate, not the raw count',
          ],
        },
      },
      {
        solve: {
          title: 'A litter rate',
          prompt: 'On one street you counted 126 litter items along 900 m of sidewalk. How many items is that per 100 m?',
          answer: 14,
          unit: 'items per 100 m',
          hints: [
            'Rate = items ÷ length × 100.',
            '126 ÷ 900 = 0.14, then × 100.',
          ],
          solution: '126 ÷ 900 × 100 = 14 items per 100 m of street.',
        },
      },
      { say: 'Before you go home, scroll the records. A missing photo, a blank count, a point on someone’s roof? Fix it now, while you are standing there.' },
      {
        check: {
          ask: 'At home you see drain D-17 has no litter count. What is the best fix?',
          replies: [
            'Guess a number close to its neighbors',
            'Leave it blank and mark it missing in the notes, or go back and count it',
            'Delete the drain from the data',
          ],
          right: 1,
          why: 'Never invent data. A blank marked as missing is honest. Go back and count it if you can. Deleting it hides a drain that exists.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you report litter per 100 m of street and not only litter per drain?',
          look: ['rate', 'spacing', 'compare', 'length'],
          model: 'Drains are spaced differently on different streets, so litter per drain depends on spacing. Items per 100 m of street is a rate that lets me compare streets of any length or drain spacing fairly.',
        },
      },
      { pause: PAUSE },
      { say: 'Walk the loop this week. Next sitting you check what you have and make it better before anyone sees it.' },
    ],
    recap: [
      'Survey on a dry day, the same steps in the same order at every drain.',
      'Write down every new counting decision and apply it to every drain after.',
      'Recount about 10% of drains, chosen by chance, as your duplicate.',
      'Report litter per 100 m of street; never fill a blank with a guess.',
    ],
    words: [
      { term: 'field duplicate', means: 'a second measurement taken the same way, to test how repeatable the method is' },
      { term: 'rate', means: 'a count divided by an amount, such as items per 100 m of street' },
      { term: 'edge case', means: 'a case the rule did not plan for, decided once and written down' },
      { term: 'missing value', means: 'a blank left honestly where no measurement was made' },
    ],
    homework: {
      deed: 'Walk your loop and record every drain with your form',
      how: 'On a dry day, in daylight, tell someone your route and walk your loop on the sidewalk. Record every drain (or every nth) with your form: GPS, condition, litter count by your rule, a photo of the grate. Recount 10% chosen by chance. Note the date of the last rain and the length walked. Never step into the street or touch a drain. Export or save the records.',
      link: 'https://five.epicollect.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'envs202-15',
    title: 'Project: check, clean and map your data',
    minutes: 14,
    goals: [
      'Clean the table: points, blanks, units and typos',
      'Judge your recounts and summarize the counts',
      'Make a draft map and improve it with the review checklist',
    ],
    steps: [
      {
        say: 'You have the records. Today you check them, clean them and make a first map. Then you make it better. This is the step most projects skip.',
        board: {
          title: 'ENVS 202 · Lesson 15: Check and improve',
          lines: [
            'Clean the table (keep the raw copy)',
            'Judge the recounts',
            'Summarize: median, mean, range',
            'Draft map, review, improve',
          ],
        },
      },
      { say: 'First rule of cleaning: save the raw export untouched, and work on a copy. Write each change in a short log, so you could undo it.' },
      {
        say: 'Then go down the table with this list. Most errors are one of these.',
        board: {
          title: 'Cleaning list',
          lines: [
            'Points: on the map, on your street?',
            'Duplicates: one drain saved twice?',
            'Blanks: marked missing, not zero',
            'Pick lists: one spelling for each choice',
            'Every change written in a cleaning log',
          ],
        },
      },
      {
        lab: {
          title: 'A messy table at the shelf',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has printed last year’s student table of 26 drains, and three rows have problems. Find them.',
          steps: [
            {
              do: 'Plot the points on the printed map',
              see: 'Twenty-five dots line the streets of the loop. The 26th, D-09, is not on the printed map at all. Zoomed out, it lands on the far side of the world.',
            },
            {
              do: 'Look at D-09’s coordinates',
              ask: 'Its longitude is 122.41 while all the others are about −122.41. What happened?',
              replies: [
                'The minus sign was lost; the fix is −122.41, checked against its photo',
                'The drain is really in the lake',
                'GPS noise; delete the drain',
              ],
              right: 0,
              why: 'A lost minus sign throws a western point to the other side of the globe. Fix it only where the photo or notes confirm where it was, and write the fix in the log.',
            },
            {
              do: 'Scan the litter column',
              see: 'D-14 and D-15 have the same time, photo and point. One drain was saved twice. D-21 shows 0 litter where the notes say "forgot to count".',
            },
            {
              do: 'Write the three fixes in the log',
              see: 'D-09: longitude sign fixed, confirmed by photo. D-15: duplicate of D-14, removed. D-21: litter changed from 0 to missing.',
            },
          ],
          record: 'Write one line of your own cleaning log in the same shape.',
          after: 'Three problems in 26 rows is normal. Finding them before your reader does is the job.',
        },
      },
      { say: "Keep the photo for every fix. A change you can prove with a photo is a correction. A change you cannot prove is a guess." },
      { say: 'Now the recounts. For each pair, the relative percent difference from Lesson 6: the gap divided by the average, times 100.' },
      {
        solve: {
          title: 'Judge a recount',
          prompt: 'Drain D-05 had 12 litter items on your walk and 10 on the recount. What is the relative percent difference, to one decimal?',
          answer: 18.2,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Gap = 2. Average = 11.',
            '2 ÷ 11 × 100 = ?',
          ],
          solution: 'Gap = 12 − 10 = 2. Average = 11. RPD = 2 ÷ 11 × 100 = 18.2%. With small counts, a gap of one or two gives a large percent; say so.',
          after: 'Eighteen percent, from a gap of two items. Small counts make RPD jumpy, so also report the plain gaps.',
        },
      },
      { say: 'If recounts differ a lot, look for why. Was litter blown in or swept away between the visits? Was the 3 m circle judged differently? Write it down.' },
      { say: 'Now summarize. Litter counts nearly always have a few very high drains, by a bus stop or a shop, so the median often tells the typical story best.' },
      {
        solve: {
          title: 'Median and mean',
          prompt: 'Seven drains have litter counts of 2, 3, 3, 5, 6, 8 and 40. What is the median?',
          answer: 5,
          unit: 'items',
          hints: [
            'The counts are already sorted. The median is the middle one of seven.',
            'The fourth value is the middle.',
          ],
          solution: 'Sorted: 2, 3, 3, 5, 6, 8, 40. The fourth is 5, the median. The mean is 67 ÷ 7 ≈ 9.6, pulled up by the 40 at one drain.',
          after: 'Report both, and name the 40: where is it, and why might it be there?',
        },
      },
      {
        check: {
          ask: 'One drain by a bus stop had 40 items, far above the rest. What do you do with it?',
          replies: [
            'Delete it so the map looks consistent',
            'Keep it, check its photo, and name it as a hotspot in the report',
            'Change it to the median, 5',
          ],
          right: 1,
          why: 'An outlier that is real is often the finding. Check it is not a typo, then keep it and say why it might be high. A hotspot is exactly what a city would want to know.',
        },
      },
      {
        say: "Write the summary as a small table first. The map shows where; the table gives the numbers behind it.",
        board: {
          title: "The summary table",
          lines: [
            "Drains surveyed: 24 · blocked: 6 (25%)",
            "Litter: median 5, mean 9.6, range 2–40",
            "Rate: 14 items per 100 m of street",
            "Recounts: 3, RPD 0–18%",
          ],
        },
      },
      {
        say: 'Now the draft map: drains as dots, sized or colored light to dark by litter, a different symbol for blocked drains, your loop as a line.',
        board: {
          title: 'The draft map',
          lines: [
            'Dots: litter count, light to dark (one hue)',
            'Symbol: blocked drains, with a legend',
            'Loop drawn; base map light and quiet',
            'Title, legend, scale, date, source, CRS',
          ],
        },
      },
      { say: 'Then review it with the checklist from Lesson 8. Points where taken? Totals match the table? Rates where areas differ? Title, legend, source?' },
      { say: "Use one color from light to dark for the litter, as in Lesson 4. A rainbow scale invites the reader to see categories that are not there." },
      { say: 'Then the best test there is: show it to one person who knows nothing about it. Ask what it shows. Whatever they get wrong is what you fix.' },
      {
        check: {
          ask: 'Your friend looks at the map and says, "So the red ones are the dangerous drains?" What should you change?',
          replies: [
            'Nothing; your friend should read more carefully',
            'The legend and title, so it is clear the color is litter count, not danger',
            'Make all the dots the same color',
          ],
          right: 1,
          why: 'If a fresh reader gets it wrong, the map is unclear, not the reader. A legend that says "Litter items within 3 m of grate" and a plain title fix it.',
        },
      },
      {
        note: {
          prompt: 'List the three changes you made to your map after the review and the outside reader.',
          example: 'Legend now says what the color means. Blocked drains get an X. The D-09 point moved after the sign fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Clean table, judged recounts, a summary and a map that a stranger understood. Next sitting, you finish it and show it.' },
    ],
    recap: [
      'Keep the raw data; clean a copy and log every change.',
      'Fix lost signs and duplicates only where photos or notes confirm; blanks are missing, never zero.',
      'Judge recounts by RPD and the plain gap; report median and mean, and name real outliers.',
      'Review the draft map with the checklist and one fresh reader, then fix what confused them.',
    ],
    words: [
      { term: 'raw data', means: 'the records exactly as collected, kept untouched' },
      { term: 'cleaning log', means: 'a written list of every change made to the data, and why' },
      { term: 'hotspot', means: 'a place where values are much higher than around it' },
      { term: 'symbology', means: 'how a map layer is drawn: its colors, sizes and symbols' },
    ],
    homework: {
      deed: 'Clean your drain data, judge the recounts and make a draft map',
      how: 'Save your raw export and work on a copy. Run the cleaning list and write every change in a log. Compute the RPD for each recount, and the median, mean and range of litter, and the percent of drains blocked. Make a draft map in Google My Maps or QGIS with a legend, title, date and source. Show it to one person and fix what confused them.',
      link: 'https://docs.qgis.org/latest/en/docs/training_manual/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'envs202-16',
    title: 'Project: finish it, share it and name it',
    minutes: 14,
    goals: [
      'Finish a one-page map and summary of your survey',
      'Share the useful findings with the people who can act',
      'Describe the project on a résumé and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last sitting. Today the survey becomes something finished: one page you can hand to anyone, and a line you can put on a résumé.',
        board: {
          title: 'ENVS 202 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'Sharing what someone can act on',
            'Naming it on a résumé or in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the page. One side, a map on top and five short parts underneath. Anyone should be able to read it in two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, your name, date, place',
            'Map: drains by litter, blocked drains marked',
            'Question and method in three lines',
            'Findings: numbers, with counts',
            'Limits, and one recommendation',
          ],
        },
      },
      { say: 'Findings are numbers with their counts. "6 of 24 drains (25%) were blocked." "Median litter was 5 items, but one drain by the bus stop had 40."' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Of the 24 drains on your loop, 6 were partly or fully blocked. What percent is that?',
          answer: 25,
          unit: '%',
          hints: [
            'Percent = blocked ÷ total × 100.',
            '6 ÷ 24 = 0.25.',
          ],
          solution: '6 ÷ 24 × 100 = 25%. Write it as "6 of 24 drains (25%) were partly or fully blocked."',
        },
      },
      { say: 'Limits are honest and short. One dry weekend, one loop, one observer, litter counted by a written rule. Say it, and the reader trusts the rest more.' },
      { say: 'A recommendation is one thing someone could do. Ask the city to clear the six blocked drains, or ask for a trash can at the bus stop.' },
      {
        say: 'Now share it with someone who can act. Most U.S. cities take reports through 311, a phone app or a public works web form.',
        board: {
          title: 'Sharing what is useful',
          lines: [
            'Blocked drains: report each one to 311 or public works',
            'Give the location, a photo and the date',
            'Many cities run adopt-a-drain programs',
            'Share the page with a neighbor or community group',
          ],
        },
      },
      {
        check: {
          ask: 'You find a blocked drain with deep standing water after a storm. What is the right action?',
          replies: [
            'Wade in and pull the blockage out',
            'Report it to the city through 311 or public works, with the place and a photo',
            'Lift the grate to see what is blocking it',
          ],
          right: 1,
          why: 'Clearing a flooded drain is the city’s work: the water can hide hazards and the grate is heavy. A clear report with a location and photo is what gets it fixed.',
        },
      },
      { say: 'Adopt-a-drain programs let residents keep the leaves off a drain on their own street, from the curb, with a rake. Check if your city has one.' },
      { say: 'Now the part people forget: telling others what you can do. This project used real field and GIS skills, and you can say so plainly.' },
      {
        say: 'A résumé line starts with a verb, names the tools, and gives a number. It is short and true.',
        board: {
          title: 'On a résumé',
          lines: [
            'Designed and ran a survey of 24 storm drains',
            'with a mobile form (Epicollect5) and GPS;',
            'cleaned and mapped the data in QGIS',
            'and reported 6 blocked drains to the city',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a time you collected data." Which answer is strongest?',
          replies: [
            'I like being outdoors and I am good with maps',
            'I mapped 24 drains with a GPS form, recounted 10% as a check, and reported 6 blocked ones',
            'I took a GIS class once',
          ],
          right: 1,
          why: 'It is specific: what you did, how you checked it, the tools, and a result someone acted on. Interviewers remember numbers and checks, not adjectives.',
        },
      },
      { say: 'What next? The free QGIS training manual goes much further. Esri has free courses too, and many jobs ask for ArcGIS Pro, so learn its basics.' },
      { say: 'For field work, try volunteer stream monitoring with your state or a watershed group. Later, the GISP and wetland training open doors.' },
      {
        code: {
          title: 'Your summary and résumé line',
          kind: 'write',
          prompt: 'Write a short summary of your project for the bottom of your one-page report (question, what you found with numbers, one limit, one recommendation), then a blank line, then your résumé line.',
          starter: 'Drains are important. I looked at them.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Gives a percent', uses: '\\d+\\s*%' },
            { name: 'States a limit', uses: 'limit|only|one weekend|one observer', flags: 'i' },
            { name: 'Recommends something (recommend, should, ask)', uses: 'recommend|should|ask', flags: 'i' },
            { name: 'Names a tool (GPS, QGIS, Epicollect, My Maps)', uses: 'GPS|QGIS|Epicollect|My Maps', flags: 'i' },
          ],
          hints: [
            'First paragraph: the question in one sentence, then two findings with numbers, then one limit and one recommendation.',
            'Second paragraph: start with a verb ("Designed and ran…"), name the tools and give a number.',
          ],
          solution: 'I asked how many storm drains on a 1.2 km loop near Oak Park were blocked, and how much litter lay near each. Of 24 drains, 6 (25%) were partly or fully blocked. Median litter was 5 items within 3 m, but one drain by the bus stop had 40. One limit: this was one observer on one dry weekend. I recommend the city clear the six blocked drains and add a trash can at the bus stop.\n\nDesigned and ran a survey of 24 storm drains with a GPS mobile form (Epicollect5), cleaned and mapped the data in QGIS, and reported 6 blocked drains to the city.',
          review: 'Look for a question, numbers with counts, an honest limit, a clear recommendation, and a résumé line that starts with a verb, names tools and gives a number.',
          after: 'That is a finished piece of environmental field work. Put it where people can see it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did this project teach you that you could use in a real environmental job?',
          look: ['plan', 'method', 'check', 'map', 'report'],
          model: 'I learned to turn a question into a plan, collect data the same way every time with a form and GPS, check it with recounts and cleaning, map it honestly and report the findings with their limits to people who can act.',
        },
      },
      { pause: PAUSE },
      { say: 'That is ENVS 202. You can plan a survey, measure carefully, map it and tell it straight. Keep your boots by the door. There is always more to count.' },
    ],
    recap: [
      'The one-page report: map, question and method, findings with counts, limits, one recommendation.',
      'Report blocked drains to 311 or public works with a location and photo; never clear them yourself.',
      'A résumé line starts with a verb, names the tools and gives a number.',
      'Next: the QGIS training manual, ArcGIS Pro basics, volunteer monitoring, and later the GISP.',
    ],
    words: [
      { term: '311', means: 'the non-emergency number or app many U.S. cities use for service requests' },
      { term: 'adopt-a-drain', means: 'a city program where residents keep a nearby storm drain clear from the curb' },
      { term: 'recommendation', means: 'one specific action the findings suggest someone take' },
      { term: 'GISP', means: 'a professional certification for geographic information systems work' },
      { term: 'portfolio', means: 'a collection of your finished work to show employers' },
    ],
    homework: {
      deed: 'Finish your one-page drain report and share it',
      how: 'Put your final map on one page with the title, your question and method, findings with counts, limits and one recommendation. Save it as a PDF. Report any blocked drains to your city through 311 or its public works form, with location, photo and date. Show the page to one person, and add the résumé line to your résumé or portfolio.',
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
  // ── Units 2–4
  {
    ask: 'A pilot study gives a standard deviation of 3.0 mg/kg, and the client wants a standard error of 0.5 mg/kg. How many samples are needed?',
    replies: ['6', '12', '18', '36'],
    right: 3,
    why: 'n = (s ÷ SE)² = (3.0 ÷ 0.5)² = 6² = 36 samples.',
  },
  {
    ask: 'A field duplicate pair reads 9.0 and 11.0 mg/L. What is the relative percent difference?',
    replies: ['20%', '2%', '10%', '18%'],
    right: 0,
    why: 'Gap = 2, average = 10, so RPD = 2 ÷ 10 × 100 = 20%.',
  },
  {
    ask: 'Every one of your sample points sits about 50 m south-west of where it was taken, all in the same direction. What is the most likely cause?',
    replies: [
      'Random GPS noise',
      'A broken phone screen',
      'The data and the map are in different datums or coordinate systems',
      'The samples were mislabeled',
    ],
    right: 2,
    why: 'Random error scatters points every way. A steady shift in one direction is the signature of a datum or CRS mismatch. Set the right one; do not drag the points.',
  },
  {
    ask: 'On a 1:24,000 USGS topographic map, a trail measures 2 inches. How long is it on the ground?',
    replies: ['2,000 feet', '4,000 feet', '24,000 feet', '48,000 inches of map'],
    right: 1,
    why: 'At 1:24,000, one inch is 24,000 inches, or 2,000 feet. Two inches is 4,000 feet.',
  },
  {
    ask: 'During dry-weather screening, a storm drain outfall is running steadily, gray and foamy, four days after the last rain. What should a field technician do?',
    replies: [
      'Climb into the pipe to find the source',
      'Ignore it; storm pipes always run',
      'Pour a test chemical into the pipe',
      'Photograph and record it and report it the same day as a suspected illicit discharge',
    ],
    right: 3,
    why: 'Dry-weather flow is a key sign of an illicit discharge. Document and report it; the city traces the source. Never enter a pipe, which is confined-space work.',
  },
  {
    ask: 'A desktop screening of a lot shows no National Wetlands Inventory wetland, but the soil map shows hydric soil and a spring photo looks wet. What should the memo say?',
    replies: [
      'There may be a wetland there, and a field delineation is recommended',
      'There is no wetland, because NWI shows none',
      'The area is certainly a federally protected wetland',
      'Soil maps should be ignored when NWI is available',
    ],
    right: 0,
    why: 'NWI is drawn mostly from aerial photos and misses many small wetlands. Other layers hinting at one mean a field check is needed. Claim no more than the data shows either way.',
  },
  {
    ask: 'A stream is 3 ft deep and flowing at 4 ft/s. Using the common depth × velocity rule of thumb, is it safe to wade?',
    replies: [
      'Yes, because it is under 4 ft deep',
      'No: 3 × 4 = 12, which is 10 or more',
      'Yes, if you go alone and move fast',
      'Only if the water is warm',
    ],
    right: 1,
    why: 'Depth (ft) × velocity (ft/s) of 10 or more is too dangerous to wade. 3 × 4 = 12. Sample from the bank or come back another day.',
  },
  {
    ask: 'Three E. coli samples from a beach read 10, 100 and 1,000 cfu/100 mL. What is their geometric mean?',
    replies: ['370', '1,110', '100', '10'],
    right: 2,
    why: 'The product is 1,000,000, and its cube root is 100. The ordinary mean, 370, is pulled up by the one high day, which is why bacteria standards use the geometric mean.',
  },
  {
    ask: 'In a survey, 5 of 20 drains were blocked. Which is the best way to report it?',
    replies: [
      'Most drains are blocked',
      'Blocked drains: some',
      '25%',
      '5 of 20 drains (25%) were blocked',
    ],
    right: 3,
    why: 'Give the count beside the percent, so the reader can judge how much evidence the percent rests on.',
  },
  {
    ask: 'After your survey, one drain shows a litter count of 0, but your notes say you forgot to count it. What should the cleaned table show?',
    replies: [
      'Missing, with the reason in the cleaning log',
      '0, as recorded',
      'The average of its neighbors',
      'Nothing; delete the drain from the data',
    ],
    right: 0,
    why: 'A zero means none was found, which is not what happened. Mark it missing and log why. Never invent a value, and do not hide a drain that exists.',
  },
];
