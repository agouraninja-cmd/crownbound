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
];
