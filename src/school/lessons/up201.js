// UP 201 — Geographic Information Systems (GIS). Professor Linus Hoekstra, the Model
// City (the Sawtooth Studios, Keystone). Layers and attribute tables, coordinates
// and projections, joining census data to places, and buffers, overlays and honest
// maps. Its stations: 0 the demonstration table, 1 the model city, 2 the map table
// (stacked map layers; Marco, the city planner). The work is done in words and on
// the map table; the free program QGIS is what he would use for real.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'up201-1',
    title: 'Layers, features and attribute tables',
    minutes: 13,
    goals: [
      'Tell points, lines, polygons and rasters apart and say what each is for',
      'Read an attribute table: rows are features, columns are fields',
      'Select features with a query on one or more fields',
    ],
    steps: [
      {
        say: 'Welcome back to the Model City. Today we build the foundation of every map you will ever make: layers, features and the tables behind them.',
        board: {
          title: 'UP 201 · Lesson 1: Layers and tables',
          lines: [
            'A GIS keeps places and facts together',
            'Layers, and the shapes in them',
            'The attribute table behind every layer',
            'Asking questions with a query',
          ],
        },
      },
      { say: 'GIS means geographic information system. In plain terms: a map you can ask questions. Click a lot, and it tells you its zoning, size and owner.' },
      { say: 'It works in layers. One layer holds one theme: parcels, streets, bus stops, flood zones. Stack layers and you see how things relate.' },
      {
        say: 'Every layer is made of features, and each feature is one of three shapes. Pick the shape by what the thing is.',
        board: {
          title: 'Vector shapes',
          lines: [
            'Point: a bus stop, a fire hydrant, a school',
            'Line: a street, a bus route, a river',
            'Polygon: a parcel, a park, a census tract',
            'Each shape is stored as coordinates',
          ],
        },
      },
      { say: 'The same thing can be a different shape at a different scale. On a regional map a town is a point. On a city map it is a polygon.' },
      { say: 'Those three shapes are called vector data. The other kind is raster: a grid of cells, each holding a value, like the pixels of a photo.' },
      { say: 'Use vector for things with edges, like lots and streets. Use raster for surfaces that vary everywhere: elevation, heat, aerial photos.' },
      {
        check: {
          ask: 'You want to map every storm drain in a city, and also the city’s elevation. Which data types fit?',
          replies: [
            'Storm drains as points (vector), elevation as a raster',
            'Both as polygons',
            'Storm drains as a raster, elevation as lines',
            'Both as points',
          ],
          right: 0,
          why: 'A drain is a single place, so a point. Elevation has a value at every location, which is what a grid of cells stores best. Contour lines can also be made from it.',
        },
      },
      {
        say: 'Every vector feature has a row in an attribute table. A row is one feature. A column is one fact about it, called a field.',
        board: {
          title: 'An attribute table',
          lines: [
            'Row = one feature (one parcel)',
            'Column = one field (zone, acres, year built)',
            'Parcel A · R1 · 0.30 acres',
            'Parcel B · R2 · 0.60 acres',
            'Click a row and its shape lights up',
          ],
        },
      },
      { say: 'Each field has a type: text, whole number, decimal, date. A number stored as text sorts wrong: “100” lands before “9”.' },
      {
        say: 'Fields are what you ask about. A query picks the features whose fields match a rule. Join rules with AND or OR.',
        board: {
          title: 'A query',
          lines: [
            'zone = \'R2\'',
            'acres > 0.5',
            'zone = \'R2\' AND acres > 0.5   (both must be true)',
            'zone = \'R2\' OR zone = \'R3\'    (either one)',
          ],
        },
      },
      { say: 'In QGIS this is “Select by Expression.” In other programs the words differ, but the idea is the same. Choose the field, the test, the value.' },
      {
        say: 'Layers live in files. A shapefile is old and common: several files together, field names cut to 10 letters. A GeoPackage is one file.',
        board: {
          title: 'Common formats',
          lines: [
            'Shapefile: .shp .shx .dbf and more; keep them together',
            'GeoPackage (.gpkg): one file, modern, many layers',
            'GeoJSON: readable text, popular for web maps',
            'QGIS is free and opens all of them',
          ],
        },
      },
      { say: 'Always read the metadata: who made the layer, when, at what scale. A map is a snapshot. A 2014 parcel layer misses last year’s lot split.' },
      {
        lab: {
          title: 'Taking a neighborhood’s layers apart',
          at: 2,
          intro: 'Come over to the map table. Marco loaded a few layers for one neighborhood. Let’s turn them on one at a time and open the table behind them.',
          steps: [
            {
              do: 'Switch on the parcels layer',
              see: 'Hundreds of small polygons appear, one for each lot, outlined in gray. This is the base everything else will sit on.',
            },
            {
              do: 'Switch on the bus stops layer',
              see: 'Dots appear along two streets: one point per stop. Zoomed out they blur into a line. Zoomed in, each is separate and clickable.',
            },
            {
              do: 'Open the parcels attribute table',
              see: 'A grid opens. One row per lot. Columns: parcel ID, zone, acres, year built, owner type. Click a row and its lot flashes on the map.',
            },
            {
              do: 'Sort the acres column',
              ask: 'Sorted smallest first, “120” sits above “9.5.” What is the likely problem?',
              replies: [
                'The field is stored as text, not a number',
                'The map is out of date',
                'Some lots overlap',
              ],
              right: 0,
              why: 'Text sorts character by character, and “1” comes before “9,” so “120” lands above “9.5.” A decimal number field sorts right, and lets you add and average it.',
            },
            {
              do: 'Select where zone = R-3',
              see: 'A strip of lots on the east side glows yellow. The status bar says 37 of 412 features selected.',
            },
            {
              do: 'Add a second rule',
              ask: 'To find only the R-3 lots over half an acre, what do you need?',
              replies: [
                'A query: zone = R-3 AND acres > 0.5',
                'Click each lot and measure',
                'Change the map’s projection',
              ],
              right: 0,
              why: 'AND keeps only the features where both tests are true. That is one query on two fields, and it works on 412 lots or 4 million.',
            },
          ],
          record: 'In your own words: what is the difference between a feature and a field?',
          after: 'Everything in GIS comes back to this: shapes on the map, facts in the table, and a query to connect them.',
        },
      },
      {
        solve: {
          title: 'A query by hand',
          prompt: 'Parcels (zone, acres): A R1 0.30; B R2 0.60; C R2 0.45; D C1 1.20; E R2 0.80. Select zone = R2 AND acres > 0.5. What are the total acres selected?',
          answer: 1.4,
          tolerance: 0.01,
          unit: 'acres',
          hints: [
            'First keep only the R2 parcels: B, C and E. Then drop any of those that are 0.5 acres or less.',
            'B (0.60) and E (0.80) pass. C (0.45) fails. Add the two.',
          ],
          solution: 'Zone R2: B, C, E. Of these, acres > 0.5 keeps B (0.60) and E (0.80). C (0.45) is dropped. 0.60 + 0.80 = 1.40 acres.',
          after: 'Two features selected out of five. A GIS does the same thing to a million rows in a blink.',
        },
      },
      {
        check: {
          ask: 'You select with zone = R2 OR acres > 0.5. Compared with using AND, the selection will be:',
          replies: [
            'The same size',
            'Smaller, because OR is stricter',
            'Larger or equal, because either test is enough',
            'Empty',
          ],
          right: 2,
          why: 'OR keeps a feature if at least one test is true, so it never selects fewer than AND does. AND is the stricter one.',
        },
      },
      {
        note: {
          prompt: 'Pick something near you, like a bus stop, a street and a park. Name its shape (point, line or polygon) and two fields you would store for it.',
          example: 'Bus stop: point. Fields: route number, has a shelter (yes or no).',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A GIS keeps places and facts together in layers, one theme a layer.',
      'Vector features are points, lines and polygons; a raster is a grid of cells with values.',
      'In an attribute table a row is a feature and a column is a field. Type matters: numbers stored as text sort wrong.',
      'A query picks features by their fields; AND narrows, OR widens.',
    ],
    words: [
      { term: 'layer', means: 'one theme of map data, like parcels or bus stops, that can be stacked with others' },
      { term: 'feature', means: 'one thing on a layer: a point, a line or a polygon' },
      { term: 'attribute table', means: 'the table behind a layer: one row per feature, one column per field' },
      { term: 'field', means: 'a column of an attribute table, one fact about each feature' },
      { term: 'raster', means: 'a grid of cells that each hold a value, such as elevation' },
      { term: 'query', means: 'a rule that selects the features whose fields match' },
    ],
    homework: {
      deed: 'Open a city dataset and read its attribute table',
      how: 'Search your city’s name plus “open data” and find a dataset with places in it (bus stops, parks or trees). Download it as CSV, or as a shapefile or GeoJSON if you have QGIS (free, qgis.org). Write down how many rows it has, the fields, and whether the features would be points, lines or polygons.',
      link: 'https://qgis.org/download/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'up201-2',
    title: 'Coordinates and projections: why maps disagree',
    minutes: 13,
    goals: [
      'Read latitude and longitude, and a coordinate reference system’s code',
      'Say what a projection bends, and choose one for a job',
      'Find a place’s UTM zone from its longitude',
    ],
    steps: [
      {
        say: 'Two maps of the same city can disagree on distance, area and even where a building stands. Today I will show you why, and how to stop it biting you.',
        board: {
          title: 'UP 201 · Lesson 2: Coordinates and projections',
          lines: [
            'Latitude and longitude',
            'Datums and coordinate reference systems',
            'What a projection bends',
            'Choosing one for the job',
          ],
        },
      },
      { say: 'The Earth is a round, slightly squashed ball. Your screen is flat. Two things connect them: coordinates to say where, and a projection to flatten it.' },
      {
        say: 'Coordinates first. Latitude measures north and south, longitude east and west, both in degrees. GIS wants longitude first, as x, then latitude, as y.',
        board: {
          title: 'Latitude and longitude',
          lines: [
            'latitude: −90 (south pole) to +90 (north pole)',
            'longitude: −180 to +180 from the prime meridian',
            'GIS order: x = longitude, y = latitude',
            'Chicago: about 41.88 N, 87.63 W = (−87.63, 41.88)',
          ],
        },
      },
      { say: 'Swapping them is the classic beginner’s bug. Your points land in the ocean or near a pole, and you think the data is broken. It is the order.' },
      { say: 'A degree is not a fixed length. A degree of latitude is about 111 kilometers. A degree of longitude shrinks toward the poles, to zero at the pole.' },
      {
        solve: {
          title: 'How long is a degree of longitude?',
          prompt: 'One degree of latitude is about 111 km. A degree of longitude is 111 km times the cosine of the latitude. At latitude 60° N, cos 60° = 0.5. How many km is one degree of longitude?',
          answer: 55.5,
          tolerance: 1,
          unit: 'km',
          hints: [
            'Multiply 111 km by the cosine, which is given as 0.5.',
            '111 × 0.5 is 55.5.',
          ],
          solution: 'Length = 111 km × cos 60° = 111 × 0.5 = 55.5 km. At the equator it is about 111 km; at 60° N it is half that.',
          after: 'That is why measuring in degrees misleads. The same one degree is half as wide in Anchorage as in Quito.',
        },
      },
      { say: 'Positions need a model of the Earth’s shape: a datum. GPS uses WGS 84. North American surveys use NAD83. They differ by a meter or two.' },
      {
        say: 'A coordinate reference system, or CRS, is a datum plus a way to write coordinates. Every common one has an EPSG code you can look up and type.',
        board: {
          title: 'A few CRS codes',
          lines: [
            'EPSG:4326: WGS 84, longitude/latitude in degrees',
            'EPSG:3857: Web Mercator, meters, used by web maps',
            'EPSG:326xx: UTM zones, north, WGS 84 (xx = zone)',
            'State Plane: a local system for each state, in feet or meters',
          ],
        },
      },
      {
        say: 'A projection flattens the globe. Try to flatten an orange peel and it tears or stretches. Every flat map keeps some things true and bends others.',
        board: {
          title: 'What a projection can bend',
          lines: [
            'Area: how big places look',
            'Shape: angles and outlines',
            'Distance: how far apart places look',
            'Direction: compass bearings',
            'No flat map keeps all four true',
          ],
        },
      },
      { say: 'Web Mercator keeps local shapes right and compass lines straight. The price is area: Greenland, near the pole, is stretched to rival Africa.' },
      { say: 'In truth Africa is about 14 times bigger than Greenland. If you compare areas, never use Web Mercator. Use an equal-area projection.' },
      {
        check: {
          ask: 'You want to compare the land areas of the 48 contiguous states on a map. Which is the right kind of projection?',
          replies: [
            'An equal-area projection, such as Albers',
            'Web Mercator, since it is used everywhere',
            'Raw degrees',
            'Any one; they all agree',
          ],
          right: 0,
          why: 'An equal-area projection keeps areas in true proportion, which is the property you need. Albers is the usual choice for the lower 48. Web Mercator inflates the north.',
        },
      },
      {
        say: 'For local work you want accurate distances in meters or feet. UTM cuts the world into 60 zones, each 6 degrees wide, numbered east from 180° W.',
        board: {
          title: 'UTM zones',
          lines: [
            '60 zones, each 6° of longitude wide',
            'zone = floor((longitude + 180) ÷ 6) + 1',
            'Longitude −87.6: (92.4 ÷ 6) = 15.4 → 15 + 1 = zone 16',
            'Units are meters; accurate inside its zone',
          ],
        },
      },
      { say: 'State Plane is the same idea built for each U.S. state, often in feet. Cities and counties usually keep their data in it. Check the layer’s metadata.' },
      { say: 'Software can reproject on the fly, drawing layers with different CRSs together. That hides the problem: analysis still uses each layer’s own units.' },
      {
        check: {
          ask: 'A layer in EPSG:4326 is buffered by “500.” The result is huge. What happened?',
          replies: [
            'The buffer was 500 degrees, not meters',
            'The layer’s datum is wrong',
            '4326 only works for points',
          ],
          right: 0,
          why: 'In EPSG:4326 the units are degrees. 500 degrees is more than the circumference of the globe. Reproject to a local CRS in meters, then buffer 500 m.',
        },
      },
      {
        lab: {
          title: 'One country, three projections',
          at: 2,
          intro: 'Come over to the map table. Marco will show the same country in three projections. Watch what changes and what does not.',
          steps: [
            {
              do: 'Show the layer in Web Mercator',
              see: 'The country looks tall and wide near the top edge. Everything is stretched more the farther north you look, but local street angles stay true.',
            },
            {
              do: 'Switch to an equal-area projection',
              see: 'The northern part of the country shrinks and the shape looks squatter. Shapes bend near the edges, but the area of every state is now in correct proportion.',
            },
            {
              do: 'Switch to plain longitude/latitude',
              see: 'The map looks stretched sideways, as if it were a flat sheet. This is EPSG:4326: the numbers are degrees, so the picture is not a good basis for measuring.',
            },
            {
              do: 'Measure one state’s area in each',
              ask: 'Marco measures the same state’s area in all three views. Which gives the most trustworthy number?',
              replies: [
                'The equal-area projection',
                'Web Mercator',
                'The degree view (no projection at all)',
              ],
              right: 0,
              why: 'Equal-area was built so areas come out right. Web Mercator inflates, and the degree view gives units that are not even square meters.',
            },
          ],
          record: 'In your own words: why do we need a projection at all, and what does each one cost us?',
          after: 'The map did not change. Only the way of drawing it did. Choose the way to suit the question you are asking.',
        },
      },
      {
        check: {
          ask: 'San Francisco sits near longitude −122.4. Which UTM zone is it in? (zone = floor((lon + 180) ÷ 6) + 1)',
          replies: ['Zone 8', 'Zone 9', 'Zone 10', 'Zone 11'],
          right: 2,
          why: '−122.4 + 180 = 57.6. 57.6 ÷ 6 = 9.6, round down to 9, then add 1: zone 10. Zone 10 covers 126° to 120° W.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a map in degrees measure distance badly, and what should you do before measuring?',
          look: ['degrees', 'meters', 'project', 'CRS', 'distance'],
          model: 'Degrees are angles, and a degree of longitude covers less ground the farther you go from the equator. So you reproject into a local CRS measured in meters or feet, then measure.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'GIS wants x = longitude first, then y = latitude. A degree of longitude shrinks toward the poles.',
      'A CRS is a datum plus a way to write coordinates; EPSG codes name them (4326 is lat/long, 3857 is Web Mercator).',
      'Every projection bends area, shape, distance or direction. Pick the one that keeps what your question needs.',
      'Measure and buffer in a projected CRS in meters or feet (UTM, State Plane), never in degrees.',
    ],
    words: [
      { term: 'coordinate reference system', means: 'a datum plus a way of writing positions as numbers (CRS)' },
      { term: 'projection', means: 'a way of flattening the globe onto a map, which always bends something' },
      { term: 'datum', means: 'a model of the Earth’s shape that positions are measured against' },
      { term: 'EPSG code', means: 'a number that names a CRS, such as 4326' },
      { term: 'UTM', means: 'a system of 60 zones, each 6° wide, with coordinates in meters' },
      { term: 'equal-area projection', means: 'a projection that keeps areas in true proportion' },
    ],
    homework: {
      deed: 'Compare map shapes, then find your UTM zone',
      how: 'Open thetruesize.com and drag a few countries toward and away from the equator, watching their size change. Write down three things you noticed. Then find your home’s longitude (a map app will show it) and use the formula floor((longitude + 180) ÷ 6) + 1 to find your UTM zone.',
      link: 'https://thetruesize.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'up201-3',
    title: 'Joining data to places: census tracts and tables',
    minutes: 13,
    goals: [
      'Describe census geography and read a tract’s GEOID',
      'Join a table to a layer by a matching key, and avoid the leading zero bug',
      'Turn counts into rates before mapping them',
    ],
    steps: [
      {
        say: 'A map shows where. A table says what. Today you glue them together, which is how nearly every neighborhood map you have seen was made.',
        board: {
          title: 'UP 201 · Lesson 3: Joining data to places',
          lines: [
            'Census geography: blocks, tracts, counties',
            'The GEOID and the join',
            'Where the numbers come from',
            'Counts versus rates',
          ],
        },
      },
      {
        say: 'The U.S. Census Bureau reports numbers for nested areas. Blocks make block groups, block groups make tracts, tracts make counties.',
        board: {
          title: 'Census geography',
          lines: [
            'Block: roughly a city block',
            'Block group: a few hundred households',
            'Tract: usually 1,200 to 8,000 people, about 4,000 typical',
            'County, then state',
          ],
        },
      },
      { say: 'Tracts are drawn by the Census Bureau with local input, meant to hold steady. They are not neighborhoods; your sense of one won’t match.' },
      {
        say: 'Each tract has a code called a GEOID. It stacks state, county and tract numbers. They are all FIPS codes, which are just standard numbers.',
        board: {
          title: 'Reading a GEOID',
          lines: [
            '17031010100 has 11 digits:',
            '17 = state (Illinois)',
            '031 = county (Cook County)',
            '010100 = the tract',
          ],
        },
      },
      { say: 'The GEOID is the key. A join looks for the same key in two places, and when it finds a match it copies the row from one onto the other.' },
      { say: 'Think of a coat check. Your ticket number is on the coat and on your stub. The number is the key, and the match brings the coat and you together.' },
      {
        say: 'A table join needs a layer with tract shapes and a table of numbers. Both carry a GEOID. The join matches rows with the same one.',
        board: {
          title: 'A table join',
          lines: [
            'Layer: tract shapes + GEOID',
            'Table: GEOID + households + renters',
            'Match rows where GEOID is the same',
            'Result: the shapes with new columns',
          ],
        },
      },
      { say: 'A classic bug: leading zeros. Alabama is state 01. A spreadsheet that treats a GEOID as a number turns 01001 into 1001. Keep GEOIDs as text.' },
      {
        check: {
          ask: 'Your join matches 0 of 800 tracts. The GEOIDs look identical on screen. What do you check first?',
          replies: [
            'That both GEOID fields are text, with leading zeros kept',
            'That the layer’s color is right',
            'That the map scale is correct',
          ],
          right: 0,
          why: 'If one field is text (“01001”) and the other a number (1001), they never match. The same happens when a spreadsheet drops leading zeros.',
        },
      },
      { say: 'Where do the numbers come from? Boundaries: the Census Bureau’s TIGER/Line files. Data: the census every ten years, and the yearly ACS survey.' },
      { say: 'The ACS is a sample, not a count. Small areas pool five years. Each estimate has a margin of error, published at a 90% confidence level.' },
      { say: 'So “median income $52,000, margin ±$9,000” means the true value probably sits between $43,000 and $61,000. Never ignore the margin on a small tract.' },
      {
        say: 'Now the biggest mapping mistake: shading by counts. Bigger areas hold more of everything. Turn counts into rates first.',
        board: {
          title: 'Counts versus rates',
          lines: [
            'Tract A: 900 renter households of 1,000 = 90%',
            'Tract B: 1,200 renter households of 4,000 = 30%',
            'B has more renters. A has the far higher share.',
            'Map percent, per capita or per acre, not raw counts',
          ],
        },
      },
      {
        solve: {
          title: 'Turn a count into a rate',
          prompt: 'A tract has 1,240 households. Of those, 372 rent their homes. What percent of its households are renters?',
          answer: 30,
          unit: 'percent',
          hints: [
            'A rate is the part divided by the whole: renters ÷ households.',
            '372 ÷ 1,240 is 0.30.',
          ],
          solution: 'Percent renters = 372 ÷ 1,240 = 0.30, or 30%. On a map, shade by this percent, not by 372.',
          after: 'That one division is the difference between a map that informs and a map that just shows where people live.',
        },
      },
      {
        check: {
          ask: 'You map “number of seniors” by tract and the largest tracts glow darkest. What is the likely cause?',
          replies: [
            'Counts grow with the number of people, so they track population',
            'Seniors prefer large tracts',
            'The projection is wrong',
            'The margin of error is too small',
          ],
          right: 0,
          why: 'Raw counts mostly show where many people live. Percent of residents who are seniors shows where seniors are concentrated.',
        },
      },
      {
        lab: {
          title: 'Joining a census table to tracts',
          at: 2,
          intro: 'Come over to the map table. Marco has a layer of the city’s tracts and a downloaded table of renters. Let’s join them.',
          steps: [
            {
              do: 'Open the tracts layer’s table',
              see: 'Each row is a tract polygon. One field is GEOID, text, 11 characters, like 17031010100. There are 412 rows.',
            },
            {
              do: 'Load the census table',
              see: 'A table with columns GEOID, households and renters. It has 412 rows too, but the GEOIDs start with 17031… and one shows up as 1.7E+10 where a spreadsheet mangled it.',
            },
            {
              do: 'Run the join and count matches',
              ask: 'The join reports 411 of 412 matched. What do you do about the one that did not?',
              replies: [
                'Find the mangled GEOID and fix it as text',
                'Delete that tract from the map',
                'Ignore it; one tract is fine',
              ],
              right: 0,
              why: 'A missing tract is a hole in the map, and often it is the tract that matters most. Fix the key at its source: GEOID stored as text, all 11 digits.',
            },
            {
              do: 'Shade by renters ÷ households',
              see: 'Using a computed field, the map shades from pale to dark. The darkest tracts are near downtown and the rail line. Not the biggest tracts, but those with the highest share.',
            },
          ],
          record: 'In your own words: what is a join key, and why must it match exactly?',
          after: 'This was a one-key join. Almost every census map in the world is made in these four moves.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of a join in your own words, and the one thing that would make it fail.',
          example: 'Get boundaries and data, check the GEOID in both is text, join on it, check the match count, then compute a rate.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Census geography nests: block, block group, tract (about 4,000 people), county, state.',
      'A GEOID stacks state, county and tract codes; it is the key that joins a table to a layer.',
      'Keep GEOIDs as text, so a leading zero is never lost, and check how many rows matched.',
      'ACS numbers are estimates with a margin of error. Map rates, not raw counts.',
    ],
    words: [
      { term: 'census tract', means: 'a small area drawn by the Census Bureau, usually about 4,000 people' },
      { term: 'GEOID', means: 'the code that names a census area, stacking state, county and tract' },
      { term: 'join', means: 'copying a table’s columns onto a layer by matching a key field' },
      { term: 'American Community Survey', means: 'the Census Bureau’s yearly sample survey (ACS)' },
      { term: 'margin of error', means: 'the range an estimate probably falls in, shown as plus or minus' },
      { term: 'rate', means: 'a count divided by a total, like percent renters' },
    ],
    homework: {
      deed: 'Look up your tract’s numbers on Census data',
      how: 'Go to data.census.gov and search your address or county. Find your census tract and open one ACS table, such as median household income. Write down the estimate and its margin of error, and work out the range the true value probably falls in.',
      link: 'https://data.census.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'up201-4',
    title: 'Buffers, overlays and maps that tell the truth',
    minutes: 14,
    goals: [
      'Use a buffer, a clip or an intersect to answer a question about places',
      'Estimate how many people fall inside a buffer by area',
      'Design a map with an honest legend, classes and colors',
    ],
    steps: [
      {
        say: 'You can load layers, fix projections and join tables. Now answer questions: how close, what overlaps, who is inside. Then show it honestly.',
        board: {
          title: 'UP 201 · Lesson 4: Buffers, overlays and honest maps',
          lines: [
            'Buffers: how close?',
            'Overlays: what overlaps?',
            'Estimating people inside an area',
            'Maps that do not mislead',
          ],
        },
      },
      {
        say: 'A buffer draws an area around a feature at a set distance. Around a point it is a circle. Around a line it is a corridor.',
        board: {
          title: 'Buffers',
          lines: [
            'Point buffer: a circle',
            'Line buffer: a corridor on both sides',
            'Distance is in the layer’s units: meters or feet',
            'Use a projected CRS, never degrees',
            'A half mile is about a 10-minute walk',
          ],
        },
      },
      { say: 'Planners buffer constantly. Homes within a half mile of a rail station. Schools within 500 feet of a highway. Parcels within 100 feet of a stream.' },
      { say: 'The area of a circle buffer is pi times the radius squared. A half-mile buffer is 3.14 × 0.25 = 0.785 square miles, about 503 acres.' },
      {
        say: 'An overlay lays one layer over another and keeps what you ask for. Four tools do most of the work.',
        board: {
          title: 'Overlay tools',
          lines: [
            'Clip: cut a layer to the edge of another',
            'Intersect: keep only where both overlap; merge their fields',
            'Union: keep everything from both',
            'Dissolve: merge features that share a value',
          ],
        },
      },
      { say: 'Some tools work by location. “Select by location” picks features that touch another layer. A spatial join copies fields by location, not by key.' },
      { say: 'A buffer rarely follows tract lines. It cuts a tract in two. To count people inside, assume an even spread and use the area share.' },
      {
        solve: {
          title: 'People inside a buffer',
          prompt: 'Tract A has 6,000 people over 3 square miles; 1 sq mi of it lies inside a half-mile buffer. Tract B has 2,000 people over 0.5 sq mi, all inside. Estimate the people inside.',
          answer: 4000,
          tolerance: 10,
          unit: 'people',
          hints: [
            'Tract A: the share inside is 1 ÷ 3 of its area, so 1 ÷ 3 of its people.',
            'A gives 2,000. B is entirely inside, so all 2,000 count. Add them.',
          ],
          solution: 'Tract A: 6,000 × (1 ÷ 3) = 2,000. Tract B is fully inside: 2,000. Total ≈ 4,000 people. It assumes people are spread evenly, which real tracts rarely are.',
          after: 'That is areal weighting. GIS does it for you, but now you know what the number assumes.',
        },
      },
      {
        check: {
          ask: 'Half of a tract’s area is inside a buffer, but all its homes cluster in the other half. What does the areal estimate do?',
          replies: [
            'It overcounts the people inside the buffer',
            'It undercounts them',
            'It is exact',
          ],
          right: 0,
          why: 'The estimate gives the tract’s people to the buffer by area: half. But the homes are outside, so the true count is nearer zero. The estimate is too high.',
        },
      },
      {
        say: 'Now the picture itself. A map persuades whether you want it to or not, so make it honest. Here is the checklist.',
        board: {
          title: 'An honest map',
          lines: [
            'Title: what, where and when',
            'Legend with units and class breaks',
            'Scale bar and north arrow where they help',
            'Source and date of the data',
            'Rates, not raw counts, on shaded areas',
          ],
        },
      },
      {
        say: 'When you shade areas by value, you group values into classes. The breaks you pick change the story. Three common methods.',
        board: {
          title: 'Grouping values into classes',
          lines: [
            'Equal interval: same-width bins (0–20, 20–40, …)',
            'Quantile: the same number of features in each bin',
            'Natural breaks: bins split at big gaps in the data',
            'Same data, different breaks, different story',
          ],
        },
      },
      { say: 'Color carries meaning. Low to high wants one hue getting darker. Above and below a midpoint wants two hues meeting at a neutral.' },
      { say: 'Avoid red-and-green pairs: about one man in twelve has red-green color blindness. The free ColorBrewer site offers tested schemes.' },
      { say: 'Two traps. Redraw the boundaries and a pattern can vanish. And huge empty tracts look important even if few people live there.' },
      {
        check: {
          ask: 'You map the change in median rent since last year, some tracts up and some down. Which color scheme fits best?',
          replies: [
            'One hue, light to dark',
            'A diverging scheme with a neutral at zero change',
            'Random bright colors',
            'A rainbow',
          ],
          right: 1,
          why: 'The data has a meaningful midpoint, zero change, and values on both sides. A diverging scheme makes increases and decreases read at a glance.',
        },
      },
      {
        lab: {
          title: 'Who lives within a half mile of the bus?',
          at: 2,
          intro: 'Come over to the map table. Marco will test one question: how many people live within a half mile of a frequent bus stop?',
          steps: [
            {
              do: 'Buffer the bus stops by 800 meters',
              see: 'Circles appear around each stop. With dissolve ticked they merge into blobs along the two bus streets, so no one is counted twice. A half mile is about 805 m; the layer is in meters.',
            },
            {
              do: 'Intersect the buffers with the tracts',
              see: 'Each tract is cut where the buffers pass through it, and every piece carries the tract’s fields. The tracts at the edges now have slivers inside.',
            },
            {
              do: 'Count people by area share',
              ask: 'One tract has 5,000 people and 40% of its area falls in the buffer. What is the areal estimate inside?',
              replies: ['2,000 people', '5,000 people', '200 people'],
              right: 0,
              why: '5,000 × 0.40 = 2,000, assuming people are spread evenly across the tract. Where homes clump, check against parcel or block data.',
            },
            {
              do: 'Switch the class breaks',
              see: 'With equal intervals one tract is dark and everything else is pale. With quantiles the map looks evenly shaded. The data did not change, only the breaks.',
            },
            {
              do: 'Read the legend aloud',
              ask: 'A map titled “Seniors” shades raw counts and has no legend units. What is wrong?',
              replies: [
                'It hides what is measured and shows counts that track population',
                'Nothing: the colors are nice',
                'The map needs a bigger title',
              ],
              right: 0,
              why: 'A reader can’t tell what the shades mean, and counts mostly show where many people live. A title, units and a rate fix both problems.',
            },
          ],
          record: 'In your own words: how could the same data tell two different stories on two maps?',
          after: 'You just ran the analysis planners run when a bus route is cut or added, and checked how it looks on paper.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name two choices a mapmaker makes that can mislead, and what you would do about each.',
          look: ['breaks', 'classes', 'counts', 'rates', 'legend', 'color'],
          model: 'Class breaks can exaggerate or hide a pattern, so say which method you used and try another. Raw counts track population, so map rates instead. A clear legend, units and source let readers check you.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A buffer draws an area at a set distance; do it in a projected CRS in meters or feet, never degrees.',
      'Overlays combine layers: clip, intersect, union and dissolve.',
      'When a buffer cuts a tract, area share gives an estimate. It assumes people are spread evenly.',
      'Honest maps state what, where, when, source and units; use rates; try more than one set of class breaks.',
    ],
    words: [
      { term: 'buffer', means: 'an area drawn around a feature at a set distance' },
      { term: 'intersect', means: 'an overlay that keeps only where two layers overlap' },
      { term: 'clip', means: 'cutting one layer to the outline of another' },
      { term: 'dissolve', means: 'merging features that share the same value' },
      { term: 'areal weighting', means: 'sharing a count out by the area that falls inside' },
      { term: 'choropleth', means: 'a map that shades areas by a value or rate' },
      { term: 'class breaks', means: 'the cut points that group values into shades' },
    ],
    homework: {
      deed: 'Make one honest map of your own',
      how: 'Install QGIS (free) or use a free web mapping tool such as Datawrapper. Take a county-level or tract-level rate (percent, not a count) from data.census.gov or your city’s open data. Make a shaded map, try two different class-break methods, and write one sentence on how the story changes.',
      link: 'https://qgis.org/download/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which choice best describes a point, a line and a polygon in a GIS?',
    replies: [
      'Three kinds of coordinate system',
      'Three file formats',
      'Three shapes that features can take: a place, a path, an area',
      'Three kinds of raster',
    ],
    right: 2,
    why: 'Vector features are points (a stop), lines (a street) and polygons (a parcel). They are shapes, not formats or coordinate systems.',
  },
  {
    ask: 'Sorted smallest first, an attribute table shows the field “rent” with 1200 above 950. The most likely cause?',
    replies: [
      'The values are in the wrong projection',
      'Rent is stored as text, so it sorts letter by letter',
      'The table has too many rows',
      'The layer is a raster',
    ],
    right: 1,
    why: 'Text sorts character by character, and “1” comes before “9,” so “1200” lands above “950.” Convert the field to a number and the order is right.',
  },
  {
    ask: 'Parcels: P1 R1 0.4 acres; P2 R3 0.9; P3 R3 0.3; P4 C1 1.5. How many features does zone = R3 AND acres > 0.5 select?',
    replies: ['0', '1', '2', '3'],
    right: 1,
    why: 'Only P2 is both R3 and over 0.5 acres. P3 is R3 but too small; P4 is large but not R3; P1 fails both.',
  },
  {
    ask: 'A new GIS user plots Denver (about 39.7 N, 105.0 W) and the point lands in Asia. What is the most likely mistake?',
    replies: [
      'The datum was WGS 84',
      'The map is in feet',
      'The layer is a raster',
      'West longitude was entered as positive',
    ],
    right: 3,
    why: 'West longitudes are negative, so Denver is x = −105.0. And the order is x = longitude, then y = latitude. Swapped or wrong-signed values land far from home.',
  },
  {
    ask: 'You need accurate distances in meters for a one-city project in northern Illinois. Which is a good CRS choice?',
    replies: [
      'EPSG:4326, longitude/latitude in degrees',
      'Web Mercator, since it is what the web uses',
      'A local projected CRS such as UTM zone 16N or Illinois State Plane',
      'None; distance cannot be measured on a map',
    ],
    right: 2,
    why: 'A local projected CRS keeps distances accurate across a city and uses meters or feet. Degrees do not measure length, and Web Mercator stretches distance.',
  },
  {
    ask: 'An 11-digit tract GEOID starts 06075. What does the 06 stand for?',
    replies: ['The county', 'The tract', 'The block', 'The state'],
    right: 3,
    why: 'The first two digits are the state FIPS code. 06 is California, then comes a 3-digit county code, then a 6-digit tract code.',
  },
  {
    ask: 'A join of 900 tract shapes to a table matches only 640. The shapes’ GEOID is text; the table’s was opened in a spreadsheet. First check?',
    replies: [
      'Whether leading zeros were dropped from the table’s GEOID',
      'Whether the map is in the right colors',
      'Whether the tracts are polygons',
      'Whether the legend is complete',
    ],
    right: 0,
    why: 'Spreadsheets quietly turn 06075… into 6075…. Only tracts in states without a leading zero match. Keep the key as text and rejoin.',
  },
  {
    ask: 'Tract A: 120 seniors of 400 residents. Tract B: 300 seniors of 3,000 residents. Which tract has the higher share of seniors?',
    replies: ['Tract A, 30% to 10%', 'Tract B, since it has more', 'They are the same', 'Not enough information'],
    right: 0,
    why: '120 ÷ 400 = 30%; 300 ÷ 3,000 = 10%. B has more seniors, but A has the larger share. A shaded map should show the rate.',
  },
  {
    ask: 'A tract of 8,000 people sits 25% inside a buffer. Assuming an even spread, about how many people are inside?',
    replies: ['200', '2,000', '4,000', '6,000'],
    right: 1,
    why: '8,000 × 0.25 = 2,000. The estimate assumes people are spread evenly across the tract; if the homes cluster outside, it is too high.',
  },
  {
    ask: 'You map percent change in jobs, from −20% to +20% across counties. Which scheme and why?',
    replies: [
      'A rainbow, because it has more colors',
      'One light-to-dark hue, since higher is darker',
      'A diverging scheme centered on zero, since growth and loss differ in kind',
      'Red and green, because they are opposites',
    ],
    right: 2,
    why: 'Data with a meaningful midpoint at zero suits a diverging scheme with a neutral center. Red and green are a poor pair for color-blind readers.',
  },
];
