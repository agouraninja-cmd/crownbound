// MATH 203 — Calculus III: Many Variables. Professor Folake Ogunbanjo, the Ivy
// Room, in the Hall of Mathematics & Physics. Four lessons and the final test;
// the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math203-1',
    title: 'Vectors, lines and planes in space',
    minutes: 13,
    goals: [
      'Compute dot and cross products and say what each one measures',
      'Write the equation of a line in space in parametric form',
      'Write the equation of a plane from a point and a normal vector',
    ],
    steps: [
      {
        say: 'Welcome to Calculus III. Real things live in three dimensions: bridges, planets, the screen of a game. We start with the language of space.',
        board: {
          title: 'Vectors, Lines and Planes',
          lines: [
            'A vector has a length and a direction',
            'Dot product: a number; tells you the angle',
            'Cross product: a vector; perpendicular to both',
            'Lines and planes are built from them',
          ],
        },
      },
      { say: 'A vector in space is a triple, like a = (1, 2, 3): 1 east, 2 north, 3 up. Its length is √(1 + 4 + 9) = √14. Add and scale it part by part.' },
      {
        say: 'The dot product multiplies matching parts and adds. The answer is a number, not a vector, and it knows about the angle between them.',
        board: {
          title: 'Dot product',
          lines: [
            'a = (1, 2, 3),  b = (4, −5, 6)',
            'a · b = 1·4 + 2·(−5) + 3·6 = 4 − 10 + 18 = 12',
            'a · b = |a| |b| cos θ',
            'a · b = 0  means  the vectors are perpendicular',
          ],
        },
      },
      {
        check: {
          ask: 'For what k is (k, 2, 1) perpendicular to (3, −1, −4)?',
          replies: ['k = 6', 'k = 2', 'k = −2', 'k = 2/3'],
          right: 1,
          why: 'Perpendicular means the dot product is 0: 3k − 2 − 4 = 0, so 3k = 6 and k = 2. Check: 3(2) + 2(−1) + 1(−4) = 6 − 2 − 4 = 0.',
        },
      },
      {
        say: 'Now the cross product. It takes two vectors and gives a third, perpendicular to both. That is exactly what you want to describe a plane.',
        board: {
          title: 'Cross product',
          lines: [
            'a × b = (a₂b₃ − a₃b₂,  a₃b₁ − a₁b₃,  a₁b₂ − a₂b₁)',
            '(1,2,3) × (4,−5,6) = (12 + 15,  12 − 6,  −5 − 8)',
            '= (27, 6, −13)',
            'Check: dot with a: 27 + 12 − 39 = 0  ✓',
          ],
        },
      },
      { say: 'Two facts to keep. The length |a × b| is the area of the parallelogram the vectors span. And swapping the order flips the sign: b × a = −(a × b).' },
      {
        say: 'Lines next. To describe a line, give one point on it and a direction. Then walk from the point, t times the direction. That t is a parameter.',
        board: {
          title: 'A line in space',
          lines: [
            'Point (1, 2, 3), direction v = (2, −1, 4)',
            'x = 1 + 2t,   y = 2 − t,   z = 3 + 4t',
            't = 0 is the point;  t = 2 gives (5, 0, 11)',
            'Each value of t is one point on the line',
          ],
        },
      },
      { say: 'In space a line needs three parametric equations, one for each coordinate. One equation alone, like x + y + z = 6, gives a flat sheet.' },
      {
        lab: {
          title: 'A thread through a card',
          at: 0,
          intro: 'Come to the demonstration table. I have a stiff card on a stand for a plane, and a taut thread for a line through it.',
          steps: [
            { do: 'Stretch the thread along (t, 2t, 3t)', see: 'The thread starts at the origin and climbs steadily: for every 1 east, 2 north, 3 up. It is a line, with direction (1, 2, 3).' },
            { do: 'Set the card as the plane x + y + z = 6', see: 'The card sits tilted, cutting the three axes at 6. The thread, rising steeply, runs into it from below.' },
            { do: 'Find where the thread meets the card', ask: 'Put (t, 2t, 3t) into x + y + z = 6. Which t is it?', replies: ['t = 6', 't = 1', 't = 2'], right: 1, why: 't + 2t + 3t = 6t = 6, so t = 1. The thread pierces the card at (1, 2, 3).' },
            { do: 'Pull the thread tight and read the spot', see: 'It meets the card at (1, 2, 3). Check: 1 + 2 + 3 = 6, so the point is on the plane, and it is on the line at t = 1.' },
          ],
          record: 'In your own words: how do you find where a line meets a plane?',
          after: 'Substitute the line into the plane. That one move solves most line-and-plane problems.',
        },
      },
      {
        say: 'Now planes. A plane is fixed by a point and a normal vector n that stands straight up from it. Any vector lying in the plane is perpendicular to n.',
        board: {
          title: 'Equation of a plane',
          lines: [
            'n · (r − r₀) = 0',
            'Point (1, 0, 2), normal n = (2, −1, 3)',
            '2(x − 1) − y + 3(z − 2) = 0',
            '2x − y + 3z = 8',
          ],
        },
      },
      { say: 'The coefficients of x, y and z are the normal vector. You can read a plane like 6x + 3y + 2z = 6 and know its normal is (6, 3, 2).' },
      { say: 'Two planes with parallel normals are parallel. The angle between two planes is the angle between their normals (the acute one), by the dot product.' },
      {
        check: {
          ask: 'A plane has normal (1, −2, 2) and contains the point (1, 2, 3). Which is its equation?',
          replies: ['x − 2y + 2z = 3', 'x + 2y + 3z = 3', 'x − 2y + 2z = 11', 'x − 2y + 2z = 0'],
          right: 0,
          why: 'Use n · (r − r₀) = 0: (x − 1) − 2(y − 2) + 2(z − 3) = 0, which is x − 2y + 2z − 3 = 0. Check the point: 1 − 4 + 6 = 3 ✓.',
        },
      },
      { pause: 'Any questions? The cross product and the normal vector are the two ideas the rest of the class leans on.' },
      {
        say: 'Three points make a plane. Take two vectors between them, cross them for a normal, and use any of the points. Let me walk through one.',
        board: {
          title: 'Plane through three points',
          lines: [
            'A(1,0,0), B(0,2,0), C(0,0,3)',
            'AB = (−1, 2, 0),  AC = (−1, 0, 3)',
            'n = AB × AC = (6, 3, 2)',
            '6x + 3y + 2z = 6   (A, B and C all fit)',
          ],
        },
      },
      {
        solve: {
          title: 'The angle between two vectors',
          prompt: 'Find the angle in degrees between a = (1, 1, 0) and b = (0, 1, 1). Use `cos θ = (a · b)/(|a||b|)`.',
          answer: 60,
          unit: 'degrees',
          accept: ['60°'],
          hints: [
            'a · b = 0 + 1 + 0 = 1. Both lengths are √2.',
            'cos θ = 1/(√2 · √2) = 1/2. What angle has cosine 1/2?',
          ],
          solution: 'a · b = 1·0 + 1·1 + 0·1 = 1. |a| = |b| = √2, so cos θ = 1/2. Then θ = 60°.',
          after: 'That is how a game engine knows how much light hits a surface: the angle between two vectors.',
        },
      },
      {
        solve: {
          title: 'A plane through three points',
          prompt: 'The plane through (2, 0, 0), (0, 3, 0) and (0, 0, 6) has the form `3x + 2y + z = d`. Find d.',
          answer: 6,
          hints: [
            'The point (2, 0, 0) must satisfy the equation.',
            '3(2) + 2(0) + 0 = d.',
          ],
          solution: 'Put in (2, 0, 0): 3(2) + 0 + 0 = 6, so d = 6. The other points agree: (0, 3, 0) gives 2·3 = 6 and (0, 0, 6) gives 6.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does the dot product measure, and what does the cross product give you?',
          example: 'The dot product is a number that tells me how much two vectors point the same way; zero means perpendicular. The cross product is a vector perpendicular to both.',
        },
      },
      { say: 'Next, functions of two variables. A plane like this one is the simplest. Then come curved surfaces, and calculus on them.' },
    ],
    recap: [
      'The dot product a · b = |a||b| cos θ is a number; zero means perpendicular. The cross product a × b is a vector perpendicular to both.',
      'A line through a point with direction v is r₀ + t·v. A plane with normal n through a point r₀ is n · (r − r₀) = 0.',
      'A plane through three points: cross two edge vectors to get the normal, then use any one of the points.',
    ],
    words: [
      { term: 'dot product', means: 'a · b: multiply matching parts and add; a number related to the angle' },
      { term: 'cross product', means: 'a × b: a vector perpendicular to a and b, its length the parallelogram’s area' },
      { term: 'parametric equations', means: 'x, y and z each written in terms of one parameter t' },
      { term: 'normal vector', means: 'a vector perpendicular to a plane; its coordinates are the plane’s coefficients' },
      { term: 'magnitude', means: 'the length of a vector' },
    ],
    homework: {
      deed: 'Find a plane from three points and check the points fit',
      how: 'Pick three points not in a line, such as (1,0,0), (0,1,0), (0,0,1). Compute the cross product of two edge vectors, write the plane, and plug each point back in. Plot it free on Desmos 3D.',
      link: 'https://www.desmos.com/3d',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math203-2',
    title: 'Partial derivatives, gradients and optimization',
    minutes: 14,
    goals: [
      'Take partial derivatives and form the gradient',
      'Use the gradient to find the steepest direction and a directional derivative',
      'Find and classify critical points with the second derivative test',
    ],
    steps: [
      {
        say: 'A mountain has a height at every spot on the map. Slope depends on which way you face. Calculus in several variables handles exactly that.',
        board: {
          title: 'Partials, Gradients, Optimization',
          lines: [
            'f(x, y) = a height over each point of the map',
            'Partial derivative: slope facing one axis',
            'Gradient: the arrow of steepest climb',
            'Critical points: peak, pit or pass?',
          ],
        },
      },
      { say: 'To take a partial derivative, hold the other variables still and differentiate as usual. It is the slope walking straight east or straight north.' },
      { say: 'Notation: ∂f/∂x means the same as fₓ. You say it “partial f, partial x.” The curly d is the sign that other variables are being held still.' },
      {
        say: 'Here is an example. Treat y as a constant for one, and x as a constant for the other.',
        board: {
          title: 'Partial derivatives',
          lines: [
            'f(x, y) = x²y + 3y²',
            'fₓ = 2xy        (y held constant)',
            'f_y = x² + 6y   (x held constant)',
            'f_xy = f_yx = 2x   (mixed partials agree)',
          ],
        },
      },
      {
        check: {
          ask: 'If f(x, y) = x³y², what is f_y at the point (2, 1)?',
          replies: ['12', '16', '8', '4'],
          right: 1,
          why: 'f_y = 2x³y. At (2, 1) that is 2·8·1 = 16. The value 12 is f_x = 3x²y² = 12, the slope in the other direction.',
        },
      },
      {
        say: 'Put both partials in one vector and you have the gradient. It points in the direction of steepest climb, and its length is how steep that climb is.',
        board: {
          title: 'The gradient',
          lines: [
            '∇f = (fₓ, f_y)',
            'f = x² + y² at (1, 2):  ∇f = (2x, 2y) = (2, 4)',
            'Steepest direction: (2, 4).  Rate: √(4 + 16) = √20',
            '∇f is perpendicular to the level curve through the point',
          ],
        },
      },
      { say: 'A hiker reading a contour map knows this. The steepest way up crosses the contour lines at right angles. The gradient is that arrow.' },
      {
        say: 'You do not have to face steepest. To find the slope in any direction, dot the gradient with a UNIT vector, one of length 1.',
        board: {
          title: 'Directional derivative',
          lines: [
            'D_u f = ∇f · u,    u a unit vector',
            'f = x² + y²,  ∇f(1, 2) = (2, 4)',
            'Direction (3, 4): u = (3/5, 4/5)',
            'D_u f = 2(3/5) + 4(4/5) = 22/5 = 4.4',
          ],
        },
      },
      {
        check: {
          ask: 'At a point, ∇f = (3, 4). Which is the largest rate of increase of f?',
          replies: ['7', '12', '5', '1'],
          right: 2,
          why: 'The steepest rate is the length of the gradient: √(3² + 4²) = 5. Adding the parts gives 7, and no direction gives that much.',
        },
      },
      { say: 'This is how machine learning trains. A model’s error has thousands of variables, and each step moves against the gradient, downhill.' },
      { pause: 'Any questions so far? The unit-vector step is where most mistakes happen: divide by the length first.' },
      {
        lab: {
          title: 'Rolling a bead on the saddle',
          at: 2,
          intro: 'Go to the model shelf, to the wooden saddle surface. Chidi likes to roll a bead on it. Try it yourself.',
          steps: [
            { do: 'Set the bead at the center and nudge it along x', see: 'The surface curves up along the x direction: the bead rolls back toward the middle. That is a minimum in x.' },
            { do: 'Nudge it along y', see: 'Along y the surface curves down: the bead rolls away. In that direction the center is a maximum.' },
            { do: 'Read the model as z = x² − y²', ask: 'At (0, 0) the slope is flat both ways. What kind of critical point is it?', replies: ['A minimum', 'A maximum', 'A saddle point'], right: 2, why: 'It is a minimum in one direction and a maximum in the other, so it is neither a peak nor a pit. It is a saddle, as on a mountain pass.' },
            { do: 'Test it: D = fₓₓ·f_yy − (fₓy)²', see: 'For z = x² − y²: fₓₓ = 2, f_yy = −2, fₓy = 0, so D = 2(−2) − 0 = −4. Negative D means a saddle, whatever the signs.' },
          ],
          record: 'In your own words: how can a point have zero slope and still not be a peak or a pit?',
          after: 'That is the second derivative test, in wood. The sign of D tells you.',
        },
      },
      {
        say: 'Here is the recipe. Find where both partials are zero. At each such point, compute D from the second partials and read it.',
        board: {
          title: 'Second derivative test',
          lines: [
            'Critical point: fₓ = 0 and f_y = 0',
            'D = fₓₓ f_yy − (fₓy)²',
            'D > 0 and fₓₓ > 0: local minimum',
            'D > 0 and fₓₓ < 0: local maximum',
            'D < 0: saddle point.   D = 0: no conclusion',
          ],
        },
      },
      { say: 'One warning. On a closed region, the highest or lowest value may sit on the boundary, not at a critical point. Check the edges too.' },
      {
        solve: {
          title: 'Find the lowest point',
          prompt: 'Let `f(x, y) = x² + y² − 2x + 4y`. Find where both partials vanish, show it is a minimum, and give the value of f there.',
          answer: -5,
          hints: [
            'fₓ = 2x − 2 = 0 gives x = 1. f_y = 2y + 4 = 0 gives y = −2.',
            'Here D = 2·2 − 0 = 4 > 0 and fₓₓ = 2 > 0, so it is a minimum. Compute f(1, −2).',
          ],
          solution: 'fₓ = 2x − 2 and f_y = 2y + 4 vanish at (1, −2). D = 2·2 − 0 = 4 > 0 and fₓₓ = 2 > 0: a minimum. f(1, −2) = 1 + 4 − 2 − 8 = −5.',
          after: 'Machine learning does the same thing with thousands of variables: slide downhill along the gradient to a minimum.',
        },
      },
      {
        solve: {
          title: 'A directional derivative',
          prompt: 'For `f(x, y) = x²y`, find the rate of change at (2, 1) in the direction (3, 4). Give a decimal.',
          answer: 5.6,
          tolerance: 0.05,
          hints: [
            '∇f = (2xy, x²) = (4, 4) at (2, 1). The unit direction is (3/5, 4/5).',
            'Dot them: 4(0.6) + 4(0.8) = 2.4 + 3.2.',
          ],
          solution: 'fₓ = 2xy = 4 and f_y = x² = 4 at (2, 1), so ∇f = (4, 4). The unit vector is (3, 4)/5 = (0.6, 0.8). D_u f = 4(0.6) + 4(0.8) = 2.4 + 3.2 = 5.6.',
        },
      },
      {
        say: 'The tangent plane is the tangent line’s big sibling. It is the best flat guess for the surface near a point. Here is its formula, and an example.',
        board: {
          title: 'Tangent plane',
          lines: [
            'z = f(a,b) + fₓ(a,b)(x − a) + f_y(a,b)(y − b)',
            'f = x² + y² at (1, 2),  f(1, 2) = 5',
            'fₓ = 2,  f_y = 4',
            'z = 5 + 2(x − 1) + 4(y − 2)',
            'Estimate f(1.1, 1.9) ≈ 5 + 0.2 − 0.4 = 4.8',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain what the gradient is, and how to use it to find the steepest direction.',
          look: ['partial', 'steepest', 'perpendicular', 'contour', 'length', 'vector'],
          model: 'The gradient collects the partial derivatives into a vector. It points in the direction of steepest increase, its length is that steepest rate, and it is perpendicular to the level curve.',
        },
      },
      { say: 'Next, adding up. In two and three dimensions, an integral can find a volume or a mass.' },
    ],
    recap: [
      'A partial derivative holds the other variables constant. The gradient ∇f = (fₓ, f_y) points toward steepest increase, and its length is that rate.',
      'The slope in a direction is the directional derivative ∇f · u, with u a unit vector.',
      'Critical points have zero partials. Classify them with D = fₓₓ f_yy − (fₓy)²: D > 0 is a min or max, D < 0 a saddle.',
    ],
    words: [
      { term: 'partial derivative', means: 'the derivative with respect to one variable, the others held constant' },
      { term: 'gradient', means: 'the vector of partial derivatives; points toward steepest increase' },
      { term: 'directional derivative', means: 'the rate of change in a chosen direction: ∇f · u' },
      { term: 'critical point', means: 'a point where all the partial derivatives are zero' },
      { term: 'saddle point', means: 'a critical point that is a max in one direction and a min in another' },
      { term: 'level curve', means: 'a curve along which the function is constant, as a contour on a map' },
    ],
    homework: {
      deed: 'Find the critical points of a surface and classify each one',
      how: 'On paper, take f(x, y) = x³ − 3x + y². Find the critical points (fₓ = f_y = 0), compute D at each, and say which is a min and which a saddle. Check by graphing at Desmos 3D.',
      link: 'https://www.desmos.com/3d',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math203-3',
    title: 'Double and triple integrals',
    minutes: 14,
    goals: [
      'Set up and evaluate a double integral as two single integrals',
      'Switch to polar coordinates when the region is round',
      'Set up a triple integral and use cylindrical and spherical coordinates',
    ],
    steps: [
      {
        say: 'In Calculus I the integral added up slivers under a curve. Now we add up slivers over a region, to find volume, mass or total charge.',
        board: {
          title: 'Double and Triple Integrals',
          lines: [
            'Double integral: add a value over a region',
            'Do it as two single integrals, inside first',
            'Round region? Switch to polar',
            'Three variables: volumes, cylinders, spheres',
          ],
        },
      },
      { say: 'The double integral of f over a region R adds f times a tiny area dA. If f is 1, you get the area. If f is a height, you get a volume.' },
      {
        say: 'You do not compute it in one gulp. You do it as an iterated integral: inside first, treating the outer variable as a constant. Here is a rectangle.',
        board: {
          title: 'An iterated integral',
          lines: [
            '∫ from 0 to 1 ∫ from 0 to 2 of (x + y) dy dx',
            'Inside: ∫ (x + y) dy = xy + y²/2, at y = 0..2: 2x + 2',
            'Outside: ∫ from 0 to 1 of (2x + 2) dx = 1 + 2',
            '= 3',
          ],
        },
      },
      { say: 'On a rectangle, the order does not matter. That is Fubini’s theorem. Choose whichever order is easier.' },
      {
        check: {
          ask: 'Evaluate ∫ from 0 to 2 ∫ from 0 to 1 of 6x²y dx dy.',
          replies: ['2', '4', '12', '6'],
          right: 1,
          why: 'Inside: ∫ 6x²y dx from 0 to 1 = 2y. Outside: ∫ 2y dy from 0 to 2 = 4. It is also (∫6x² dx)(∫y dy) = 2 · 2, as the integrand is a product.',
        },
      },
      {
        say: 'Real regions are not rectangles. When the bounds bend, the inside limits become functions of the outside variable. Sketching first is not optional.',
        board: {
          title: 'A curved region',
          lines: [
            'R: between y = x² and y = x, for 0 ≤ x ≤ 1',
            '∬ y dA = ∫ from 0 to 1 ∫ from x² to x of y dy dx',
            'Inside: (x² − x⁴)/2',
            'Outside: (1/3 − 1/5)/2 = 1/15',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the limits off a sketch',
          at: 1,
          intro: 'Go to the chalk wall. I want you to sketch the region between y = x and y = x² and read the limits straight off the drawing.',
          steps: [
            { do: 'Draw the two curves', see: 'They cross at (0, 0) and (1, 1). Between those points the line y = x sits above the parabola y = x².' },
            { do: 'Sweep a vertical strip across the region', see: 'Each vertical strip starts on the parabola and ends on the line. The strips fill x from 0 to 1.' },
            { do: 'Write the limits for the strip', ask: 'Which limits describe this region with dy inside and dx outside?', replies: ['x from 0 to 1, y from x² to x', 'x from 0 to 1, y from x to x²', 'x from x² to x, y from 0 to 1'], right: 0, why: 'The strip runs from the lower curve, y = x², to the upper, y = x. The outside limits are constants: x from 0 to 1. The inside ones come from the strip’s ends.' },
            { do: 'Sweep a horizontal strip instead', see: 'Now each strip runs from the line to the parabola’s right side: x from y up to √y, and y from 0 to 1. Same region, different order.' },
          ],
          record: 'In your own words: how do you read the limits of a double integral off a sketch?',
          after: 'Sketch, sweep a strip, read its two ends. That works for every region you will meet.',
        },
      },
      { say: 'The average value of f over a region is the double integral of f divided by the region’s area. A weather map’s average temperature is one.' },
      {
        say: 'Round regions are painful in x and y. Switch to polar: x = r cos θ, y = r sin θ. The tiny area is not dr dθ. It is r dr dθ.',
        board: {
          title: 'Polar coordinates',
          lines: [
            'x = r cos θ,   y = r sin θ,   x² + y² = r²',
            'dA = r dr dθ',
            'Disk of radius R: ∫ from 0 to 2π ∫ from 0 to R of r dr dθ',
            '= 2π · R²/2 = πR²  (the area of a disk ✓)',
          ],
        },
      },
      { say: 'The extra r matters: tiny patches far from the center are bigger. Forget it and every answer comes out wrong.' },
      {
        solve: {
          title: 'Mass of a round plate',
          prompt: 'A disk of radius 2 has density `x² + y²` at each point. The mass is `∬ (x² + y²) dA`. In polar this is `∫ from 0 to 2π ∫ from 0 to 2 of r³ dr dθ`. Find the mass.',
          answer: 25.13,
          tolerance: 0.05,
          accept: ['8π', '8pi'],
          hints: [
            'Inside: ∫ from 0 to 2 of r³ dr = r⁴/4 = 16/4 = 4.',
            'Outside: ∫ from 0 to 2π of 4 dθ = 8π.',
          ],
          solution: 'x² + y² = r², and dA = r dr dθ, so the integrand is r³. Inside: [r⁴/4] from 0 to 2 = 4. Outside: 4 · 2π = 8π ≈ 25.13.',
        },
      },
      { pause: 'Any questions? Polar is the first place a change of variables costs you an extra factor, so ask if the r still looks odd.' },
      { say: 'Sometimes one order of integration cannot be done by hand and the other is easy. The sketch tells you how to swap: sweep a horizontal strip instead.' },
      {
        say: 'A triple integral adds a third variable, and gives volume if the integrand is 1. You peel it one variable at a time, inside out.',
        board: {
          title: 'A triple integral',
          lines: [
            '∫ from 0 to 1 ∫ from 0 to 2 ∫ from 0 to 3 of xyz dz dy dx',
            'z: [z²/2] = 9/2 · xy',
            'y: (9/2)x · [y²/2] = 9x',
            'x: ∫ from 0 to 1 of 9x dx = 9/2',
          ],
        },
      },
      {
        check: {
          ask: 'A can has radius 3 and height 5. Which integral gives its volume, in cylindrical coordinates?',
          replies: ['∫∫∫ dz dr dθ with limits 0..5, 0..3, 0..2π', '∫∫∫ r dz dr dθ with limits 0..5, 0..3, 0..2π', '∫∫∫ r² dz dr dθ with limits 0..5, 0..3, 0..2π'],
          right: 1,
          why: 'Cylindrical volume has dV = r dz dr dθ. The result: 5 · 9/2 · 2π = 45π, which is π r² h = π(9)(5). Without the r the answer would be 30π.',
        },
      },
      {
        say: 'For a ball, spherical coordinates win: distance ρ, and two angles. The tiny volume is ρ² sin φ dρ dφ dθ. Check it gives the volume of a ball.',
        board: {
          title: 'Spherical coordinates',
          lines: [
            'dV = ρ² sin φ dρ dφ dθ',
            'φ is the angle down from the +z axis, θ is around it',
            'φ from 0 to π,  θ from 0 to 2π,  ρ from 0 to R',
            '∫ρ² dρ = R³/3,  ∫sin φ dφ = 2,  ∫dθ = 2π',
            'Volume = (R³/3)(2)(2π) = 4πR³/3  ✓',
          ],
        },
      },
      {
        solve: {
          title: 'A double integral over a triangle',
          prompt: 'Find `∬ (x + 2y) dA` over the triangle with 0 ≤ y ≤ x and 0 ≤ x ≤ 1, as a decimal to three places.',
          answer: 0.667,
          tolerance: 0.002,
          accept: ['2/3'],
          hints: [
            'Inside: ∫ from 0 to x of (x + 2y) dy = x·x + x² = 2x².',
            'Outside: ∫ from 0 to 1 of 2x² dx = 2/3.',
          ],
          solution: 'The strip at x runs from y = 0 to y = x. Inside: [xy + y²] from 0 to x = x² + x² = 2x². Outside: ∫ from 0 to 1 of 2x² dx = 2/3 ≈ 0.667.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you choose between rectangular, polar and spherical coordinates?',
          example: 'Box-shaped regions use x, y, z. A disk or a cylinder uses polar or cylindrical, with the extra r. A ball uses spherical, with ρ² sin φ.',
        },
      },
      { say: 'Next, the grand finale: vector fields, and three theorems that turn an integral over a boundary into one over the inside.' },
    ],
    recap: [
      'A double integral is two single integrals, inside first. For a curved region, the inner limits are functions of the outer variable. Sketch first.',
      'Polar: dA = r dr dθ. Cylindrical: dV = r dz dr dθ. Spherical: dV = ρ² sin φ dρ dφ dθ. Forgetting the extra factor is the usual slip.',
      'With integrand 1 the integral gives area or volume. With a density it gives mass.',
    ],
    words: [
      { term: 'double integral', means: 'a sum of values over a region in the plane: ∬ f dA' },
      { term: 'iterated integral', means: 'a multiple integral done one variable at a time, inside first' },
      { term: 'Fubini’s theorem', means: 'on a rectangle, the order of integration does not matter' },
      { term: 'polar coordinates', means: 'a point as distance r and angle θ; dA = r dr dθ' },
      { term: 'cylindrical coordinates', means: 'polar in the plane plus z; dV = r dz dr dθ' },
      { term: 'spherical coordinates', means: 'ρ, φ, θ; dV = ρ² sin φ dρ dφ dθ' },
    ],
    homework: {
      deed: 'Set up and evaluate three multiple integrals on paper',
      how: 'On paper, compute: the integral of x + y over the square 0 ≤ x, y ≤ 1; the area of the region between y = x and y = x² using a double integral; and the mass of a disk of radius 1 with density r. Check numbers with wolframalpha.com.',
      link: 'https://www.khanacademy.org/math/multivariable-calculus/integrating-multivariable-functions',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math203-4',
    title: 'Vector fields and the theorems of Green and Stokes',
    minutes: 14,
    goals: [
      'Describe a vector field and compute a line integral along a curve',
      'Test whether a field is conservative and use a potential function',
      'State and use Green’s theorem and the divergence theorem, and know what Stokes’ theorem says',
    ],
    steps: [
      {
        say: 'Think of a river: at every point the water has a speed and a direction. That is a vector field. Today we measure what it does along a path.',
        board: {
          title: 'Vector Fields and the Big Theorems',
          lines: [
            'Vector field: a vector at every point',
            'Line integral: total push along a path',
            'Conservative fields have a potential',
            'Green, Stokes, divergence: boundary equals inside',
          ],
        },
      },
      { say: 'In the plane, a field is F = (P, Q): two functions, an arrow at every point. In space it is (P, Q, R). The vector arrows on the model shelf are one.' },
      {
        say: 'A line integral adds up how much the field pushes along a path. Walk the path, and at each step dot the field with your direction of travel.',
        board: {
          title: 'Line integral',
          lines: [
            '∫ F · dr = ∫ F(r(t)) · r′(t) dt',
            'F = (−y, x),  circle r(t) = (cos t, sin t), 0 ≤ t ≤ 2π',
            'F · r′ = (−sin t)(−sin t) + (cos t)(cos t) = 1',
            '∫ from 0 to 2π of 1 dt = 2π',
          ],
        },
      },
      { say: 'The field F = (−y, x) swirls counterclockwise around the origin. Walking with it all the way around, the push never stops. It adds up to 2π.' },
      {
        check: {
          ask: 'A field F = (−y, x) acts along a straight path going directly away from the origin. What is F · dr there?',
          replies: ['Positive', 'Negative', 'Zero', 'It depends on how long the path is'],
          right: 2,
          why: 'At (x, y) the field is (−y, x), and the path direction is (x, y). The dot product is −xy + xy = 0. The swirl is sideways, so it does nothing along a radial path.',
        },
      },
      {
        say: 'Some fields are special. If F is the gradient of a function f, its potential, only the endpoints matter: a Fundamental Theorem for paths.',
        board: {
          title: 'Conservative fields',
          lines: [
            'If F = ∇f, then ∫ F · dr = f(B) − f(A)',
            'F = (y, x) = ∇(xy).  From (0,0) to (2,3):',
            'f(2, 3) − f(0, 0) = 6',
            'Test in 2D: Q_x = P_y  (on a region with no holes)',
          ],
        },
      },
      {
        lab: {
          title: 'The paddle wheel in a moving field',
          at: 2,
          intro: 'Go to the model shelf, to the vector arrows. I mounted a small paddle wheel you can slide into the field to feel its spin.',
          steps: [
            { do: 'Set the wheel in the swirl F = (−y, x)', see: 'The arrows run counterclockwise. The wheel turns counterclockwise, hard, wherever you set it.' },
            { do: 'Set it in the uniform flow F = (1, 0)', see: 'Every arrow is the same. The wheel is carried along but does not spin: the push on both sides is equal.' },
            { do: 'Set it in the shear F = (y, 0)', ask: 'The upper paddle gets pushed right harder than the lower. Which way does the wheel turn?', replies: ['Counterclockwise', 'Clockwise', 'It does not turn'], right: 1, why: 'The top is pushed right faster than the bottom, which turns the wheel clockwise. The 2D curl Q_x − P_y = 0 − 1 = −1 is negative: clockwise.' },
            { do: 'Compare with the swirl: curl = Q_x − P_y', see: 'For (−y, x): Q_x − P_y = 1 − (−1) = 2, positive, counterclockwise. The paddle wheel is the picture of the curl.' },
          ],
          record: 'In your own words: what does the curl of a field measure, and how would you see it?',
          after: 'Curl is spin at a point. A positive number means counterclockwise.',
        },
      },
      { say: 'In a conservative field, the integral around any closed loop is zero. Gravity is one: climb a hill and come back, and its net work is zero.' },
      {
        check: {
          ask: 'Which field is conservative?',
          replies: ['(−y, x)', '(y, −x)', '(xy, xy)', '(2xy, x²)'],
          right: 3,
          why: 'For (P, Q) = (2xy, x²): Q_x = 2x and P_y = 2x, equal, so it is conservative, with potential f = x²y. The others fail: the first two have Q_x − P_y = 2 and −2.',
        },
      },
      { pause: 'Any questions? The idea to hold on to is that a conservative field has no swirl: its curl is zero.' },
      {
        say: 'Green’s theorem links the two. The push around a closed loop equals the total swirl inside it. A hard boundary integral becomes an area integral.',
        board: {
          title: 'Green’s theorem',
          lines: [
            '∮ P dx + Q dy = ∬ (Q_x − P_y) dA',
            'The loop goes counterclockwise around region R',
            'F = (−y, x):  Q_x − P_y = 2',
            '∮ = ∬ 2 dA = 2 · area.  Unit circle: 2π ✓',
          ],
        },
      },
      { say: 'The symbol ∮ just means an integral around a closed loop. The little circle on ∯ means a closed surface, like a sphere or a cube.' },
      { say: 'Direction matters. Counterclockwise is positive. Go around the other way and the line integral changes sign.' },
      {
        solve: {
          title: 'Circulation around a disk',
          prompt: 'Use Green’s theorem. F = (−y, x), and C is the circle of radius 2, counterclockwise. Find the line integral around C, as a decimal.',
          answer: 25.13,
          tolerance: 0.05,
          accept: ['8π', '8pi'],
          hints: [
            'Q_x − P_y = 1 − (−1) = 2, so the integral is 2 times the area of the disk.',
            'The area is π · 2² = 4π, so the answer is 2 · 4π.',
          ],
          solution: 'Q_x − P_y = 2. By Green, ∮ = ∬ 2 dA = 2 · (area of the disk) = 2 · π · 4 = 8π ≈ 25.13.',
          after: 'Check it by the line integral: on a circle of radius 2 the push is 2 all the way round, a length of 4π, giving 8π.',
        },
      },
      {
        say: 'In space there are two more quantities. Divergence says whether a field spreads out, like a fountain, or pulls in, like a drain. Curl is the spin.',
        board: {
          title: 'Divergence and curl',
          lines: [
            'div F = P_x + Q_y + R_z   (a number)',
            'curl F = (R_y − Q_z,  P_z − R_x,  Q_x − P_y)',
            'F = (x, y, z):  div F = 3',
            'F = (−y, x, 0):  curl F = (0, 0, 2)',
          ],
        },
      },
      {
        check: {
          ask: 'What is div F at (1, 2, 3) for F = (x², y², z²)?',
          replies: ['6', '12', '14', '(2, 4, 6)'],
          right: 1,
          why: 'div F = 2x + 2y + 2z. At (1, 2, 3) that is 2 + 4 + 6 = 12. The vector (2, 4, 6) is the derivatives left unadded, and 14 is 1 + 4 + 9, which skips the derivative.',
        },
      },
      {
        say: 'Two theorems carry it into space. Stokes: a loop’s push equals the curl through its surface. Divergence: outward flux equals the divergence inside.',
        board: {
          title: 'Stokes and the divergence theorem',
          lines: [
            'Stokes: ∮ F · dr = ∬ (curl F) · n dS',
            'Divergence: ∯ F · n dS = ∭ div F dV',
            'Green’s theorem is Stokes’ theorem in a flat plane',
            'Maxwell’s equations are built from div and curl',
          ],
        },
      },
      { say: 'Stokes needs a surface whose edge is the loop. Point your right thumb along the normal n, and your fingers curl the way the loop must run.' },
      {
        solve: {
          title: 'Flux out of a cube',
          prompt: 'F = (x, y, z). Find the flux out through the surface of the cube 0 ≤ x, y, z ≤ 1, using the divergence theorem.',
          answer: 3,
          hints: [
            'div F = 1 + 1 + 1 = 3, at every point.',
            'Flux = ∭ 3 dV = 3 times the volume of the cube, which is 1.',
          ],
          solution: 'div F = 3 everywhere, so the flux is ∭ 3 dV = 3 · 1 = 3. Check by faces: on x = 1, F · n = x = 1, area 1, giving 1; the same on y = 1 and z = 1; the three faces at 0 give 0. Total 3.',
          after: 'A hard surface integral became one line. That is the power of the theorem.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the curl and the divergence of a field measure.',
          look: ['spin', 'rotation', 'spreads', 'source', 'sink', 'flow', 'paddle'],
          model: 'Curl measures how much a field spins around a point, like a paddle wheel in water. Divergence measures how much it spreads out from a point, like a source (positive) or a drain (negative).',
        },
      },
      { say: 'You have seen the arc: limits, derivatives and integrals, in many variables. Linear algebra is the language for handling them all at once.' },
    ],
    recap: [
      'A line integral ∫F·dr adds up the push of a field along a path. If F = ∇f, it equals f(end) − f(start).',
      'In 2D, on a region with no holes, a field is conservative when Q_x = P_y. Green’s theorem: ∮P dx + Q dy = ∬(Q_x − P_y) dA, counterclockwise.',
      'Divergence is how much a field spreads out; curl is its spin. Stokes: loop = curl through the surface. Divergence theorem: outward flux = ∭ div F dV.',
    ],
    words: [
      { term: 'vector field', means: 'a vector assigned to every point in the plane or space' },
      { term: 'line integral', means: 'the integral of a field along a curve: ∫ F · dr' },
      { term: 'conservative field', means: 'a field that is the gradient of a potential; path-independent' },
      { term: 'curl', means: 'a measure of a field’s spin at a point' },
      { term: 'divergence', means: 'a measure of how much a field spreads out from a point' },
      { term: 'flux', means: 'the amount of a field passing through a surface' },
      { term: 'Green’s theorem', means: 'a loop integral in the plane equals the integral of Q_x − P_y over the inside' },
    ],
    homework: {
      deed: 'Test three fields for curl and divergence and say what each does',
      how: 'On paper, for F = (x, y), F = (−y, x) and F = (y, y), compute the 2D curl Q_x − P_y and the divergence P_x + Q_y. Sketch each field with a few arrows and say whether a paddle wheel would spin or a leaf would drift apart.',
      link: 'https://www.khanacademy.org/math/multivariable-calculus/greens-theorem-and-stokes-theorem',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which vector is perpendicular to (1, 2, −1)?',
    replies: ['(3, 0, 3)', '(1, 1, 1)', '(2, 1, 0)', '(1, 2, 1)'],
    right: 0,
    why: 'Perpendicular means the dot product is 0. (1, 2, −1) · (3, 0, 3) = 3 + 0 − 3 = 0. The others give 2, 4 and 4.',
  },
  {
    ask: 'A plane has normal vector (2, 1, −1) and passes through (1, 1, 2). Which is its equation?',
    replies: ['2x + y + z = 5', '2x + y − z = 5', 'x + y + 2z = 1', '2x + y − z = 1'],
    right: 3,
    why: 'n · (r − r₀) = 0 gives 2(x − 1) + (y − 1) − (z − 2) = 0, so 2x + y − z = 1. Check the point: 2 + 1 − 2 = 1.',
  },
  {
    ask: 'For f(x, y) = x²y³, what is f_y at (1, 2)?',
    replies: ['16', '12', '8', '6'],
    right: 1,
    why: 'f_y = 3x²y², and at (1, 2) that is 3 · 1 · 4 = 12. The 16 is f_x = 2xy³, the other partial.',
  },
  {
    ask: 'At a point ∇f = (5, 12). How fast does f increase in its fastest direction?',
    replies: ['17', '60', '13', '7'],
    right: 2,
    why: 'The fastest rate is the length of the gradient: √(25 + 144) = 13, in the direction of ∇f itself.',
  },
  {
    ask: 'f(x, y) = x² − 4x + y² + 6y has a critical point at (2, −3). What is it?',
    replies: ['A saddle point', 'A local maximum', 'Not a critical point', 'A local minimum'],
    right: 3,
    why: 'fₓ = 2x − 4 and f_y = 2y + 6 vanish at (2, −3). D = 2 · 2 − 0 = 4 > 0 and fₓₓ = 2 > 0, so it is a local minimum.',
  },
  {
    ask: 'Evaluate the double integral ∫ from 0 to 3 ∫ from 0 to 2 of xy dx dy.',
    replies: ['3', '6', '9', '18'],
    right: 2,
    why: 'Inside: ∫ xy dx from 0 to 2 = 2y. Outside: ∫ 2y dy from 0 to 3 = 9. Because the integrand is a product, it is also (∫x dx)(∫y dy) = 2 · 9/2.',
  },
  {
    ask: 'What is ∬ dA over the upper half of the disk x² + y² ≤ 9?',
    replies: ['9π', '3π', '9π/2', '6π'],
    right: 2,
    why: 'In polar, ∫ from 0 to π ∫ from 0 to 3 of r dr dθ = π · 9/2 = 9π/2, half the disk’s area of 9π. Leaving out the r gives 3π.',
  },
  {
    ask: 'Which field is conservative?',
    replies: ['(3x²y, x³)', '(−y, x)', '(y, −x)', '(x²y, y)'],
    right: 0,
    why: 'For (3x²y, x³): Q_x = 3x² and P_y = 3x², so Q_x = P_y. It is ∇(x³y). The others fail the test: Q_x − P_y is 2, −2 and −x².',
  },
  {
    ask: 'F = (−y, x). What is ∮ F · dr around the boundary of a square of side 2, counterclockwise?',
    replies: ['4', '2', '16', '8'],
    right: 3,
    why: 'By Green, ∮ = ∬ (Q_x − P_y) dA = ∬ 2 dA = 2 · area = 2 · 4 = 8.',
  },
  {
    ask: 'Using the divergence theorem, what is the outward flux of F = (x, y, z) through a sphere of radius 2?',
    replies: ['16π', '32π', '8π', '4π'],
    right: 1,
    why: 'div F = 3, so the flux is 3 times the ball’s volume: 3 · (4/3)π(2)³ = 4π · 8 = 32π.',
  },
];
