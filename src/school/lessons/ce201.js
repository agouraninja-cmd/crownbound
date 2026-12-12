// CE 201 — Surveying. Professor Dana Yellowhorse, the Strong Floor, in the
// Builders’ Yard. Four lessons and the final test; the shape is written at the
// top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ce201-1',
    title: 'Leveling: finding elevations with a level and rod',
    minutes: 12,
    goals: [
      'Say what elevation, a datum and a benchmark are',
      'Reduce level notes (backsight, height of instrument, foresight) to elevations',
      'Check a level loop and judge its misclosure',
    ],
    steps: [
      {
        say: 'Welcome to Surveying. Nothing is designed or built until somebody measures the ground. We start with the easiest question: how high is it?',
        board: {
          title: 'Leveling: Finding Elevations',
          lines: [
            'Elevation: height above a datum',
            'The level and the rod',
            'Backsight, height of instrument, foresight',
            'Closing a loop to catch mistakes',
          ],
        },
      },
      { say: 'Elevation is height above a reference surface called the datum. In the U.S. it is usually NAVD 88, which is close to mean sea level.' },
      { say: 'A benchmark is a mark with a known elevation, like a brass disk set in concrete. You start there and carry its height to wherever the job needs it.' },
      {
        say: 'The tool is a level: a telescope that spins in a flat plane. Its line of sight is horizontal, so the rod you read is measured from that line.',
        board: {
          title: 'The Level and the Rod',
          lines: [
            'Level: a telescope that turns in a flat plane',
            'Rod: marked in feet, tenths and hundredths',
            'You read where the crosshair meets the rod',
            'Bigger reading = more rod below the line = lower ground',
          ],
        },
      },
      { say: 'That last line trips everyone. The rod stands on the ground and you read down from the line of sight. Bigger number, lower ground.' },
      {
        say: 'Here is the whole method. Read the rod on a point you know: the backsight. Add it to that elevation to get the height of instrument, the HI.',
        board: {
          title: 'A Level Run',
          lines: [
            'BM1 = 100.00 ft.  BS 4.85: HI = 100.00 + 4.85 = 104.85',
            'FS 2.30 on TP1: elev = 104.85 − 2.30 = 102.55',
            'Move the level. BS on TP1 5.10: HI = 107.65',
            'FS 3.40 on A: elev A = 107.65 − 3.40 = 104.25',
            'Backsight adds. Foresight subtracts.',
          ],
        },
      },
      { say: 'A turning point, TP, is a temporary spot that carries the elevation while the level moves. It must be solid: a steel pin or a rock, never soft ground.' },
      {
        check: {
          ask: 'A benchmark is at 50.00 ft. The backsight reads 6.10 ft. The rod on point B then reads 8.35 ft. What is the elevation of B?',
          replies: ['44.25 ft', '47.75 ft', '52.25 ft', '64.45 ft'],
          right: 1,
          why: 'HI = 50.00 + 6.10 = 56.10 ft. Elevation of B = 56.10 − 8.35 = 47.75 ft. The bigger reading means B is lower than the benchmark, and it is.',
        },
      },
      {
        say: 'Always check the arithmetic. The sum of the backsights minus the sum of the foresights must equal the total change in elevation.',
        board: {
          title: 'The Arithmetic Check',
          lines: [
            'ΣBS − ΣFS = last elevation − first elevation',
            'ΣBS = 4.85 + 5.10 = 9.95',
            'ΣFS = 2.30 + 3.40 = 5.70',
            '9.95 − 5.70 = 4.25  and  104.25 − 100.00 = 4.25  ✓',
          ],
        },
      },
      { say: 'This catches adding mistakes. It does not catch a misread rod or a rod that sank. For those, we run the loop back to where we began.' },
      { say: 'Set the level about halfway between the backsight and the foresight. A level is never perfectly adjusted, and equal distances cancel its small error.' },
      { say: 'The curve of the Earth and bending of light add up to about 0.02 ft at 1,000 feet. Equal sight lengths cancel even that.' },
      {
        check: {
          ask: 'Ezra sets the level 20 ft from the backsight rod and 180 ft from the foresight rod. What is wrong with that?',
          replies: [
            'Nothing. The line of sight is level, so any spot works',
            'The rod cannot be read at 180 ft, ever',
            'Unequal sights leave the level’s small error and the Earth’s curve uncorrected',
            'The foresight must always be shorter',
          ],
          right: 2,
          why: 'The errors grow with distance. With equal sights they hit the backsight and foresight the same amount and cancel in the subtraction. With unequal sights they do not.',
        },
      },
      { pause: 'Any questions so far? Backsight and foresight are the whole language of leveling, so ask now if they are fuzzy.' },
      {
        lab: {
          title: 'Running a level loop',
          at: 2,
          intro: 'Come over to the survey line. Ezra has the level set up between the benchmark and a far mark. Let’s run his loop together.',
          steps: [
            {
              do: 'Level the instrument and sight the benchmark',
              see: 'Ezra centers the bubble with three foot screws, then turns the telescope to a rod held on the benchmark, elevation 250.00 ft.',
            },
            {
              do: 'Read the backsight',
              ask: 'The crosshair sits just past the 4.6 mark on the rod, seven hundredths further. What is the reading, and the HI?',
              replies: ['4.67 ft, HI = 254.67 ft', '4.76 ft, HI = 254.76 ft', '4.06 ft, HI = 254.06 ft'],
              right: 0,
              why: 'The first digits are 4.6, and seven hundredths more makes 4.67. HI = 250.00 + 4.67 = 254.67 ft.',
            },
            {
              do: 'Turn to the far mark and read the foresight',
              ask: 'The foresight on the far mark reads 2.91 ft. What is the elevation of the far mark?',
              replies: ['251.76 ft', '257.58 ft', '247.09 ft'],
              right: 0,
              why: 'Elevation = HI − FS = 254.67 − 2.91 = 251.76 ft. The far mark is higher than the benchmark, so its reading is smaller.',
            },
            {
              do: 'Run back to the benchmark and close the loop',
              see: 'Ezra carries the height back through a turning point. The last foresight says the benchmark is 250.03 ft. It should be 250.00 ft exactly, so the loop is 0.03 ft high.',
            },
            {
              do: 'Decide what to do with 0.03 ft',
              ask: 'The job allows 0.05 ft of misclosure for this loop. What does Ezra do?',
              replies: ['Run it again from the start', 'Throw out the benchmark', 'It is within the limit, so spread the error over the setups'],
              right: 2,
              why: '0.03 ft is under the 0.05 ft allowed, so he adjusts the elevations a little at each setup. Had it been over, he would hunt the mistake and run the loop again.',
            },
          ],
          record: 'In your own words: why does the loop go back to the benchmark, and what do you do with the misclosure?',
          after: 'That is a real level loop. Every building pad and road grade starts with one like it.',
        },
      },
      {
        say: 'A loop that ends where it began, or on another known benchmark, tells you how well you measured. The leftover is the misclosure.',
        board: {
          title: 'Closing a Loop',
          lines: [
            'Misclosure = computed elevation − known elevation',
            'Ordinary leveling often allows ≈ 0.05 ft × √(miles run)',
            'Within the limit: spread the error over the setups',
            'Over the limit: find the mistake, run it again',
            'Your job’s specifications set the real limit',
          ],
        },
      },
      { say: 'Now you do one yourself. Take the notes carefully, add the backsights, subtract the foresights, and keep two decimals.' },
      {
        solve: {
          title: 'Reduce the level notes',
          prompt: 'A benchmark is at 312.46 ft. Backsight 3.88. Foresight on a turning point 7.04. Move the level. Backsight on the turning point 2.19. Foresight on point P 5.92. What is the elevation of P?',
          answer: 305.57,
          tolerance: 0.005,
          unit: 'ft',
          hints: [
            'First HI = 312.46 + 3.88 = 316.34. The turning point is 316.34 − 7.04.',
            'Turning point = 309.30. New HI = 309.30 + 2.19 = 311.49.',
          ],
          solution: 'HI1 = 312.46 + 3.88 = 316.34. TP = 316.34 − 7.04 = 309.30. HI2 = 309.30 + 2.19 = 311.49. P = 311.49 − 5.92 = 305.57 ft. Check: ΣBS 6.07 − ΣFS 12.96 = −6.89, and 305.57 − 312.46 = −6.89 ✓.',
          after: 'Good. P is almost 7 feet below the benchmark. The arithmetic check agrees, so the notes are clean.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a backsight and a foresight turn into an elevation, and why a bigger rod reading means lower ground.',
          example: 'Backsight added to a known elevation gives the HI. Foresight subtracted from the HI gives the new elevation. More rod below the line means the ground is lower.',
        },
      },
      { say: 'That is the oldest survey measurement and still one of the most used. A level loop is cheap, quick, and tells you the truth about itself.' },
    ],
    recap: [
      'Elevation is height above a datum; a benchmark is a marked point with a known elevation.',
      'HI = known elevation + backsight. New elevation = HI − foresight. Check: ΣBS − ΣFS = total change.',
      'Set the level halfway between the rods so equal sights cancel instrument error and curvature.',
      'A loop that returns to its start shows the misclosure; within the limit you adjust, over it you run it again.',
    ],
    words: [
      { term: 'elevation', means: 'the height of a point above a datum' },
      { term: 'datum', means: 'the reference surface heights are measured from (in the U.S., usually NAVD 88)' },
      { term: 'benchmark', means: 'a permanent mark with a known elevation' },
      { term: 'backsight (BS)', means: 'a rod reading on a point of known elevation; it is added to get the HI' },
      { term: 'height of instrument (HI)', means: 'the elevation of the level’s line of sight' },
      { term: 'foresight (FS)', means: 'a rod reading on a new point; it is subtracted from the HI' },
      { term: 'turning point', means: 'a temporary solid point that carries the elevation while the level moves' },
      { term: 'misclosure', means: 'how far a loop’s result misses the known value' },
    ],
    homework: {
      deed: 'Make a water level and compare two heights across a room',
      how: 'Take about 15 feet of clear vinyl tubing and fill it with water, leaving no bubbles. Hold the two ends up against opposite walls: the water settles to the same height at both ends, which is a level line. Mark both spots. Measure each mark’s height above the floor with a tape. Write the two readings as a backsight and a foresight and find which end of the room’s floor is higher.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ce201-2',
    title: 'Angles, distances and the total station',
    minutes: 14,
    goals: [
      'Name what a total station measures and reduce a slope shot to horizontal and vertical distance',
      'Convert between azimuth and bearing',
      'Compute the coordinates of a point from an azimuth and a distance',
    ],
    steps: [
      {
        say: 'Last time we found how high things are. Today we find where they are across the ground, by measuring angles and distances from a point.',
        board: {
          title: 'Angles, Distances and the Total Station',
          lines: [
            'Total station: an angle meter and a distance meter',
            'Horizontal angle, zenith angle, slope distance',
            'Right-triangle math gives HD and VD',
            'Azimuth, bearing and coordinates',
          ],
        },
      },
      { say: 'A total station is a telescope that measures angles very finely, with a laser distance meter built in. You aim it at a prism on a pole.' },
      {
        say: 'Every shot gives three numbers. Two of them are angles and one is a distance, and none is yet the number you want.',
        board: {
          title: 'What the Instrument Reports',
          lines: [
            'Horizontal angle: turned from a backsight line',
            'Zenith angle: 0° straight up, 90° level',
            'Slope distance (SD): straight line, scope to prism',
            'What we need: horizontal distance (HD), rise (VD)',
          ],
        },
      },
      { say: 'Angles come in degrees, minutes, seconds: 60 minutes to a degree, 60 seconds to a minute. 35°30′00″ is 35.5°. Keep your calculator in degree mode.' },
      {
        say: 'Picture a right triangle. The slope distance is the long side, the horizontal distance runs flat along the ground, and the vertical leg is the rise.',
        board: {
          title: 'Slope Distance to Horizontal',
          lines: [
            'Zenith angle z (measured from straight up)',
            'HD = SD × sin z',
            'VD = SD × cos z',
            'SD = 150.00 ft, z = 80°00′',
            'HD = 147.72 ft, VD = 26.05 ft',
          ],
        },
      },
      { say: 'Why sine for horizontal? The zenith angle is measured from vertical, so the horizontal side is opposite it. Cosine gives the vertical side.' },
      {
        check: {
          ask: 'A shot reads slope distance 120.00 ft and zenith angle 90°00′. What are the HD and VD?',
          replies: ['HD 120.00 ft, VD 0.00 ft', 'HD 0.00 ft, VD 120.00 ft', 'HD 60.00 ft, VD 60.00 ft'],
          right: 0,
          why: 'HD = 120.00 × sin 90° = 120.00. VD = 120.00 × cos 90° = 0. A zenith of 90° means the shot is perfectly level, so the slope and horizontal distances are the same.',
        },
      },
      { say: 'Careful crews measure every angle twice, once with the telescope flipped over, and average. Small instrument errors cancel between the two faces.' },
      {
        say: 'Two ways to say a direction. Azimuth runs clockwise from north through 360°. A bearing gives north or south, an angle under 90°, then east or west.',
        board: {
          title: 'Direction Two Ways',
          lines: [
            'Azimuth: clockwise from north, 0° to 360°',
            'Bearing: N or S, angle under 90°, then E or W',
            'Azimuth 140° = S 40° E  (180° − 140°)',
            'Azimuth 250° = S 70° W  (250° − 180°)',
            'Azimuth 320° = N 40° W  (360° − 320°)',
          ],
        },
      },
      { say: 'Azimuths are easier for math. Bearings fill old deeds and plats. You will convert back and forth constantly, so sketch a north arrow each time.' },
      {
        say: 'Now coordinates. North is the N or northing axis, east is E. A shot at azimuth A and horizontal distance D moves you D cos A north and D sin A east.',
        board: {
          title: 'Coordinates From a Shot',
          lines: [
            'ΔN = HD × cos(azimuth)',
            'ΔE = HD × sin(azimuth)',
            'Station A: N 1000.00, E 2000.00',
            'Shot: azimuth 60°, HD 200.00 ft',
            'ΔN = 100.00, ΔE = 173.21, so B = N 1100.00, E 2173.21',
          ],
        },
      },
      { say: 'Check signs with a picture. An azimuth from 90° to 180° points south-east: northing goes down, easting goes up. Your calculator does this itself.' },
      {
        check: {
          ask: 'A line has an azimuth of 215°. What is its bearing?',
          replies: ['S 35° E', 'S 55° W', 'S 35° W', 'N 35° W'],
          right: 2,
          why: '215° is between 180° and 270°, so the line points south-west. The angle from south is 215° − 180° = 35°. The bearing is S 35° W.',
        },
      },
      { pause: 'Any questions so far? Azimuth versus bearing is worth asking about now, because it comes back in every lesson.' },
      {
        lab: {
          title: 'One shot with a total station',
          at: 0,
          intro: 'Come over to the demonstration table. Ezra has brought the total station in from the survey line. We will take one shot and reduce it.',
          steps: [
            {
              do: 'Set up over the point and level the instrument',
              see: 'Ezra centers the instrument over a nail in the floor with the optical plummet, levels it with three foot screws, and measures from the nail to the instrument: 5.10 ft.',
            },
            {
              do: 'Aim at the backsight and zero the angle',
              see: 'The display reads 0°00′00″ on a far mark you both know. Everything he measures next is turned from that line.',
            },
            {
              do: 'Aim at the prism and measure',
              see: 'Display: horizontal angle 112°30′00″, zenith angle 87°30′00″, slope distance 215.40 ft. The pole is 5.50 ft tall.',
            },
            {
              do: 'Reduce the slope distance',
              ask: 'The zenith is 87°30′ and the slope distance is 215.40 ft. What is the horizontal distance?',
              replies: ['215.20 ft', '9.40 ft', '215.40 ft'],
              right: 0,
              why: 'HD = SD × sin z = 215.40 × sin 87.5° = 215.20 ft. The cosine, 9.40 ft, is the rise. The shot is nearly level, so HD is only slightly shorter than SD.',
            },
            {
              do: 'Flip the telescope and measure again',
              see: 'Face right reads a horizontal angle of 292°30′00″, exactly 180° from the first, and a zenith of 272°30′00″, which adds to 360° with the first. The instrument is in adjustment.',
            },
            {
              do: 'Find the elevation of the prism’s point',
              ask: 'The station is at 400.00 ft. The instrument is 5.10 ft high, the pole 5.50 ft, and the shot rises 9.40 ft. What is the elevation at the prism’s foot?',
              replies: ['409.00 ft', '414.50 ft', '403.90 ft'],
              right: 0,
              why: 'Elevation = 400.00 + 5.10 + 9.40 − 5.50 = 409.00 ft. Add the instrument height, subtract the pole height. Forgetting the pole gives 414.50; forgetting the instrument gives 403.90.',
            },
          ],
          record: 'In your own words: what three numbers does a total station report, and how do they become a direction and a distance?',
          after: 'That is one shot. A field crew takes hundreds in a day, and every one is reduced the same way.',
        },
      },
      { say: 'Now try the coordinate calculation yourself. Be sure the calculator is in degrees.' },
      {
        solve: {
          title: 'Northing of a shot',
          prompt: 'The total station is at N 5000.00, E 5000.00. It shoots a point at azimuth 30°00′ and horizontal distance 400.00 ft. What is the northing of the point?',
          answer: 5346.41,
          tolerance: 0.01,
          unit: 'ft',
          hints: [
            'ΔN = HD × cos(azimuth) = 400.00 × cos 30°.',
            'cos 30° = 0.86603, so ΔN = 346.41. Add it to 5000.00.',
          ],
          solution: 'ΔN = 400.00 × cos 30° = 400.00 × 0.866025 = 346.41 ft. Northing = 5000.00 + 346.41 = 5346.41 ft. (ΔE = 400.00 × sin 30° = 200.00, so the easting is 5200.00.)',
          after: 'N 5346.41. If you got 5200, you used sine for the north direction. Cosine goes with north.',
        },
      },
      {
        explain: {
          ask: 'Explain how a slope distance and a zenith angle become a horizontal distance and a height difference.',
          look: ['triangle', 'sine', 'cosine', 'horizontal', 'vertical'],
          model: 'The slope distance is the long side of a right triangle. Horizontal distance is SD times the sine of the zenith angle, and the vertical difference is SD times the cosine.',
        },
      },
      { say: 'Angle and distance in, coordinates out. That one move is the core of everything a survey crew does.' },
    ],
    recap: [
      'A total station reports a horizontal angle, a zenith angle and a slope distance.',
      'HD = SD × sin z and VD = SD × cos z, with z measured from straight up.',
      'Azimuth runs clockwise from north; a bearing is N or S, an angle under 90°, then E or W.',
      'A shot changes the coordinates by ΔN = HD cos(azimuth) and ΔE = HD sin(azimuth).',
    ],
    words: [
      { term: 'total station', means: 'a surveying instrument that measures angles and distances in one housing' },
      { term: 'zenith angle', means: 'the vertical angle measured down from straight up; 90° is level' },
      { term: 'slope distance', means: 'the straight-line distance from instrument to target' },
      { term: 'horizontal distance (HD)', means: 'the flat distance, SD × sin z' },
      { term: 'azimuth', means: 'a direction measured clockwise from north, 0° to 360°' },
      { term: 'bearing', means: 'a direction written N or S, an angle under 90°, then E or W' },
      { term: 'northing and easting', means: 'the north and east coordinates of a point' },
    ],
    homework: {
      deed: 'Check a room corner for square with a 3-4-5 triangle',
      how: 'Pick a corner of a room or garage. Measure 3 feet along one wall from the corner and mark it with tape; measure 4 feet along the other wall and mark it. Then measure the straight line between your two marks. If it is exactly 5 feet the corner is a true 90°. Repeat with 6 and 8 feet (the diagonal should be 10) and write down how far off each was.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ce201-3',
    title: 'Traverses and coordinates: closing the loop',
    minutes: 14,
    goals: [
      'Adjust the angles of a closed traverse',
      'Compute a traverse’s misclosure and its precision ratio',
      'Apply the compass rule and carry coordinates around the loop',
    ],
    steps: [
      {
        say: 'A traverse is a chain of measured lines from station to station. It is how a surveyor carries coordinates across a site, a block, or a county.',
        board: {
          title: 'Traverses and Coordinates',
          lines: [
            'A traverse: a chain of measured lines and angles',
            'Closed loop: it should end where it began',
            'The misclosure shows how well you measured',
            'Adjust, then compute final coordinates',
          ],
        },
      },
      { say: 'Make it a loop: start at A, run to B, C and D, and come back to A. With perfect measurements you would arrive exactly where you began. You never do.' },
      {
        say: 'First check the angles. Interior angles of any closed polygon add up to a known number. A four-sided loop adds up to 360 degrees.',
        board: {
          title: 'Angle Closure',
          lines: [
            'Sum of interior angles = (n − 2) × 180°',
            'Four sides: 360°. Five sides: 540°',
            'Measured: 90°00′20″, 89°59′55″, 90°00′15″, 89°59′50″',
            'Sum = 360°00′20″, so the misclosure is +20″',
            'Correct each angle by 20″ ÷ 4 = −5″',
          ],
        },
      },
      { say: 'Spread the angle error evenly. A common limit is about 15 seconds times the square root of the number of angles; the job sets the real limit.' },
      {
        say: 'With adjusted angles you can carry direction around the loop. Walk clockwise with the interior angle on your right, and use this rule.',
        board: {
          title: 'Carrying the Direction Around',
          lines: [
            'Next azimuth = previous azimuth + 180° − interior angle',
            'Line AB has azimuth 53.13°. Interior angle at B = 90°',
            'BC = 53.13° + 180° − 90° = 143.13°',
            'Over 360°? Subtract 360°. Below 0°? Add 360°',
          ],
        },
      },
      {
        check: {
          ask: 'The azimuth of one line is 300°. The interior angle at its far end is 70°. What is the azimuth of the next line?',
          replies: ['410°', '50°', '230°', '170°'],
          right: 1,
          why: '300° + 180° − 70° = 410°. That is more than 360°, so subtract 360° and get 50°. The azimuth of the next line is 50°.',
        },
      },
      { say: 'Next, split each line into a north part, the latitude, D cos(azimuth), and an east part, the departure, D sin(azimuth). North and east are plus.' },
      {
        say: 'Here are four courses of 250 feet, already worked out. Add each column. In a perfect loop both sums would be zero.',
        board: {
          title: 'Latitudes and Departures',
          lines: [
            'AB   +150.10   +199.95',
            'BC   −199.95   +150.00',
            'CD   −150.02   −200.04',
            'DA   +199.99   −149.98',
            'Sums  +0.12     −0.07   (perimeter = 1,000 ft)',
          ],
        },
      },
      {
        say: 'The leftover, 0.12 north and 0.07 west, is the misclosure. Combine them with the Pythagorean rule. Then compare it with the distance you walked.',
        board: {
          title: 'Misclosure and Precision',
          lines: [
            'Linear misclosure = √(ΣLat² + ΣDep²)',
            '= √(0.12² + 0.07²) = 0.139 ft',
            'Precision = 1 : (perimeter ÷ misclosure)',
            '1,000 ÷ 0.139 ≈ 7,200, so 1 : 7,200',
            'Boundary work often asks 1:5,000 to 1:10,000 or better',
          ],
        },
      },
      { say: 'Read 1 : 7,200 as one foot of error for every 7,200 feet walked. Bigger is better. The ratio you need depends on the work and your state’s standards.' },
      {
        check: {
          ask: 'A traverse has a linear misclosure of 0.10 ft over a perimeter of 2,000 ft. What is its precision?',
          replies: ['1 : 200', '1 : 2,000', '1 : 20,000', '1 : 200,000'],
          right: 2,
          why: 'Precision = perimeter ÷ misclosure = 2,000 ÷ 0.10 = 20,000, written 1 : 20,000. Dividing the other way round, or slipping a zero, gives the other choices.',
        },
      },
      {
        say: 'To fix the misclosure, the compass rule hands out the correction in proportion to each line’s length. Longer lines usually carry more error.',
        board: {
          title: 'The Compass (Bowditch) Rule',
          lines: [
            'Correction = −(misclosure) × (course ÷ perimeter)',
            'AB latitude: −(+0.12)(250 ÷ 1,000) = −0.03',
            'AB departure: −(−0.07)(0.25) = +0.0175 ≈ +0.02',
            'AB adjusted: lat +150.07, dep +199.97',
            'Do all four. Both sums come to zero, give or take rounding.',
          ],
        },
      },
      { say: 'Then coordinates follow. From A at N 5000.00, E 5000.00, point B is N 5150.07, E 5199.97. Keep adding the adjusted values around the loop.' },
      { pause: 'Any questions so far? The sign of each correction is the part people miss. It is always opposite the misclosure.' },
      { say: 'Now two problems. The first is the angle correction, the second the precision.' },
      {
        solve: {
          title: 'Angle correction',
          prompt: 'A five-sided traverse’s interior angles add up to 540°00′30″. How many seconds must be taken from each angle if the error is spread evenly?',
          answer: 6,
          unit: 'seconds each',
          hints: [
            'Five sides should total (5 − 2) × 180° = 540°00′00″.',
            'The error is 30″. Divide by 5 angles.',
          ],
          solution: 'Five sides: (5 − 2) × 180° = 540°. The error is +30″. Spread over 5 angles: 30″ ÷ 5 = 6″. Subtract 6″ from each angle, and the sum is exactly 540°.',
          after: 'Six seconds each. The total, 30″, is under the usual limit of about 15″ × √5 ≈ 34″, so the angles are fine.',
        },
      },
      {
        solve: {
          title: 'Precision of a traverse',
          prompt: 'A closed traverse has ΣLat = −0.09 ft, ΣDep = +0.12 ft and a perimeter of 1,800 ft. Its precision is 1 : N. What is N?',
          answer: 12000,
          tolerance: 100,
          hints: [
            'Linear misclosure = √(0.09² + 0.12²).',
            '0.09² = 0.0081 and 0.12² = 0.0144. The sum is 0.0225, so the misclosure is 0.15 ft.',
          ],
          solution: 'Linear misclosure = √(0.09² + 0.12²) = √0.0225 = 0.15 ft. Precision = 1,800 ÷ 0.15 = 12,000, so 1 : 12,000.',
          after: 'One in twelve thousand: good enough for most boundary work.',
        },
      },
      {
        explain: {
          ask: 'Explain why a closed traverse checks your own work, and what you do with the misclosure.',
          look: ['close', 'misclosure', 'error', 'adjust', 'precision'],
          model: 'A closed loop must end where it began, so any leftover is the combined error of every measurement. You compare it with the perimeter as a precision ratio, then spread it over the courses.',
        },
      },
      { say: 'Surveyors do not trust a number just because it came off a screen. A loop that closes is how the work proves itself.' },
    ],
    recap: [
      'Interior angles of a closed polygon sum to (n − 2) × 180°; spread the angle error evenly.',
      'Latitude is D cos(azimuth), departure is D sin(azimuth); in a perfect loop both sums are zero.',
      'Linear misclosure = √(ΣLat² + ΣDep²); precision = perimeter ÷ misclosure, written 1 : N.',
      'The compass rule corrects each course in proportion to its length; then coordinates follow.',
    ],
    words: [
      { term: 'traverse', means: 'a chain of measured lines and angles from station to station' },
      { term: 'interior angle', means: 'the angle inside a closed polygon at a corner' },
      { term: 'latitude and departure', means: 'the north-south and east-west parts of a line' },
      { term: 'misclosure', means: 'the leftover when a loop fails to close exactly' },
      { term: 'precision ratio', means: 'perimeter divided by linear misclosure, written 1 : N' },
      { term: 'compass (Bowditch) rule', means: 'spreading the misclosure over the courses in proportion to length' },
    ],
    homework: {
      deed: 'Walk a four-sided loop and compute its misclosure',
      how: 'In a yard or park, mark four corners of a rough rectangle with stakes or cones. Walk the sides, measuring each with a tape or a measuring wheel, and read each side’s azimuth with a phone compass app (hold it level and away from metal). For each side compute D cos(az) and D sin(az), add the columns, and find the linear misclosure and the 1 : N precision. A phone compass is rough, so expect poor precision, then think about why.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ce201-4',
    title: 'Boundaries, stakeout and GPS',
    minutes: 14,
    goals: [
      'Read a metes-and-bounds description and check that it closes',
      'Compute the angle and distance to stake a corner from coordinates',
      'Say what GPS can and cannot do for a survey',
    ],
    steps: [
      {
        say: 'Every lot has lines someone might dispute. Today: finding them, putting a corner back in the ground, and what satellites can and cannot do.',
        board: {
          title: 'Boundaries, Stakeout and GPS',
          lines: [
            'A boundary survey finds where the law says the line is',
            'Metes and bounds: bearings and distances',
            'Stakeout: coordinates back onto the ground',
            'GPS: satellites for the big picture, RTK for the small',
          ],
        },
      },
      { say: 'A boundary survey is a professional opinion backed by measurement. In every state only a licensed land surveyor can sign one. Check your state.' },
      { say: 'The surveyor first researches deeds, plats and old surveys. Then comes a field search for monuments: iron rods, concrete markers, old stones.' },
      {
        say: 'Old deeds describe a lot by walking its edge. Metes are the measured directions and distances; bounds are the landmarks and neighbors. Read one.',
        board: {
          title: 'Metes and Bounds',
          lines: [
            'Beginning at an iron rod found (the point of beginning),',
            'thence N 89°30′ E, 100.00 feet to an iron rod set;',
            'thence S 00°30′ E, 150.00 feet to an iron rod set;',
            'thence S 89°30′ W, 100.00 feet to an iron rod set;',
            'thence ___ to the point of beginning.',
          ],
        },
      },
      {
        check: {
          ask: 'Look at the board. What must the last course, the one that closes the lot, be?',
          replies: ['N 00°30′ W, 150.00 ft', 'N 89°30′ E, 150.00 ft', 'S 00°30′ W, 100.00 ft'],
          right: 0,
          why: 'The lot is a rectangle. The east side runs south 150.00 ft, so the west side must run back north 150.00 ft on the same bearing reversed: N 00°30′ W.',
        },
      },
      { say: 'The area is 100 × 150 = 15,000 square feet. An acre is 43,560, so this lot is about a third of an acre. That odd number comes from the old chain.' },
      {
        say: 'Sometimes the deed and the ground disagree. There is an order of weight that courts commonly follow, though state law varies.',
        board: {
          title: 'When the Evidence Disagrees',
          lines: [
            'Common order of weight (check your state):',
            '1  Natural monuments: a creek, a large rock',
            '2  Artificial monuments: a rod, a stone, a marker',
            '3  Bearings, then distances',
            '4  Area is weakest. A found rod outranks “100.00 ft.”',
          ],
        },
      },
      {
        check: {
          ask: 'A deed calls for 200.00 ft between two corners. You find the original, undisturbed stone at 200.35 ft from the first corner. What usually controls?',
          replies: [
            'Set the corner at 200.00 ft and ignore the stone',
            'The original stone usually controls over the written distance',
            'Average the two and set the corner between them',
          ],
          right: 1,
          why: 'An original monument that has not moved is the best evidence of where the corners were put. Courts commonly hold it over a written distance. Hard cases still go to a licensed surveyor.',
        },
      },
      {
        say: 'Stakeout runs the survey backward. You know where the corner should be, as coordinates. The instrument must give the angle to turn and the distance.',
        board: {
          title: 'Stakeout: The Inverse',
          lines: [
            'Station A: N 1000.00, E 1000.00',
            'Corner P: N 1120.00, E 1160.00',
            'ΔN = 120.00, ΔE = 160.00',
            'Distance = √(120² + 160²) = 200.00 ft',
            'Azimuth = tan⁻¹(160 ÷ 120) = 53°07′48″',
          ],
        },
      },
      { say: 'The crew turns to that azimuth and sends the pole out along the line. The instrument operator calls “in” or “out” until the display reads zero.' },
      { say: 'A footing will be dug where the corner is. So crews set offset stakes a known distance back, off the dig, and write the distances down.' },
      {
        lab: {
          title: 'Staking a building corner',
          at: 2,
          intro: 'Come over to the survey line. Ezra has the total station set on a known point, with the plan for a small shed.',
          steps: [
            {
              do: 'Set up and sight the second known point',
              see: 'Ezra levels the instrument over station A, enters its coordinates, sights station B and enters B’s. Now the screen knows which way is north.',
            },
            {
              do: 'Enter the corner’s design coordinates',
              see: 'The screen computes the azimuth, 53°07′48″, and the distance, 200.00 ft, the same inverse you worked on the board. Ezra turns the telescope to that azimuth.',
            },
            {
              do: 'Send the prism out along the line',
              ask: 'The prism is 196.40 ft from the instrument, on line. The display says “go out 3.60.” What does Ezra’s partner do?',
              replies: ['Walk 3.60 ft farther from the instrument', 'Walk 3.60 ft closer to the instrument', 'Walk 3.60 ft to his left'],
              right: 0,
              why: 'The corner is 200.00 ft out and the prism is at 196.40 ft. It needs 3.60 ft more distance. When the display reads zero for angle and distance, the prism is on the corner.',
            },
            {
              do: 'Drive the hub and tack the corner',
              see: 'A wooden hub goes in at the prism’s foot. Ezra checks the display (within 0.01 ft) and drives a nail in the hub’s top. That nail is the corner.',
            },
            {
              do: 'Set the offset stakes',
              ask: 'Why do we drive stakes 5 ft back from the corner, off the building’s footprint?',
              replies: [
                'To prove the corner is square',
                'The digging will destroy the corner hub; offsets let us rebuild it',
                'To mark where the neighbor’s property starts',
              ],
              right: 1,
              why: 'The excavator will dig the corner out. The offsets stay put, and their recorded distances let the crew put the corner back exactly.',
            },
            {
              do: 'Check against a second corner',
              see: 'Ezra shoots the next staked corner. The design says 40.00 ft between corners, and the instrument reads 40.01 ft. A check like this proves nothing was set wrong.',
            },
          ],
          record: 'In your own words: what does a stakeout do, and why are offset stakes used?',
          after: 'That is how a plan on paper becomes a building in the right place. Crews do this on every job.',
        },
      },
      {
        say: 'Now satellites. GPS is the American system. GNSS is the whole family, with Europe’s Galileo, Russia’s GLONASS and China’s BeiDou.',
        board: {
          title: 'GPS and GNSS',
          lines: [
            'Satellites broadcast time; a receiver finds its distances',
            'Four or more satellites fix a position',
            'Phone or handheld: about 16 ft (5 m) in open sky',
            'RTK: live corrections, a centimeter or two',
            'GNSS heights need a geoid model to become elevations',
          ],
        },
      },
      { say: 'A phone is good to about 16 feet in open sky. That finds a trail, not a corner. Survey RTK uses live corrections and reaches a centimeter or two.' },
      {
        check: {
          ask: 'A neighbor says his phone’s GPS shows your fence is 6 feet over the line, so he wants it moved. What is the right response?',
          replies: [
            'He is right: a phone is accurate to the inch',
            'Phone accuracy of about 16 ft cannot settle a 6 ft question; hire a licensed surveyor',
            'Move it 3 feet to split the difference',
          ],
          right: 1,
          why: 'A phone’s error is bigger than the difference he is claiming, and his phone says nothing about monuments or the deed. A licensed surveyor can measure it properly.',
        },
      },
      { pause: 'Any questions so far? Boundary law varies a lot by state, so questions about it are good ones.' },
      { say: 'One more calculation. This is the same inverse as the stakeout, from a different station.' },
      {
        solve: {
          title: 'Distance to a stake',
          prompt: 'The instrument is at A (N 2000.00, E 3000.00). A corner is to be staked at P (N 2070.00, E 3240.00). What is the horizontal distance from A to P?',
          answer: 250,
          tolerance: 0.05,
          unit: 'ft',
          hints: [
            'ΔN = 2070.00 − 2000.00 = 70.00 and ΔE = 3240.00 − 3000.00 = 240.00.',
            'Distance = √(70² + 240²) = √(4,900 + 57,600).',
          ],
          solution: 'ΔN = 70.00, ΔE = 240.00. Distance = √(70² + 240²) = √62,500 = 250.00 ft. The azimuth would be tan⁻¹(240 ÷ 70) = 73°44′.',
          after: 'A 7-24-25 triangle: another whole-number right triangle, like 3-4-5.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what a boundary survey does, how a stakeout works, and what a phone’s GPS can and cannot do.',
          example: 'A boundary survey finds the legal lines from deeds and monuments. A stakeout turns coordinates into an angle and distance. A phone is good to about 16 ft, so it cannot set a corner.',
        },
      },
      { say: 'That is the survey from start to finish: levels, angles, loops and stakes. All of civil engineering stands on ground measured this way.' },
    ],
    recap: [
      'A metes-and-bounds description walks the lot’s edge with bearings and distances and must close on its point of beginning.',
      'Where evidence disagrees, found original monuments usually outrank written distances; state law varies.',
      'Stakeout is an inverse: from coordinates compute azimuth and distance, set the corner, then offset stakes.',
      'A phone’s GPS is good to about 16 ft; survey-grade RTK reaches a centimeter or two; only a licensed surveyor sets boundaries.',
    ],
    words: [
      { term: 'monument', means: 'a physical marker of a corner: an iron rod, stone or concrete marker' },
      { term: 'metes and bounds', means: 'a description of land by bearings and distances around its edge' },
      { term: 'point of beginning', means: 'the corner where a description starts and ends' },
      { term: 'stakeout', means: 'setting marks on the ground at positions given by a plan' },
      { term: 'offset stake', means: 'a stake set a known distance away so a corner can be rebuilt' },
      { term: 'GNSS', means: 'global navigation satellite systems, such as GPS and Galileo' },
      { term: 'RTK', means: 'real-time kinematic: GNSS with live corrections for centimeter accuracy' },
    ],
    homework: {
      deed: 'Read the parcel map for your address and check its area',
      how: 'Open your county’s online parcel or GIS map and find your home or a lot you know. Write down the lot’s dimensions or its listed acreage, and any recorded plat or deed reference. Multiply the dimensions to get square feet and divide by 43,560 to get acres, and compare with the listed acreage. Note any bearings and distances shown on the plat.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ce201-5',
    title: 'Level notes in the field book: a longer run',
    minutes: 12,
    goals: [
      'Reduce a three-setup level run in a field-book table',
      'Use the arithmetic check and say what it cannot catch',
      'Spot the usual field mistakes and adjust a loop that closes',
    ],
    steps: [
      {
        say: 'In lesson one you ran a short loop. Today is the real thing: a longer run, written in the field book the way crews actually write it.',
        board: {
          title: 'Level Notes in the Field Book',
          lines: [
            'A table: station, BS, HI, FS, elevation',
            'Three setups on one page',
            'The check that proves the arithmetic',
            'The mistakes that check cannot see',
          ],
        },
      },
      { say: 'A field book is a record. Date, crew, weather, instrument and benchmark go at the top. Fix a mistake with one line through it. Never erase.' },
      {
        say: 'Here is a run from benchmark A to point B, in three setups. Read it down the page, one row at a time.',
        board: {
          title: 'Three Setups',
          lines: [
            'A (BM)  BS 4.32  HI 219.92            elev 215.60',
            'TP1     BS 3.95  HI 217.69  FS 6.18    elev 213.74',
            'TP2     BS 7.21  HI 219.83  FS 5.07    elev 212.62',
            'B                           FS 2.46    elev 217.37',
            'ΣBS 15.48 − ΣFS 13.71 = 1.77 = 217.37 − 215.60  ✓',
          ],
        },
      },
      { say: 'A backsight adds to the elevation on its own row and makes the HI. A foresight subtracts from the HI above it and makes the next elevation.' },
      { say: 'Add the backsights, add the foresights, subtract. 15.48 minus 13.71 is 1.77, and B minus A is 1.77 too. The arithmetic is proven.' },
      {
        check: {
          ask: 'A run has ΣBS = 21.40 and ΣFS = 18.95. The first point is at 300.00 ft. If the arithmetic is clean, where is the last point?',
          replies: ['297.55 ft', '340.35 ft', '302.45 ft', '302.00 ft'],
          right: 2,
          why: 'The last elevation equals the first plus ΣBS minus ΣFS: 300.00 + 21.40 − 18.95 = 302.45 ft. Subtracting in the wrong order gives 297.55.',
        },
      },
      {
        say: 'Now the part that matters. That check proves your adding. It says nothing about whether the rod readings were right.',
        board: {
          title: 'What the Check Cannot Catch',
          lines: [
            'A rod misread: 4.32 written down as 4.23',
            'A rod held leaning: it reads too big',
            'A turning point that settled in soft ground',
            'A reading put in the wrong column',
            'Every one of these still adds up perfectly',
          ],
        },
      },
      { say: 'Only a second measurement catches those. Run the loop back to your start, or on to another benchmark, and compare. The misclosure is your grade.' },
      { say: 'The rod person’s habit: rock the rod slowly toward and away from the level. The smallest reading is when the rod stands plumb. Use that one.' },
      { say: 'Turning points need a firm place: a steel pin, a spike in pavement, a rock. Mark each one so a rerun lands on the same spot.' },
      {
        check: {
          ask: 'A turning point sits on soft lawn and settles 0.04 ft between the foresight and the next backsight. What does the arithmetic check show?',
          replies: [
            'It fails, and points to that setup',
            'It still passes; only the loop closure shows the error',
            'The loop closes anyway, since errors cancel',
            'It shows an error of exactly 0.08 ft',
          ],
          right: 1,
          why: 'The check adds the numbers as written, and a settled point gives a wrong reading that adds up fine. Only a return to a known elevation exposes it, about 0.04 ft high here.',
        },
      },
      {
        say: 'A loop that closes inside the limit is adjusted. Spread the misclosure evenly over the setups, a little more at each turning point as you go.',
        board: {
          title: 'Adjusting a Loop',
          lines: [
            'Start 250.00. The loop returns 250.08: misclosure +0.08',
            'Four setups: correction −0.08 ÷ 4 = −0.02 a setup',
            'After setup 1: −0.02. After 2: −0.04. After 3: −0.06',
            'A point found at the end of setup 3 computed 262.15',
            'Adjusted: 262.15 − 0.06 = 262.09',
          ],
        },
      },
      { pause: 'Any questions so far? The idea that notes can add up and still be wrong is worth getting clear before the lab.' },
      {
        lab: {
          title: 'Notes that add up but do not close',
          at: 2,
          intro: 'Come over to the survey line. Ezra has a field book with a problem: his math is fine and his loop is not. Let’s find out why.',
          steps: [
            {
              do: 'Open Ezra’s field book',
              see: 'BM 250.00. BS 5.12, FS 3.40 on TP1. BS 4.08, FS 5.63 back on the benchmark mark. The loop says 250.17 ft.',
            },
            {
              do: 'Run the arithmetic check',
              see: 'ΣBS 9.20 − ΣFS 9.03 = +0.17, and 250.17 − 250.00 = +0.17. The adding is perfect: every elevation follows from the readings as written.',
            },
            {
              do: 'Compare the loop with the limit',
              ask: 'The loop reads 250.17 ft on a 250.00 ft benchmark. The job allows 0.05 ft. What does that tell you?',
              replies: [
                'His adding is wrong somewhere',
                'A field mistake: a misread rod or a settled point',
                'The benchmark must have moved 0.17 ft',
              ],
              right: 1,
              why: 'The arithmetic is proven, so the numbers are right as written. The trouble is in the readings or the points: a misread, a leaning rod or a settling turning point.',
            },
            {
              do: 'Look at the turning point',
              see: 'TP1 is a stake driven into wet lawn. Ezra leans on it with his boot and it sinks a few hundredths. That is a likely culprit.',
            },
            {
              do: 'Decide what to do',
              ask: 'The loop is over the limit. What does Ezra do?',
              replies: [
                'Spread the 0.17 ft over the setups anyway',
                'Rerun it on firm turning points',
                'Lower the last reading until it closes',
              ],
              right: 1,
              why: 'Over the limit, you find the cause and rerun. You never adjust a bad loop, and you never change a reading to force a close.',
            },
          ],
          record: 'In your own words: why can notes add up perfectly and still be wrong?',
          after: 'Now you know why crews close every loop. The loop is the only judge that sees the field mistakes.',
        },
      },
      { say: 'Two to do yourself. Reduce a run, then adjust a loop. Keep two decimals and run the arithmetic check on the first one.' },
      {
        solve: {
          title: 'Reduce a two-setup run',
          prompt: 'A benchmark is at 148.20 ft. Backsight 5.07. Foresight on a turning point 3.66. Move the level. Backsight on the turning point 6.40. Foresight on point Q 2.15. What is the elevation of Q?',
          answer: 153.86,
          tolerance: 0.005,
          unit: 'ft',
          hints: [
            'HI1 = 148.20 + 5.07 = 153.27. The turning point is 153.27 − 3.66.',
            'Turning point = 149.61. HI2 = 149.61 + 6.40 = 156.01. Then subtract 2.15.',
          ],
          solution: 'HI1 = 148.20 + 5.07 = 153.27. TP = 153.27 − 3.66 = 149.61. HI2 = 149.61 + 6.40 = 156.01. Q = 156.01 − 2.15 = 153.86 ft. Check: ΣBS 11.47 − ΣFS 5.81 = 5.66, and 153.86 − 148.20 = 5.66 ✓.',
          after: 'Good. The check agrees: 5.66 up from the benchmark both ways.',
        },
      },
      {
        solve: {
          title: 'Adjust a closed loop',
          prompt: 'A loop of three setups starts on a benchmark at 180.00 ft and comes back reading 179.94 ft. A point at the end of setup 2 was computed at 195.72 ft. What is its adjusted elevation?',
          answer: 195.76,
          tolerance: 0.005,
          unit: 'ft',
          hints: [
            'The misclosure is 179.94 − 180.00 = −0.06 ft: the loop came back low.',
            'Correct +0.06 ÷ 3 = +0.02 per setup. After two setups that is +0.04.',
          ],
          solution: 'Misclosure = 179.94 − 180.00 = −0.06 ft. Correction per setup = +0.06 ÷ 3 = +0.02 ft. After setup 2: +0.04 ft. Adjusted elevation = 195.72 + 0.04 = 195.76 ft.',
          after: 'The loop came back low, so every point is lifted a little, more as you go along.',
        },
      },
      {
        note: {
          prompt: 'List three mistakes the arithmetic check cannot catch, and how running the loop back to the start would show them.',
          example: 'A misread rod, a leaning rod and a settled turning point all add up fine. The loop back to the benchmark would not close, and that tells me to rerun it.',
        },
      },
      { say: 'Level notes are plain arithmetic, so the skill is care: firm points, plumb rods, honest notes and a loop that comes home.' },
    ],
    recap: [
      'Field-book notes run in a table: a backsight adds to make the HI, a foresight subtracts to make the next elevation.',
      'ΣBS − ΣFS = last elevation − first elevation proves the adding, not the readings.',
      'Misreads, leaning rods and settling turning points pass that check; only the loop back to a known elevation catches them.',
      'A loop inside the limit is adjusted evenly over the setups; a loop over the limit is rerun, never forced.',
    ],
    words: [
      { term: 'field book', means: 'the bound record of a survey: date, crew, instrument, readings and sketches' },
      { term: 'plumb', means: 'exactly vertical, as a rod must be held when read' },
      { term: 'arithmetic check', means: 'ΣBS − ΣFS = last − first elevation; it proves the adding, not the readings' },
      { term: 'adjustment', means: 'spreading a small misclosure over the setups of a loop' },
    ],
    homework: {
      deed: 'Run a two-setup level line along a walk or driveway and close it',
      how: '1) Use the water-level hose from lesson one (or a long clear tube with water and no bubbles). 2) Pick a walk or driveway about 30 feet long and mark four spots with chalk: Start, TP, B and Start again. 3) At each end of the hose, hold the water level against a stick and measure from the water surface down to the ground. Those readings are backsights and foresights. 4) Call Start 100.00 ft and write the notes in a table: BS, HI, FS, elevation. 5) Run the arithmetic check, then run back to Start and write down your misclosure. 6) In two sentences, say what the most likely source of error was.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ce201-6',
    title: 'Total station shots: reduce, convert and check',
    minutes: 13,
    goals: [
      'Turn an angle right from a backsight into an azimuth',
      'Reduce a full shot to coordinates and an elevation',
      'Catch the common entry and calculator mistakes before they become stakes',
    ],
    steps: [
      {
        say: 'Lesson two gave you the moves. Today you make them until they are automatic, on shots that look like real field data.',
        board: {
          title: 'Reducing a Shot: A Full Case',
          lines: [
            'Angle right from a backsight gives the azimuth',
            'Slope and zenith give HD and VD',
            'Azimuth and HD give ΔN and ΔE',
            'Instrument and target heights give the elevation',
          ],
        },
      },
      { say: 'One new move first. The instrument is zeroed on a backsight, then turned to the point. The angle it reports is turned to the right, clockwise.' },
      {
        say: 'To get the azimuth to the point, add that angle to the azimuth of the backsight. If the sum is over 360°, subtract 360°.',
        board: {
          title: 'Angle Right to Azimuth',
          lines: [
            'Backsight azimuth 305°00′. Angle right 112°30′',
            '305°00′ + 112°30′ = 417°30′',
            'Over 360°, so subtract: azimuth = 57°30′',
            'Sketch it: north arrow, backsight, turn clockwise',
          ],
        },
      },
      { say: 'Always sketch it. A quick picture tells you which quadrant the point is in before you touch the calculator.' },
      {
        check: {
          ask: 'The backsight azimuth is 40°00′ and the angle right to the point is 250°00′. What is the azimuth to the point?',
          replies: ['210°00′', '290°00′', '150°00′', '70°00′'],
          right: 1,
          why: 'Azimuth to the point = 40°00′ + 250°00′ = 290°00′. That is under 360°, so nothing is subtracted. Sketch it: a long turn clockwise ends up north-west.',
        },
      },
      {
        say: 'Now a whole shot. The instrument is at N 2500.00, E 4000.00, elevation 310.00, and the azimuth to the point is 57°30′.',
        board: {
          title: 'One Shot, Start to Finish',
          lines: [
            'SD 215.40, zenith 87°30′, height of instrument 5.10',
            'HD = 215.40 × sin 87.5° = 215.20.  VD = +9.40',
            'ΔN = 215.20 × cos 57.5° = 115.63',
            'ΔE = 215.20 × sin 57.5° = 181.50',
            'Point: N 2615.63, E 4181.50',
          ],
        },
      },
      { say: 'Elevation too. Add the instrument height, add the rise, subtract the target height. With a 5.50 ft pole: 310.00 + 5.10 + 9.40 − 5.50 = 319.00 ft.' },
      {
        say: 'Here are five mistakes that cost crews a day. Every one of them gives a clean-looking wrong answer.',
        board: {
          title: 'Mistakes That Look Right',
          lines: [
            'Calculator left in radians, not degrees',
            'Minutes typed as decimals: 112°30′ is 112.5, not 112.30',
            'Sine and cosine swapped: cosine goes with north',
            'Target height left out of the elevation',
            'Angle turned left, treated as angle right',
          ],
        },
      },
      { say: 'The 112.30 mistake is sneaky. Thirty hundredths of a degree is 18 minutes, not 30. At 215 feet that puts the point three-quarters of a foot off.' },
      { say: 'Sanity checks beat clever math. HD must be less than SD. A zenith under 90° means the target is above you. Match the quadrant to your sketch.' },
      {
        check: {
          ask: 'The zenith angle on a shot is 96°00′. Is the target above or below the instrument’s line of sight?',
          replies: [
            'Above, because cos 96° is positive',
            'Below, because cos 96° is negative',
            'At the same height, since 96° is near 90°',
            'Above, because bigger angles look higher',
          ],
          right: 1,
          why: 'Zenith is measured from straight up. Past 90° the scope points down, and cos z is negative, so the rise comes out negative: the target is below the line of sight.',
        },
      },
      { say: 'To look back along a line, add or subtract 180°. The back azimuth of 57°30′ is 237°30′. A bearing flips both letters: N 40° E becomes S 40° W.' },
      {
        check: {
          ask: 'A line has an azimuth of 312°10′. What is the azimuth of the same line seen from the other end?',
          replies: ['47°50′', '227°50′', '132°10′', '492°10′'],
          right: 2,
          why: 'Subtract 180° from an azimuth over 180°: 312°10′ − 180° = 132°10′. Adding gives 492°10′, which is over 360° and would need 360° taken off too.',
        },
      },
      { pause: 'Any questions so far? Angle right versus azimuth is the part people trip on, so ask now if it is fuzzy.' },
      {
        lab: {
          title: 'Catch the entry mistake',
          at: 0,
          intro: 'Come over to the demonstration table. Ezra’s plot of a corner shot is off, and the instrument is fine. Let’s find the typo.',
          steps: [
            {
              do: 'Look at the raw data',
              see: 'The screen shows angle right 112°30′00″, SD 215.40, zenith 87°30′00″. Ezra keyed the angle into his program as 112.30. His program reads decimal degrees.',
            },
            {
              do: 'Convert what he typed',
              ask: 'The program read 112.30 as decimal degrees. What is that in degrees and minutes?',
              replies: ['112°30′', '112°18′', '112°03′'],
              right: 1,
              why: '0.30 of a degree is 0.30 × 60′ = 18′. The true angle, 112°30′, is 112.5 in decimal degrees.',
            },
            {
              do: 'Measure how far off it plots',
              ask: 'The angle is 12′ short on a 215.20 ft shot. About how far is the point from where it belongs?',
              replies: ['0.075 ft', '0.75 ft', '7.5 ft'],
              right: 1,
              why: 'One minute of angle moves a point about 0.03 ft in 100 ft. Exactly: 215.20 × tan 12′ = 0.75 ft, enough to ruin a stake.',
            },
            {
              do: 'Fix the entry and replot',
              see: 'Entering 112.5 puts the point at azimuth 57°30′: N 2615.63, E 4181.50. It lands on the stake Ezra set that morning.',
            },
            {
              do: 'Check a second known point',
              ask: 'Ezra shoots another control point. The screen agrees with its known coordinates to 0.01 ft. What does that show?',
              replies: [
                'Nothing; one point proves nothing',
                'The setup, backsight and entries all agree',
                'The setup must be thrown out',
                'The first point was wrong',
              ],
              right: 1,
              why: 'A shot onto a known point that agrees within hundredths proves the setup, the backsight and the angle entry together. Crews check in like this at the start and again through the day.',
            },
          ],
          record: 'In your own words: how can a typed angle be wrong when the instrument is right, and how do you catch it?',
          after: 'Surveyors catch typos before they become stakes. A check on a known point is your best friend.',
        },
      },
      { say: 'Now two shots to reduce by hand. Use degrees on the calculator and sketch before you compute.' },
      {
        solve: {
          title: 'Easting of a shot',
          prompt: 'The instrument is at N 2500.00, E 4000.00. The backsight azimuth is 305°00′ and the angle right to the point is 112°30′. The horizontal distance is 215.20 ft. What is the easting of the point?',
          answer: 4181.5,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'Azimuth = 305°00′ + 112°30′ = 417°30′, minus 360° = 57°30′.',
            'ΔE = 215.20 × sin 57.5° = 181.50. Add it to 4000.00.',
          ],
          solution: 'Azimuth = 305°00′ + 112°30′ − 360° = 57°30′. ΔE = 215.20 × sin 57.5° = 181.50 ft. Easting = 4000.00 + 181.50 = 4181.50 ft. (ΔN = 115.63, so the northing is 2615.63.)',
          after: 'E 4181.50. If you got something near 4115, you used cosine for the east direction.',
        },
      },
      {
        solve: {
          title: 'Elevation of a downhill target',
          prompt: 'The instrument sits on a point at 200.00 ft, with its height at 5.00 ft. A shot reads slope distance 180.00 ft and zenith 98°20′. The pole is 5.50 ft. What is the elevation at the foot of the pole?',
          answer: 173.41,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'VD = SD × cos z = 180.00 × cos 98°20′. The cosine is negative, so VD is negative.',
            'VD ≈ −26.09. Elevation = 200.00 + 5.00 − 26.09 − 5.50.',
          ],
          solution: 'z = 98°20′ = 98.333°. VD = 180.00 × cos 98.333° = −26.09 ft (the target is below). Elevation = 200.00 + 5.00 + (−26.09) − 5.50 = 173.41 ft.',
          after: 'About 26 feet downhill. A zenith over 90° always means a drop.',
        },
      },
      {
        explain: {
          ask: 'Explain the steps from a backsight azimuth, an angle right, a slope distance and a zenith angle to a point’s coordinates and elevation.',
          look: ['azimuth', 'sine', 'cosine', 'horizontal', 'height'],
          model: 'Add the angle right to the backsight azimuth for the direction. Slope distance times sine of the zenith is the horizontal distance and times cosine is the rise. Cosine of the azimuth gives north, sine gives east, and the heights fix the elevation.',
        },
      },
      { say: 'Reducing shots is not hard once you keep your signs and your degrees straight. Check in on a known point and the instrument will do the rest.' },
    ],
    recap: [
      'Azimuth to a point = backsight azimuth + angle right, less 360° if it is over 360°.',
      'A full shot: HD = SD sin z, VD = SD cos z, ΔN = HD cos az, ΔE = HD sin az, then add the instrument height and subtract the pole.',
      'Radians, decimal minutes, swapped sine and cosine, a forgotten pole and a left turn all give clean-looking wrong answers.',
      'A back azimuth is plus or minus 180°; a shot onto a known point proves the setup.',
    ],
    words: [
      { term: 'angle right', means: 'the angle turned clockwise from the backsight to the target' },
      { term: 'back azimuth', means: 'the azimuth of a line looked at from the other end: add or subtract 180°' },
      { term: 'target height', means: 'the height of the prism above the ground point' },
      { term: 'check-in', means: 'a shot on a known point to prove that a setup is right' },
    ],
    homework: {
      deed: 'Plot three objects from one spot and check one distance by tape',
      how: '1) In a yard or park, mark a spot with chalk. Call it N 1000.00, E 1000.00. 2) With a phone compass app (set to true north if it offers it, held level and away from metal) read the azimuth to three objects: a tree, a post, a bench. 3) Measure each distance with a tape or measuring wheel. 4) For each, compute ΔN = D cos(az) and ΔE = D sin(az) and write the coordinates in a table. 5) Plot the three on graph paper at 1 inch = 10 feet. 6) Measure the distance between two of the objects with a tape and compare it with the distance on your plot. Write down the difference and one reason for it.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ce201-7',
    title: 'Closing a traverse: the full table',
    minutes: 14,
    goals: [
      'Fill in a complete traverse table from azimuths and distances to coordinates',
      'Find the signs of latitude and departure by quadrant',
      'Use the direction of the misclosure to hunt a blunder before adjusting',
    ],
    steps: [
      {
        say: 'Lesson three gave you the idea of a traverse. Today you fill in the whole table, from azimuths to final coordinates, and hunt a blunder.',
        board: {
          title: 'A Traverse, Start to Finish',
          lines: [
            'Azimuth and distance for each course',
            'Latitude and departure columns',
            'Misclosure and precision',
            'Compass rule, then coordinates',
          ],
        },
      },
      { say: 'Here is a job: a four-sided lot, A to B to C to D and back to A. The azimuths are already adjusted. The distances were taped.' },
      {
        say: 'Four courses. This is how the field book lists them before you start the columns.',
        board: {
          title: 'The Field Data',
          lines: [
            'Course   Azimuth     Distance',
            'AB       53°08′      300.10',
            'BC       146°53′     274.62',
            'CD       240°15′     322.50',
            'DA       332°21′     237.12',
          ],
        },
      },
      { say: 'Compute each latitude, D cos(az), and departure, D sin(az), to two decimals. Mind the signs: north and east are plus, south and west are minus.' },
      {
        say: 'Here are the columns. Add each one. A perfect loop would sum to zero in both.',
        board: {
          title: 'Latitudes and Departures',
          lines: [
            'AB   +180.05   +240.09',
            'BC   −230.01   +150.04',
            'CD   −160.03   −279.99',
            'DA   +210.04   −110.04',
            'Sums  +0.05     +0.10    (perimeter 1,134.34)',
          ],
        },
      },
      {
        check: {
          ask: 'A course has an azimuth of 200°. Which signs do its latitude and departure carry?',
          replies: [
            'Latitude plus, departure plus',
            'Latitude minus, departure plus',
            'Latitude minus, departure minus',
            'Latitude plus, departure minus',
          ],
          right: 2,
          why: '200° is between 180° and 270°, so the line points south-west. South makes the latitude minus and west makes the departure minus.',
        },
      },
      {
        say: 'Now the misclosure and the precision, exactly as in lesson three. Round the precision down: it is the safer way to report it.',
        board: {
          title: 'Misclosure and Precision',
          lines: [
            'Linear misclosure = √(0.05² + 0.10²) = 0.1118 ft',
            'Precision = 1,134.34 ÷ 0.1118 = 10,146',
            'Report 1 : 10,100',
            'Round the ratio down, never up',
          ],
        },
      },
      { say: 'Look at the direction of the leftover too. The loop ended 0.05 ft north and 0.10 ft east of where it began. That points at about azimuth 63°.' },
      {
        say: 'When the misclosure is far too big for the work, you do not adjust it. You hunt for a blunder first, and the direction of the leftover is a clue.',
        board: {
          title: 'Hunting a Blunder',
          lines: [
            'Misclosure far too big: suspect a blunder',
            'Its direction may run parallel to one course',
            'That course’s distance (or angle) is the first suspect',
            'Re-measure it before you adjust anything',
            'A clue, not a proof',
          ],
        },
      },
      {
        check: {
          ask: 'A traverse is 0.40 ft off, all of it east-west. Only course CD, at azimuth 268°, runs nearly east-west. What first?',
          replies: [
            'Adjust it by the compass rule at once',
            'Re-measure the distance of course CD',
            'Re-measure every angle',
            'Throw the traverse out',
          ],
          right: 1,
          why: 'An east-west error that lines up with one course points at that course’s distance. Check it first. Adjusting a blunder just spreads the damage over the whole loop.',
        },
      },
      {
        say: 'Ours is small, so we adjust. The compass rule takes each correction as the misclosure times the course over the perimeter, with the sign flipped.',
        board: {
          title: 'The Compass Rule, Applied',
          lines: [
            'AB  lat −0.013 → 180.04    dep −0.026 → 240.06',
            'BC  lat −0.012 → −230.02   dep −0.024 → 150.02',
            'CD  lat −0.014 → −160.04   dep −0.028 → −280.02',
            'DA  lat −0.010 → 210.03    dep −0.021 → −110.06',
            'AB lat: −0.05 × 300.10 ÷ 1,134.34 = −0.013',
          ],
        },
      },
      { say: 'Coordinates now. A is N 5000.00, E 5000.00. Add AB and B is N 5180.04, E 5240.06. Add BC and C is N 4950.02, E 5390.08.' },
      { say: 'Keep going to D and back to A. You should land within a hundredth of where you began. If not, the arithmetic is wrong, so go back to the columns.' },
      { pause: 'Any questions so far? The signs are where most mistakes hide, so ask now if the quadrants are not clear.' },
      { say: 'Two on your own: one course to compute, and one correction from the compass rule.' },
      {
        solve: {
          title: 'Latitude of a course',
          prompt: 'A course has azimuth 132°15′ and distance 250.00 ft. What is its latitude? Give the signed value, so a south latitude is negative.',
          answer: -168.09,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'Latitude = D × cos(azimuth) = 250.00 × cos 132°15′. 132°15′ = 132.25°.',
            'cos 132.25° is negative, about −0.6724. Multiply by 250.00.',
          ],
          solution: 'Latitude = 250.00 × cos 132.25° = 250.00 × (−0.67237) = −168.09 ft. The line points south-east, so the latitude is negative and the departure is positive (+185.05).',
          after: 'Minus 168.09, a southward run. The departure is +185.05, eastward.',
        },
      },
      {
        solve: {
          title: 'A compass-rule correction',
          prompt: 'A traverse has ΣLat = +0.14 ft and a perimeter of 1,400 ft. A course is 350 ft long. By the compass rule, how much is subtracted from that course’s latitude?',
          answer: 0.035,
          tolerance: 0.002,
          unit: 'ft',
          hints: [
            'Correction = misclosure × (course ÷ perimeter), with the opposite sign.',
            'That is 0.14 × (350 ÷ 1,400) = 0.14 × 0.25.',
          ],
          solution: 'Correction = 0.14 × (350 ÷ 1,400) = 0.14 × 0.25 = 0.035 ft. The sum was plus, so the correction is minus: this course’s latitude gets 0.035 ft taken off.',
          after: 'A quarter of the perimeter takes a quarter of the correction.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps of a traverse, from field data to final coordinates, in order.',
          example: 'Compute latitude and departure for each course, sum them, find the misclosure and precision, look for a blunder if it is big, adjust by the compass rule, then add up the coordinates.',
        },
      },
      { say: 'A traverse table is long, but every step is something you already know. The care you take with signs is what makes the loop close.' },
    ],
    recap: [
      'Latitude is D cos(az), departure is D sin(az); the quadrant of the azimuth sets the signs.',
      'Linear misclosure is √(ΣLat² + ΣDep²), and precision is the perimeter over it, rounded down.',
      'A misclosure far too big, with a direction lined up on one course, points at a blunder in that course: re-measure first.',
      'A small misclosure is adjusted by the compass rule, then coordinates are added around the loop and must close within rounding.',
    ],
    words: [
      { term: 'course', means: 'one measured line of a traverse, with its azimuth and distance' },
      { term: 'blunder', means: 'a large mistake, such as a misread distance, as opposed to small random error' },
      { term: 'adjusted azimuth', means: 'a direction corrected for angle closure' },
      { term: 'closure check', means: 'adding the new coordinates around the loop to see that they land on the start' },
    ],
    homework: {
      deed: 'Build a traverse spreadsheet and test it on today’s four courses',
      how: '1) Open Excel or Google Sheets. 2) Make columns: Course, Azimuth (decimal degrees), Distance, Latitude, Departure. 3) Enter today’s four courses, with the azimuths as decimals (53°08′ is 53.1333). 4) Latitude: =C2*COS(RADIANS(B2)). Departure: =C2*SIN(RADIANS(B2)). 5) Add a sum row, then the linear misclosure with =SQRT(SUM(lat)^2+SUM(dep)^2) and the precision as perimeter ÷ misclosure. 6) You should get about 0.112 ft and about 1 : 10,100. Save the file, and add one new course set of your own to test it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ce201-8',
    title: 'Area, inverse and stakeout: a practice set',
    minutes: 13,
    goals: [
      'Find a lot’s area by the coordinate method',
      'Compute the angle to turn for a stakeout from coordinates',
      'Check in on a known point and decide whether a setup can be trusted',
    ],
    steps: [
      {
        say: 'Last practice lesson. With coordinates in hand you can find an area, a distance and a direction between any points, and then stake them.',
        board: {
          title: 'Coordinates Do the Work',
          lines: [
            'Area from corner coordinates',
            'The inverse: distance and azimuth between two points',
            'The angle to turn for a stakeout',
            'Checking in before you stake',
          ],
        },
      },
      { say: 'Area first. Lots are rarely rectangles, but corner coordinates give any polygon’s area by cross-multiplying. It is called the coordinate method.' },
      {
        say: 'List the corners in order around the lot, either direction. For each pair, take N times the next E, minus the next N times E. Add them up and halve.',
        board: {
          title: 'Area by Coordinates',
          lines: [
            'A (0, 0)   B (0, 180)   C (90, 230)   D (140, 60)   (N, E)',
            'A→B 0    B→C −16,200    C→D −26,800    D→A 0',
            'Sum = −43,000. Half, ignoring the sign: 21,500 sq ft',
            '21,500 ÷ 43,560 = 0.49 acre',
            'Corners in order around the edge, either direction',
          ],
        },
      },
      { say: 'Subtracting one corner’s values from all of them, as here, keeps the numbers small. The area comes out the same.' },
      { say: 'Check it against a sketch. The lot fits in a box 140 by 230, which is 32,200 square feet, so 21,500 is believable. 2,150 would not be.' },
      {
        check: {
          ask: 'A triangle has corners (N, E) of (0, 0), (0, 60) and (40, 0). What is its area by the coordinate method?',
          replies: ['2,400 sq ft', '100 sq ft', '1,200 sq ft', '4,800 sq ft'],
          right: 2,
          why: 'The cross sum is −2,400, and the area is half its size: 1,200 sq ft. Forgetting the half is the usual slip. Check: ½ × 60 × 40 = 1,200.',
        },
      },
      {
        say: 'Now stakeout. From station A you want the distance and direction to a stake, and then the angle to turn from the backsight.',
        board: {
          title: 'Stakeout From A',
          lines: [
            'A = N 1000.00, E 1000.00.  Backsight azimuth 90°00′',
            'Stake P = N 1200.00, E 1350.00',
            'ΔN = 200.00, ΔE = 350.00',
            'Distance = √(200² + 350²) = 403.11 ft',
            'Azimuth to P = tan⁻¹(350 ÷ 200) = 60°15′',
          ],
        },
      },
      { say: 'The crew needs an angle to turn, not an azimuth. Angle right = azimuth to the stake minus azimuth to the backsight, plus 360° if negative.' },
      { say: '60°15′ minus 90°00′ is −29°45′. Add 360° and you get 330°15′. Turning right 330°15′ is the same as turning left 29°45′. Both land on the line.' },
      {
        check: {
          ask: 'At A (N 500, E 500) the backsight is due south, azimuth 180°. A stake is due east of A, azimuth 90°. What is the angle right?',
          replies: ['90°00′', '180°00′', '−90°00′', '270°00′'],
          right: 3,
          why: '90° − 180° = −90°. Add 360° and the angle right is 270°. Turning 270° right equals turning 90° left, the short way round.',
        },
      },
      { say: 'Before staking anything, check in. Shoot a second known point. If it is off by more than your tolerance, find out why before you set a stake.' },
      {
        say: 'What counts as close enough depends on the work. The plans and the contract set the tolerance, but here is the usual range.',
        board: {
          title: 'Checking In, and Tolerances',
          lines: [
            'Shoot a known point before you stake anything',
            'Building corners: a hundredth or two of a foot',
            'Rough grade and fence posts: a few tenths',
            'The plans and contract set the real tolerance',
            'Out of tolerance? Stop and find out why',
          ],
        },
      },
      { pause: 'Any questions so far? The angle to turn is the step crews get wrong most, so ask now if the plus-360 part is unclear.' },
      {
        lab: {
          title: 'Check in before you stake',
          at: 2,
          intro: 'Come over to the survey line. Ezra has a stake list for a small building and the total station set up. First, he checks in.',
          steps: [
            {
              do: 'Set up and sight the backsight',
              see: 'Ezra levels over station A (N 1000.00, E 1000.00), enters its coordinates and sights station B at N 1000.00, E 1500.00. The screen sets the azimuth to B at 90°00′00″.',
            },
            {
              do: 'Shoot a second control point',
              ask: 'Control point C should read N 1100.00, E 1000.00. The screen reads N 1100.04, E 1000.01. The job allows 0.02 ft. What now?',
              replies: [
                'Stake anyway; 0.04 is small',
                'Stop and recheck the setup, backsight and entries',
                'Subtract 0.04 from every stake',
                'Move control point C',
              ],
              right: 1,
              why: 'Out of tolerance means something is wrong: a bump, a bad backsight, a wrong coordinate. Never stake from a setup that fails its check, and never fudge stakes to make up for it.',
            },
            {
              do: 'Find the cause',
              see: 'One tripod leg has slipped on the slab and the bubble is off. Ezra relevels and sights B again.',
            },
            {
              do: 'Check in again',
              see: 'Now point C reads N 1100.00, E 1000.01. That is within 0.02 ft, so the setup is good.',
            },
            {
              do: 'Get the turn for stake P',
              ask: 'Stake P is at N 1240.00, E 1180.00, 300.00 ft away, azimuth 36°52′. The backsight azimuth is 90°00′. What angle does he turn right?',
              replies: ['36°52′', '306°52′', '53°08′'],
              right: 1,
              why: 'Angle right = 36°52′ − 90°00′ = −53°08′. Add 360° and you get 306°52′. Turning left 53°08′ is the same.',
            },
            {
              do: 'Set the stake and check it',
              see: 'With zero angle and zero distance on the display, Ezra drives the hub, then measures to the last stake he set. The plan says 120.00 ft, and he reads 120.01 ft.',
            },
          ],
          record: 'In your own words: what is a check-in, and what do you do when it fails?',
          after: 'A stake set from a setup that was never checked is a guess. A check-in costs a minute and saves a day.',
        },
      },
      { say: 'Two on your own. First an area, then the angle to turn.' },
      {
        solve: {
          title: 'Area by coordinates',
          prompt: 'A lot has corners at (N, E) A (0, 0), B (0, 120), C (80, 150) and D (100, 20). Use the coordinate method. What is its area in square feet?',
          answer: 11500,
          tolerance: 1,
          unit: 'sq ft',
          hints: [
            'Cross products, going around: A→B 0, B→C 0×150 − 80×120, C→D 80×20 − 100×150, D→A 0.',
            'B→C = −9,600 and C→D = 1,600 − 15,000 = −13,400. The sum is −23,000. Halve it.',
          ],
          solution: 'A→B: 0×120 − 0×0 = 0. B→C: 0×150 − 80×120 = −9,600. C→D: 80×20 − 100×150 = −13,400. D→A: 100×0 − 0×20 = 0. Sum = −23,000. Area = 23,000 ÷ 2 = 11,500 sq ft.',
          after: '11,500 square feet, about a quarter of an acre.',
        },
      },
      {
        solve: {
          title: 'The angle to turn',
          prompt: 'The instrument is at A (N 2000.00, E 3000.00), and the backsight is due south, azimuth 180°00′. A stake goes at P (N 2150.00, E 3200.00). What angle right, in decimal degrees, does the crew turn from the backsight?',
          answer: 233.13,
          tolerance: 0.02,
          unit: 'degrees',
          accept: ['233°08′'],
          hints: [
            'ΔN = 150.00 and ΔE = 200.00. Azimuth to P = tan⁻¹(200 ÷ 150) = 53.13°.',
            'Angle right = 53.13° − 180° = −126.87°. Add 360°.',
          ],
          solution: 'Azimuth to P = tan⁻¹(200 ÷ 150) = 53.13° (the distance is 250.00 ft). Angle right = 53.13° − 180° = −126.87°; add 360° and it is 233.13°, or 233°08′.',
          after: '233.13°, the long way round to the right. The short way would be 126.87° left.',
        },
      },
      {
        explain: {
          ask: 'Explain how you get from a stake’s coordinates to the angle the crew should turn and the distance they should measure.',
          look: ['inverse', 'azimuth', 'backsight', 'distance', 'angle'],
          model: 'Subtract the instrument’s coordinates from the stake’s to get ΔN and ΔE. The distance is the square root of their squares, and the azimuth is the angle whose tangent is ΔE over ΔN. The angle right is that azimuth minus the backsight azimuth, plus 360° if it is negative.',
        },
      },
      { say: 'You have the whole toolkit now: heights, angles, loops, area and stakes. Next we see how people use it for pay.' },
    ],
    recap: [
      'Area by coordinates: cross-multiply around the corners, add, halve, and check against a sketch.',
      'The inverse gives distance √(ΔN² + ΔE²) and azimuth tan⁻¹(ΔE ÷ ΔN), read by quadrant.',
      'Angle right = azimuth to the stake − azimuth to the backsight, plus 360° if negative.',
      'Check in on a known point before staking; if it is out of tolerance, find the cause and never fudge the stakes.',
    ],
    words: [
      { term: 'coordinate method', means: 'finding a polygon’s area by cross-multiplying its corner coordinates' },
      { term: 'inverse', means: 'computing the distance and azimuth between two points from their coordinates' },
      { term: 'tolerance', means: 'the most a measurement may differ from the plan and still be accepted' },
      { term: 'control point', means: 'a point with known coordinates that a survey is tied to' },
    ],
    homework: {
      deed: 'Find a room’s area two ways: by coordinates and by rectangles',
      how: '1) Choose an L-shaped or irregular room, a patio or a yard bed. 2) With a tape, measure every wall, and sketch it on graph paper. Choose a room with square corners, so each corner’s position follows from the wall lengths. 3) Call one corner (0, 0) and give each other corner (N, E) coordinates from your sketch, with N up the page and E to the right. 4) Compute the area with the coordinate method. 5) Split the same shape into rectangles and triangles and add their areas. 6) The two should agree. If they differ, find out which measurement or product was off, and write it down.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ce201-9',
    title: 'A topographic survey for a client',
    minutes: 13,
    goals: [
      'Plan a topographic survey from a client’s request',
      'Shoot and code the points that actually describe the ground',
      'Interpolate a contour and deliver the map with its limits stated',
    ],
    steps: [
      {
        say: 'Maria wants a garage behind her house. Her architect emails the survey office: “Need a topo of the back yard, one-foot contours.” That is your job.',
        board: {
          title: 'On the Job: A Topographic Survey',
          lines: [
            'A topo shows the shape of the ground and what is on it',
            'Contours, buildings, trees, fences, drives, visible utilities',
            'Scope first, then control, then the shots',
            'It ends with a map and an email',
          ],
        },
      },
      { say: 'Before anyone goes out, the office pins down the scope: how much area, what contour interval, which features, what the map is for, and when it is due.' },
      { say: 'The purpose matters. A map for a garage permit needs the ground near the building good to a tenth of a foot. A rough garden plan can be looser.' },
      {
        say: 'Field work starts at control: points with known coordinates and elevations. The crew sets up on one, checks into a second, and then goes to work.',
        board: {
          title: 'The Crew’s Day',
          lines: [
            'Set up on control and check into a second point',
            'Shoot the house corners and the slab',
            'Shoot the ground where its slope changes',
            'Shoot trees, fences, drives, hydrants and manholes',
            'Check into control again before leaving',
          ],
        },
      },
      { say: 'Shoot the ground at its changes, not evenly. A flat lawn needs a few points. Where it breaks from flat to slope, the top and the toe need many.' },
      {
        check: {
          ask: 'Maria’s yard is flat, then drops in a bank to a ditch. Where should the crew put most of its shots?',
          replies: [
            'Evenly, one every 10 ft across the lawn',
            'At the top and the toe of the bank, and along the ditch',
            'Only at the four corners of the lot',
            'Along the fence, where it is easy to walk',
          ],
          right: 1,
          why: 'Contours are drawn between points, so the points must sit where the ground changes. Shots along the top, the toe and the ditch capture the shape; more on flat grass add nothing.',
        },
      },
      { say: 'The crew also shoots what stands on the ground: house corners, the drive’s edge, tree trunks with size and kind, fences, hydrants and manhole rims.' },
      { say: 'A topo cannot show what is underground. Before anyone drives a stake or digs, the office calls 811, the national number that gets buried lines marked.' },
      {
        say: 'Each shot is saved as one line in a point file: point number, northing, easting, elevation and a short description. Crews call it PNEZD.',
        board: {
          title: 'The Point File (P, N, E, Z, D)',
          lines: [
            '12, 5231.40, 4880.10, 101.22, SPOT',
            '13, 5240.05, 4902.66, 99.80, TOE',
            '14, 5251.12, 4890.31, 103.41, TOP',
            '15, 5262.90, 4870.00, 102.15, TREE OAK 14',
            'The code in D tells the office what each point is',
          ],
        },
      },
      { say: 'Back at the office, a CAD program such as Civil 3D reads the file, joins the points into a net of triangles and draws contours by interpolation.' },
      {
        say: 'Interpolation is proportion. If the ground rises evenly between two points, a contour crosses at the matching fraction of the distance.',
        board: {
          title: 'Contours by Interpolation',
          lines: [
            'A = 100.50 and B = 103.70, 80.00 ft apart on a slope',
            'Rise from A to B = 3.20 ft',
            '101 contour: (101 − 100.50) ÷ 3.20 × 80 = 12.5 ft from A',
            '102 contour: 1.50 ÷ 3.20 × 80 = 37.5 ft from A',
            '103 contour: 2.50 ÷ 3.20 × 80 = 62.5 ft from A',
          ],
        },
      },
      { say: 'Software does this for thousands of points. You still check it: a contour that bulges where the ground does not, or crosses a wall, means a bad point.' },
      {
        check: {
          ask: 'On Maria’s map the one-foot contours are 4 ft apart in one spot and 20 ft apart in another. Where is the ground steeper?',
          replies: [
            'Where they are 20 ft apart',
            'Where they are 4 ft apart',
            'They are equally steep',
            'You cannot tell without the elevations',
          ],
          right: 1,
          why: 'One foot of rise in 4 ft of distance is a 25 percent slope. One foot in 20 ft is 5 percent. Contours that crowd together mean steep ground.',
        },
      },
      {
        say: 'Every topo sheet must say how it was made and what it leaves out. A reader six years from now will rely on those words.',
        board: {
          title: 'What the Sheet Must Say',
          lines: [
            'North arrow, scale and contour interval',
            'Datum and benchmark: “NAVD 88, BM nail in pole, 98.40”',
            'Date of the field work and who did it',
            'What is not shown: “underground utilities not located”',
            'Surveyor’s name, license number and seal where required',
          ],
        },
      },
      { say: 'Ethics: the map says what you measured and nothing more. If a hedge hid the back corner, say so. Where law requires, a licensed surveyor signs it.' },
      { say: 'Then you send it with a short email: what is attached, the datum, what the map does not show, and who to call with questions. Plain words.' },
      { pause: 'Any questions so far? Point codes and interpolation are the two ideas to be sure of before the lab.' },
      {
        lab: {
          title: 'Shoot a topo, point by point',
          at: 2,
          intro: 'Come over to the survey line. Ezra is surveying Maria’s back yard today, and the total station is already set up on control.',
          steps: [
            {
              do: 'Check into the second control point',
              see: 'Control point 2 reads within 0.01 ft of its known coordinates. Ezra says, “Good, we can start.”',
            },
            {
              do: 'Shoot the house corner and the slab',
              see: 'The prism goes on each corner of the house’s back wall and on the old concrete slab. Each shot is stored with a code: BLDG, then SLAB.',
            },
            {
              do: 'Choose the shots on the slope',
              ask: 'The yard is flat for 30 ft, then falls in a steep bank. Where does Ezra shoot extra points?',
              replies: ['Along the whole flat part', 'At the top of the bank and at its toe', 'Only at the bottom of the bank'],
              right: 1,
              why: 'The top and the toe are the changes in slope. Contours are drawn between points, so those are the shots that capture the bank’s shape.',
            },
            {
              do: 'Read a stored point',
              ask: 'The file shows “14, 5251.12, 4890.31, 103.41, TOP.” What is 103.41?',
              replies: ['The point number', 'The elevation of the point', 'The distance from the instrument'],
              right: 1,
              why: 'The columns are point number, northing, easting, elevation, description. So 103.41 is the elevation, and TOP says it is the top of the bank.',
            },
            {
              do: 'Check into control again before leaving',
              see: 'Ezra shoots control point 2 once more and it still agrees within 0.01 ft. Had it moved, the day’s shots would be suspect and he would redo them.',
            },
          ],
          record: 'In your own words: where do you put shots on a slope, and why check control at the end?',
          after: 'That is a day in the field. The map is only as good as the points you chose and the control you proved.',
        },
      },
      { say: 'One interpolation to do yourself, as the software would.' },
      {
        solve: {
          title: 'Where the contour crosses',
          prompt: 'Point A is at 98.20 ft and point B is at 101.80 ft, 90.00 ft apart, on ground that rises evenly. How many feet from A does the 99 ft contour cross the line?',
          answer: 20,
          tolerance: 0.1,
          unit: 'ft from A',
          hints: [
            'The rise from A to B is 101.80 − 98.20 = 3.60 ft. The contour is 99.00 − 98.20 = 0.80 ft above A.',
            'Fraction of the way = 0.80 ÷ 3.60. Multiply that by 90.00 ft.',
          ],
          solution: 'Rise A to B = 3.60 ft. The 99 ft contour is 0.80 ft above A. Distance = (0.80 ÷ 3.60) × 90.00 = 20.0 ft from A.',
          after: '20 feet from A. The 100 ft contour would cross at 45 ft, and 101 at 70 ft.',
        },
      },
      {
        explain: {
          ask: 'Explain to Maria, in plain words, what the contour lines on her map tell her about her yard.',
          look: ['contour', 'elevation', 'steep', 'close', 'slope'],
          model: 'Each line joins points at the same height, one foot apart in height. Where the lines are close together the ground is steep, and where they are far apart it is gentle, so water will run across the lines downhill.',
        },
      },
      { say: 'A topo is how a design starts: before anyone draws a garage, they need to know what the ground is doing.' },
    ],
    recap: [
      'A topo job begins with the scope and purpose, then control, then shots placed where the ground changes.',
      'Each shot is a coded line in a point file (P, N, E, Z, D); software joins them and draws contours by interpolation.',
      'Contours close together mean steep ground; a contour crosses at the same fraction of the distance as its height is of the rise.',
      'The sheet states its datum, date and limits; call 811 before digging; a licensed surveyor signs where law requires.',
    ],
    words: [
      { term: 'topographic survey', means: 'a survey that maps the shape of the ground and the features on it; a topo' },
      { term: 'contour', means: 'a line joining points of equal elevation' },
      { term: 'contour interval', means: 'the height difference between neighboring contour lines' },
      { term: 'point file', means: 'a list of surveyed points, each with number, coordinates, elevation and a code' },
      { term: 'control', means: 'points of known position and elevation that a survey is tied to' },
      { term: '811', means: 'the call-before-you-dig number that gets underground utilities marked' },
    ],
    homework: {
      deed: 'Read your own neighborhood’s contours on a USGS topographic map',
      how: '1) Open USGS TopoView and find your home. 2) Find the contour interval in the map’s margin. 3) Pick two points: your house and the nearest low spot, such as a creek or road. 4) Count the contour lines between them and multiply by the interval to get the rise, then use the scale bar to measure the distance. 5) Compute the slope as rise ÷ run × 100 in percent. 6) Save a screenshot with those numbers written on it.',
      link: 'https://ngmdb.usgs.gov/topoview/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ce201-10',
    title: 'A boundary survey and the fence dispute',
    minutes: 13,
    goals: [
      'Follow the steps of a boundary survey from records to a sealed plat',
      'Say what a surveyor reports and what only a lawyer or a court decides',
      'Explain a finding to a client in plain words without giving legal advice',
    ],
    steps: [
      {
        say: 'Daniel wants a fence on his east line. His neighbor Priya says the old fence is the line. Daniel hires a surveyor, and you are on the crew.',
        board: {
          title: 'A Boundary Survey',
          lines: [
            'Research the records first',
            'Search the ground for monuments',
            'Measure and compute',
            'Set or note the corners and prepare a plat',
            'Tell the client what was found',
          ],
        },
      },
      { say: 'Step one is at a desk. The office pulls Daniel’s deed, the neighbors’ deeds, the recorded plat, and a title commitment if there is one.' },
      { say: 'These come from the county recorder, often online. Read each deed’s calls, sketch them, and see where the descriptions overlap or leave a gap.' },
      {
        say: 'Then the field search. The crew hunts for monuments with a metal detector and a probe, in the places the records say they should be.',
        board: {
          title: 'What the Crew Looks For',
          lines: [
            'Iron rod or pipe at each corner',
            'A cap stamped with a license number',
            'Old stones, concrete monuments, fence corners',
            'A rod a hundredth or two off the record: found, in agreement',
            'A rod most of a foot off: stop and investigate',
          ],
        },
      },
      { say: 'Never pull or move a monument you find in place. It is evidence. If construction will destroy one, a licensed surveyor references and resets it.' },
      { say: 'Then the computing. You tie the found monuments together and compare with the record. Old bearings may be turned a little; the plat says so.' },
      {
        check: {
          ask: 'The crew finds an undisturbed original iron rod 0.03 ft from where the record puts the corner. What does the plat say?',
          replies: [
            'Rod set at the record position',
            'Rod found and held, in good agreement with the record',
            'Rod pulled and replaced at the record spot',
            'Corner unreliable; the rod is ignored',
          ],
          right: 1,
          why: 'A found, undisturbed monument that agrees within a few hundredths is the corner. It is held, described on the plat as found, and not moved to fit the numbers.',
        },
      },
      {
        say: 'The product is a sealed plat. It is a drawing, but every item on it is something the surveyor stands behind.',
        board: {
          title: 'The Sealed Plat',
          lines: [
            'Boundary lines with bearings and distances',
            'Monuments found and set, each described',
            'Fences, buildings and things near the lines',
            'Basis of bearings, scale, north arrow, date',
            'Surveyor’s name, license number, signature, seal',
          ],
        },
      },
      { say: 'In the field, Daniel’s east line runs north and south. The old fence stands 1.85 ft inside that line, on Daniel’s side, along 120 feet.' },
      {
        say: 'That is a finding. The plat shows it. What it means for who owns the strip is a different question, and the surveyor does not decide it.',
        board: {
          title: 'Who Decides What',
          lines: [
            'Surveyor: where the lines are, from the evidence',
            'Surveyor reports: fences, buildings, overlaps',
            'Lawyer: what rights each owner has',
            'Court: who owns it, when owners disagree',
            'Rules about long use of land vary by state',
          ],
        },
      },
      { say: 'Some states give rights to a person who has openly used land for many years. That is law, not measurement. Say so, and send the client to an attorney.' },
      {
        check: {
          ask: 'Daniel asks you: “So the strip is mine, right?” What do you say?',
          replies: [
            'Yes, the plat proves you own it and Priya must move the fence',
            'The plat shows your line; what it means for the fence is for an attorney',
            'No, a fence that old always wins',
            'It is half yours, by custom',
          ],
          right: 1,
          why: 'You report the evidence and where the line is. What rights follow from a fence, and from state law, is for an attorney or a court. Promising a result steps outside the work.',
        },
      },
      { say: 'Ethics: you report the same evidence whichever neighbor asks. You never shade a finding for the client who pays. A license is a promise to the public.' },
      { say: 'Only a licensed land surveyor may sign and seal a boundary survey. A crew member does not. Check your state’s licensing board for the exact rules.' },
      { say: 'The last job is the message. State what was found, where and how far, what the plat shows, and what you cannot say. Stay calm; neighbors read these.' },
      { pause: 'Any questions so far? What the surveyor decides and what a court decides is the most important line to understand in this lesson.' },
      { say: 'First the measurement: how much of Daniel’s land lies on the far side of the old fence?' },
      {
        solve: {
          title: 'The strip behind the fence',
          prompt: 'The old fence lies 1.85 ft inside Daniel’s east line, parallel to it, for 120.00 ft. How many square feet of Daniel’s land lie between the fence and the line?',
          answer: 222,
          tolerance: 0.5,
          unit: 'sq ft',
          hints: [
            'The strip is a long thin rectangle: 1.85 ft wide and 120.00 ft long.',
            'Area = 1.85 × 120.00.',
          ],
          solution: 'The strip is a rectangle 1.85 ft by 120.00 ft. Area = 1.85 × 120.00 = 222 sq ft. That is about 0.005 acre.',
          after: '222 square feet. A thin strip, but small strips are exactly what neighbors argue about.',
        },
      },
      { say: 'Now the message. Write the email to Daniel the way the surveyor would send it: plain, calm and complete.' },
      {
        code: {
          title: 'A calm note to the client',
          kind: 'write',
          prompt: 'Write a short email to Daniel, 60 to 140 words. Say the plat is attached, give the 1.85 ft finding, and say what it means for the fence is a question for an attorney. Do not tell him he owns the strip.',
          starter: 'Hi Daniel, the fence is on your land, so you own it. Move it.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Gives the 1.85 ft distance', uses: '1\\.85' },
            { name: 'Mentions the plat', uses: 'plat', flags: 'i' },
            { name: 'Points him to an attorney or lawyer', uses: 'attorney|lawyer', flags: 'i' },
            { name: 'Does not promise he owns the strip', lacks: '\\b(you|it) (definitely |clearly |legally )?owns?\\b|belongs to you', flags: 'i' },
          ],
          hints: [
            'Start with what is attached, then the finding with its number: the fence stands 1.85 ft inside his line.',
            'End with the next step: the legal meaning is for an attorney, and you are glad to answer questions about the measurements.',
          ],
          solution: 'Hi Daniel, the survey is finished and the plat is attached. We found original iron rods at the corners of your lot, and they agree with the record. Your east line runs 1.85 feet east of the old fence along its full 120 feet, so the fence stands on your side of the line. The plat shows both the fence and the line. What that means for the fence is a legal question, and it depends on your state, so I suggest you talk with an attorney before you act. Call me if you want us to walk the line with you.',
          review: 'Is it calm and plain, does it state the finding and its number, say the plat is attached, and leave the legal meaning to an attorney without promising ownership?',
          after: 'That is the note a client can act on: facts first, and the limits of your work stated honestly.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps of a boundary survey, and the line between what a surveyor decides and what a court decides.',
          example: 'Research records, search for monuments, measure, compute and make a plat. The surveyor finds and reports where the lines are; a lawyer or court decides who has rights to land.',
        },
      },
      { say: 'Boundary work is part measurement and part restraint. You report what is true, and you do not claim what you cannot know.' },
    ],
    recap: [
      'A boundary survey runs from records research to a field search for monuments, measurement, computation and a sealed plat.',
      'A found, undisturbed monument that agrees with the record is held, never moved to fit the numbers.',
      'The surveyor reports where the lines are and what stands near them; what rights follow is for an attorney or a court.',
      'Only a licensed land surveyor signs and seals a boundary survey, and a message to a client states facts and limits plainly.',
    ],
    words: [
      { term: 'plat', means: 'a scaled drawing of a parcel’s boundaries, monuments and nearby features, signed and sealed' },
      { term: 'title commitment', means: 'a title company’s report on who owns a parcel and what claims are recorded against it' },
      { term: 'basis of bearings', means: 'the line whose direction a survey’s bearings are measured from' },
      { term: 'encroachment', means: 'something, such as a fence, that stands over a property line' },
      { term: 'seal', means: 'a licensed professional’s stamp on a drawing, showing they stand behind it' },
    ],
    homework: {
      deed: 'Do the records research a surveyor’s office does for one lot',
      how: '1) Open your county assessor’s or recorder’s website. Many show the legal description, a recorded plat and a parcel map for free. 2) For your home or a lot you know, copy the legal description and its deed or plat reference (book and page, or document number). 3) From the parcel map, list the owners of the neighbors on each side. 4) Note the plat name and its recording date. 5) Write one paragraph on what you would look for on the ground to check the lines. If your county does not put these online, write down what is missing and where you would go to get it.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ce201-11',
    title: 'Construction layout: stakes the crew can use',
    minutes: 13,
    goals: [
      'Lay out a building from control with offsets and a diagonal check',
      'Compute a cut or fill from a grade rod',
      'Mark stakes so a crew can read them and report what was set',
    ],
    steps: [
      {
        say: 'Hannah is the superintendent on a garage job. She texts the survey office: “Need building corners, offsets and grade stakes for the pad by Monday.”',
        board: {
          title: 'Construction Layout',
          lines: [
            'The plans say what; the survey says where',
            'Corners and offsets for the foundation',
            'Grade stakes: cut or fill to finished grade',
            'Mark, check, and tell the superintendent',
          ],
        },
      },
      { say: 'First read the site plan and the foundation plan. The site plan gives corner coordinates or ties; the foundation plan gives sizes and floor elevation.' },
      { say: 'Then you check the control against the plan: shoot both control points and the benchmark. Never stake from control you have not checked.' },
      {
        say: 'Corners first. Set the four corner hubs with the stakeout you learned, then check the shape by measuring the sides and both diagonals.',
        board: {
          title: 'Is It Square?',
          lines: [
            'Garage: 28.00 ft by 45.00 ft',
            'Diagonal = √(28² + 45²) = √2,809 = 53.00 ft',
            'Both diagonals must measure 53.00',
            'Equal diagonals, correct sides: it is square',
            'Out of tolerance? Find the bad corner',
          ],
        },
      },
      { say: 'Two equal diagonals and the right sides prove a rectangle. It is the oldest check in construction, and it needs no instrument but a tape.' },
      { say: 'The excavator digs the corner hubs out, so set offset stakes about 10 ft outside, each marked with its distance. Batter boards hold string there.' },
      {
        say: 'Grade stakes tell the operator how far to dig or fill. The method is lesson one’s: shoot the benchmark, find the HI, compare each stake to the design.',
        board: {
          title: 'Cut and Fill',
          lines: [
            'BM 99.20, BS 5.00: HI = 104.20',
            'Design pad grade 100.00: grade rod = 104.20 − 100.00 = 4.20',
            'Rod on ground reads 3.35: ground 100.85, CUT 0.85',
            'Rod on ground reads 4.60: ground 99.60, FILL 0.40',
            'Smaller reading than the grade rod: ground too high',
          ],
        },
      },
      { say: 'Cut means dig down: the ground is above design. Fill means build up: the ground is below. A smaller reading than the grade rod means a cut.' },
      {
        check: {
          ask: 'The HI is 110.00 ft, the design grade is 106.50 ft, and the rod on the ground reads 4.20. Cut or fill?',
          replies: ['Cut 0.70 ft', 'Fill 0.70 ft', 'Cut 3.50 ft', 'Fill 3.50 ft'],
          right: 1,
          why: 'Grade rod = 110.00 − 106.50 = 3.50. The reading, 4.20, is bigger, so the ground is lower than design: 105.80 against 106.50. Fill 0.70 ft.',
        },
      },
      {
        say: 'Mark each stake so a tired operator can read it at a glance: the point, C or F, the amount, the offset and the date. Write large and clear.',
        board: {
          title: 'Reading a Grade Stake',
          lines: [
            'GARAGE PAD   PT 7',
            'C 0.55    cut: dig down 0.55 ft',
            'F 0.60    fill: build up 0.60 ft',
            'Offset 10 ft east of the stake line',
            'Date and your initials; keep your own list',
          ],
        },
      },
      { say: 'Safety: call 811 before driving stakes. Wear a vest and hard hat. Stay out of the swing of equipment, and catch the operator’s eye before you cross.' },
      { say: 'Then you tell Hannah what you set: what was staked, from which sheet, which control, your checks, and any problem you found in the plans.' },
      { say: 'If one plan dimension disagrees with another sheet, do not guess. Write it up as an RFI, a request for information, to the architect or engineer.' },
      {
        check: {
          ask: 'The foundation plan says the garage is 28 ft by 45 ft. The site plan’s corner coordinates make it 28 ft by 46 ft. What does the crew chief do?',
          replies: [
            'Stake 45 ft and say nothing',
            'Stake the average, 45.5 ft',
            'Hold that corner and send an RFI to the designer',
            'Stake 46 ft, since the site plan comes second',
          ],
          right: 2,
          why: 'Two plan sheets disagree, so someone must decide, and it is the designer. Staking either number silently could put a foundation in the wrong place. Ask in writing and keep a copy.',
        },
      },
      { pause: 'Any questions so far? Cut versus fill is the thing people flip under pressure, so ask now if the rule is not solid.' },
      {
        lab: {
          title: 'Setting grade stakes',
          at: 2,
          intro: 'Come over to the survey line. Ezra is setting grade stakes for the garage pad. The level is up and the notebook is open.',
          steps: [
            {
              do: 'Shoot the benchmark',
              see: 'The benchmark is a nail in a pole at 97.80 ft. The backsight rod reads 6.40, so the HI is 104.20 ft. The design grade for the pad is 101.50 ft.',
            },
            {
              do: 'Find the grade rod',
              ask: 'What rod reading means the ground is exactly at the 101.50 ft design grade?',
              replies: ['2.70', '6.40', '101.50'],
              right: 0,
              why: 'Grade rod = HI − design grade = 104.20 − 101.50 = 2.70 ft. A reading of 2.70 on the ground means the ground is exactly at grade.',
            },
            {
              do: 'Read stake 1',
              ask: 'The rod on the ground at stake 1 reads 2.15. Cut or fill?',
              replies: ['Cut 0.55', 'Fill 0.55', 'Cut 2.15'],
              right: 0,
              why: '2.15 is smaller than the grade rod, 2.70, so the ground is higher than design: 104.20 − 2.15 = 102.05. Cut 0.55 ft.',
            },
            {
              do: 'Read stake 2',
              ask: 'The rod on the ground at stake 2 reads 3.30. Cut or fill?',
              replies: ['Cut 0.60', 'Fill 0.60', 'Fill 3.30'],
              right: 1,
              why: '3.30 is bigger than 2.70, so the ground is lower than design: 104.20 − 3.30 = 100.90. Fill 0.60 ft.',
            },
            {
              do: 'Mark the stakes',
              see: 'Ezra writes on a lath: “PT 1, C 0.55, 10 ft W,” with the date and his initials. Stake 2 says F 0.60. He lists both in the notebook.',
            },
            {
              do: 'Check the benchmark again',
              see: 'He shoots the benchmark again and reads 6.40. The instrument did not move. Had it read 6.43, every stake set since would need rechecking.',
            },
          ],
          record: 'In your own words: how do you get cut or fill from a rod reading, and what goes on a stake?',
          after: 'Stakes are a language the crew reads without you. Keep it simple, and check back on your benchmark.',
        },
      },
      { say: 'Two to work on your own: a cut or fill, and a square check.' },
      {
        solve: {
          title: 'Cut or fill',
          prompt: 'The HI is 211.75 ft. The design grade is 207.50 ft. The rod on the ground at a stake reads 3.10. How many feet of cut is needed? (Give the number of feet.)',
          answer: 1.15,
          tolerance: 0.005,
          unit: 'ft of cut',
          hints: [
            'Grade rod = 211.75 − 207.50 = 4.25.',
            'The reading, 3.10, is smaller than 4.25, so it is a cut. Cut = 4.25 − 3.10.',
          ],
          solution: 'Grade rod = 211.75 − 207.50 = 4.25 ft. Ground elevation = 211.75 − 3.10 = 208.65 ft. That is 1.15 ft above the design grade: cut 1.15 ft.',
          after: 'A 1.15 ft cut: the stake would read C 1.15.',
        },
      },
      {
        solve: {
          title: 'The diagonal of a pad',
          prompt: 'A pad is 21.00 ft by 28.00 ft. What should each diagonal measure if the corners are square?',
          answer: 35,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'Diagonal = √(21² + 28²) = √(441 + 784).',
            '441 + 784 = 1,225. The square root of 1,225 is a whole number.',
          ],
          solution: 'Diagonal = √(21.00² + 28.00²) = √(441 + 784) = √1,225 = 35.00 ft. It is a 3-4-5 triangle times 7.',
          after: '35.00 ft. If one diagonal reads 35.06 and the other 34.97, one corner is off.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how cut and fill are found from a grade rod, and what a stake should say.',
          example: 'The grade rod is HI minus the design grade. A smaller reading on the ground means cut, a bigger one means fill. The stake says the point, C or F, the amount, the offset and the date.',
        },
      },
      { say: 'Layout is where the survey touches the build. Check your control, check your shape, and tell the crew what you set.' },
    ],
    recap: [
      'Layout starts from checked control and the plans; corners are staked, the shape proven by equal diagonals, and offsets saved.',
      'Grade rod = HI − design grade. A reading smaller than the grade rod is a cut; bigger is a fill, by the difference.',
      'A stake says the point, C or F, the amount, the offset and the date; call 811 before driving stakes.',
      'When plan sheets disagree, send an RFI in writing and hold that work; do not guess.',
    ],
    words: [
      { term: 'grade stake', means: 'a stake marked with the cut or fill to reach design grade' },
      { term: 'grade rod', means: 'the rod reading when the ground is exactly at design grade: HI minus design elevation' },
      { term: 'cut', means: 'earth to be dug away because the ground is above the design grade' },
      { term: 'fill', means: 'earth to be built up because the ground is below the design grade' },
      { term: 'batter boards', means: 'boards set outside a building’s corners to hold string showing the foundation lines' },
      { term: 'RFI', means: 'request for information: a written question to the designer about a plan problem' },
    ],
    homework: {
      deed: 'Lay out a 10 by 14 ft rectangle and square it by its diagonals',
      how: '1) Pick a flat spot on your own property or one where you have permission. 2) Mark four corners with tent stakes pushed in by hand, no deeper than a few inches, or with bricks (call 811 if you would dig). 3) Compute the diagonal: √(10² + 14²) = √296, about 17.20 ft. 4) Pull string between the corners and measure both diagonals. 5) Move a corner until the two diagonals agree within half an inch. 6) Set an offset mark 3 ft outside each corner, photograph it, and write down what you measured at each step.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ce201-12',
    title: 'As-builts, quantities and closing out a job',
    minutes: 13,
    goals: [
      'Compute an earthwork quantity by the average end area method',
      'Check an installed pipe’s slope from as-built inverts',
      'Hand off a clear record of what was actually built',
    ],
    steps: [
      {
        say: 'Tomás is a site contractor, regrading a lot and laying a storm pipe. At month’s end he bills for dirt moved; the engineer wants a record.',
        board: {
          title: 'Closing Out a Job',
          lines: [
            'Earthwork quantities for the pay request',
            'The average end area method',
            'As-built survey of what was installed',
            'A handoff the next person can trust',
          ],
        },
      },
      { say: 'Contractors are often paid by the cubic yard of earth moved. So the crew measures the ground before and after. The difference is the quantity.' },
      { say: 'At chosen stations along the job, the crew draws a cross-section of the old ground and the new. The area between the lines is the cut at that station.' },
      {
        say: 'Volume comes from the areas at two stations and the distance between them. Average the two areas, then multiply by the length.',
        board: {
          title: 'Average End Area',
          lines: [
            'Station 1+00: cut area 120 sq ft',
            'Station 1+50: cut area 180 sq ft, 50 ft further on',
            'V = (A₁ + A₂) ÷ 2 × L = 150 × 50 = 7,500 cu ft',
            '7,500 ÷ 27 = 277.8 cubic yards',
            '27 cubic feet make one cubic yard',
          ],
        },
      },
      { say: 'Stationing counts distance along a line. 1+00 is 100 feet from the start and 1+50 is 150. The plus is just a separator before the last two digits.' },
      { say: 'When two end areas differ a lot, average end area slightly overstates the volume. It is still the common method, and the contract usually names it.' },
      {
        check: {
          ask: 'Two cross-sections have cut areas of 90 sq ft and 110 sq ft, 20 ft apart. What is the volume by average end area?',
          replies: ['200 cu ft', '4,000 cu ft', '2,000 cu ft', '74 cu ft'],
          right: 2,
          why: 'The average area is (90 + 110) ÷ 2 = 100 sq ft. Times 20 ft is 2,000 cu ft, about 74 cu yd. Forgetting to average gives 4,000.',
        },
      },
      {
        say: 'Now the pipe. Before backfill, the crew shoots the pipe’s invert at each end and each manhole. The invert is the inside bottom of the pipe.',
        board: {
          title: 'The As-Built Pipe',
          lines: [
            'Upstream invert 214.80 ft, downstream invert 213.50 ft',
            'Length 130 ft, from the survey coordinates',
            'Slope = fall ÷ length = 1.30 ÷ 130 = 0.010',
            '0.010 is 1.0 percent',
            'Plans call for at least 0.5 percent: it passes',
          ],
        },
      },
      { say: 'That is why a crew is there while the trench is open. Once it is backfilled, nobody can see the pipe, and the only record of it is yours.' },
      { say: 'Water runs downhill by gravity. A pipe with too little slope holds water, and one that runs backward never drains. The as-built slope is the proof.' },
      {
        check: {
          ask: 'The plans require at least 1.0 percent. The as-built inverts show 0.70 percent. What do you do?',
          replies: [
            'Report it as passing, since 0.70 is close',
            'Report it to the engineer and contractor now, with the numbers, before it is buried',
            'Adjust the downstream invert in your notes to fit',
            'Say nothing, since the contractor pays you',
          ],
          right: 1,
          why: 'A pipe under its required slope is a real problem, and it is cheapest to fix before backfill. You report the measured numbers honestly to the people who must decide.',
        },
      },
      {
        say: 'Record drawings, often called as-builts, show what was built, not what was planned. Anything that differs from the plans is marked clearly.',
        board: {
          title: 'What the As-Built Sheet Carries',
          lines: [
            'Plan sheet number it updates',
            'Installed locations and elevations, to the hundredth',
            'Differences from the design, marked in color',
            'Date surveyed, crew, instrument, control used',
            'Surveyor’s name and seal where the law requires',
          ],
        },
      },
      { say: 'Ethics: record what is there, even when it differs from the plan. An as-built that copies the plan is a false record, and others rely on it later.' },
      { say: 'Then the handoff: a note with the totals and what is attached, so the contractor can bill and the engineer can file. Numbers first, caveats after.' },
      { pause: 'Any questions so far? Average end area and the invert slope are the two calculations to be sure of before the lab.' },
      {
        lab: {
          title: 'Cross-sections and quantities',
          at: 0,
          intro: 'Come over to the demonstration table. Ezra has laid out a cross-section here, with the ground before and after Tomás’s grading.',
          steps: [
            {
              do: 'Read the two surfaces at station 2+00',
              see: 'The old ground is the upper line and the new graded surface is the lower one. The area between them is shaded: 60 sq ft of cut.',
            },
            {
              do: 'Read the next station',
              see: 'At station 2+40 the shaded area is 140 sq ft. The two stations are 40 ft apart.',
            },
            {
              do: 'Average the end areas',
              ask: 'The areas are 60 and 140 sq ft, 40 ft apart. How many cubic feet of cut lie between them?',
              replies: ['4,000 cu ft', '8,000 cu ft', '2,400 cu ft'],
              right: 0,
              why: 'The average area is (60 + 140) ÷ 2 = 100 sq ft. Times 40 ft is 4,000 cu ft. Adding without averaging gives 8,000.',
            },
            {
              do: 'Convert to cubic yards',
              ask: 'About how many cubic yards is 4,000 cu ft?',
              replies: ['148 cu yd', '1,481 cu yd', '12 cu yd'],
              right: 0,
              why: 'A cubic yard is 27 cubic feet, so 4,000 ÷ 27 = 148.1 cu yd. Dividing by 3 instead of 27 is the usual slip.',
            },
            {
              do: 'Compare with the pay request',
              see: 'Tomás billed 160 cubic yards for this stretch. Ezra writes both numbers in the handoff and tells the engineer about the 12 cubic yard difference. He does not split it.',
            },
          ],
          record: 'In your own words: how do two cross-section areas become a volume in cubic yards?',
          after: 'That is a quantity a bill can rest on. Report what you measured, and let the people who decide settle the difference.',
        },
      },
      { say: 'Two calculations to do yourself. Then you will write the handoff note.' },
      {
        solve: {
          title: 'Earthwork volume',
          prompt: 'Two cross-sections have cut areas of 96 sq ft and 144 sq ft and stand 45 ft apart. Using average end area, how many cubic yards of earth lie between them?',
          answer: 200,
          tolerance: 0.5,
          unit: 'cu yd',
          hints: [
            'Average area = (96 + 144) ÷ 2 = 120 sq ft. Multiply by the 45 ft distance.',
            '120 × 45 = 5,400 cubic feet. Divide by 27.',
          ],
          solution: 'Average end area = (96 + 144) ÷ 2 = 120 sq ft. Volume = 120 × 45 = 5,400 cu ft. In cubic yards: 5,400 ÷ 27 = 200 cu yd.',
          after: 'Exactly 200 cubic yards.',
        },
      },
      {
        solve: {
          title: 'Slope of an installed pipe',
          prompt: 'As-built inverts: upstream 98.40 ft, downstream 97.55 ft, 170 ft apart along the pipe. What is its slope, in percent?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'percent',
          accept: ['0.50'],
          hints: [
            'Fall = 98.40 − 97.55 = 0.85 ft.',
            'Slope = 0.85 ÷ 170 = 0.005. Times 100 to make it a percent.',
          ],
          solution: 'Fall = 98.40 − 97.55 = 0.85 ft. Slope = 0.85 ÷ 170 = 0.005, which is 0.5 percent.',
          after: '0.5 percent. Whether that passes depends on the slope the plans require, so you would check the plans.',
        },
      },
      {
        code: {
          title: 'A handoff note to the contractor',
          kind: 'write',
          prompt: 'Write the note to Tomás, 60 to 130 words. Give the measured volume (148 cubic yards against 160 billed), the pipe slope as a percent (1.0 percent: inverts 214.80 and 213.50 ft over 130 ft), say the as-built sheets are attached, and invite his questions.',
          starter: 'Tomás, volume is fine. Pipe is fine. Bill it.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Gives the 148 cubic yards', uses: '\\b148\\b' },
            { name: 'Gives the pipe slope as a percent', uses: 'percent|%', flags: 'i' },
            { name: 'Says the as-built sheets are attached', uses: 'as-?built', flags: 'i' },
            { name: 'Invites questions', uses: 'questions|let me know|call me|reach me', flags: 'i' },
          ],
          hints: [
            'Open with what is attached, then the numbers: 148 cubic yards measured against 160 billed, and the pipe at 1.0 percent.',
            'Say the difference is for the engineer to settle, say when you shot the pipe, and end by inviting questions.',
          ],
          solution: 'Tomás, the survey for the east stretch is done and the as-built sheets are attached. The grading removed 148 cubic yards between stations 2+00 and 2+40 by average end area, against 160 on your pay request, so please take that difference up with the engineer. The storm pipe measured 1.0 percent from the upstream invert to the downstream one, which meets the plans. We shot all of it before backfill, and the control we used is noted on the sheets. Let me know if you have questions.',
          review: 'Does it put the numbers first, name the 148 against 160 plainly without taking sides, state the pipe slope, say the sheets are attached and invite questions?',
          after: 'That is a handoff the contractor can bill from and the engineer can file.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how average end area gives a volume, and why an as-built must show what was built, not what was planned.',
          example: 'Average the two end areas and multiply by the distance, then divide by 27 for cubic yards. People rely on the record for years, so it has to be true even when it differs from the plan.',
        },
      },
      { say: 'Closing out a job is the quiet part of surveying. The numbers you leave behind are the ones everybody will use later.' },
    ],
    recap: [
      'Earthwork by average end area: (A₁ + A₂) ÷ 2 × distance in cubic feet, divided by 27 for cubic yards.',
      'Stationing counts feet along a line: 1+50 is 150 ft from the start.',
      'Pipe slope is fall ÷ length; inverts are shot before backfill, and a failing slope is reported at once with the numbers.',
      'As-builts record what was really built, mark every difference from the plans, and are handed off numbers first.',
    ],
    words: [
      { term: 'cross-section', means: 'a slice through the ground at a station, drawn as a profile' },
      { term: 'average end area', means: 'a volume method: the mean of two end areas times the distance between them' },
      { term: 'stationing', means: 'distance along a line, written 1+50 for 150 feet' },
      { term: 'invert', means: 'the inside bottom of a pipe or channel' },
      { term: 'as-built', means: 'a record drawing showing what was actually built' },
    ],
    homework: {
      deed: 'Work out the soil or mulch a garden bed needs by average end area',
      how: '1) Choose a garden bed or planting area you plan to fill, on your property or with permission. 2) Measure its width and length, and mark three stations along the length. 3) At each station, measure the depth you want to fill (a stick and tape work), and compute the cross-section area as width × depth. 4) Use average end area between stations, then add the two volumes in cubic feet. 5) Divide by 27 for cubic yards. 6) Check it against the rule that one cubic yard covers about 100 square feet at 3 inches deep, and write down both numbers.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ce201-13',
    title: 'Project: plan a survey of your own yard',
    minutes: 12,
    goals: [
      'Choose a site and a question the map must answer',
      'Set accuracy targets and a measurement plan that can meet them',
      'Write a project plan the way a surveyor writes a scope',
    ],
    steps: [
      {
        say: 'Now you do it in real life. For four lessons you will survey and map your own yard, and you will keep the result. Today is the plan.',
        board: {
          title: 'Your Project: A Yard Survey',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: measure it',
            'Lesson 15: check and improve it',
            'Lesson 16: draw it, finish it, show it',
            'You keep a map, a field book and a one-page report',
          ],
        },
      },
      { say: 'A project starts with a question. Where does the rain go? Would a shed fit? How big is the patio? Pick one question that your map will answer.' },
      { say: 'Choose a site of about 30 by 40 feet: your yard, a friend’s yard, or a corner of a park. A place that is not yours needs the owner’s permission first.' },
      { say: 'Walk it before you plan. Look for unsafe ground and for utility marks, and agree on a time. You will not dig. If you ever must dig, call 811 first.' },
      {
        say: 'Your control is a baseline and a benchmark. The baseline is a straight line between two fixed points, such as two corners of a house wall.',
        board: {
          title: 'Baseline and Offsets',
          lines: [
            'Baseline: a house wall, corner S0 to corner S1',
            'Station: distance along the baseline from S0',
            'Offset: perpendicular distance out from the baseline',
            'Tree: station 12.40, offset 18.30',
            'Swing the tape: the shortest reading is the offset',
          ],
        },
      },
      { say: 'An offset must be perpendicular. Swing the tape across the baseline and read the shortest distance. A big 3-4-5 triangle also makes a square corner.' },
      { say: 'The benchmark is a fixed spot you give an assumed elevation of 100.00 ft, like a back step. Your heights are relative to it, not to sea level.' },
      {
        say: 'Set accuracy targets before you start, the way a job specification does. Then you can judge your own work honestly.',
        board: {
          title: 'An Accuracy Target',
          lines: [
            'Tape distances: within 0.05 ft on a 30 ft measurement',
            'That is 30 ÷ 0.05 = 600, so 1 : 600',
            'Elevations: within 0.10 ft with a hose level',
            'Level loop: closes within 0.10 ft',
            'These are your targets; lesson 15 checks them',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a usable accuracy target for your tape work?',
          replies: [
            'Be as accurate as possible',
            'Within 0.05 ft on a 30 ft measurement, checked by tie measurements',
            'Good enough for a yard',
            'The same as a licensed surveyor’s',
          ],
          right: 1,
          why: 'A target must be a number you can test against, and a way to test it. “As accurate as possible” can never be failed, so it tells you nothing about whether you did well.',
        },
      },
      { say: 'Plan a second check for every key measurement. If you fix a tree by station and offset, you can later measure straight from the tree to the shed.' },
      {
        check: {
          ask: 'Why plan a second way to measure each key point?',
          replies: [
            'It makes the map look more detailed',
            'One measurement can hide a mistake; two agreeing ways prove it',
            'Surveyors are paid by the number of measurements',
            'A tape stretches, so you must always average ten readings',
          ],
          right: 1,
          why: 'A single measurement has no judge. When two independent ways agree, you can trust the number, and when they disagree you know where to look.',
        },
      },
      {
        say: 'Gather your gear. Most of it is probably in a drawer. Then plan a field-book page so you are not making it up in the yard.',
        board: {
          title: 'Gear and Field-Book Page',
          lines: [
            'Tape (25 ft or longer), pencil, notebook, string',
            'A few tent stakes pushed in by hand',
            'Hose level or a line level, ruler, graph paper',
            'Page 1: site sketch, baseline points, numbered features',
            'Leave room for readings and for a second check',
          ],
        },
      },
      { say: 'Last, a schedule: four sittings. Lesson 14 is the field work, lesson 15 the checks and fixes, and lesson 16 the drawing and the report.' },
      { pause: 'Any questions so far? The baseline and offset idea is the heart of the field work, so ask now if it is unclear.' },
      { say: 'First a number to work out, because targets are only useful if you can turn them into feet.' },
      {
        solve: {
          title: 'What error is allowed?',
          prompt: 'Your target for tape work is 1 : 1,000. Over a 40.00 ft distance, how many feet of error is the most you can allow?',
          answer: 0.04,
          tolerance: 0.001,
          unit: 'ft',
          hints: [
            'A ratio of 1 : 1,000 means the error is the distance divided by 1,000.',
            '40.00 ÷ 1,000.',
          ],
          solution: 'Error = distance ÷ 1,000 = 40.00 ÷ 1,000 = 0.04 ft, four hundredths of a foot.',
          after: 'Four hundredths. That is the size of mistake a slack tape can make, so hold it taut.',
        },
      },
      { say: 'Now write the heart of your plan: the site, the question, how you will measure, and the accuracy you are aiming for.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in 40 to 110 words: your site and its size, the question the map will answer, the baseline you will use, and one number for the accuracy you are aiming for.',
          starter: 'I will map my yard.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives a number (a size or a target)', uses: '\\d' },
            { name: 'Names a baseline', uses: 'baseline', flags: 'i' },
            { name: 'Says how you will check', uses: 'check|second|twice|compare|loop', flags: 'i' },
          ],
          hints: [
            'Say where the site is and how big, then the question: where water runs, or whether something fits.',
            'Name the baseline, give a target such as 0.05 ft on 30 ft, and say how you will check your key points.',
          ],
          solution: 'I will survey the back yard of my house, about 30 by 45 feet, to find where rain water runs and whether a 10 by 12 foot shed fits on the flat part. I will use the house wall as a baseline and measure each feature by station and offset with a tape. My target is 0.05 feet on a 30 foot measurement, and 0.10 feet on elevations from a hose level. I will check key points a second way and close a level loop back to my benchmark.',
          review: 'Does it name a real site and size, a question the map will answer, a baseline, a number for accuracy, and a way to check?',
          after: 'That is a scope a surveyor could hand to a crew. Keep it: you will judge your work against it in lesson 15.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you set accuracy targets before measuring rather than after?',
          example: 'Targets tell me how carefully to work, and they give me an honest test afterwards. If I set them after, I could just call any result good enough.',
        },
      },
      { say: 'A good plan makes the field day easy. Next time you measure.' },
    ],
    recap: [
      'A survey project starts with a site, a question the map answers, and permission to be there; never dig, and call 811 if you must.',
      'Control for a yard is a baseline and a benchmark with an assumed elevation; features are fixed by station along it and perpendicular offset from it.',
      'Set accuracy targets first, in feet and as a ratio: error allowed = distance ÷ N for 1 : N.',
      'Plan a second way to check every key point, and a field-book page, before you go out.',
    ],
    words: [
      { term: 'baseline', means: 'a straight line between two fixed points that other measurements are taken from' },
      { term: 'offset', means: 'the perpendicular distance from a baseline to a feature' },
      { term: 'assumed elevation', means: 'a chosen elevation, such as 100.00 ft, for a local benchmark' },
      { term: 'accuracy target', means: 'how close a measurement must be to count as good enough' },
      { term: 'redundancy', means: 'measuring something a second, independent way to check it' },
    ],
    homework: {
      deed: 'Write the one-page plan for your yard survey and walk the site',
      how: '1) Walk your chosen site, with permission if it is not yours. Look for unsafe ground, steps, slopes and anything in the way. 2) Sketch it on paper, and mark two baseline points (S0 and S1) such as two corners of a wall, and a benchmark spot such as the top of a step. 3) Write your plan: the site and its size, the question the map will answer, the baseline, the gear, your targets in feet and as a ratio, and how you will check key points. 4) Pick the day and time for lesson 14’s field work. 5) Take a photo of the site and save the page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ce201-14',
    title: 'Project: measure the yard',
    minutes: 14,
    goals: [
      'Lay out the baseline and fix features by station and offset',
      'Run a level grid from the benchmark and reduce it',
      'Keep a field book another person could read',
    ],
    steps: [
      {
        say: 'Today is field day. You lay out the baseline, measure the features and run the levels. The rule is the same as on any crew: write it as you read it.',
        board: {
          title: 'Field Day',
          lines: [
            'Mark and measure the baseline',
            'Fix features by station and offset',
            'Run the level grid from the benchmark',
            'Record everything as you read it',
          ],
        },
      },
      { say: 'Mark S0 and S1 and measure between them twice. Both readings go in the book. If they differ by more than your target, measure a third time.' },
      {
        say: 'Hold the tape taut and level. Most tapes read in inches, so convert: divide inches by 12. Do the conversion at the site, not later.',
        board: {
          title: 'Reading the Tape',
          lines: [
            'Taut, level, and the end held exactly on the mark',
            'Feet and inches to decimal feet: inches ÷ 12',
            '7 in = 7 ÷ 12 = 0.58 ft.  3 in = 0.25 ft',
            '12 ft 7 in = 12.58 ft',
            'Write the decimal in the book, not the inches',
          ],
        },
      },
      {
        say: 'For each feature, hold the tape’s end on it, swing the other end across the baseline, and read the shortest distance.',
        board: {
          title: 'Swinging an Offset',
          lines: [
            'Hold the tape’s end on the feature',
            'Swing the tape across the baseline',
            'The shortest reading is the perpendicular offset',
            'Read where it crosses the baseline: the station',
            'Record: station, offset, description',
          ],
        },
      },
      { say: 'A slanted reading is always too long, so the shortest is right. Do the features: house corners, trees, the shed, fences, the patio’s edge.' },
      {
        check: {
          ask: 'You swing a tape across the baseline and read 18.60, 18.30 and 18.45 ft at three places along it. Which is the offset?',
          replies: ['18.60 ft', '18.30 ft', '18.45 ft', '18.45 ft, the average'],
          right: 1,
          why: 'Only the perpendicular is the shortest line from a point to a line. Any slanted reading comes out longer, so the smallest, 18.30 ft, is the offset.',
        },
      },
      {
        say: 'For heights, use your hose level. Give the benchmark 100.00 ft, find the HI from a backsight there, then read down to each grid point.',
        board: {
          title: 'A Level Grid',
          lines: [
            'Benchmark (top of step) = 100.00. BS 1.20: HI = 101.20',
            'G1: reading 2.10, so elevation 99.10',
            'G2: reading 3.65, so elevation 97.55',
            'G3: reading 3.05, so elevation 98.15',
            'Bigger reading means lower ground, as in lesson one',
          ],
        },
      },
      { say: 'A hose reaches only its own length. So work as a level crew does: mark a turning point, move the hose, and take a backsight on that point.' },
      { say: 'Pick grid points every 10 feet. Add the corners of the house, the top and toe of any slope, and the low spot where water seems to collect.' },
      { say: 'End by taking one more reading on the benchmark. That closes the loop. Write down the misclosure now, and lesson 15 will judge it.' },
      {
        check: {
          ask: 'The HI is 101.20 ft and the reading at a grid point is 2.75 ft. What is the elevation of the point?',
          replies: ['103.95 ft', '98.45 ft', '98.95 ft', '101.20 ft'],
          right: 1,
          why: 'Elevation = HI − reading = 101.20 − 2.75 = 98.45 ft. Adding gives 103.95, the usual slip. The point is below the water line, so it is lower than the HI.',
        },
      },
      { say: 'Field-book habits: date, place, weather, who held what, tools by name, the benchmark, a north arrow. Pencil, with one line through errors.' },
      { say: 'Write numbers so a stranger can read them: 4.25, not 4¼; units on everything; and a note about anything odd, like soft ground or a sagging tape.' },
      { pause: 'Any questions so far? The swing-the-tape idea and the level grid are the two moves for field day.' },
      {
        lab: {
          title: 'Read a yard survey’s field notes',
          at: 2,
          intro: 'Come over to the survey line. Ezra did a yard survey the way you will, with a tape and a hose level. Let’s read his field notes.',
          steps: [
            {
              do: 'Check the baseline readings',
              ask: 'Ezra read the baseline as 41.62 ft and then 41.66 ft. What does he record as its length?',
              replies: [
                '41.62 ft, the first one',
                '41.64 ft, the mean, with the 0.04 ft difference noted',
                '41.66 ft, the last one',
                '42.00 ft, rounded',
              ],
              right: 1,
              why: 'Two careful readings 0.04 ft apart agree within a 0.05 ft target. The mean is the best value, and the difference is noted as a sign of the work’s quality.',
            },
            {
              do: 'Find a tree’s station and offset',
              see: 'Swinging the tape across the baseline, he reads 18.30 ft shortest, where the baseline tape reads 12.40. The tree is at station 12.40, offset 18.30.',
            },
            {
              do: 'Reduce a grid point',
              ask: 'The HI is 101.20 ft and point G4 reads 4.10 ft. What is its elevation?',
              replies: ['97.10 ft', '105.30 ft', '96.90 ft'],
              right: 0,
              why: 'Elevation = HI − reading = 101.20 − 4.10 = 97.10 ft. The bigger the reading, the lower the ground.',
            },
            {
              do: 'Read the loop closure',
              see: 'Back on the benchmark, the last reading gives 100.04 ft. The benchmark is 100.00, so the loop is 0.04 ft high, inside the 0.10 ft target.',
            },
            {
              do: 'Compare two ways to find a distance',
              ask: 'The tree and the shed corner compute to 16.32 ft apart from their stations and offsets. Ezra measures 16.37 ft straight. What is the difference?',
              replies: ['0.05 ft', '0.50 ft', '0.005 ft'],
              right: 0,
              why: '16.37 − 16.32 = 0.05 ft, five hundredths of a foot. That is inside his 0.05 ft target. This kind of tie is what lesson 15 will use.',
            },
          ],
          record: 'In your own words: what are the three kinds of record you make in the yard, and how will each be checked?',
          after: 'Clean notes are half the job. Anyone could rebuild Ezra’s map from his book, and that is the test.',
        },
      },
      { say: 'Two calculations in the same style as your field notes.' },
      {
        solve: {
          title: 'Distance between two features',
          prompt: 'A hydrant is at station 8.00, offset 6.00. A shed corner is at station 23.00, offset 14.00, on the same side of the baseline. What is the straight-line distance between them?',
          answer: 17,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'The difference in station is 23.00 − 8.00 = 15.00. The difference in offset is 14.00 − 6.00 = 8.00.',
            'Distance = √(15² + 8²) = √(225 + 64).',
          ],
          solution: 'Δstation = 15.00 and Δoffset = 8.00. Distance = √(15.00² + 8.00²) = √(225 + 64) = √289 = 17.00 ft. It is an 8-15-17 triangle.',
          after: '17.00 ft. This is the number you would check with a tape stretched straight between them.',
        },
      },
      {
        solve: {
          title: 'Slope between grid points',
          prompt: 'Two grid points 20.00 ft apart read 2.10 ft and 3.30 ft from the same HI of 101.20 ft. What is the slope between them, in percent?',
          answer: 6,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Elevations: 101.20 − 2.10 = 99.10 and 101.20 − 3.30 = 97.90.',
            'Fall = 1.20 ft over 20.00 ft. Slope = 1.20 ÷ 20.00 × 100.',
          ],
          solution: 'Elevations are 99.10 and 97.90, so the fall is 1.20 ft. Slope = 1.20 ÷ 20.00 = 0.06, which is 6 percent. Water runs from the 99.10 point toward the 97.90 point.',
          after: '6 percent, steep enough to see. Your map will show where the water runs.',
        },
      },
      {
        explain: {
          ask: 'Explain how you will find the position of a tree and the height of a grid point from your readings.',
          look: ['baseline', 'station', 'offset', 'shortest', 'benchmark', 'HI'],
          model: 'For the tree, I read the baseline tape where it crosses for the station, and the shortest swing of the tape for the offset. For a grid point, I add the benchmark’s backsight to get the HI and subtract the reading at the point.',
        },
      },
      { say: 'Field work is mostly patience: taut tape, shortest reading, honest notes. You will check all of it next time.' },
    ],
    recap: [
      'Measure the baseline twice; fix features by station along it and the shortest, swung-tape offset from it.',
      'A hose level works like a level: HI = benchmark + backsight, elevation = HI − reading, with turning points when the hose runs out of reach.',
      'Close the loop on the benchmark and write the misclosure down in the field.',
      'Keep a field book a stranger could read: date, place, tools, units, plain numbers and notes on anything odd.',
    ],
    words: [
      { term: 'swing the tape', means: 'swinging a tape across a line to find the shortest, perpendicular distance' },
      { term: 'grid point', means: 'a point on a regular spacing where an elevation is measured' },
      { term: 'turning point', means: 'a temporary point that carries the elevation when the level moves' },
      { term: 'tie', means: 'a direct measurement between two features, used to check their positions' },
    ],
    homework: {
      deed: 'Do the field work: baseline, features and a level grid',
      how: '1) On your site, mark S0 and S1 and measure the baseline twice. Write both readings. 2) Measure at least six features by station and offset: swing the tape and take the shortest reading. Number each one in your sketch. 3) Set your benchmark at 100.00 ft. With your hose level, take readings at a grid of at least nine points about 10 ft apart, using turning points if the hose runs short. 4) Finish by reading the benchmark once more and write down the misclosure. 5) Keep the field book neat, with date, weather, tools and units. About 45 minutes: if you run out of time, stop and list what remains.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ce201-15',
    title: 'Project: check your work and improve it',
    minutes: 13,
    goals: [
      'Compute your level-loop misclosure and judge it against your target',
      'Check a feature two ways and compute the precision',
      'Decide what to remeasure and keep an honest change log',
    ],
    steps: [
      {
        say: 'Now you do what separates a survey from a sketch. You check your own work and say honestly how good it is.',
        board: {
          title: 'Check, Then Improve',
          lines: [
            'Level loop: misclosure against your target',
            'Tie checks: computed against measured',
            'Find the weakest link and remeasure it',
            'Record what you changed and why',
          ],
        },
      },
      { say: 'Start with the levels. Your last reading on the benchmark should come to 100.00. The difference is your misclosure. Compare it with 0.10 ft.' },
      { say: 'If it is inside the target, adjust as in lesson five and move on. If it is over, look for the usual suspects before you rerun everything.' },
      {
        say: 'A hose level has its own favorite mistakes. Go down the list before you decide anything.',
        board: {
          title: 'Hose Level Suspects',
          lines: [
            'An air bubble in the hose: the ends are not at one level',
            'The water mark read at a different place on the stick',
            'A reading taken before the water settled',
            'The tape held slanted, so it reads too big',
            'The benchmark spot not exactly the same each time',
          ],
        },
      },
      {
        check: {
          ask: 'Your loop returns 100.07 ft on a 100.00 ft benchmark, and your target is 0.10 ft. What do you do?',
          replies: [
            'Rerun the whole survey',
            'It is inside the target: adjust, and note the 0.07 ft misclosure',
            'Change the last reading to 100.00',
            'Throw out the benchmark',
          ],
          right: 1,
          why: '0.07 ft is under the 0.10 ft target, so the loop is acceptable. You adjust evenly over the setups and record the misclosure honestly. You never change a reading to make it close.',
        },
      },
      {
        say: 'For positions, use a tie: measure straight between two features, and compare it with the distance you compute from their stations and offsets.',
        board: {
          title: 'A Tie Check',
          lines: [
            'Tree: station 12.40, offset 18.30',
            'Shed corner: station 28.10, offset 22.75',
            'Computed = √(15.70² + 4.45²) = 16.32 ft',
            'Measured straight: 16.37 ft. Difference 0.05 ft',
            'Precision = 16.32 ÷ 0.05 = 326, report 1 : 300',
          ],
        },
      },
      { say: 'In feet, 0.05 meets your target. As a ratio it looks loose because the distance is short. State targets both ways, and judge yourself by them.' },
      {
        check: {
          ask: 'A tie computes to 40.00 ft and measures 40.08 ft. What is the precision ratio?',
          replies: ['1 : 50', '1 : 320', '1 : 500', '1 : 5,000'],
          right: 2,
          why: 'The difference is 0.08 ft. Precision = 40.00 ÷ 0.08 = 500, so 1 : 500. Slipping a zero gives 1 : 5,000.',
        },
      },
      { say: 'Find the weakest link. If a tie to one feature disagrees badly, that feature’s station or offset is suspect. Remeasure it first, a different way.' },
      { say: 'Improve with purpose. A second person on the tape stops sag and slip. A larger triangle makes a better square. Careful beats hurried.' },
      { say: 'Decide what to add, too: a grid point where the map is thin, a spot elevation at the lowest place, a second tie. Serve your question.' },
      {
        say: 'Keep a change log. It shows an employer that you know the difference between fixing a mistake and hiding one.',
        board: {
          title: 'The Change Log',
          lines: [
            'What I rechecked | before | after',
            'Tie tree to shed | 16.37 | 16.34',
            'Loop closure | +0.07 | +0.03',
            'Why: the tape had sagged; held it taut and level',
            'Never erase the old numbers',
          ],
        },
      },
      { pause: 'Any questions so far? The ratio form of a precision is the part people trip on, so ask now if it is unclear.' },
      {
        lab: {
          title: 'Find the weak measurement',
          at: 2,
          intro: 'Come over to the survey line. Ezra has two tie checks from his yard survey, and one of them does not look right. Let’s find it.',
          steps: [
            {
              do: 'Read Ezra’s two ties',
              see: 'Tie 1, tree to shed: computed 16.32 ft, measured 16.37 ft. Tie 2, downspout to fence corner: computed 26.00 ft, measured 26.35 ft.',
            },
            {
              do: 'Judge them against 0.05 ft',
              ask: 'Which tie is the weak one?',
              replies: ['Tie 1, 0.05 ft off', 'Tie 2, 0.35 ft off', 'Both are fine', 'Neither can be judged'],
              right: 1,
              why: 'Tie 1 is 0.05 ft off, within the target. Tie 2 is 0.35 ft off, seven times the target, so something in it is wrong and needs remeasuring.',
            },
            {
              do: 'Remeasure the downspout’s offset',
              see: 'Ezra swings the tape properly and the shortest reading is 9.00 ft, not the 10.00 ft in his book. His first reading was along a slant, and a slant always reads long.',
            },
            {
              do: 'Recompute the tie',
              ask: 'The station difference is 24.00 ft. The offsets are now 9.00 ft and 20.00 ft. What does the tie compute to?',
              replies: ['26.40 ft', '26.00 ft', '24.00 ft'],
              right: 0,
              why: 'The offset difference is 20.00 − 9.00 = 11.00. Distance = √(24² + 11²) = √697 = 26.40 ft. The measured 26.35 ft is now within 0.05 ft.',
            },
            {
              do: 'Log the change',
              see: 'In the change log: “Downspout offset 10.00 to 9.00. Reason: slanted reading. Tie now within 0.05.” The old number stays visible with one line through it.',
            },
          ],
          record: 'In your own words: how does a tie check find a mistake you could not see when you made it?',
          after: 'That is what checking is for. A mistake you found and fixed is a sign of good work, not bad.',
        },
      },
      { say: 'Two more to do in the style of your own project.' },
      {
        solve: {
          title: 'Adjust a point in your loop',
          prompt: 'A level loop of three setups closes at 100.06 ft on a benchmark of 100.00 ft. A grid point at the end of setup 2 was computed at 97.55 ft. What is its adjusted elevation?',
          answer: 97.51,
          tolerance: 0.005,
          unit: 'ft',
          hints: [
            'The misclosure is +0.06 ft, so the correction is −0.06 ÷ 3 = −0.02 per setup.',
            'After two setups: −0.04. Then 97.55 − 0.04.',
          ],
          solution: 'Misclosure = 100.06 − 100.00 = +0.06 ft. Correction per setup = −0.06 ÷ 3 = −0.02 ft. After setup 2: −0.04 ft. Adjusted elevation = 97.55 − 0.04 = 97.51 ft.',
          after: '97.51. A loop that comes back high pulls every point down a little.',
        },
      },
      {
        solve: {
          title: 'Precision of a tie',
          prompt: 'A tie between two features computes to 52.00 ft and measures 52.13 ft. Its precision is 1 : N. What is N?',
          answer: 400,
          tolerance: 5,
          hints: [
            'The difference is 52.13 − 52.00 = 0.13 ft.',
            'N = 52.00 ÷ 0.13.',
          ],
          solution: 'Difference = 0.13 ft. N = 52.00 ÷ 0.13 = 400, so the precision is 1 : 400.',
          after: '1 : 400. That is under a 1 : 1,000 target, so you would remeasure that tie.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how will you decide whether your survey is good enough, and what will you do if a check fails?',
          example: 'I compare my loop and my ties with the targets I set before. If one is over, I look for the cause, remeasure it a different way, and write the change in my log.',
        },
      },
      { say: 'Checking is where you earn the right to trust your own map. Next time you draw it and finish.' },
    ],
    recap: [
      'Judge the level loop against your target; inside it, adjust and note the misclosure; over it, look for the cause and rerun.',
      'A tie compares a computed distance with a measured one; precision = computed ÷ difference, written 1 : N.',
      'Remeasure the weakest feature a different way, and improve with purpose: a second person, a larger triangle, careful readings.',
      'Keep a change log with before and after; never erase the old numbers.',
    ],
    words: [
      { term: 'misclosure', means: 'how far a loop’s result misses the known value' },
      { term: 'tie check', means: 'comparing a distance computed from coordinates with one measured straight' },
      { term: 'weakest link', means: 'the measurement most likely to hold an error' },
      { term: 'change log', means: 'a record of what was rechecked or fixed, with before and after values' },
    ],
    homework: {
      deed: 'Check your yard survey: loop closure, three ties and a change log',
      how: '1) Compute your level-loop misclosure and compare it with your target. If it is inside, adjust your elevations evenly over the setups. 2) Pick three pairs of features and compute the distance between each from stations and offsets. 3) Measure each pair straight with the tape and find the differences. 4) Compute each precision as 1 : N and compare with your plan. 5) Remeasure the weakest one a different way and write down what you found. 6) Start a change log with columns for what, before, after and why. Keep the old numbers visible.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ce201-16',
    title: 'Project: draw it, finish it and show it',
    minutes: 14,
    goals: [
      'Draw a scaled map with the parts every survey sheet needs',
      'Write a one-page report that states its limits',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'The measuring is done and checked. Now you turn numbers into a map that someone else can read. A survey that stays in a notebook helps nobody.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Draw the map to a scale',
            'Write the report and its limits',
            'Show it: résumé, portfolio, interview',
            'Then decide what to learn next',
          ],
        },
      },
      { say: 'Pick a scale so the whole site fits on one sheet. At 1 inch = 10 feet, every 10 feet on the ground is one inch on the paper.' },
      {
        say: 'Draw the baseline first, to scale, along the bottom of the sheet. Then plot each feature by its station along the line and its offset out from it.',
        board: {
          title: 'Plotting a Feature',
          lines: [
            'Scale 1 in = 10 ft',
            'Baseline S0 to S1 = 41.64 ft = 4.16 in',
            'Tree: station 12.40 ft = 1.24 in along the line',
            'Then 18.30 ft out = 1.83 in from the line',
            'Plot every feature this way: station along, offset out',
          ],
        },
      },
      {
        check: {
          ask: 'At a scale of 1 inch = 10 feet, how long on the paper is a 36.5 ft fence?',
          replies: ['36.5 in', '0.365 in', '3.65 in', '365 in'],
          right: 2,
          why: 'Divide the ground distance by the feet per inch: 36.5 ÷ 10 = 3.65 in. Multiplying instead gives 365, the usual slip.',
        },
      },
      { say: 'Add the elevations. Write each spot elevation by its point, then sketch half-foot contours by interpolating, the way the software does.' },
      {
        say: 'Every sheet carries the same set of facts, so that a stranger can use it without asking you.',
        board: {
          title: 'What Your Sheet Needs',
          lines: [
            'Title, place, date and your name',
            'North arrow and a bar scale that survives copying',
            'Legend: symbols for trees, fence, building',
            'Benchmark: “assumed elevation 100.00, top of back step”',
            'Note: “not a boundary survey; not for legal use”',
          ],
        },
      },
      { say: 'That last note matters. You made a good site map, but a boundary survey is a licensed surveyor’s work. Say plainly what your map is and is not.' },
      {
        check: {
          ask: 'Which note belongs on your homemade yard map?',
          replies: [
            'Certified boundary survey',
            'For planning only; not a boundary survey; heights assume a local benchmark',
            'Official survey; do not question',
            'Elevations are exact sea level heights',
          ],
          right: 1,
          why: 'An honest limits note says what the map is for and what it is not. Your heights come from an assumed benchmark, and you are not a licensed surveyor.',
        },
      },
      { say: 'Now the one-page report: purpose, site, method, results, your real accuracy numbers, limits, and what next. Short sentences.' },
      { say: 'To show it, start with the résumé. A project is one or two lines, each starting with a verb and carrying a number: what you did, how, and how well.' },
      {
        say: 'Weak and strong lines differ by the same few things. Look at the ones on the board.',
        board: {
          title: 'Résumé Lines',
          lines: [
            'Weak: “Did a survey of my yard.”',
            'Better: “Surveyed and mapped a 30 by 45 ft yard.”',
            'Add how: “…with a tape and hose level.”',
            'Add the result: “Closed the level loop within 0.04 ft.”',
            'One line, one verb, real numbers',
          ],
        },
      },
      { say: 'In a portfolio, show the map, a field-book page and the report. Employers like the notebook: it shows how you think and check.' },
      { say: 'In an interview, tell it in three parts: the question, what you measured and how you checked it, and what you found. Be ready to say what went wrong.' },
      {
        say: 'Last, what to learn next. Surveying is a real career, and the way in is open from several sides.',
        board: {
          title: 'What to Learn Next',
          lines: [
            'Paid field work: rod person, then instrument person',
            'Licensing: a degree, the FS and PS exams, years under a surveyor',
            'Tools: CAD, GIS such as QGIS, GNSS, scanners, drones',
            'In this hall: CE 301 structures, CE 302 soils, CE 303 roads',
            'Requirements differ by state, so check yours',
          ],
        },
      },
      { pause: 'Any questions so far? The limits note and the résumé line are the two things people forget, so ask now if you want help with either.' },
      { say: 'One calculation first, for the contours on your map.' },
      {
        solve: {
          title: 'Where the contour goes',
          prompt: 'Two grid points are 36.00 ft apart on ground that rises evenly: 97.40 ft at one and 99.20 ft at the other. How far from the low point does the 98 ft contour cross?',
          answer: 12,
          tolerance: 0.1,
          unit: 'ft',
          hints: [
            'The rise is 99.20 − 97.40 = 1.80 ft. The contour is 98.00 − 97.40 = 0.60 ft above the low point.',
            'Fraction = 0.60 ÷ 1.80. Multiply by 36.00 ft.',
          ],
          solution: 'Rise = 1.80 ft. The 98 ft contour is 0.60 ft above the low point. Distance = (0.60 ÷ 1.80) × 36.00 = 12.0 ft. At 1 in = 10 ft, that is 1.2 in on the paper.',
          after: '12 feet from the low point, a third of the way along.',
        },
      },
      { say: 'Now write the résumé line for your own project. Use your real numbers when you finish it in real life.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line, 14 to 45 words, about the yard survey. Start with a doing word, include a number, and leave out I, my and me.',
          starter: 'I helped with a survey of my yard and it went well.',
          tests: [
            { name: 'Between 14 and 45 words', words: [14, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Uses a doing word such as surveyed, mapped or measured', uses: 'surveyed|mapped|measured|drew|produced|created|built', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Leaves out I, my and me', lacks: '\\b(I|my|me)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb: Surveyed, Mapped or Measured. Then what you surveyed and its size.',
            'Add how (tape, hose level) and how well (the loop closure, a scale, the contour interval).',
          ],
          solution: 'Surveyed and mapped a 30 by 45 ft residential yard using a tape and hose level; closed a level loop within 0.04 ft and drew a 1 in = 10 ft plan with half-foot contours.',
          review: 'Is it one line starting with a verb, with real numbers for the size and the result, and no I, my or me?',
          after: 'That line is true because you did the work. Keep the real numbers close, since an interviewer will ask.',
        },
      },
      {
        explain: {
          ask: 'Tell your project the way you would in an interview: the question, what you measured and how you checked it, and what you found.',
          look: ['question', 'baseline', 'level', 'check', 'tie', 'found'],
          model: 'I wanted to know where rain runs in my yard. I measured features by station and offset from a baseline and ran a level grid, closed the loop within my target and checked ties between features. The map showed the water drains toward the northeast corner.',
        },
      },
      { say: 'You started with a level and a rod, and you finish with a map of your own that you made and checked. That is surveying.' },
    ],
    recap: [
      'Choose a scale, draw the baseline first, and plot each feature by station along and offset out; ground distance ÷ feet per inch = inches.',
      'Every sheet needs a title, date, north arrow, bar scale, legend, benchmark note and an honest limits note: not a boundary survey.',
      'A résumé line is one verb, what you did, how, and a real number; a portfolio shows the map, a field-book page and the report.',
      'Surveying careers run from field work through licensing (a degree, the FS and PS exams, experience) and tools like CAD and GIS; check your state.',
    ],
    words: [
      { term: 'scale', means: 'the ratio of drawn distance to ground distance, such as 1 in = 10 ft' },
      { term: 'bar scale', means: 'a drawn ruler on the map that stays correct when the sheet is copied' },
      { term: 'legend', means: 'a key to the symbols used on the map' },
      { term: 'limits note', means: 'a statement of what a map is for and what it is not' },
      { term: 'portfolio', means: 'a small set of your best work shown to employers' },
    ],
    homework: {
      deed: 'Draw your yard map, write the report and a résumé line',
      how: '1) On graph paper or a drawing app, choose a scale that fits the sheet and draw your baseline first. 2) Plot each feature from its station and offset. Write each spot elevation by its point and sketch half-foot contours. 3) Add a title, date, your name, a north arrow, a bar scale, a legend, the benchmark note and the limits note “not a boundary survey”. 4) Write a one-page report: purpose, method, results with your actual accuracy numbers, limits and next steps. 5) Write a one-line résumé entry with a verb and real numbers. 6) Photograph the map, one field-book page and the report, and save them as your portfolio. Show them to one person and ask what was unclear.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A benchmark is at 85.30 ft. The backsight reads 4.12 ft and the foresight on point P reads 6.88 ft. What is the elevation of P?',
    replies: ['88.06 ft', '82.54 ft', '96.30 ft', '89.42 ft'],
    right: 1,
    why: 'HI = 85.30 + 4.12 = 89.42 ft. P = 89.42 − 6.88 = 82.54 ft. Swapping the backsight and foresight gives 88.06; adding the foresight gives 96.30.',
  },
  {
    ask: 'Why does a surveyor set the level about halfway between the backsight and foresight rods?',
    replies: [
      'It makes the rods easier to read',
      'It guarantees every reading will be positive',
      'It means the level never needs adjusting',
      'Equal sight lengths cancel the level’s adjustment error and the Earth’s curve',
    ],
    right: 3,
    why: 'The errors grow with distance. Equal backsight and foresight distances make them equal, and they drop out when the foresight is subtracted.',
  },
  {
    ask: 'A level loop starts and ends on a benchmark at 120.00 ft but computes it as 120.04 ft. The specification allows 0.10 ft. What now?',
    replies: [
      'It is within the limit, so spread the 0.04 ft over the setups',
      'Rerun the loop, since any error means a mistake',
      'Change the last reading until the loop reads 120.00',
      'Discard the benchmark as unreliable',
    ],
    right: 0,
    why: '0.04 ft is under the 0.10 ft allowed, so the loop is acceptable and the small error is distributed. You never adjust a reading to make it close.',
  },
  {
    ask: 'A total station reads slope distance 120.00 ft and zenith angle 60°00′. What is the horizontal distance?',
    replies: ['60.00 ft', '120.00 ft', '103.92 ft', '138.56 ft'],
    right: 2,
    why: 'HD = SD × sin z = 120.00 × sin 60° = 103.92 ft. The cosine gives the vertical part, 60.00 ft. The horizontal side is always shorter than the slope.',
  },
  {
    ask: 'A line has an azimuth of 205°. What is its bearing?',
    replies: ['S 25° E', 'S 25° W', 'N 25° W', 'S 65° W'],
    right: 1,
    why: '205° is between 180° and 270°, so the line points south-west, 205° − 180° = 25° from south: S 25° W.',
  },
  {
    ask: 'A line is 100.00 ft long at azimuth 120°. How does a point at its end differ from the start?',
    replies: [
      '50.00 ft north and 86.60 ft east',
      '86.60 ft south and 50.00 ft east',
      '50.00 ft north and 86.60 ft west',
      '50.00 ft south and 86.60 ft east',
    ],
    right: 3,
    why: 'ΔN = 100 cos 120° = −50.00 (south) and ΔE = 100 sin 120° = +86.60 (east). An azimuth between 90° and 180° points south-east.',
  },
  {
    ask: 'The five interior angles of a closed traverse add up to 540°00′25″. What is the usual correction?',
    replies: ['Subtract 5″ from each angle', 'Subtract 25″ from each angle', 'Add 5″ to each angle', 'Subtract 25″ from the smallest angle only'],
    right: 0,
    why: 'Five sides should total 540°00′00″. The 25″ error is spread evenly over five angles, 5″ each, subtracted because the sum was too big.',
  },
  {
    ask: 'A closed traverse has a linear misclosure of 0.10 ft and a perimeter of 2,000 ft. What is its precision?',
    replies: ['1 : 2,000', '1 : 200,000', '1 : 20,000', '1 : 200'],
    right: 2,
    why: 'Precision = perimeter ÷ misclosure = 2,000 ÷ 0.10 = 20,000. It is written 1 : 20,000.',
  },
  {
    ask: 'A deed gives 100.00 ft between two corners, but you find the original, undisturbed monuments 100.40 ft apart. What usually controls?',
    replies: [
      'The written distance, because deeds always win',
      'The original monuments usually control over the written distance',
      'The average of the two',
      'Whichever is shorter',
    ],
    right: 1,
    why: 'Original monuments that have not moved are the best evidence of where the corners were set. State law varies, and hard cases go to a licensed surveyor.',
  },
  {
    ask: 'Why is a phone’s GPS not enough to set a building corner?',
    replies: [
      'Its error of around 16 ft is far larger than a corner’s tolerance',
      'Phones cannot receive satellite signals outdoors',
      'GPS gives only elevations, never positions',
      'A corner must be set by compass, never by satellite',
    ],
    right: 0,
    why: 'A phone is good to about 16 ft under open sky. Corners are set to hundredths of a foot, which takes survey-grade equipment such as RTK, and only a licensed surveyor sets boundaries.',
  },
  {
    ask: 'You swing a tape across a baseline and read 12.80, 12.45 and 12.62 ft at three places along it. Which reading is the offset?',
    replies: ['12.45 ft, the shortest', '12.62 ft, the middle reading', '12.80 ft, the longest', '12.62 ft, the mean of the three'],
    right: 0,
    why: 'The perpendicular is the shortest line from a point to a line, and any slanted reading is longer. So the smallest reading, 12.45 ft, is the offset.',
  },
  {
    ask: 'A level run’s notes add up perfectly, but the loop back to the benchmark misses by 0.20 ft on a job that allows 0.05 ft. What is the most likely cause?',
    replies: [
      'A field mistake such as a misread rod or a settled turning point',
      'An adding mistake in the table',
      'Too many setups',
      'The curve of the Earth',
    ],
    right: 0,
    why: 'The arithmetic check proves the adding, so the numbers are right as written. The error lies in the readings or the points: a misread, a leaning rod or a settling turning point. Rerun the loop.',
  },
  {
    ask: 'The backsight azimuth is 250°00′ and the angle right to a point is 160°00′. What is the azimuth to the point?',
    replies: ['410°00′', '90°00′', '230°00′', '50°00′'],
    right: 3,
    why: 'Azimuth to the point = 250°00′ + 160°00′ = 410°00′. That is over 360°, so subtract 360° to get 50°00′.',
  },
  {
    ask: 'A closed traverse has ΣLat = −0.06 ft, ΣDep = +0.08 ft and a perimeter of 1,000 ft. What is its precision?',
    replies: ['1 : 1,000', '1 : 10,000', '1 : 100,000', '1 : 14,000'],
    right: 1,
    why: 'Linear misclosure = √(0.06² + 0.08²) = 0.10 ft. Precision = 1,000 ÷ 0.10 = 10,000, so 1 : 10,000.',
  },
  {
    ask: 'A triangle has corners (N, E) of (0, 0), (0, 80) and (50, 0). What is its area by the coordinate method?',
    replies: ['4,000 sq ft', '130 sq ft', '2,000 sq ft', '8,000 sq ft'],
    right: 2,
    why: 'The cross products sum to −4,000, and the area is half the size of that sum: 2,000 sq ft. Check: ½ × 80 × 50 = 2,000.',
  },
  {
    ask: 'On a topo with one-foot contours, the lines are 5 ft apart on one slope and 25 ft apart on another. Which is steeper, and by about how much?',
    replies: [
      'The 25 ft slope, about 4 percent',
      'The 5 ft slope, about 20 percent',
      'The 5 ft slope, about 5 percent',
      'They are equally steep',
    ],
    right: 1,
    why: 'A foot of rise in 5 ft is 1 ÷ 5 = 20 percent. A foot in 25 ft is 4 percent. Contour lines that crowd together mean steep ground.',
  },
  {
    ask: 'A client asks the surveyor: “The plat shows my neighbor’s shed 0.8 ft over my line. Do I own that strip now?” What is the best answer?',
    replies: [
      'Yes; a plat proves ownership',
      'No; the neighbor’s shed wins',
      'Only the neighbor can say',
      'The plat shows the line and the shed; who has rights is a question for an attorney',
    ],
    right: 3,
    why: 'The surveyor reports where the line is and what stands over it. Rights that may follow from a shed, and from state law, are for an attorney or a court to decide.',
  },
  {
    ask: 'The HI is 150.00 ft and the design grade is 146.20 ft. The rod on the ground at a stake reads 2.90. Cut or fill, and how much?',
    replies: ['Fill 0.90 ft', 'Cut 3.80 ft', 'Cut 0.90 ft', 'Fill 6.70 ft'],
    right: 2,
    why: 'Grade rod = 150.00 − 146.20 = 3.80. The reading, 2.90, is smaller, so the ground is higher than design: 150.00 − 2.90 = 147.10 against 146.20. Cut 0.90 ft.',
  },
  {
    ask: 'Two cross-sections have cut areas of 60 sq ft and 100 sq ft, 54 ft apart. By average end area, how many cubic yards lie between them?',
    replies: ['320 cu yd', '80 cu yd', '4,320 cu yd', '160 cu yd'],
    right: 3,
    why: 'Average area = (60 + 100) ÷ 2 = 80 sq ft. Volume = 80 × 54 = 4,320 cu ft. Divide by 27: 160 cu yd.',
  },
  {
    ask: 'Which note belongs on a map you made yourself of your own yard?',
    replies: [
      'Certified boundary survey',
      'For planning only; not a boundary survey; heights assume a local benchmark',
      'Official survey; do not scale',
      'Elevations are exact sea level heights',
    ],
    right: 1,
    why: 'An honest limits note says what the map is for and what it is not. Your heights come from an assumed benchmark, and only a licensed surveyor can certify a boundary survey.',
  },
];
