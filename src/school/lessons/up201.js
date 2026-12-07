// UP 201 — Geographic Information Systems (GIS). Professor Linus Hoekstra, the Model
// City (the Sawtooth Studios, Keystone). Layers and attribute tables, coordinates
// and projections, joining census data to places, and buffers, overlays and honest
// maps. Its stations: 0 the demonstration table, 1 the model city, 2 the map table
// (stacked map layers; Marco, the city planner). The work is done in words and on
// the map table; the free program QGIS is what he would use in real work.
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'up201-5',
    title: 'Choosing a CRS, and rescuing a layer without one',
    minutes: 13,
    goals: [
      'Pick a coordinate system by asking what the question measures',
      'Guess a missing CRS from the size of the coordinates',
      'Tell assigning a CRS from reprojecting, and use each correctly',
    ],
    steps: [
      {
        say: 'You know what a CRS is. Today you use it on real layers, which arrive messy: no label, the wrong label, or the wrong units.',
        board: {
          title: 'UP 201 · Lesson 5: Choosing a CRS',
          lines: [
            'Ask what the question measures',
            'Pick the CRS that keeps that true',
            'Rescue a layer with a missing or wrong CRS',
            'Check the units before you type a distance',
          ],
        },
      },
      { say: 'Choosing takes ten seconds if you ask one question first: what am I measuring? Area, distance, or only a picture on screen?' },
      {
        say: 'Here is the decision table I keep taped above the map table. It covers most of what you will do.',
        board: {
          title: 'A CRS decision table',
          lines: [
            'Comparing areas: an equal-area CRS, such as EPSG:5070 (lower 48)',
            'Distances and buffers in one city: its UTM zone or State Plane',
            'Showing on a web map: Web Mercator, for display only',
            'Sharing raw data: keep its CRS and say which one it is',
          ],
        },
      },
      { say: 'Notice what is missing: degrees. You may store and share coordinates in EPSG:4326. You never measure in it.' },
      { say: 'A city sits well inside one UTM zone, so UTM works. Look up your zone with the formula from lesson 2, then type its code, like EPSG:32616.' },
      { say: 'Now the messier problem. A shapefile arrives with its .prj file missing. QGIS says the CRS is unknown, and the layer draws nowhere, or in the sea.' },
      {
        say: 'You can often guess the CRS from the size of the numbers. Compare them with where the city should fall.',
        board: {
          title: 'Guess a CRS from the numbers',
          lines: [
            'Like −87.6 and 41.9: degrees, longitude then latitude',
            'Like 447000 and 4636000: meters, probably UTM',
            'Like 1175000 and 1900000: feet, probably State Plane',
            'Then check: does the layer land on the right city?',
          ],
        },
      },
      { say: 'Two commands look alike and do opposite things. Assign a CRS says what the numbers already mean and moves nothing. Reproject changes the numbers.' },
      {
        say: 'Use each at the right moment. Assign when the label is missing or wrong. Reproject when the label is right and you want other units.',
        board: {
          title: 'Assign versus reproject',
          lines: [
            'Assign: fix the label; the coordinates stay the same',
            'Use when: no CRS, or the wrong one is written',
            'Reproject: recalculate the coordinates into a new CRS',
            'Use when: the label is right and you need meters',
          ],
        },
      },
      { say: 'The classic mistake: reprojecting a mislabeled layer. Wrong numbers become other wrong numbers, and the layer lands in the ocean. Fix the label first.' },
      { say: 'A smaller trap is the datum. A layer in NAD83 drawn on WGS 84 can sit a meter or two off. Fine for a neighborhood, not for a survey.' },
      { say: 'Last, units. In a State Plane layer in feet, a buffer of “500” means 500 feet. Read the layer’s units before you type a distance.' },
      {
        check: {
          ask: 'A layer has coordinates near 447000, 4636000, but its CRS reads EPSG:4326 and it draws nowhere near the city. What first?',
          replies: [
            'Reproject it to EPSG:3857',
            'Buffer it to find where it lands',
            'Assign the right UTM CRS, since the label is wrong',
            'Delete it and ask for another',
          ],
          right: 2,
          why: 'Numbers that size are meters, not degrees, so the label is wrong. Assign the true CRS first. Reprojecting a mislabeled layer only moves the error.',
        },
      },
      {
        solve: {
          title: 'Find the UTM zone',
          prompt: 'Denver sits near longitude −105.0. Use zone = floor((longitude + 180) ÷ 6) + 1. Which UTM zone is it in?',
          answer: 13,
          hints: [
            'Add 180 to −105. That gives 75.',
            '75 ÷ 6 is 12.5. Round down to 12, then add 1.',
          ],
          solution: '−105 + 180 = 75. 75 ÷ 6 = 12.5, round down to 12, plus 1 = zone 13. In WGS 84 that is EPSG:32613.',
          after: 'Zone 13 it is. The same four moves give you the zone for any city on Earth.',
        },
      },
      {
        solve: {
          title: 'Why degrees mislead',
          prompt: 'At latitude 60° N, one degree of longitude is about 55.5 km. About how many km is a gap of 0.25 degrees of longitude there?',
          answer: 13.9,
          tolerance: 0.3,
          unit: 'km',
          hints: [
            'Take a quarter of 55.5 km.',
            '55.5 ÷ 4 is 13.875.',
          ],
          solution: '0.25 × 55.5 km = 13.875 km, about 13.9 km. At the equator the same gap would be about 27.8 km, twice as far.',
          after: 'A gap in degrees is a different length every few hundred miles. That is why we measure in meters.',
        },
      },
      {
        check: {
          ask: 'Your layer’s units are feet. You want a half-mile buffer. What distance do you type?',
          replies: ['0.5', '805', '2,640', '5,280'],
          right: 2,
          why: 'A mile is 5,280 feet, so half a mile is 2,640 feet. Typing 805 would be right only for a layer in meters.',
        },
      },
      {
        lab: {
          title: 'Rescue a layer with no CRS',
          at: 2,
          intro: 'Come over to the map table. Marco was sent a layer of fire hydrants with no .prj file. Let’s find out where it belongs.',
          steps: [
            {
              do: 'Open the layer and read its properties',
              see: 'The CRS box is blank. The attribute table shows an x of about 1,175,000 and a y of about 1,900,000 for the first hydrant.',
            },
            {
              do: 'Guess the CRS from the numbers',
              ask: 'What do coordinates near 1,175,000 and 1,900,000 most likely mean?',
              replies: [
                'Degrees of longitude and latitude',
                'State Plane coordinates in feet',
                'UTM coordinates in meters',
              ],
              right: 1,
              why: 'Degrees never pass 180, and UTM eastings stay under about 834,000. A first number over a million, with a northing near two million, fits State Plane in feet.',
            },
            {
              do: 'Assign the city’s State Plane CRS',
              see: 'The hydrants jump onto the city’s streets, one at each corner, where Marco knows they belong. The coordinates did not change. Only the label did.',
            },
            {
              do: 'Reproject the hydrants to UTM in meters',
              ask: 'Why reproject now, instead of just buffering in feet?',
              replies: [
                'Marco’s other layers are in meters and he wants one unit throughout',
                'Reprojecting fixes the wrong label',
                'Feet cannot be used for buffers at all',
              ],
              right: 0,
              why: 'Feet work fine. But mixing units invites a mistake like a 500-foot buffer typed as 500 meters. One unit across the project is safer.',
            },
            {
              do: 'Measure from one hydrant to the next',
              see: 'The ruler reads 245 meters between two hydrants on the same block, about 800 feet. A believable distance, so the CRS is right.',
            },
          ],
          record: 'In your own words: how do you decide between assigning a CRS and reprojecting?',
          after: 'Checking that distances are believable is the cheapest test there is. Do it every time a layer arrives from someone else.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-line checklist for any layer that arrives, before you use it.',
          example: 'Find its CRS and units. Check it lands on the right place. Measure one distance I know.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask what the question measures: area wants equal-area, distance wants a local CRS in meters or feet, and degrees are for storing only.',
      'You can guess a missing CRS from the size of the coordinates, then check it lands on the right place.',
      'Assign a CRS to fix a wrong or missing label. Reproject to change the units. Never reproject a mislabeled layer.',
      'Read the layer’s units before typing a distance, and measure something you know to prove the CRS.',
    ],
    words: [
      { term: 'assign a CRS', means: 'to write the correct CRS on a layer without changing its numbers' },
      { term: 'reproject', means: 'to recalculate a layer’s coordinates in a different CRS' },
      { term: '.prj file', means: 'the small file that stores a shapefile’s CRS' },
      { term: 'easting and northing', means: 'the x and y of a projected CRS, in meters or feet' },
      { term: 'State Plane', means: 'a set of local coordinate systems for each U.S. state' },
    ],
    homework: {
      deed: 'Find the CRS of a real layer and check one distance',
      how: '1. Download a free layer such as your county’s tracts from the Census cartographic boundary page, or any layer from your city’s open data portal. 2. Open it in QGIS and read its CRS and units in Layer Properties. 3. Use the measure tool to check one distance you know, such as the length of a block. 4. Write down the CRS code, the units and the distance you measured, and whether it was believable.',
      link: 'https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'up201-6',
    title: 'Joins that fail, and how to find out why',
    minutes: 13,
    goals: [
      'Count what matched and what did not on both sides of a join',
      'Name the usual causes of a failed join and the fix for each',
      'Clean placeholder values before mapping a rate',
    ],
    steps: [
      {
        say: 'In lesson 3 you ran a join that worked. Real ones fail, and usually in silence. Today you learn to catch that and to find the cause fast.',
        board: {
          title: 'UP 201 · Lesson 6: Joins that fail',
          lines: [
            'A join is not done until you count matches',
            'The usual causes, and a first fix for each',
            'Reading the pattern of the misses',
            'Cleaning placeholder numbers',
          ],
        },
      },
      { say: 'The rule for today: a join is not finished until you have counted what matched. A map with blank tracts looks finished and is not.' },
      {
        say: 'Count both sides, every time. Shapes with no row leave holes. Rows with no shape are numbers you were given and cannot place.',
        board: {
          title: 'Count both sides',
          lines: [
            'Shapes in the layer: 412',
            'Rows in the table: 430',
            'Matched: 412',
            'Shapes with no row: 0',
            'Table rows with no shape: 18',
          ],
        },
      },
      { say: 'Cause one: the key’s type. The GEOID is text in one place and a number in the other, and they never match. Make both text.' },
      { say: 'Cause two: stray characters. A space after the code, or a prefix, and “17031010100” no longer equals “17031010100 ”. Trim the key.' },
      { say: 'The prefix is real. A data.census.gov table has a GEO_ID like 1400000US17031010100. The first nine characters name the kind of area. Cut them.' },
      {
        say: 'Here are the usual suspects, with the first thing to try for each.',
        board: {
          title: 'Common causes of a bad join',
          lines: [
            'Text on one side, a number on the other: make both text',
            'Leading zeros dropped by a spreadsheet: restore as text',
            'Spaces or a prefix such as 1400000US: trim the key',
            'A different year’s tracts: match the years',
            'Duplicate keys: one shape gets two rows',
          ],
        },
      },
      { say: 'Tracts are redrawn every ten years. A table about the newer tracts will not line up with an older layer. Check which tract year each file uses.' },
      { say: 'Duplicates are sneaky. If a key appears twice in the table, a shape may pick up two rows, or only the first. Count rows against shapes.' },
      { say: 'Now read the pattern of the misses. It usually points straight at the cause, so look before you start trying fixes.' },
      {
        say: 'Three patterns cover most cases. Learn what each one tends to mean.',
        board: {
          title: 'Reading the pattern of the misses',
          lines: [
            'Nearly everything misses: the key’s type or a prefix',
            'A scattered few miss: open those rows and look',
            'A cluster in one place misses: the year or the area',
            'Rows with no shape: the table covers a wider area',
          ],
        },
      },
      { say: 'One more trap: placeholders. Placeholders: ACS files put −666666666 where no estimate could be made. Some downloads show a dash. It is not a value.' },
      {
        check: {
          ask: 'A median-income column holds −666666666 for two tracts. What should you do before mapping?',
          replies: [
            'Leave it; the map will show them as the lowest',
            'Delete both tracts from the layer',
            'Add 666666666 to all values',
            'Set them to empty and show them as “no data”',
          ],
          right: 3,
          why: 'The number means “no estimate,” not an income. Empty the cell and shade the tracts gray with a legend note, so they are visible but not misread.',
        },
      },
      {
        solve: {
          title: 'Count the misses',
          prompt: 'A layer has 2,180 tracts. The table has 2,200 rows. The join matched 2,150. How many records failed to match in all, counting both sides?',
          answer: 80,
          hints: [
            'Shapes with no row: 2,180 − 2,150. Table rows with no shape: 2,200 − 2,150.',
            '30 shapes plus 50 rows.',
          ],
          solution: 'Unmatched shapes = 2,180 − 2,150 = 30. Unmatched rows = 2,200 − 2,150 = 50. Together, 80 records need a look.',
          after: 'Eighty is small enough to open by hand. Often the misses share one cause you can see in the first few.',
        },
      },
      {
        check: {
          ask: 'A join matches 640 of 900 shapes. The layer’s GEOIDs look like 06075010100, the table’s like 1400000US06075010100. What is the fix?',
          replies: [
            'Cut the first nine characters from the table’s key',
            'Reproject the layer',
            'Round the numbers in the table',
            'Use a different table',
          ],
          right: 0,
          why: 'The keys differ only by the 1400000US prefix, which is nine characters. Trim it and the keys match. Reprojecting changes places, never keys.',
        },
      },
      {
        lab: {
          title: 'The join doctor',
          at: 2,
          intro: 'Come over to the map table. Marco’s join came back with blank tracts on the map. Let’s find out why, one test at a time.',
          steps: [
            {
              do: 'Run the join and read the report',
              see: 'The report says 640 of 900 shapes matched. 260 tracts are blank on the map, spread all over the city, not in one corner.',
            },
            {
              do: 'Put the two key columns side by side',
              ask: 'The layer shows 06075010100. The table shows 1400000US06075010100. What is the fix?',
              replies: [
                'Cut the first nine characters from the table’s key',
                'Delete the layer’s key',
                'Convert both keys to numbers',
              ],
              right: 0,
              why: 'Matching misses all over the city point to a key problem, not a place problem. Here the table adds a nine-character prefix. Trim it and rejoin.',
            },
            {
              do: 'Rerun the join after the fix',
              see: 'Now 898 of 900 shapes match. Two tracts are still blank.',
            },
            {
              do: 'Open the two blank tracts',
              ask: 'Both blank tracts are a harbor and a park with no residents, and the table has no row for them. What do you do?',
              replies: [
                'Mark them “no residents” in the legend and keep them',
                'Fill them with the city average',
                'Hide them so the map looks complete',
              ],
              right: 0,
              why: 'No residents means no rate, and that is a true answer. Filling in an average would invent data. Say it on the map and move on.',
            },
            {
              do: 'Write down the match count',
              see: 'Marco notes “898 of 900 matched; 2 tracts have no residents” in the data log. Next year, whoever redoes this will know it was checked.',
            },
          ],
          record: 'In your own words: what does it tell you when misses are spread all over versus in one cluster?',
          after: 'Counting matches and reading the pattern of the misses takes five minutes. Skipping it can ruin a report.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you tell from a join report whether the cause is the key’s format or a few odd tracts?',
          look: ['all over', 'pattern', 'key', 'prefix', 'text', 'few'],
          model: 'If misses are spread everywhere, the key’s format is the suspect: text versus number, a prefix or spaces. If only a few miss, open those rows and look for something special about them, like no residents or a different year.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A join is finished only when you have counted matches on both sides: shapes with no row and rows with no shape.',
      'Usual causes: text versus number, lost leading zeros, stray spaces or a 1400000US prefix, different tract years, duplicate keys.',
      'Misses spread everywhere point to the key’s format; a few misses mean opening those rows.',
      'Turn placeholder values like −666666666 into empty cells, and say “no data” on the map.',
    ],
    words: [
      { term: 'key', means: 'the field two tables share, used to match their rows' },
      { term: 'GEO_ID', means: 'the Census data site’s area code, with a 1400000US prefix on tracts' },
      { term: 'null', means: 'an empty cell, meaning no value is known' },
      { term: 'placeholder value', means: 'a special number such as −666666666 that stands for “no estimate”' },
      { term: 'data log', means: 'a running list of each file used, where it came from and what was done to it' },
    ],
    homework: {
      deed: 'Join a census table to tracts and log the match count',
      how: '1. Download your county’s tract boundaries from the Census cartographic boundary page and one ACS table for the same county from data.census.gov (a poverty or income table works). 2. Open both in QGIS or a spreadsheet and fix the key so they match. 3. Run the join and write down how many tracts matched and how many did not. 4. If any missed, find out why and write it in one line.',
      link: 'https://data.census.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'up201-7',
    title: 'Which tool answers which question?',
    minutes: 13,
    goals: [
      'Turn a plain question into the right GIS tool',
      'Run overlays in the right order and report areas in the right units',
      'Avoid counting people or places twice',
    ],
    steps: [
      {
        say: 'Nobody asks you for a buffer. They ask who lives near the station. Your skill is turning those words into tools, in the right order.',
        board: {
          title: 'UP 201 · Lesson 7: Question to tool',
          lines: [
            'Words in the question point to a tool',
            'Select, buffer, overlay, count, measure',
            'Order of operations, and units',
            'Do not count anything twice',
          ],
        },
      },
      {
        say: 'Here is the translation table. Learn the left column as questions and the right column as tools.',
        board: {
          title: 'Question to tool',
          lines: [
            'Which features meet a rule? Select by attribute',
            'Which are near X? Buffer, then select by location',
            'How much overlaps? Intersect, then add up area',
            'How many points in each area? Count points in polygon',
            'Which is closest? Distance to nearest feature',
          ],
        },
      },
      { say: 'Take “how many bus stops are in each tract?” That is counting points in polygons. The result is a new field on the tracts: the stop count for each.' },
      { say: 'Then “which tracts have no stops?” is a simple selection on that new field: stops = 0. One tool makes a field and another asks a question of it.' },
      { say: 'Now “how many acres of parcels sit in the flood zone?” Intersect parcels with the flood layer, make a new area field, then add it up. Order matters.' },
      {
        say: 'The trap is the old area field. After an intersect each parcel is cut to the part inside the zone. The old field still holds the whole parcel.',
        board: {
          title: 'Overlay order',
          lines: [
            '1. Intersect the parcels with the flood zone',
            '2. Calculate a new area field on the result',
            '3. Add up the new field, or group it by owner',
            'Old area field = the whole parcel',
            'New area field = only the part inside',
          ],
        },
      },
      { say: 'Units come along for the ride. An area made in a CRS in meters is in square meters. Convert before you report: an acre is about 4,047 square meters.' },
      {
        say: 'A few conversions are worth knowing cold, because reports use acres and miles while your layers use meters or feet.',
        board: {
          title: 'Units to know',
          lines: [
            '1 acre = 43,560 square feet',
            '1 acre ≈ 4,047 square meters',
            '1 square mile = 640 acres',
            '1 mile = 5,280 feet ≈ 1,609 meters',
            'A half mile is 2,640 feet, about 805 meters',
          ],
        },
      },
      { say: 'Write each step down as you do it: the layer in, the tool, the setting, the layer out. A map you cannot retrace is a map nobody can check.' },
      { say: 'Do not memorize tool names. Memorize the five jobs in the table. Every program has them under slightly different words.' },
      {
        check: {
          ask: 'Which tool tells you how many clinics lie inside each census tract?',
          replies: [
            'Dissolve the clinics into one shape',
            'Buffer the tracts by a half mile',
            'Clip the clinics to the city outline',
            'Count points in polygon, with tracts as the polygons',
          ],
          right: 3,
          why: 'Counting points in polygons adds a field to each tract with the number of clinics inside it. The other tools reshape layers but do not count.',
        },
      },
      { say: 'Another trap is double counting. Buffers around nearby stops overlap, and a house in the overlap sits inside two circles.' },
      { say: 'The fix: dissolve the buffers into one shape before you intersect with tracts. Then each spot on the ground is inside the area once, or not at all.' },
      {
        solve: {
          title: 'Parcels in the flood zone',
          prompt: 'After an intersect, three parcels have these parts inside the flood zone: 0.30, 0.50 and 0.20 acres. How many square feet in all? (1 acre = 43,560 sq ft)',
          answer: 43560,
          hints: [
            'Add the three parts in acres first.',
            '0.30 + 0.50 + 0.20 is exactly 1 acre.',
          ],
          solution: '0.30 + 0.50 + 0.20 = 1.00 acre. 1 acre × 43,560 = 43,560 square feet.',
          after: 'Add first, then convert. Fewer steps, fewer places to slip.',
        },
      },
      {
        check: {
          ask: 'You intersect overlapping, un-dissolved stop buffers with tracts and add up the people. What goes wrong?',
          replies: [
            'Nothing; overlaps cancel out',
            'People in the overlaps are counted once per buffer, so more than once',
            'The tracts are cut too small',
            'The buffers become polygons',
          ],
          right: 1,
          why: 'Each buffer is its own shape, so a person in two circles is in two pieces and gets added twice. Dissolve first so each place is covered once.',
        },
      },
      {
        lab: {
          title: 'Same question, three tools',
          at: 1,
          intro: 'Come over to the model city. Marco laid wooden bus stops on it. We will ask three questions of the same blocks and watch which tool answers which.',
          steps: [
            {
              do: 'Pin the bus stops on the model',
              see: 'Six wooden pegs stand on corners along two avenues. Each is a point on the glowing map beneath.',
            },
            {
              do: 'Ask: which blocks are near a stop?',
              see: 'Marco draws a half-mile circle around each peg. The circles overlap in the middle, where two avenues cross, and blocks there sit in two circles.',
            },
            {
              do: 'Count homes inside the circles',
              ask: 'Blocks in two circles would be counted twice. What fixes it?',
              replies: [
                'Merge the circles into one shape, then count',
                'Delete the overlapping blocks',
                'Count each circle and halve the total',
              ],
              right: 0,
              why: 'Merging, which GIS calls dissolve, gives one covered area, so each home is in it once. Deleting or halving would guess, not count.',
            },
            {
              do: 'Ask: which blocks have no stop at all?',
              see: 'On the table, the uncovered blocks glow red along the north edge. That is a selection on a field, not a buffer: “stops within range = 0.”',
            },
            {
              do: 'Ask: which stop is closest to the school?',
              see: 'A line runs from the school to one peg, 3 blocks away. This is a nearest-neighbor question, a third tool.',
            },
          ],
          record: 'In your own words: which question needed which tool, and why not the same one for all three?',
          after: 'Three different questions, three different tools. Choosing is most of the job; the clicking is the easy part.',
        },
      },
      {
        note: {
          prompt: 'Write three questions about your own neighborhood, and the GIS tool that would answer each.',
          example: 'How many parks are in my county’s tracts? Count points in polygon.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Turn the question into a tool: select by rule, buffer for near, intersect for overlap, count points in polygon, nearest for closest.',
      'After an intersect, make a new area field. The old one still holds the whole feature.',
      'Report areas in the right units: an acre is 43,560 square feet, about 4,047 square meters.',
      'Dissolve overlapping buffers before counting, so nothing is counted twice.',
    ],
    words: [
      { term: 'select by attribute', means: 'choosing features by the values in their fields' },
      { term: 'select by location', means: 'choosing features by where they sit relative to another layer' },
      { term: 'count points in polygon', means: 'adding to each area a count of the points inside it' },
      { term: 'nearest neighbor', means: 'the closest feature to a given one' },
      { term: 'double counting', means: 'adding the same person or place twice because shapes overlap' },
    ],
    homework: {
      deed: 'Write five questions about your county and pick the tool for each',
      how: '1. Think of five questions you could ask about a place you know, such as “how many libraries are in each tract?” 2. Next to each, write the tool that answers it (select, buffer, intersect, count points in polygon, nearest) and the layers you would need. 3. Pick the easiest one and, if you have QGIS, try it with a free layer such as your city’s open data. 4. Save your list as a page.',
      link: 'https://qgis.org/download/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'up201-8',
    title: 'Margins of error and class breaks you can defend',
    minutes: 14,
    goals: [
      'Read a margin of error and judge whether two tracts really differ',
      'Combine margins of error the right way when adding tracts',
      'Choose class breaks to suit the data, and share them across maps you compare',
    ],
    steps: [
      {
        say: 'Lesson 3 told you ACS numbers have a margin of error. Today you use it: to decide when a difference is real and when it is only noise.',
        board: {
          title: 'UP 201 · Lesson 8: Margins and breaks',
          lines: [
            'Reading a margin of error',
            'Is the difference real?',
            'Adding tracts, and adding margins',
            'Class breaks you can defend',
          ],
        },
      },
      {
        say: 'An estimate and its margin together give a likely range. The margin is published at 90 percent confidence, so the truth is probably inside.',
        board: {
          title: 'Reading an estimate',
          lines: [
            'Estimate: 22% of people below poverty',
            'Margin of error: ± 8 points (90% confidence)',
            'Likely range: 14% to 30%',
            'A wide range means weak evidence',
          ],
        },
      },
      { say: 'A tract is a small sample, so its margins run wide. Tract A: 18% ± 3. Tract B: 22% ± 8. B is higher on paper, but the ranges are 15–21 and 14–30.' },
      { say: 'Those ranges overlap, so you cannot honestly say B is higher. Ranges that do not overlap are a safe sign of a real difference.' },
      { say: 'Overlapping ranges might still differ, but these numbers do not show it. Say “may be higher,” or nothing. Never claim more than the data can carry.' },
      { say: 'Now adding tracts. Estimates just add. Margins do not. If you add the margins you overstate the error, because errors rarely all point one way.' },
      {
        say: 'The Census Bureau gives a simple rule for sums: square each margin, add the squares, and take the square root.',
        board: {
          title: 'Combining margins',
          lines: [
            'Estimates add: 300 + 500 = 800',
            'Margins: square, add, then square root',
            '± 30 and ± 40: 900 + 1,600 = 2,500',
            'The square root of 2,500 is 50: ± 50',
            'Not ± 70. Adding margins overstates the error',
          ],
        },
      },
      {
        solve: {
          title: 'Combine two margins',
          prompt: 'Two tracts are added together. Their margins of error are ± 60 and ± 80. What is the margin of error of the sum?',
          answer: 100,
          hints: [
            'Square each margin: 60 × 60 and 80 × 80. Then add them.',
            '3,600 + 6,400 = 10,000. Take the square root.',
          ],
          solution: '60² = 3,600. 80² = 6,400. 3,600 + 6,400 = 10,000. The square root of 10,000 is 100, so ± 100. Adding 60 and 80 would wrongly give 140.',
          after: 'The combined margin is a bit less than the two added. Merging tracts does tighten your estimate.',
        },
      },
      {
        check: {
          ask: 'Tract C: 12% ± 5. Tract D: 25% ± 4. What can you honestly say?',
          replies: [
            'Nothing; both are estimates',
            'D is higher; the ranges, 7–17 and 21–29, do not overlap',
            'They are equal',
            'C is higher because its margin is larger',
          ],
          right: 1,
          why: 'C’s range tops out at 17 and D’s starts at 21, so there is a gap. That is a safe sign of a real difference. A larger margin only means less certainty.',
        },
      },
      { say: 'If a map of tracts looks noisy, combine neighboring tracts into bigger areas, or step up to the county. Say what you traded: detail for certainty.' },
      { say: 'And flag the weakest ones. Mark tracts whose margin is larger than the estimate itself, with a pattern or a note. Never drop them silently.' },
      { say: 'Now the shades. Take five classes for twenty tracts. Quantile puts four tracts in each; equal interval cuts the range into five equal widths.' },
      {
        say: 'Pick the method to suit the data. Then follow the habits of people who make maps that others rely on.',
        board: {
          title: 'Choosing class breaks',
          lines: [
            'A few huge values: quantile or natural breaks',
            'Values spread evenly: equal interval is fine',
            'Two maps to compare: use the same breaks on both',
            'Round the breaks: 10, 20, 30, not 9.7 and 19.4',
            'Say the method in the map’s notes',
          ],
        },
      },
      { say: 'Shared breaks matter. If a 2010 map and a 2020 map pick their own breaks, one shade means two ranges, and readers see change that is not there.' },
      {
        solve: {
          title: 'Equal-interval classes',
          prompt: 'Poverty rates across your tracts run from 4% to 54%. You want five equal-interval classes. How wide is each class, in percentage points?',
          answer: 10,
          hints: [
            'Subtract the lowest from the highest to get the range.',
            '54 − 4 = 50. Divide by 5 classes.',
          ],
          solution: 'Range = 54 − 4 = 50. 50 ÷ 5 classes = 10 points each: 4–14, 14–24, 24–34, 34–44, 44–54.',
          after: 'Ten points wide. Compare that with quantile breaks and you will see why the choice matters.',
        },
      },
      {
        check: {
          ask: 'You map percent without a car in 2010 and in 2020, to show change. Each map picks its own breaks. What is wrong?',
          replies: [
            'Nothing; the software chose them',
            'The maps should have different titles',
            'The same shade means different values, so the maps cannot be compared',
            'Quantile is always wrong',
          ],
          right: 2,
          why: 'To compare maps, a shade must mean the same range on both. Use one shared set of breaks, wide enough to cover both years.',
        },
      },
      {
        lab: {
          title: 'Same data, three ways',
          at: 2,
          intro: 'Come over to the map table. Marco has one set of poverty rates by tract. We will shade it three ways and read what each one says.',
          steps: [
            {
              do: 'Shade with equal intervals',
              see: 'Most of the city is pale. Two tracts downtown are dark. The map says “a few tracts are far worse than everyone else.”',
            },
            {
              do: 'Shade with quantiles',
              see: 'Every shade has the same number of tracts. A band of medium-dark tracts shows along the rail line. The map says “poverty follows the rail line.”',
            },
            {
              do: 'Compare the two maps',
              ask: 'Both are made from the same data. Which is dishonest?',
              replies: [
                'Neither, if the method is stated on the map',
                'Equal interval, always',
                'Quantile, always',
              ],
              right: 0,
              why: 'Each reveals something true. The harm comes from hiding the method, so a reader cannot tell which story they are being given.',
            },
            {
              do: 'Flag the tracts with large margins',
              see: 'Eleven tracts get a dotted pattern because their margin is larger than their estimate. Most are small tracts in the north. The pattern shows a reader where to be careful.',
            },
          ],
          record: 'In your own words: how would you write a note under the map so a reader knows how the shades were chosen?',
          after: 'Marco’s legend now says “Quantile classes; hatching marks estimates with a margin larger than the value.” That is a map people can trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: two tracts show 18% and 22%. How do you decide whether to say one is higher?',
          look: ['margin', 'range', 'overlap', 'confidence', 'noise'],
          model: 'Add and subtract each margin to get a range for each tract. If the ranges do not overlap, the difference is probably real. If they overlap, say the tracts may differ and do not claim more than the data can support.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An ACS estimate and its margin give a likely range. If two tracts’ ranges do not overlap, the difference is probably real.',
      'Estimates add. To combine margins, square each, add, and take the square root; do not just add them.',
      'Pick class breaks to suit the data, round them, and say the method on the map.',
      'Maps you compare must share the same breaks, and tracts with weak estimates should be flagged, not dropped.',
    ],
    words: [
      { term: 'confidence level', means: 'how sure we are the true value lies in the range; ACS uses 90 percent' },
      { term: 'margin of error', means: 'the plus-or-minus that turns an estimate into a likely range' },
      { term: 'quantile', means: 'class breaks that put the same number of features in each class' },
      { term: 'equal interval', means: 'class breaks that cut the range into equal-width bins' },
      { term: 'natural breaks', means: 'class breaks placed at the big gaps in the data' },
      { term: 'hatching', means: 'a pattern drawn over areas to flag them, such as weak estimates' },
    ],
    homework: {
      deed: 'Map one rate two ways and flag the weak tracts',
      how: '1. Get one ACS rate for your county’s tracts from data.census.gov, with its margin of error column. 2. Make two maps in QGIS or a free tool, one with equal intervals and one with quantiles, and write one sentence on how each story differs. 3. Mark every tract where the margin is bigger than the estimate. 4. Save the two maps and your sentences.',
      link: 'https://colorbrewer2.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'up201-9',
    title: 'From a planner’s email to a map question',
    minutes: 14,
    goals: [
      'Turn a vague request into a question a map can answer',
      'Write a short data plan with sources, years and assumptions',
      'Reply to a busy person with the answer first',
    ],
    steps: [
      {
        say: 'On the job nobody hands you a clean layer. They hand you a sentence. Today is about turning that sentence into work you can actually do.',
        board: {
          title: 'UP 201 · Lesson 9: A request becomes a map question',
          lines: [
            'Restate the request in measurable words',
            'List the data, its source and its year',
            'Say your assumptions in the open',
            'Reply with the answer first',
          ],
        },
      },
      { say: 'Marco, the planner, sends you an email: “Does the new library branch reach seniors? Council meets Thursday.” That is the whole brief.' },
      { say: 'Your first job is to make each word measurable. “Reach” and “seniors” sound clear, but neither is a number yet. A map cannot answer a vague word.' },
      {
        say: 'Go word by word, and write down what you decide. Here is how it might look for Marco’s sentence.',
        board: {
          title: 'Make each word measurable',
          lines: [
            'Reach: within a half-mile walk, about 10 minutes',
            'Seniors: residents aged 65 and over',
            'Area: the city, shown by census tract',
            'Year: the latest ACS five-year estimate',
            'Answer: percent of seniors inside the circle',
          ],
        },
      },
      { say: 'Writing it down is not delay. It is the work. If Marco meant a full mile, you want to hear that before you build anything, not on Thursday.' },
      { say: 'Next, the data plan. For each layer, note what it is, where it comes from, which year, and what shape it is stored in. A short table is enough.' },
      {
        say: 'Here is a data plan for Marco’s question. Every line names a source, which means someone can check your work.',
        board: {
          title: 'A data plan',
          lines: [
            'Tracts: Census TIGER/Line, 2020 tracts',
            'Seniors: ACS five-year table, by tract',
            'Library: Marco’s address, placed as one point',
            'Streets: city open data, if we need walking routes',
            'CRS: the local UTM zone, in meters',
          ],
        },
      },
      { say: 'Where do you look? The Census Bureau for tracts and population tables. Your city’s open data portal for parcels, zoning, streets and facilities.' },
      { say: 'OpenStreetMap has stores, parks and bus stops. FEMA publishes flood maps. The USGS has elevation. Learn these five names and you can start most jobs.' },
      { say: 'Open data comes with a date and a license. Read both. A 2016 layer may miss the newest building, and some data must be credited when reused.' },
      { say: 'Then list your assumptions: people spread evenly across a tract, a straight half mile standing in for a walk, five survey years standing for one.' },
      {
        check: {
          ask: 'Marco asks whether a clinic is “close to residents.” What is the best first step?',
          replies: [
            'Buffer it by a mile and send the map',
            'Ask what close means, and for whom, and write it as a distance',
            'Count the clinics in the county',
            'Shade the tracts by population',
          ],
          right: 1,
          why: 'Close is not a distance. Close to whom, by what route, within how many minutes or miles? Pin that down first, or you may build the wrong map well.',
        },
      },
      { say: 'When the work is done, the answer goes back in words. A planner reads a paragraph and one map. Nobody wants your steps; they want your finding.' },
      {
        say: 'A good reply has five parts, always in this order. The answer comes first because Marco may read only the first line.',
        board: {
          title: 'The reply that works',
          lines: [
            'One sentence answer first',
            'The number, with its unit and its year',
            'One caution that could change the answer',
            'The map attached, with its source on it',
            'What you would check next',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line serves a busy planner best?',
          replies: [
            'I loaded the tract layer and reprojected it to UTM first.',
            'Here is a long history of how I did the analysis.',
            'About 61% of seniors live within a half-mile walk of the new branch.',
            'I have some questions about the data before I begin.',
          ],
          right: 2,
          why: 'It gives the answer, the unit and the distance in one line. The other openings make Marco dig for the point or describe your work instead of your finding.',
        },
      },
      {
        code: {
          title: 'Reply to Marco',
          kind: 'write',
          prompt: 'Marco wrote: “Does the new library branch reach seniors?” Reply in 60 to 180 words: restate the question as a distance, name the data, say one assumption, and say what you will send him.',
          starter: 'Marco, I will make you a map.',
          tests: [
            { name: '60 to 180 words', words: [60, 180] },
            { name: 'Names a distance or walk time', uses: 'half[- ]mile|800|805|10[- ]minute|ten[- ]minute|mile|walk', flags: 'i' },
            { name: 'Names the seniors measure', uses: 'senior|65', flags: 'i' },
            { name: 'Names census data', uses: 'census|ACS|tract', flags: 'i' },
            { name: 'States an assumption', uses: 'assum', flags: 'i' },
            { name: 'Promises the map', uses: '\\bmap\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you will measure: seniors within a half-mile walk of the branch, by census tract.',
            'Then the source (ACS five-year estimates), one assumption (people spread evenly across each tract) and what he gets (a map and a number by Wednesday).',
          ],
          solution: 'Marco, here is how I read your question. I will measure the share of residents aged 65 and over who live within a half-mile walk, about ten minutes, of the new branch. I will use the latest ACS five-year estimates by census tract and the city’s tract boundaries. I am assuming seniors are spread evenly across each tract, and that a straight half mile stands in for the walk. You will get one map and one number, with the sources on the page, by Wednesday noon. If you meant a full mile, tell me now and I will change it.',
          review: 'Look for a measurable distance, the seniors measure, the data sources, an assumption said in the open, and what Marco receives and when.',
          after: 'Short, specific and honest. Marco knows what he is getting and what could change it.',
        },
      },
      {
        note: {
          prompt: 'Write a request you might get at work or school, and make each vague word in it measurable.',
          example: '“Is the park nearby?” becomes: a park within a ten-minute walk of the school.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Make every word of a request measurable: a distance, a group, an area and a year.',
      'A data plan names each layer, its source, its year and its CRS, so others can check your work.',
      'Say your assumptions in the open, and read each dataset’s date and license.',
      'Reply with the answer first, then the number, one caution, the map with its source, and what is next.',
    ],
    words: [
      { term: 'data plan', means: 'a short list of each layer, its source, year and format' },
      { term: 'open data portal', means: 'a city or county website where public datasets can be downloaded' },
      { term: 'assumption', means: 'something you treat as true to do the analysis, which you must state' },
      { term: 'license', means: 'the terms under which a dataset may be reused' },
      { term: 'TIGER/Line', means: 'the Census Bureau’s boundary files for tracts, roads and more' },
    ],
    homework: {
      deed: 'Turn a vague request into a map question and data plan',
      how: '1. Write a vague request someone might make about your area, such as “Are parks fairly spread out?” 2. Rewrite it as one measurable question with a distance, a group of people, an area and a year. 3. Make a five-line data plan: each layer, its source, its year. 4. Write two assumptions you would state. Keep the page.',
      link: 'https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'up201-10',
    title: 'Service areas: a circle is not a walk',
    minutes: 14,
    goals: [
      'Say how a walking service area differs from a straight-line buffer',
      'Turn a walking trip into minutes and a share lost into a percent',
      'Report both numbers and say who a measure leaves out',
    ],
    steps: [
      {
        say: 'Delphine, the neighborhood advocate, says her lost grocery is one little square on a map. For her, the question is the walk, not the circle.',
        board: {
          title: 'UP 201 · Lesson 10: Service areas',
          lines: [
            'A circle is not a walk',
            'Network distance and walk time',
            'Who a measure leaves out',
            'Reporting both numbers',
          ],
        },
      },
      { say: 'A straight-line buffer ignores a highway, a rail line, a river. A person has to go around. A service area follows the real streets.' },
      {
        say: 'Here are the two ways to draw near. Planners often run both and compare, since the gap between them is itself a finding.',
        board: {
          title: 'Two ways to draw “near”',
          lines: [
            'Buffer: a circle of straight-line distance',
            'Service area: streets you can walk in ten minutes',
            'The walking area is usually smaller than the circle',
            'It shows gaps: highways, rails, dead ends',
            'Run both and compare',
          ],
        },
      },
      { say: 'Planners use about three miles an hour for walking. At that pace a half mile takes ten minutes, so the two rules of thumb agree.' },
      { say: 'Where do routes come from? From a street network, often OpenStreetMap, a free map made by volunteers. Free routing services can draw walking areas.' },
      { say: 'A walking area drawn that way is called an isochrone: a line of equal travel time. Many services need a free account, and all have usage limits.' },
      { say: 'OpenStreetMap is only as complete as the people who mapped it. Spot-check a few streets and paths you know before you trust a result.' },
      {
        say: 'Now what the result looks like. Here is a typical pair of numbers for a station area. Read them as a planner would.',
        board: {
          title: 'Reading a service-area result',
          lines: [
            'Circle: 4,000 seniors inside',
            'Walking area: 2,600 seniors inside',
            '2,600 ÷ 4,000 = 65% of the circle’s number',
            'About one in three counted by the circle cannot walk it',
          ],
        },
      },
      {
        solve: {
          title: 'How much does the circle overstate?',
          prompt: 'A circle puts 4,000 seniors inside. A walking service area puts 2,600 inside. What percent of the circle’s 4,000 does the circle count that the walk does not reach?',
          answer: 35,
          unit: 'percent',
          hints: [
            'Find how many the circle counts that the walk does not: 4,000 − 2,600.',
            '1,400 ÷ 4,000 is 0.35.',
          ],
          solution: '4,000 − 2,600 = 1,400 seniors counted by the circle who cannot walk there. 1,400 ÷ 4,000 = 0.35, or 35% of the circle’s count.',
          after: 'More than a third. That is the kind of gap a straight circle hides, and a council would want to know about it.',
        },
      },
      { say: 'Always ask who is left out. Does the walking area reach tracts with the most households without a car? A place can look served on a circle and not be.' },
      { say: 'One government example: the USDA’s Food Access Research Atlas maps low-income areas far from a supermarket, with cutoffs such as one mile in cities.' },
      { say: 'Notice it names its rule, a distance and a kind of store. Do the same: say what counts as near, and what counts as a store, in every note you write.' },
      {
        say: 'Distance is only one piece of access. A grocery can be near and still out of reach, so say what your map leaves out.',
        board: {
          title: 'Access is more than distance',
          lines: [
            'Distance: can people reach it on foot?',
            'Hours: is it open when they are free?',
            'Cost: can they afford what is sold there?',
            'Transit: does a bus fill the gap?',
            'A map shows distance; say what it leaves out',
          ],
        },
      },
      {
        check: {
          ask: 'A walking trip is 0.75 miles by the streets, at three miles an hour. About how long does it take?',
          replies: ['About 7 minutes', 'About 10 minutes', 'About 15 minutes', 'About 25 minutes'],
          right: 2,
          why: '0.75 ÷ 3 = 0.25 hours, which is 15 minutes. At three miles an hour each mile takes 20 minutes.',
        },
      },
      {
        check: {
          ask: 'A rail line has crossings a mile apart. A stop sits beside it. What does a walking service area show that a circle does not?',
          replies: [
            'People across the rail must walk to a crossing, so fewer fall inside',
            'More people fall inside than in the circle',
            'The rail line disappears',
            'Nothing; the two always agree',
          ],
          right: 0,
          why: 'The circle crosses the rail as if it were not there. The walk has to go around to a crossing, which pushes homes beyond the ten-minute line.',
        },
      },
      { say: 'When you tell the result, give both numbers, and say which you trust. Both numbers, plainly, is fair to the council and to Delphine.' },
      {
        lab: {
          title: 'Walk the model city',
          at: 1,
          intro: 'Come over to the model city. Marco has the grocery on one block and a rail line cutting the town in two. Let’s measure near two ways.',
          steps: [
            {
              do: 'Set the grocery on its block',
              see: 'A small wooden shop stands on a corner. On the map table beneath, a dot glows where the shop is.',
            },
            {
              do: 'Lay a string of half a mile, to scale, as a circle',
              see: 'The circle reaches fourteen blocks, including six on the far side of the rail line.',
            },
            {
              do: 'Walk the streets from the shop with a measured cord',
              ask: 'A home just across the rail is 0.9 miles by the only crossing. At three miles an hour, is it within ten minutes?',
              replies: [
                'No: 0.9 miles takes about 18 minutes',
                'Yes: it is inside the circle',
                'Yes: ten minutes covers a mile',
              ],
              right: 0,
              why: '0.9 ÷ 3 = 0.3 hours, which is 18 minutes. The circle said yes, and the walk says no.',
            },
            {
              do: 'Shade the walkable blocks',
              see: 'Marco colors the blocks reachable in ten minutes. The six blocks across the rail stay uncolored. The shaded area is a little over half of the circle.',
            },
            {
              do: 'Write down both counts',
              see: 'Marco notes: “Circle: 14 blocks. Walking, ten minutes: 8 blocks.” Under it he writes the walking speed and the rail crossings used.',
            },
          ],
          record: 'In your own words: why can a half-mile circle overstate who is served, and what would you report instead?',
          after: 'The same wooden block was inside the circle and outside the walk. Delphine would have told you that without a model.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a half-mile circle overstate who is served, and what would you report?',
          look: ['walk', 'route', 'barrier', 'rail', 'both', 'minutes'],
          model: 'A circle ignores barriers such as rail lines and highways, so it counts people who cannot walk there in ten minutes. I would report both the circle and the walking-area numbers, say the speed and the rule, and say who is left out.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A circle ignores barriers. A walking service area follows the street network, so it is smaller and shows gaps.',
      'About three miles an hour: a half mile is ten minutes, and each mile is twenty.',
      'Report both numbers, state your rule for near, and say who a measure leaves out.',
      'Check free street data against streets you know, since volunteer maps can be incomplete.',
    ],
    words: [
      { term: 'service area', means: 'the places reachable from a point along real routes in a set time' },
      { term: 'isochrone', means: 'a line joining places that take the same time to reach' },
      { term: 'street network', means: 'streets and paths stored as connected lines that routes can follow' },
      { term: 'OpenStreetMap', means: 'a free map of the world made by volunteers' },
      { term: 'access', means: 'how easily people can reach something they need' },
    ],
    homework: {
      deed: 'Compare a circle with your own walk to one place',
      how: '1. Pick one place you could walk to, such as a store or a library. 2. On a map app, draw or note a half-mile circle around it, and find three homes inside the circle. 3. For each, check the walking route and time in the map app. 4. Write one line: how many of the three are really within ten minutes?',
      link: 'https://www.openstreetmap.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'up201-11',
    title: 'Mapping people: privacy, small numbers and history',
    minutes: 13,
    goals: [
      'Choose a safer way to show data about people than a dot at each home',
      'Report a geocoder’s match rate and handle small counts',
      'Credit your sources and say what unit and history shape a map',
    ],
    steps: [
      {
        say: 'Maps can hurt people. A food pantry director asks you to map every client’s home for a grant report. A good project, and a risky one.',
        board: {
          title: 'UP 201 · Lesson 11: Mapping people',
          lines: [
            'A dot can name a person',
            'Show areas, not homes',
            'Small numbers can identify people',
            'Credit, license and history',
          ],
        },
      },
      { say: 'Ruth, the director, wants a dot at every client’s address. A dot says: someone here needed food. Zoom in, and anyone can see which house.' },
      { say: 'The map may be public. The clients never agreed to that. So before you build anything, ask one question: who could be harmed if this were public?' },
      {
        say: 'There are safer ways to show people. Most good practice comes down to showing areas rather than homes, and keeping the raw addresses out of sight.',
        board: {
          title: 'Safer ways to show people',
          lines: [
            'Aggregate: a count per tract, not a dot per home',
            'Hide small counts, often under 5 or 10',
            'Limit how far a web map can zoom',
            'Keep raw addresses off shared drives',
            'Follow your organization’s written rule',
          ],
        },
      },
      { say: 'Small numbers are a quiet risk. “One client in tract 4012” may point to one person. Many agencies replace tiny counts with “fewer than 10.”' },
      { say: 'Ask for your organization’s rule. If it has none, suggest one, and choose the safer side while it is decided.' },
      { say: 'How do addresses become points? By geocoding. A geocoder matches an address to a spot on a street, and gives each match a score.' },
      { say: 'Not every address matches, and the misses are not random. New buildings, rural routes and apartment numbers fail more often.' },
      { say: 'So report the match rate. “Eighty-eight percent of clients were placed” is honest. Dropping the rest quietly can make some neighborhoods look empty.' },
      { say: 'Two more ideas protect readers from a bad conclusion. A tract’s rate describes the tract. It does not describe any one person who lives in it.' },
      { say: 'And the shape of the areas matters. The same people in different boundaries can give different rates. Say which unit you used and the year.' },
      {
        check: {
          ask: 'Ruth wants a public web map with one dot per client. What is the best advice?',
          replies: [
            'Do it, but use small dots',
            'Show counts by census tract and hide very small counts',
            'Put the dots on a satellite layer',
            'Post the addresses in a table beside it',
          ],
          right: 1,
          why: 'A count per area still tells the story of need, without naming a house. Hiding tiny counts stops a number from pointing to one person.',
        },
      },
      {
        say: 'Before the sources, the habits. These few questions keep a map of people on the safe side.',
        board: {
          title: 'Habits for any map of people',
          lines: [
            'Ask who could be harmed if this were public',
            'Aggregate before you publish',
            'Name the unit and the year',
            'Credit the source: “© OpenStreetMap contributors”',
            'Write down who approved sharing',
          ],
        },
      },
      {
        say: 'Credit and license matter too. Each source has its own terms.',
        board: {
          title: 'Sources and licenses',
          lines: [
            'OpenStreetMap: free, credit “© OpenStreetMap contributors”',
            'Census data: free to use; cite the source',
            'Company or client data: ask what reuse is allowed',
            'Print the credit on the map itself',
          ],
        },
      },
      { say: 'History is in the data too. In many cities, studies find old redlining grades still match today’s income and tree cover. Say so when it matters.' },
      {
        check: {
          ask: 'Your geocoder matched 880 of 1,000 client addresses. What should the report say?',
          replies: [
            'Nothing about it; the map looks complete',
            'That all clients were mapped',
            'That 88% were placed, and the other 12% may be missing from some areas',
            'That the geocoder is broken',
          ],
          right: 2,
          why: 'The match rate is a fact the reader needs. The 12% not placed can make some areas look emptier than they are, so say that.',
        },
      },
      {
        lab: {
          title: 'Zoom until it is a person',
          at: 0,
          intro: 'Come over to the demonstration table. Marco made a practice map of made-up pantry clients. We will see how the same data reads at different zooms.',
          steps: [
            {
              do: 'Show the dots at city scale',
              see: 'A cloud of dots over the city, thicker in the east. It looks like a harmless pattern, and it does show where need is greatest.',
            },
            {
              do: 'Zoom to a single street',
              see: 'Now each dot sits on a house. A neighbor looking at this could tell whose house it is, and so could a landlord.',
            },
            {
              do: 'Aggregate to census tracts',
              see: 'The dots become shaded tracts with a count each. Tract 4012 has three clients, so it reads “fewer than 10.”',
            },
            {
              do: 'Check the small counts',
              ask: 'Tract 4012 has three clients. What should the public map show for it?',
              replies: [
                '“Fewer than 10,” not 3',
                'The exact number, 3',
                'A blank, as if no one lived there',
              ],
              right: 0,
              why: 'The exact small number can point to a person. A blank would hide need, and the note “fewer than 10” keeps the area visible without the risk.',
            },
            {
              do: 'Write the note on the map',
              see: 'Marco adds: “Counts under 10 not shown. Clients placed by address: 88%. Source: Hope Pantry records, 2026.” A reader now knows what they are seeing.',
            },
          ],
          record: 'In your own words: what would you check before putting any data about people on a map?',
          after: 'Same data, same project. The safer map still wins the grant, and nobody can find a client’s door.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you decide before putting people on a map, and what do you change if it is risky?',
          look: ['harm', 'aggregate', 'tract', 'small', 'public', 'consent'],
          model: 'I ask who could be harmed if the map were public. If it is risky I show counts by area instead of dots, hide very small counts, say the match rate, credit sources and write down who approved sharing.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A dot at a home can name a person. Show counts by area, and hide very small counts, often under 5 or 10.',
      'Report the geocoder’s match rate: the addresses that fail are not random.',
      'A tract’s rate describes the tract, not a person. Name the unit, the year and the source on the map.',
      'Credit your sources, follow each license, and write down who approved sharing.',
    ],
    words: [
      { term: 'geocoding', means: 'turning an address into a point on the map' },
      { term: 'match rate', means: 'the share of addresses a geocoder could place' },
      { term: 'aggregate', means: 'to count or combine data by area so individuals cannot be seen' },
      { term: 'suppression', means: 'hiding small counts so they cannot identify a person' },
      { term: 'redlining', means: '1930s federal maps that graded neighborhoods by lending risk, often by race, and shut many out of loans' },
    ],
    homework: {
      deed: 'Write a one-page data-handling note for a map of people',
      how: '1. Imagine you must map a clinic’s, school’s or club’s members. 2. Write one page: who could be harmed if it were public, how you will show it (areas, not homes), your rule for small counts, how you will store the raw data, and who must approve sharing. 3. Add the credit line you would put on the map. Keep the note.',
      link: 'https://www.openstreetmap.org/copyright',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'up201-12',
    title: 'Delivering a map: layout, files and a handoff note',
    minutes: 14,
    goals: [
      'Lay out a map page that works without you beside it',
      'Work out what a printed scale means on the ground',
      'Hand over a folder and a note that someone else can reuse',
    ],
    steps: [
      {
        say: 'Marco’s staff report is due Friday. Your map will sit on a page beside paragraphs, maybe be photocopied in gray. It has to work without you.',
        board: {
          title: 'UP 201 · Lesson 12: Delivering a map',
          lines: [
            'The layout page',
            'Scale, size and file types',
            'The handoff folder',
            'The note that goes with it',
          ],
        },
      },
      { say: 'In QGIS you build the page in a Print Layout. Set the page size, drop in a map frame, title, legend, scale bar and source line, then export.' },
      {
        say: 'This is what has to be on the page. Check it like a pilot checks a list: every time, even when you are sure.',
        board: {
          title: 'What goes on the page',
          lines: [
            'Title: what, where and when',
            'Map frame, with the right extent',
            'Legend with units and class breaks',
            'Scale bar; a north arrow if north is not up',
            'Source, date and your name or office',
          ],
        },
      },
      {
        say: 'Scale first. A scale is a ratio: the page against the ground. Learn to read it as a distance, not just as a number.',
        board: {
          title: 'Reading a scale',
          lines: [
            '1:24,000 means 1 inch = 24,000 inches',
            '24,000 ÷ 12 = 2,000 feet, so 1 inch = 2,000 feet',
            '1:12,000 means 1 inch = 1,000 feet',
            'A scale bar survives resizing; the ratio does not',
          ],
        },
      },
      {
        solve: {
          title: 'Scale on the ground',
          prompt: 'A map is printed at a scale of 1:12,000. A street measures 3 inches on the page. How many feet long is it on the ground?',
          answer: 3000,
          unit: 'feet',
          hints: [
            'At 1:12,000, one inch on the page is 12,000 inches on the ground. Divide by 12 to get feet.',
            '12,000 ÷ 12 = 1,000 feet per inch. Multiply by 3.',
          ],
          solution: '1 inch = 12,000 inches = 1,000 feet. 3 inches × 1,000 feet = 3,000 feet.',
          after: 'If the page is shrunk to fit, the ratio is no longer true. That is why you add a scale bar.',
        },
      },
      { say: 'For print, export a PDF so type and lines stay sharp. A picture for print needs about 300 dots per inch. For a screen, a lower-resolution PNG is fine.' },
      { say: 'Print one copy in black and white, or turn the color off. If the classes cannot be told apart, change the colors or add patterns.' },
      { say: 'Check the type. Nothing smaller than about eight points on paper, the legend included. A tiny legend is a legend nobody reads.' },
      { say: 'Words for the web: add a line of alternative text saying what the map shows, so a person using a screen reader gets the point.' },
      { say: 'Legends need plain words. A legend that says “Field_7” helps no one. Rename it “Percent of residents 65 and over,” with the year.' },
      {
        check: {
          ask: 'You export a small, low-resolution PNG and put it in a printed report. What goes wrong?',
          replies: [
            'The colors change to black and white',
            'It looks blurry or blocky on paper',
            'The scale changes',
            'The projection changes',
          ],
          right: 1,
          why: 'A screen needs few dots, but paper needs many, about 300 per inch. Export a PDF, or a PNG at print resolution, for anything that will be printed.',
        },
      },
      { say: 'Then the folder. Hand over more than a picture: the project file, the data, and a short README. Next year the person updating it may be you.' },
      {
        say: 'Here is a handoff folder anyone can pick up. File names carry the date, and relative paths let the project open on another computer.',
        board: {
          title: 'The handoff folder',
          lines: [
            'library_access_2026-12.pdf: the page',
            'project.qgz and a data folder, with relative paths',
            'README: what, sources, dates, CRS, steps',
            'Data dictionary: each field name and its meaning',
            'Dates in file names; never “final2”',
          ],
        },
      },
      { say: 'The note that goes with it is an email: the finding in one line, the number, one caution, where the files are, and when the data goes stale.' },
      {
        check: {
          ask: 'Why add a data dictionary to the handoff folder?',
          replies: [
            'It makes the map look more official',
            'It replaces the legend',
            'It is required by QGIS',
            'It tells the next person what each field name means',
          ],
          right: 3,
          why: 'Field names like pop_65p or pct_nocar are clear only to the person who made them. A dictionary lets someone else update or check the map next year.',
        },
      },
      {
        lab: {
          title: 'Build the staff-report page',
          at: 2,
          intro: 'Come over to the map table. Marco has the analysis done. Now we turn it into the page that goes in the staff report.',
          steps: [
            {
              do: 'Open a new Print Layout',
              see: 'A blank letter-size page appears. Marco sets it to landscape and drops a map frame onto it. The map fills the page.',
            },
            {
              do: 'Set the scale and the extent',
              see: 'Marco types a scale of 1:24,000 and pans the map so the library and its half-mile walk sit in the middle of the frame.',
            },
            {
              do: 'Add the legend and fix its words',
              ask: 'The legend shows “pct65” and “Layer 2.” What do you change?',
              replies: [
                'Rename them in plain words with units, such as “Percent aged 65 and over”',
                'Delete the legend',
                'Make the text smaller',
              ],
              right: 0,
              why: 'A reader should not need your file to decode your map. Plain words with units and the year tell them what the shades are.',
            },
            {
              do: 'Print a gray copy',
              see: 'The five shades blur into two in black and white. Marco switches to a lighter-to-darker single hue, and the classes separate again.',
            },
            {
              do: 'Export the PDF and the project folder',
              see: 'Marco saves the PDF with the date in its name, then the project and data in one folder with a README. He sends the note with the finding in the first line.',
            },
          ],
          record: 'In your own words: what are the three things you would check on the page before sending it?',
          after: 'The page reads on its own, and the folder lets anyone redo it. That is what delivered means.',
        },
      },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write the email that goes with Marco’s map, 60 to 160 words: the finding in the first line, one caution, where the files are, and when the data goes stale.',
          starter: 'Marco, the map is attached.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Gives a number or percent', uses: '\\d', flags: '' },
            { name: 'Names a caution', uses: 'caution|assum|estimate|limit|but ', flags: 'i' },
            { name: 'Says where the files are', uses: 'folder|drive|attached|README|project', flags: 'i' },
            { name: 'Says when the data is stale or its year', uses: 'stale|year|updat|ACS|2025|2026|date', flags: 'i' },
            { name: 'At least 4 sentences', sentences: [4, 12] },
          ],
          hints: [
            'Open with the finding: “About 61% of seniors live within a half-mile walk of the new branch.”',
            'Then one caution (people are assumed spread evenly in each tract), where the folder is, and when the ACS data should be refreshed.',
          ],
          solution: 'About 61% of seniors live within a half-mile walk of the new branch, by my estimate. The map is attached as a PDF, and the full folder is on the shared drive under “Library access 2026-12,” with the project file, the data and a README. One caution: I assumed seniors are spread evenly across each tract, so a few tracts on the edge of the circle could be off. The numbers come from the latest ACS five-year estimates, so they should be refreshed when the next release comes out. Call me if you want a one-mile version for Thursday.',
          review: 'Look for the finding first, one honest caution, where the files are kept, and when the data should be refreshed.',
          after: 'Finding first, one caution, files and freshness. That is a handoff someone can use.',
        },
      },
      {
        note: {
          prompt: 'Write your own pre-send checklist for a map page, five items or fewer.',
          example: 'Title, legend with units, scale bar, source and date, gray test.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A map page needs a title, a legend with units, a scale bar, and a source and date, and it must read in gray.',
      'Read a scale as a distance: at 1:24,000, one inch is 2,000 feet; at 1:12,000, one inch is 1,000 feet.',
      'Export a PDF for print and a smaller PNG for screens; type should be at least about eight points.',
      'Hand over the project, the data, a README and a data dictionary, with the finding in the first line of your note.',
    ],
    words: [
      { term: 'print layout', means: 'the page view where a map is arranged with title, legend and scale bar' },
      { term: 'map scale', means: 'the ratio between a distance on the page and the same distance on the ground' },
      { term: 'scale bar', means: 'a drawn ruler on the map that stays true when the page is resized' },
      { term: 'README', means: 'a short file explaining what a folder holds and how it was made' },
      { term: 'data dictionary', means: 'a list of each field name and what it means' },
      { term: 'alt text', means: 'a written description of a picture for people using screen readers' },
    ],
    homework: {
      deed: 'Lay out one map page and write its README',
      how: '1. Take any map you have made, or make one from free census data. 2. Build a one-page layout in QGIS (Project > New Print Layout) with a title, legend in plain words, scale bar and source line. 3. Print or view it in gray and fix any shades you cannot tell apart. 4. Export a PDF, write a five-line README and keep both in one folder.',
      link: 'https://docs.qgis.org/latest/en/docs/training_manual/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'up201-13',
    title: 'Your project: plan an access map of where you live',
    minutes: 13,
    goals: [
      'Choose one amenity, one area and one rate for your project',
      'Write a data plan, a success test and a spare plan',
      'Start a data log you will keep through the project',
    ],
    steps: [
      {
        say: 'Now one project, in your own life, from start to finish: an access map of where you live. Four sittings: plan, build, check, show. Today we plan.',
        board: {
          title: 'UP 201 · Lesson 13: Plan your project',
          lines: [
            'The project: who can walk to it?',
            'Choose the place, the area and the rate',
            'The data plan and the data log',
            'A spare plan, in case something fails',
          ],
        },
      },
      {
        say: 'Here is the whole project in five lines. Keep it small enough to finish. A finished small map beats an unfinished big one.',
        board: {
          title: 'The project: who can walk to it?',
          lines: [
            'Pick one amenity: grocery, park, library or bus stop',
            'Pick your city or county: 30 to 150 tracts',
            'Buffer each place by a half mile',
            'Estimate people inside; map one rate by tract',
            'Finish with a one-page map and three sentences',
          ],
        },
      },
      { say: 'Choose something you know a little about. If you know the neighborhood, you will notice when the map is wrong. That is the best check there is.' },
      { say: 'Size matters. Too many tracts and every step is slow. Fewer than thirty and there is little to map. One mid-size city or one county is about right.' },
      { say: 'Pick a rate that says who is more exposed: percent of households with no car, or percent of people below the poverty line. A rate, not a count.' },
      { say: 'Where to get them: tracts from the Census cartographic boundary files, rates from data.census.gov, places from your city’s open data or OpenStreetMap.' },
      { say: 'S1701 (poverty) gives a percent. B25044 (vehicles) gives counts: add its owner and renter “no vehicle” rows, divide by all households.' },
      { say: 'Download the margins of error too, and a population table such as B01003. The estimate needs the people in each tract.' },
      {
        say: 'Write the plan before you touch software. Here is the list every line of which you should be able to fill in.',
        board: {
          title: 'Your data plan',
          lines: [
            'Tracts: file name, year, source',
            'Rate and people: table IDs, ACS years, margins',
            'Places: source, date, how many points',
            'CRS: your UTM zone, EPSG:326 plus the zone',
            'Output: a one-page PDF and a short note',
          ],
        },
      },
      { say: 'Your UTM zone code is EPSG:326 plus the two-digit zone, in the north. Zone 16 is EPSG:32616. Use the formula from lesson 2.' },
      { say: 'Start a data log today: one line per file with its name, source, the date you got it and what you did to it. You will be glad in sitting four.' },
      {
        say: 'Write the success test now, so you know when you are done and are not tempted to keep adding.',
        board: {
          title: 'Your success test',
          lines: [
            'One number: the share of residents inside',
            'One readable map of the rate',
            'A note of what I could not check',
            'Done when all three are on one page',
          ],
        },
      },
      { say: 'Plan for trouble. Pick a spare: a smaller area, a different amenity, or the paper method with a printed map and a half-mile string.' },
      {
        check: {
          ask: 'Which is the best question for this project?',
          replies: [
            'Is my county well served?',
            'What share of residents in my county live within a half mile of a library?',
            'Where are libraries?',
            'How many tracts are there?',
          ],
          right: 1,
          why: 'It names the group, the distance, the place and the amenity, so you know when it is answered. The others are vague or describe layers, not people.',
        },
      },
      {
        check: {
          ask: 'You will shade the tracts by a rate. Which one fits the project best?',
          replies: [
            'Number of households without a car',
            'Total population',
            'Percent of households without a car',
            'Number of tracts in the county',
          ],
          right: 2,
          why: 'A rate shows where the share is high no matter how big the tract is. Counts and totals mostly show where many people live.',
        },
      },
      {
        solve: {
          title: 'Half a mile in meters',
          prompt: 'Your layers are in meters, and you want a half-mile buffer. One mile is about 1,609 meters. About how many meters is half a mile?',
          answer: 805,
          tolerance: 6,
          unit: 'meters',
          hints: [
            'Half of 1,609.',
            '1,609 ÷ 2 is 804.5.',
          ],
          solution: '1,609 meters ÷ 2 = 804.5, so about 805 meters. Rounding to 800 is fine for planning if you say so.',
          after: 'Eight hundred and five. Write it in your plan so you do not look it up again.',
        },
      },
      {
        code: {
          title: 'State your project question',
          kind: 'write',
          prompt: 'Write your project in 40 to 140 words: the amenity, the area, the distance, the rate you will map, and how you will know it is done.',
          starter: 'My project is about access.',
          tests: [
            { name: '40 to 140 words', words: [40, 140] },
            { name: 'Names a distance', uses: 'half[- ]mile|805|800|ten[- ]minute|10[- ]minute|mile', flags: 'i' },
            { name: 'Mentions census tracts', uses: 'tract', flags: 'i' },
            { name: 'Names a rate', uses: 'percent|share|rate|%', flags: 'i' },
            { name: 'Says how it will be done or checked', uses: 'done|finish|success|check|will know|complete', flags: 'i' },
            { name: 'At least 3 sentences', sentences: [3, 8] },
          ],
          hints: [
            'Start with the amenity and the place: “I will map libraries in Franklin County.”',
            'Then the distance (half mile), the rate (percent of households without a car), and how you will know you are done.',
          ],
          solution: 'I will map public libraries in Franklin County to find what share of residents live within a half mile of one. I will shade each census tract by the percent of households without a car, using the latest ACS five-year estimates. The project is done when I have one readable page with a map, the share of residents inside the half-mile areas, and a short note on what I could not check. If my software fails, I will repeat it by hand on a printed map.',
          review: 'Look for a named amenity and place, a distance, a rate rather than a count, tracts, and a clear finish line.',
          after: 'That is your contract with yourself. When you are tempted to add more, read it again.',
        },
      },
      {
        note: {
          prompt: 'List three things that could go wrong with your project and what you will do about each.',
          example: 'The join misses tracts: check the key. The software is slow: use a smaller area.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Keep the project small: one amenity, one area of 30 to 150 tracts, one rate, a half-mile reach.',
      'A data plan names each file, its source and year, your CRS and your output.',
      'Write a success test and a spare plan before you start, and keep a data log from day one.',
      'A half mile is about 805 meters; your UTM code is EPSG:326 plus the zone.',
    ],
    words: [
      { term: 'amenity', means: 'a place people use, such as a library, a park or a grocery' },
      { term: 'success test', means: 'a short description of what a finished result must show' },
      { term: 'data log', means: 'a running list of each file, its source, date and what you did to it' },
      { term: 'spare plan', means: 'a smaller or simpler way to finish if the first way fails' },
      { term: 'ACS table ID', means: 'the code of a census table, such as S1701 for poverty' },
    ],
    homework: {
      deed: 'Write your one-page project plan',
      how: '1. Choose one amenity and one city or county you know. 2. Write the question: the share of residents within a half mile. 3. Choose one rate to map, such as percent of households without a car, and find its table ID on data.census.gov. 4. List your data (tracts, rate, places), your UTM code, and a spare plan. 5. Start the data log. Keep the page; it is step one of your project.',
      link: 'https://data.census.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'up201-14',
    title: 'Your project: build the access map',
    minutes: 14,
    goals: [
      'Load, label, reproject and join the project’s layers in order',
      'Buffer, dissolve and intersect to estimate who is inside',
      'Keep a log so the build can be repeated',
    ],
    steps: [
      {
        say: 'Plan in hand, now build. Order matters, because each step rests on the one before. If something looks wrong, go back one step and look there.',
        board: {
          title: 'UP 201 · Lesson 14: Build the map',
          lines: [
            'Load, label and reproject',
            'Join the rate to the tracts',
            'Buffer, intersect, estimate',
            'Save and log as you go',
          ],
        },
      },
      {
        say: 'Here is the build in order. Each line uses something you learned. Tick them off one at a time.',
        board: {
          title: 'The build, in order',
          lines: [
            '1. Load the tracts; note their CRS',
            '2. Reproject to your UTM zone',
            '3. Join the rate table; count the matches',
            '4. Load the places; assign EPSG:4326 if from a CSV',
            '5. Buffer 805 m with dissolve; intersect; estimate',
          ],
        },
      },
      { say: 'Places often come as a spreadsheet. In QGIS add a delimited text layer with x as the longitude column and y as the latitude column, CRS EPSG:4326.' },
      { say: 'If the points land in the ocean, you swapped the columns or the CRS is wrong. You know the fix from lesson 5. Then reproject them like the rest.' },
      { say: 'Join next. Clean the key, count the matches on both sides, and turn any −666666666 into empty. Then compute the rate field. Check before going on.' },
      { say: 'Now buffer the places by 805 meters. Tick dissolve, so a person between two places is not counted twice. The result is one shape.' },
      { say: 'Then intersect the buffer with the tracts, and calculate a new area field in square meters. Remember: the old area field holds the whole tract.' },
      {
        say: 'Now the estimate. For each tract, the share inside is the new area over the tract’s full area. People inside follow from that.',
        board: {
          title: 'The estimate',
          lines: [
            'Share inside = area inside ÷ whole tract area',
            'People inside = tract population × that share',
            'Add up over all tracts',
            'Percent inside = people inside ÷ all people',
            'Keep the unrounded number; round on the page',
          ],
        },
      },
      { say: 'In the field calculator it is one line: population times area inside over whole area. Button names change by program. The arithmetic does not.' },
      { say: 'Save the project after each step, and put a date in the name when something big changes. Write each step in your log as you go. It costs a minute.' },
      {
        say: 'Your log can be very plain. Each line is one thing you did, so someone could repeat it, including you in a year.',
        board: {
          title: 'A log, line by line',
          lines: [
            'Tracts: cb_2020_17_tract_500k, got 12/4, 2020 tracts',
            'Reprojected tracts to EPSG:32616 (meters)',
            'Joined S1701; 412 of 412 matched',
            'Places: 14 libraries from the city portal, 11/30',
            'Buffer 805 m, dissolved; intersected with tracts',
          ],
        },
      },
      { say: 'No QGIS? Use the paper way: print a tract map to scale, cut a string equal to half a mile, circle each place, and judge each tract’s share by eye.' },
      {
        check: {
          ask: 'Your tracts are in degrees and you buffer the places by 805. What happens?',
          replies: [
            'You get a half-mile buffer',
            'You get circles 805 degrees wide, which is nonsense',
            'The software refuses to buffer',
            'You get a buffer of 805 feet',
          ],
          right: 1,
          why: 'In a degree-based CRS the number means degrees. Reproject to your UTM zone first, then buffer 805 meters.',
        },
      },
      {
        check: {
          ask: 'After the intersect, you total the tracts’ original area field to find the area inside. What went wrong?',
          replies: [
            'Nothing; the field is updated automatically',
            'The old field holds each whole tract, so it overstates the area inside',
            'The totals will be too small',
            'You must dissolve the tracts first',
          ],
          right: 1,
          why: 'The intersect cuts the tracts but the old field keeps the whole tract’s area. Calculate a new area field on the cut pieces.',
        },
      },
      {
        solve: {
          title: 'Estimate people inside',
          prompt: 'Tract A: 6,000 people, 3.0 sq km, of which 0.75 sq km lies inside the buffer. Tract B: 2,000 people, 0.5 sq km, all inside. How many people are inside in all?',
          answer: 3500,
          unit: 'people',
          hints: [
            'Tract A’s share inside is 0.75 ÷ 3.0. Multiply by 6,000.',
            'A gives 1,500. B is all inside, so 2,000.',
          ],
          solution: 'Tract A: 0.75 ÷ 3.0 = 0.25 of the area; 6,000 × 0.25 = 1,500 people. Tract B is fully inside: 2,000. Total 1,500 + 2,000 = 3,500 people.',
          after: 'Your own map runs the same sum over every tract, in one step.',
        },
      },
      {
        lab: {
          title: 'A dry run on the model city',
          at: 2,
          intro: 'Come over to the map table. Marco has a small practice version of your project: eight tracts and three libraries. Let’s run the build once.',
          steps: [
            {
              do: 'Load the tracts and the library points',
              see: 'Eight tracts and three dots appear. The tracts are in State Plane feet; the libraries came from a spreadsheet in degrees. Marco lists both in his log.',
            },
            {
              do: 'Reproject everything to one CRS and join the rate',
              see: 'All layers are in one UTM zone in meters. The join reports 8 of 8 tracts matched. The “households without a car” rate is shaded.',
            },
            {
              do: 'Buffer the libraries and intersect with the tracts',
              ask: 'Two library buffers overlap in the middle. What must be ticked so no one is counted twice?',
              replies: [
                'Dissolve the buffers into one shape',
                'Round the distance',
                'Reproject to degrees',
              ],
              right: 0,
              why: 'Dissolve merges the circles into a single shape, so each spot is inside once. Rounding and degrees change nothing about the overlap.',
            },
            {
              do: 'Compute the people inside by area share',
              see: 'The table shows 11,200 people inside the buffers of 31,000 in the eight tracts: about 36%.',
            },
            {
              do: 'Write the three numbers in the log',
              see: 'Marco writes: total 31,000; inside about 11,200; 36% inside. He notes the buffer (805 m, dissolved) and the CRS used.',
            },
          ],
          record: 'In your own words: write the build steps in order, as you will run them on your own area.',
          after: 'Eight tracts or four hundred, the steps are the same. Yours will just take longer to load.',
        },
      },
      {
        note: {
          prompt: 'Write your build steps in your own words so you can repeat them next year.',
          example: 'Load tracts, reproject, join, load places, buffer and dissolve, intersect, estimate, log.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Build in order: load, label, reproject, join and count matches, load places, buffer with dissolve, intersect, estimate.',
      'Places from a spreadsheet need x = longitude, y = latitude and EPSG:4326, then a reprojection.',
      'After an intersect, make a new area field. People inside = tract population × area inside ÷ whole area.',
      'Save and log as you go; a build you cannot repeat cannot be checked.',
    ],
    words: [
      { term: 'delimited text layer', means: 'points made from a spreadsheet with x and y columns' },
      { term: 'dissolve', means: 'merging overlapping shapes into one so nothing is counted twice' },
      { term: 'intersect', means: 'cutting layers together and keeping only where they overlap' },
      { term: 'field calculator', means: 'the tool that makes a new field from an expression' },
      { term: 'area share', means: 'the part of a tract’s area that lies inside a buffer' },
    ],
    homework: {
      deed: 'Build your access map and record three numbers',
      how: '1. Follow your plan in QGIS: load the tracts, reproject to your UTM zone, join your rate, load the places. 2. Buffer by 805 m with dissolve, intersect with the tracts, and make a new area field. 3. Calculate the people inside and the percent inside. 4. Save the project and write three numbers in your log: total people, people inside, percent inside. If you cannot use QGIS, do the paper method for a few tracts.',
      link: 'https://qgis.org/download/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'up201-15',
    title: 'Your project: check it, break it, improve it',
    minutes: 13,
    goals: [
      'Run the checks that catch the usual errors',
      'Test how much the answer depends on the buffer distance',
      'Fix the two problems that most change what a reader would conclude',
    ],
    steps: [
      {
        say: 'A map that runs is not a map that is right. Today you try to break yours. If it survives, you can trust it, and if not, you found out in private.',
        board: {
          title: 'UP 201 · Lesson 15: Check and improve',
          lines: [
            'Checks before you trust it',
            'Change one thing and watch what moves',
            'Show it to a stranger',
            'Fix the two biggest problems',
          ],
        },
      },
      {
        say: 'These checks catch most mistakes. Each takes about five minutes, and each is aimed at an error you have already met in this class.',
        board: {
          title: 'Checks before you trust it',
          lines: [
            'Totals: tract sum is close to the published total',
            'Matches: every tract has a rate, or a note why not',
            'Distance: measure one buffer; is it about 805 m?',
            'Spot check: do one tract by hand',
            'Places: are the points where the buildings are?',
          ],
        },
      },
      { say: 'Totals first. Add up the tract populations. It should land very close to the published total for the county. A big gap means missing shapes or rows.' },
      { say: 'Distance next. Measure from a place to the edge of its buffer. It should read about 805 in meters. If it reads 0.007 or 805,000, the CRS is wrong.' },
      { say: 'Spot check: pick one tract on the buffer’s edge. Judge by eye what share lies inside and compare with the table. Close is enough; a wild gap is a bug.' },
      { say: 'Places: open a map layer and check a handful of your points against the real buildings. Libraries and groceries move, close or were never open.' },
      { say: 'Now change one thing and see what moves. This is a sensitivity test. If your conclusion flips when you nudge a choice, it was never strong.' },
      {
        say: 'Try a smaller and a larger buffer. Here is an example of what the results can look like. Read them as a reader would.',
        board: {
          title: 'Report the range (an example)',
          lines: [
            'Buffer 400 m: 7,800 people inside (11%)',
            'Buffer 805 m: 12,000 people inside (17%)',
            'Buffer 1,600 m: 24,000 people inside (34%)',
            'The distance moves the answer a lot',
            'Say which one you chose, and why',
          ],
        },
      },
      {
        solve: {
          title: 'How much does the buffer matter?',
          prompt: 'At 805 m, 12,000 people are inside. At 400 m, 7,800 are inside. By what percent does the count drop when the buffer shrinks?',
          answer: 35,
          unit: 'percent',
          hints: [
            'Find the drop: 12,000 − 7,800.',
            '4,200 ÷ 12,000 is 0.35.',
          ],
          solution: '12,000 − 7,800 = 4,200 fewer people. 4,200 ÷ 12,000 = 0.35, a 35% drop.',
          after: 'A third of the count disappears with a smaller circle. That belongs in your notes.',
        },
      },
      { say: 'If you used ACS rates, flag tracts whose margin of error is larger than the estimate. Hatching or a gray tint does it. Do not hide them.' },
      { say: 'Fresh eyes: show the map to someone for five seconds, then cover it and ask what they remember. If it is not your point, simplify it.' },
      {
        say: 'A stranger’s questions are your list of fixes. Match each question to the repair, then do only the two that matter most.',
        board: {
          title: 'A stranger’s question, your fix',
          lines: [
            '“What does this color mean?” Fix the legend',
            '“What are the circles?” Fix the title or add a line',
            '“What is the point?” Cut something',
            '“Is this right?” Add the source and a caution',
            'Do only the top two fixes',
          ],
        },
      },
      { say: 'Twenty fixes is a way of never finishing. Pick the two that most change what a reader would conclude, and leave the rest on a list.' },
      {
        check: {
          ask: 'Your tract populations add up to 38,000, but the county’s published total is 380,000. What do you suspect first?',
          replies: [
            'The buffers are too small',
            'Shapes or rows are missing, or a digit was lost',
            'The legend is wrong',
            'The rate is a percent',
          ],
          right: 1,
          why: 'A factor of ten is a lost digit or a missing batch of tracts. Look at the join report and the row counts before anything else.',
        },
      },
      {
        check: {
          ask: 'At 400 m, 11% are inside; at 1,600 m, 34%. What is the honest way to report this?',
          replies: [
            'Report only 34%, since it is the biggest',
            'Report only 11%, since it is safer',
            'Say the share depends strongly on distance; give your chosen one and the range',
            'Drop the project; it is unreliable',
          ],
          right: 2,
          why: 'The distance is a choice and it moves the answer. State your choice and its reason, and show readers the range so they can judge.',
        },
      },
      {
        lab: {
          title: 'Break the model on purpose',
          at: 2,
          intro: 'Come over to the map table. Marco will make four classic mistakes on his practice map, one at a time, to see which check catches each.',
          steps: [
            {
              do: 'Swap latitude and longitude in the points',
              see: 'The three library dots jump to the far side of the world. The spot check and the “points on real buildings” check catch this at once.',
            },
            {
              do: 'Buffer by 805 in a layer measured in degrees',
              ask: 'Which check would catch this one?',
              replies: [
                'Measuring the buffer’s edge from a place',
                'Adding up the tract populations',
                'Looking at the legend',
              ],
              right: 0,
              why: 'The measure tool shows an edge about 805 degrees away. A population total would not change, because the buffer covers everything anyway.',
            },
            {
              do: 'Drop a leading zero from half the keys',
              see: 'The join reports 410 of 900 tracts matched. The match count and the blank tracts on the map both give it away.',
            },
            {
              do: 'Add up the whole tract areas after the intersect',
              ask: 'The total comes out much larger than the buffer’s area. Which check finds it?',
              replies: [
                'A spot check of one edge tract',
                'The legend',
                'The match count',
              ],
              right: 0,
              why: 'Doing one tract by hand shows the share inside is far smaller than the table says. That points to the old area field.',
            },
          ],
          record: 'In your own words: which check would catch which mistake in your own project?',
          after: 'Each mistake was caught by a different check. That is why you run them all.',
        },
      },
      {
        explain: {
          ask: 'In your own words: which check catches a swapped latitude and longitude, and which catches a lost digit in the keys?',
          look: ['spot', 'points', 'match', 'total', 'measure', 'check'],
          model: 'Looking at the points against real buildings, or doing a spot check, catches swapped coordinates. The join’s match count and the tract population total catch lost digits or missing tracts.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check the totals, the matches, a measured distance, a by-hand spot check and the points against real places.',
      'Change one choice and watch the answer; if the buffer distance moves it a lot, report the range.',
      'Flag tracts whose margin of error exceeds the estimate; do not hide them.',
      'Show the map to a stranger for five seconds, then fix only the two problems that most change the conclusion.',
    ],
    words: [
      { term: 'sensitivity test', means: 'changing one choice to see how much the answer moves' },
      { term: 'spot check', means: 'redoing one small piece by hand to see if the result agrees' },
      { term: 'sanity check', means: 'a quick test that the answer is the right size' },
      { term: 'robust', means: 'a result that stays the same when you change the choices a little' },
      { term: 'five-second test', means: 'showing a map briefly to see what a reader takes away' },
    ],
    homework: {
      deed: 'Run the checks on your map and fix two problems',
      how: '1. Run the checks: tract total against the county total, match count, one measured buffer distance, and one tract by hand. 2. Re-run your estimate at half and double the buffer distance and write the three numbers. 3. Show your map to one person for five seconds and write down what they said. 4. List what you found and fix the top two problems.',
      link: 'https://www.census.gov/programs-surveys/acs/guidance/handbooks/general.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'up201-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Finish a one-page map with a finding title and three sentences',
      'Write a résumé line and a short interview story about the project',
      'Choose what to learn next in GIS',
    ],
    steps: [
      {
        say: 'Last sitting. A finished project is one a stranger can read in a minute and a hiring manager can find. Today you make it both.',
        board: {
          title: 'UP 201 · Lesson 16: Finish and show it',
          lines: [
            'Finish the page',
            'Three sentences that say it',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the finished page. Nothing on it should need you standing next to it to explain.',
        board: {
          title: 'The finished page',
          lines: [
            'A title that states the finding',
            'One map, one rate, a readable legend',
            'Three sentences under the map',
            'Source, date and method in small print',
            'Your name and the date',
          ],
        },
      },
      { say: 'A title that is a finding beats a topic. “Only 38% of residents live within a half mile of a library” says more than “Library Access.”' },
      { say: 'Three sentences go under the map: what you found, how you measured it, and the main caution. A reader who reads nothing else still gets all three.' },
      { say: 'The caution is not weakness. “This assumes people are spread evenly in each tract and uses straight-line distance.” It is why people trust you.' },
      { say: 'Keep the PDF and project folder together where you can show them. A shared drive link works, and so does a free site such as Google Sites.' },
      { say: 'Before you share it, look for private details: your home address in a file name, a path with your name, a screenshot of your desktop. Remove them.' },
      {
        say: 'Now the résumé. One line, built from a verb, what you did, the tool and the result. Here is a pattern, with an example.',
        board: {
          title: 'A résumé line (an example)',
          lines: [
            'Pattern: verb + what + tool + result',
            'Mapped library access across 40 census tracts in QGIS',
            'Found 38% of residents within a half mile',
            'Not: “Familiar with GIS”',
            'One or two lines; the PDF is the proof',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you did, what went wrong, what you found. Use one mistake you caught, like a bad join.' },
      { say: 'Employers like people who check their work. Your four checks are part of the story, not a footnote to it.' },
      { say: 'Be exact about what it was. It was a project built with public data. Do not say you worked for a city. Say what it was and let the work speak.' },
      {
        say: 'Where next? You have the core. Here are free and paid paths. None needs a degree to begin.',
        board: {
          title: 'What to learn next',
          lines: [
            'QGIS training manual and docs: free',
            'Esri’s free learning paths; ArcGIS is the common paid tool',
            'SQL and PostGIS: spatial questions in a database',
            'Python with geopandas: repeat a map with code',
            'GIS Certification Institute: the GISP, after years of work',
          ],
        },
      },
      { say: 'ArcGIS and QGIS do the same core jobs. Many job ads name ArcGIS. The ideas you learned carry over; only the button names change.' },
      { say: 'And keep the project alive. Redo it when new ACS numbers come out, or for a different amenity. Updating your own work shows you can repeat it.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Familiar with GIS',
            'Did a map project for school',
            'Worked with census data and maps',
            'Mapped library access for 40 tracts in QGIS; found 38% of residents within a half mile',
          ],
          right: 3,
          why: 'It has an action, a scale, a tool and a result, and it can be checked against your PDF. The others say what you are “familiar with” but show nothing.',
        },
      },
      {
        check: {
          ask: 'Which title for the finished map says a finding?',
          replies: [
            'Library Access in Franklin County',
            'Census Tracts and Buffers',
            'Only 38% of Franklin County residents live within a half mile of a library',
            'A Map of Libraries',
          ],
          right: 2,
          why: 'A reader learns the point from the title alone. The others name a topic, so the reader must hunt for what you found.',
        },
      },
      {
        code: {
          title: 'The three sentences',
          kind: 'write',
          prompt: 'Write the three or four sentences that go under your map, 45 to 110 words: your finding with a number, how you measured it, and one caution.',
          starter: 'This map shows access.',
          tests: [
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'Gives a number', uses: '\\d', flags: '' },
            { name: 'Names the distance or method', uses: 'half[- ]mile|805|800|buffer|walk|mile', flags: 'i' },
            { name: 'States a caution', uses: 'assum|caution|limit|does not|doesn’t|estimate|may ', flags: 'i' },
            { name: 'Names the data source', uses: 'census|ACS|tract|OpenStreetMap', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
          ],
          hints: [
            'First sentence: the finding with its number, such as “About 38% of residents live within a half mile of a library.”',
            'Second: how (800-meter buffers, ACS five-year estimates by tract). Third: a caution (people assumed spread evenly, straight-line distance).',
          ],
          solution: 'About 38% of Franklin County residents live within a half mile of a public library, and the share is lowest in the tracts where more households have no car. I found this by drawing an 805-meter buffer around each library and sharing each census tract’s people by the area inside, using ACS five-year estimates. This assumes people are spread evenly across each tract and uses straight-line distance, not walking routes, so the true share is probably a little lower.',
          review: 'Look for the finding with a number, the method and its source, and one honest caution about how the estimate could be off.',
          after: 'Finding, method, caution. That is the whole page in three sentences.',
        },
      },
      {
        note: {
          prompt: 'Write your four-sentence interview story: the question, what you did, one mistake you caught, what you found.',
          example: 'I asked who could walk to a library. I mapped tracts in QGIS. My join missed 30 tracts until I fixed the key. 38% live within a half mile.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A finished page has a title that states the finding, one readable map, three sentences, and the source, date and method.',
      'The three sentences: what you found, how you measured, and one honest caution.',
      'A résumé line is a verb, what you did, the tool and the result; tell the interview version as a short story with one mistake you caught.',
      'Next steps: QGIS and ArcGIS practice, SQL and PostGIS, Python with geopandas, and redoing the project with new data.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your finished work that you can show' },
      { term: 'finding', means: 'the main thing your analysis showed, said in one sentence' },
      { term: 'caution', means: 'a plain note on how your result could be off' },
      { term: 'ArcGIS', means: 'a widely used paid GIS program from Esri' },
      { term: 'GISP', means: 'a professional GIS certification from the GIS Certification Institute' },
    ],
    homework: {
      deed: 'Finish your map page and write your résumé line',
      how: '1. Make the one-page PDF: a title that states your finding, the map, a plain legend, three sentences, source and date. 2. Write one résumé line using the pattern verb, what, tool, result. 3. Write a four-sentence interview story: the question, what you did, one mistake you caught, what you found. 4. Show the page to one person and ask what they remembered. Save it all in your project folder.',
      link: 'https://www.gisci.org/',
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
  {
    ask: 'A layer’s coordinates run about 447000 and 4636000, but it is labeled EPSG:4326 and draws far from the city. What first?',
    replies: [
      'Reproject it to Web Mercator',
      'Buffer it and see where it lands',
      'Assign the correct UTM CRS, since the label is wrong',
      'Convert the numbers to text',
    ],
    right: 2,
    why: 'Numbers that large are meters, not degrees, so the label is wrong. Assign the true CRS first. Reprojecting a mislabeled layer only moves the error.',
  },
  {
    ask: 'A join matches 640 of 900 tracts. The layer’s keys read 06075010100 and the table’s read 1400000US06075010100. The fix?',
    replies: [
      'Cut the first nine characters from the table’s key',
      'Reproject the tracts',
      'Round the table’s numbers',
      'Delete the unmatched tracts',
    ],
    right: 0,
    why: 'The keys differ only by the nine-character 1400000US prefix. Trimming it makes them match. Reprojecting changes places, not keys.',
  },
  {
    ask: 'A median-income column shows −666666666 for two tracts. What should you do before mapping it?',
    replies: [
      'Leave it; the map will show them as lowest',
      'Add 666666666 to the column',
      'Delete both tracts from the layer',
      'Set them to empty and show them as “no data”',
    ],
    right: 3,
    why: 'The number means no estimate was possible, not an income. Empty it and tint the tracts gray with a note, so they are seen but not misread.',
  },
  {
    ask: 'Tract E: 20% ± 4. Tract F: 31% ± 5. What can you honestly say?',
    replies: [
      'They are the same',
      'F is higher; the ranges, 16–24 and 26–36, do not overlap',
      'E is higher because its margin is smaller',
      'Nothing can ever be said about tracts',
    ],
    right: 1,
    why: 'E’s range ends at 24 and F’s begins at 26. The gap is a safe sign of a real difference. A smaller margin only means a tighter estimate.',
  },
  {
    ask: 'Two tracts are added together. Their margins of error are ± 30 and ± 40. What is the margin of the sum?',
    replies: ['± 70', '± 50', '± 35', '± 1,200'],
    right: 1,
    why: 'Square each, add, take the root: 900 + 1,600 = 2,500, and the square root is 50. Adding the margins to get 70 overstates the error.',
  },
  {
    ask: 'Which tool gives you the number of schools inside each census tract?',
    replies: [
      'Dissolve the schools into one shape',
      'Clip the tracts to the city outline',
      'Buffer the tracts by a mile',
      'Count points in polygon, with tracts as the polygons',
    ],
    right: 3,
    why: 'Counting points in polygons adds a field to each tract with the number of schools inside. The other tools reshape layers but do not count.',
  },
  {
    ask: 'A grocery is 0.9 miles from a home by the only street route. At three miles an hour, how long is the walk?',
    replies: ['About 10 minutes', 'About 14 minutes', 'About 18 minutes', 'About 27 minutes'],
    right: 2,
    why: '0.9 ÷ 3 = 0.3 hours, which is 18 minutes. A half-mile circle might include this home, but the walk takes well over ten minutes.',
  },
  {
    ask: 'A pantry wants a public map of its clients. Which approach is safest?',
    replies: [
      'Counts by census tract, with very small counts hidden',
      'One dot at each client’s address',
      'Dots, but small ones',
      'A list of addresses beside the map',
    ],
    right: 0,
    why: 'Areas show the need without naming a house, and hiding tiny counts stops a number from pointing to one person. A dot or address can reveal who sought help.',
  },
  {
    ask: 'A map prints at 1:24,000. A trail measures 3 inches on the page. How long is it on the ground?',
    replies: ['2,000 feet', '4,000 feet', '6,000 feet', '24,000 feet'],
    right: 2,
    why: 'At 1:24,000 one inch is 24,000 inches, which is 2,000 feet. Three inches is 6,000 feet. That is why a scale bar is safer than a ratio.',
  },
  {
    ask: 'Your tract populations sum to 38,000, while the published total for the county is 380,000. What do you suspect first?',
    replies: [
      'The legend is wrong',
      'Shapes or rows are missing, or a digit was lost',
      'The buffer is too small',
      'The rate is a percent',
    ],
    right: 1,
    why: 'A gap of exactly ten times points to missing tracts or a lost digit. Check the join report and row counts before looking at anything else.',
  },
];
