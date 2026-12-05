// MATH 102 — Precalculus & Trigonometry. Professor Rina Tambunan, the Lantern
// Room, in the Hall of Mathematics & Physics. Four lessons and the final test;
// the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math102-1',
    title: 'Right triangles and the unit circle',
    minutes: 13,
    goals: [
      'Use sine, cosine and tangent to find a side or an angle of a right triangle',
      'Know the special triangles and convert between degrees and radians',
      'Read sine and cosine off the unit circle, with the right sign',
    ],
    steps: [
      {
        say: 'Welcome to Precalculus. This is calculus without the calculus: the last tools you need. Today we start with triangles and one very useful circle.',
        board: {
          title: 'Right Triangles and the Unit Circle',
          lines: [
            'Sides of a right triangle: opposite, adjacent, hypotenuse',
            'Sine, cosine, tangent',
            'The special triangles',
            'Radians and the unit circle',
          ],
        },
      },
      { say: 'A right triangle has one 90° angle. Pick one of the other angles, call it θ. The side across from θ is opposite. The side touching it is adjacent.' },
      { say: 'The longest side, across from the right angle, is the hypotenuse. It is never opposite or adjacent. It has a name of its own.' },
      {
        say: 'Three ratios of sides carry all of trigonometry. Remember them as SOH-CAH-TOA.',
        board: {
          title: 'SOH-CAH-TOA',
          lines: [
            'sin θ = opposite / hypotenuse',
            'cos θ = adjacent / hypotenuse',
            'tan θ = opposite / adjacent',
            'Triangle 3-4-5, θ across from the 3:',
            'sin θ = 3/5 = 0.6   cos θ = 4/5 = 0.8   tan θ = 3/4 = 0.75',
          ],
        },
      },
      { say: 'Why does it work? Right triangles with equal angles are the same shape at different sizes, so the side ratios never change. The calculator knows them.' },
      { say: 'One warning before you touch a calculator. Check whether it is in degree mode or radian mode. A great many wrong trig answers are just that switch.' },
      {
        check: {
          ask: 'A right triangle has legs 5 and 12 and hypotenuse 13. Angle A is across from the 5. What is cos A?',
          replies: ['5/13', '12/13', '5/12', '12/5'],
          right: 1,
          why: 'Cosine is adjacent over hypotenuse. The side touching A, other than the hypotenuse, is the 12. So cos A = 12/13. The 5/13 is sin A.',
        },
      },
      {
        say: 'Now use it. A ladder 12 feet long leans against a wall and makes a 70° angle with the ground. How high up the wall does it reach?',
        board: {
          title: 'A ladder at 70°',
          lines: [
            'The height is opposite 70°. The ladder is the hypotenuse.',
            'sin 70° = height / 12',
            'height = 12 · sin 70°',
            'height = 12 (0.9397) ≈ 11.28 feet',
          ],
        },
      },
      { say: 'To go from sides to an angle, use the inverse buttons: sin⁻¹, cos⁻¹, tan⁻¹. A ramp rising 1 foot in 12 feet of run has angle tan⁻¹(1/12), about 4.76°.' },
      {
        solve: {
          title: 'The height of a tree',
          prompt: 'You stand 40 feet from the base of a tree. The angle from the ground up to its top is 35°. Ignore the height of your eyes. How tall is the tree, to the nearest foot? (Degree mode!)',
          answer: 28,
          unit: 'feet',
          hints: [
            'The 40 feet is adjacent to the 35° angle. The tree height is opposite it. Which ratio uses opposite and adjacent?',
            'tan 35° = height / 40, so height = 40 · tan 35°. tan 35° ≈ 0.7002.',
          ],
          solution: 'tan 35° = height/40. Height = 40 × tan 35° = 40 × 0.7002 ≈ 28.0 feet. To check: the angle is under 45°, so the tree should be shorter than 40 feet. It is.',
          after: 'Surveyors have measured things they could not climb this way for thousands of years.',
        },
      },
      {
        say: 'Two triangles are worth knowing cold, because their ratios are exact. Copy them down.',
        board: {
          title: 'The special triangles',
          lines: [
            '45-45-90: sides 1, 1, √2.   sin 45° = cos 45° = √2/2',
            '30-60-90: sides 1, √3, 2 (the 1 is across from 30°)',
            'sin 30° = 1/2    cos 30° = √3/2    tan 30° = √3/3',
            'sin 60° = √3/2   cos 60° = 1/2     tan 60° = √3',
            'Notice: sin 30° = cos 60°. Complements swap sine and cosine.',
          ],
        },
      },
      { say: 'Triangles only handle angles under 90°. A circle handles every angle. Draw a circle of radius 1 around the origin. We call it the unit circle.' },
      { say: 'Start at the point (1, 0) and turn counterclockwise by θ. Where you stop is the point (cos θ, sin θ). Cosine is how far across. Sine is how high.' },
      {
        say: 'On a circle there is a better unit than degrees. A radian is the angle that cuts off an arc as long as the radius.',
        board: {
          title: 'Radians',
          lines: [
            'A full turn is 360° = 2π radians.   Half a turn: 180° = π',
            'degrees → radians: multiply by π/180',
            '30° = π/6     45° = π/4     60° = π/3     90° = π/2',
            '120° = 2π/3   135° = 3π/4   150° = 5π/6   180° = π',
          ],
        },
      },
      {
        lab: {
          title: 'The brass unit circle',
          at: 0,
          intro: 'Come to the demonstration table. A brass hoop of radius one, an arm that swings from its center, and two plumb lines. Watch the tip of the arm.',
          steps: [
            { do: 'Swing the arm to 30°', see: 'The tip sits at height 0.5. Its plumb line drops to the horizontal axis at 0.866. So (cos 30°, sin 30°) = (0.866, 0.5).' },
            { do: 'Swing the arm to 90°', see: 'The tip is straight above the center. Across: 0. Height: 1. So cos 90° = 0 and sin 90° = 1.' },
            {
              do: 'Swing the arm to 150°',
              ask: 'Which point is the tip at?',
              replies: ['(0.866, 0.5)', '(−0.866, 0.5)', '(−0.866, −0.5)'],
              right: 1,
              why: '150° is 30° short of the left axis, so it is the 30° picture mirrored. Same height, 0.5, but now to the left of center, so cosine is negative.',
            },
            {
              do: 'Swing the arm to 225°',
              ask: 'What are the signs of sin 225° and cos 225°?',
              replies: ['Sine positive, cosine negative', 'Both negative', 'Sine negative, cosine positive'],
              right: 1,
              why: '225° is below the axis and to the left. Below means sine is negative. Left means cosine is negative. Both are −0.707.',
            },
            { do: 'Swing the arm all the way round', see: 'At 360°, which is 2π radians, the tip is back at (1, 0). Every angle after that repeats the same points. That repeating is why trig describes cycles.' },
          ],
          record: 'In your own words: how do you find sin 150° from the 30° triangle?',
          after: 'Sine is the height and cosine is the distance across. The whole class comes back to that picture.',
        },
      },
      {
        say: 'Do not memorize the whole circle. Memorize the first quadrant and use a reference angle: the sharp angle between the arm and the horizontal axis.',
        board: {
          title: 'Signs and reference angles',
          lines: [
            'Quadrant I: sin +, cos +.   II: sin +, cos −',
            'III: sin −, cos −.          IV: sin −, cos +',
            'Find the reference angle, take its value, then fix the sign.',
            'sin 210°: reference 30°, so |sin| = 1/2. Quadrant III: −1/2',
          ],
        },
      },
      {
        check: {
          ask: 'What is cos(5π/6)?',
          replies: ['√3/2', '1/2', '−√3/2', '−1/2'],
          right: 2,
          why: '5π/6 is 150°. Its reference angle is 30°, and cos 30° = √3/2. In the second quadrant the cosine is negative, so the answer is −√3/2.',
        },
      },
      {
        solve: {
          title: 'A point on the circle',
          prompt: 'What is sin(7π/6)? Type it as a decimal or a fraction. (First turn 7π/6 into degrees.)',
          answer: -0.5,
          tolerance: 0.001,
          accept: ['-1/2'],
          hints: [
            '7π/6 = 7 × 30° = 210°. That is in the third quadrant.',
            'The reference angle is 30°, where sine is 1/2. Sine is negative in the third quadrant.',
          ],
          solution: '7π/6 is 210°. The reference angle is 210° − 180° = 30°, and sin 30° = 1/2. In quadrant III sine is negative, so sin(7π/6) = −1/2.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are sine and cosine on the unit circle, and why can a negative one happen?',
          example: 'Cosine is how far right of center the point is, and sine is how high. They go negative when the point is left of center or below it.',
        },
      },
      { pause: 'Any questions so far? Degrees against radians is the part most people need to say out loud once.' },
      { say: 'Everything in the next three lessons rests on that circle. Next time the circle starts to roll, and we will graph it.' },
    ],
    recap: [
      'sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent. Use the inverse buttons to find an angle.',
      'Know the 45-45-90 and 30-60-90 triangles: their ratios are exact, not decimals.',
      'π radians is 180°. Multiply degrees by π/180 to get radians.',
      'On the unit circle the point at angle θ is (cos θ, sin θ). Use a reference angle, then fix the sign by quadrant.',
    ],
    words: [
      { term: 'hypotenuse', means: 'the longest side of a right triangle, across from the right angle' },
      { term: 'sine, cosine, tangent', means: 'the ratios opp/hyp, adj/hyp and opp/adj of a right triangle' },
      { term: 'radian', means: 'the angle that cuts off an arc as long as the radius; π radians = 180°' },
      { term: 'unit circle', means: 'the circle of radius 1 about the origin; the point at angle θ is (cos θ, sin θ)' },
      { term: 'reference angle', means: 'the sharp angle between the terminal arm and the horizontal axis' },
    ],
    homework: {
      deed: 'Measure the height of a tall thing with a tape measure and a phone',
      how: 'Pick a tree, pole or building. Stand a measured distance away (say 30 feet) and use your phone\'s level or measure app to read the angle up to the top. Height = distance × tan(angle), plus the height of your eyes. Then write sin, cos and tan of 30° and 45° from memory and check them.',
      link: 'https://www.khanacademy.org/math/trigonometry',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math102-2',
    title: 'Graphs of sine, cosine and tangent',
    minutes: 13,
    goals: [
      'Sketch the graphs of sine and cosine and name their key points',
      'Read amplitude, period, shift and midline from an equation',
      'Write a sine or cosine model for something that repeats, and graph tangent',
    ],
    steps: [
      {
        say: 'Last time the arm swung round the circle. Today we unroll it. Plot the height of the tip against the angle, and you get a wave.',
        board: {
          title: 'Graphs of Sine, Cosine and Tangent',
          lines: [
            'The sine wave, point by point',
            'Cosine: the same wave, shifted',
            'Amplitude, period, shift, midline',
            'Tangent and its breaks',
          ],
        },
      },
      {
        say: 'Here are the heights of the tip as the angle grows from 0 to 2π. Those five heights make the whole wave.',
        board: {
          title: 'The sine graph, key points',
          lines: [
            'x:       0     π/2    π     3π/2    2π',
            'sin x:   0      1     0      −1      0',
            'Rises to 1, falls through 0 to −1, returns to 0',
            'Then it repeats. Period = 2π',
            'Highest 1, lowest −1: the graph lives between them',
          ],
        },
      },
      { say: 'Cosine is the horizontal distance of the same tip. It starts at its highest point, 1, because at angle 0 the tip is all the way across.' },
      {
        say: 'So cosine is just sine slid over. Same shape, same period, different starting place.',
        board: {
          title: 'The cosine graph',
          lines: [
            'x:       0     π/2    π     3π/2    2π',
            'cos x:   1      0     −1     0       1',
            'cos x = sin(x + π/2): sine slid left by a quarter turn',
            'Sine starts in the middle going up. Cosine starts at the top.',
          ],
        },
      },
      { say: 'Why care? Tides, daylight hours, a plucked string, a swing, wall outlet current. Anything that repeats on a schedule is a sine wave in disguise.' },
      {
        say: 'Real waves are bigger, slower or shifted. One formula handles all of them. Each letter does one job.',
        board: {
          title: 'y = A sin(B(x − C)) + D',
          lines: [
            'Amplitude = |A|: how far the wave rises above its middle',
            'Period = 2π / B: the length of one full cycle',
            'Phase shift = C: slide right by C (left if C is negative)',
            'Midline: y = D, the middle height',
            'Highest = D + |A|    lowest = D − |A|',
          ],
        },
      },
      { say: 'Try y = 3 sin(2x) + 1. Amplitude 3. Period 2π/2 = π. Midline y = 1. It runs from −2 up to 4, and it repeats every π.' },
      {
        check: {
          ask: 'What is the period of y = 5 sin(x/2)?',
          replies: ['π', '2π', '4π', '5π'],
          right: 2,
          why: 'Here B = 1/2, so the period is 2π ÷ (1/2) = 4π. A smaller B stretches the wave. The 5 only changes how tall it is.',
        },
      },
      {
        lab: {
          title: 'Drawing sine on the graph table',
          at: 2,
          intro: 'Come to the graph table. Pins, a grid and a length of string. We will draw sine by hand, and then bend it.',
          steps: [
            { do: 'Pin sin x at 0, π/6, π/2, 5π/6 and π', see: 'The pin heights are 0, 0.5, 1, 0.5, 0. They make one hill, balanced about π/2.' },
            { do: 'Pin the second half, π to 2π', see: 'The heights mirror below the axis: −0.5 at 7π/6, −1 at 3π/2, back to 0 at 2π. A string through all the pins is one smooth wave.' },
            {
              do: 'Plot 2 sin x on the same grid',
              ask: 'Where does the new wave reach its highest point?',
              replies: ['Height 2, at the same x as before', 'Height 1, twice as far along', 'Height 2, at half the x'],
              right: 0,
              why: 'The 2 multiplies every height. The peaks are twice as tall but still fall at x = π/2. Amplitude changes height only, not timing.',
            },
            {
              do: 'Plot sin(2x) on the same grid',
              ask: 'How long is one full cycle of sin(2x)?',
              replies: ['4π', 'π', 'π/2'],
              right: 1,
              why: 'sin(2x) finishes a cycle when 2x reaches 2π, which is at x = π. The wave is squeezed to half its length.',
            },
            { do: 'Plot sin x + 3', see: 'The whole wave rides 3 higher: lowest 2, highest 4, midline at height 3. The shape and the period are unchanged.' },
          ],
          record: 'In your own words: what does each of A, B and D do to the sine graph?',
          after: 'Height, stretch and lift. Once you can see those three moves, you can read any wave.',
        },
      },
      {
        say: 'A Ferris wheel is a wave you can ride. Radius 25 feet, center 30 feet up, one turn every 8 minutes, and you board at the very bottom.',
        board: {
          title: 'The Ferris wheel model',
          lines: [
            'Amplitude = radius = 25.   Midline = center height = 30',
            'Period 8 minutes, so B = 2π/8 = π/4',
            'Starts at the bottom: use −cos (cosine starts at the top)',
            'h(t) = −25 cos(πt/4) + 30',
            'Check t = 0: −25(1) + 30 = 5 feet. Check t = 4: 55 feet.',
          ],
        },
      },
      {
        solve: {
          title: 'Where are you at 3 minutes?',
          prompt: 'Use h(t) = −25 cos(πt/4) + 30, with t in minutes. How high are you at t = 3? Give feet to one decimal. (Radian mode!)',
          answer: 47.7,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'Put t = 3 in: the angle is π · 3/4 = 3π/4, which is 135°.',
            'cos(3π/4) = −0.7071, so h = −25(−0.7071) + 30.',
          ],
          solution: 'The angle is 3π/4, where cos = −√2/2 ≈ −0.7071. h = −25(−0.7071) + 30 = 17.68 + 30 ≈ 47.7 feet. Sensible: at 3 of 8 minutes you are past the halfway-up point, 30 feet, and still rising toward the top at 4 minutes.',
        },
      },
      { say: 'A word on shifts. Replace x with x − C and the whole graph slides right by C. Sine to cosine is that same move, a quarter turn to the left.' },
      { say: 'Now tangent. Tangent is sine over cosine. That one fact explains its whole graph.' },
      {
        say: 'When cosine is zero we divide by zero, so tangent breaks. The graph shoots up toward infinity at a vertical asymptote, then comes back from below.',
        board: {
          title: 'The tangent graph',
          lines: [
            'tan x = sin x / cos x',
            'tan 0 = 0     tan(π/4) = 1     tan(π/3) ≈ 1.73',
            'Undefined where cos x = 0: x = π/2, 3π/2, and so on',
            'Period π (not 2π); no highest or lowest value',
            'Between asymptotes it always climbs from −∞ to +∞',
          ],
        },
      },
      {
        check: {
          ask: 'Between 0 and 2π, where is tan x undefined?',
          replies: ['At π and 2π', 'At π/2 and 3π/2', 'At π/4 and 5π/4', 'Only at 0'],
          right: 1,
          why: 'Tangent is undefined where cosine is zero: π/2 and 3π/2. At π and 2π the sine is zero, so the tangent is 0, not undefined.',
        },
      },
      {
        check: {
          ask: 'Which equation is a wave with midline 2, amplitude 3, that starts at its highest point when x = 0?',
          replies: ['y = 3 cos x + 2', 'y = 3 sin x + 2', 'y = 2 cos x + 3', 'y = −3 cos x + 2'],
          right: 0,
          why: 'Cosine starts at its top, so use cos. The amplitude 3 multiplies it, and the +2 lifts the midline. Starting at 3 + 2 = 5 is the highest point. With −3 it would start at the lowest.',
        },
      },
      {
        solve: {
          title: 'Low tide to high tide',
          prompt: 'A model tide at a harbor is h(t) = 2 sin(πt/6) + 5 feet, with t in hours. Its period is 12 hours. How many hours pass from a low tide to the next high tide?',
          answer: 6,
          unit: 'hours',
          hints: [
            'Period = 2π ÷ (π/6) = 12 hours for a full cycle: high, low, high.',
            'Low to the next high is half of a cycle.',
          ],
          solution: 'Period = 2π/(π/6) = 12 hours. A full cycle runs from one high tide to the next high tide, so going from a low to the next high is half the period: 6 hours.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you read the amplitude, period and midline from an equation like y = 3 sin(2x) + 1?',
          example: 'Amplitude is the number out front, 3. The period is 2π divided by the number multiplying x, so π. The midline is the number added at the end, y = 1.',
        },
      },
      { pause: 'Any questions? Whether to use sine or cosine, and when a shift matters, trip up almost everyone at first.' },
      { say: 'Next time we find out what the waves are good for: identities that connect them, and equations you can solve. Bring the unit circle with you.' },
    ],
    recap: [
      'Sine and cosine are waves with period 2π, between −1 and 1. Cosine is sine shifted a quarter turn, so it starts at the top.',
      'In y = A sin(B(x − C)) + D: amplitude |A|, period 2π/B, shift C, midline y = D.',
      'To model a cycle, take the amplitude as half the swing, the midline as the middle, and B from the period. Start at the bottom with −cos.',
      'Tangent is sin/cos: period π, with vertical asymptotes wherever cosine is zero.',
    ],
    words: [
      { term: 'amplitude', means: 'how far a wave rises above its midline; the number multiplying sine or cosine' },
      { term: 'period', means: 'the length of one full cycle of a repeating graph; 2π/B for sine and cosine' },
      { term: 'midline', means: 'the horizontal line halfway between the wave\'s highest and lowest points' },
      { term: 'phase shift', means: 'how far a wave has been slid left or right' },
      { term: 'asymptote', means: 'a line a graph approaches but never reaches, like tangent\'s vertical lines' },
    ],
    homework: {
      deed: 'Fit a sine wave to the daylight hours in your town',
      how: 'Look up the hours of daylight on the longest and shortest days of the year where you live (any weather or sunrise site). Amplitude is half the difference, midline is the average, and the period is 365 days. The longest day is the top of the wave. Write h(d) = A sin(2π(d − C)/365) + D, then graph it on Desmos and see how well it fits a date you look up.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math102-3',
    title: 'Trig identities, equations and the laws of sines',
    minutes: 14,
    goals: [
      'Use the Pythagorean identity and the sum and double-angle formulas',
      'Solve a trig equation and find every solution in a given interval',
      'Use the law of sines and the law of cosines on any triangle',
    ],
    steps: [
      {
        say: 'Three tools today. Identities let you rewrite. Equations let you solve. And the laws of sines and cosines finally take trig beyond right triangles.',
        board: {
          title: 'Identities, Equations, Triangles',
          lines: [
            'An identity is true for every angle',
            'An equation is true only for some angles',
            'The Pythagorean identity and the angle formulas',
            'The law of sines and the law of cosines',
          ],
        },
      },
      {
        say: 'The unit circle gives us the first identity for free. Every point on it satisfies x² + y² = 1. And the point is (cos θ, sin θ).',
        board: {
          title: 'The Pythagorean identity',
          lines: [
            'sin²θ + cos²θ = 1       (from x² + y² = 1)',
            'tan θ = sin θ / cos θ',
            'Reciprocals: csc = 1/sin, sec = 1/cos, cot = 1/tan',
            'Divide the first by cos²θ:   tan²θ + 1 = sec²θ',
          ],
        },
      },
      { say: 'Use it to get one value from another. Say sin θ = 3/5 and θ is in quadrant II. Then cos²θ = 1 − 9/25 = 16/25, so cos θ = ±4/5.' },
      { say: 'Quadrant II is left of center, so cosine is negative: cos θ = −4/5, and tan θ = −3/4. The identity gives the size. The quadrant gives the sign.' },
      {
        check: {
          ask: 'sin θ = 5/13 and θ is in quadrant II. What is cos θ?',
          replies: ['−12/13', '12/13', '−5/12', '13/12'],
          right: 0,
          why: 'cos²θ = 1 − 25/169 = 144/169, so |cos θ| = 12/13. In quadrant II cosine is negative: −12/13.',
        },
      },
      {
        say: 'Next, adding angles. You cannot just add the sines: sin(A + B) is not sin A + sin B. The true formulas are these.',
        board: {
          title: 'Sum and double-angle formulas',
          lines: [
            'sin(A + B) = sin A cos B + cos A sin B',
            'cos(A + B) = cos A cos B − sin A sin B',
            'sin 2θ = 2 sin θ cos θ',
            'cos 2θ = cos²θ − sin²θ = 1 − 2 sin²θ = 2 cos²θ − 1',
          ],
        },
      },
      { say: 'They give exact values for angles that are not on the circle. sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4, about 0.966.' },
      {
        lab: {
          title: 'Testing identities with numbers',
          at: 1,
          intro: 'Come to the chalk wall. We will try numbers in an identity. One case can show a claim is false. It cannot show it is true.',
          steps: [
            { do: 'Test sin²x + cos²x = 1 at x = 40°', see: 'sin 40° = 0.6428 and cos 40° = 0.7660. Squares: 0.4132 and 0.5868. They add to 1.0000.' },
            { do: 'Test sin 2x = 2 sin x cos x at x = 40°', see: 'sin 80° = 0.9848. And 2(0.6428)(0.7660) = 0.9848. Same number, to every digit the calculator shows.' },
            {
              do: 'Test the claim sin 2x = 2 sin x at x = 40°',
              ask: 'What do you find?',
              replies: ['They match, so it is an identity', 'They do not match, so it is not an identity', 'It cannot be tested with a number'],
              right: 1,
              why: '2 sin 40° = 1.2856, but sin 80° = 0.9848. One failing angle kills a claim. (Sine can never exceed 1, so 2 sin x is often too big.)',
            },
            {
              do: 'Think about the two matches above',
              ask: 'Do they prove the first two are identities?',
              replies: ['Yes, two angles is enough', 'No, but they make us trust them; a proof covers every angle'],
              right: 1,
              why: 'A number can only fail or agree. An identity must hold for every angle, so it needs a proof, like the circle argument for the Pythagorean identity.',
            },
          ],
          record: 'In your own words: why does one counterexample settle a claim, but one example does not?',
          after: 'Mathematicians do exactly this: test, break, then prove. Testing a number first is a good habit.',
        },
      },
      {
        say: 'Now equations. An equation holds for only some angles, so we want all of them in an interval. Find the reference angle, use quadrants, add full turns.',
        board: {
          title: 'Solving trig equations on [0, 2π)',
          lines: [
            'sin x = 1/2: reference angle π/6. Sine positive: QI, QII.',
            '   x = π/6 or 5π/6   (add 2πk for all solutions)',
            '2sin²x − sin x − 1 = 0 factors: (2 sin x + 1)(sin x − 1) = 0',
            '   sin x = −1/2: x = 7π/6, 11π/6.   sin x = 1: x = π/2',
            'A calculator gives only one answer. Find the others by symmetry.',
          ],
        },
      },
      {
        check: {
          ask: 'Solve 2 cos x = −√3 on [0, 2π).',
          replies: ['5π/6 only', 'π/6 and 11π/6', '2π/3 and 4π/3', '5π/6 and 7π/6'],
          right: 3,
          why: 'cos x = −√3/2. The reference angle is π/6, and cosine is negative in quadrants II and III: π − π/6 = 5π/6 and π + π/6 = 7π/6.',
        },
      },
      { say: 'Now back to triangles, but not right ones. Label the sides a, b, c, each opposite its own angle A, B, C. Then one ratio is the same for all three.' },
      {
        say: 'That is the law of sines. Use it when you know two angles and a side, because then you can always find the third angle too.',
        board: {
          title: 'The law of sines',
          lines: [
            'a / sin A = b / sin B = c / sin C',
            'Each side over the sine of the angle across from it',
            'Angles of a triangle add to 180°',
            'Know two angles and any one side? Law of sines.',
          ],
        },
      },
      { say: 'A surveyor stands at A and B, 100 meters apart on one bank. She sights a post P on the far bank: 40° at A, and 65° at B. Then the angle at P is 75°.' },
      {
        solve: {
          title: 'Across the river',
          prompt: 'In the surveyor\'s triangle, AB = 100 m, the angle at A is 40°, at B is 65°, at P is 75°. How far is it from B to the post P? Give meters to one decimal.',
          answer: 66.5,
          tolerance: 0.2,
          unit: 'meters',
          hints: [
            'Side BP is across from the angle at A (40°). Side AB is across from the angle at P (75°).',
            'BP / sin 40° = 100 / sin 75°, so BP = 100 · sin 40° / sin 75°.',
          ],
          solution: 'BP / sin 40° = 100 / sin 75°. BP = 100 × 0.6428 / 0.9659 ≈ 66.5 m. Sensible: the shorter side faces the smaller angle, and 40° is smaller than 75°.',
          after: 'No boat needed. A baseline and two angles give a distance across a river.',
        },
      },
      {
        say: 'Given two sides and the angle between them, or all three sides, there is no matching pair. Use the law of cosines: Pythagoras with a correction.',
        board: {
          title: 'The law of cosines',
          lines: [
            'c² = a² + b² − 2ab cos C',
            'If C = 90°, cos C = 0 and it is the Pythagorean theorem',
            'Sides 5 and 7, angle 60° between them:',
            'c² = 25 + 49 − 2(5)(7)(0.5) = 39,   c = √39 ≈ 6.24',
          ],
        },
      },
      {
        check: {
          ask: 'You know two sides, 8 and 11, and the 50° angle between them. You want the third side. Which law?',
          replies: ['The law of sines, since an angle is given', 'The law of cosines: no angle is across from a known side', 'The Pythagorean theorem', 'Either one, with no difference'],
          right: 1,
          why: 'The law of sines needs a side and the angle across from it. Here the known angle is between the known sides. The law of cosines is built for that case.',
        },
      },
      { say: 'One trap. Two sides and an angle NOT between them can fit two different triangles, one, or none. Sketch it before you trust a calculator.' },
      {
        note: {
          prompt: 'In your own words: when do you use the law of sines, and when the law of cosines?',
          example: 'Sines when I know a side and the angle across from it, plus one more piece. Cosines when I know two sides and the angle between them, or all three sides.',
        },
      },
      { pause: 'Any questions? The ambiguous case is a favorite for tests, so ask now if it is fuzzy.' },
    ],
    recap: [
      'sin²θ + cos²θ = 1 comes from the unit circle. It gives cos from sin, with the sign from the quadrant.',
      'sin(A + B) = sin A cos B + cos A sin B, and sin 2θ = 2 sin θ cos θ. sin(A + B) is not sin A + sin B.',
      'To solve a trig equation, find the reference angle, use every quadrant where the sign fits, and list all solutions in the interval.',
      'Law of sines: a/sin A = b/sin B = c/sin C. Law of cosines: c² = a² + b² − 2ab cos C. Use the second for SAS and SSS.',
    ],
    words: [
      { term: 'identity', means: 'an equation that is true for every angle, like sin²θ + cos²θ = 1' },
      { term: 'trig equation', means: 'an equation that is true only for some angles; you find them all' },
      { term: 'law of sines', means: 'a/sin A = b/sin B = c/sin C in any triangle' },
      { term: 'law of cosines', means: 'c² = a² + b² − 2ab cos C: the Pythagorean theorem for any triangle' },
      { term: 'counterexample', means: 'one case that shows a claim is false' },
    ],
    homework: {
      deed: 'Check three identities by calculator, and solve two trig equations',
      how: 'In radian mode, pick three angles and check that sin²x + cos²x = 1 and sin 2x = 2 sin x cos x at each. Then solve 2 sin x = √2 and 2 sin²x + sin x − 1 = 0 on [0, 2π) by hand. (Answers: π/4, 3π/4; and π/6, 5π/6, 3π/2.) Check each answer by putting it back in.',
      link: 'https://www.khanacademy.org/math/trigonometry',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math102-4',
    title: 'Vectors, polar coordinates, sequences and limits',
    minutes: 14,
    goals: [
      'Add vectors by components and find a vector\'s size and direction',
      'Convert between polar and rectangular coordinates',
      'Work with arithmetic and geometric sequences and say where one is heading',
    ],
    steps: [
      {
        say: 'Four short tools today, and all of them point forward. Calculus uses every one: vectors, polar coordinates, sequences and the idea of a limit.',
        board: {
          title: 'Vectors, Polar, Sequences, Limits',
          lines: [
            'Vectors: a size and a direction',
            'Polar coordinates: a distance and an angle',
            'Sequences: arithmetic and geometric',
            'Limits: where a list of numbers is heading',
          ],
        },
      },
      { say: 'A number like 5 miles is a scalar. A vector adds direction: 5 miles north-east. Forces, velocities and wind are vectors. We write one as components.' },
      {
        say: 'A vector with components ⟨a, b⟩ goes a across and b up. Its size comes from the Pythagorean theorem. Its direction comes from tangent.',
        board: {
          title: 'Vectors',
          lines: [
            'v = ⟨a, b⟩      size |v| = √(a² + b²)',
            'direction θ = tan⁻¹(b/a)  (check the quadrant)',
            'From size and angle: v = ⟨|v| cos θ, |v| sin θ⟩',
            'Add by components: ⟨3, 4⟩ + ⟨1, −2⟩ = ⟨4, 2⟩',
            'A scalar multiple stretches: 2⟨3, 4⟩ = ⟨6, 8⟩',
          ],
        },
      },
      { say: 'Example: a plane flies 300 miles an hour, 30° north of east. Across: 300 cos 30° ≈ 259.8 mph. Up the page, northward: 300 sin 30° = 150 mph.' },
      {
        lab: {
          title: 'Two pulls on a ring',
          at: 0,
          intro: 'Come to the demonstration table. A brass ring, three cords and three spring scales. Two cords pull at right angles. The third holds the ring still.',
          steps: [
            { do: 'Pull the east cord with 30 pounds', see: 'Scale A reads 30 lb along the east rail. The ring slides east until the third cord is taut.' },
            { do: 'Add 40 pounds on the north cord', see: 'Scale B reads 40 lb along the north rail. The ring drifts toward the northeast until the third scale pulls it back and it stops.' },
            {
              do: 'Read the third scale',
              ask: 'About what does it read, to hold the ring still?',
              replies: ['70 lb', '50 lb', '35 lb'],
              right: 1,
              why: 'The two pulls act at right angles, so they add like the legs of a triangle: √(30² + 40²) = 50. You would only get 70 if both pulled the same way.',
            },
            {
              do: 'Check the third cord\'s line',
              ask: 'The two pulls combine in what direction, measured from east toward north?',
              replies: ['About 37°', 'About 53°', 'About 45°'],
              right: 1,
              why: 'tan⁻¹(40/30) ≈ 53.1°. It leans toward north, the bigger pull. It would be 45° only if the pulls were equal.',
            },
          ],
          record: 'In your own words: how do you combine two pulls at right angles into one?',
          after: 'The combined pull is the resultant: add the components, then find its size and direction.',
        },
      },
      { say: 'Now a different way to name a point. Instead of across and up, give the distance from the origin and the angle. That pair is its polar coordinates.' },
      {
        say: 'Polar coordinates (r, θ) are how radar sees: a distance and a direction. The conversion is the unit circle, scaled by r.',
        board: {
          title: 'Polar coordinates',
          lines: [
            '(r, θ) → x = r cos θ,  y = r sin θ',
            '(x, y) → r = √(x² + y²),  tan θ = y/x',
            '(4, π/3): x = 2, y = 4 sin(π/3) = 2√3 ≈ 3.46',
            'x = −1, y = 1: r = √2. tan⁻¹(−1) = −π/4: wrong quadrant!',
            'The point is in quadrant II, so θ = 3π/4',
          ],
        },
      },
      {
        check: {
          ask: 'Which polar pair, with r > 0, names the rectangular point (−1, 1)?',
          replies: ['(√2, π/4)', '(√2, 3π/4)', '(2, 3π/4)', '(1, 3π/4)'],
          right: 1,
          why: 'r = √(1 + 1) = √2. The point is up and to the left, quadrant II, so θ = 3π/4. A calculator\'s −π/4 points to (1, −1), the opposite way.',
        },
      },
      { say: 'A polar equation can be very simple. The circle of radius 2 is just r = 2; in rectangular terms, x² + y² = 4. Pick coordinates that suit the shape.' },
      { say: 'Sequences next: numbers in a list. In an arithmetic sequence you add the same number each step. In a geometric one you multiply by the same number.' },
      {
        say: 'Each kind has a formula for its nth term, and a formula for the sum of its first n terms.',
        board: {
          title: 'Sequences',
          lines: [
            'Arithmetic 3, 7, 11, 15…  a_n = 3 + 4(n − 1)',
            '  Sum: S_n = n(a_1 + a_n)/2.   S_20 = 20(3 + 79)/2 = 820',
            'Geometric 5, 10, 20, 40…  a_n = 5 · 2^(n−1)',
            '  S_n = a_1(1 − r^n)/(1 − r).   S_4 = 5(1 − 16)/(1 − 2) = 75',
          ],
        },
      },
      {
        check: {
          ask: 'What is the 8th term of the geometric sequence 3, 6, 12, 24, …?',
          replies: ['48', '192', '384', '768'],
          right: 2,
          why: 'a_n = 3 · 2^(n−1), so a_8 = 3 · 2^7 = 3 · 128 = 384. The 768 comes from using 2^8, one step too many.',
        },
      },
      { say: 'Now the biggest idea. Where is a sequence heading as n gets enormous? If its terms settle toward L, we say its limit is L, and write lim a_n = L.' },
      {
        say: 'Look at a_n = 1/n: 1, 0.5, 0.33, 0.25, and on down. It never reaches 0, but it gets as close as you like. The limit is 0.',
        board: {
          title: 'Limits of sequences',
          lines: [
            '1/n → 0.   (3n + 1)/n = 3 + 1/n → 3',
            '(−1)^n: 1, −1, 1, −1… never settles: no limit',
            'r^n → 0 when |r| < 1 (for example 0.6, 0.36, 0.216…)',
            'Infinite sum of a geometric list with |r| < 1:',
            '   a_1 + a_1 r + a_1 r² + … = a_1 / (1 − r)',
          ],
        },
      },
      {
        check: {
          ask: 'What number does a_n = (2n² + 1)/n² approach as n gets huge?',
          replies: ['2', '0', '1', 'It grows without bound'],
          right: 0,
          why: 'Split it: 2 + 1/n². The 1/n² shrinks to 0, so the whole thing approaches 2. The two n² terms are the same size, so they do not blow up.',
        },
      },
      { say: 'A ball dropped from 10 feet bounces back to 60% of its last height each time. How far does it go before it stops? Endless bounces, finite distance.' },
      {
        solve: {
          title: 'The bouncing ball',
          prompt: 'A ball is dropped from 10 feet. After each bounce it rises to 60% of the height it fell from. What total distance, up and down, does it travel? Use a_1/(1 − r).',
          answer: 40,
          unit: 'feet',
          hints: [
            'After the first drop of 10, each bounce is an up-and-down pair: 2 × 6, then 2 × 3.6, then 2 × 2.16, and so on.',
            'The heights 6, 3.6, 2.16… are geometric with a_1 = 6 and r = 0.6. They sum to 6/(1 − 0.6) = 15. Double that, and add the 10.',
          ],
          solution: 'The first drop is 10 ft. Each bounce goes up and down: the heights are 6, 3.6, 2.16, … with sum 6/(1 − 0.6) = 15, so the bounces cover 2 × 15 = 30 ft. Total: 10 + 30 = 40 ft.',
          after: 'Infinitely many terms, and the sum is finite. This is where limits start to pay off, and calculus takes it up next.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does it mean for a sequence to have a limit, and give one that has no limit.',
          example: 'A limit is the number the terms settle toward and stay close to. 1/n has limit 0. The list 1, −1, 1, −1 never settles, so it has none.',
        },
      },
      { pause: 'Any questions? That was four tools in one sitting. Ask about whichever one went by fastest.' },
    ],
    recap: [
      'A vector ⟨a, b⟩ has size √(a² + b²) and direction tan⁻¹(b/a), taking care with the quadrant. Add vectors by components.',
      'Polar to rectangular: x = r cos θ, y = r sin θ. Back: r = √(x² + y²), and check the quadrant for θ.',
      'Arithmetic: add d each step, S_n = n(a_1 + a_n)/2. Geometric: multiply by r, a_n = a_1 r^(n−1).',
      'A limit is where a sequence settles. A geometric sum with |r| < 1 has the limit a_1/(1 − r).',
    ],
    words: [
      { term: 'vector', means: 'a quantity with a size and a direction, written by its components ⟨a, b⟩' },
      { term: 'polar coordinates', means: 'naming a point by its distance r from the origin and its angle θ' },
      { term: 'arithmetic sequence', means: 'a list where the same amount is added each step' },
      { term: 'geometric sequence', means: 'a list where each term is the last one times the same ratio r' },
      { term: 'limit', means: 'the number a sequence or function settles toward' },
    ],
    homework: {
      deed: 'Walk a two-leg route and find the straight-line distance and bearing',
      how: 'Walk 200 paces east and then 150 paces north (use a compass app for directions). Predict, before you move, the straight-line distance (250 paces) and its angle from east (tan⁻¹(150/200), about 36.9°). Then walk the diagonal back and count your paces. Write the route as a vector and in polar form.',
      link: 'https://www.khanacademy.org/math/precalculus',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math102-5',
    title: 'Choosing the right triangle tool',
    minutes: 13,
    goals: [
      'Pick the right tool for a triangle: SOH-CAH-TOA, the law of sines or the law of cosines',
      'Work angle-of-elevation problems, including your own eye height',
      'Check a triangle answer and spot the case with two answers',
    ],
    steps: [
      {
        say: 'Unit one gave you three triangle tools. Now we practice until you pick the right one without thinking. Choosing is half the skill.',
        board: {
          title: 'Choosing the Tool',
          lines: [
            'Right triangle: SOH-CAH-TOA',
            'Angle and its opposite side known: law of sines',
            'SAS (two sides, angle between) or three sides: cosines',
            'Always: sketch it and label it first',
          ],
        },
      },
      { say: 'Start with a sketch every time, even a rough one. Half of all wrong answers are a good calculation on a triangle that was drawn wrong.' },
      {
        say: 'Case one: a right triangle with a twist. Angles of elevation are measured up from the horizontal. Your eyes are not at ground level.',
        board: {
          title: 'Height with your own eye height',
          lines: [
            'You stand 60 ft from a tower. Angle up to the top: 28°.',
            'Your eyes are 5.5 ft above the ground.',
            'Part above your eyes: 60 · tan 28° = 60(0.5317) ≈ 31.9 ft',
            'Add your eye height: 31.9 + 5.5 = 37.4 ft',
          ],
        },
      },
      { say: 'The angle is measured from your eye level, not the ground. So you add your eye height at the end. Forgetting that is the most common field mistake.' },
      {
        solve: {
          title: 'A flagpole',
          prompt: 'You stand 50 feet from a flagpole. Your eyes are 5 feet above the ground and the angle up to the top is 40°. How tall is the pole, to the nearest tenth of a foot?',
          answer: 47,
          tolerance: 0.15,
          unit: 'feet',
          hints: [
            'The 50 feet is adjacent to the 40° angle, and the part you want is opposite. Use tangent.',
            '50 · tan 40° = 50(0.8391) ≈ 41.95. That is the part above your eyes. Now add 5.',
          ],
          solution: 'Above eye level: 50 tan 40° = 50 × 0.8391 ≈ 41.95 ft. Add the 5 ft from the ground to your eyes: 46.95, about 47.0 ft.',
        },
      },
      {
        say: 'Case two: no right angle. You know two angles and one side. The side you know sits across from an angle you know, so use the law of sines.',
        board: {
          title: 'Law of sines',
          lines: [
            'a / sin A = b / sin B = c / sin C',
            'Given A = 48°, C = 71°, c = 30. Find side a.',
            'a / sin 48° = 30 / sin 71°',
            'a = 30 · sin 48° / sin 71° ≈ 23.6',
          ],
        },
      },
      {
        check: {
          ask: 'A triangle has sides 7 and 9 with a 110° angle between them. You want the third side. Which tool?',
          replies: ['SOH-CAH-TOA', 'The law of sines', 'The law of cosines', 'None; the triangle cannot be solved'],
          right: 2,
          why: 'Two sides and the angle between them (SAS) has no known angle-and-opposite-side pair, so sines cannot start. The law of cosines can.',
        },
      },
      { say: 'Cosines is for two sides and the angle between them, or all three sides. Sines is for a known angle and its opposite side.' },
      { say: 'A right angle gives you the easiest tool of all, so look for one first. If there is none, ask which angle and side pairs you know.' },
      {
        solve: {
          title: 'Two hikers',
          prompt: 'Two hikers leave the same trailhead on paths 7 km and 9 km long. The paths make a 110° angle at the trailhead. How far apart are the hikers when they reach the ends, in kilometers to one decimal?',
          answer: 13.2,
          tolerance: 0.1,
          unit: 'km',
          hints: [
            'You know two sides and the angle between them. The law of cosines gives the third side: c² = a² + b² − 2ab cos C.',
            'c² = 49 + 81 − 2(7)(9) cos 110°. Cosine of 110° is negative, so you add. Then take the square root.',
          ],
          solution: 'c² = 49 + 81 − 126 cos 110° = 130 + 126(0.3420) ≈ 173.1. c = √173.1 ≈ 13.2 km. Check: the sides are 7 and 9 and the angle is wide, so the answer must beat 9. It does.',
        },
      },
      { say: 'Notice the check I just did: with a wide angle the third side must be longer than both. Always ask whether the answer is the right size.' },
      {
        say: 'Case three is the sneaky one. You know two sides and an angle that is NOT between them (SSA). The law of sines can give two angles, and both may work.',
        board: {
          title: 'The two-answer case (SSA)',
          lines: [
            'a = 10, b = 14, A = 30°. Find B.',
            'sin B = 14 · sin 30° / 10 = 0.7',
            'B = 44.4°   or   B = 180° − 44.4° = 135.6°',
            'Both fit: 30° + 135.6° is under 180°, so both are real',
          ],
        },
      },
      {
        check: {
          ask: 'a = 10, b = 14, A = 30°. Using the law of sines you get sin B = 0.7. How many triangles fit?',
          replies: ['None', 'One, with B = 44.4°', 'Two: B = 44.4° or B = 135.6°', 'One, with B = 135.6°'],
          right: 2,
          why: 'Sine is also 0.7 at 180° − 44.4° = 135.6°. With A = 30°, that second angle still leaves the angles under 180°, so both triangles exist.',
        },
      },
      { say: 'The rule of thumb: sines can hand you a sharp angle and its blunt twin. Add the blunt one to the known angle. Under 180°, keep it.' },
      { say: 'Surveyors meet this case in real fields. When two answers fit, the field itself, or one extra measurement, decides which is real.' },
      {
        solve: {
          title: 'An angle from three sides',
          prompt: 'A triangular garden bed has sides 5, 6 and 7 feet. What is the angle opposite the 7-foot side, in degrees to one decimal?',
          answer: 78.5,
          tolerance: 0.1,
          unit: 'degrees',
          hints: [
            'Three sides known: the law of cosines, solved for the angle. 7² = 5² + 6² − 2(5)(6) cos C.',
            '49 = 61 − 60 cos C, so cos C = 12/60 = 0.2. Use cos⁻¹.',
          ],
          solution: '49 = 25 + 36 − 60 cos C gives cos C = 12/60 = 0.2. C = cos⁻¹(0.2) ≈ 78.5°. The biggest angle faces the longest side, and 78.5° is the largest of the three.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide between SOH-CAH-TOA, the law of sines and the law of cosines?',
          look: ['right', 'opposite', 'sines', 'cosines', 'between'],
          model: 'Right angle: SOH-CAH-TOA. A known angle and the side across from it: the law of sines. Two sides and the angle between them, or all three sides: the law of cosines.',
        },
      },
      { pause: 'Any questions? The choosing step is where people get stuck, so ask about any triangle you are unsure of.' },
      { say: 'Three habits keep triangle answers honest: draw it, check the size, and check that the angles add to 180°. Next we practice waves the same way.' },
    ],
    recap: [
      'Right triangle: SOH-CAH-TOA. Known angle and its opposite side: sines. SAS or three sides: cosines.',
      'An angle of elevation starts at your eye. Add your eye height to the answer.',
      'SSA can give two triangles. Keep the blunt angle only if it plus the known angle is under 180°.',
      'Check every answer: the longest side faces the largest angle, and the angles add to 180°.',
    ],
    words: [
      { term: 'angle of elevation', means: 'the angle up from the horizontal to what you are looking at' },
      { term: 'SAS', means: 'two sides and the angle between them are known' },
      { term: 'SSA', means: 'two sides and an angle not between them; may give two triangles' },
      { term: 'sanity check', means: 'asking whether an answer is a sensible size before you trust it' },
    ],
    homework: {
      deed: 'Solve and check five triangle problems, one of each type',
      how: '1. Draw five triangles on paper: one right triangle, two that need the law of sines (one SSA), two that need the law of cosines (one SAS, one with three sides). 2. Give each made-up numbers and solve it, writing the tool you chose beside each. 3. Check each answer: angles add to 180°, longest side faces the biggest angle. 4. Check one with a free online triangle solver. Keep the page.',
      link: 'https://www.khanacademy.org/math/trigonometry',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math102-6',
    title: 'Building a wave model from data',
    minutes: 13,
    goals: [
      'Write a sine or cosine model from a maximum, a minimum, a period and a peak time',
      'Use the model to find a value at a given time and the time of a given value',
      'Catch the common slip with the phase shift',
    ],
    steps: [
      {
        say: 'In unit one you read waves from equations. Now you do the harder direction: start with measurements and build the equation.',
        board: {
          title: 'Building a Wave Model',
          lines: [
            'Midline D = (highest + lowest) / 2',
            'Amplitude A = (highest − lowest) / 2',
            'B = 2π / period',
            'Start the cosine at a peak: y = D + A cos(B(t − peak time))',
          ],
        },
      },
      { say: 'Tides are a good example, because they are close to a sine wave. Suppose a harbor has high tide of 6.4 feet and low tide of 0.8 feet.' },
      { say: 'Real tide tables come from official agencies and add many small effects. A single wave is a good first model, and that is what we build.' },
      {
        say: 'High tide is at 2:00 AM, so t = 2 hours after midnight. The tide repeats about every 12.4 hours. Build the model one piece at a time.',
        board: {
          title: 'A tide model',
          lines: [
            'D = (6.4 + 0.8) / 2 = 3.6 ft',
            'A = (6.4 − 0.8) / 2 = 2.8 ft',
            'B = 2π / 12.4 ≈ 0.5067',
            'y = 3.6 + 2.8 cos(0.5067(t − 2))',
          ],
        },
      },
      { say: 'Why cosine here? Because cosine starts at its peak. Our time of high tide goes right into the shift, so the peak is exactly where we want it.' },
      { say: 'You could use sine with an extra shift, and the answer would be the same wave. Choosing the function that starts where your data starts saves a step.' },
      {
        check: {
          ask: 'A pond is 20 inches deep at its highest and 8 inches at its lowest through the day. What are the midline and amplitude?',
          replies: ['Midline 14, amplitude 6', 'Midline 14, amplitude 12', 'Midline 12, amplitude 6', 'Midline 6, amplitude 14'],
          right: 0,
          why: 'Midline is the average of high and low: (20 + 8)/2 = 14. Amplitude is half the swing: (20 − 8)/2 = 6.',
        },
      },
      {
        solve: {
          title: 'How high at 5 AM?',
          prompt: 'Use y = 3.6 + 2.8 cos(0.5067(t − 2)), with t in hours after midnight and y in feet. How high is the water at 5 AM (t = 5), to two decimals? Use radian mode.',
          answer: 3.74,
          tolerance: 0.05,
          unit: 'feet',
          hints: [
            'Put t = 5 in: 0.5067 × (5 − 2) = 1.520. That is in radians, so the calculator must be in radian mode.',
            'cos(1.520) ≈ 0.0506. Then y = 3.6 + 2.8 × 0.0506.',
          ],
          solution: '0.5067 × 3 = 1.520 radians. cos(1.520) ≈ 0.0506. y = 3.6 + 2.8(0.0506) ≈ 3.74 ft. Check: 5 AM is a quarter wave after the peak, so the water is near the midline, 3.6.',
        },
      },
      { say: 'That check at the end matters. A quarter wave after the peak, the wave sits near the midline. The answer was close to 3.6, so we believe it.' },
      { say: 'Planning is the same idea turned around. A boat owner does not want the height at one time. She wants the time when the height is enough.' },
      {
        say: 'Now run it backward. When does the water first fall to 5 feet after the 2 AM high? Set the equation equal to 5 and undo it step by step.',
        board: {
          title: 'When is the water at 5 feet?',
          lines: [
            '5 = 3.6 + 2.8 cos(0.5067(t − 2))',
            'cos(0.5067(t − 2)) = 1.4 / 2.8 = 0.5',
            'The first angle with cosine 0.5 is π/3 ≈ 1.0472',
            't − 2 = 1.0472 / 0.5067 ≈ 2.07,   so t ≈ 4.07',
          ],
        },
      },
      {
        solve: {
          title: 'When is the water at 5 feet?',
          prompt: 'In the same tide model, a boat needs at least 5 feet of water to leave the dock. After the high tide at 2 AM, when does the water first fall to 5 feet? Give t in hours after midnight, to two decimals.',
          answer: 4.07,
          tolerance: 0.05,
          unit: 'hours after midnight',
          hints: [
            'Set 3.6 + 2.8 cos(0.5067(t − 2)) = 5 and get the cosine alone: 1.4 / 2.8 = 0.5.',
            'cos⁻¹(0.5) = π/3 ≈ 1.047 (the first one, just after the peak). Divide by 0.5067 and add 2.',
          ],
          solution: 'cos(0.5067(t − 2)) = 0.5, and the first angle with that cosine is π/3 ≈ 1.0472. t − 2 = 1.0472/0.5067 ≈ 2.07, so t ≈ 4.07, about 4:04 AM.',
        },
      },
      {
        say: 'Now the slip I see most. In y = 4 sin(2x − π), people say the shift is π. It is not. The 2 multiplies the whole bracket, so factor it out first.',
        board: {
          title: 'Factor out B before reading the shift',
          lines: [
            'y = 4 sin(2x − π) = 4 sin(2(x − π/2))',
            'Shift: π/2 to the right, not π',
            'Period: 2π / 2 = π',
            'Always rewrite as sin(B(x − C)) before you read C',
          ],
        },
      },
      {
        check: {
          ask: 'What is the phase shift of y = 3 sin(4x − π)?',
          replies: ['π to the right', 'π/4 to the right', 'π/4 to the left', '4π to the right'],
          right: 1,
          why: '4x − π = 4(x − π/4), so the shift is π/4 to the right. The 4 multiplies everything inside the brackets, so you factor it out first.',
        },
      },
      {
        solve: {
          title: 'First high point',
          prompt: 'The wave y = 4 sin((π/6)(x − 3)) + 10 has its first high point for x > 0 at what value of x?',
          answer: 6,
          hints: [
            'Sine is highest when its input is π/2. Set (π/6)(x − 3) = π/2.',
            'Multiply both sides by 6/π: x − 3 = 3. So x = 6.',
          ],
          solution: 'Sine reaches its maximum when the input is π/2. (π/6)(x − 3) = π/2 gives x − 3 = 3, so x = 6. The high value there is 10 + 4 = 14.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you get from a high, a low, a period and a time of the high to an equation?',
          example: 'Average the high and low for the midline, half their difference for amplitude, 2π over the period for B, and put the peak time into a cosine.',
        },
      },
      { pause: 'Any questions? If the shift or the period still feels shaky, say which part. They are the two places most models go wrong.' },
      { say: 'You just did what an oceanographer does: measurements in, equation out. In the project you will do it with real data from your own town.' },
      { say: 'One more habit: always test a model at a point you did not use to build it. A model that only fits its own data is not yet a model.' },
    ],
    recap: [
      'Midline is the average of the high and low. Amplitude is half their difference. B is 2π over the period.',
      'A cosine starts at its peak, so the time of the first high goes straight into the shift.',
      'To find when a value happens, set the model equal to it, isolate the cosine, then undo it with an inverse.',
      'Factor out B before reading a phase shift: sin(2x − π) shifts by π/2, not π.',
    ],
    words: [
      { term: 'midline', means: 'the horizontal line halfway between the highest and lowest values of a wave' },
      { term: 'amplitude', means: 'half the distance from the lowest to the highest value' },
      { term: 'phase shift', means: 'how far a wave is slid sideways, read after factoring out B' },
      { term: 'model', means: 'an equation built from measurements to describe and predict something' },
    ],
    homework: {
      deed: 'Find the high, low and period of something cyclic and write its wave equation',
      how: '1. Pick something that cycles that you can look up for free: your town\'s tide table, a day\'s temperatures, or monthly average temperatures. 2. Write down the highest, the lowest and the time between peaks. 3. Calculate midline, amplitude and B, and write y = D + A cos(B(t − peak)). 4. Check the equation at two other times against the real values and note the error. Keep the page.',
      link: 'https://tidesandcurrents.noaa.gov',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math102-7',
    title: 'Solving trig equations without losing answers',
    minutes: 13,
    goals: [
      'Solve trig equations that factor, including ones that need an identity first',
      'Avoid the two big losses: dividing away a factor and missing the second angle',
      'Check answers and spot extraneous ones',
    ],
    steps: [
      {
        say: 'Unit one gave you identities and basic trig equations. Today the equations get harder, and the goal is to keep every solution and keep no false ones.',
        board: {
          title: 'Harder Trig Equations',
          lines: [
            'Factor instead of dividing',
            'Use an identity to get one trig function',
            'Find every angle in the interval',
            'Check, especially after squaring',
          ],
        },
      },
      { say: 'A trig equation that looks like a quadratic is a quadratic. Treat sin x like the letter s, factor, then go back to angles.' },
      {
        say: 'Solve 2 sin²x − sin x − 1 = 0 on [0, 2π). Replace sin x with s and factor.',
        board: {
          title: 'A quadratic in sin x',
          lines: [
            '2s² − s − 1 = 0   →   (2s + 1)(s − 1) = 0',
            's = −1/2   or   s = 1',
            'sin x = −1/2:  x = 7π/6 or 11π/6',
            'sin x = 1:  x = π/2     Three solutions',
          ],
        },
      },
      { say: 'Sine of −1/2 happens in quadrants III and IV, both below the axis. Each value of sine or cosine usually gives two angles in a full turn.' },
      { say: 'A good habit: before you list angles, ask which quadrants the sign allows. That tells you how many answers to look for.' },
      {
        say: 'Now the first big loss. Solve 2 sin x cos x = sin x. Many students divide both sides by sin x. Do not.',
        board: {
          title: 'Do not divide it away',
          lines: [
            '2 sin x cos x = sin x',
            'Wrong: divide by sin x, get cos x = 1/2. Two answers lost.',
            'Right: sin x (2 cos x − 1) = 0',
            'sin x = 0: 0, π     cos x = 1/2: π/3, 5π/3',
          ],
        },
      },
      {
        check: {
          ask: 'Why is dividing 2 sin x cos x = sin x by sin x a mistake?',
          replies: ['It makes the equation false', 'It throws away the solutions where sin x = 0', 'Sine cannot be divided', 'It changes the interval'],
          right: 1,
          why: 'If sin x = 0 the division is by zero, and those solutions (0 and π) vanish. Moving everything to one side and factoring keeps them.',
        },
      },
      {
        solve: {
          title: 'Count the solutions',
          prompt: 'How many solutions does 2 sin x cos x = sin x have on [0, 2π)? Factor, do not divide.',
          answer: 4,
          hints: [
            'Subtract sin x from both sides and factor out sin x. Each factor gives its own list of angles.',
            'sin x = 0 gives 0 and π. cos x = 1/2 gives π/3 and 5π/3.',
          ],
          solution: 'sin x (2 cos x − 1) = 0. sin x = 0 gives x = 0 and π. cos x = 1/2 gives x = π/3 and 5π/3. That is 4 solutions.',
        },
      },
      {
        say: 'Sometimes an equation mixes sin and cos 2x. Use a double-angle identity to turn it into one function, then factor.',
        board: {
          title: 'Use an identity first',
          lines: [
            'cos 2x + 3 sin x − 2 = 0',
            'cos 2x = 1 − 2 sin²x, so: 1 − 2s² + 3s − 2 = 0',
            '2s² − 3s + 1 = 0   →   (2s − 1)(s − 1) = 0',
            's = 1/2: π/6, 5π/6     s = 1: π/2',
          ],
        },
      },
      {
        solve: {
          title: 'A tangent equation',
          prompt: 'Solve tan x = 2 for the smallest positive x, in degrees to one decimal. The other solution in [0°, 360°) is 180° more.',
          answer: 63.4,
          tolerance: 0.1,
          unit: 'degrees',
          hints: [
            'Use the inverse: x = tan⁻¹(2). Check your calculator is in degree mode.',
            'tan⁻¹(2) ≈ 63.4°. Tangent repeats every 180°, so the other is 243.4°.',
          ],
          solution: 'x = tan⁻¹(2) ≈ 63.4°. Tangent has period 180°, so the second solution in a full turn is 63.4° + 180° = 243.4°.',
        },
      },
      {
        say: 'The second big loss is squaring. Squaring both sides can invent answers that were never solutions. We call them extraneous, and a check finds them.',
        board: {
          title: 'Squaring can add false answers',
          lines: [
            'sin x + 1 = cos x',
            'Square: (sin x + 1)² = cos²x = 1 − sin²x',
            '2 sin²x + 2 sin x = 0, so sin x = 0 or −1',
            'Test x = π: 0 + 1 = 1, but cos π = −1. False. Drop it.',
          ],
        },
      },
      {
        check: {
          ask: 'Squaring sin x + 1 = cos x gave x = 0, π and 3π/2. You test them in the original. Which one fails?',
          replies: ['x = 0', 'x = π', 'x = 3π/2', 'All three pass'],
          right: 1,
          why: 'At π, sin x + 1 = 1 but cos π = −1, so it fails. At 0, 1 = 1. At 3π/2, −1 + 1 = 0 = cos(3π/2). The first and last survive.',
        },
      },
      { say: 'The rule: after any step that can add answers, like squaring, plug each candidate into the ORIGINAL equation. A calculator makes that quick.' },
      { say: 'Identities are also a way to test your own algebra. If a simplified answer disagrees with a calculator at one angle, a step went wrong.' },
      {
        say: 'One more use of an identity: proving two sides equal. Work on one side only, and turn it into the other.',
        board: {
          title: 'Prove: tan x + cot x = 1 / (sin x cos x)',
          lines: [
            'Left side: sin x / cos x + cos x / sin x',
            'Common denominator: (sin²x + cos²x) / (sin x cos x)',
            'sin²x + cos²x = 1',
            'So the left side is 1 / (sin x cos x). Done.',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: name the two ways solutions get lost or invented in a trig equation, and how you guard against each.',
          look: ['divide', 'factor', 'square', 'check', 'extraneous'],
          model: 'Dividing by a factor can lose its solutions, so factor instead. Squaring can add false ones, so test every answer in the original equation.',
        },
      },
      { pause: 'Any questions? Equations are easier once the pattern is clear, so ask about any step that looked like a trick.' },
      { say: 'Next we finish unit two with vectors, polar coordinates and sequences. Same habits: set up carefully, then check.' },
    ],
    recap: [
      'Treat a trig equation shaped like a quadratic as a quadratic: set sin x = s, factor, then find the angles.',
      'Never divide away a trig factor. Move everything to one side and factor to keep every solution.',
      'Use an identity to get a single trig function, such as cos 2x = 1 − 2 sin²x.',
      'After squaring, test each answer in the original equation and drop the extraneous ones.',
    ],
    words: [
      { term: 'extraneous solution', means: 'a false answer that appeared only because of a step such as squaring' },
      { term: 'factor', means: 'to rewrite an expression as a product so each part can be set to zero' },
      { term: 'double-angle identity', means: 'a formula such as cos 2x = 1 − 2 sin²x that rewrites a doubled angle' },
      { term: 'interval', means: 'the range of angles you are asked for, such as [0, 2π)' },
    ],
    homework: {
      deed: 'Solve six trig equations and check every answer',
      how: '1. Write six equations: two that factor (one with a common sin x or cos x), one quadratic in cos x, one using cos 2x, one with tan x = a number, and one that needs squaring. 2. Solve each on [0, 2π), listing every solution. 3. Plug each answer back into the original with a calculator. 4. Mark any that fail as extraneous. Keep the page.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math102-8',
    title: 'Vectors, polar points and sequences at speed',
    minutes: 13,
    goals: [
      'Add vectors by components and give the size and direction of the result',
      'Convert between polar and rectangular points, choosing the right quadrant',
      'Find terms and sums of arithmetic and geometric sequences',
    ],
    steps: [
      {
        say: 'The last topics of unit one were vectors, polar coordinates and sequences. Today you use all three on practical numbers, fast and carefully.',
        board: {
          title: 'Vectors, Polar, Sequences',
          lines: [
            'Components: x = r cos θ, y = r sin θ',
            'Size = √(x² + y²), direction from tan⁻¹(y / x) and the quadrant',
            'Arithmetic: aₙ = a₁ + (n − 1)d',
            'Geometric: aₙ = a₁ rⁿ⁻¹',
          ],
        },
      },
      { say: 'Vectors first. The reliable method for adding any number of vectors is to break each into components, add the x-parts, add the y-parts, then rebuild.' },
      { say: 'Do not add vector sizes directly. 30 N and 40 N at right angles do not make 70 N. The angle between them matters.' },
      {
        say: 'Two forces pull on a post: 30 N due east and 40 N due north. Add the components, then find the size and angle of the total.',
        board: {
          title: 'Two forces on a post',
          lines: [
            'x-parts: 30 + 0 = 30     y-parts: 0 + 40 = 40',
            'Size: √(30² + 40²) = √2500 = 50 N',
            'Angle: tan⁻¹(40 / 30) ≈ 53.1° north of east',
            'This is the 3-4-5 triangle, scaled by 10',
          ],
        },
      },
      {
        solve: {
          title: 'The vertical part of a pull',
          prompt: 'A rope pulls on a hook with a force of 80 N at 25° above the horizontal. How big is the vertical component of that pull, in newtons to one decimal?',
          answer: 33.8,
          tolerance: 0.1,
          unit: 'N',
          hints: [
            'The vertical part is opposite the 25° angle. The rope force is the hypotenuse.',
            'Vertical = 80 · sin 25° = 80 × 0.4226.',
          ],
          solution: 'The vertical component is opposite the angle: 80 sin 25° = 80 × 0.4226 ≈ 33.8 N. The horizontal part would be 80 cos 25° ≈ 72.5 N.',
        },
      },
      { say: 'Now polar. Polar and rectangular are two addresses for one point. Going from polar to rectangular is easy: x = r cos θ and y = r sin θ.' },
      { say: 'Notice that those are the same formulas as vector components. A polar point is a vector from the origin, so the two topics are one idea.' },
      {
        solve: {
          title: 'Polar to rectangular',
          prompt: 'The polar point is (5, 2π/3). What is its y-coordinate, to two decimals?',
          answer: 4.33,
          tolerance: 0.01,
          hints: [
            'y = r sin θ. Here r = 5 and θ = 2π/3, which is 120°.',
            'sin 120° = √3/2 ≈ 0.866, so y = 5 × 0.866.',
          ],
          solution: 'y = 5 sin(2π/3) = 5(√3/2) ≈ 4.33. The x-coordinate is 5 cos(2π/3) = −2.5, so the point is (−2.5, 4.33).',
        },
      },
      {
        say: 'The other direction hides a trap. Your calculator\'s tan⁻¹ only returns angles in quadrants I and IV. You have to fix the quadrant yourself.',
        board: {
          title: 'Rectangular to polar: fix the quadrant',
          lines: [
            'Point (−4, −4):  r = √(16 + 16) ≈ 5.66',
            'tan⁻¹(−4 / −4) = tan⁻¹(1) = 45°',
            'But (−4, −4) is in quadrant III, so add 180°: 225°',
            'Always sketch the point first',
          ],
        },
      },
      {
        check: {
          ask: 'The rectangular point is (−3, 3). Which angle is its polar angle, with r > 0?',
          replies: ['−45°', '45°', '135°', '225°'],
          right: 2,
          why: 'The point is in quadrant II: left and up. tan⁻¹(−1) gives −45°, which points to quadrant IV, so add 180° to get 135°.',
        },
      },
      { say: 'Sketch the point and the quadrant tells you which angle is right. That small drawing prevents the most common polar error.' },
      { say: 'A polar point also has other names: add 360° to the angle and you are at the same place. Many answers are right, so check the form you were asked for.' },
      {
        say: 'Now sequences. Arithmetic sequences add the same number each step. Geometric ones multiply by the same number. Money uses both.',
        board: {
          title: 'Two kinds of sequence',
          lines: [
            'Arithmetic: 10, 13, 16, … d = 3.   Sum of n terms:',
            'Sₙ = n(a₁ + aₙ) / 2.   For n = 15: last term 52, S = 465',
            'Geometric: 3, 6, 12, … r = 2.   Sum of n terms:',
            'Sₙ = a₁(rⁿ − 1) / (r − 1).   For n = 8: S = 3(255) = 765',
          ],
        },
      },
      {
        solve: {
          title: 'Rising tuition',
          prompt: 'A school charges $12,000 this year and raises it 4% every year. Using a geometric sequence, what will it charge in year 6 (year 1 is $12,000), to the nearest dollar?',
          answer: 14600,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'Each year is the one before times 1.04. Year 1 is a₁ = 12,000 and r = 1.04.',
            'Year 6 is a₆ = 12,000 × 1.04⁵, because you multiply five times.',
          ],
          solution: 'a₆ = 12,000 × 1.04⁵ = 12,000 × 1.2167 ≈ $14,600. The exponent is 5, not 6, because year 1 is the starting term.',
        },
      },
      {
        check: {
          ask: 'What is the 20th term of the arithmetic sequence 7, 10, 13, 16, …?',
          replies: ['61', '64', '67', '70'],
          right: 1,
          why: 'a₂₀ = 7 + (20 − 1)(3) = 7 + 57 = 64. The common difference is 3, and there are 19 steps from the first term to the twentieth, not 20.'
},
      },
      {
        explain: {
          ask: 'In your own words: how do you add two vectors given as sizes and angles?',
          look: ['components', 'cos', 'sin', 'add', 'size'],
          model: 'Break each vector into x and y parts with cosine and sine, add all the x parts and all the y parts, then use the Pythagorean theorem for the size and tan⁻¹ for the direction.',
        },
      },
      { pause: 'Any questions? Vectors, polar points and sequences all come back in the next unit, so now is the time to ask.' },
      { say: 'Unit two is done. You can pick the triangle tool, build a wave, solve equations and handle vectors. Next unit, we use these on the job.' },
      { say: 'Next unit each lesson is a real case: a survey, a flight plan, a sound system and a stairway. Same math, now with a client waiting.' },
    ],
    recap: [
      'Add vectors by components: x = r cos θ, y = r sin θ, add the parts, then rebuild with √(x² + y²) and tan⁻¹.',
      'tan⁻¹ never gives a quadrant II or III angle. Sketch the point and fix the angle yourself.',
      'Arithmetic: aₙ = a₁ + (n − 1)d. Geometric: aₙ = a₁ rⁿ⁻¹. Count the steps, not the terms.',
      'Always check that the size of an answer makes sense before you trust it.',
    ],
    words: [
      { term: 'component', means: 'the part of a vector along one axis, such as its horizontal part' },
      { term: 'resultant', means: 'the single vector you get by adding two or more vectors' },
      { term: 'common difference', means: 'the fixed amount added each step in an arithmetic sequence' },
      { term: 'common ratio', means: 'the fixed number multiplied each step in a geometric sequence' },
    ],
    homework: {
      deed: 'Do a set of mixed practice: two vector, two polar and two sequence problems',
      how: '1. Make up two vector problems (two forces at angles) and solve each by components. 2. Make up two polar problems: one polar to rectangular, one rectangular to polar in quadrant II or III, with a sketch. 3. Make up one arithmetic and one geometric sequence from your own life (savings each week, a price rising a percent a year) and find a term and a sum. 4. Check each with a spreadsheet. Keep the page.',
      link: 'https://www.khanacademy.org/math/precalculus',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math102-9',
    title: 'The survey: a corner lot and a driveway',
    minutes: 14,
    goals: [
      'Use measured sides and angles to find the area and fence length of a lot',
      'Turn a rise and a run into a percent grade and an angle',
      'Write field notes and a short report a client can read',
    ],
    steps: [
      {
        say: 'Today you work like a survey technician. A homeowner wants two numbers: how much fence a corner of her yard needs, and how steep a driveway would be.',
        board: {
          title: 'On the Job: A Small Survey',
          lines: [
            'Tools: tape or laser measure, clinometer, field notebook',
            'Triangle area = ½ · a · b · sin C',
            'Grade (%) = rise / run × 100',
            'Report: what you measured, what you found, how sure you are',
          ],
        },
      },
      { say: 'Surveyors have measured land with tapes, chains and angles for thousands of years. Today they add laser distance meters, total stations and GPS.' },
      { say: 'The trig is the same. A total station is a telescope that reads an angle and a distance, and a computer turns them into positions.' },
      {
        say: 'Here is the lot. Two straight edges meet at a corner. You measure 62 feet along one and 85 feet along the other, with a 70° angle between them.',
        board: {
          title: 'The field notes',
          lines: [
            'Corner A. Edge 1: 62 ft.  Edge 2: 85 ft.  Angle at A: 70°',
            'Measured twice with a steel tape, both times the same',
            'Ground level, no slope across this corner',
            'Date, place, who measured: write it down',
          ],
        },
      },
      { say: 'Field notes are the first deliverable. If you cannot read them a month later, the survey is worth nothing. Write the date, place and units.' },
      {
        say: 'First, how much ground does the corner cover? With two sides and the angle between, use half their product times the sine of the angle.',
        board: {
          title: 'Area from two sides and the angle between',
          lines: [
            'Area = ½ · 62 · 85 · sin 70°',
            '= ½ · 5270 · 0.9397',
            '≈ 2476 square feet',
          ],
        },
      },
      {
        solve: {
          title: 'Area of the corner',
          prompt: 'The corner has sides 62 ft and 85 ft with a 70° angle between them. What is the area, in square feet to the nearest whole number?',
          answer: 2476,
          tolerance: 5,
          unit: 'square feet',
          hints: [
            'Area = ½ · a · b · sin C, with the angle between the two sides you know.',
            '½ × 62 × 85 = 2635. Multiply by sin 70° ≈ 0.9397.',
          ],
          solution: 'Area = ½(62)(85) sin 70° = 2635 × 0.9397 ≈ 2476 sq ft. Check: a right angle would give 2635, and 70° is a bit less than that.',
        },
      },
      {
        say: 'Next, the fence along the third edge. You never measured it. The law of cosines finds it from the two sides and the angle between them.',
        board: {
          title: 'The third edge',
          lines: [
            'c² = 62² + 85² − 2(62)(85) cos 70°',
            '= 3844 + 7225 − 10540(0.3420)',
            '= 11069 − 3605 ≈ 7464',
            'c ≈ 86.4 ft',
          ],
        },
      },
      {
        check: {
          ask: 'You find the third edge is 86.4 ft. The other two are 62 and 85 ft at 70°. Is that a sensible size?',
          replies: ['No; it should be over 147 ft', 'Yes; it is shorter than the sum, longer than the difference', 'No; it should be under 62 ft', 'Yes, but only because 70° is a right angle'],
          right: 1,
          why: 'One side of a triangle must be less than the sum of the others (147) and more than their difference (23). 86.4 sits between them, so it is plausible.',
        },
      },
      {
        solve: {
          title: 'The third edge',
          prompt: 'Use the law of cosines with the sides 62 ft and 85 ft and the 70° angle between them. How long is the third edge, in feet to one decimal?',
          answer: 86.4,
          tolerance: 0.2,
          unit: 'feet',
          hints: [
            'c² = a² + b² − 2ab cos C. Here C = 70°, and cos 70° ≈ 0.3420.',
            '62² + 85² = 11,069, and 2(62)(85)(0.3420) ≈ 3,605. Subtract, then take the square root.',
          ],
          solution: 'c² = 3844 + 7225 − 2(62)(85)(0.3420) ≈ 11,069 − 3,605 = 7,464. c ≈ 86.4 ft. The three edges total 62 + 85 + 86.4 ≈ 233 ft of fence.',
        },
      },
      { say: 'So the fence is about 233 feet. A client would also want you to say it is an estimate. A tape has error, and you would order a little extra.' },
      {
        say: 'Now the driveway. A grade is rise over run, written as a percent. A driveway that climbs 4.5 feet over 30 feet of ground has a 15% grade.',
        board: {
          title: 'Grade and angle',
          lines: [
            'Grade = rise / run = 4.5 / 30 = 0.15 = 15%',
            'Angle = tan⁻¹(0.15) ≈ 8.5°',
            'Grade is not the angle. 100% grade is 45°, not 100°.',
            'Use the horizontal run, not the length along the slope',
          ],
        },
      },
      {
        check: {
          ask: 'A ramp has a grade of 100%. What angle does it make with the ground?',
          replies: ['100°', '90°', '45°', '10°'],
          right: 2,
          why: 'A 100% grade means rise equals run, so tan θ = 1 and θ = 45°. Grade measures tangent, not degrees.',
        },
      },
      {
        solve: {
          title: 'The driveway angle',
          prompt: 'The driveway rises 4.5 feet over a horizontal run of 30 feet. What angle does it make with the ground, in degrees to one decimal?',
          answer: 8.5,
          tolerance: 0.1,
          unit: 'degrees',
          hints: [
            'The angle has opposite side 4.5 and adjacent side 30, so use tangent.',
            'tan θ = 4.5 / 30 = 0.15. Use tan⁻¹ in degree mode.',
          ],
          solution: 'tan θ = 4.5/30 = 0.15, so θ = tan⁻¹(0.15) ≈ 8.5°. That is a 15% grade, steep for a driveway in snow country.',
        },
      },
      {
        say: 'One honest limit. Only a licensed land surveyor sets a legal property line, and in the U.S. each state issues that license.',
      },
      { say: 'You measure for planning, not for deeds. A fence on the wrong side of a line can cost far more than the survey would have.' },
      {
        note: {
          prompt: 'In your own words: what would you put in a short note to the homeowner about the fence and the driveway?',
          example: 'The corner covers about 2,476 sq ft. It needs about 233 ft of fence, so order 240. The driveway grade is 15%, or about 8.5°.',
        },
      },
      { pause: 'Any questions? The place people usually trip is area versus length, or grade versus angle. Ask about whichever one is fuzzy.' },
      { say: 'You measured, calculated, checked and reported. That four-step cycle is what a survey technician does all day.' },
      { say: 'In the next lesson the same habits carry over to the sky: a vector triangle plans a flight, and the report is a short note.' },
    ],
    recap: [
      'Area from two sides and the angle between them is ½ · a · b · sin C.',
      'The law of cosines finds a third edge from two edges and the angle between.',
      'Grade is rise over run as a percent. The angle is tan⁻¹ of that ratio, and 100% is 45°.',
      'Good field notes and an honest statement of accuracy are part of the work. Legal boundaries need a licensed surveyor.',
    ],
    words: [
      { term: 'field notes', means: 'a dated written record of what was measured, where and with what' },
      { term: 'grade', means: 'the rise divided by the horizontal run, usually written as a percent' },
      { term: 'total station', means: 'a surveying instrument that measures angles and distances together' },
      { term: 'plat', means: 'a map that shows the boundaries of a piece of land' },
    ],
    homework: {
      deed: 'Measure the height of a building with a phone clinometer and write it up',
      how: '1. Pick a building or tall tree you may stand near, such as one on a public sidewalk. 2. Measure a distance from its base with a tape, and use a free clinometer or level app on your phone to read the angle up to the top. 3. Do it from two different distances. 4. Height = distance × tan(angle) + your eye height. Compare the two results. 5. Write a table of your field notes and three sentences for a client: your height, how close the two measurements agree, and why. Keep the page.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math102-10',
    title: 'The flight plan: wind, heading and time',
    minutes: 14,
    goals: [
      'Turn a compass bearing into a math angle and back',
      'Add a plane\'s velocity and the wind\'s to find ground speed and track',
      'Find the heading that holds a course and the time a trip takes',
    ],
    steps: [
      {
        say: 'Today you plan a trip the way a pilot or boat captain does. The air or water is moving, so where you point is not where you go. Vectors fix that.',
        board: {
          title: 'On the Job: A Flight Plan',
          lines: [
            'Compass bearing: clockwise from north',
            'Math angle: counterclockwise from east',
            'Math angle = 90° − bearing',
            'Ground velocity = air velocity + wind velocity',
          ],
        },
      },
      { say: 'Real pilots use charts, a plotter, an E6B flight computer, and now apps. Under all of them is the vector triangle we are about to build.' },
      { say: 'Navigators use compass bearings, clockwise from north. Mathematicians measure counterclockwise from east. You must switch between them.' },
      {
        say: 'The switch is one subtraction. Check it with north, east, south and west before you trust it.',
        board: {
          title: 'Bearing to math angle',
          lines: [
            'math angle = 90° − bearing (add 360° if negative)',
            'Bearing 060° → math angle 30°',
            'Bearing 090° (east) → 0°     Bearing 000° (north) → 90°',
            'Bearing 180° (south) → −90°, which is 270°',
          ],
        },
      },
      {
        check: {
          ask: 'A plane flies on a compass bearing of 060°. What is that as a math angle?',
          replies: ['60°', '30°', '120°', '150°'],
          right: 1,
          why: 'Math angle = 90° − 060° = 30°. A bearing of 060° is 60° clockwise from north, which is 30° above east.',
        },
      },
      {
        say: 'Now a case. A small plane flies with an airspeed of 120 knots, heading due east. The wind is from the north at 20 knots, which blows the plane south.',
        board: {
          title: 'Wind from the north',
          lines: [
            'Air velocity: 120 kt east = (120, 0)',
            'Wind blows toward the south = (0, −20)',
            'Ground velocity = (120, −20)',
            'Ground speed = √(120² + 20²) ≈ 121.7 kt',
          ],
        },
      },
      {
        solve: {
          title: 'Ground speed',
          prompt: 'A plane flies due east at an airspeed of 120 knots. The wind is from the north at 20 knots. What is its ground speed, in knots to one decimal?',
          answer: 121.7,
          tolerance: 0.1,
          unit: 'knots',
          hints: [
            'The wind is perpendicular to the plane, so the two velocities are the legs of a right triangle.',
            'Ground speed = √(120² + 20²) = √14,800.',
          ],
          solution: 'Ground velocity is (120, −20). Ground speed = √(120² + 20²) = √14,800 ≈ 121.7 knots. Pointing east, the plane drifts south of east, so it does not fly due east at all.',
        },
      },
      {
        say: 'To actually go east, the pilot must aim a little into the wind. The plane\'s own sideways speed must cancel the wind\'s 20 knots.',
        board: {
          title: 'The correction angle',
          lines: [
            'Aim north of east by φ so 120 · sin φ = 20',
            'sin φ = 20 / 120 = 1/6, so φ ≈ 9.6°',
            'Heading: bearing 090° − 9.6° = 080.4°',
            'Ground speed = 120 · cos 9.6° ≈ 118.3 kt',
          ],
        },
      },
      {
        solve: {
          title: 'The correction angle',
          prompt: 'To fly due east in the same wind, the pilot aims north of east by an angle φ. What is φ in degrees, to one decimal?',
          answer: 9.6,
          tolerance: 0.1,
          unit: 'degrees',
          hints: [
            'The plane\'s sideways part must cancel the 20-knot wind: 120 sin φ = 20.',
            'sin φ = 1/6 ≈ 0.1667. Use sin⁻¹.',
          ],
          solution: 'The north part of the plane\'s velocity must equal the wind\'s south part: 120 sin φ = 20, so sin φ = 1/6 and φ = sin⁻¹(1/6) ≈ 9.6°. The heading is then about 080°.',
        },
      },
      { say: 'Notice two things. The heading differs from the course by 9.6°, and the ground speed dropped to about 118 knots. Wind never helps both ways.' },
      {
        check: {
          ask: 'A plane flies at 100 knots airspeed heading east, with a 30-knot wind from the north. What is its ground speed?',
          replies: ['70 knots', '100 knots', '104.4 knots', '130 knots'],
          right: 2,
          why: 'The wind is at right angles to the heading, so ground speed is √(100² + 30²) = √10,900 ≈ 104.4 knots. You do not add or subtract sizes directly.',
        },
      },
      { say: 'Sizes alone cannot be added when vectors point in different directions. Always go through components or a right triangle.' },
      {
        say: 'Now the answer a passenger cares about: the trip time. Time is distance over ground speed. The route is 240 nautical miles.',
        board: {
          title: 'Time for the trip',
          lines: [
            'Distance 240 nautical miles, ground speed 118.3 kt',
            'Time = 240 / 118.3 ≈ 2.03 hours',
            '0.03 × 60 ≈ 1.7 min, so about 2 h 2 min',
          ],
        },
      },
      {
        solve: {
          title: 'The trip time',
          prompt: 'The route is 240 nautical miles and the ground speed is 118.3 knots. How long does the trip take, in minutes to the nearest minute?',
          answer: 122,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Time = distance ÷ speed, and a knot is one nautical mile per hour.',
            '240 / 118.3 ≈ 2.029 hours. Multiply by 60.',
          ],
          solution: '240 / 118.3 ≈ 2.029 hours, and 2.029 × 60 ≈ 121.7 minutes, so about 122 minutes. Without wind it would have been 120 minutes.',
        },
      },
      {
        say: 'On the job the result is a short plan in plain words. Notice it names the heading, speed, time and the wind it assumes.',
        board: {
          title: 'The flight note',
          lines: [
            'Course east. Wind from north at 20 kt (briefing).',
            'Heading 080°, ground speed about 118 kt',
            'Distance 240 nm, time about 2 h 02 min',
            'Recheck with the latest winds before departure',
          ],
        },
      },
      { say: 'Real flight decisions use official weather briefings and an instructor or pilot in command. This lesson is the math behind that, not a license to fly.' },
      {
        explain: {
          ask: 'In your own words: why is the heading different from the course, and what does the wind do to ground speed?',
          look: ['wind', 'aim', 'cancel', 'heading', 'ground speed'],
          model: 'The wind pushes the plane sideways, so the pilot aims into it until the plane\'s sideways speed cancels the wind. That heading differs from the course, and the ground speed is the plane\'s speed along the course, usually lower.',
        },
      },
      { pause: 'Any questions? If the bearing switch or the vector triangle is unclear, now is the time to say so.' },
      { say: 'The same triangle plans a boat crossing a river with a current, or a drone in a crosswind. Only the numbers change.' },
    ],
    recap: [
      'A bearing is clockwise from north. A math angle is counterclockwise from east. Math angle = 90° − bearing.',
      'Ground velocity is the air velocity plus the wind velocity, added as vectors.',
      'To hold a course, aim into the wind so the sideways parts cancel: sin φ = wind / airspeed for a crosswind.',
      'A good plan names the heading, ground speed, time and assumed wind, and says to recheck the wind.',
    ],
    words: [
      { term: 'bearing', means: 'a direction measured clockwise from north, in degrees' },
      { term: 'knot', means: 'a speed of one nautical mile per hour' },
      { term: 'heading', means: 'the direction a vehicle is pointed, which can differ from its course' },
      { term: 'ground speed', means: 'speed over the ground, after the wind or current is added' },
    ],
    homework: {
      deed: 'Plan a pretend trip on paper with a wind and check it with a free tool',
      how: '1. Pick two towns on a map. Measure the course with a protractor and the distance with the map scale. 2. Invent a plane speed of 100 knots and a wind (say 15 knots from some bearing). 3. Add the vectors to find the heading, ground speed and time. 4. Check with a free online flight or wind calculator. 5. Write a four-line flight note like the board\'s. This is a paper exercise only. Keep the page.',
      link: 'https://skyvector.com',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math102-11',
    title: 'The sound check: frequency, hum and sampling',
    minutes: 14,
    goals: [
      'Link frequency, period and wavelength for a sound or a signal',
      'Write and use a sine model of an electrical or audio signal',
      'Turn rotation speed into angular speed and tip speed',
    ],
    steps: [
      {
        say: 'Today you are the sound technician. A band says their speakers hum. Frequency, period and wavelength are how you find out why.',
        board: {
          title: 'On the Job: A Sound Check',
          lines: [
            'Period T = 1 / f      (seconds and hertz)',
            'Signal: y = A sin(2π f t)',
            'Wavelength = speed / frequency',
            'Spreadsheets use RADIANS for SIN',
          ],
        },
      },
      { say: 'A hertz is one cycle per second. A frequency of 440 Hz means the air presses and relaxes 440 times every second.' },
      {
        say: 'Period and frequency are reciprocals. The wall outlet in the U.S. swings 60 times a second, which is where a common speaker hum comes from.',
        board: {
          title: 'Period and wavelength',
          lines: [
            'Mains hum: f = 60 Hz, so T = 1/60 s ≈ 16.7 ms',
            'Concert A: f = 440 Hz, so T = 1/440 ≈ 2.27 ms',
            'Sound in air at 20 °C travels about 343 m/s',
            'Wavelength at 440 Hz: 343 / 440 ≈ 0.78 m',
          ],
        },
      },
      {
        check: {
          ask: 'A tone has a frequency of 250 Hz. What is its period?',
          replies: ['0.25 s', '0.04 s', '0.004 s', '250 s'],
          right: 2,
          why: 'Period is 1 divided by frequency: 1/250 = 0.004 second, or 4 milliseconds. The 0.04 would be 25 Hz.',
        },
      },
      { say: 'Why does this help? A hum at 60 Hz, or a buzz at 120, points to an electrical cause. A hiss across high frequencies points elsewhere.' },
      { say: 'Matching a number you measured to a number you know is how technicians find faults. It turns a vague complaint into a short list.' },
      {
        say: 'Now the outlet itself. Household power in the U.S. is called 120 volts, which is its effective value. The wave itself peaks higher.',
        board: {
          title: 'A model of the outlet',
          lines: [
            'Peak voltage = 120 · √2 ≈ 170 V',
            'V(t) = 170 sin(2π · 60 · t)',
            'Amplitude 170, frequency 60 Hz',
            'At t = 0.002 s: 170 · sin(0.754) ≈ 116 V',
          ],
        },
      },
      {
        solve: {
          title: 'The outlet at one instant',
          prompt: 'Use V(t) = 170 sin(2π · 60 · t), t in seconds and radian mode. What is V at t = 0.002 s, in volts to one decimal?',
          answer: 116.4,
          tolerance: 0.5,
          unit: 'volts',
          hints: [
            'The input is 2π × 60 × 0.002 = 0.754 radians. Your calculator must be in radian mode.',
            'sin(0.754) ≈ 0.6845. Multiply by 170.',
          ],
          solution: '2π(60)(0.002) = 0.754 radians. sin(0.754) ≈ 0.6845. V ≈ 170 × 0.6845 ≈ 116.4 V. Never touch real wiring to check this. Electrical work is for licensed electricians.',
        },
      },
      { say: 'Safety first, always. This is math about electricity. Opening a wall outlet or an amplifier is for trained people, and the math never needs you to.' },
      {
        say: 'In a spreadsheet you can see a signal. Put times in one column, then a formula in the next. Spreadsheets take radians, so the 2π matters.',
        board: {
          title: 'In Excel or Google Sheets',
          lines: [
            'Column A: t from 0 to 0.05 in steps of 0.0005',
            'Column B: =170*SIN(2*PI()*60*A2)',
            'Chart B against A as a line: you see three full waves',
            'A formula in degrees would need RADIANS(...)',
          ],
        },
      },
      {
        check: {
          ask: 'In a spreadsheet, you type =SIN(90) hoping for 1. You get 0.894. What happened?',
          replies: ['The sheet is broken', 'It read 90 as radians, not degrees', 'It rounds sine to two decimals', 'SIN only works on integers'],
          right: 1,
          why: 'Spreadsheets take radians. 90 radians is a different angle. Use =SIN(RADIANS(90)) or =SIN(PI()/2) to get 1.',
        },
      },
      {
        say: 'Digital audio does not store a smooth wave. It stores samples. CD audio samples 44,100 times each second, which is plenty to catch a 440 Hz tone.',
        board: {
          title: 'Samples per cycle',
          lines: [
            '44,100 samples per second ÷ 440 cycles per second',
            '≈ 100 samples in every cycle',
            'At 10,000 Hz: 44,100 / 10,000 ≈ 4.4 samples a cycle',
            'Under 2 samples a cycle and the wave is lost',
          ],
        },
      },
      {
        say: 'Last, motion. A fan motor spins at 1,800 revolutions per minute. A turn is 2π radians, so rpm converts to radians per second.',
        board: {
          title: 'Angular speed and tip speed',
          lines: [
            '1800 rev/min ÷ 60 = 30 rev/s',
            '30 × 2π ≈ 188.5 rad/s  (this is ω)',
            'Tip speed v = r · ω',
            'Blade tip at r = 0.2 m: 0.2 × 188.5 ≈ 37.7 m/s',
          ],
        },
      },
      {
        solve: {
          title: 'The fan blade tip',
          prompt: 'A fan spins at 1,800 revolutions per minute. Its blade tip is 0.2 m from the center. How fast does the tip move, in meters per second to one decimal?',
          answer: 37.7,
          tolerance: 0.2,
          unit: 'm/s',
          hints: [
            'Change rpm to radians per second: 1800 ÷ 60 × 2π.',
            'ω ≈ 188.5 rad/s. Tip speed is v = rω = 0.2 × 188.5.',
          ],
          solution: '1800 ÷ 60 = 30 rev/s; 30 × 2π ≈ 188.5 rad/s. v = rω = 0.2 × 188.5 ≈ 37.7 m/s, which is about 135 km/h. Fast tips are why guards cover fans.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a note to the band explaining why a 60 Hz hum points to the wall power.',
          example: 'Your hum repeats 60 times a second, exactly the rate of U.S. wall power, so it is probably a power or grounding problem, not your instruments.',
        },
      },
      { pause: 'Any questions? Frequency, period and radians show up everywhere, so ask about any step that moved fast.' },
      { say: 'From a hum to a fan blade, it is one idea: a cycle is 2π radians. You will reuse that in your project.' },
      { say: 'A sound check ends with a note to the client. Say what you measured, what it points to, and who should fix it, in plain words.' },
    ],
    recap: [
      'Period is 1 over frequency. Wavelength is wave speed divided by frequency.',
      'A signal is y = A sin(2πft). Mains power peaks near 170 V, with 120 V as its working value.',
      'Spreadsheets compute sine in radians. Convert degrees with RADIANS or use 2π.',
      'Angular speed ω = rpm ÷ 60 × 2π, and the speed of a point at radius r is rω.',
    ],
    words: [
      { term: 'hertz (Hz)', means: 'one cycle per second' },
      { term: 'period', means: 'the time one full cycle takes, the reciprocal of frequency' },
      { term: 'wavelength', means: 'the distance one cycle of a wave covers as it travels' },
      { term: 'angular speed', means: 'how fast an angle changes, in radians per second' },
    ],
    homework: {
      deed: 'Record a sound on your phone and measure its frequency from the wave',
      how: '1. Hum a steady note or play a note on an instrument, and record about two seconds with a phone. 2. Open the recording in the free program Audacity and zoom in until you can see single waves. 3. Count how many waves fit in 0.01 second and find the frequency. 4. Compare with a free tuner app on your phone. 5. Write the frequency, the period and the wavelength (343 m/s ÷ frequency). Keep the recording and the page.',
      link: 'https://www.audacityteam.org',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math102-12',
    title: 'The builder: roofs, stairs and ramps',
    minutes: 14,
    goals: [
      'Turn a roof pitch into an angle and a rafter length',
      'Choose a number of stair risers from the total rise',
      'Find the run of a ramp from its rise and slope',
    ],
    steps: [
      {
        say: 'Today you are an estimator on a building site. Carpenters live in right triangles, and the trig you know turns plans into lumber and cuts.',
        board: {
          title: 'On the Job: Building',
          lines: [
            'Roof pitch 6/12: rise 6 for every 12 of run',
            'Rafter length = run / cos θ',
            'Stairs: total rise ÷ riser height = number of risers',
            'Ramp slope 1:12 = 1 of rise for 12 of run',
          ],
        },
      },
      { say: 'Builders in the U.S. state roof steepness as pitch: inches of rise for every 12 inches of horizontal run. A 6/12 roof rises 6 inches per foot.' },
      { say: 'Steeper pitches shed snow and rain faster, and flatter ones are cheaper to frame. Every roof is a choice, and the numbers describe it.' },
      {
        say: 'Pitch is a tangent in disguise. The angle of a 6/12 roof is tan⁻¹ of 6/12.',
        board: {
          title: 'A 6/12 roof',
          lines: [
            'tan θ = 6 / 12 = 0.5',
            'θ = tan⁻¹(0.5) ≈ 26.6°',
            'For a 12 ft run, the rise is 12 × 0.5 = 6 ft',
            'Rafter length = √(12² + 6²) = 12 √1.25 ≈ 13.4 ft',
          ],
        },
      },
      {
        solve: {
          title: 'The rafter length',
          prompt: 'A building is 24 feet wide with a 6/12 roof, so each rafter has a run of 12 feet. How long is the rafter along the slope, in feet to one decimal, ignoring overhang?',
          answer: 13.4,
          tolerance: 0.1,
          unit: 'feet',
          hints: [
            'The run is 12 ft and the rise is 12 × (6/12) = 6 ft. The rafter is the hypotenuse.',
            'Rafter = √(12² + 6²) = √180.',
          ],
          solution: 'Rise = 12 × 6/12 = 6 ft. Rafter = √(12² + 6²) = √180 ≈ 13.4 ft. A real order adds the overhang and the cut at the ridge, so the lumber is longer.',
        },
      },
      { say: 'That is the number before waste. A real estimator adds overhang, the ridge cut and a little extra, then rounds up to a standard board length.' },
      {
        say: 'Now stairs. The total rise is the height from one finished floor to the next. You divide it into equal risers, and every riser must be the same.',
        board: {
          title: 'Stair layout',
          lines: [
            'Total rise 108 in. Typical maximum riser: 7¾ in',
            '108 / 7.75 ≈ 13.9, round UP: 14 risers',
            'Riser = 108 / 14 ≈ 7.71 in',
            'Treads: one fewer than risers, often 10 in or more',
          ],
        },
      },
      {
        check: {
          ask: 'Total rise is 108 in and the riser may not exceed 7.75 in. 108 ÷ 7.75 is about 13.9. How many risers?',
          replies: ['13, rounding down', '14, rounding up', '13.9, used as is', '15, always add one'],
          right: 1,
          why: 'With 13 risers each would be 8.3 in, over the limit. You must round up to 14, which makes each riser about 7.71 in and under the limit.',
        },
      },
      {
        solve: {
          title: 'The number of risers',
          prompt: 'A stairway must climb 108 inches and no riser may be taller than 7.75 inches. What is the smallest whole number of risers that works?',
          answer: 14,
          hints: [
            'Divide the total rise by the largest riser allowed: 108 ÷ 7.75.',
            'The quotient is about 13.9. You cannot build 13.9 steps, and rounding down breaks the limit.',
          ],
          solution: '108 ÷ 7.75 ≈ 13.94. Thirteen risers would each be 8.31 in, too tall. Fourteen risers make 7.71 in each, so the answer is 14.',
        },
      },
      { say: 'Codes set the limits: 7¾ inches is the usual maximum riser for houses in the U.S., but check your local code, because places differ.' },
      {
        check: {
          ask: 'A 5/12 roof has a run of 12 ft. What is its rise?',
          replies: ['5 ft', '12 ft', '2.4 ft', '29 ft'],
          right: 0,
          why: 'A 5/12 pitch rises 5 for every 12 of run, so a 12 ft run rises 5 ft. The 2.4 comes from dividing 12 by 5, which turns the ratio upside down.',
        },
      },
      {
        say: 'Last, the ramp. The accessibility standard in the U.S. limits a ramp slope to 1:12, which means 1 inch of rise for every 12 inches of run.',
        board: {
          title: 'Ramp with a 1:12 slope',
          lines: [
            'Rise 30 in, slope 1:12',
            'Run = 30 × 12 = 360 in = 30 ft',
            'Angle = tan⁻¹(1/12) ≈ 4.8°',
            'Longer rises may need landings: check the standard',
          ],
        },
      },
      {
        solve: {
          title: 'The ramp run',
          prompt: 'A doorway sits 30 inches above the ground. A ramp with a 1:12 slope needs how many feet of horizontal run?',
          answer: 30,
          unit: 'feet',
          hints: [
            'A 1:12 slope means 12 inches of run for each inch of rise.',
            '30 inches of rise × 12 = 360 inches. Convert to feet by dividing by 12.',
          ],
          solution: '30 in × 12 = 360 in of run, and 360 ÷ 12 = 30 ft. The angle is only about 4.8°, which is why ramps are long.',
        },
      },
      {
        say: 'Safety belongs in the math. Roofs and ladders cause serious falls, and trained crews use fall protection. Practice on paper and on indoor stairs.',
      },
      {
        say: 'The result is a document. An estimator sends a takeoff: a list of materials with counts and lengths, so a supplier can price it.',
        board: {
          title: 'A short takeoff',
          lines: [
            'Roof: 6/12 pitch, 24 ft wide, rafter run 12 ft',
            'Rafter length 13.4 ft + overhang, say 14 ft boards',
            'Stairs: 14 risers of 7.71 in, rise 108 in',
            'Ramp: 30 ft run for a 30 in rise, 1:12',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you round the number of stair risers up instead of down?',
          look: ['round', 'up', 'limit', 'riser', 'taller'],
          model: 'Rounding down gives fewer, taller risers that break the maximum riser height. Rounding up gives more risers, each a little shorter and within the limit.',
        },
      },
      { pause: 'Any questions? Roofs, stairs and ramps all use the same right-triangle ideas, so ask about any one you want to retrace.' },
      { say: 'That closes unit three. Next we begin your own project, a real model with real data from where you live.' },
      { say: 'Surveyor, navigator, sound technician and builder all did the same thing: measure, calculate, check, and tell someone in plain words.' },
    ],
    recap: [
      'Pitch is rise per 12 of run, so the roof angle is tan⁻¹(pitch/12). The rafter is the hypotenuse of run and rise.',
      'Divide total rise by the maximum riser and round UP, then divide again for the real riser height.',
      'A 1:12 ramp needs 12 units of run per unit of rise, and it makes an angle of about 4.8°.',
      'Codes differ by place, and heights call for fall protection. Do the math on paper, not on a roof.',
    ],
    words: [
      { term: 'pitch', means: 'roof steepness stated as inches of rise per 12 inches of run' },
      { term: 'rafter', means: 'a sloping beam that holds up a roof' },
      { term: 'riser', means: 'the vertical part of a step; also the height of one step' },
      { term: 'takeoff', means: 'a list of materials and quantities counted from the plans' },
    ],
    homework: {
      deed: 'Measure a stairway at home from the ground and check its steps',
      how: '1. Choose an indoor staircase in a home you live in or are visiting with permission. 2. Count the risers and measure one riser height and one tread depth with a tape. Do not climb a ladder. 3. Compute the stair angle as tan⁻¹(riser ÷ tread). 4. Check the riser against 7¾ in, the usual maximum in U.S. homes (look up your local code). 5. Write a three-line takeoff of what you measured and your angle. Keep the page.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math102-13',
    title: 'Project: plan a model of daylight',
    minutes: 13,
    goals: [
      'State a clear question a wave model can answer, with a success test',
      'Choose the place, the data and the dates to collect',
      'Work out the numbers the plan needs: day numbers, amplitude and B',
    ],
    steps: [
      {
        say: 'This unit is one project, four lessons long, and it is yours to keep. You will model the hours of daylight your own town gets on any day.',
        board: {
          title: 'Project: Daylight in My Town',
          lines: [
            '13 Plan   14 Build   15 Check   16 Show',
            'Question: how long is daylight on any day of the year?',
            'Model: y = D + A sin(B(x − C)), x = day of the year',
            'Success: predictions within 15 minutes on new dates',
          ],
        },
      },
      { say: 'Why daylight? It is a wave you can feel: long summer evenings, short winter ones. The data is free, and the model uses this whole class.' },
      { say: 'A good project starts with a question you can test. Ours is: can one sine wave predict the length of daylight in my town within 15 minutes?' },
      {
        say: 'Then decide what counts as done. A project with no finish line never ends, so write the test now, before you see any results.',
        board: {
          title: 'Plan on one page',
          lines: [
            'Place: your town (and its hemisphere)',
            'Quantity: hours of daylight, sunrise to sunset',
            'Data to build the model: 12 dates, one per month',
            'Held-out dates for testing: 3 more, kept aside',
          ],
        },
      },
      {
        say: 'Pick a place you know. The north-south position matters: far north, daylight swings more over the year. South of the equator the seasons flip.',
      },
      { say: 'Free sunrise and sunset times for any town are on timeanddate.com and on the U.S. Naval Observatory site. Use one source for every date.' },
      {
        say: 'You will use the day of the year as your x, from 1 to 365. A date becomes a day number by adding up the days of the months before it.',
        board: {
          title: 'Day numbers (not a leap year)',
          lines: [
            'Jan 31 · Feb 28 · Mar 31 · Apr 30 · May 31 · Jun 30',
            'Mar 20 = 31 + 28 + 20 = day 79',
            'Jun 21 = 31 + 28 + 31 + 30 + 31 + 21 = day 172',
            'Dec 21 = day 355',
          ],
        },
      },
      {
        solve: {
          title: 'A day number',
          prompt: 'In a year that is not a leap year, which day number is September 22? Add the days of January through August, then the 22.',
          answer: 265,
          hints: [
            'January through August have 31, 28, 31, 30, 31, 30, 31 and 31 days.',
            'Those add to 243. Then add 22 for the day of the month.',
          ],
          solution: 'January through August: 31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 = 243 days. September 22 is 243 + 22 = day 265.',
        },
      },
      {
        check: {
          ask: 'You live in the Southern Hemisphere. When will the daylight wave be at its highest?',
          replies: ['Around June 21', 'Around December 21', 'Around March 20', 'It has no highest point'],
          right: 1,
          why: 'Seasons are reversed south of the equator, so the longest day is near December 21 and the shortest near June 21. The same model works with the peak moved.',
        },
      },
      {
        say: 'Next, predict the shape before collecting. Near 40° north, rough numbers are about 9.4 hours on the shortest day and 15 on the longest.',
        board: {
          title: 'Expected numbers (a guess to check)',
          lines: [
            'Longest day ≈ 15.0 h, shortest ≈ 9.4 h',
            'Midline D = (15.0 + 9.4) / 2 = 12.2 h',
            'Amplitude A = (15.0 − 9.4) / 2 = 2.8 h',
            'Period 365 days, so B = 2π / 365 ≈ 0.0172',
          ],
        },
      },
      {
        solve: {
          title: 'Amplitude of the guess',
          prompt: 'Suppose a town has 15.0 hours of daylight on its longest day and 9.4 hours on its shortest. What is the amplitude of its daylight wave, in hours?',
          answer: 2.8,
          tolerance: 0.01,
          unit: 'hours',
          hints: [
            'Amplitude is half the distance from the lowest value to the highest.',
            '(15.0 − 9.4) ÷ 2.',
          ],
          solution: 'Amplitude = (15.0 − 9.4) / 2 = 5.6 / 2 = 2.8 hours. The midline is (15.0 + 9.4) / 2 = 12.2 hours.',
        },
      },
      { say: 'The guess is a prediction you can be wrong about, and that is the point. If your real numbers differ, the model will show it, and you will learn why.' },
      {
        solve: {
          title: 'The value of B',
          prompt: 'The daylight wave repeats every 365 days. What is B = 2π / 365, to four decimals?',
          answer: 0.0172,
          tolerance: 0.0002,
          hints: [
            'B = 2π divided by the period. Use 6.2832 for 2π.',
            '6.2832 ÷ 365.',
          ],
          solution: 'B = 2π / 365 = 6.2832 / 365 ≈ 0.01721, which is 0.0172 to four decimals. A sine of B times a day count completes one wave every 365 days.',
        },
      },
      {
        note: {
          prompt: 'Write your project plan: your town, your data source, and your test in one sentence (for example, within 15 minutes).',
          example: 'Model daylight in Denver using timeanddate.com. Success: three held-out dates predicted within 15 minutes.',
        },
      },
      { pause: 'Any questions about the plan? Better to settle the place, the source and the success test now than halfway through.' },
      { say: 'Your homework is to write the plan and start collecting dates. Next lesson you build the equation from your real numbers.' },
      {
        check: {
          ask: 'Which success test is best to write before collecting any data?',
          replies: ['The model should look good', 'Three held-out dates predicted within 15 minutes', 'The model should be as complicated as possible', 'Decide after seeing the results'],
          right: 1,
          why: 'A test written in advance is specific and measurable, so you cannot bend it to fit the result. "Looks good" and "decide later" cannot fail.',
        },
      },
      { say: 'Writing the test first is a habit real analysts use. It keeps you honest, because you cannot move the goalposts after seeing the answer.' },
      { say: 'Keep the plan short, one page. If it will not fit, the project is probably too big, and a smaller one you finish beats a large one you drop.' },
    ],
    recap: [
      'A good project has a question you can test and a success test written before you see any results.',
      'The x of the model is the day of the year, 1 to 365; a date becomes a day number by adding the earlier months.',
      'The plan needs D (the midline), A (the amplitude) and B = 2π/365, plus a shift C found from data.',
      'Keep a few dates aside for testing. A model must be judged on dates it was not built from.',
    ],
    words: [
      { term: 'model', means: 'an equation built from data to describe and predict something' },
      { term: 'held-out data', means: 'measurements kept aside to test a model, not used to build it' },
      { term: 'day number', means: 'the date as a count from 1 to 365 through the year' },
      { term: 'success test', means: 'a rule, written in advance, for deciding that the project worked' },
    ],
    homework: {
      deed: 'Write the one-page plan for your daylight model and pick 15 dates',
      how: '1. Choose your town and write whether it is north or south of the equator. 2. Write your question and your success test (for example, three held-out dates within 15 minutes). 3. Pick 12 dates, one per month (the 21st is fine), and 3 more dates for testing, and convert each to a day number. 4. Write your expected longest and shortest day as a guess. 5. Look up your town on timeanddate.com to be sure it is there. Keep the page.',
      link: 'https://www.timeanddate.com/sun/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math102-14',
    title: 'Project: build the model from your data',
    minutes: 13,
    goals: [
      'Turn sunrise and sunset times into hours of daylight',
      'Find the midline, amplitude and shift from your twelve points',
      'Build the model in a spreadsheet and predict a day',
    ],
    steps: [
      {
        say: 'Today you build. You take your twelve dates, find the numbers for the wave, write the equation and put it in a spreadsheet.',
        board: {
          title: 'Project: Build the Model',
          lines: [
            '1 Daylight hours per date (decimal hours)',
            '2 D, A from the highest and lowest',
            '3 C from where the wave crosses the midline going up',
            '4 Formula in a sheet: =D+A*SIN(B*(x−C))',
          ],
        },
      },
      { say: 'Start with the data. Sunrise and sunset are clock times, but a model needs one number. You want daylight as a length, in decimal hours.' },
      {
        say: 'Subtract sunrise from sunset to get hours and minutes, then change the minutes into a fraction of an hour by dividing by 60.',
        board: {
          title: 'Hours and minutes to decimal hours',
          lines: [
            'Sunrise 5:25 AM, sunset 8:31 PM = 15 h 6 min',
            '6 min ÷ 60 = 0.10, so 15.10 hours',
            '9 h 16 min = 9 + 16/60 ≈ 9.27 hours',
            'Round to two decimals and keep it the same everywhere',
          ],
        },
      },
      {
        solve: {
          title: 'Decimal hours',
          prompt: 'One day has 14 hours and 35 minutes of daylight. What is that in decimal hours, to three decimals?',
          answer: 14.583,
          tolerance: 0.005,
          unit: 'hours',
          hints: [
            'Keep the 14 whole hours. Change the 35 minutes into a fraction of an hour.',
            '35 ÷ 60 ≈ 0.5833.',
          ],
          solution: '35 minutes ÷ 60 = 0.5833 hours. So 14 h 35 min = 14.583 hours.',
        },
      },
      {
        say: 'Now find D and A from your highest and lowest daylight. Use the actual extremes you collected, not the guess.',
      },
      {
        check: {
          ask: 'Your twelve points have a highest daylight of 15.1 h and a lowest of 9.3 h. What is the midline D?',
          replies: ['5.8 h', '12.2 h', '24.4 h', '2.9 h'],
          right: 1,
          why: 'The midline is the average of the highest and lowest: (15.1 + 9.3) / 2 = 12.2 hours. The 2.9 is the amplitude, half the difference.',
        },
      },
      {
        say: 'The shift C needs care. The wave crosses its midline going up at the spring equinox, about March 20, day 79 or 80. Use that as C.',
        board: {
          title: 'Choosing C',
          lines: [
            'Sine rises through the midline at x = C',
            'Daylight rises through 12.2 h near March 20',
            'Use C = 80 as a first guess',
            'The peak should then fall near day 80 + 91 = 171',
          ],
        },
      },
      { say: 'That check on the peak is worth doing: a quarter of 365 days is about 91, so the peak should be near June 20. If your data peaks elsewhere, adjust C.' },
      {
        say: 'Now write the equation with your numbers and put it in a spreadsheet. One column for the day number, one for the data, one for the model.',
        board: {
          title: 'The model with example numbers',
          lines: [
            'y = 12.2 + 2.8 · sin(0.0172 · (x − 80))',
            'In a sheet: =12.2+2.8*SIN(0.0172*(A2-80))',
            'Day 100: sin(0.0172 × 20) = sin(0.344) ≈ 0.337',
            'y = 12.2 + 2.8(0.337) ≈ 13.14 hours',
          ],
        },
      },
      {
        solve: {
          title: 'Predict a day',
          prompt: 'Use y = 12.2 + 2.8 sin(0.0172(x − 80)) with x = 100 (April 10). How many hours of daylight does the model predict, to two decimals? Use radian mode.',
          answer: 13.14,
          tolerance: 0.03,
          unit: 'hours',
          hints: [
            'x − 80 = 20, and 0.0172 × 20 = 0.344 radians.',
            'sin(0.344) ≈ 0.337. Then 12.2 + 2.8 × 0.337.',
          ],
          solution: '0.0172 × 20 = 0.344 rad. sin(0.344) ≈ 0.337. y = 12.2 + 2.8(0.337) ≈ 13.14 h, about 13 hours 8 minutes. Check: April is between the equinox and the peak, so a bit over 12.2 is right.',
        },
      },
      {
        check: {
          ask: 'Your spreadsheet formula =12.2+2.8*SIN(0.0172*(A2-80)) gives sensible numbers. What would break it?',
          replies: ['Typing the angle in radians', 'Writing 0.0172*A2-80 without the brackets', 'Using the day number in column A', 'Using a decimal for D'],
          right: 1,
          why: 'The shift belongs inside the brackets: B × (x − C). Writing B × x − C subtracts 80 from the wrong part, shifts the wave far off, and bends the answer.',
        },
      },
      { say: 'Chart your data as dots and the model as a line on the same axes. If the line runs through the dots, you are close. If not, you will see where.' },
      {
        explain: {
          ask: 'In your own words: what does each of D, A, B and C do in your daylight model?',
          look: ['midline', 'amplitude', 'period', 'shift', 'day'],
          model: 'D is the average daylight, A is how far it swings above and below, B sets one wave per 365 days, and C slides the wave so it rises through average at the equinox.',
        },
      },
      { pause: 'Any questions? If the formula or the chart is not behaving, describe what you see and we will find the step that went wrong.' },
      { say: 'Your homework is the build itself: the table, the equation and the chart. Next lesson we check how good it is and improve it.' },
      { say: 'If your dates are the 21st of each month, your highest and lowest come close to, but not exactly, the longest and shortest days. That is fine.' },
      { say: 'Say so in your notes: "extremes taken from the 21st of each month." One honest sentence beats a hidden assumption.' },
      { say: 'If your town is south of the equator, the same steps work. Your wave rises through the midline near September 22, so start with C = 265.' },
    ],
    recap: [
      'Convert sunrise and sunset to daylight in decimal hours: minutes ÷ 60.',
      'D is the average of the highest and lowest daylight; A is half their difference; B = 2π/365.',
      'The wave rises through its midline near the spring equinox, so C ≈ 80 is a good start.',
      'In a spreadsheet, put the whole shift in brackets: =D+A*SIN(B*(x−C)). Chart data and model together.',
    ],
    words: [
      { term: 'decimal hours', means: 'a time length written as hours with a fraction, such as 14.58' },
      { term: 'equinox', means: 'a day when day and night are about equal; the spring one is near March 20' },
      { term: 'midline', means: 'the average level of the wave, halfway between the highest and lowest' },
      { term: 'formula', means: 'a rule written in a spreadsheet cell that calculates a value' },
    ],
    homework: {
      deed: 'Collect your twelve dates and build the daylight model in a spreadsheet',
      how: '1. For each of your 12 dates, look up sunrise and sunset on timeanddate.com and write the daylight as decimal hours. 2. Find the highest and lowest values, then D and A, with B = 2π/365 and C = 80 to start. 3. In a free spreadsheet (Google Sheets or Excel), make columns for day number, data and model, with =D+A*SIN(B*(x−C)). 4. Chart the data as dots and the model as a line. 5. Save a screenshot and the sheet. Keep both.',
      link: 'https://www.timeanddate.com/sun/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math102-15',
    title: 'Project: test it and make it better',
    minutes: 13,
    goals: [
      'Measure a model\'s error on dates it was not built from',
      'Compare the error with the success test you wrote',
      'Improve the model by adjusting one number at a time',
    ],
    steps: [
      {
        say: 'A model you have not tested is only a guess in nice clothes. Today you test yours on dates it has not seen, and you improve it.',
        board: {
          title: 'Project: Test and Improve',
          lines: [
            'Error = observed − predicted',
            'Mean absolute error: average the sizes of the errors',
            'Compare with the success test from lesson 13',
            'Change one number at a time and retest',
          ],
        },
      },
      { say: 'Take the three held-out dates from your plan. Look up their real daylight now, and predict each one with your formula.' },
      {
        say: 'For each date compute the error, observed minus predicted. A positive error means the model was too low. Convert to minutes so it is easy to judge.',
        board: {
          title: 'One held-out date',
          lines: [
            'Observed daylight: 13 h 4 min = 13.07 h',
            'Predicted: 13.14 h',
            'Error = 13.07 − 13.14 = −0.07 h',
            '0.07 h × 60 ≈ 4.2 minutes too high',
          ],
        },
      },
      {
        solve: {
          title: 'The error in minutes',
          prompt: 'The model predicts 13.14 hours of daylight and the real day has 13.07 hours. How big is the error, in minutes to one decimal?',
          answer: 4.2,
          tolerance: 0.3,
          unit: 'minutes',
          hints: [
            'Subtract: 13.14 − 13.07 = 0.07 hours. The size does not depend on which is bigger.',
            'Multiply 0.07 hours by 60 to get minutes.',
          ],
          solution: '13.14 − 13.07 = 0.07 hours, and 0.07 × 60 = 4.2 minutes. The model was about four minutes too high for that day.',
        },
      },
      { say: 'One date is not enough to judge. Look at all three, and then at the average size of the errors, ignoring whether each is high or low.' },
      {
        solve: {
          title: 'The mean absolute error',
          prompt: 'On three held-out dates the errors are 4 minutes, −6 minutes and 2 minutes. What is the mean absolute error, in minutes?',
          answer: 4,
          unit: 'minutes',
          hints: [
            'Absolute means you drop the sign: the sizes are 4, 6 and 2.',
            'Add them and divide by 3: (4 + 6 + 2) ÷ 3.',
          ],
          solution: 'The sizes are 4, 6 and 2, which add to 12. Divided by 3, the mean absolute error is 4 minutes. Averaging the signed errors would give 0 and hide the misses.',
        },
      },
      {
        check: {
          ask: 'Your success test was "within 15 minutes." Your three errors were 4, −6 and 2 minutes. What do you conclude?',
          replies: ['The model failed, because one error is negative', 'The model passes: every error is under 15 minutes', 'The test is meaningless without more data', 'The model is perfect'],
          right: 1,
          why: 'All three errors are well under 15 minutes in size, so the model meets the test you wrote. A negative sign only means the model was too high.',
        },
      },
      {
        say: 'If it passes, you can still improve it. If it fails, find the pattern. Plot the errors against the day number and look for a trend.',
        board: {
          title: 'Reading the errors',
          lines: [
            'Errors all the same sign: D or C is a little off',
            'Errors big near the peak or trough: A is off',
            'Errors that swing with the season: the period is off',
            'Daylight is not a perfect sine, so a small error stays',
          ],
        },
      },
      {
        check: {
          ask: 'Every held-out error is positive: the model is always too low, by about the same amount. Which number should you adjust?',
          replies: ['B, the frequency', 'The midline D, a little upward', 'The success test', 'The day numbers'],
          right: 1,
          why: 'An error that is the same sign everywhere is a vertical offset, which is the midline. Raise D a little and the whole curve moves up.',
        },
      },
      { say: 'Change one number at a time. If you change D, C and A together, you will not know which change helped. Retest after each change.' },
      {
        say: 'Know the limits and say them. Real daylight is not an exact sine wave, and far north or south the shape differs. A small leftover error is honest.',
        board: {
          title: 'Common slips to check',
          lines: [
            'Spreadsheet SIN in radians: B = 2π/365, not degrees',
            'Day numbers after February in a leap year are one off',
            'Time zone or daylight-saving shift in the data source',
            'Mixed sources: use one source for every date',
          ],
        },
      },
      { say: 'Daylight saving shifts clock times, not the length of the day. You subtract sunrise from sunset, so it cancels. A mix-up is a typing slip.' },
      {
        note: {
          prompt: 'Write down your held-out errors, the mean absolute error, and whether you met your success test.',
          example: 'Errors: 4, −6, 2 minutes. Mean absolute error 4 minutes. Met the 15-minute test.',
        },
      },
      { pause: 'Any questions? If your errors look odd, describe them and we will work out which number to change.' },
      { say: 'Your homework is to run the test, record the errors and make at least one improvement. Next lesson you finish and show it.' },
      { say: 'If your model fails the test, that is a result, not a failure of you. Report it, find the cause, and fix one number.' },
      { say: 'Keep a before and after. A table with the old errors, the change you made and the new errors is the best evidence a project can have.' },
      { say: 'Stop improving when the error is under your test and the changes are tiny. Chasing the last minute risks fitting noise instead of daylight.' },
    ],
    recap: [
      'Test a model on held-out data. Error is observed minus predicted, best read in minutes.',
      'Mean absolute error drops the signs and averages the sizes, so misses cannot cancel out.',
      'Compare the result with the success test you wrote in advance.',
      'Improve by changing one number at a time, and say honestly what the model cannot do.',
    ],
    words: [
      { term: 'error', means: 'the observed value minus the model\'s predicted value' },
      { term: 'mean absolute error', means: 'the average of the sizes of the errors, ignoring their signs' },
      { term: 'residual', means: 'another word for the error at one data point' },
      { term: 'overfitting', means: 'tuning a model so closely to its own data that it fails on new data' },
    ],
    homework: {
      deed: 'Test your daylight model on three held-out dates and improve it once',
      how: '1. Look up the real daylight for your three held-out dates and write them as decimal hours. 2. Predict each with your spreadsheet formula. 3. Compute each error in minutes and the mean absolute error. 4. Compare it with the success test from your plan. 5. Change one number (D, A or C), re-test, and record whether the error went down. Save the sheet with before and after. Keep it.',
      link: 'https://www.timeanddate.com/sun/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math102-16',
    title: 'Project: show it and use it',
    minutes: 13,
    goals: [
      'Put the project on one clear page with a chart, an equation and an honest error',
      'Say the project on a résumé and in an interview',
      'Know what to study next',
    ],
    steps: [
      {
        say: 'You have a model that predicts daylight and a test that says how well. Today you turn it into something others can read and you can show.',
        board: {
          title: 'Project: Show It',
          lines: [
            'One page: question, data, chart, equation, error, limits',
            'A résumé line with a number in it',
            'A 30-second story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A good one-page report is for a stranger. They should learn the question, the answer and how much to trust it without asking you.' },
      {
        say: 'Here is the layout. Each part is short. The chart carries most of the weight, and the error figure is what makes people believe it.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-sentence question',
            'Chart: data dots, model line, labeled axes with units',
            'The equation with numbers filled in',
            'Test result: errors on held-out dates, in minutes',
            'Limits: what the model cannot do',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence best belongs in the "limits" part of the report?',
          replies: ['The model is perfect for every town', 'It is a sine wave, so it misses small quirks and fits mid-latitudes best', 'The model proves how the Earth moves', 'The chart looks nice'],
          right: 1,
          why: 'Limits are honest, specific and checkable. Saying where the model is weak builds trust. Claims of perfection or proof do the opposite.',
        },
      },
      { say: 'Label your axes with units. Hours on the vertical axis, day of the year on the horizontal. A chart with no units cannot be read.' },
      {
        say: 'Daylight changes fastest when the wave crosses its midline. Calculus proves it: the greatest change per day is A times B.',
        board: {
          title: 'How fast does daylight change?',
          lines: [
            'Largest rate of change = A · B',
            '2.8 × 0.0172 ≈ 0.048 hours per day',
            '0.048 × 60 ≈ 2.9 minutes per day',
            'Near equinoxes, each day changes by almost 3 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'How fast it changes',
          prompt: 'With A = 2.8 hours and B = 0.0172 per day, the fastest change in daylight is A × B hours per day. How many minutes per day is that, to one decimal?',
          answer: 2.9,
          tolerance: 0.1,
          unit: 'minutes per day',
          hints: [
            'A × B = 2.8 × 0.0172 hours per day.',
            'That is about 0.0482 hours per day. Multiply by 60 for minutes.',
          ],
          solution: '2.8 × 0.0172 ≈ 0.0482 hours per day, and 0.0482 × 60 ≈ 2.9 minutes per day. That matches the experience of the equinox weeks, when evenings change fastest.',
        },
      },
      {
        solve: {
          title: 'The peak day',
          prompt: 'The model y = 12.2 + 2.8 sin(0.0172(x − 80)) peaks a quarter of a year after x = 80. Using a quarter year of 365/4 days, on which day number does it peak?',
          answer: 171.25,
          tolerance: 0.5,
          hints: [
            'A sine wave peaks a quarter of its period after it crosses the midline going up.',
            'A quarter of 365 is 91.25. Add it to 80.',
          ],
          solution: 'The peak is a quarter period after the rising crossing: 80 + 365/4 = 80 + 91.25 = 171.25. That is about day 171, near June 20, which matches the longest day.',
        },
      },
      {
        say: 'On a résumé, a project is a line that says what you did, with a tool and a number. Employers skim, so put the number first when you can.',
        board: {
          title: 'A résumé line',
          lines: [
            'Built a sine model of daylight hours for Denver from 12',
            'data points in a spreadsheet; predicted three held-out',
            'days within 4 minutes (mean absolute error).',
            'Tools: Google Sheets, trigonometry, charting',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Worked on a math project about sunlight', 'Built a daylight model in a sheet; tested on held-out dates, 4-minute error', 'Good at trigonometry', 'Made a chart for fun'],
          right: 1,
          why: 'It says what you built, the tool, how you tested it and a number. The others are vague, so a reader cannot tell what you did or how well.',
        },
      },
      {
        say: 'For an interview, practice a 30-second story: the question, what you did, the result, what you learned. Say it out loud once before you need it.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Question: could one sine wave predict daylight?',
            'Did: 12 dates, found D, A, B and C, built it in a sheet',
            'Result: held-out dates within 4 minutes',
            'Learned: test on new data, and one number at a time',
          ],
        },
      },
      {
        say: 'Then think about what to learn next. Statistics teaches you how to fit a curve to many points, not twelve. Calculus tells you how fast things change.',
      },
      { say: 'Calculus is MATH 201 here and statistics is MATH 103. A regression fits your wave to hundreds of days; the derivative is the rate you found.' },
      {
        explain: {
          ask: 'In your own words: explain your daylight project in four sentences to someone who has never heard of it.',
          look: ['question', 'model', 'data', 'test', 'error'],
          model: 'I asked whether one sine wave could predict how long daylight lasts in my town. I collected twelve dates, built an equation from them, and tested it on three dates it had not seen. It was off by about four minutes on average.',
        },
      },
      { pause: 'Any questions before you finish? If any part of the report or the story is unclear, ask now.' },
      { say: 'You have a real project, with a chart, an equation and a measured error. Keep it. It is one of the few things in a class you can show a stranger.' },
      { say: 'The same steps work for any cycle: tides, monthly temperatures, the length of a shadow, even your own weekly step count. Pick another one for fun.' },
      { say: 'A model, a test, an honest error and a clear page are the habits of anyone who works with data. You just did all four.' },
    ],
    recap: [
      'A one-page report has a question, a chart with units, the equation, the test result and the limits.',
      'The error figure and the honest limits are what make a reader trust the model.',
      'A résumé line names what you built, the tool, how you tested it and a number.',
      'Next steps: statistics to fit curves to lots of data, and calculus for rates of change.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of finished work that you can show to others' },
      { term: 'limits', means: 'an honest statement of where a model is weak or does not apply' },
      { term: 'rate of change', means: 'how fast a quantity changes, here in hours per day' },
      { term: 'regression', means: 'fitting a curve or line to many data points with statistics' },
    ],
    homework: {
      deed: 'Finish your one-page report, a résumé line and a 30-second story',
      how: '1. Make a one-page report with your question, a chart with labeled axes and units, your equation, your three test errors and mean absolute error, and one honest limit. 2. Write one résumé line with a tool and a number, using your own town and your own measured errors, never numbers from an example. 3. Write a 30-second spoken story and say it out loud once, ideally to a friend. 4. Save the page as a PDF and keep a copy in a folder named for your portfolio. Keep all three.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A right triangle has a hypotenuse of 20 and a 30° angle. How long is the side opposite the 30° angle?',
    replies: ['10', '17.3', '20', '34.6'],
    right: 0,
    why: 'Opposite = hypotenuse × sin 30° = 20 × 1/2 = 10. The 17.3 is the other leg, 20 × cos 30°.',
  },
  {
    ask: 'What is 120° in radians?',
    replies: ['π/3', '2π/3', '3π/4', '5π/6'],
    right: 1,
    why: 'Multiply by π/180: 120π/180 = 2π/3. The π/3 would be 60°.',
  },
  {
    ask: 'What is tan(3π/4)?',
    replies: ['1', '−√3', '−1', 'undefined'],
    right: 2,
    why: '3π/4 is 135°. There sin = √2/2 and cos = −√2/2, so tan = sin/cos = −1.',
  },
  {
    ask: 'What is the period of y = 2 sin(πx/3)?',
    replies: ['2π/3', '3', '6π', '6'],
    right: 3,
    why: 'Period = 2π ÷ B = 2π ÷ (π/3) = 6. The 2 in front only sets the amplitude.',
  },
  {
    ask: 'cos θ = −3/5 and θ is in quadrant III. What is sin θ?',
    replies: ['4/5', '−4/5', '3/4', '−3/4'],
    right: 1,
    why: 'sin²θ = 1 − 9/25 = 16/25, so |sin θ| = 4/5. Quadrant III is below the axis, so sine is negative: −4/5.',
  },
  {
    ask: 'Which are all the solutions of 2 sin x = 1 on the interval [0, 2π)?',
    replies: ['π/6 and 5π/6', 'π/6 only', 'π/3 and 2π/3', 'π/6 and 11π/6'],
    right: 0,
    why: 'sin x = 1/2. The reference angle is π/6, and sine is positive in quadrants I and II: π/6 and π − π/6 = 5π/6.',
  },
  {
    ask: 'In a triangle, A = 30°, B = 45° and side a = 10. How long is side b?',
    replies: ['7.07', '10.0', '14.1', '17.3'],
    right: 2,
    why: 'Law of sines: b = a · sin B / sin A = 10 × 0.7071 / 0.5 ≈ 14.1. The 7.07 turns the ratio upside down.',
  },
  {
    ask: 'A force of 100 N pulls at 60° above the horizontal. What is its horizontal component?',
    replies: ['86.6 N', '173 N', '100 N', '50 N'],
    right: 3,
    why: 'Horizontal = 100 cos 60° = 100 × 1/2 = 50 N. The 86.6 N is the vertical component, 100 sin 60°.',
  },
  {
    ask: 'What is the rectangular form of the polar point (6, π/2)?',
    replies: ['(6, 0)', '(0, 6)', '(0, 0)', '(−6, 0)'],
    right: 1,
    why: 'x = 6 cos(π/2) = 0 and y = 6 sin(π/2) = 6. The angle π/2 points straight up, 6 units from the origin.',
  },
  {
    ask: 'What is the sum 8 + 4 + 2 + 1 + 1/2 + … that continues forever?',
    replies: ['12', '32', '16', 'It has no sum'],
    right: 2,
    why: 'Geometric with a_1 = 8 and r = 1/2. Since |r| < 1, the sum is a_1/(1 − r) = 8/(1/2) = 16. Infinitely many terms can still add to a finite number.',
  },
  {
    ask: 'You stand 80 feet from a tower and look up at its top at an angle of 25°. Ignoring your eye height, how tall is the tower?',
    replies: ['37.3 ft', '33.8 ft', '88.3 ft', '171.6 ft'],
    right: 0,
    why: 'Height is opposite the angle and 80 is adjacent, so use tangent: 80 × tan 25° ≈ 37.3 ft. The 33.8 uses sine and the 171.6 divides by the tangent.',
  },
  {
    ask: 'In a triangle, a = 12, b = 18 and angle A = 30°. How many different triangles fit?',
    replies: ['None', 'One', 'Two', 'Three'],
    right: 2,
    why: 'The law of sines gives sin B = 18 × 0.5 / 12 = 0.75, so B = 48.6° or 131.4°. Both keep the angles under 180° when added to 30°, so two triangles fit.',
  },
  {
    ask: 'For y = 5 + 2 cos(πt/6), what is the lowest value and when does it first happen?',
    replies: ['3, at t = 12', '7, at t = 6', '5, at t = 3', '3, at t = 6'],
    right: 3,
    why: 'The lowest value is 5 − 2 = 3. Cosine is at its lowest, −1, when πt/6 = π, which is t = 6. The 7 is the highest, at t = 0.',
  },
  {
    ask: 'How many solutions does 2 sin x cos x = cos x have on [0, 2π)?',
    replies: ['2', '4', '3', '6'],
    right: 1,
    why: 'Factor: cos x (2 sin x − 1) = 0. cos x = 0 gives π/2 and 3π/2; sin x = 1/2 gives π/6 and 5π/6. That is 4. Dividing by cos x would lose two.',
  },
  {
    ask: 'Squaring sin x + 1 = cos x gave x = 0, π and 3π/2. Which one is extraneous?',
    replies: ['x = π', 'x = 0', 'x = 3π/2', 'None of them'],
    right: 0,
    why: 'At π the left side is 0 + 1 = 1 but cos π = −1, so it fails. The other two satisfy the original equation.',
  },
  {
    ask: 'What polar angle, with r > 0 and in degrees, names the rectangular point (−2, 2√3)?',
    replies: ['60°', '300°', '240°', '120°'],
    right: 3,
    why: 'The point is left and up, so it is in quadrant II. tan⁻¹(−√3) = −60°, and adding 180° fixes the quadrant to 120°.',
  },
  {
    ask: 'A plane has an airspeed of 80 knots, heading east, with a 60-knot wind from the north. What is its ground speed?',
    replies: ['20 knots', '140 knots', '100 knots', '80 knots'],
    right: 2,
    why: 'The wind is perpendicular to the heading, so ground speed is √(80² + 60²) = 100 knots. Sizes at right angles do not simply add or subtract.',
  },
  {
    ask: 'A tone has a frequency of 200 Hz. What is its period?',
    replies: ['0.05 s', '0.005 s', '0.2 s', '200 s'],
    right: 1,
    why: 'Period is 1 divided by frequency: 1/200 = 0.005 s, or 5 ms.',
  },
  {
    ask: 'A doorway is 18 inches above the ground. A ramp with a 1:12 slope needs how much horizontal run?',
    replies: ['18 feet', '1.5 feet', '216 feet', '9 feet'],
    right: 0,
    why: '18 in × 12 = 216 in, and 216 in ÷ 12 = 18 ft. The 216 feet forgets to change inches to feet.',
  },
  {
    ask: 'Why test a model on dates that were not used to build it?',
    replies: ['It makes the chart prettier', 'It uses up spare data', 'It shows whether the model works on new data', 'It makes the error smaller'],
    right: 2,
    why: 'A model always fits the data it was built from. New data shows whether it really predicts. The test does not shrink the error; it measures it honestly.',
  },
];
