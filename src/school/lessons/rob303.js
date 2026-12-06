// ROB 303 — Robot Perception & Autonomy. Professor Hiroshi Tanigawa, the Servo
// Shop, in the Proving Works. Sixteen lessons in four units and the final test; the shape is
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

  // ═════════════════════ Unit 2 · Practice ═════════════════════
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'rob303-5',
    title: 'Practice: from sensor readings to the map',
    minutes: 13,
    goals: [
      'Move a lidar point from the robot’s frame into the world frame',
      'Estimate how stereo depth error grows with distance',
      'Catch the common unit, angle and halving slips in sensor data',
    ],
    steps: [
      {
        say: 'Unit two is practice. You met the formulas in unit one. Now you use them on harder cases, check your own answers, and learn the usual mistakes.',
        board: {
          title: 'Unit 2 · Practice: Sensor Data',
          lines: [
            'A worked example, then you, then on your own',
            'Robot frame → world frame',
            'How stereo error grows with distance',
            'Units, angles and halving: the usual slips',
          ],
        },
      },
      { say: 'A lidar point in the robot’s frame is only half the job. To put it on a map you need it in the world frame, and that takes the robot’s pose.' },
      {
        say: 'Here is the recipe. Rotate the point by the robot’s heading, then shift it by the robot’s position. Rotate first, then shift.',
        board: {
          title: 'Robot frame → world frame',
          lines: [
            'Pose: robot at (x_r, y_r), heading θ_r',
            'Point in the robot frame: (p_x, p_y)',
            'x_w = x_r + p_x·cos θ_r − p_y·sin θ_r',
            'y_w = y_r + p_x·sin θ_r + p_y·cos θ_r',
          ],
        },
      },
      { say: 'Worked example. The robot is at (2, 1) facing 90°, along the world’s y-axis. The lidar sees a wall point 3 m dead ahead: (3, 0) in its frame.' },
      { say: 'x_w = 2 + 3·cos 90° − 0 = 2. y_w = 1 + 3·sin 90° + 0 = 4. The wall point is at (2, 4). Ahead of a robot facing up is up. It makes sense.' },
      {
        check: {
          ask: 'A robot at (0, 0) faces 180°. Its lidar sees a point at (2, 0) in the robot frame. Where is the point in the world?',
          replies: ['(2, 0)', '(−2, 0)', '(0, 2)', '(0, −2)'],
          right: 1,
          why: 'Facing 180° means facing the world’s −x direction. x_w = 0 + 2·cos 180° = −2, y_w = 0 + 2·sin 180° = 0. Always ask: does the point land where the robot is facing?',
        },
      },
      { say: 'Now try it on a real robot. Watch for the one mistake almost everyone makes the first time they code this.' },
      {
        lab: {
          title: 'Put lidar hits on the floor map',
          at: 0,
          intro: 'Come to the demonstration table. The rover sits on the taped floor map, turned to face a box. Its lidar shows the hits in its own frame.',
          steps: [
            {
              do: 'Read the rover’s pose from the tape',
              see: 'The rover sits at (1.0, 0.5) m on the grid, nose pointing along the y-axis, so its heading is 90°.',
            },
            {
              do: 'Read the nearest lidar hit',
              see: 'Straight ahead at 1.5 m: (1.5, 0) in the rover’s frame. That is the face of the box.',
            },
            {
              do: 'Convert it to the world frame',
              ask: 'Where is the face of the box on the floor map?',
              replies: ['(1.0, 2.0)', '(2.5, 0.5)', '(1.5, 1.0)'],
              right: 0,
              why: 'x_w = 1.0 + 1.5·cos 90° = 1.0, y_w = 0.5 + 1.5·sin 90° = 2.0. Forgetting to rotate gives (2.5, 0.5), a box off to the rover’s side.',
            },
            {
              do: 'Check with the tape measure',
              see: 'The front of the box sits on the 2.0 m line, right in front of the rover. The math and the tape agree.',
            },
            {
              do: 'Feed the heading in degrees to cos()',
              see: 'The program draws the box somewhere wild. Most code libraries take radians, so cos(90) treats 90 as radians. Convert first: θ·π/180.',
            },
          ],
          record: 'In your own words: what are the two moves that take a point from the robot’s frame to the world, and in what order?',
          after: 'Rotate, then shift. And radians in the code. Those two habits will save you hours.',
        },
      },
      { pause: 'Questions on frames before we look at how good stereo depth really is?' },
      {
        say: 'Now stereo, a step harder. Disparity is measured to about half a pixel. A small disparity error turns into a big depth error far away.',
        board: {
          title: 'Stereo depth error',
          lines: [
            'Z = f·B / d',
            'ΔZ ≈ Z² · Δd / (f·B)',
            'The error grows with the square of distance',
            'Twice as far → four times the error',
            'Fix: a wider baseline B or a longer focal length f',
          ],
        },
      },
      { say: 'Worked example. f = 700 px and B = 0.12 m, so f·B = 84. At 2 m with a half-pixel error: ΔZ ≈ 4 × 0.5 / 84, about 2.4 cm. Fine for grasping.' },
      { say: 'At 8 m the same half pixel gives 64 × 0.5 / 84, about 38 cm. That is why stereo is used up close, and lidar or radar farther out.' },
      {
        solve: {
          title: 'Depth error at five meters',
          prompt: 'Your turn. The same stereo camera: f = 700 px, B = 0.12 m. A point is 5 m away and the disparity is off by 0.5 px. About how large is the depth error, in meters? Use ΔZ ≈ Z²·Δd / (f·B).',
          answer: 0.149,
          tolerance: 0.003,
          unit: 'm',
          hints: [
            'f·B = 700 × 0.12 = 84.',
            'Z² = 25, and 25 × 0.5 = 12.5. Divide by 84.',
          ],
          solution: 'ΔZ ≈ Z²·Δd / (f·B) = 25 × 0.5 / 84 = 12.5 / 84 ≈ 0.149 m, about 15 cm. At 2.5 m it would be a quarter of that, about 3.7 cm.',
          after: 'About fifteen centimeters. Good enough to avoid a wall, not good enough to pick up a cup.',
        },
      },
      { say: 'Notice the square. More care cannot fix a far measurement. You change the hardware: a wider baseline, a longer lens, or another sensor.' },
      {
        say: 'Now the slips. These are the mistakes real engineers make with sensor data, and each one has a quick check that catches it.',
        board: {
          title: 'The usual slips',
          lines: [
            'Degrees fed to a function that wants radians',
            'Millimeters mixed with meters',
            'Lidar time not halved: everything twice as far',
            'Rotate and shift done in the wrong order',
            'Check: does the point land where you can see it?',
          ],
        },
      },
      { say: 'Most lidar drivers report meters, but some report millimeters. Read the datasheet. In ROS 2, a LaserScan message is in meters and radians.' },
      { say: 'The best habit is a sanity check. Pick one reading you can see with your own eyes, measure it with a tape, and compare it with what your code says.' },
      {
        check: {
          ask: 'Your code puts a wall 6 m away. The tape says 3 m. Which slip is the likeliest cause?',
          replies: ['The time of flight was not halved', 'The heading was in radians', 'The baseline was too wide', 'The wall is made of glass'],
          right: 0,
          why: 'Exactly double points to the out-and-back trip: d = c·t/2. A radians slip scatters points at odd angles; it does not neatly double the range.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the three slips you are most likely to make with sensor data, and one quick check for each.',
          example: 'Degrees vs radians: check one point straight ahead. Units: compare one range with a tape. Lidar halving: a reading exactly twice the tape means I missed it.',
        },
      },
    ],
    recap: [
      'To map a sensor point, rotate it by the robot’s heading, then shift it by the robot’s position.',
      'Stereo depth error grows with the square of distance: ΔZ ≈ Z²·Δd / (f·B).',
      'The usual slips are degrees for radians, millimeters for meters, and a lidar time not halved.',
      'Check one reading you can see against a tape measure before you trust the code.',
    ],
    words: [
      { term: 'frame', means: 'a set of axes that positions are measured from, such as the robot’s or the world’s' },
      { term: 'pose', means: 'a robot’s position and heading together' },
      { term: 'world frame', means: 'the fixed frame of the map, which does not move with the robot' },
      { term: 'radian', means: 'the angle unit most code uses; 180° is π radians' },
      { term: 'depth error', means: 'how far a measured distance may be from the true one' },
      { term: 'sanity check', means: 'a quick test of an answer against something you know is true' },
    ],
    homework: {
      deed: 'Map three objects in a room by the rotate-then-shift formulas',
      how: 'Pick a corner of a room as the origin, with the x-axis along one wall. Stand somewhere, measure your position from the corner, and note which way you face (a phone compass app helps). Measure the distance and the angle to three objects from where you stand. Convert each to world (x, y) with the rotate-then-shift formulas. Then measure the objects from the corner with a tape and write down each error.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'rob303-6',
    title: 'Practice: odometry and the Kalman filter by hand',
    minutes: 14,
    goals: [
      'Work out a two-wheeled robot’s turn from how far each wheel rolled',
      'Run two full predict-and-update cycles of a 1D Kalman filter',
      'Spot the classic filter mistakes and guard against outliers',
    ],
    steps: [
      {
        say: 'More practice, this time on localization. You will run the math a robot runs ten times a second, by hand, until it feels routine.',
        board: {
          title: 'Odometry and Filtering in Practice',
          lines: [
            'Two wheels: the difference turns the robot',
            'Predict: move, and uncertainty grows',
            'Update: measure, and uncertainty shrinks',
            'Two full cycles by hand',
            'The filter mistakes people make',
          ],
        },
      },
      {
        say: 'Most small robots are differential drive: two driven wheels on one axle, like a robot vacuum. They turn by rolling the wheels different distances.',
        board: {
          title: 'Differential drive',
          lines: [
            'd = (d_R + d_L) / 2      distance of the center',
            'Δθ = (d_R − d_L) / b      turn, in radians',
            'b = track width, wheel to wheel',
            'Right wheel farther → turns left (counterclockwise)',
          ],
        },
      },
      { say: 'Worked example. Track width 0.30 m. The left wheel rolls 0.50 m, the right wheel 0.62 m. The center moves (0.62 + 0.50) / 2 = 0.56 m.' },
      { say: 'The turn is (0.62 − 0.50) / 0.30 = 0.4 radians, about 23° to the left. Radians come out because we divided a length by a length.' },
      {
        check: {
          ask: 'Track width 0.25 m. Both wheels roll 0.40 m. What are the distance and the turn?',
          replies: ['0.40 m, no turn', '0.80 m, no turn', '0.40 m, a turn of 1.6 rad', '0.20 m, no turn'],
          right: 0,
          why: 'Equal wheels mean a straight line: d = (0.40 + 0.40)/2 = 0.40 m and Δθ = 0. Adding instead of averaging gives the 0.80 m slip.',
        },
      },
      { say: 'A real gotcha: track width is measured where the tires touch the floor. A few millimeters off, and every turn comes out a little wrong.' },
      { say: 'So builders calibrate it. Spin the robot ten full turns in place, compare with what the encoders claim, and correct b until they agree.' },
      {
        lab: {
          title: 'Calibrate the rover’s track width',
          at: 0,
          intro: 'Come to the demonstration table. The rover believes its track width is 0.30 m. We will spin it in place and find out if that is right.',
          steps: [
            {
              do: 'Command ten full turns in place',
              see: 'The wheels spin in opposite directions. The rover’s own estimate counts exactly ten turns, 3,600°, and it stops.',
            },
            {
              do: 'Look at the tape mark on its nose',
              see: 'The mark has gone past the start line. The rover really turned ten turns plus about 36°, a little more than it believes.',
            },
            {
              do: 'Work out the correction',
              ask: 'The rover turned 3,636° while its math said 3,600°. Should the track width in the code go up or down?',
              replies: ['Down, to about 0.297 m', 'Up, to about 0.303 m', 'Leave it; the error is small'],
              right: 0,
              why: 'Δθ = (d_R − d_L)/b. The real turn was larger, so the true b is smaller: 0.30 × 3,600 / 3,636 ≈ 0.297 m. Ten turns make a 1% error easy to see.',
            },
            {
              do: 'Rerun with the new track width',
              see: 'The nose mark stops within a degree or two of the start line. One number changed, and every future turn got better.',
            },
          ],
          record: 'In your own words: why spin ten turns instead of one to calibrate?',
          after: 'Calibrating before you filter is cheap. No filter can fully fix a wrong number baked into the model.',
        },
      },
      { pause: 'Questions on the wheels? Next we run the filter, which takes these motions as its prediction.' },
      {
        say: 'Now the full Kalman cycle in one dimension. Unit one showed the update. The prediction is the other half, and it is just as simple.',
        board: {
          title: 'One Kalman cycle (1D)',
          lines: [
            'Predict: x ← x + u,    P ← P + Q',
            'Update:  K = P / (P + R)',
            '         x ← x + K·(z − x),   P ← (1 − K)·P',
            'u = the move, Q = motion noise',
            'z = the measurement, R = its noise',
          ],
        },
      },
      { say: 'Worked example. Start at x = 0 with P = 1. Drive 2 m with motion noise Q = 1. Predict: x = 2, P = 2. The uncertainty grew, because motion is shaky.' },
      { say: 'A sensor reads z = 3 with R = 2. K = 2 / (2 + 2) = 0.5. So x = 2 + 0.5 × 1 = 2.5, and P = 0.5 × 2 = 1. Back to where it started.' },
      { say: 'This rise and fall is the heartbeat of localization, in a robot vacuum and in a Mars rover alike.' },
      {
        solve: {
          title: 'Two cycles of the filter',
          prompt: 'Now you. Start: x = 5 m, P = 1. Cycle one: drive 2 m (Q = 1), then measure z = 7.6 m (R = 2). Cycle two: drive 1 m (Q = 1), then measure z = 8.0 m (R = 1). What is x after cycle two, in meters?',
          answer: 8.1,
          tolerance: 0.02,
          unit: 'm',
          hints: [
            'Cycle one: predict x = 7, P = 2. K = 0.5, so x = 7.3 and P = 1.',
            'Cycle two: predict x = 8.3, P = 2. K = 2/3. x = 8.3 + (2/3) × (8.0 − 8.3).',
          ],
          solution: 'Cycle one: predict x = 5 + 2 = 7, P = 1 + 1 = 2. K = 2/(2 + 2) = 0.5, x = 7 + 0.5 × 0.6 = 7.3, P = 1. Cycle two: predict x = 8.3, P = 2. K = 2/(2 + 1) = 2/3, x = 8.3 + (2/3)(−0.3) = 8.1, P = 2/3.',
          after: 'Eight point one. Watch P: it rises on every move and falls on every measurement.',
        },
      },
      {
        say: 'Here are the mistakes that break real filters. Each makes the filter look confident while it is wrong, the worst kind of wrong.',
        board: {
          title: 'Filter mistakes',
          lines: [
            'Forgetting to add Q on predict: P shrinks forever',
            'R set too small: one bad reading yanks the estimate',
            'A measurement in the wrong units or frame',
            'No outlier gate: a 9 m glitch gets fused',
            'Check: does P stay sensible over a long run?',
          ],
        },
      },
      { say: 'A good guard is a gate. Before fusing, compare z − x with its expected spread, the square root of P + R. Too far out, and you skip the reading.' },
      {
        check: {
          ask: 'A filter has P = 1 and the sensor R = 3, so the expected spread is √4 = 2 m. A reading is 9 m from the estimate. What should a gate do?',
          replies: ['Fuse it with K = 0.25', 'Reject it as an outlier and wait for the next', 'Set P to zero', 'Double R and fuse it'],
          right: 1,
          why: 'Nine meters is 4.5 spreads away. Genuine readings are rarely beyond about 3, so this is almost surely a glitch. Fusing it would drag the estimate more than 2 m off.',
        },
      },
      { say: 'Real robots run the same steps with vectors and matrices for x, y and heading. The idea and the mistakes stay the same.' },
      {
        explain: {
          ask: 'Explain in your own words what happens to the uncertainty P during a prediction and during an update, and why.',
          look: ['grows', 'shrinks', 'motion', 'measurement', 'noise'],
          model: 'During a prediction P grows, because the robot’s motion is not exact and adds noise Q. During an update P shrinks, because a measurement brings new information, weighted by the gain K. A healthy filter rises and falls like a saw tooth.',
        },
      },
    ],
    recap: [
      'Differential drive: the center moves (d_R + d_L)/2 and the robot turns (d_R − d_L)/b radians.',
      'Calibrate the track width by spinning many turns in place and correcting b.',
      'A Kalman cycle predicts (x + u, P + Q), then updates (K = P/(P + R)); P rises, then falls.',
      'Gate out readings far beyond √(P + R) before you fuse them.',
    ],
    words: [
      { term: 'differential drive', means: 'a robot steered by turning two wheels at different speeds' },
      { term: 'track width', means: 'the distance between the two drive wheels where they touch the floor' },
      { term: 'prediction', means: 'the filter step that moves the estimate and grows its uncertainty' },
      { term: 'update', means: 'the filter step that blends in a measurement and shrinks the uncertainty' },
      { term: 'innovation', means: 'the difference between a measurement and the current estimate' },
      { term: 'gate', means: 'a test that rejects a reading too far from what the filter expects' },
    ],
    homework: {
      deed: 'Build a five-step Kalman filter in a spreadsheet',
      how: 'In any free spreadsheet (Google Sheets or LibreOffice Calc), make columns for step, move u, measurement z, predicted x and P, gain K, and updated x and P. Use Q = 1 and R = 2. Enter five moves of 1 m and five made-up measurements near the truth, with one wild glitch among them. Fill in the formulas, then add a gate that skips any reading more than 3 spreads away. Save the sheet.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'rob303-7',
    title: 'Practice: planning on costmaps',
    minutes: 14,
    goals: [
      'Add up the cost of a path with diagonal moves and penalty cells',
      'Run A* by hand with an open list and parent arrows',
      'Choose a heuristic and a grid size that keep the planner correct',
    ],
    steps: [
      {
        say: 'Today you plan like a planner: diagonal moves, cells that cost more than others, and A* worked by hand, cell by cell.',
        board: {
          title: 'Planning in Practice',
          lines: [
            'Diagonal moves cost √2 ≈ 1.414',
            'Costmaps: some cells are allowed but expensive',
            'A* by hand: the open list',
            'A heuristic that never overestimates',
          ],
        },
      },
      {
        say: 'Let the robot move diagonally too, eight ways. A straight step costs 1. A diagonal step crosses a cell corner to corner, so it costs √2.',
        board: {
          title: 'Eight-way moves',
          lines: [
            'Straight step: 1        Diagonal step: √2 ≈ 1.414',
            'A path of 4 straight and 3 diagonal steps:',
            '4 + 3 × 1.414 = 8.24',
            'Heuristic: octile distance, not Manhattan',
          ],
        },
      },
      { say: 'Why change the heuristic? With diagonals, Manhattan distance can overestimate. A goal one diagonal step away scores 2, but costs only 1.414.' },
      { say: 'An overestimating guess breaks the promise: A* may then return a path that is not the shortest.' },
      { say: 'Octile distance fixes it. Take the larger of the row and column gaps, then add 0.414 times the smaller. On an empty grid it is exact.' },
      {
        check: {
          ask: 'On an 8-way grid the goal is 3 rows and 5 columns away, with no walls. What is the octile distance?',
          replies: ['8', 'About 6.24', '5', 'About 4.24'],
          right: 1,
          why: 'Octile = larger gap + 0.414 × smaller gap = 5 + 1.24 = 6.24: three diagonals (4.24) plus two straight steps (2). Manhattan, 8, overestimates.',
        },
      },
      {
        say: 'Now costmaps. Real planners see more than free and blocked. Cells near walls cost extra, so the robot prefers the middle of a hallway.',
        board: {
          title: 'A costmap',
          lines: [
            'Lethal: the obstacle itself, never enter',
            'Inscribed: within the robot’s radius, never enter',
            'Inflated: near an obstacle, allowed but costly',
            'Free: the cost of the step only',
            'Path cost = step costs + cell penalties',
          ],
        },
      },
      { say: 'Worked example. A short route hugs a shelf: 10 steps, but 4 of them enter cells with a penalty of 2 each. Its cost is 10 + 8 = 18.' },
      { say: 'A longer route stays in the open: 14 steps, no penalties. Cost 14. The planner takes the longer, safer one, just what you want near shelves.' },
      {
        lab: {
          title: 'A* by hand on the taped grid',
          at: 0,
          intro: 'Come to the demonstration table. A five-by-five grid is taped down with a short wall. Mina has cards for the open list. Let us run A*.',
          steps: [
            {
              do: 'Put the start cell on the open list',
              see: 'Its card reads g = 0, h = 4, f = 4. The goal is 4 steps away on a 4-move grid, and nothing has been paid yet.',
            },
            {
              do: 'Expand the lowest f',
              see: 'The start comes off the list. Its free neighbors go on with g = 1. The one toward the goal has h = 3, so f = 4. The one away has h = 5, so f = 6.',
            },
            {
              do: 'Keep expanding the lowest f',
              ask: 'The wall blocks the direct route. Cells beside the wall show f = 6, and a cell far behind shows f = 8. Which is expanded next?',
              replies: ['One of the f = 6 cells', 'The f = 8 cell', 'All of them at once'],
              right: 0,
              why: 'A* always takes the lowest f from the open list. The f = 8 cell waits and may never be needed. That is how A* skips work the wavefront does.',
            },
            {
              do: 'Reach the goal and count the cards',
              see: 'The goal comes off the list with g = 6, a 6-step path around the wall. Only 11 cards were turned; the wavefront would have numbered all 22 free cells.',
            },
            {
              do: 'Trace back by the parent arrows',
              see: 'Each card names the cell it came from. Follow the arrows from the goal back to the start, and you have the path.',
            },
          ],
          record: 'In your own words: how did A* decide which card to turn next, and why did it turn fewer than the wavefront?',
          after: 'An open list, f = g + h, and parent arrows. That is the whole of A*. The rest is making it fast.',
        },
      },
      { pause: 'Questions on the open list or on costmaps before you work one yourself?' },
      {
        solve: {
          title: 'Cost of a route on a costmap',
          prompt: 'An 8-way grid. A route has 6 straight steps and 4 diagonal steps. Three of the cells it enters carry an inflation penalty of 1.5 each. What is the route’s total cost? Use 1.414 for a diagonal.',
          answer: 16.16,
          tolerance: 0.02,
          hints: [
            'Steps: 6 × 1 + 4 × 1.414.',
            '6 + 5.656 = 11.656. Add the penalties, 3 × 1.5 = 4.5.',
          ],
          solution: 'Six straight steps cost 6. Four diagonals cost 4 × 1.414 = 5.656. Penalties: 3 × 1.5 = 4.5. Total: 6 + 5.656 + 4.5 ≈ 16.16.',
          after: 'Sixteen and a bit. Price every other route the same way, and the planner takes the cheapest.',
        },
      },
      { say: 'Real planners, like the ones in Nav2 for ROS 2, do exactly this sum on maps with millions of cells.' },
      {
        say: 'Here are the usual planning slips, and how to catch them.',
        board: {
          title: 'Planning slips',
          lines: [
            'A Manhattan heuristic with diagonal moves',
            'Forgetting to inflate: the path scrapes walls',
            'Cutting a corner diagonally between two walls',
            'A grid too coarse: a doorway disappears',
            'Check: draw the path on the map and look',
          ],
        },
      },
      { say: 'Corner cutting is subtle. A diagonal step between two blocked cells slips through a gap of zero width. Most planners forbid it.' },
      { say: 'For grid size, 5 cm cells are a common choice indoors. Halve the cell size and a 2D grid has four times the cells. Choose on purpose.' },
      {
        check: {
          ask: 'A 0.9 m doorway on a grid of 0.5 m cells falls badly across the cell edges. What might the planner see?',
          replies: ['A wider door', 'A blocked doorway, because no whole cell is free', 'A diagonal shortcut', 'Nothing different'],
          right: 1,
          why: 'A coarse cell is marked blocked if any part of it holds an obstacle. A 0.9 m gap can be split so no 0.5 m cell is wholly free. Finer cells, like 5 cm, keep the doorway.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a costmap make a robot safer than a plain free-or-blocked grid?',
          example: 'It makes cells near obstacles expensive, so the planner keeps clear of shelves and walls when it can, but can still pass close when it must.',
        },
      },
    ],
    recap: [
      'On an 8-way grid a diagonal costs √2 ≈ 1.414, and octile distance is the right heuristic.',
      'A costmap adds penalties near obstacles, so the cheapest path keeps a safe distance.',
      'A* takes the lowest f = g + h from the open list and traces the path back by parent arrows.',
      'Forbid corner cutting, inflate obstacles, and pick a grid fine enough to keep doorways.',
    ],
    words: [
      { term: 'costmap', means: 'a grid where each cell has a cost, not just free or blocked' },
      { term: 'octile distance', means: 'the shortest path length on an empty 8-way grid, used as a heuristic' },
      { term: 'open list', means: 'the cells A* has found but not yet expanded, sorted by f' },
      { term: 'parent', means: 'the cell a cell was reached from, used to trace the path back' },
      { term: 'corner cutting', means: 'a diagonal step squeezing between two blocked cells' },
      { term: 'resolution', means: 'the size of one grid cell, such as 5 cm' },
    ],
    homework: {
      deed: 'Plan two routes across a costmap of a room and price them',
      how: 'On graph paper, draw a 12 by 12 grid of a room you know, with furniture as blocked cells. Shade one ring of cells around each piece as a penalty of 2. Pick a start and a goal. Find two routes: a short one that hugs the furniture and one that stays clear. Add up each route’s cost, with diagonals at 1.414 and the penalties included, and circle the one a planner would choose.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'rob303-8',
    title: 'Practice: testing a mission before it runs',
    minutes: 14,
    goals: [
      'Work out how far a robot travels after a sensor goes quiet',
      'Write test cases that cover every transition of a state machine',
      'Read a mission log backward to find what went wrong',
    ],
    steps: [
      {
        say: 'Last practice lesson. You will test a mission before it ever moves, on paper and in a log, the way teams do before a robot meets a real floor.',
        board: {
          title: 'Testing a Mission',
          lines: [
            'Timeouts set the stopping distance',
            'Every transition gets a test',
            'Read the log like a detective',
            'Sanity checks: units, signs, sizes',
          ],
        },
      },
      {
        say: 'Start with numbers. When a watchdog trips, the robot does not stop at once. It travels during the timeout, then while it brakes.',
        board: {
          title: 'Distance to stop after a sensor goes quiet',
          lines: [
            'Travel during the timeout: v · t',
            'Braking distance: v² / (2a)',
            'Total = v·t + v² / (2a)',
            'v = 1.5 m/s, t = 0.3 s, a = 3 m/s²',
            '0.45 + 0.375 = 0.825 m',
          ],
        },
      },
      { say: 'Worked example. The lidar runs at 10 scans a second, and the watchdog trips after 3 missed scans: 0.3 s. At 1.5 m/s that is 0.45 m before braking.' },
      { say: 'Braking at 3 m/s² adds 1.5² / 6 = 0.375 m. Total: 0.825 m. Anything closer than that when the lidar dies could be hit.' },
      {
        solve: {
          title: 'Stopping distance for a slower cart',
          prompt: 'A cart drives at 1.0 m/s. Its camera runs at 20 frames a second, and the watchdog trips after 5 missed frames. It brakes at 2 m/s². How far does it travel from the last good frame until it stops, in meters?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Timeout: 5 frames ÷ 20 frames a second = 0.25 s, so 0.25 m.',
            'Braking: 1.0² ÷ (2 × 2) = 0.25 m. Add the two.',
          ],
          solution: 'Timeout = 5/20 = 0.25 s, so the cart travels 1.0 × 0.25 = 0.25 m. Braking = v²/(2a) = 1/4 = 0.25 m. Total: 0.5 m.',
          after: 'Half a meter. Halve the speed and the braking part drops to a quarter.',
        },
      },
      { say: 'Notice that speed is squared in braking. That is why robots slow down near people: a small drop in speed buys a big drop in stopping distance.' },
      {
        check: {
          ask: 'At the same deceleration, what does doubling a robot’s speed do to its braking distance?',
          replies: ['Doubles it', 'Leaves it the same', 'Makes it four times as long', 'Halves it'],
          right: 2,
          why: 'Braking distance is v²/(2a), so twice v gives four times the distance. The timeout part only doubles, so the total more than doubles.',
        },
      },
      {
        say: 'Now test the logic. List every state and every exit. Each exit needs a test that triggers it, and one that checks it does not fire too early.',
        board: {
          title: 'A transition test table',
          lines: [
            'State | Event | Expected next state',
            'SEARCH | box seen, confidence 0.9 | APPROACH',
            'SEARCH | box seen, confidence 0.3 | SEARCH',
            'GRASP | third retry slips | FAULT',
            'any state | watchdog trips | FAULT',
          ],
        },
      },
      { say: 'Tests like these run in a simulator, such as Gazebo, long before the robot rolls. Most mission bugs are found there, where they cost nothing.' },
      { say: 'Write the tests before the code if you can. It forces you to decide what the robot should do in every case.' },
      { pause: 'Questions about test tables or stopping distances? Next, you write some tests, and then we read a log.' },
      {
        code: {
          title: 'Write three transition tests',
          kind: 'write',
          prompt: 'Write three test cases for the fetch-a-box mission, one sentence each, in the form: In state X, when Y happens, expect Z. Make one of them end in FAULT.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a state in capitals', uses: '\\b(SEARCH|APPROACH|GRASP|RETURN|RELEASE)\\b' },
            { name: 'One test ends in FAULT', uses: '\\bFAULT\\b' },
            { name: 'Says what to expect, three times', count: '\\bexpect', min: 3, flags: 'i' },
            { name: '15 to 90 words', words: [15, 90] },
          ],
          hints: [
            'Start each sentence with “In STATE, when …”.',
            'Use the board: one test for SEARCH going to APPROACH, one where it stays in SEARCH, and one that ends in FAULT.',
          ],
          solution: 'In SEARCH, when a box is seen with confidence 0.9, expect APPROACH. In SEARCH, when a box is seen with confidence 0.3, expect the robot to stay in SEARCH. In GRASP, when the third retry slips, expect FAULT and the arm to hold still.',
          after: 'Clear and checkable. A tester could run each of those without asking you a thing.',
        },
      },
      {
        say: 'Logs tell you what really happened. A good mission log stamps the time, the state and the reason for every change. Read it from the end backward.',
        board: {
          title: 'A mission log',
          lines: [
            '12:00:01.2  SEARCH → APPROACH   box conf 0.91',
            '12:00:04.8  APPROACH → GRASP    range 0.12 m',
            '12:00:05.9  GRASP: slip, retry 1',
            '12:00:07.0  GRASP: slip, retry 2',
            '12:00:08.1  GRASP → FAULT      retries used',
          ],
        },
      },
      { say: 'Read back from the fault. Three tries in a row slipped. One slip is bad luck; three in a row point at the gripper or the grasp pose.' },
      {
        check: {
          ask: 'A log shows APPROACH → GRASP at a range of 0.40 m, then three slips. The grasp should start at 0.12 m. What is the likely bug?',
          replies: ['The approach exit fires too early', 'The gripper is too strong', 'The battery is low', 'The camera is too sharp'],
          right: 0,
          why: 'The arm began to grasp 28 cm short. The exit rule from APPROACH is wrong, perhaps a unit slip or a wrong threshold. A test at a range of 0.40 m would have caught it.',
        },
      },
      { say: 'Last, the sanity checks. Is a speed in meters a second, not kilometers an hour? Is a turn to the left positive? Is a range of 400 m possible indoors?' },
      { say: 'A minute of sanity checking saves a day of chasing a bug that was only a wrong sign.' },
      {
        note: {
          prompt: 'In your own words: how would you test a mission before letting it drive near people? Put the steps in order.',
          example: 'Test every transition on paper, then in a simulator, then on the real robot slowly with a person at the e-stop, reading the logs each time, and only then at full speed.',
        },
      },
    ],
    recap: [
      'After a sensor goes quiet, a robot travels v·t during the timeout plus v²/(2a) while braking.',
      'Every exit of a state machine gets a test that fires it and a test that should not.',
      'Run the tests in a simulator first; most mission bugs are cheapest to find there.',
      'Read a log backward from the fault; a repeated failure points to a cause, not bad luck.',
    ],
    words: [
      { term: 'stopping distance', means: 'how far a robot travels from the moment it should stop until it does' },
      { term: 'deceleration', means: 'how fast a robot slows down, in m/s²' },
      { term: 'test case', means: 'one situation with the result the system is expected to give' },
      { term: 'transition', means: 'a move from one state of a state machine to another' },
      { term: 'log', means: 'a time-stamped record of what a system did and why' },
      { term: 'Gazebo', means: 'a free robot simulator often used with ROS 2' },
    ],
    homework: {
      deed: 'Write a transition test table and a sample log for a robot mission',
      how: 'Take the state machine you drew for lesson 4, or draw one for a robot vacuum. In a document or on paper, make a table with State, Event and Expected next state: one row for every arrow, plus a row for each state where nothing should change. Then write a ten-line made-up log of one run that ends in a fault, and circle the line that tells you why.',
    },
  },

  // ═════════════════════ Unit 3 · On the Job ═════════════════════
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'rob303-9',
    title: 'On the job: scoping a warehouse robot',
    minutes: 14,
    goals: [
      'Turn a manager’s request into written requirements and a site survey',
      'Size a robot fleet from the rate of work and one robot’s cycle time',
      'Name the safety standards that apply to mobile robots in the U.S.',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. A warehouse manager emails you: “Can robots move our totes from packing to shipping?” Where do you start?',
        board: {
          title: 'Scoping a Mobile Robot Job',
          lines: [
            'Ask before you design',
            'Requirements: what, how many, how fast, where',
            'Site survey: floor, aisles, Wi-Fi, people',
            'Fleet size from throughput',
            'Safety standards for mobile robots',
          ],
        },
      },
      { say: 'Much robotics work today looks like this: autonomous mobile robots, or AMRs, moving goods through warehouses, hospitals and factories.' },
      { say: 'Your job in the first week is not to build anything. It is to understand the work well enough to promise something real.' },
      {
        say: 'So ask questions first. A bad project usually starts with a vague goal. Write the answers into a short requirements document.',
        board: {
          title: 'Questions for the manager',
          lines: [
            'How many totes an hour, at the peak?',
            'How heavy and how big, and how are they loaded?',
            'Route length, slopes, doors, elevators?',
            'Who walks those aisles, and when?',
            'What counts as success, and by when?',
          ],
        },
      },
      { say: 'Then the site survey. Walk the route with a tape and a phone. Note cracks, ramps, glass walls, shiny floors, dark corners and dead Wi-Fi spots.' },
      { say: 'Each of those meets something you already know. Glass fools lidar. Dark corners hurt cameras. Slick floors make the odometry slip.' },
      {
        check: {
          ask: 'The route passes a glass-walled office. Why does that matter to the robot?',
          replies: ['Glass can pass or reflect lidar, so walls may go missing from the map', 'Glass makes the Wi-Fi faster', 'Glass is too heavy to map', 'It does not matter'],
          right: 0,
          why: 'Lidar light can pass through glass or bounce off it. Fixes: mark those walls in the map by hand, add other sensors, or put a strip of matte tape at lidar height.',
        },
      },
      {
        say: 'Now the numbers. How many robots? Work out one robot’s cycle time, then how many totes an hour it can move, then divide.',
        board: {
          title: 'Fleet size',
          lines: [
            'Cycle = travel out and back + load + unload',
            'Totes per robot per hour = 3600 / cycle (s)',
            'Robots = needed rate / rate per robot, round up',
            'Then add a spare for charging and faults',
          ],
        },
      },
      { say: 'A 150 m round trip at 1.2 m/s takes 125 s. Loading and unloading take 30 s. Cycle: 155 s. One robot moves 3600 / 155, about 23 an hour.' },
      { say: 'The manager needs 120 an hour. 120 / 23.2 is 5.2, so round up to 6. Add one for charging and breakdowns: 7. Always round up, never down.' },
      {
        solve: {
          title: 'How many robots?',
          prompt: 'A hospital wants 60 supply carts moved an hour. The round trip is 270 m at 1.0 m/s, and loading plus unloading takes 60 s. How many robots are needed to meet the rate, before adding a spare?',
          answer: 6,
          unit: 'robots',
          hints: [
            'Cycle = 270 / 1.0 + 60 = 330 s.',
            '3600 / 330 ≈ 10.9 carts an hour each. 60 / 10.9 ≈ 5.5. Round up.',
          ],
          solution: 'Cycle = 270 s of travel + 60 s = 330 s. One robot: 3600 / 330 ≈ 10.9 carts an hour. 60 / 10.9 ≈ 5.5, so 6 robots. A seventh as a spare covers charging and faults.',
          after: 'Six, and a spare. Rounding down would miss the target every single hour.',
        },
      },
      { pause: 'Questions on the numbers? Next, the rules that every mobile robot on a U.S. floor is held to.' },
      {
        say: 'In the U.S., industrial mobile robots follow ANSI/A3 R15.08. Driverless industrial trucks follow ISO 3691-4. Robot arms follow ISO 10218.',
        board: {
          title: 'Standards you will hear named',
          lines: [
            'ANSI/A3 R15.08: industrial mobile robots (U.S.)',
            'ISO 3691-4: driverless industrial trucks',
            'ISO 10218: industrial robot arms',
            'OSHA: the employer’s duty to keep workers safe',
            'Read the current edition; they are updated',
          ],
        },
      },
      { say: 'You do not memorize them. You know they exist, you read the parts that apply, and you write down how your design meets each one.' },
      { say: 'And the ethics. Robots change people’s jobs. Talk with the workers early. They know the route better than any map, and they deserve a say.' },
      {
        check: {
          ask: 'The manager wants the robots at 2 m/s in aisles where people pick orders, to hit the target. What do you do?',
          replies: ['Agree; the target comes first', 'Explain the safety limits, and offer more robots or separate routes', 'Turn off the safety scanners', 'Quietly set 2 m/s on the night shift only'],
          right: 1,
          why: 'Speed near people is set by the risk assessment and the standards. Your job is to meet the goal safely: more robots, a separate lane, or timed routes. Never trade away safety for a number.',
        },
      },
      {
        code: {
          title: 'Reply to the manager',
          kind: 'write',
          prompt: 'Write a short email to the warehouse manager: give the number of robots you estimate, show how you got it, and ask the one question you still need answered.',
          starter: 'Hi, robots are good. Thanks.',
          tests: [
            { name: '40 to 130 words', words: [40, 130] },
            { name: 'Gives a number of robots', uses: '\\b\\d+\\s*(robots|AMRs)\\b', flags: 'i' },
            { name: 'Shows the rate or the cycle', uses: 'cycle|per hour|an hour', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Does not promise what you cannot know', lacks: '\\bguarantee', flags: 'i' },
          ],
          hints: [
            'Lead with the number and what it is based on.',
            'Give the cycle time and the rate per robot, then end with one clear question.',
          ],
          solution: 'Hi Dana,\n\nBased on your peak of 120 totes an hour, I estimate 6 robots, plus 1 spare for charging. Each round trip takes about 155 seconds with loading, so one robot moves about 23 totes an hour.\n\nOne question before I go further: which aisles do your pickers use at the peak, and at what times?\n\nThanks,\nSam',
          after: 'Short, numbers first, one clear question. Managers read emails like that to the end.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what five things would you check on a site survey for a delivery robot, and why each?',
          example: 'The floor (slips, cracks), glass (lidar), lighting (cameras), Wi-Fi (fleet control), and people traffic (speed and safety).',
        },
      },
    ],
    recap: [
      'Start a robot job with questions and a written requirements document, then walk the site.',
      'Fleet size = needed rate ÷ one robot’s rate, rounded up, plus a spare.',
      'In the U.S., mobile robots follow ANSI/A3 R15.08; driverless trucks ISO 3691-4; arms ISO 10218.',
      'Never trade safety for throughput, and bring the workers on the floor in early.',
    ],
    words: [
      { term: 'AMR', means: 'autonomous mobile robot: a robot that finds its own way through a building' },
      { term: 'requirements', means: 'a written list of what a system must do, how much and how well' },
      { term: 'site survey', means: 'a walk of the real place to find what will help or hurt the robot' },
      { term: 'cycle time', means: 'how long one complete trip or task takes, start to finish' },
      { term: 'throughput', means: 'how much work gets done per hour' },
      { term: 'risk assessment', means: 'a written study of what could go wrong and how each risk is reduced' },
    ],
    homework: {
      deed: 'Write a one-page requirements sheet for a robot at a place you know',
      how: 'Pick a real place you know: a grocery store, a library, a coffee shop. From a public spot, watch one moving job there for 15 minutes (carts, returns, trays) and count the trips. In a document, write the job, the rate per hour, the route length (estimated by paces), the hazards you saw, and three questions you would ask the manager. Do not photograph people.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'rob303-10',
    title: 'On the job: choosing and calibrating sensors',
    minutes: 14,
    goals: [
      'Read a lidar datasheet and check it can see the smallest thing that matters',
      'Calibrate a camera and judge the result by its reprojection error',
      'Explain extrinsic calibration and keep a calibration record',
    ],
    steps: [
      {
        say: 'A client wants a robot that stops for a pallet fork left on the floor. You pick a sensor from a datasheet and calibrate it like a field engineer.',
        board: {
          title: 'Sensors on the Job',
          lines: [
            'Datasheet: range, field of view, resolution',
            'Can it see the smallest thing that matters?',
            'Intrinsic calibration: the camera itself',
            'Extrinsic calibration: where it sits on the robot',
            'Write it down: the calibration record',
          ],
        },
      },
      { say: 'A datasheet lists range, field of view, angular resolution, scan rate and accuracy. The headline number is the best case. Read the footnotes.' },
      {
        say: 'The key question: at the farthest distance that matters, how far apart are the beams? Anything narrower can slip between them.',
        board: {
          title: 'Beam spacing',
          lines: [
            'spacing ≈ range × angular step (in radians)',
            '0.25° = 0.25 × π / 180 = 0.00436 rad',
            'At 10 m: 10 × 0.00436 ≈ 0.044 m',
            'A 4 cm fork tine can fall between beams',
            'Want at least 2 beams on the target',
          ],
        },
      },
      { say: 'Range matters too. A fork tine is dark and thin. Datasheets often give the range for a bright target and a dark one. Use the dark-target number.' },
      { say: 'If the datasheet is silent on dark targets, ask the vendor in writing. An answer in an email is one you can show later.' },
      {
        solve: {
          title: 'Will the lidar see the pole?',
          prompt: 'A 2D lidar has an angular step of 0.5°. How far apart are neighboring beams at 6 m, in centimeters? (Spacing ≈ range × step in radians.)',
          answer: 5.24,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            '0.5° in radians: 0.5 × π / 180 ≈ 0.00873.',
            '6 m × 0.00873 ≈ 0.0524 m. Turn that into centimeters.',
          ],
          solution: '0.5° = 0.5 × π/180 ≈ 0.00873 rad. Spacing ≈ 6 × 0.00873 ≈ 0.0524 m ≈ 5.24 cm. A 5 cm pole at 6 m may be hit by one beam or none, so you would want a finer lidar or a closer stop zone.',
          after: 'About five centimeters. A thin pole at that range is a coin toss, and no safety case accepts a coin toss.',
        },
      },
      {
        check: {
          ask: 'You need at least two beams on a 10 cm post at 8 m. Which angular step is fine enough?',
          replies: ['1°', '0.5°', '0.25°', '2°'],
          right: 2,
          why: 'Two beams on 10 cm means beams no more than 5 cm apart. At 8 m that is 0.05 / 8 = 0.00625 rad, about 0.36°. Only 0.25° is finer than that.',
        },
      },
      {
        say: 'Now cameras. Intrinsic calibration finds the camera’s own numbers: focal length, image center and lens distortion. You use a printed checkerboard.',
        board: {
          title: 'Intrinsic calibration',
          lines: [
            'Print a checkerboard; measure the squares exactly',
            'Take 15 to 30 photos: near, far, tilted, in corners',
            'Software finds corners; fits f, c_x, c_y, distortion',
            'Reprojection error: how far the fit misses, in px',
            'A common target: under about 0.5 px',
          ],
        },
      },
      { say: 'Lens distortion bends straight lines near the edges of the image. Wide lenses have more. Calibration measures it so software can straighten it.' },
      { say: 'OpenCV, a free library, has the standard tool for this, and ROS 2 has a camera calibration package built on it. Engineers run it on every new camera.' },
      {
        lab: {
          title: 'Calibrate the wrist camera',
          at: 1,
          intro: 'Come to the robot arm bench. Mina has a printed checkerboard and the calibration tool open. Let us calibrate the wrist camera as field engineers do.',
          steps: [
            {
              do: 'Measure a square with the calipers',
              see: 'The file said 25 mm, but the calipers read 24.6 mm: the printer scaled the page. You type 24.6. A wrong square size makes every distance wrong.',
            },
            {
              do: 'Show the board in twenty poses',
              see: 'Near, far, tilted, and in every corner of the image. The tool draws colored lines over the corners each time it finds them all.',
            },
            {
              do: 'Run the calibration',
              ask: 'The tool reports a reprojection error of 2.8 pixels. What do you do?',
              replies: ['Accept it; it is only a few pixels', 'Find the blurry or bad shots, drop them, and recalibrate', 'Buy a new camera'],
              right: 1,
              why: 'Good calibrations usually land well under a pixel. A large error means bad data: a blurry photo, a misfound corner, or a warped board. Remove the bad shots and rerun.',
            },
            {
              do: 'Rerun without the three blurry shots',
              see: 'The error drops to 0.31 px. Straight edges in the corrected image now look straight; before, they bowed near the edges.',
            },
            {
              do: 'Write the calibration record',
              see: 'Date, camera serial number, square size, number of images, reprojection error, and who did it. The file travels with the robot.',
            },
          ],
          record: 'In your own words: what did the calibration measure, and how did you know when it was good?',
          after: 'That is a job done right: measured, checked against a number, and written down so the next person can trust it.',
        },
      },
      { pause: 'Questions on calibration before we place the camera on the robot?' },
      { say: 'Extrinsic calibration finds where a sensor sits on the robot: its position and its angle. Get it wrong and every point lands in the wrong place.' },
      { say: 'Remember lesson five: rotate, then shift, from robot frame to world frame. A sensor adds one more step before that: sensor frame to robot frame.' },
      { say: 'A mounting error of 1° looks tiny. At 10 m it moves a point about 17 cm sideways. Bumps and loose brackets cause it, so check mounts on a schedule.' },
      {
        check: {
          ask: 'A camera bracket got knocked. Now detected boxes land to one side on the map, and more so far away. What is the most likely fix?',
          replies: ['Redo the camera’s extrinsic calibration', 'Buy a brighter light', 'Lower the robot’s speed', 'Change the planner'],
          right: 0,
          why: 'An error that grows with distance points to a wrong angle in where the camera sits. Re-measure the mount, redo the extrinsic calibration, and log it.',
        },
      },
      {
        say: 'Last, the checklist. Field engineers use one so that nothing depends on memory at the end of a long day.',
        board: {
          title: 'A sensor calibration checklist',
          lines: [
            'Sensor clean, mount tight, cable secure',
            'Intrinsics: error under target, file saved',
            'Extrinsics: a known target lands where it should',
            'Record: date, serial, values, who',
            'Recheck after any bump or repair',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between intrinsic and extrinsic calibration, and what goes wrong if each is off?',
          example: 'Intrinsic is the camera’s own numbers, like focal length and distortion; if off, distances and straight lines come out wrong. Extrinsic is where it sits; if off, points land in the wrong place, worse far away.',
        },
      },
    ],
    recap: [
      'Check beam spacing at the farthest range that matters: spacing ≈ range × step in radians.',
      'Intrinsic calibration fits a camera’s focal length, center and distortion from checkerboard photos.',
      'Judge a calibration by its reprojection error; drop bad shots and rerun if it is large.',
      'Extrinsic calibration places the sensor on the robot; recheck it after any bump, and keep a record.',
    ],
    words: [
      { term: 'datasheet', means: 'the maker’s document of a part’s specifications' },
      { term: 'angular resolution', means: 'the angle between neighboring lidar beams' },
      { term: 'intrinsic calibration', means: 'measuring a camera’s own focal length, center and distortion' },
      { term: 'extrinsic calibration', means: 'measuring where a sensor sits and points on the robot' },
      { term: 'lens distortion', means: 'the bending of straight lines by a lens, worst near the image edges' },
      { term: 'reprojection error', means: 'how far, in pixels, a calibration’s fit misses the measured corners' },
    ],
    homework: {
      deed: 'Calibrate your phone camera with a printed checkerboard',
      how: 'Print a checkerboard (OpenCV’s pattern, or any board with 9 by 6 inner corners) and measure a square with a ruler. Tape it flat to a stiff board. Take 15 to 20 photos of it with your phone from different angles and distances. Run OpenCV’s free Python calibration example on the photos and note the focal length and the reprojection error. Write a calibration record: date, phone, square size, number of photos, error. If Python is new to you, install OpenCV with `pip install opencv-python` first; the example then runs in a few minutes.',
      link: 'https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'rob303-11',
    title: 'On the job: an incident and its root cause',
    minutes: 14,
    goals: [
      'Keep the data and build a timeline after a robot incident',
      'Find a root cause with the five whys and rank the fixes',
      'Write a plain, blameless incident report with owners and dates',
    ],
    steps: [
      {
        say: 'Monday morning. A robot in the warehouse bumped a parked cart at low speed overnight. No one was hurt. The manager asks you what happened.',
        board: {
          title: 'After an Incident',
          lines: [
            'Make it safe, then keep the data',
            'Build a timeline from the logs',
            'Ask why until you reach a cause you can fix',
            'Fix the cause, not the symptom',
            'Report it plainly and honestly',
          ],
        },
      },
      { say: 'First, safety. Take the robot out of service, tag it, and keep people clear. Then save the data before anything overwrites it.' },
      { say: 'Robots on ROS 2 record their sensor and command topics with rosbag: ros2 bag record. Many fleets keep a rolling recording just for this.' },
      { say: 'Do not edit or delete anything, even to tidy up. The raw data is the evidence, and someone may need to review it later.' },
      {
        say: 'Build the timeline. Line up what the robot saw, believed, planned and did, second by second, from the bag file and the mission log.',
        board: {
          title: 'The timeline (bag file and mission log)',
          lines: [
            '02:14:07  cart parked across the aisle by staff',
            '02:31:40  robot plans its route down that aisle',
            '02:31:52  lidar: cart legs seen, deck not',
            '02:31:53  costmap: aisle looks clear',
            '02:31:54  bump at 0.3 m/s; the bumper stops it',
          ],
        },
      },
      { say: 'At 02:31:52 the cart’s deck sat above the lidar’s scan plane. The lidar saw only four thin legs, and the gaps between looked like open floor.' },
      {
        check: {
          ask: 'A 2D lidar is mounted 20 cm above the floor. A cart’s deck is 40 cm up on thin legs. What does the lidar see?',
          replies: ['The whole cart as a solid box', 'Only the legs, because a 2D lidar sees one flat slice', 'Nothing at all', 'The cart’s shadow'],
          right: 1,
          why: 'A 2D lidar sweeps one plane. Anything above or below that slice is invisible to it. Overhanging tables, cart decks and shelf lips are classic blind spots.',
        },
      },
      {
        say: 'Now ask why, and keep asking. The first answer is rarely one you can fix. This method is called the five whys.',
        board: {
          title: 'Five whys',
          lines: [
            'Why did it bump? It planned through the cart.',
            'Why? The costmap showed the aisle clear.',
            'Why? The 2D lidar sees only one slice.',
            'Why? No sensor covers the robot’s full height.',
            'Root cause: a sensing gap, not a careless person',
          ],
        },
      },
      { say: 'Fix the cause: a depth camera that sees the robot’s full height, feeding the costmap. A no-parking rule helps, but people forget rules.' },
      { say: 'Engineers rank fixes this way: remove the hazard, then engineer it out, then add rules and training. A sign alone is the weakest fix.' },
      { pause: 'Questions on the timeline or the five whys before we size the safety field and write the report?' },
      {
        solve: {
          title: 'How long must the safety field be?',
          prompt: 'A robot’s safety scanner must make it stop before reaching anything in its field. It drives at 1.2 m/s, takes 0.25 s to react, and brakes at 1.5 m/s². Add a 0.1 m margin. How long must the field ahead be, in meters?',
          answer: 0.88,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Reaction: 1.2 × 0.25 = 0.3 m. Braking: 1.2² / (2 × 1.5).',
            '1.44 / 3 = 0.48 m. Add 0.3 m and the 0.1 m margin.',
          ],
          solution: 'Reaction distance = 1.2 × 0.25 = 0.3 m. Braking = 1.2²/(2 × 1.5) = 1.44/3 = 0.48 m. Field = 0.3 + 0.48 + 0.1 = 0.88 m. Real fields are set by the standard’s method and proved by test.',
          after: 'Point eight eight. Slow the robot and the field shrinks, which lets it work in tighter aisles.',
        },
      },
      {
        say: 'The report. Write it plainly: what happened, the impact, the root cause, the fixes, and who does each by when. No blame, no spin.',
        board: {
          title: 'An incident report',
          lines: [
            'Summary: one or two sentences',
            'Impact: people, damage, downtime',
            'Timeline and root cause',
            'Actions: what, who, by when',
            'What we will check to know it worked',
          ],
        },
      },
      { say: 'Blameless does not mean careless. It means you look for what in the system let a normal mistake become a bump, so it cannot happen again.' },
      { say: 'Be honest about what you do not know. “We have not yet tested the new camera in the cold room” is worth more than a confident guess.' },
      {
        check: {
          ask: 'The fix is ready, but testing it fully will take a week. The manager wants the robot back tonight. What is the right answer?',
          replies: ['Send it back out; it was only a cart', 'Return it on limited routes, slower, with a written note of the risk', 'Disable the bumper to avoid false stops', 'Blame the night shift for the cart'],
          right: 1,
          why: 'A limited, documented return to service balances the work and the risk. Putting it back unchanged invites a repeat; disabling a safety device is never acceptable.',
        },
      },
      {
        code: {
          title: 'Write the report’s summary and actions',
          kind: 'write',
          prompt: 'Write the summary and actions of the incident report: what happened, the impact and the root cause in two or three sentences, then at least two actions, each with an owner and a date.',
          starter: 'The robot hit a cart. It was the night shift’s fault.',
          tests: [
            { name: '50 to 160 words', words: [50, 160] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Names the root cause', uses: 'root cause', flags: 'i' },
            { name: 'Names the sensor involved', uses: 'lidar|sensor|camera', flags: 'i' },
            { name: 'At least two actions with a date (“by …”)', count: '\\bby\\b', min: 2, flags: 'i' },
            { name: 'Blameless', lacks: '\\b(fault|blame|careless)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what happened and the impact, then the root cause in one sentence.',
            'For each action, name a person and write “by” and a date.',
          ],
          solution: 'On Sunday night, a delivery robot bumped a parked cart at 0.3 m/s in aisle 4. No one was hurt and nothing was damaged. The root cause was a sensing gap: the 2D lidar saw only the cart’s legs, so the costmap showed the aisle as clear.\n\nActions: Priya will fit a depth camera and add it to the costmap by March 3. Leo will test the change in every aisle with low carts by March 10. Facilities will mark no-parking zones on the robot routes by March 5.',
          after: 'Plain, honest, and every action has an owner. That is a report people can act on.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the five whys found a better fix than “tell staff not to park carts in aisles.”',
          look: ['root cause', 'sensor', 'rule', 'people', 'system'],
          model: 'The first answer blames the cart, but people will park carts again. Asking why led to the real cause: a 2D lidar cannot see above its slice. Fixing the sensing protects against every overhanging object, not just carts, so the fix lasts.',
        },
      },
    ],
    recap: [
      'After an incident: make it safe, keep the data untouched, and build a timeline from the logs.',
      'Ask why until you reach a cause you can fix; rank fixes from removing the hazard down to signs.',
      'A 2D lidar sees one slice; overhangs above or below it are blind spots.',
      'A good report is blameless and honest: impact, root cause, and actions with owners and dates.',
    ],
    words: [
      { term: 'incident', means: 'an event that caused, or nearly caused, harm or damage' },
      { term: 'rosbag', means: 'the ROS 2 tool and file format for recording a robot’s messages' },
      { term: 'root cause', means: 'the deepest cause you can fix that would stop the event happening again' },
      { term: 'five whys', means: 'asking “why?” again and again to get from a symptom to a root cause' },
      { term: 'blameless report', means: 'a report that looks for what in the system failed, not who to blame' },
      { term: 'safety field', means: 'the zone around a robot where a safety scanner makes it stop' },
    ],
    homework: {
      deed: 'Write a five-whys analysis of a real failure in your own life',
      how: 'Pick something that went wrong for you recently: a missed bus, a burnt dinner, a lost file. Write a short timeline of what happened, then ask “why?” five times until you reach a cause you can fix. Write two actions with a date for each, ranked from strongest (remove the cause) to weakest (a reminder). Keep it blameless, even about yourself.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'rob303-12',
    title: 'On the job: handing off a robot system',
    minutes: 13,
    goals: [
      'Write a runbook entry an operator can follow safely',
      'Work out and report a fleet’s mean time between interventions',
      'Handle robot camera data so that workers’ privacy is respected',
    ],
    steps: [
      {
        say: 'The robots work. Next week you move to another site. Today you hand the system over so the people who stay can run it without calling you.',
        board: {
          title: 'The Handoff',
          lines: [
            'README: what it is and how to start it',
            'Runbook: what to do when something happens',
            'Configuration: parameters and maps, versioned',
            'Metrics: how well it is working',
            'Privacy: what the cameras record and who sees it',
          ],
        },
      },
      { say: 'Engineers often skip this step, and it is why many robot projects fade after the engineer leaves. A good handoff is part of the job, not extra.' },
      {
        say: 'A runbook entry is short and exact. It names the symptom, what to check, what to do, and when to stop and call for help.',
        board: {
          title: 'Runbook: robot in FAULT, lidar timeout',
          lines: [
            '1. Check the lidar window; wipe with a dry soft cloth',
            '2. Check the lidar cable at its connector',
            '3. Reset the fault from the fleet screen',
            '4. If it repeats within an hour: out of service',
            '5. Call robotics on-call; attach the last log',
          ],
        },
      },
      { say: 'Notice what it does not say: open the robot, change a parameter, or bypass a sensor. Operators fix what is safe to fix, and escalate the rest.' },
      {
        check: {
          ask: 'Which line belongs in a runbook for operators?',
          replies: ['If the bumper keeps triggering, unplug it', 'If the fault repeats, take it out of service and call on-call', 'Edit the speed limit until it stops faulting', 'Restart it as many times as it takes'],
          right: 1,
          why: 'A runbook gives safe, bounded steps and a clear point to escalate. Unplugging a safety device or tuning parameters on the floor is for engineers under a managed change, if ever.',
        },
      },
      { say: 'Configuration lives in version control, such as git. Every parameter file and map has a version, and every change has a note: who, what and why.' },
      {
        say: 'Now metrics. Managers ask: is it working? Answer with numbers. A common one is how often a person must step in, per hour of robot work.',
        board: {
          title: 'Fleet metrics',
          lines: [
            'Robot-hours = robots × hours each ran',
            'Time between interventions = robot-hours / count',
            'Uptime = time available / time scheduled',
            'Tasks per hour against the target',
            'Show the trend, week by week',
          ],
        },
      },
      { say: 'Worked example. Four robots run 10 hours a day for 5 days: 200 robot-hours. People stepped in 8 times. That is one intervention every 25 robot-hours.' },
      {
        solve: {
          title: 'Time between interventions',
          prompt: 'Six robots each run 16 hours a day for 7 days. Staff had to step in 24 times. What is the mean time between interventions, in robot-hours?',
          answer: 28,
          unit: 'robot-hours',
          hints: [
            'Robot-hours = 6 × 16 × 7.',
            '672 robot-hours ÷ 24 interventions.',
          ],
          solution: 'Robot-hours = 6 × 16 × 7 = 672. Mean time between interventions = 672 / 24 = 28 robot-hours. Track it weekly: a falling number is an early warning.',
          after: 'Twenty-eight. Next week you can say whether it got better or worse, and that is what managers want.',
        },
      },
      { pause: 'Questions on runbooks or metrics? Then one more part of the handoff that people forget: privacy.' },
      { say: 'The robots carry cameras through a workplace full of people. Those images can show faces, screens and badges. Treat them as personal data.' },
      {
        say: 'Good practice is simple. Tell people, collect only what you need, and keep it only as long as you need it.',
        board: {
          title: 'Camera data, handled well',
          lines: [
            'Tell workers what is recorded; post a notice',
            'Record only what the robot needs to work',
            'Blur faces when footage is kept for review',
            'Delete on a schedule; limit who can view it',
            'Laws differ: check your state and company policy',
          ],
        },
      },
      { say: 'Some U.S. states, like Illinois, have strict laws on biometric data such as face scans. Policy questions go to the company’s lawyers.' },
      {
        check: {
          ask: 'A manager asks you to use the robots’ cameras to track which workers take long breaks. What do you do?',
          replies: ['Build it quietly; the cameras are already there', 'Raise it: a new use of personal data needs policy and legal review', 'Delete all the footage', 'Turn off the robots'],
          right: 1,
          why: 'Watching workers is a different purpose from navigation. It raises legal and ethical questions, so it goes to policy and legal review first, and workers should be told.',
        },
      },
      { say: 'The last piece is the handoff note itself: a short message or meeting that tells the next owner what works, what is fragile, and where everything is.' },
      { say: 'Write down the weak spots too: the glass office, the slick ramp, the cart always parked in aisle 4. They are what the next person needs most.' },
      {
        note: {
          prompt: 'In your own words: what would you put in a handoff note for a robot system, and what is most often left out?',
          example: 'Where the code, maps and runbook live, how to start and stop it, the metrics and their trend, and who to call. Most often left out: the known weak spots.',
        },
      },
    ],
    recap: [
      'A handoff leaves a README, a runbook, versioned configuration, metrics and a privacy plan.',
      'Runbook steps are safe and bounded, with a clear point to stop and escalate.',
      'Mean time between interventions = robot-hours ÷ interventions; report the weekly trend.',
      'Treat robot camera footage as personal data: tell people, collect little, delete on a schedule.',
    ],
    words: [
      { term: 'handoff', means: 'passing a working system to the people who will run it, with what they need' },
      { term: 'runbook', means: 'step-by-step instructions for handling a known problem' },
      { term: 'escalate', means: 'pass a problem up to someone with more skill or authority' },
      { term: 'version control', means: 'a system such as git that keeps every version of files and who changed them' },
      { term: 'robot-hours', means: 'the number of robots times the hours each one worked' },
      { term: 'uptime', means: 'the share of scheduled time a system is available to work' },
      { term: 'personal data', means: 'information that can identify a person, such as a face in a video' },
    ],
    homework: {
      deed: 'Write a runbook entry for a device in your home and have it tested',
      how: 'Pick a device in your home that sometimes fails: the Wi-Fi router, a printer, a robot vacuum. Write a runbook entry for someone else in your home: the symptom, three safe things to check in order, what to do, and when to stop and call the maker or a technician. Leave out opening the case or anything electrical. Ask someone to read it and name one unclear step, then fix it.',
    },
  },

  // ═════════════════════ Unit 4 · Your Project ═════════════════════
  // One project through four lessons: a robot’s-eye map of a room in his own
  // home, with a planned route for a robot vacuum, checked against the room.
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'rob303-13',
    title: 'Your project: plan a robot’s map of your room',
    minutes: 13,
    goals: [
      'Choose a room, a robot and a task, and draw the project’s scope',
      'Pick a grid size and set success measures you can check with numbers',
      'Write a one-page project brief with a schedule and safety notes',
    ],
    steps: [
      {
        say: 'Unit four is your project, done in your own home and yours to keep. You will map a room as a robot would and plan a robot’s route through it.',
        board: {
          title: 'Your Project: A Robot’s-Eye Map of a Room',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: measure, map and plan the route',
            'Lesson 15: check it against the room; improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'It uses everything: frames, an occupancy grid, inflation, a wavefront or A*, a mission with faults, and an honest check of your own work.' },
      { say: 'You need a tape measure, graph paper or a free spreadsheet, a phone, and about forty minutes a lesson. No robot needed: you design for one.' },
      {
        say: 'First, scope. Pick one room, and pick the robot. A round robot vacuum is a good choice: about 34 cm across, so a radius near 17 cm.',
        board: {
          title: 'Scope and robot',
          lines: [
            'One room you can measure safely',
            'Robot: a round vacuum, about 34 cm across',
            'Task: reach every free spot, or go from A to B',
            'Sensor you assume: a 2D lidar on top',
            'Out of scope: moving heavy furniture',
          ],
        },
      },
      { say: 'Second, the grid. Cell size is a trade. Small cells show tight gaps but take longer by hand. For a room, 10 cm cells work well.' },
      {
        solve: {
          title: 'How many cells?',
          prompt: 'Your room is 4.2 m by 3.6 m. With 10 cm cells, how many cells does your grid have?',
          answer: 1512,
          tolerance: 0,
          unit: 'cells',
          hints: [
            '4.2 m is 42 cells across; 3.6 m is 36 cells.',
            'Multiply: 42 × 36.',
          ],
          solution: '4.2 m ÷ 0.1 m = 42 cells; 3.6 m ÷ 0.1 m = 36 cells. 42 × 36 = 1,512 cells. With 20 cm cells it would be 21 × 18 = 378, a quarter as many.',
          after: 'Over fifteen hundred. A spreadsheet handles that easily; on paper, 20 cm cells are kinder.',
        },
      },
      {
        check: {
          ask: 'You halve the cell size from 20 cm to 10 cm. What happens to the number of cells?',
          replies: ['It doubles', 'It stays the same', 'It goes up four times', 'It halves'],
          right: 2,
          why: 'Each direction gets twice as many cells, so 2 × 2 = 4 times as many. It is the same reason a finer map costs a robot memory and time.',
        },
      },
      { say: 'Choose 10 cm cells in a spreadsheet, 20 cm by hand. Either is honest, as long as you say which.' },
      {
        say: 'Third, success measures. Decide now how you will know it worked, so you cannot fool yourself later. Make them numbers you can check.',
        board: {
          title: 'How you will judge it',
          lines: [
            'Map: furniture within 10 cm of where you drew it',
            'Route: never closer than the inflated radius',
            'Prediction: route length within 10% of the walk',
            'Gaps: every gap under 40 cm marked blocked',
            'Written down before you start',
          ],
        },
      },
      { pause: 'Questions on scope, grid or success measures before you write your plan?' },
      { say: 'Fourth, safety. You will measure, not move. Do not lift or slide heavy furniture, do not climb, and keep cords and pets out of your way.' },
      { say: 'If a spot is unsafe to reach, mark it unknown. Robots do the same: an unknown cell is never treated as free.' },
      { say: 'Fifth, the schedule. One lesson’s homework for each step: plan, measure and map, check, finish. Put real dates on it.' },
      {
        say: 'Your plan fits on one page. Engineers call it a project brief. It is the first thing you would show a manager, and page one of your portfolio piece.',
        board: {
          title: 'A one-page project brief',
          lines: [
            'Goal, and the question it answers',
            'Scope: room, robot, task, and what is out',
            'Method: measure, grid, inflate, plan, check',
            'Success measures, as numbers',
            'Schedule and safety notes',
          ],
        },
      },
      { say: 'Write it simply. A brief that someone who is not an engineer can follow is a better brief, not a weaker one.' },
      {
        code: {
          title: 'Write the goal and scope',
          kind: 'write',
          prompt: 'Write the goal and scope part of your project brief: the room and its size, the robot and its size, the task, the cell size, and one thing that is out of scope.',
          starter: 'I will map my room.',
          tests: [
            { name: '40 to 120 words', words: [40, 120] },
            { name: 'Gives a size with a unit', uses: '\\d+(\\.\\d+)?\\s*(cm|centimeters|m|meters)\\b', flags: 'i' },
            { name: 'Names the robot', uses: 'vacuum|robot', flags: 'i' },
            { name: 'Names the grid or cell size', uses: 'cell|grid', flags: 'i' },
            { name: 'Says what is out of scope', uses: 'out of scope|not include|will not', flags: 'i' },
          ],
          hints: [
            'Name the room and its rough size, then the robot and its size.',
            'Add the task, the cell size, and a sentence that begins “Out of scope:”.',
          ],
          solution: 'I will map my bedroom, about 3.5 m by 3 m, as a robot would see it. I am designing for a round robot vacuum 34 cm across, with a 2D lidar on top. The task is to plan a route that reaches every free part of the floor. I will use a grid of 10 cm cells. Moving furniture is out of scope: I will measure it where it stands.',
          after: 'Clear and bounded. Anyone reading it knows exactly what you will and will not do.',
        },
      },
      {
        check: {
          ask: 'Which is a good success measure for this project?',
          replies: ['The map looks nice', 'The predicted route length is within 10% of the walked length', 'I worked hard on it', 'The robot would probably be fine'],
          right: 1,
          why: 'A good measure is a number you can check against the real world. “Looks nice” and “probably fine” cannot be proved wrong, so they cannot prove you right either.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which room will you map, what could go wrong in measuring it, and how will you guard against it?',
          example: 'My living room. The couch is hard to measure under, so I will measure its footprint at the floor and mark the space under it as unknown.',
        },
      },
    ],
    recap: [
      'The project: map a room of your home as a robot would, and plan a robot vacuum’s route through it.',
      'Scope it tightly: one room, one robot and its size, one task, and what is out of scope.',
      'Halving the cell size quadruples the cells; choose 10 cm or 20 cm on purpose.',
      'Write success measures as numbers before you start, and plan to measure, never to move furniture.',
    ],
    words: [
      { term: 'project brief', means: 'a one-page plan: goal, scope, method, success measures and schedule' },
      { term: 'scope', means: 'what a project will do, and just as clearly, what it will not' },
      { term: 'success measure', means: 'a number set in advance that shows whether the work succeeded' },
      { term: 'unknown cell', means: 'a grid cell with no data, which a planner treats as blocked' },
      { term: 'milestone', means: 'a dated point in a schedule when one part of the work is done' },
    ],
    homework: {
      deed: 'Write a one-page brief for your robot room-mapping project',
      how: 'Choose the room. In a document, write your project brief: the goal; the scope (room, robot and its size, task, cell size, and what is out of scope); the method; three or more success measures as numbers; a schedule with dates for lessons 14 to 16; and safety notes (measure only, no moving heavy furniture, no climbing). Sketch the room by eye on the back. Save it as page one of the project.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'rob303-14',
    title: 'Your project: measure, map and plan the route',
    minutes: 14,
    goals: [
      'Measure a room from an origin corner and draw it as an occupancy grid',
      'Inflate every obstacle by the robot’s radius plus a margin',
      'Plan a route with a wavefront and record its predicted length',
    ],
    steps: [
      {
        say: 'Today you do the work: measure the room, turn it into a grid, inflate it, and plan the route. Your brief from lesson 13 is your guide.',
        board: {
          title: 'Step 2: Measure, Map, Plan',
          lines: [
            'Pick an origin corner and two axes',
            'Measure each obstacle’s corners from the axes',
            'Fill the grid: free, occupied, unknown',
            'Inflate by the radius plus a margin',
            'Plan, trace back, and record the length',
          ],
        },
      },
      { say: 'Start with a frame, as a robot does. Choose one corner as the origin. One wall is the x-axis; the other wall is the y-axis.' },
      { say: 'Measure every obstacle by its corners: how far along x, how far along y. A bed becomes a rectangle with four corners. Write each down before you draw.' },
      { say: 'Measure twice. Hook the tape on the wall, keep it level and straight, and read it square. A slanted tape reads long.' },
      {
        lab: {
          title: 'Map the demonstration table first',
          at: 0,
          intro: 'Come to the demonstration table. A few boxes and a round bin sit on a taped floor. Before you do your room, map this small one with me.',
          steps: [
            {
              do: 'Set the origin at the taped corner',
              see: 'The x-axis runs along the long tape, the y-axis along the short one. Every measurement now has the same reference.',
            },
            {
              do: 'Measure the big box’s corners',
              see: 'Its corners sit at x = 0.60 to 1.00 m and y = 0.30 to 0.70 m. On 10 cm cells it fills columns 6 to 9 and rows 3 to 6.',
            },
            {
              do: 'Measure the round bin’s edge',
              ask: 'The bin’s edge crosses the middle of a cell. How should you mark that cell?',
              replies: ['Occupied: any part blocked means blocked', 'Free: it is mostly empty', 'Leave it out of the grid'],
              right: 0,
              why: 'A planner must never send the robot into a cell that holds an obstacle. Marking part-filled cells occupied is the safe, standard choice.',
            },
            {
              do: 'Inflate everything by 20 cm',
              see: 'Two cells of padding go around each object. A 50 cm gap between two boxes shrinks to 10 cm of free cells, one cell wide. The robot, now a point, can still pass.',
            },
            {
              do: 'Plan the route across the table',
              see: 'Numbered from the start, the wave flows around the padded boxes and reaches the goal at 23. With 10 cm cells, the route is about 2.3 m.',
            },
          ],
          record: 'In your own words: how did you turn a box on the floor into cells on the grid?',
          after: 'That is the whole method. Your room is just bigger, with more corners to measure.',
        },
      },
      { pause: 'Questions about measuring or marking cells before you do your own room?' },
      { say: 'Your room works the same way. Measure first, all of it, and only then draw. Drawing while you measure invites skipped corners.' },
      {
        say: 'Fill the grid. In a spreadsheet, make one cell per 10 cm square. Type 1 for occupied and 0 for free, and color them with conditional formatting.',
        board: {
          title: 'The grid in a spreadsheet',
          lines: [
            'One spreadsheet cell = 10 cm × 10 cm of floor',
            '1 = occupied, 0 = free, ? = unknown',
            'Conditional formatting: occupied cells dark',
            'Label the rows and columns in meters',
          ],
        },
      },
      {
        say: 'Now inflate. Pad each obstacle by the robot’s radius plus a safety margin. Then you can plan as if the robot were a single point.',
        board: {
          title: 'Inflation, by the numbers',
          lines: [
            'Robot radius: 17 cm.   Margin: 3 cm',
            'Pad = 20 cm = 2 cells of 10 cm',
            'Gap after inflating = gap − 2 × pad',
            'Gap ≤ 0 after inflating → blocked',
            'Walls get padded too',
          ],
        },
      },
      {
        solve: {
          title: 'Will the robot fit?',
          prompt: 'Between your couch and a bookshelf is a gap of 45 cm. You inflate each by 20 cm (a 17 cm radius plus a 3 cm margin). How much free gap is left, in centimeters?',
          answer: 5,
          unit: 'cm',
          hints: [
            'Both sides are padded, so the gap loses 2 × 20 cm.',
            '45 − 40.',
          ],
          solution: 'Each side grows by 20 cm, so the gap shrinks by 40 cm: 45 − 40 = 5 cm. On 10 cm cells that may round to blocked, so check which cells are wholly free.',
          after: 'Five centimeters: a tight fit. A real vacuum might squeeze through or bump. Say so in your notes.',
        },
      },
      {
        check: {
          ask: 'A doorway is 38 cm wide. Your robot is 34 cm across, and you pad by 20 cm on each side. What does the planner see?',
          replies: ['An open doorway', 'A blocked doorway', 'A wider doorway', 'Nothing at the door'],
          right: 1,
          why: 'Padding both sides takes 40 cm from a 38 cm gap, leaving less than nothing. The robot fits with 2 cm a side, but that is inside your margin, too tight to trust.',
        },
      },
      { say: 'Watch for low gaps too. A robot vacuum is about 10 cm tall. Under a bed with 12 cm of clearance it fits; under a couch at 8 cm it does not.' },
      {
        say: 'Then plan. Number the cells by wavefront from the start, or run A* on paper. Trace back from the goal to get the path.',
        board: {
          title: 'Plan and record',
          lines: [
            'Mark the start (the dock) and the goal',
            'Wavefront: number cells outward from the start',
            'Trace back: step to a neighbor one lower',
            'Length = number of steps × cell size',
            'Save the map and the path as a picture',
          ],
        },
      },
      { say: 'Unknown cells, like the space under a cabinet you cannot see, stay blocked in the plan. Assume the worst where you have no data.' },
      { say: 'If you know a little Python, you may code the wavefront instead. Either way, save the grid as a file so you can show it later.' },
      {
        check: {
          ask: 'Your grid shows a path of 38 steps on 10 cm cells with 4-way moves. What length do you record?',
          replies: ['38 cm', '3.8 m', '38 m', '0.38 m'],
          right: 1,
          why: 'Length = steps × cell size = 38 × 0.10 m = 3.8 m. Being off by ten is the commonest slip here, and one look at the room catches it.',
        },
      },
      { say: 'Keep a short log as you go: the date, what you measured, anything odd. A cable on the floor? A rug edge? A vacuum would care, so note it.' },
      {
        explain: {
          ask: 'Explain in your own words why you pad obstacles before planning, and why the margin matters as well as the radius.',
          look: ['radius', 'point', 'margin', 'error', 'gap'],
          model: 'Padding by the robot’s radius lets me plan as if the robot were a point, so any free cell is a place its center can go. The margin covers errors in my measuring and in the robot’s localization, so the path does not scrape.',
        },
      },
    ],
    recap: [
      'Measure from one origin corner along two axes, and record every obstacle by its corners.',
      'A cell that is even partly blocked is occupied; a cell with no data is unknown and stays blocked.',
      'Pad obstacles by the radius plus a margin; the gap left is the gap minus twice the pad.',
      'Plan by wavefront, trace back from the goal, and record the length: steps × cell size.',
    ],
    words: [
      { term: 'origin', means: 'the point all measurements are taken from, where x and y are both zero' },
      { term: 'footprint', means: 'the outline an object or a robot covers on the floor' },
      { term: 'padding', means: 'the extra cells added around an obstacle when it is inflated' },
      { term: 'clearance', means: 'the free space between a robot and an obstacle, sideways or overhead' },
      { term: 'conditional formatting', means: 'a spreadsheet feature that colors cells by their value' },
    ],
    homework: {
      deed: 'Measure your room and build its robot grid and planned route',
      how: 'Using your brief, measure the room from your origin corner: walls, furniture footprints, gaps and low clearances. Build the grid in a spreadsheet or on graph paper, mark occupied, free and unknown cells, then inflate by the robot’s radius plus margin. Mark a dock and a goal, plan the route by wavefront, and record its length. Save a picture of the grid. Measure only; do not move heavy furniture.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'rob303-15',
    title: 'Your project: check it against the room and improve it',
    minutes: 14,
    goals: [
      'Spot-check your map and walk your route, measuring the errors',
      'Compute a percent error and decide which error to fix first',
      'Improve the plan, recheck it, and keep a change log',
    ],
    steps: [
      {
        say: 'Today you check your work against reality, as any engineer does before signing off. Then you fix what the check finds.',
        board: {
          title: 'Step 3: Check and Improve',
          lines: [
            'Spot-check the map with a tape',
            'Walk the route; measure its real length',
            'Percent error against your success measures',
            'Find the biggest error and fix its cause',
            'Log what changed and why',
          ],
        },
      },
      { say: 'Check the map first. Pick five obstacle corners at random. Measure each again from the origin, and compare with your grid.' },
      { say: 'Write each check as a row: what you checked, what you expected, what you found, and the error.' },
      { say: 'Random matters. If you check only the corners you were sure of, you learn nothing. Number the corners and roll a die, or draw numbers from a hat.' },
      {
        say: 'Then walk the route. Lay a string or tape along the path your grid planned, and measure its length.',
        board: {
          title: 'Percent error',
          lines: [
            'error = |predicted − measured| / measured × 100%',
            'Predicted 4.6 m, measured 5.0 m',
            '|4.6 − 5.0| / 5.0 = 0.08 → 8%',
            'Within your 10% measure: it passes',
            'Write down the numbers, and pass or fail',
          ],
        },
      },
      {
        solve: {
          title: 'Percent error of the route',
          prompt: 'Your grid predicted a route of 11.2 m. Walking it with a tape, you measure 12.0 m. What is the percent error, measured against the walked length?',
          answer: 6.67,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The difference: 12.0 − 11.2 = 0.8 m.',
            '0.8 ÷ 12.0, then times 100.',
          ],
          solution: 'Error = |11.2 − 12.0| / 12.0 × 100% = 0.8 / 12.0 × 100% ≈ 6.67%. Under a 10% target, it passes. The prediction came out short, a hint about where the error lives.',
          after: 'About six point seven percent, and short. That is a clue worth following.',
        },
      },
      { say: 'Errors come from three places: your measuring, rounding objects to whole cells, and the curves a real path takes where the grid has sharp corners.' },
      {
        check: {
          ask: 'Your spot-checks are all within 3 cm, but one gap you drew as open is really 6 cm narrower. What do you fix first?',
          replies: ['Nothing; the average is fine', 'The gap: remeasure, redraw, and replan around it', 'Make the cells bigger', 'Change the robot'],
          right: 1,
          why: 'One error at a tight gap changes the plan: the route may pass where the robot cannot fit. Fix the error that changes a decision first, not the average.',
        },
      },
      {
        lab: {
          title: 'Check the table map with the rover',
          at: 0,
          intro: 'Come to the demonstration table. The rover will drive the route you planned here. Watch where it agrees with your grid and where it does not.',
          steps: [
            {
              do: 'Send the rover along the planned route',
              see: 'It follows the cells, turning at each corner. Its lidar outline of the boxes lies over your grid almost exactly.',
            },
            {
              do: 'Compare its lidar map with your grid',
              ask: 'The rover’s lidar shows the round bin 8 cm left of where you drew it. The boxes line up. What is the likely cause?',
              replies: ['A measuring slip when you mapped the bin', 'The rover’s wheels are too big', 'The bin moved by itself'],
              right: 0,
              why: 'The other objects line up, so the rover’s frame is right. One object off points at one measurement. Remeasure it from the origin.',
            },
            {
              do: 'Measure the bin again',
              see: 'You had measured to the rim on the wrong side. Corrected, it shifts 8 cm, and one padded cell now blocks the narrow gap you planned through.',
            },
            {
              do: 'Replan with the corrected map',
              see: 'The wave goes around the other side. The route is 0.3 m longer and has room to spare. One remeasured object changed the plan.',
            },
          ],
          record: 'In your own words: how did comparing two independent maps find a mistake that neither showed alone?',
          after: 'Two independent sources that agree are the strongest check you have. It is the same idea as fusing a measurement with an estimate.',
        },
      },
      { pause: 'Questions about checking before you improve your own plan?' },
      {
        say: 'Now improve. Fix the cause, not just the number. Then rerun the check to prove the fix worked.',
        board: {
          title: 'Improve, then prove it',
          lines: [
            'Remeasure the worst object; correct the grid',
            'Replan; compare the old and new routes',
            'Try a second plan: 8-way moves or a finer grid',
            'Rerun the checks; record before and after',
            'Stop when your success measures pass',
          ],
        },
      },
      { say: 'Add a mission too. Write a short state machine for your robot in this room: DOCK, CLEAN, AVOID, RETURN, and a FAULT for a stuck wheel or a lift.' },
      { say: 'Robot vacuums have cliff sensors that look down for stairs. If your room has a step, mark it as a lethal edge in the map and a fault in the mission.' },
      {
        check: {
          ask: 'Your route passes 2 cm from a floor lamp’s cord. What is the best improvement?',
          replies: ['Mark the cord as an obstacle and replan', 'Ignore it; cords are flat', 'Speed up past it', 'Remove the margin to make room'],
          right: 0,
          why: 'Robot vacuums tangle in cords, and real ones treat cords as obstacles. Mark the cells occupied, pad them and replan; then tidy the cord in real life too.',
        },
      },
      { say: 'Your improvements should follow from your checks, not from a hunch. Every change in the log points back to a measurement.' },
      {
        say: 'Log every change. A change log is short: the date, what changed, why, and the result. It turns a messy week into a story you can tell.',
        board: {
          title: 'A change log',
          lines: [
            '2026-12-10  bin remeasured: it was 8 cm off',
            '2026-12-10  replanned: route 4.9 m → 5.2 m',
            '2026-12-11  cord marked; margin kept at 3 cm',
            '2026-12-11  route error now 4%: passes',
            'Every line: what, why, result',
          ],
        },
      },
      { say: 'If a success measure still fails, say so. A failed measure with a clear reason and a next step is honest engineering, and interviewers respect it.' },
      {
        note: {
          prompt: 'In your own words: what was the biggest error your check found, what caused it, and how did you fix it?',
          example: 'The couch footprint was 12 cm too short because I measured the seat, not the legs. I remeasured at the floor, and the route moved to the other side of the coffee table.',
        },
      },
    ],
    recap: [
      'Check the map at random points and walk the route; write expected, found and error for each.',
      'Percent error = |predicted − measured| ÷ measured × 100%, judged against your success measures.',
      'Fix first the error that changes a decision, then rerun the check to prove the fix.',
      'Keep a change log of what changed, why, and the result, and report any measure that still fails.',
    ],
    words: [
      { term: 'spot-check', means: 'checking a few items picked at random to judge the whole' },
      { term: 'percent error', means: 'the size of an error as a share of the true value, times 100' },
      { term: 'change log', means: 'a dated list of the changes made to a piece of work, and why' },
      { term: 'cliff sensor', means: 'a downward-looking sensor that stops a robot at a drop such as a stair' },
      { term: 'independent check', means: 'a test by a different method or source that could catch your mistakes' },
    ],
    homework: {
      deed: 'Check your room map against the real room and improve it',
      how: 'Spot-check five random obstacle corners with a tape and record each error. Lay a string or tape along your planned route, measure its real length, and work out the percent error. Fix the worst error, replan and recheck. Write a short state machine for your robot in this room, with at least one fault. Keep a change log of every fix: date, what, why, result.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'rob303-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Put the project together as a one-page report and a portfolio summary',
      'Name the project on a résumé and tell it as an interview story',
      'Choose the next step in learning robot perception and autonomy',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish your project and learn to show it: a one-page report, a portfolio page, a résumé line, and an interview story.',
        board: {
          title: 'Step 4: Finish and Show',
          lines: [
            'A one-page report: question, method, results',
            'The map and the route as clear pictures',
            'Results against your success measures',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report follows the shape of every engineering report: what you set out to do, how, what you found, and what you would do next.',
        board: {
          title: 'The one-page report',
          lines: [
            'Goal: one sentence',
            'Method: measure, grid, inflate, plan, check',
            'Results: errors, and pass or fail, as numbers',
            'Changes made and why (from the change log)',
            'Limits and next steps',
          ],
        },
      },
      { say: 'Put the pictures first. A cleanly colored grid with the route drawn on it says more in a second than a paragraph. Label the axes and the scale.' },
      { say: 'Add one more number: coverage time. If the vacuum cleans a strip as wide as its brush, how long would one pass of the room take?' },
      {
        solve: {
          title: 'How long to cover the room?',
          prompt: 'Your room has 9.6 m² of free floor. The vacuum cleans a strip 0.25 m wide and drives at 0.25 m/s. Ignoring turns and overlap, how many seconds does one full pass take?',
          answer: 153.6,
          tolerance: 1,
          unit: 's',
          hints: [
            'Path length = area ÷ strip width = 9.6 ÷ 0.25.',
            '38.4 m ÷ 0.25 m/s.',
          ],
          solution: 'Path length = 9.6 / 0.25 = 38.4 m. Time = 38.4 / 0.25 = 153.6 s, about 2.6 minutes. Real vacuums overlap their strips and turn often, so expect two or three times that.',
          after: 'Under three minutes on paper. Time a real vacuum if you have one, and you will see why overlap matters.',
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé line for this project?',
          replies: ['Did a robot project at home', 'Mapped a room as a 10 cm grid, planned a robot route, verified it to 4% by tape', 'Very interested in robots and AI', 'Learned many things about perception'],
          right: 1,
          why: 'A strong line says what you did, by what method, and a measured result. It invites an interviewer to ask about it, which is exactly what you want.',
        },
      },
      {
        say: 'In an interview, tell it as a story. A common shape is STAR: situation, task, action, result. Keep it under two minutes.',
        board: {
          title: 'Telling it in an interview (STAR)',
          lines: [
            'Situation: planning a robot’s route in a real room',
            'Task: a map and a route a robot could trust',
            'Action: measured, gridded, inflated, planned, checked',
            'Result: 4% route error; one gap fixed by remeasuring',
            'Then: what you would do next',
          ],
        },
      },
      { say: 'The best part of the story is usually the mistake you caught. Interviewers ask about it because it shows you check your own work.' },
      { say: 'Practice it out loud twice, and time yourself. Most people run long the first time.' },
      { pause: 'Questions about the report or the interview before we talk about what comes next?' },
      {
        code: {
          title: 'Write the portfolio summary',
          kind: 'write',
          prompt: 'Write the portfolio summary of your project: one paragraph of 50 to 120 words, with what you built, the method, one number from your results, and what you would do next.',
          starter: 'I made a map.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: 'Names the grid', uses: 'grid', flags: 'i' },
            { name: 'Gives a result as a percent', uses: '\\d+(\\.\\d+)?\\s*(%|percent)', flags: 'i' },
            { name: 'Says what comes next', uses: '\\bnext\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you built and in which room.',
            'Add the method in one sentence, one number from your results, and a last sentence that begins “Next, I would”.',
          ],
          solution: 'I mapped my 3.5 m by 3 m bedroom as a robot would see it, using a 10 cm occupancy grid built in a spreadsheet. I padded every obstacle by a robot vacuum’s 17 cm radius plus a 3 cm margin, then planned a route from the dock with a wavefront search. Walking the route with a tape, my predicted length was within 4% of the real one, after one remeasured obstacle changed the plan. Next, I would run the same map in a ROS 2 simulator with Nav2.',
          after: 'That paragraph, the map and the report together make a real portfolio piece.',
        },
      },
      {
        say: 'What to learn next. Every tool you met here is free to learn, and they are the ones working engineers use.',
        board: {
          title: 'Where to go next',
          lines: [
            'ROS 2 tutorials: nodes, topics, bag files',
            'Nav2: costmaps and planners on real robots',
            'OpenCV: calibration and image processing',
            'A simulator like Gazebo, then a small kit robot',
            'Probabilistic Robotics: the classic textbook',
          ],
        },
      },
      { say: 'Start small. Do the ROS 2 tutorials, then load a simple map into Nav2 in simulation and send the robot a goal. You will recognize every piece.' },
      { say: 'Jobs that use these skills include robotics engineer, autonomy engineer, perception engineer, field service engineer and robotics technician.' },
      {
        check: {
          ask: 'You want to build on this project next month. Which step fits best?',
          replies: ['Buy an expensive robot arm first', 'Load your room map into a free simulator and run a planner on it', 'Start over with a different room', 'Skip the testing next time'],
          right: 1,
          why: 'A simulator uses the work you already have, costs nothing, and teaches the real tools. Hardware comes later, once the software side is sure.',
        },
      },
      { say: 'Put the project where people can see it: a portfolio page, a GitHub repository with your spreadsheet and pictures, or a PDF you can attach.' },
      { say: 'You began this class with a grid of pixels. You end it with a robot’s view of your own home, checked against reality. Well done.' },
      {
        note: {
          prompt: 'In your own words: tell your project as a STAR story in four sentences, ending with what you would do next.',
          example: 'I wanted to see a room as a robot does. My task was a map and route a vacuum could trust. I measured, gridded, padded, planned and checked by tape. The route was within 4% after one fix; next I would simulate it in Nav2.',
        },
      },
    ],
    recap: [
      'A one-page report: goal, method, results as numbers, changes made, and limits and next steps.',
      'Pictures first: a labeled grid with the route drawn on it.',
      'A strong résumé line names what you did, the method and a measured result; tell it as STAR.',
      'Next: the ROS 2 tutorials, Nav2 in simulation, OpenCV, and the textbook Probabilistic Robotics.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of finished work you can show to employers' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'coverage', means: 'reaching every free part of an area, as a cleaning robot must' },
      { term: 'Nav2', means: 'the free navigation software for ROS 2: maps, costmaps, planners and controllers' },
      { term: 'limitation', means: 'an honest statement of what your work does not show or cannot do' },
    ],
    homework: {
      deed: 'Finish your room-mapping report and portfolio page and record your story',
      how: 'Write the one-page report: goal, method, results against your success measures with numbers, changes from your change log, limits and next steps. Put the labeled grid and route picture first. Write a one-paragraph portfolio summary and a one-line résumé entry. Then tell the project as a STAR story out loud, under two minutes, and record it on your phone.',
      link: 'https://docs.ros.org/en/jazzy/Tutorials.html',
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
  // ── Units 2–4 ──
  {
    ask: 'A robot at (1, 2) faces 90°. Its lidar sees a point at (2, 0) in the robot’s own frame. Where is the point in the world frame?',
    replies: ['(3, 2)', '(1, 4)', '(1, 0)', '(−1, 2)'],
    right: 1,
    why: 'Facing 90° means facing +y. x = 1 + 2·cos 90° = 1, y = 2 + 2·sin 90° = 4. Shifting without rotating gives the wrong (3, 2).',
  },
  {
    ask: 'A stereo camera’s depth error is 2 cm at 2 m. With the same disparity error, about what is it at 6 m?',
    replies: ['6 cm', '4 cm', '12 cm', '18 cm'],
    right: 3,
    why: 'Stereo depth error grows with Z². Three times as far gives nine times the error: 2 × 9 = 18 cm. Assuming it grows only in step with distance gives 6 cm.',
  },
  {
    ask: 'A differential-drive robot has a track width of 0.4 m. Its right wheel rolls 1.2 m and its left wheel 1.0 m. How much does it turn?',
    replies: ['0.5 rad to the left', '0.5 rad to the right', '0.2 rad to the left', '2.2 rad to the left'],
    right: 0,
    why: 'Δθ = (d_R − d_L)/b = 0.2 / 0.4 = 0.5 rad, about 29°. The right wheel went farther, so the robot turns left, counterclockwise.',
  },
  {
    ask: 'In a 1D Kalman filter, x = 4 m with P = 3. The robot moves 1 m with motion noise Q = 1. What are x and P after the prediction?',
    replies: ['x = 5, P = 2', 'x = 4, P = 4', 'x = 5, P = 4', 'x = 5, P = 3'],
    right: 2,
    why: 'Prediction adds the move to x and the motion noise to P: x = 4 + 1 = 5, P = 3 + 1 = 4. Uncertainty always grows while the robot moves without measuring.',
  },
  {
    ask: 'On a grid where the robot may also move diagonally, why is Manhattan distance a poor heuristic for A*?',
    replies: ['It is too slow to compute', 'It can overestimate, so A* may miss the shortest path', 'It ignores obstacles', 'It only works outdoors'],
    right: 1,
    why: 'A diagonal step costs √2 ≈ 1.41, but Manhattan counts it as 2. An overestimate breaks A*’s promise of a shortest path. Octile distance is the right guess.',
  },
  {
    ask: 'A cart drives at 2 m/s. Its watchdog trips 0.2 s after the sensor goes quiet, and it brakes at 4 m/s². How far does it go after the sensor goes quiet?',
    replies: ['0.4 m', '0.5 m', '1.4 m', '0.9 m'],
    right: 3,
    why: 'Timeout travel: 2 × 0.2 = 0.4 m. Braking: 2² / (2 × 4) = 0.5 m. Total 0.9 m. Leaving out either part makes the robot think it can stop sooner than it can.',
  },
  {
    ask: 'A warehouse needs 90 totes moved an hour. One robot’s full cycle takes 180 s. How many robots meet the rate, before any spare?',
    replies: ['5', '4', '6', '3'],
    right: 0,
    why: 'One robot: 3600 / 180 = 20 totes an hour. 90 / 20 = 4.5, rounded up to 5. Rounding down to 4 misses the target every hour.',
  },
  {
    ask: 'A robot with a 2D lidar 20 cm off the floor keeps bumping into the top of a low table. What is the most likely root cause?',
    replies: ['The lidar is too accurate', 'The map has too many cells', 'The table top is above the lidar’s single scan plane', 'The table is too heavy'],
    right: 2,
    why: 'A 2D lidar sees one flat slice, so it sees the table’s legs but not its top. A sensor that covers the robot’s full height, such as a depth camera, closes the gap.',
  },
  {
    ask: 'A camera calibration reports a reprojection error of 3 pixels. What should the engineer do?',
    replies: ['Accept it and mount the camera', 'Find and drop the bad images, then recalibrate', 'Type a different square size until it drops', 'Turn off the lens distortion model'],
    right: 1,
    why: 'Good calibrations are usually well under a pixel. A large error means bad data, such as blurry photos or misfound corners. Remove them and rerun; never fudge the board size.',
  },
  {
    ask: 'Six robots run 10 hours a day for 5 days, and staff have to step in 15 times. What is the mean time between interventions?',
    replies: ['2.5 robot-hours', '50 robot-hours', '4 robot-hours', '20 robot-hours'],
    right: 3,
    why: 'Robot-hours = 6 × 10 × 5 = 300. 300 / 15 = 20 robot-hours between interventions. Track it weekly; a falling number is an early warning.',
  },
];
