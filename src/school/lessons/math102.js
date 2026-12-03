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
];
