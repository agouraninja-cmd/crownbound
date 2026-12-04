// ROB 303 — Robot Perception & Autonomy. Professor Hiroshi Tanigawa, the Servo
// Shop, in the Proving Works. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'rob303-1',
    title: 'Reading camera and lidar data',
    minutes: 13,
    goals: [
      'Say what a camera image and a lidar scan really are, as numbers',
      'Find an object’s direction and distance from camera and stereo data',
      'Turn a lidar reading into a point in the robot’s frame',
    ],
    steps: [
      {
        say: 'Welcome to Perception and Autonomy. A robot does not see. It gets numbers from sensors, and its first job is to turn those numbers into facts.',
        board: {
          title: 'Camera and Lidar',
          lines: [
            'Camera: a grid of pixels, each three numbers',
            'Pinhole model: where a point lands in the image',
            'Stereo: two cameras give distance',
            'Lidar: timed laser pulses give ranges',
          ],
        },
      },
      { say: 'A camera image is a grid of pixels. Each pixel holds three numbers, red, green and blue, from 0 to 255 in the usual format. Nothing more.' },
      {
        say: 'We need a model of the camera. The pinhole model says light travels straight through one point, so a point in the world lands at a predictable pixel.',
        board: {
          title: 'The pinhole model',
          lines: [
            'u = c_x + f · X / Z       (column in the image)',
            'f = focal length in pixels,  c_x = image center',
            'Z = distance ahead,  X = distance to the side',
            'Object width W looks w pixels wide:  w = f · W / Z',
            'So  Z = f · W / w',
          ],
        },
      },
      { say: 'Read the last line. A farther object looks smaller. If you know the object’s real width, its width in pixels gives its distance.' },
      { say: 'A 5 cm cube that looks 50 pixels wide, with f = 500, is 0.5 m away.' },
      { say: 'One camera cannot tell a small near thing from a big far one without knowing the size. Two cameras can. That is how your two eyes judge depth.' },
      {
        say: 'Stereo: two cameras a fixed distance apart, the baseline B. A point lands at different columns in each, by the disparity d. Near things shift more.',
        board: {
          title: 'Stereo depth',
          lines: [
            'Z = f · B / d',
            'f in pixels, B in meters, disparity d in pixels',
            'f = 700 px, B = 0.12 m, d = 21 px',
            'Z = 700 × 0.12 / 21 = 4.0 m',
            'Disparity halves, distance doubles',
          ],
        },
      },
      {
        check: {
          ask: 'In a stereo pair, a point has a disparity of 40 pixels. A second point has 10 pixels. Which is farther, and by how much?',
          replies: ['The first, four times as far', 'The second, four times as far', 'The second, twice as far', 'They are the same distance'],
          right: 1,
          why: 'Z = f·B/d, so distance goes as 1/d. With a quarter of the disparity, the second point is four times as far. Disparity is big up close and shrinks toward zero at long range.',
        },
      },
      {
        lab: {
          title: 'Find the cube with the wrist camera',
          at: 1,
          intro: 'Come to the robot arm bench. A small camera on the wrist looks at a red cube on the bench, and Mina has the image up. Let us pull facts from it.',
          steps: [
            {
              do: 'Look at the raw image',
              see: 'A 640 by 480 picture of a red cube on a gray bench. The computer sees only numbers: the cube’s pixels have a high red value and low green and blue.',
            },
            {
              do: 'Threshold for red',
              see: 'Keep pixels with high red and low green and blue. The cube becomes a white blob on black. A few stray specks from a shiny bolt show up, and a size filter drops them.',
            },
            {
              do: 'Find the blob’s center column',
              ask: 'The blob’s center is at column 420. The image center is column 320. Where is the cube?',
              replies: ['To the right of the camera’s axis', 'To the left of the camera’s axis', 'Straight ahead'],
              right: 0,
              why: 'Columns grow to the right, and 420 is 100 pixels right of the center. The pinhole model turns that offset into a direction: u − c_x = f·X/Z.',
            },
            {
              do: 'Measure the blob’s width',
              ask: 'The 5 cm cube is 50 pixels wide and f = 500 px. How far away is it?',
              replies: ['0.5 m', '5 m', '0.05 m'],
              right: 0,
              why: 'Z = f·W/w = 500 × 0.05 / 50 = 0.5 m. A cube that looked 25 pixels wide would be twice as far.',
            },
            {
              do: 'Shine a bright lamp at the cube',
              see: 'The red value saturates, the shiny side washes to white and the threshold loses half the cube. Lighting changes what the camera reports, so real systems calibrate or adapt.',
            },
          ],
          record: 'In your own words: which two facts did the camera give you about the cube, and how?',
          after: 'Direction from the pixel column, distance from the apparent size. That is a perception pipeline in miniature.',
        },
      },
      { pause: 'Any questions about the camera before we move to lidar? The pinhole formulas come back in the next lessons.' },
      {
        say: 'Lidar sends a short laser pulse and times the echo. Light moves at about 3 × 10⁸ m/s, and the pulse goes out and back, so distance is half the trip.',
        board: {
          title: 'Lidar range',
          lines: [
            'd = c · t / 2          c = 3 × 10⁸ m/s',
            'Echo after t = 20 ns',
            'd = 3 × 10⁸ × 20 × 10⁻⁹ / 2 = 3.0 m',
            'A spinning lidar sweeps a ring of (angle, range)',
            'x = r · cos θ,   y = r · sin θ',
          ],
        },
      },
      { say: 'Cameras are rich but need light, and give depth only with work. Lidar gives depth directly, in any light, but sees no color. Robots often carry both.' },
      { say: 'A 2D lidar spins and returns a list: at this angle, this range. Convert each to x and y in the robot’s frame and you have a map of the walls it sees.' },
      { say: 'Raw data is noisy. Glass and mirrors fool lidar, sunlight can swamp a camera, and a single reading can be wild.' },
      { say: 'The first fix is simple: compare neighbors and drop the odd one out.' },
      {
        check: {
          ask: 'Three neighboring lidar ranges on a wall read 2.01 m, 9.80 m and 2.03 m. What is the best way to treat the middle one?',
          replies: ['Average all three to 4.61 m', 'Treat it as an outlier and discard or replace it', 'Assume the wall has a deep hole', 'Believe it, since it is the farthest'],
          right: 1,
          why: 'Walls are smooth. A single reading 8 m off between two agreeing neighbors is almost surely a stray return. A median filter removes it. Averaging would invent a wall at 4.61 m.',
        },
      },
      {
        solve: {
          title: 'Distance from stereo',
          prompt: 'A stereo camera has f = 700 pixels and a baseline of 0.12 m. A point has a disparity of 21 pixels. How far away is it, in meters?',
          answer: 4,
          unit: 'm',
          hints: [
            'Use Z = f · B / d.',
            '700 × 0.12 = 84. Divide by 21.',
          ],
          solution: 'Z = f·B / d = 700 × 0.12 / 21 = 84 / 21 = 4.0 m. A disparity of 42 pixels would put it at 2.0 m.',
          after: 'Four meters. Notice a 1-pixel error in disparity matters more the farther away the point is.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does a robot get a distance from a camera, and how from a lidar?',
          example: 'From stereo cameras: the shift between two images, Z = fB/d. From lidar: time the echo and halve it, d = ct/2. A single camera needs a known object size.',
        },
      },
    ],
    recap: [
      'A camera image is a grid of numbers. The pinhole model links pixels to directions: u = c_x + f·X/Z.',
      'Known size gives distance from one camera: Z = f·W/w. Two cameras give it with the disparity: Z = f·B/d.',
      'Lidar times a laser echo: d = c·t/2. Each range and angle becomes x = r cos θ, y = r sin θ.',
      'Raw sensor data is noisy; filter outliers before trusting it.',
    ],
    words: [
      { term: 'pixel', means: 'one dot of an image, stored as a few numbers' },
      { term: 'focal length', means: 'the camera’s zoom, measured in pixels in these formulas' },
      { term: 'stereo vision', means: 'getting distance from two cameras a known distance apart' },
      { term: 'disparity', means: 'how far a point shifts between the two stereo images, in pixels' },
      { term: 'lidar', means: 'a sensor that measures distance by timing laser pulses' },
      { term: 'outlier', means: 'a reading far from its neighbors, probably a mistake' },
    ],
    homework: {
      deed: 'Measure distance from a photo with the pinhole formula',
      how: 'Photograph a door or a book of known width at a measured distance, say 2 m. Measure its width in pixels with any image viewer. Compute f = w·Z/W. Then move to 3 m, photograph it again, and predict its width in pixels with the same f. Compare.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'rob303-2',
    title: 'Where am I? Localization and mapping',
    minutes: 14,
    goals: [
      'Update a robot’s position from its wheel counts, and see why it drifts',
      'Combine two uncertain estimates into a better one',
      'Explain what a map is to a robot and what SLAM does',
    ],
    steps: [
      {
        say: 'A robot that cannot say where it is cannot plan a path. Today: how it works out its position, how that goes wrong, and how it fixes it.',
        board: {
          title: 'Localization and Mapping',
          lines: [
            'Dead reckoning: add up the motion',
            'Errors pile up: drift',
            'Fix drift with measurements of the world',
            'Fuse estimates by how uncertain each is',
            'A map is what the robot has seen',
          ],
        },
      },
      { say: 'Start with wheel encoders. They count ticks as a wheel turns. Ticks give turns, and turns times the circumference give the distance rolled.' },
      {
        say: 'Say a wheel has radius 0.05 m and 1,000 ticks per turn. A count of 2,500 ticks is 2.5 turns, so the wheel rolled 2.5 × 2π × 0.05, about 0.785 m.',
        board: {
          title: 'Odometry',
          lines: [
            'distance = ticks / ticks per turn × 2π r',
            '2500 / 1000 × 2π × 0.05 = 0.785 m',
            'Then update the pose each step:',
            'x ← x + d·cos θ,   y ← y + d·sin θ,   θ ← θ + Δθ',
          ],
        },
      },
      { say: 'This is dead reckoning: start from a known pose and add up every small move. The same method sailors used. It is simple, fast, and it drifts.' },
      { say: 'Why drift? Wheels slip on dust. Tires wear, so the radius shrinks.' },
      { say: 'A small heading error grows into a large sideways error, because every later meter goes the wrong way.' },
      {
        lab: {
          title: 'Dead reckoning on the table',
          at: 0,
          intro: 'Come to the demonstration table. A small rover sits on a taped floor map. We will drive it by encoder counts alone and see where it believes it is.',
          steps: [
            {
              do: 'Drive a 2 m square by encoder counts',
              see: 'The rover drives forward, turns 90°, four times. Its own estimate says it is back at the start, exactly on the tape cross.',
            },
            {
              do: 'Look at where it actually stopped',
              see: 'It sits about a hand’s width from the cross. Each turn slipped a little on the smooth floor, and the encoders cannot feel a slip: they count wheel turns, not ground covered.',
            },
            {
              do: 'Imagine a 2° heading error on a long run',
              ask: 'Heading is off by 2° and the robot drives 10 m. About how far sideways is it from where it thinks it is?',
              replies: ['About 0.35 m', 'About 3.5 m', 'About 0.035 m'],
              right: 0,
              why: 'Sideways error ≈ d × sin(2°) = 10 × 0.0349 = 0.35 m. A small angle matters more with distance: the error grows with every meter driven.',
            },
            {
              do: 'Let the rover see a known wall corner with its lidar',
              see: 'Its estimate jumps toward the truth when it matches the corner against the map. The drift is cut back.',
            },
            {
              do: 'Think about the fix',
              ask: 'Why does measuring a known landmark fix a drift that dead reckoning cannot?',
              replies: ['It ties the estimate to something outside the drifting count', 'It makes the encoders more accurate', 'It makes the rover drive more slowly'],
              right: 0,
              why: 'Dead reckoning only adds up its own motion, so its errors never get corrected. A measurement of a known thing in the world is a fresh, independent check.',
            },
          ],
          record: 'In your own words: why does dead reckoning drift, and what cures it?',
          after: 'Drift is not a bug in one robot. It is the nature of adding up small errors. The cure is looking outside.',
        },
      },
      { pause: 'Questions on odometry and drift? Fusion comes next, and it builds directly on that.' },
      {
        say: 'Now combine two guesses. Odometry puts the robot 10 m along a hallway, but is shaky: variance 4. A lidar says 12 m and is steadier: variance 1.',
        board: {
          title: 'Fuse two estimates (1D)',
          lines: [
            'Estimate 10 m, variance P = 4',
            'Measurement 12 m, variance R = 1',
            'Gain K = P / (P + R) = 4 / 5 = 0.8',
            'New estimate = 10 + 0.8 × (12 − 10) = 11.6 m',
            'New variance = (1 − K) · P = 0.8',
          ],
        },
      },
      { say: 'Look at what happened. The answer sits closer to the more trusted source. And the new variance, 0.8, is smaller than either one. Two guesses beat one.' },
      { say: 'That is the Kalman filter in its simplest form. Predict with the motion, so uncertainty grows.' },
      { say: 'Then update with a measurement, so uncertainty shrinks. Repeat forever.' },
      { say: 'For worlds that are not simple bell curves, another method is the particle filter:' },
      { say: 'hundreds of guesses of the pose, each scored by how well it matches what the sensors see.' },
      {
        check: {
          ask: 'A robot’s estimate has variance 1 and a measurement has variance 9. The gain is P/(P+R). About how far toward the measurement does the estimate move?',
          replies: ['Most of the way, 90%', 'Halfway', 'About 10% of the way', 'Not at all'],
          right: 2,
          why: 'K = 1 / (1 + 9) = 0.1. The measurement is much noisier than the estimate, so it only nudges it. A trusted estimate resists a noisy reading.',
        },
      },
      {
        check: {
          ask: 'A rover’s wheels slip on wet tile, so its odometry reports more distance than it really moved. What does matching the lidar to the map do?',
          replies: ['Nothing, the odometry is final', 'It pulls the pose estimate back toward the truth', 'It speeds up the wheels', 'It erases the map'],
          right: 1,
          why: 'Odometry alone cannot feel the slip. Matching what the lidar sees to the map gives an independent measurement, and fusing it cuts the error back, which is what localization is for.',
        },
      },
      {
        say: 'Now the map. An occupancy grid cuts the world into cells, each with a chance of being solid. A beam frees the cells along it and marks its end.',
        board: {
          title: 'Occupancy grid',
          lines: [
            'Cells: unknown, free, or occupied',
            'A beam from the robot to a hit:',
            '   cells along the beam get more free',
            '   the cell at the end gets more occupied',
            'Repeat from many positions: a map appears',
          ],
        },
      },
      { say: 'But mapping needs the robot’s position, and finding the position needs a map.' },
      { say: 'Doing both at once is SLAM: simultaneous localization and mapping. It is a classic robotics problem.' },
      {
        solve: {
          title: 'Fuse a measurement',
          prompt: 'A robot’s position estimate is 20 m with variance 9. A measurement says 23 m with variance 3. Using gain K = P/(P+R), what is the new estimate, in meters?',
          answer: 22.25,
          tolerance: 0.05,
          unit: 'm',
          hints: [
            'K = 9 / (9 + 3) = 0.75.',
            'New estimate = 20 + K × (23 − 20).',
          ],
          solution: 'K = P/(P+R) = 9/12 = 0.75. New estimate = 20 + 0.75 × (23 − 20) = 20 + 2.25 = 22.25 m. The new variance is (1 − 0.75) × 9 = 2.25, smaller than both.',
          after: 'Twenty-two and a quarter. It leaned toward the measurement because the estimate was the shakier one.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a robot that only counts wheel turns drifts, and how a Kalman filter reduces the problem.',
          look: ['drift', 'error', 'measurement', 'uncertainty', 'predict'],
          model: 'Wheel counting only adds small motions, so slips and heading errors pile up with no correction. A Kalman filter predicts with the motion, which grows uncertainty, then updates with measurements of the world, weighting each by how certain it is, which shrinks the uncertainty.',
        },
      },
    ],
    recap: [
      'Odometry turns wheel ticks into distance: ticks ÷ ticks per turn × 2πr. Adding up moves is dead reckoning.',
      'Dead reckoning drifts, because slips and heading errors accumulate and nothing corrects them.',
      'Fusing an estimate with a measurement weights each by trust: K = P/(P+R), and the result is more certain than either.',
      'An occupancy grid is a map of free and occupied cells; SLAM builds the map while finding the robot’s place in it.',
    ],
    words: [
      { term: 'odometry', means: 'estimating motion from wheel encoder counts' },
      { term: 'dead reckoning', means: 'finding position by adding up the moves from a known start' },
      { term: 'drift', means: 'the slow growth of position error over time' },
      { term: 'Kalman filter', means: 'a method that blends a prediction with a measurement by how uncertain each is' },
      { term: 'occupancy grid', means: 'a map of cells marked free, occupied or unknown' },
      { term: 'SLAM', means: 'building a map while working out where the robot is in it' },
    ],
    homework: {
      deed: 'Walk a measured square and see your own drift',
      how: 'Mark a start spot. With a friend nearby to keep you safe, close your eyes in an empty room and walk 5 steps, turn 90°, repeat four times, aiming to end where you began. Measure how far off you finish. That distance is your dead-reckoning error.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'rob303-3',
    title: 'Planning a path around obstacles',
    minutes: 14,
    goals: [
      'Turn a map into a graph a planner can search',
      'Find a shortest path by hand with a wavefront, and describe A*',
      'Explain why robots inflate obstacles and when to use sampling planners',
    ],
    steps: [
      {
        say: 'The robot knows the map and where it stands. Now: how does it get from here to there without hitting anything? That is path planning.',
        board: {
          title: 'Path Planning',
          lines: [
            'Map → grid of free and blocked cells',
            'Search the grid for a short route',
            'A*: cost so far + a guess of the cost to go',
            'Inflate obstacles by the robot’s size',
            'Many joints: sample instead (RRT)',
          ],
        },
      },
      { say: 'Cut the world into a grid. Each cell is free or blocked.' },
      { say: 'A move goes from a cell to a free neighbor. Now a path is a list of cells, and planning is search.' },
      {
        say: 'The simplest search ripples outward. Number the start 0, its free neighbors 1, theirs 2. When the goal gets a number, that is the distance.',
        board: {
          title: 'Wavefront on a grid (# is a wall)',
          lines: [
            'S # . .      Start at the top left, goal on the right.',
            '. # . G      The wall in column 1 (counting from 0)',
            '. # . .      forces a detour through the bottom row.',
            '. . . .      Number by steps, spreading from S.',
          ],
        },
      },
      { say: 'To get the path, walk back from the goal. At each cell step to a neighbor numbered one lower.' },
      { say: 'You arrive at the start. That is the shortest route, and breadth-first search finds it.' },
      {
        lab: {
          title: 'Run the wavefront by hand',
          at: 0,
          intro: 'Come to the demonstration table. A four-by-four grid is taped on it, with the wall as on the board. Chalk in your numbers.',
          steps: [
            {
              do: 'Write 0 on the start cell',
              see: 'Its neighbors, the one below it, get 1. The cell to its right is a wall, so the wave cannot go that way.',
            },
            {
              do: 'Spread the numbers down and along the bottom row',
              see: 'Down the left column: 1, 2, 3. Along the bottom row: 4 at column 1, 5 at column 2. The wave goes around the wall, never through it.',
            },
            {
              do: 'Keep spreading to the goal',
              ask: 'The wave reaches the goal on the right with the number 8. What does 8 tell you?',
              replies: ['The shortest path is 8 steps', 'There are 8 walls', 'It takes 8 seconds'],
              right: 0,
              why: 'Each ripple is one more step from the start, so the number is the fewest steps. Here the wall forces a detour: a straight line would be only 4.',
            },
            {
              do: 'Trace back from the goal to the start',
              see: 'At each cell step to the neighbor numbered one less. You retrace back through column 2, along the bottom row, and up column 0. That list of cells is the path.',
            },
            {
              do: 'Inflate the walls by the robot’s half-width',
              ask: 'A doorway is exactly as wide as the robot. After inflating walls by the robot’s radius, what does the planner see?',
              replies: ['The doorway is blocked, so the path avoids it', 'The doorway is wider', 'Nothing changes'],
              right: 0,
              why: 'Inflating each obstacle by the robot’s radius lets the planner treat the robot as a single point. A gap with no room to spare closes up, which is just what a tight fit means.',
            },
          ],
          record: 'In your own words: how did the numbers find the shortest path, and why did we inflate the walls?',
          after: 'That wavefront is the idea behind Dijkstra and A*. Real planners just run it faster.',
        },
      },
      { pause: 'Any questions? The wavefront is the base for everything else in this lesson.' },
      {
        say: 'The wave spreads even away from the goal. A* adds a guess to steer it. Rank each cell by f = g + h: g the cost so far, h a guess at the cost to go.',
        board: {
          title: 'A* search',
          lines: [
            'f = g + h',
            'g = steps taken from the start',
            'h = a guess of the steps left to the goal',
            'h must never overestimate (admissible)',
            'Grid, 4 moves: h = |Δrow| + |Δcol|',
          ],
        },
      },
      { say: 'Always expand the cell with the lowest f. If h never overestimates, A* still returns a shortest path, but looks at far fewer cells than the wavefront.' },
      { say: 'For a grid with four-way moves, Manhattan distance works for h.' },
      { say: 'In an open field, straight-line distance does. A bad guess can mislead the search, so the rule matters.' },
      {
        check: {
          ask: 'An A* cell has g = 5 steps taken. The goal is 2 rows and 3 columns away on a 4-move grid. What is f?',
          replies: ['5', '8', '10', '13'],
          right: 2,
          why: 'h is the Manhattan distance: 2 + 3 = 5. So f = g + h = 5 + 5 = 10. Using only g (5) is the wavefront; using only h ignores the cost already paid.',
        },
      },
      {
        check: {
          ask: 'A doorway is 0.8 m wide, the robot 0.7 m. The planner inflates walls by the radius, 0.35 m, plus a 0.1 m safety margin. What follows?',
          replies: ['The doorway stays open with room to spare', 'The planner sees the doorway as blocked', 'The planner sees it as 1.5 m wide', 'The planner ignores walls'],
          right: 1,
          why: 'Inflating each side by 0.35 + 0.1 = 0.45 m would need 0.9 m of clear gap, and the door has only 0.8 m. The planner marks it blocked, which keeps the robot from scraping through.',
        },
      },
      {
        say: 'A grid suits a wheeled robot in a plane. An arm has six joints, so six dimensions: 100 cells a side would need 10¹² cells. Far too many.',
        board: {
          title: 'Sampling planners',
          lines: [
            'Grid size explodes with joints (curse of dimensionality)',
            'RRT: grow a random tree from the start',
            'Each new branch must be collision-free',
            'Stop when the tree reaches the goal',
            'Finds a path, not always the shortest',
          ],
        },
      },
      { say: 'Instead we sample. A planner called RRT grows a random tree of safe moves until a branch reaches the goal.' },
      { say: 'The path is rough, so it is smoothed afterward.' },
      { say: 'A plan is only as good as the map.' },
      { say: 'If a person steps in the way, the robot must replan, so real systems run a fast local planner on top of a slower global one.' },
      {
        solve: {
          title: 'Shortest path on the grid',
          prompt: 'A 4×4 grid has a wall filling column 1 in rows 0, 1 and 2 (columns and rows counted from 0). The robot starts at row 0, column 0 and must reach row 1, column 3. Moves are up, down, left, right. What is the fewest moves?',
          answer: 8,
          unit: 'moves',
          hints: [
            'The wall blocks column 1 except in row 3, so the path must pass through row 3, column 1.',
            'Down 3 and right 2 to pass the wall, then up 2 and right 1 to the goal. Add them.',
          ],
          solution: 'From (0,0) down to (3,0): 3 moves. Right to (3,1) and (3,2): 2 moves. Up to (1,2): 2 moves. Right to (1,3): 1 move. Total 8. The straight-line Manhattan distance was only 1 + 3 = 4, so the wall doubles the trip.',
          after: 'Eight. A greedy robot heading straight at the goal would hit the wall and get stuck, which is why we plan.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is search on a map better than driving straight at the goal, and what does A* add to the wavefront?',
          example: 'Search finds a route around walls that driving straight would get stuck on. A* adds a guess of the distance left (h), so it expands the most promising cells first and checks far fewer.',
        },
      },
    ],
    recap: [
      'A map becomes a grid of free and blocked cells; a path is a list of free cells, found by search.',
      'A wavefront numbers cells by steps from the start; the goal’s number is the shortest path length.',
      'A* ranks cells by f = g + h and, if h never overestimates, still finds a shortest path with far less searching.',
      'Inflate obstacles by the robot’s radius. With many joints, grids explode, so sampling planners like RRT take over.',
    ],
    words: [
      { term: 'path planning', means: 'finding a safe route from a start to a goal' },
      { term: 'A*', means: 'a search that ranks cells by cost so far plus a guess of the cost to go' },
      { term: 'heuristic', means: 'the guess of the cost left to the goal' },
      { term: 'admissible', means: 'a heuristic that never overestimates the true cost' },
      { term: 'inflation', means: 'growing obstacles by the robot’s radius so it can be treated as a point' },
      { term: 'RRT', means: 'a planner that grows a random tree of safe moves toward the goal' },
    ],
    homework: {
      deed: 'Plan a route through a maze on graph paper by wavefront',
      how: 'Draw a 10 by 10 grid on graph paper and shade about 25 squares as walls. Mark a start and a goal. Number cells outward from the start by steps until the goal is numbered, then trace back. Check with your finger that no step goes through a wall.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'rob303-4',
    title: 'Building an autonomous mission',
    minutes: 14,
    goals: [
      'Put sensing, localization, planning and action into one loop',
      'Lay out a mission as a state machine with fault handling',
      'Say how timeouts, watchdogs and reserves keep a robot safe',
    ],
    steps: [
      {
        say: 'You now have the pieces: sensing, localization, planning, and the arm from 301 and 302. Today we wire them into a mission that runs without a person.',
        board: {
          title: 'An Autonomous Mission',
          lines: [
            'The loop: sense → localize → plan → act',
            'A mission = states and the rules to move between them',
            'Plan for failure: retries, timeouts, faults',
            'Safe by default: stop when unsure',
          ],
        },
      },
      {
        say: 'Every autonomous robot runs one loop. Sense the world. Work out where you are. Plan what to do. Act. Then sense again, because the world has changed.',
        board: {
          title: 'The autonomy loop',
          lines: [
            'Sense: camera, lidar, encoders',
            'Localize: where am I on the map?',
            'Plan: a path, then the next move',
            'Act: motors, arm, gripper',
            'Repeat, each part at its own rate',
          ],
        },
      },
      { say: 'The loop runs at different speeds. Motor control may run a thousand times a second.' },
      { say: 'Planning may run a few times a second. Mapping may run once a second.' },
      {
        say: 'A mission is more than one loop: it is a sequence of jobs. A neat way to write it is a state machine: states, and what moves the robot between them.',
        board: {
          title: 'Fetch-a-box state machine',
          lines: [
            'SEARCH  → box seen          → APPROACH',
            'APPROACH → close enough      → GRASP',
            'GRASP   → box held           → RETURN',
            'RETURN  → at the drop point  → RELEASE → DONE',
            'Any state → fault            → FAULT (stop safely)',
          ],
        },
      },
      { say: 'Each state does one job, and its exits are explicit.' },
      { say: 'That makes the robot easy to reason about, easy to test, and easy for a person to read at two in the morning.' },
      {
        lab: {
          title: 'Run the pick mission on the arm bench',
          at: 1,
          intro: 'Come to the arm bench. The wrist camera, the arm and a small tray are wired into one mission. Mina will start it, and we will watch the state display.',
          steps: [
            {
              do: 'Start the mission',
              see: 'The display reads SEARCH. The wrist camera sweeps the bench, the red blob appears, and the state flips to APPROACH.',
            },
            {
              do: 'Watch the approach',
              see: 'The camera gives the cube’s direction and range. Inverse kinematics from 301 turns that into joint angles, and the arm lowers over the cube. State: GRASP.',
            },
            {
              do: 'Make the first grasp slip',
              ask: 'The cube slips from the jaws. What should the mission do?',
              replies: ['Retry a few times, then raise a fault and stop safely', 'Retry forever', 'Ignore it and carry on to RETURN'],
              right: 0,
              why: 'A bounded retry handles a one-off slip. Retrying forever hides a real problem and may damage something. Carrying on empty-handed is a wrong result reported as success.',
            },
            {
              do: 'Cover the camera lens for three seconds',
              see: 'Detections stop. After the timeout the watchdog trips, the arm holds still, the state becomes FAULT and an amber light comes on. Nothing moves until a person resets it.',
            },
            {
              do: 'Ask why the timeouts exist',
              ask: 'Why do timeouts and watchdogs matter in a mission?',
              replies: ['A robot that acts on stale data or waits forever is unsafe or stuck', 'They save battery', 'They make the code shorter'],
              right: 0,
              why: 'Sensors fail and the world surprises you. A timeout turns “nothing is happening” into a decision. When unsure, the safe default is to stop.',
            },
          ],
          record: 'In your own words: what did the mission do when something went wrong, and why was that a good choice?',
          after: 'Good autonomy is mostly the failure path. The success path is the easy part.',
        },
      },
      { pause: 'Questions? Failure handling is the part new engineers underestimate, so ask freely.' },
      {
        say: 'Safety is built in layers. A hardware emergency stop cuts power whatever the software says. Software adds limits and watchdogs. Never trust one layer.',
        board: {
          title: 'Layers of safety',
          lines: [
            'Hardware e-stop: cuts power, independent of software',
            'Speed and force limits, fenced zones',
            'Watchdog: no heartbeat in time → stop',
            'Fault state: stop, say why, wait for a person',
            'Battery reserve: always keep enough to get home',
          ],
        },
      },
      { say: 'Near people, speed and force limits matter most. Factory robots are fenced or fitted with light curtains.' },
      { say: 'Robots meant to work beside people use limited force and follow safety standards, such as ISO 10218.' },
      { say: 'Test in layers too. First in a simulator, where mistakes are free.' },
      { say: 'Then slow, on the real robot, with someone at the e-stop. Only then at full speed. And log everything.' },
      { say: 'Many labs build missions on ROS 2, the Robot Operating System:' },
      { say: 'small programs called nodes that publish and subscribe to messages. It is real, widely used, and free to learn.' },
      {
        check: {
          ask: 'A delivery robot loses its lidar feed in the middle of a corridor. What should a well-designed mission do?',
          replies: ['Keep driving at full speed on odometry', 'Stop safely, flag a fault and wait or ask for help', 'Turn around and race home', 'Switch to a random walk'],
          right: 1,
          why: 'With no view of the world and drift building up, driving on is a gamble. The safe default is to stop, report, and wait. Recovery can be added, but stopping is never wrong.',
        },
      },
      {
        check: {
          ask: 'Which of these belongs in a robot’s SEARCH state exit rule?',
          replies: ['If the battery is low, forget the box', 'If a box is detected with enough confidence, go to APPROACH', 'If a person walks by, grasp them', 'If the code compiles, start moving'],
          right: 1,
          why: 'An exit rule says which observation moves the robot to the next job. Low battery is a global rule that cuts across states, not a SEARCH exit. Confidence in the detection is a sensible trigger.',
        },
      },
      {
        solve: {
          title: 'How far can it go and come back?',
          prompt: 'A rover has a 40 Wh battery and must never use the last 25%. It draws 30 W while driving at 0.5 m/s. It will go out to a point and return the same way. How far out can that point be, in meters?',
          answer: 900,
          unit: 'm',
          hints: [
            'Usable energy: 75% of 40 Wh = 30 Wh. At 30 W that is 1 hour of driving.',
            '1 hour is 3,600 s at 0.5 m/s: 1,800 m in all. That is the round trip.',
          ],
          solution: 'Usable energy is 0.75 × 40 = 30 Wh. At 30 W it lasts 1 h = 3,600 s. Distance driven is 3,600 × 0.5 = 1,800 m round trip, so the point can be 900 m out.',
          after: 'Nine hundred meters. In practice you would shave it further for slopes, turning, and a battery that ages.',
        },
      },
      {
        note: {
          prompt: 'In your own words: choose a mission for a robot (a vacuum, a warehouse cart, a lawn mower) and list its states and one fault it must handle.',
          example: 'A lawn mower: MOW, AVOID, RETURN TO DOCK, CHARGE. Fault: it is lifted or tilted, so the blades must stop at once.',
        },
      },
    ],
    recap: [
      'Autonomy is a loop: sense, localize, plan, act, then sense again, each part at its own speed.',
      'A mission is a state machine: states, explicit exits, and a fault state that stops safely.',
      'Retries are bounded, sensors get timeouts, and a watchdog stops the robot when something goes quiet.',
      'Safety is layered: a hardware e-stop, limits, a battery reserve, and testing in simulation before the real robot.',
    ],
    words: [
      { term: 'state machine', means: 'a program written as a few states and the events that move it between them' },
      { term: 'watchdog', means: 'a timer that stops the robot if the software stops reporting in' },
      { term: 'fault', means: 'a state the robot enters to stop safely when something goes wrong' },
      { term: 'emergency stop', means: 'a hardware switch that cuts power regardless of software' },
      { term: 'ROS 2', means: 'a common robot software framework of nodes that pass messages' },
      { term: 'simulation', means: 'testing a robot’s software in a virtual world first' },
    ],
    homework: {
      deed: 'Draw the state machine for a robot you know',
      how: 'Pick a robot vacuum, a dishwasher or a traffic light. On paper, draw its states as boxes and its exits as arrows with the event written on each. Add at least one fault state and say what the machine does there. Show it to someone and see if they can follow it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A camera has f = 500 pixels. A 10 cm wide box appears 25 pixels wide. How far away is it?',
    replies: ['1 m', '5 m', '20 m', '2 m'],
    right: 3,
    why: 'Z = f·W / w = 500 × 0.10 / 25 = 2 m. Halving the apparent width would double the distance.',
  },
  {
    ask: 'In stereo, f = 600 px and B = 0.10 m. A point has a disparity of 12 px. What is its depth?',
    replies: ['5 m', '2 m', '7.2 m', '0.5 m'],
    right: 0,
    why: 'Z = f·B / d = 600 × 0.10 / 12 = 5 m. Multiplying d into the numerator instead is the common slip; distance goes down as disparity goes up.',
  },
  {
    ask: 'A lidar pulse returns after 40 nanoseconds. About how far away is the surface? (Light travels 3 × 10⁸ m/s.)',
    replies: ['1.2 m', '12 m', '3 m', '6 m'],
    right: 3,
    why: 'd = c·t/2 = 3 × 10⁸ × 40 × 10⁻⁹ / 2 = 6 m. Forgetting the halving gives 12 m, the whole trip out and back.',
  },
  {
    ask: 'A lidar returns r = 4 m at an angle of 30° from the robot’s x-axis. What is the point’s y-coordinate?',
    replies: ['2.0 m', '3.46 m', '4.0 m', '1.15 m'],
    right: 0,
    why: 'y = r·sin θ = 4 × 0.5 = 2.0 m, and x = 4 × cos 30° = 3.46 m. Swapping sine and cosine gives the wrong 3.46 for y.',
  },
  {
    ask: 'A robot’s wheel has radius 0.1 m and the encoder gives 500 ticks per turn. After 1,000 ticks, how far has the wheel rolled?',
    replies: ['0.31 m', '0.63 m', '1.26 m', '2.0 m'],
    right: 2,
    why: '1,000 ticks is 2 turns, and one turn is 2π × 0.1 = 0.628 m, so 1.26 m. Forgetting the 2π gives 0.2 m, and one turn only gives 0.63 m.',
  },
  {
    ask: 'Why does a robot using only wheel odometry get less certain of its position over time?',
    replies: ['Encoders wear out on a schedule', 'Wheel counts get larger and overflow', 'GPS satellites move away', 'Small errors in each step add up and nothing corrects them'],
    right: 3,
    why: 'Each step’s small error, from slip or a slightly wrong radius, is added to the last and never checked. Heading errors especially grow with distance. Outside measurements are the cure.',
  },
  {
    ask: 'An estimate has variance 2 and a measurement has variance 6. The estimate is 10 and the measurement is 14. What is the fused estimate? (K = P/(P+R).)',
    replies: ['10', '11', '12', '13'],
    right: 1,
    why: 'K = 2 / (2 + 6) = 0.25. New estimate = 10 + 0.25 × (14 − 10) = 11. The steadier estimate pulls the result toward itself.',
  },
  {
    ask: 'On a 4-move grid, the wavefront numbers the goal cell 12. What does that tell you?',
    replies: ['The goal is 12 cells in a straight line away', 'There are 12 obstacles', 'The shortest path has 12 steps', 'It takes 12 seconds'],
    right: 2,
    why: 'Each ripple adds one step from the start, so the goal’s number is the fewest steps. A straight-line distance could be much less if walls force a detour.',
  },
  {
    ask: 'In A*, a cell has g = 7 and its heuristic h = 4. A neighboring cell has g = 5 and h = 8. Which does A* expand first?',
    replies: ['The second, with f = 13', 'The first, with f = 11', 'Both at once', 'Neither; it needs g only'],
    right: 1,
    why: 'f = g + h: 7 + 4 = 11 and 5 + 8 = 13. A* always expands the lowest f, here the first. The second looks cheap so far but has farther to go.',
  },
  {
    ask: 'A mission’s watchdog does not hear from the perception software for a full second. What should it do?',
    replies: ['Wait quietly in case it comes back', 'Drive faster to leave the area', 'Stop the robot safely and enter the fault state', 'Restart the arm’s motors while it moves'],
    right: 2,
    why: 'No news means the robot is acting blind. The safe default is to stop and report, so a person can look. Waiting silently or speeding up both gamble on data that is not there.',
  },
];
