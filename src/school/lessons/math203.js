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

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math203-5',
    title: 'Harder partials: the chain rule and implicit slopes',
    minutes: 12,
    goals: [
      'Use the multivariable chain rule when x and y both depend on t',
      'Find a slope dy/dx from an equation that is not solved for y',
      'Estimate a small change in f with the partials, and check it with a number',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we sharpen them and add two new ones. First: what if x and y are themselves moving, say along a path in time?',
        board: {
          title: 'Harder Partials',
          lines: [
            'Path: x(t), y(t).  Height: z = f(x, y)',
            'dz/dt = fₓ · dx/dt + f_y · dy/dt',
            'Implicit slope: dy/dx = −Fₓ / F_y',
            'Always test a formula with one real number',
          ],
        },
      },
      { say: 'Picture a hiker on a hill. Her height depends on where she stands, and where she stands depends on the clock. The chain rule links the two.' },
      {
        say: 'Here is one worked case. The surface is z = x²y. The path is x = t², y = 3t. We want dz/dt at t = 1.',
        board: {
          title: 'Chain rule, worked',
          lines: [
            'z = x²y,   x = t²,   y = 3t',
            'fₓ = 2xy,  f_y = x²,   dx/dt = 2t,  dy/dt = 3',
            'dz/dt = 2xy(2t) + x²(3)',
            't = 1: x = 1, y = 3  →  6(2) + 1(3) = 15',
          ],
        },
      },
      { say: 'Now check it the slow way. Substitute first: z = (t²)²(3t) = 3t⁵. Then dz/dt = 15t⁴, and at t = 1 that is 15. Both routes agree.' },
      { say: 'Read the formula aloud: the change in z is the slope east times how fast x moves, plus the slope north times how fast y moves.' },
      {
        check: {
          ask: 'w = x² + y², with x = cos t and y = sin t. What is dw/dt?',
          replies: ['0', '2', '2cos t + 2sin t', '−1'],
          right: 0,
          why: 'dw/dt = 2x(−sin t) + 2y(cos t) = −2 cos t sin t + 2 sin t cos t = 0. Of course: w = cos²t + sin²t = 1 never changes.',
        },
      },
      { say: 'In practice you often have data, not a formula for x(t). Then the same rule says: fₓ times the rate of x, plus f_y times the rate of y.' },
      { say: 'The most common slip is leaving out the inner derivative, dx/dt. The second is plugging in t = 1 too early, before the formula is written out.' },
      {
        say: 'Next, a curve that is not solved for y, like x² + xy + y² = 7. The point (2, 1) is on it: 4 + 2 + 1 = 7. What is the slope there?',
        board: {
          title: 'Implicit slope',
          lines: [
            'F(x, y) = x² + xy + y² − 7 = 0',
            'Fₓ = 2x + y = 5,    F_y = x + 2y = 4  at (2, 1)',
            'dy/dx = −Fₓ / F_y = −5/4',
            'The gradient of F is perpendicular to the curve',
          ],
        },
      },
      { say: 'Gas laws are like this. Pressure, volume and temperature are tied by an equation, not given as a formula for one of them.' },
      { say: 'Why does that work? The curve is a level curve of F. Along it F does not change, so dF = Fₓdx + F_ydy = 0. Solve that for dy/dx.' },
      {
        check: {
          ask: 'The circle x² + y² = 25 passes through (3, 4). What is dy/dx there?',
          replies: ['3/4', '−3/4', '−4/3', '4/3'],
          right: 1,
          why: 'F = x² + y² − 25, so Fₓ = 2x = 6 and F_y = 2y = 8. Then dy/dx = −6/8 = −3/4. Sanity check: on the upper right of a circle the slope is negative.',
        },
      },
      {
        say: 'Third use: small changes. Near a point, Δf is about fₓ·Δx + f_y·Δy. Engineers use this to ask how much an error in a measurement spreads.',
        board: {
          title: 'Estimating a small change',
          lines: [
            'f = √(x² + y²) at (3, 4):  f = 5',
            'fₓ = x/f = 3/5,    f_y = y/f = 4/5',
            'f(3.1, 3.9) ≈ 5 + 0.6(0.1) + 0.8(−0.1) = 4.98',
            'Exact: √24.82 = 4.9820…   Close.',
          ],
        },
      },
      { say: 'That is how error spreads. A small mistake in x or y shows up in f, weighted by the partials. A big partial means f is touchy about that input.' },
      {
        check: {
          ask: 'f = xy at (10, 5). Estimate f(10.2, 5.1) − f(10, 5) with the partials.',
          replies: ['2', '1', '0.3', '3'],
          right: 0,
          why: 'fₓ = y = 5 and f_y = x = 10. Δf ≈ 5(0.2) + 10(0.1) = 1 + 1 = 2. The exact change is 52.02 − 50 = 2.02.',
        },
      },
      { say: 'Three tools, one habit: write the general formula first, plug in the point last, and check with a second method when one is easy.' },
      { pause: 'Questions? If the chain rule feels slippery, write the formula first, with blanks, and fill each blank on its own line.' },
      {
        solve: {
          title: 'Chain rule at a point',
          prompt: 'Let `z = x y²`, with `x = 2t` and `y = t²`. Find dz/dt at t = 2.',
          answer: 160,
          hints: [
            'dz/dt = y²(dx/dt) + 2xy(dy/dt). Here dx/dt = 2 and dy/dt = 2t.',
            'At t = 2: x = 4, y = 4, dy/dt = 4. So 16·2 + 2·4·4·4.',
          ],
          solution: 'dz/dt = y²·2 + 2xy·2t. At t = 2: 16·2 + 2·4·4·4 = 32 + 128 = 160. Check: z = 2t·t⁴ = 2t⁵, and 10t⁴ at t = 2 is 160.',
        },
      },
      {
        solve: {
          title: 'An implicit slope',
          prompt: 'The curve `x²y + y³ = 10` passes through (1, 2). Find dy/dx there as a decimal, to four places.',
          answer: -0.3077,
          tolerance: 0.001,
          hints: [
            'F = x²y + y³ − 10. Then Fₓ = 2xy and F_y = x² + 3y².',
            'At (1, 2): Fₓ = 4 and F_y = 1 + 12 = 13.',
          ],
          solution: 'Fₓ = 2xy = 4 and F_y = x² + 3y² = 13 at (1, 2). dy/dx = −Fₓ/F_y = −4/13 ≈ −0.3077.',
        },
      },
      {
        solve: {
          title: 'A small change',
          prompt: 'For `f(x, y) = x²y³`, use the partials at (2, 1) to estimate f(2.05, 0.98). Give a decimal.',
          answer: 3.96,
          tolerance: 0.01,
          hints: [
            'f(2, 1) = 4. fₓ = 2xy³ = 4 and f_y = 3x²y² = 12.',
            'Δx = 0.05 and Δy = −0.02. So 4 + 4(0.05) + 12(−0.02).',
          ],
          solution: 'f(2, 1) = 4. fₓ = 4 and f_y = 12. The estimate is 4 + 0.2 − 0.24 = 3.96. (The exact value is about 3.956.)',
          after: 'That is how a lab writes “plus or minus” on a result that depends on two measurements.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you use the chain rule, and when would you use the implicit slope formula?',
          example: 'Chain rule when x and y both move along a path. Implicit slope when the curve is given as F(x, y) = 0 and not solved for y.',
        },
      },
    ],
    recap: [
      'Chain rule: dz/dt = fₓ·dx/dt + f_y·dy/dt. Write it out first, then plug in the point. Check by substituting before differentiating.',
      'For a curve F(x, y) = 0, the slope is dy/dx = −Fₓ / F_y, because the gradient of F is perpendicular to the curve.',
      'For small steps, Δf ≈ fₓΔx + f_yΔy. Test an estimate against an exact value when you can.',
    ],
    words: [
      { term: 'chain rule', means: 'how a quantity changes when its inputs change along a path' },
      { term: 'implicit', means: 'a curve given by an equation F(x, y) = 0, not solved for y' },
      { term: 'linear approximation', means: 'estimating a small change from the partial derivatives' },
      { term: 'level curve', means: 'the points where f has one fixed value' },
    ],
    homework: {
      deed: 'Check the chain rule on one example, by hand and in a spreadsheet',
      how: '1. Pick z = x²y with x = t² and y = 3t (or make up your own). 2. Work out dz/dt at t = 1 with the chain rule. 3. In a spreadsheet, compute z at t = 1 and t = 1.001 and divide the change by 0.001. 4. Write both numbers and one sentence on how close they are.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math203-6',
    title: 'Optimizing under a constraint: Lagrange multipliers',
    minutes: 13,
    goals: [
      'Set up and solve a constrained optimization with a Lagrange multiplier',
      'Say why the gradients must be parallel at a constrained best point',
      'Decide when a best value sits on the boundary and not inside',
    ],
    steps: [
      {
        say: 'Real choices come with limits: a fixed budget, a fixed length of fence. Today we find the best value of a function while staying on a curve.',
        board: {
          title: 'Optimizing Under a Constraint',
          lines: [
            'Best f(x, y) while g(x, y) = c',
            'Candidates satisfy  ∇f = λ ∇g',
            'and the constraint  g = c',
            'Compare the candidates; the best one wins',
          ],
        },
      },
      { say: 'Start with a small case. Two numbers add to 10. Make their product xy as large as you can. You may guess 5 and 5. Let us prove it.' },
      {
        say: 'Here is the method. At the best point, the level curve of f just touches the constraint. They share a tangent, so their gradients point the same way.',
        board: {
          title: 'Max of xy with x + y = 10',
          lines: [
            'f = xy,   g = x + y = 10',
            '∇f = (y, x),   ∇g = (1, 1)',
            'y = λ,  x = λ   so  x = y',
            'x + y = 10  gives  x = y = 5,   f = 25',
          ],
        },
      },
      {
        lab: {
          title: 'A level curve that just touches',
          at: 1,
          intro: 'Come to the chalk wall. I have drawn the line x + y = 10 and a family of curves xy = c. Watch what happens as c grows.',
          steps: [
            { do: 'Draw the curve xy = 9', see: 'It is a hyperbola in the first quadrant. It crosses the line x + y = 10 in two places, near (1, 9) and (9, 1).' },
            { do: 'Draw xy = 16, then xy = 24', see: 'The crossing points slide toward each other along the line, closer and closer to the middle.' },
            { do: 'Draw xy = 25', see: 'The curve touches the line at one point only, (5, 5), without crossing. This is the largest value of xy the line allows.' },
            { do: 'Compare the slopes at the touch', ask: 'At (5, 5) the curve and the line are tangent. What does that say about ∇f and ∇g?', replies: ['They are perpendicular', 'They are parallel', 'They are equal in length'], right: 1, why: 'Both gradients are perpendicular to the same tangent line, so they point along one line: ∇f = λ∇g for some number λ.' },
          ],
          record: 'In your own words: why does the best point on a constraint have parallel gradients?',
          after: 'Past c = 25 the curve no longer meets the line at all. That is the whole idea of Lagrange multipliers.',
        },
      },
      { say: 'Notice what the lab showed. The best point is not where f is biggest overall. It is the biggest f the constraint allows.' },
      {
        check: {
          ask: 'To maximize f = x + 2y on x² + y² = 5, you set ∇f = λ∇g. Which pair of candidate points results?',
          replies: ['(1, 2) and (−1, −2)', '(1, 2) only', '(2, 1) and (−2, −1)', '(√5, 0) and (0, √5)'],
          right: 0,
          why: '(1, 2) = λ(2x, 2y) gives y = 2x. Then x² + 4x² = 5, so x = ±1. The candidates are (1, 2) and (−1, −2). The first gives f = 5, the second −5.',
        },
      },
      { say: 'So the method has a rhythm: two equations from the gradients, one from the constraint, then solve for x, y and λ together.' },
      { say: 'Notice the method hands you candidates, not the answer. Always plug every candidate back into f and compare. One is the maximum, another the minimum.' },
      {
        say: 'A second case with geometry. Which point on the line x + 2y = 10 is closest to the origin? Minimize the squared distance x² + y².',
        board: {
          title: 'Closest point on a line',
          lines: [
            'f = x² + y²,   g = x + 2y = 10',
            '(2x, 2y) = λ(1, 2)  →  x = λ/2,  y = λ',
            'λ/2 + 2λ = 10  →  λ = 4',
            '(x, y) = (2, 4),   f = 20,   distance √20 ≈ 4.47',
          ],
        },
      },
      { say: 'A check you can always do: the distance from the origin to the line ax + by = c is c over √(a² + b²). Here 10/√5 = √20. It matches.' },
      { say: 'The multiplier λ has a meaning too. It tells how fast the best value changes if you relax the constraint a little: the value of one more dollar.' },
      {
        check: {
          ask: 'A student maximizes f = xy on x + y = 10 by setting fₓ = 0 and f_y = 0. What goes wrong?',
          replies: ['She finds (0, 0), which breaks the constraint', 'Nothing; that is the right method', 'She finds a minimum by mistake', 'She gets x = y = 5'],
          right: 0,
          why: 'fₓ = y = 0 and f_y = x = 0 give (0, 0), where x + y is 0, not 10. An ordinary critical point ignores the constraint. You need ∇f = λ∇g.',
        },
      },
      { say: 'Sometimes the limit is an inequality, like staying inside a region. Then the best point is either inside it or on its edge.' },
      {
        say: 'One more trap. Maximize f = x + y over the whole disk x² + y² ≤ 2. Inside the disk, ∇f = (1, 1) is never zero. So nothing inside can be the best.',
        board: {
          title: 'Extremes on a closed region',
          lines: [
            'f = x + y on  x² + y² ≤ 2',
            'No critical point inside:  ∇f = (1, 1) ≠ 0',
            'So look on the boundary  x² + y² = 2',
            '(1, 1) = λ(2x, 2y)  →  x = y = ±1',
            'Max 2 at (1, 1);  min −2 at (−1, −1)',
          ],
        },
      },
      { say: 'For a closed region: check the critical points inside, find the best points on the boundary, then compare every value.' },
      { say: 'In industry this is everywhere: get the most output from a fixed budget, or the least material for a part under a size limit.' },
      { pause: 'Any questions? Pay attention to the last step: the answer is always the largest or smallest among the candidates, never just the first one you find.' },
      {
        solve: {
          title: 'The biggest box',
          prompt: 'Three positive numbers add to 12. What is the largest possible product `x y z`?',
          answer: 64,
          hints: [
            '∇f = (yz, xz, xy) = λ(1, 1, 1). So yz = xz = xy.',
            'That forces x = y = z. With x + y + z = 12, each is 4.',
          ],
          solution: 'yz = xz = xy = λ with positive numbers means x = y = z. Then 3x = 12, so x = 4 and the product is 4·4·4 = 64.',
        },
      },
      {
        solve: {
          title: 'Closest point, again',
          prompt: 'Find the smallest value of `x² + y²` on the line `x + 2y = 10`. (The setup is on the board; do it again from scratch.)',
          answer: 20,
          hints: [
            '(2x, 2y) = λ(1, 2). So x = λ/2 and y = λ.',
            'Put those into x + 2y = 10 to find λ, then x and y.',
          ],
          solution: 'x = λ/2 and y = λ. λ/2 + 2λ = 10 gives λ = 4, so (x, y) = (2, 4) and x² + y² = 4 + 16 = 20.',
        },
      },
      {
        solve: {
          title: 'The best steer',
          prompt: 'Find the largest value of `3x + 4y` on the circle `x² + y² = 25`.',
          answer: 25,
          hints: [
            '(3, 4) = λ(2x, 2y). So x = 3/(2λ) and y = 2/λ.',
            'Put those into x² + y² = 25. You get λ = 1/2, so x = 3 and y = 4.',
          ],
          solution: 'x = 3/(2λ) and y = 2/λ. Then (9/4 + 4)/λ² = 25, so λ² = 1/4. Taking λ = 1/2 gives (3, 4) and 3(3) + 4(4) = 25. (λ = −1/2 gives the minimum, −25.)',
          after: 'Cauchy–Schwarz gives the same: the most 3x + 4y can be on that circle is 5 · 5.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find the best value of f on a curve g = c, and how you know which candidate wins.',
          look: ['gradient', 'parallel', 'constraint', 'compare'],
          model: 'Set the gradient of f equal to λ times the gradient of g and also keep g = c. That gives candidate points, where the level curve of f just touches the constraint. Plug each candidate into f and compare: the largest is the maximum and the smallest is the minimum.',
        },
      },
    ],
    recap: [
      'To optimize f on g = c, solve ∇f = λ∇g together with g = c. The gradients are parallel where the level curve of f just touches the constraint.',
      'The method gives candidates. Put every one into f and compare; an ordinary critical point (∇f = 0) ignores the constraint.',
      'On a closed region, check the inside critical points and the boundary, then compare all of the values.',
    ],
    words: [
      { term: 'constraint', means: 'a condition the variables must satisfy, like x + y = 10' },
      { term: 'Lagrange multiplier', means: 'the number λ in ∇f = λ∇g' },
      { term: 'candidate', means: 'a point that satisfies the equations and may be the best' },
      { term: 'boundary', means: 'the edge of a region, where a best value may hide' },
    ],
    homework: {
      deed: 'Find the cheapest box shape for a fixed volume, and test it on a real box',
      how: '1. Find a box at home (a cereal box or a shoebox). 2. Measure its length, width and height in centimeters, and work out the volume and the surface area. 3. A cube of the same volume has side equal to the cube root of the volume. Find its surface area. 4. Write down how much less material the cube uses, as a percent. Safe, with a ruler only.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math203-7',
    title: 'Setting up integrals without mistakes',
    minutes: 13,
    goals: [
      'Sketch a region and read its limits of integration from the sketch',
      'Swap the order of integration when one order will not work',
      'Pick polar, cylindrical or spherical coordinates, and check an answer with a simple case',
    ],
    steps: [
      {
        say: 'Doing the integral is usually easy. Setting it up is where the marks are lost. Today is about setting up, and about checking, before you integrate.',
        board: {
          title: 'Setting Up Integrals',
          lines: [
            '1. Sketch the region. Always.',
            '2. Choose coordinates that match its shape',
            '3. Outer limits are numbers; inner limits may vary',
            '4. Check: put f = 1 and see if you get area or volume',
          ],
        },
      },
      { say: 'Step one is a sketch. A rough picture shows which curve is on top and where the region starts and ends. Never set limits from the formula alone.' },
      { say: 'A rectangle is easy: all four limits are numbers. Curved regions are where the sketch earns its keep.' },
      {
        say: 'Here is a classic. We want the integral of e^(y²) over 0 ≤ x ≤ y ≤ 1. Done with dy first, it cannot be integrated in closed form. Swap the order.',
        board: {
          title: 'Swapping the order',
          lines: [
            '∫₀¹ ∫ₓ¹ e^(y²) dy dx   (no formula for the inside)',
            'Region: 0 ≤ x ≤ y ≤ 1  (a triangle)',
            '= ∫₀¹ ∫₀^y e^(y²) dx dy = ∫₀¹ y e^(y²) dy',
            '= [e^(y²)/2]₀¹ = (e − 1)/2 ≈ 0.859',
          ],
        },
      },
      {
        check: {
          ask: 'The region is 0 ≤ x ≤ 1, x ≤ y ≤ 1, written as dy dx. Which is the same region written as dx dy?',
          replies: ['y from 0 to 1, x from 0 to y', 'y from 0 to 1, x from y to 1', 'y from 0 to 1, x from 0 to 1', 'x from 0 to y, y from 0 to 1'],
          right: 0,
          why: 'The triangle has corners (0,0), (0,1) and (1,1). At each height y, x runs from the left edge x = 0 to the line x = y. The last reply has the variable limits on the outside, which is wrong.',
        },
      },
      { say: 'Rule for limits: the outermost limits are plain numbers. Only an inside limit may depend on a variable that is integrated further out.' },
      {
        say: 'Now coordinates. For a round region, rectangular limits get ugly. Let us find the volume under z = 4 − x² − y² over the disk x² + y² ≤ 4.',
        board: {
          title: 'Volume in cylindrical form',
          lines: [
            'x² + y² = r²,   dA = r dr dθ',
            'V = ∫₀^2π ∫₀² (4 − r²) r dr dθ',
            '= 2π [2r² − r⁴/4]₀² = 2π(8 − 4)',
            '= 8π ≈ 25.13',
          ],
        },
      },
      { say: 'The extra r is not decoration. A small patch far from the center is wider than one near it: its area is about r dr dθ.' },
      {
        check: {
          ask: 'A student finds the area of the unit disk as ∫₀^2π ∫₀¹ dr dθ and gets 2π. What went wrong?',
          replies: ['The area of a unit disk is 2π', 'She forgot the r in r dr dθ', 'The limits of θ should be 0 to π', 'She should integrate dθ first'],
          right: 1,
          why: 'In polar coordinates dA = r dr dθ. With the r, the inner integral is ∫₀¹ r dr = 1/2 and the area is π. The “f = 1” check caught it: the area of a unit disk is π.',
        },
      },
      { say: 'That f = 1 test is gold. If your set-up gives the wrong area or volume for f = 1, no amount of careful algebra will rescue it.' },
      { say: 'A triple integral adds one limit. Sketch the solid, find its floor and ceiling, then the shadow it casts on the xy-plane.' },
      {
        say: 'Three-dimensional bodies work the same way. A cone with its point at the origin and a flat top at z = 3 is easiest in cylindrical coordinates.',
        board: {
          title: 'Cone: r ≤ z ≤ 3',
          lines: [
            'Cone z = r, cut off by the plane z = 3',
            'V = ∫₀^2π ∫₀³ ∫ᵣ³ r dz dr dθ',
            '= 2π ∫₀³ r(3 − r) dr = 2π(27/2 − 9)',
            '= 9π.   Check: ⅓ π r² h = ⅓ π(9)(3) = 9π ✓',
          ],
        },
      },
      { say: 'Spherical coordinates: ρ is the distance from the origin, φ the angle down from the z-axis, θ the angle around it. The factor is ρ² sin φ.' },
      { say: 'Choosing coordinates: circles and cylinders, polar or cylindrical. Balls and cones from the center, spherical. Boxes, stay rectangular.' },
      {
        check: {
          ask: 'Which coordinates are the easiest choice for the volume of the ball x² + y² + z² ≤ 9?',
          replies: ['Rectangular', 'Cylindrical with the plane z = 0', 'Polar in the xy-plane only', 'Spherical'],
          right: 3,
          why: 'In spherical coordinates the ball is simply 0 ≤ ρ ≤ 3, 0 ≤ φ ≤ π and 0 ≤ θ ≤ 2π, and dV = ρ² sin φ dρ dφ dθ. Every limit is a number.',
        },
      },
      { say: 'A last habit: after you integrate, ask if the size is believable. A volume bigger than its box, or a negative area, means a mistake.' },
      { pause: 'Questions? If one of the three checks, the sketch, f = 1 or a size test, fails, go back to the set-up before you touch the algebra.' },
      {
        solve: {
          title: 'The integral that needs swapping',
          prompt: 'Find the integral of `e^(−y²)` over the triangle 0 ≤ x ≤ y ≤ 2. Swap the order first. Give a decimal to four places.',
          answer: 0.4908,
          tolerance: 0.001,
          hints: [
            'Write it as an integral over y from 0 to 2, with x from 0 to y.',
            'The inside integral gives y e^(−y²). Then ∫₀² y e^(−y²) dy = (1 − e^(−4))/2.',
          ],
          solution: '∫₀² ∫₀^y e^(−y²) dx dy = ∫₀² y e^(−y²) dy = [−e^(−y²)/2]₀² = (1 − e^(−4))/2 ≈ (1 − 0.0183)/2 ≈ 0.4908.',
        },
      },
      {
        solve: {
          title: 'Volume in cylindrical coordinates',
          prompt: 'Find the volume under `z = x² + y²` over the disk of radius 2 about the origin. Give a decimal.',
          answer: 25.13,
          tolerance: 0.02,
          hints: [
            'In polar form z = r², so V = ∫₀^2π ∫₀² r² · r dr dθ.',
            '∫₀² r³ dr = 4, then multiply by 2π.',
          ],
          solution: 'V = ∫₀^2π ∫₀² r³ dr dθ = 2π · (2⁴/4) = 2π · 4 = 8π ≈ 25.13.',
        },
      },
      {
        solve: {
          title: 'Half a ball',
          prompt: 'Use spherical coordinates to find the volume of the part of the ball of radius 3 with z ≥ 0. Give a decimal.',
          answer: 56.55,
          tolerance: 0.05,
          hints: [
            'Above z = 0 means φ from 0 to π/2. ρ goes 0 to 3 and θ goes 0 to 2π.',
            'V = (∫₀³ ρ² dρ)(∫₀^(π/2) sin φ dφ)(2π) = 9 · 1 · 2π.',
          ],
          solution: '∫₀³ ρ² dρ = 9, ∫₀^(π/2) sin φ dφ = 1, and θ gives 2π. So V = 18π ≈ 56.55. Check: half of (4/3)π(27) = 18π ✓.',
          after: 'You checked it against a formula you already knew. Do that every time you can.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step checklist for setting up a double or triple integral before you start.',
          example: '1. Sketch the region. 2. Pick coordinates that fit its shape and write the limits as numbers outside, variables inside. 3. Put f = 1 and see if I get the area or volume I expect.',
        },
      },
    ],
    recap: [
      'Sketch the region first. Outer limits are numbers; an inner limit may depend on a variable integrated further out.',
      'Swap the order when the inside integral has no formula. For round regions use polar, cylindrical or spherical, and keep the r or ρ² sin φ.',
      'Check a set-up with f = 1, which should give the area or volume, and ask whether the size of an answer is believable.',
    ],
    words: [
      { term: 'iterated integral', means: 'an integral done one variable at a time, inside to outside' },
      { term: 'limits of integration', means: 'the bounds that describe the region' },
      { term: 'Jacobian factor', means: 'the extra factor in dA or dV: r for polar, ρ² sin φ for spherical' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and sign' },
    ],
    homework: {
      deed: 'Measure a round object and check its area with a polar integral',
      how: '1. Find a plate, a pizza box or a clock. 2. Measure its radius with a ruler. 3. Write the polar integral for its area, with the r in r dr dθ, and evaluate it. 4. Compare to the number you get by the formula π r². Write down the integral and the two numbers.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math203-8',
    title: 'Line integrals, flux and checking with the theorems',
    minutes: 14,
    goals: [
      'Parametrize a path and compute the work done by a field along it',
      'Test whether a field is conservative and use that to check an answer',
      'Check a line integral or a flux with Green’s theorem or the divergence theorem',
    ],
    steps: [
      {
        say: 'You met the big theorems in unit one. Now we use them the way people do: to compute something, and then to check it a second way.',
        board: {
          title: 'Computing and Checking',
          lines: [
            'Work:  ∫ F · dr = ∫ F(r(t)) · r′(t) dt',
            'Conservative (2-D): Q_x = P_y',
            'Closed loop:  ∮ = ∬ (Q_x − P_y) dA',
            'Closed surface:  flux = ∭ div F dV',
          ],
        },
      },
      { say: 'A line integral adds up how much a field pushes along a path. In physics it is the work done. Step one is always the same: parametrize the path.' },
      {
        say: 'Take F = (x², y) and the path y = x from (0, 0) to (1, 1). Write the path as r(t) = (t, t), with t from 0 to 1. Then plug in.',
        board: {
          title: 'Work along y = x',
          lines: [
            'r(t) = (t, t),  r′(t) = (1, 1),  0 ≤ t ≤ 1',
            'F(r(t)) = (t², t)',
            'F · r′ = t² + t',
            '∫₀¹ (t² + t) dt = 1/3 + 1/2 = 5/6',
          ],
        },
      },
      { say: 'Notice what a line integral takes in: a field and a path. Change the path and the answer may change, unless the field is conservative.' },
      { say: 'Now go along the curve y = x² instead: r(t) = (t, t²), r′ = (1, 2t). Then F · r′ = t² + 2t³, and the integral is again 1/3 + 1/2 = 5/6. Same answer.' },
      { say: 'No accident. This F is conservative: it equals the gradient of x³/3 + y²/2. For such a field, the work depends only on the start and the end.' },
      {
        check: {
          ask: 'Is F = (2xy + 1, x²) conservative? And what is its integral around any closed loop?',
          replies: ['Yes; it is 0', 'Yes; it is 2', 'No; it is 0', 'No; it depends on the loop'],
          right: 0,
          why: 'P = 2xy + 1 and Q = x², so P_y = 2x and Q_x = 2x. They match, so F is conservative (it is the gradient of x²y + x). Every closed loop gives 0.',
        },
      },
      {
        say: 'Compare F = (−y, x). Along y = x, F · r′ = −t + t = 0. Along y = x², F · r′ = −t² + 2t² = t², giving 1/3. Different answers, so F is not conservative.',
        board: {
          title: 'Not conservative',
          lines: [
            'F = (−y, x):  P_y = −1,  Q_x = 1',
            'They differ, so the work depends on the path',
            'Along y = x:   0',
            'Along y = x²:  1/3',
          ],
        },
      },
      {
        say: 'Green’s theorem turns a loop into an area. For F = (−y, x) around the triangle (0,0), (1,0), (0,1): Q_x − P_y = 2, so ∮ = 2 · 1/2 = 1.',
      },
      {
        check: {
          ask: 'For F = (−y, x), what is ∮ F · dr around the unit circle traveled CLOCKWISE?',
          replies: ['2π', '0', '−2π', 'π'],
          right: 2,
          why: 'Counterclockwise it is ∬ 2 dA = 2π. Reversing the direction flips the sign: −2π. Orientation is a common source of sign errors.',
        },
      },
      { say: 'Green’s theorem and the divergence theorem are one idea in two settings: what happens on the edge is decided by what happens inside.' },
      {
        say: 'Same idea in space. The divergence theorem: flux out of a closed surface equals the integral of the divergence inside. A check or a shortcut.',
        board: {
          title: 'Flux out of a box',
          lines: [
            'F = (x, 2y, 3z) out of the cube [0, 2]³',
            'div F = 1 + 2 + 3 = 6',
            'Flux = ∭ 6 dV = 6 · 8 = 48',
            'Direct check: add the six faces',
          ],
        },
      },
      { say: 'Direct check: face x = 2 has F · n = 2, area 4, flux 8. Face y = 2: 4 × 4 = 16. Face z = 2: 6 × 4 = 24. The other faces give 0. Total 48.' },
      { say: 'Flux is the other kind: how much of a field passes through a surface, like water through a net. The outward normal says which way counts as positive.' },
      {
        check: {
          ask: 'To find the flux of a field out through a closed surface, which theorem can turn it into a volume integral?',
          replies: ['Green’s theorem', 'The divergence theorem', 'The chain rule', 'Fubini’s theorem'],
          right: 1,
          why: 'The divergence theorem links the flux through a closed surface to the integral of div F over the solid it encloses. Green’s theorem is for loops in the plane.',
        },
      },
      { say: 'Engineers use this to check simulations. If a computed flux and the divergence do not agree, the mesh or the code has a bug.' },
      { pause: 'Questions? The habit I want you to keep: whenever a theorem gives a second route to the same number, use it to check yourself.' },
      {
        solve: {
          title: 'Work along a parabola',
          prompt: 'Let `F = (y, x)` and let C be r(t) = (t, t²) from t = 0 to t = 2. Find ∫ F · dr.',
          answer: 8,
          hints: [
            'F(r(t)) = (t², t) and r′(t) = (1, 2t). So F · r′ = t² + 2t² = 3t².',
            '∫₀² 3t² dt = 8. Check: F = ∇(xy), so the work is xy at (2, 4) minus xy at (0, 0).',
          ],
          solution: 'F · r′ = t²·1 + t·2t = 3t². ∫₀² 3t² dt = [t³]₀² = 8. Check with the potential xy: 2·4 − 0 = 8 ✓.',
        },
      },
      {
        solve: {
          title: 'A loop by Green',
          prompt: 'Let `F = (−y², x²)`. Find ∮ F · dr counterclockwise around the unit square [0, 1] × [0, 1].',
          answer: 2,
          hints: [
            'P = −y², Q = x². Then Q_x − P_y = 2x + 2y.',
            '∬ (2x + 2y) dA over the unit square: each term gives 1.',
          ],
          solution: 'Q_x − P_y = 2x + 2y. ∫₀¹∫₀¹ (2x + 2y) dx dy = 1 + 1 = 2.',
        },
      },
      {
        solve: {
          title: 'Flux by divergence',
          prompt: 'Find the outward flux of `F = (x, 2y, 3z)` through the surface of the cube [0, 2]³. (The board does it; do it yourself.)',
          answer: 48,
          hints: [
            'div F = 1 + 2 + 3 = 6.',
            'The volume of the cube is 2³ = 8.',
          ],
          solution: 'div F = 6. Flux = ∭ 6 dV = 6 · 8 = 48.',
          after: 'That is exactly how an engineer checks that as much water leaves a tank region as the sources put in.',
        },
      },
      {
        explain: {
          ask: 'Explain how a theorem like Green’s or the divergence theorem can be used to check a line integral or a flux you found directly.',
          look: ['second', 'same', 'area', 'volume'],
          model: 'Each theorem gives a second way to reach the same number: Green turns a loop integral into an area integral and the divergence theorem turns flux into a volume integral. If the direct computation and the theorem disagree, one of them has a mistake, often a sign or an orientation.',
        },
      },
    ],
    recap: [
      'To compute work, parametrize the path and integrate F(r(t)) · r′(t). A conservative field has path-independent work and 0 around loops.',
      'Green’s theorem turns a counterclockwise loop into an area integral of Q_x − P_y. Reversing direction flips the sign.',
      'The divergence theorem turns flux out of a closed surface into the integral of div F. Use a theorem to check a direct answer.',
    ],
    words: [
      { term: 'parametrize', means: 'write a curve or path as r(t) with t running over an interval' },
      { term: 'work', means: 'the line integral of a force field along a path' },
      { term: 'orientation', means: 'the direction a loop is traveled; reversing it flips the sign' },
      { term: 'flux', means: 'how much of a field passes through a surface' },
      { term: 'potential', means: 'a function whose gradient is the field' },
    ],
    homework: {
      deed: 'Check a circulation two ways, on paper',
      how: '1. On graph paper, draw the field F = (−y, x) as arrows at nine grid points. 2. For the unit square [0, 1]², add up F · dr along each of the four sides (counterclockwise) and write the total. 3. Compute the same loop with Green’s theorem. 4. Write whether the two answers agree, and where a sign could slip.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math203-9',
    title: 'On the job: fitting a model by gradient descent',
    minutes: 14,
    goals: [
      'Write the loss for a fitted line and find its gradient at a point',
      'Take gradient-descent steps and watch the loss fall',
      'Report a fit to a manager with the result, a check and a limit',
    ],
    steps: [
      {
        say: 'Here is a job people are paid for: fitting a model to data. Underneath, it is today’s lesson on gradients, used downhill, over and over.',
        board: {
          title: 'A Model-Fitting Job',
          lines: [
            'Case: a manager wants a line through sales data',
            'Loss L(m, b): the sum of squared misses',
            'The gradient points uphill in error, so step the other way',
            'Tools: a spreadsheet, or Python with NumPy',
          ],
        },
      },
      { say: 'The case: a shop owner sends your manager three numbers. Ad spend in hundreds of dollars is 1, 2, 3. Sales in thousands are 2, 3, 5. Find the trend.' },
      { say: 'We guess a line, sales = m × spend + b. Each point misses it by some amount. Square the misses so they cannot cancel, and add. That is the loss.' },
      {
        say: 'Here is the loss for our three points. With m = 0 and b = 0, the line predicts nothing at all, and the loss is large.',
        board: {
          title: 'The loss',
          lines: [
            'L(m, b) = (m + b − 2)² + (2m + b − 3)² + (3m + b − 5)²',
            'At (m, b) = (0, 0):  4 + 9 + 25 = 38',
            'At (1, 0):  1 + 1 + 4 = 6',
            'A smaller L means a better line',
          ],
        },
      },
      { say: 'Now the gradient. It has two parts, one for m and one for b. Each is twice the sum of the miss, times the thing that m or b multiplies.' },
      {
        say: 'At (0, 0) every miss is negative, since the line predicts too low. So both slopes of the loss are negative: more m and more b would help.',
        board: {
          title: 'The gradient at (0, 0)',
          lines: [
            '∂L/∂m = 2 Σ (m x + b − y) x',
            '= 2[(−2)(1) + (−3)(2) + (−5)(3)] = −46',
            '∂L/∂b = 2 Σ (m x + b − y)',
            '= 2[−2 − 3 − 5] = −20',
          ],
        },
      },
      {
        check: {
          ask: 'At (0, 0) the gradient of L is (−46, −20). To lower the loss, what should you do to m?',
          replies: ['Decrease m', 'Increase m', 'Leave m alone', 'Set m to 46'],
          right: 1,
          why: 'The gradient points toward increasing loss. We want to go the opposite way, and minus −46 is plus. So m goes up, and so does b.',
        },
      },
      { say: 'The update rule is simple: new value = old value − η times the gradient. The Greek letter eta, η, is the learning rate: how big a step to take.' },
      {
        say: 'Take η = 0.01. After one step, m = 0 − 0.01(−46) = 0.46 and b = 0.20. Run the loss again, and it has dropped from 38 to about 17.',
        board: {
          title: 'Two steps, η = 0.01',
          lines: [
            'Step 1:  (m, b) = (0.46, 0.20),   L ≈ 17.03',
            'Gradient there: (−30.72, −13.28)',
            'Step 2:  (m, b) = (0.7672, 0.3328)',
            'Exact best fit:  m = 1.5,  b = 1/3',
          ],
        },
      },
      { say: 'The exact least-squares answer is m = 1.5 and b = 1/3. Many steps of descent creep toward it, so your check is to compare.' },
      {
        check: {
          ask: 'With η = 0.5 instead, the first step moves m from 0 to 23. What is the likely result?',
          replies: ['The loss jumps up: the step overshoots', 'It finds the best fit faster', 'Nothing changes', 'The gradient becomes zero'],
          right: 0,
          why: 'A step that is far too large jumps over the valley and lands higher up the other side, where the loss is much bigger. Then it can swing wider each time.',
        },
      },
      { say: 'Rule of thumb: if the loss goes up, shrink the step. If it creeps down too slowly, grow it a little. Watch the loss at every step.' },
      {
        check: {
          ask: 'You run descent and the loss climbs on every step. What is the first thing to try?',
          replies: ['Run more steps', 'Use a smaller learning rate', 'Add more data points', 'Drop the squares from the loss'],
          right: 1,
          why: 'A loss that climbs means the steps are overshooting. A smaller η is the first fix. More steps would just run it further off.',
        },
      },
      { say: 'In a real job you would not do this by hand. A spreadsheet does one row per step. Libraries like NumPy do the arithmetic and PyTorch finds gradients.' },
      { say: 'Then comes the part that gets you hired: telling your manager. Say what you fit, the result with its units, how you checked it and one honest limit.' },
      { pause: 'Questions? A line has an exact answer to check against. Most models do not, so for them the falling loss is your main evidence.' },
      {
        solve: {
          title: 'The gradient at the start',
          prompt: 'For the three points (1, 2), (2, 3), (3, 5), find ∂L/∂m at (m, b) = (0, 0), where `L = Σ (m x + b − y)²`.',
          answer: -46,
          hints: [
            '∂L/∂m = 2 Σ (m x + b − y) x. At (0, 0) each miss is −y.',
            'Add 2[(−2)(1) + (−3)(2) + (−5)(3)].',
          ],
          solution: '∂L/∂m = 2[(−2)(1) + (−3)(2) + (−5)(3)] = 2(−2 − 6 − 15) = −46.',
        },
      },
      {
        solve: {
          title: 'One descent step',
          prompt: 'Starting at (m, b) = (0, 0), with gradient (−46, −20) and learning rate η = 0.01, what is m after one step?',
          answer: 0.46,
          tolerance: 0.005,
          hints: [
            'new m = old m − η × (∂L/∂m).',
            '0 − 0.01 × (−46).',
          ],
          solution: 'm = 0 − 0.01(−46) = 0.46. (And b = 0 − 0.01(−20) = 0.20.)',
        },
      },
      {
        solve: {
          title: 'The loss at the best fit',
          prompt: 'The exact best fit for those points is m = 1.5, b = 1/3. Find the loss L there, as a decimal.',
          answer: 0.1667,
          tolerance: 0.001,
          hints: [
            'The three misses are 1.5 + 1/3 − 2, then 3 + 1/3 − 3, then 4.5 + 1/3 − 5.',
            'They are −1/6, 1/3 and −1/6. Square each and add.',
          ],
          solution: 'Misses: −1/6, 1/3, −1/6. Squares: 1/36 + 1/9 + 1/36 = 6/36 = 1/6 ≈ 0.1667. Much smaller than 38.',
          after: 'The loss started at 38 and ends near 0.17: that drop is the whole story of training.',
        },
      },
      {
        code: {
          title: 'The note to your manager',
          kind: 'write',
          prompt: 'Write a note of three to six sentences to your manager about the line you fitted: what you fit, the result with numbers, and one honest limit.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the result in numbers', uses: '\\d' },
            { name: 'Says what the line is', uses: 'line|slope|trend', flags: 'i' },
            { name: 'Names a limit or a caution', uses: 'limit|only|too few|small|caution|not a forecast', flags: 'i' },
          ],
          hints: [
            'Open with what you did: fitted a line to the ad spend and sales points.',
            'Give the result with units: each extra $100 of ads goes with about $1,500 more in sales. Then say what the data cannot tell.',
          ],
          solution: 'Hi Dana, I fitted a straight line to the three ad-spend and sales points. The best line is sales = 1.5 × spend + 0.33, so each extra $100 of ads goes with about $1,500 more in sales. I found it with gradient descent and checked it against the exact least-squares answer. The limit is that three points are too few to trust, so please treat this as a first look and not a forecast.',
          review: 'Look for a clear statement of what was fitted, the result with numbers and units, how it was checked, and one honest limit.',
          after: 'That is what a manager can use: the result, the check and the limit, in a few lines.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we step AGAINST the gradient, and what do we watch to know it is working?',
          example: 'The gradient points toward faster-growing loss, so I step the opposite way to make it smaller. I watch the loss each step: it should fall, and if it rises the step is too big.',
        },
      },
    ],
    recap: [
      'To fit a line, define the loss as the sum of squared misses, L(m, b). A smaller loss is a better line.',
      'Gradient descent repeats new = old − η·gradient. Watch the loss each step: if it rises, the learning rate is too big.',
      'Tell a manager the result with units, how you checked it (here, the exact least-squares answer) and one honest limit.',
    ],
    words: [
      { term: 'loss', means: 'a number that says how badly a model fits the data' },
      { term: 'gradient descent', means: 'repeatedly stepping against the gradient to lower the loss' },
      { term: 'learning rate', means: 'η, the size of each step' },
      { term: 'least squares', means: 'the fit that makes the sum of squared misses smallest' },
    ],
    homework: {
      deed: 'Run ten gradient-descent steps in a spreadsheet and chart the loss',
      how: '1. Open a free Google Sheet. 2. Put the points (1, 2), (2, 3), (3, 5) in three rows. 3. In a row per step, update m and b with η = 0.01 using the gradient formulas from class, and compute the loss. 4. Chart the loss over ten steps and write one sentence on what you see.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math203-10',
    title: 'On the job: weight, balance point and volume',
    minutes: 13,
    goals: [
      'Compute the area, mass and centroid of a flat part from its outline',
      'Convert a volume to practical units and check it against a bounding box',
      'Write a short handoff note that states assumptions and checks',
    ],
    steps: [
      {
        say: 'Engineers, machinists and designers use integrals daily, as weight, center of gravity and tank size. Let us do one job as a shop would.',
        board: {
          title: 'From Formula to Spec Sheet',
          lines: [
            'Case: a shop needs the weight and balance point of a plate',
            'Weight = density × thickness × area',
            'Centroid:  x̄ = (1/A) ∬ x dA,   ȳ = (1/A) ∬ y dA',
            'Check units, and check against the bounding box',
          ],
        },
      },
      { say: 'The case: a machinist cuts a steel bracket from sheet. Its outline is the region under y = x² for x from 0 to 2 inches, a quarter inch thick.' },
      {
        say: 'First the area, a one-line integral. The volume is the area times the thickness, and the weight is the volume times the density.',
        board: {
          title: 'Area and weight',
          lines: [
            'A = ∫₀² x² dx = 8/3 ≈ 2.667 in²',
            'Volume = 0.25 × 8/3 ≈ 0.667 in³',
            'Steel: about 0.284 lb per in³',
            'Weight ≈ 0.284 × 0.667 ≈ 0.189 lb',
          ],
        },
      },
      { say: 'Density comes from a supplier’s data sheet or a handbook. Common carbon steel is about 0.284 pounds per cubic inch; other alloys differ.' },
      {
        check: {
          ask: 'Density is in lb per in³, thickness in inches, area in square inches. What unit does density × thickness × area come out in?',
          replies: ['Pounds', 'Cubic inches', 'Pounds per inch', 'Square inches'],
          right: 0,
          why: 'Multiply the units too: (lb/in³) × in × in² = lb. When the unit of an answer is nonsense, the set-up is wrong. That is the cheapest check there is.',
        },
      },
      { say: 'Now the balance point. If you hung the plate on a pin at its centroid, it would sit level. The centroid is the average position of the area.' },
      { say: 'A moment integral is just “position times a bit of area,” added up. Dividing by the total area turns that sum into an average position.' },
      {
        say: 'We divide each moment integral by the area A = 8/3. The ȳ integral runs y from 0 up to x², which gives x⁴/2 in the middle.',
        board: {
          title: 'Centroid of the plate',
          lines: [
            'x̄ = (3/8) ∫₀² x · x² dx = (3/8)(4) = 1.5 in',
            'ȳ = (3/8) ∫₀² (x⁴/2) dx = (3/8)(3.2) = 1.2 in',
            'Balance point: (1.5 in, 1.2 in)',
          ],
        },
      },
      { say: 'Is that believable? The plate fits a box 2 inches wide and 4 tall, and the centroid is inside it. It leans right, since 1.5 is past the middle.' },
      {
        check: {
          ask: 'Why is x̄ = 1.5 more than 1, the middle of the width?',
          replies: ['There is more of the plate on the right, where it is taller', 'The plate is heavier on the left', 'The density changes', 'Centroids are always at 1.5'],
          right: 0,
          why: 'The curve y = x² is higher on the right, so more of the area sits there and the average x is pulled right. A centroid sits toward where the material is.',
        },
      },
      { say: 'One more job, in three dimensions: a conical hopper, point down, with a top radius of 3 meters and a depth of 3 meters. How many liters will it hold?' },
      {
        say: 'You can do it as a triple integral, but a cone’s volume is a result you can use as a check: one third of the base area times the height.',
        board: {
          title: 'Hopper volume',
          lines: [
            'V = ⅓ π r² h = ⅓ π (3)²(3) = 9π ≈ 28.27 m³',
            '1 m³ = 1000 liters',
            'V ≈ 28,274 liters',
            'Report: about 28,300 L',
          ],
        },
      },
      {
        check: {
          ask: 'The plate’s thickness is only known to two digits: 0.25 in. Which weight should the spec show?',
          replies: ['0.1893333 lb', '0.19 lb', '0.2 lb', '0.189333 oz'],
          right: 1,
          why: 'Two digits of thickness support about two digits of weight: 0.19 lb. Writing seven digits claims precision you do not have. 0.2 throws away a digit you do have.',
        },
      },
      { say: 'Safety and standards: a part or a loaded hopper that carries people or equipment is signed off by a licensed engineer. Yours is a first estimate.' },
      {
        say: 'Last, the handoff. A note to the shop should say the result, the assumptions behind it and how it was checked. Short, with units.',
        board: {
          title: 'Handoff note',
          lines: [
            'Plate: 0.19 lb, balance point (1.5 in, 1.2 in)',
            'Assumes: uniform steel, 0.284 lb/in³, 0.25 in thick',
            'Check: area 8/3 in² fits in the 2 × 4 in box',
            'Next: confirm the alloy’s density with the supplier',
          ],
        },
      },
      { pause: 'Questions? Notice the pattern: result, assumptions, check, next step. Four lines, and a reader can trust it or challenge it.' },
      {
        solve: {
          title: 'Weight of the plate',
          prompt: 'The plate is the region under y = x² for 0 ≤ x ≤ 2 inches, 0.25 in thick, steel at 0.284 lb per cubic inch. What is its weight in pounds?',
          answer: 0.189,
          tolerance: 0.002,
          unit: 'pounds',
          hints: [
            'Area = ∫₀² x² dx = 8/3 square inches.',
            'Weight = 0.284 × 0.25 × 8/3.',
          ],
          solution: 'A = 8/3 in². Volume = 0.25 × 8/3 = 2/3 in³. Weight = 0.284 × 2/3 ≈ 0.189 lb.',
        },
      },
      {
        solve: {
          title: 'Where it balances',
          prompt: 'For the same plate, find x̄, the x-coordinate of the balance point, in inches.',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'inches',
          hints: [
            'x̄ = (1/A) ∫₀² x · x² dx, with A = 8/3.',
            '∫₀² x³ dx = 4. Then (3/8)(4).',
          ],
          solution: 'x̄ = (1/A) ∫₀² x · x² dx = (3/8)(4) = 1.5 in.',
        },
      },
      {
        solve: {
          title: 'The hopper in liters',
          prompt: 'A conical hopper, point down, has a top radius of 3 m and a depth of 3 m. How many liters does it hold when full? (1 m³ = 1000 L.)',
          answer: 28274,
          tolerance: 30,
          unit: 'liters',
          hints: [
            'V = ⅓ π r² h with r = 3 and h = 3.',
            'V = 9π cubic meters. Multiply by 1000.',
          ],
          solution: 'V = ⅓ π (3²)(3) = 9π ≈ 28.274 m³. Then 28.274 × 1000 ≈ 28,274 liters.',
          after: 'In practice you would leave a margin, since nobody fills a hopper to the brim.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three things a handoff note should always say?',
          example: 'The result with units, the assumptions behind it, and how I checked it. Also what comes next.',
        },
      },
    ],
    recap: [
      'Weight = density × thickness × area. Always carry the units through: lb/in³ × in × in² gives pounds.',
      'The centroid is x̄ = (1/A)∬x dA and ȳ = (1/A)∬y dA. It must sit inside the bounding box and lean toward where the material is.',
      'A handoff note gives the result with units, the assumptions, the check and the next step. Structural sign-off belongs to a licensed engineer.',
    ],
    words: [
      { term: 'centroid', means: 'the average position of a shape’s area (its balance point if uniform)' },
      { term: 'density', means: 'mass per unit of volume, from a data sheet or handbook' },
      { term: 'bounding box', means: 'the smallest rectangle that holds the shape, for a quick sanity check' },
      { term: 'data sheet', means: 'a supplier’s page of a material’s properties' },
      { term: 'handoff note', means: 'a short message that passes a result to the next person' },
    ],
    homework: {
      deed: 'Predict a cardboard cutout’s balance point, then test it on a pencil tip',
      how: '1. On cardboard, draw the region under y = x² for x from 0 to 2 (one square on the grid = 1 inch, so it is 2 wide and 4 tall). 2. Cut it out with scissors, with care. 3. From the corner at the origin, mark the predicted balance point (1.5, 1.2). 4. Lay the cutout flat and balance it on a pencil tip at that mark. Note how close it is, and photograph it.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math203-11',
    title: 'On the job: surface normals and lighting in 3D graphics',
    minutes: 13,
    goals: [
      'Find the normal vector to a surface z = f(x, y) at a point',
      'Compute the brightness of a lit surface with a dot product',
      'Write a clear bug ticket for a lighting error and find its cause',
    ],
    steps: [
      {
        say: 'Every 3D game and film leans on today’s math. Light on a surface depends on one thing above all: which way the surface faces. That is the normal.',
        board: {
          title: 'A Shader Bug',
          lines: [
            'Case: a game’s hill looks flat-lit',
            'Surface z = f(x, y): normal (−fₓ, −f_y, 1)',
            'Brightness = max(0, n̂ · l̂)',
            'n̂ and l̂ must both be unit vectors',
          ],
        },
      },
      { say: 'The case: a junior graphics programmer’s hill looks flat. Her lead says to check the lighting math at one point, by hand, before blaming the engine.' },
      { say: 'To find the normal to z = f(x, y), write z − f(x, y) = 0. Its gradient (−fₓ, −f_y, 1) is perpendicular to the surface and points upward.' },
      {
        say: 'Take the hill f = x² + y² at the point (1, 1). The partials are both 2. Divide the normal by its length so that it has length 1.',
        board: {
          title: 'The normal at (1, 1)',
          lines: [
            'f = x² + y²,   fₓ = 2x = 2,   f_y = 2y = 2',
            'n = (−fₓ, −f_y, 1) = (−2, −2, 1)',
            '|n| = √(4 + 4 + 1) = 3',
            'n̂ = (−2/3, −2/3, 1/3)',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the normal of z = f(x, y) have a 1 as its third part?',
          replies: ['The surface is z − f(x, y) = 0, and the gradient of that has ∂/∂z = 1', 'Because f is always 1', 'To make the length one', 'It is a rounding convention'],
          right: 0,
          why: 'The surface is the level set of F = z − f(x, y). Its gradient is (−fₓ, −f_y, 1). The 1 comes from differentiating z. It is not the length; we divide by the length after.',
        },
      },
      { say: 'Now the light. Let l̂ be the unit vector toward the light. Lambert’s law: brightness is n̂ · l̂. A surface facing away is dark, so clamp at 0.' },
      {
        say: 'Try three lights on our point: overhead, then from the lower left where the normal leans, then from the far side, where the hill blocks it.',
        board: {
          title: 'Three lights at (1, 1)',
          lines: [
            'Overhead l̂ = (0, 0, 1):   n̂ · l̂ = 1/3 ≈ 0.33',
            'l̂ = (−1, −1, 1)/√3:   (5/3)/√3 ≈ 0.96',
            'l̂ = (1, 0, 1)/√2:   (−1/3)/√2 ≈ −0.24  → 0',
            'Facing the light is bright; facing away is dark',
          ],
        },
      },
      {
        check: {
          ask: 'A student computes a brightness of 1.67 for a point. What is the likely bug?',
          replies: ['The normal or light vector was not made a unit vector', 'The surface is too steep', 'The light is too far', 'Nothing; brightness can exceed 1'],
          right: 0,
          why: 'For two unit vectors, n̂ · l̂ is a cosine and cannot exceed 1. A value like 1.67 means one vector kept its length. Divide by the length first.',
        },
      },
      { say: 'The usual lighting bugs: forgetting unit vectors, getting the sign of the normal wrong, and forgetting to clamp negative values at zero.' },
      { say: 'Each of those three bugs gives a different symptom: too bright, lit from the wrong side, or strange dark and bright stripes. Learn the symptoms.' },
      { say: 'In Blender, Unity or Godot a shader does this for every pixel. A normal map stores normals as colors, made from height maps with gradients.' },
      {
        say: 'For a surface given as F(x, y, z) = c, the gradient of F is the normal directly. Here is a sphere of radius 3, at the point (1, 2, 2).',
        board: {
          title: 'Normal of a level surface',
          lines: [
            'F = x² + y² + z² = 9',
            '∇F = (2x, 2y, 2z) = (2, 4, 4) at (1, 2, 2)',
            '|∇F| = √(4 + 16 + 16) = 6',
            'n̂ = (1/3, 2/3, 2/3)',
          ],
        },
      },
      {
        check: {
          ask: 'For the sphere x² + y² + z² = 9, which is the unit normal at (2, 1, 2)?',
          replies: ['(2, 1, 2)', '(1/3, 2/3, 2/3)', '(2/3, 1/3, 2/3)', '(−2/3, −1/3, −2/3)'],
          right: 2,
          why: '∇F = (4, 2, 4), whose length is 6, so n̂ = (2/3, 1/3, 2/3). On a sphere the outward normal points along the position vector (2, 1, 2), scaled to length 1.',
        },
      },
      { say: 'Now the part a teammate can use: the bug ticket. State the expected result, the actual one, a case someone else can run, and the cause.' },
      {
        say: 'Here is her ticket. It would let a teammate reproduce the bug in a minute, and fix it in two.',
        board: {
          title: 'Bug ticket',
          lines: [
            'Title: hill brightness goes above 1',
            'Test: point (1, 1); light direction (−1, −1, 1)',
            'Expected 0.96.  Got 1.67',
            'Cause: light vector not normalized. Fix: divide by √3',
          ],
        },
      },
      { pause: 'Questions? If you ever play with graphics, this one dot product is behind most of what you see on screen.' },
      {
        solve: {
          title: 'The length of the normal',
          prompt: 'For `f = x² + y²` at (1, 1) the normal is (−2, −2, 1). What is its length?',
          answer: 3,
          hints: [
            'Length = √(4 + 4 + 1).',
            '√9.',
          ],
          solution: '|n| = √((−2)² + (−2)² + 1²) = √9 = 3.',
        },
      },
      {
        solve: {
          title: 'Sun overhead',
          prompt: 'With the sun straight overhead, l̂ = (0, 0, 1), what is the brightness n̂ · l̂ on the hill at (1, 1)? Give a decimal.',
          answer: 0.333,
          tolerance: 0.005,
          hints: [
            'n̂ = (−2/3, −2/3, 1/3).',
            'The dot with (0, 0, 1) picks out the last part.',
          ],
          solution: 'n̂ · l̂ = (−2/3)(0) + (−2/3)(0) + (1/3)(1) = 1/3 ≈ 0.333.',
        },
      },
      {
        solve: {
          title: 'Light from the lower left',
          prompt: 'The light direction is l = (−1, −1, 1), so l̂ = l/√3. Find the brightness n̂ · l̂ at (1, 1), with n̂ = (−2/3, −2/3, 1/3). Give a decimal.',
          answer: 0.9623,
          tolerance: 0.002,
          hints: [
            'n̂ · l = 2/3 + 2/3 + 1/3 = 5/3.',
            'Divide by √3 ≈ 1.732.',
          ],
          solution: 'n̂ · l = (−2/3)(−1) + (−2/3)(−1) + (1/3)(1) = 5/3. Divide by √3: (5/3)/1.7321 ≈ 0.9623.',
          after: 'That is a bright spot: the surface leans straight toward that light.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you go from a surface to how bright it looks under a light?',
          example: 'Find the normal from the gradient, make it a unit vector, dot it with the unit vector toward the light, and clamp at 0.',
        },
      },
    ],
    recap: [
      'The normal to z = f(x, y) is (−fₓ, −f_y, 1), and to F = c it is ∇F. Divide by the length to get a unit normal.',
      'Brightness is max(0, n̂ · l̂), with both unit vectors. A value above 1 means a vector was not normalized.',
      'A good bug ticket gives the expected result, the actual one, a test case someone else can run, and the cause.',
    ],
    words: [
      { term: 'normal', means: 'a vector perpendicular to a surface' },
      { term: 'unit vector', means: 'a vector of length 1' },
      { term: 'shader', means: 'a small program that decides how each pixel is lit' },
      { term: 'normal map', means: 'an image that stores surface directions as colors' },
      { term: 'clamp', means: 'limit a number to a range, such as at least 0' },
    ],
    homework: {
      deed: 'Make a table of surface brightness at three points of a hill',
      how: '1. Open Desmos 3D and plot z = x² + y². 2. For the points (1, 0), (1, 1) and (0, 2), find the normal (−fₓ, −f_y, 1) and divide by its length. 3. For a light direction of your choice (as a unit vector), compute n̂ · l̂ at each point, clamped at 0. 4. Put the three results in a small table and note which point is brightest and why. 5. Write two lines to a teammate: one test point, the brightness you expect, and how they can rerun it.',
      link: 'https://www.desmos.com/3d',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math203-12',
    title: 'On the job: reading contour maps and flow fields',
    minutes: 13,
    goals: [
      'Estimate slope from the spacing of contour lines',
      'Estimate a gradient from a grid of readings, such as air pressure',
      'Read divergence as a flow spreading out or piling in',
    ],
    steps: [
      {
        say: 'Surveyors, trail builders, meteorologists and hydrologists read maps of fields all day. Under each one is the gradient. Today you read them.',
        board: {
          title: 'Reading Field Maps',
          lines: [
            'Case: a trail crew asks where water will run',
            'Contours are level curves; the gradient crosses them at 90°',
            'Close lines mean steep',
            'Slope % = rise ÷ run × 100',
          ],
        },
      },
      { say: 'The case: a volunteer coordinator sends you a topographic map of a trail and asks where it will wash out in a storm. You have the map and a ruler.' },
      { say: 'A contour line joins points of equal height. The interval is the height between neighboring lines, say 20 feet. The scale bar turns inches into feet.' },
      {
        say: 'The steepness shows in how close the lines are. If two lines 40 feet apart in height are 800 feet apart on the ground, the slope is 40 over 800.',
        board: {
          title: 'Slope from contour spacing',
          lines: [
            'Interval 40 ft; lines 800 ft apart on the ground',
            'Slope = 40 / 800 = 0.05 = 5%',
            'Lines 200 ft apart:  40 / 200 = 20%',
            'Water runs along −∇h, straight across the lines',
          ],
        },
      },
      {
        check: {
          ask: 'On a map with a 20-foot interval, two neighboring contours are 400 feet apart on the ground. What is the slope there?',
          replies: ['5%', '20%', '0.5%', '2%'],
          right: 0,
          why: 'Slope = rise ÷ run = 20 ÷ 400 = 0.05, which is 5%. Check your ruler and scale bar first, since a wrong scale ruins everything after it.',
        },
      },
      { say: 'Water takes the steepest way down, minus the gradient, crossing contour lines at right angles. Where lines crowd together, runoff speeds up.' },
      { say: 'The weather map is the same math. Lines of equal pressure are isobars. Air is pushed from high pressure to low, along minus the gradient of pressure.' },
      {
        say: 'Suppose pressure readings sit on a grid with 100 kilometers between points. We can estimate the gradient from the differences across one square.',
        board: {
          title: 'Pressure gradient from a grid',
          lines: [
            'p(0,0) = 1012;  100 km east: 1009;  100 km north: 1016',
            '∂p/∂x ≈ −3/100 = −0.03 hPa/km',
            '∂p/∂y ≈ +4/100 = +0.04 hPa/km',
            '|∇p| ≈ 0.05 hPa/km.  Push direction: −∇p = (0.03, −0.04)',
          ],
        },
      },
      {
        check: {
          ask: 'Pressure is higher to the north of a point and lower to the east. Which way is the push on the air, minus the gradient?',
          replies: ['Toward the north and the west', 'Toward the south and the east', 'Toward the north and the east', 'Toward the south and the west'],
          right: 1,
          why: 'Air is pushed toward lower pressure and away from higher. Higher to the north pushes it south, and lower to the east pulls it east.',
        },
      },
      { say: 'In the Northern Hemisphere, wind blows nearly along the isobars with low pressure on its left, as the Earth turns. Tight isobars mean strong wind.' },
      { say: 'The third idea is divergence. Positive divergence means a flow spreads out from a point, like water welling from a spring. Negative means it piles in.' },
      {
        say: 'Take a flow v = (2x, 3y, −z). Add the three derivatives, and positive means more is leaving each small box than arriving.',
        board: {
          title: 'Divergence of a flow',
          lines: [
            'v = (2x, 3y, −z)',
            'div v = 2 + 3 − 1 = 4',
            'Positive: the flow spreads out',
            'Negative: the flow converges',
          ],
        },
      },
      {
        check: {
          ask: 'A flow has divergence −2 at a point. What is going on there?',
          replies: ['The flow is piling in, like water draining toward a spot', 'The flow spreads out like a spring', 'The flow does not move', 'The flow circles around the point'],
          right: 0,
          why: 'Negative divergence means more flow arrives than leaves, a sink. Circling flow is the job of the curl, not the divergence.',
        },
      },
      { say: 'A divergence of zero means what flows in also flows out: nothing is gathering. Water in a full pipe, with no leaks, is the classic case.' },
      { say: 'Safety: a map reading is not a survey. For floods, slides or storms, follow official warnings, such as the National Weather Service’s.' },
      { pause: 'Questions? The result you give is only as good as the scale bar you used and the readings you made. Say which ones you trust.' },
      {
        solve: {
          title: 'Slope from the contours',
          prompt: 'The contour interval is 40 ft. Two neighboring lines are 800 ft apart on the ground. What is the slope, in percent?',
          answer: 5,
          unit: 'percent',
          hints: [
            'Slope = rise ÷ run = 40 ÷ 800.',
            '0.05 as a percent.',
          ],
          solution: '40 ÷ 800 = 0.05, which is 5%.',
        },
      },
      {
        solve: {
          title: 'A pressure gradient',
          prompt: 'On a grid with 100 km between points, pressure falls 3 hPa going east and rises 4 hPa going north. What is |∇p| in hPa per km?',
          answer: 0.05,
          tolerance: 0.001,
          unit: 'hPa/km',
          hints: [
            '∂p/∂x ≈ −3/100 and ∂p/∂y ≈ 4/100.',
            'The length is √(0.03² + 0.04²).',
          ],
          solution: '∇p ≈ (−0.03, 0.04) hPa/km. |∇p| = √(0.0009 + 0.0016) = √0.0025 = 0.05 hPa/km.',
        },
      },
      {
        solve: {
          title: 'Does the flow spread?',
          prompt: 'Find div v for `v = (2x, 3y, −z)`. A positive answer means the flow spreads out.',
          answer: 4,
          hints: [
            'div v = ∂/∂x(2x) + ∂/∂y(3y) + ∂/∂z(−z).',
            '2 + 3 − 1.',
          ],
          solution: 'div v = 2 + 3 + (−1) = 4. Positive, so the flow spreads out.',
          after: 'That is the number a hydrologist would watch to see where water gathers or spreads.',
        },
      },
      {
        code: {
          title: 'The note to the trail crew',
          kind: 'write',
          prompt: 'Write three to six sentences to a trail crew: the spot, how steep it is from the contours, where the water will run, and one thing you suggest.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the slope as a percent', uses: '%|percent', flags: 'i' },
            { name: 'Mentions the contour lines', uses: 'contour', flags: 'i' },
            { name: 'Says where the water runs', uses: 'downhill|across|right angles|straight down', flags: 'i' },
          ],
          hints: [
            'Name the spot and the contour spacing you measured, then turn it into a slope.',
            'Say which way water goes (downhill, across the lines), then give one plain suggestion.',
          ],
          solution: 'Hi crew, I read the contour map for the switchback above the creek. The lines there are about 200 feet apart on a 40-foot interval, so the slope is 20 percent. Water will run downhill across the contour lines, so any stretch of trail that points straight downhill will carry it. I suggest a drain dip or a few water bars at the steepest bend, and a quick check by someone on site.',
          review: 'Look for a measured slope with its reasoning, the direction of runoff, one concrete suggestion, and a plain tone.',
          after: 'That note tells the crew where to go and what to do, in four sentences.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does the spacing of contour lines tell you the slope, and which way does water run?',
          example: 'Close lines mean a steep slope: rise divided by run. Water runs straight downhill, across the lines at right angles.',
        },
      },
    ],
    recap: [
      'Contours are level curves. Slope is the interval divided by the ground distance between neighboring lines; closer lines mean steeper ground.',
      'Water and air are pushed along minus the gradient, across the contours or isobars. A gradient can be estimated from differences on a grid.',
      'Positive divergence means a flow spreads out; negative, that it converges. A map is not a survey: follow official warnings.',
    ],
    words: [
      { term: 'contour line', means: 'a line on a map joining points of equal height' },
      { term: 'contour interval', means: 'the height between neighboring contour lines' },
      { term: 'isobar', means: 'a line joining points of equal air pressure' },
      { term: 'divergence', means: 'how much a flow spreads out from a point' },
      { term: 'runoff', means: 'water flowing downhill over the ground' },
    ],
    homework: {
      deed: 'Measure the slope at two spots of a real topographic map',
      how: '1. Open a free USGS topographic map of a place you know. 2. Note its contour interval and use the scale to measure the ground distance between neighboring lines at two spots, one steep and one gentle. 3. Work out each slope as a percent. 4. Write three sentences on where water would run at each spot.',
      link: 'https://ngmdb.usgs.gov/topoview/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math203-13',
    title: 'Your project, step 1: plan a hill report',
    minutes: 12,
    goals: [
      'Turn a real hill into a math question with axes, units and a grid of heights',
      'Choose a simple model and fit its numbers from two map readings',
      'Write the success rule before you start',
    ],
    steps: [
      {
        say: 'For the last four lessons you carry one project, in your own life, and you keep it. It is a hill report: a real hill, modeled with this whole course.',
        board: {
          title: 'Plan the Hill Report',
          lines: [
            'Project: model one real hill with Calculus III',
            'Question → data → model → check',
            'Read a 3 × 3 grid of heights from a map',
            'Success: the model is within 10% at spare points',
          ],
        },
      },
      { say: 'Every real project begins with a question. A report with no question is just numbers. Ours has three, each using a different part of the course.' },
      {
        say: 'First, how steep is the hill, and which way is up, at a trailhead? Second, is the top a true peak? Third, how much hill is there, on average?',
        board: {
          title: 'Three questions',
          lines: [
            '1. How steep, and which way is uphill, at my trailhead?',
            '2. Where is the top, and is it a real peak?',
            '3. What is the hill’s average height?',
            'Gradient · second derivative test · double integral',
          ],
        },
      },
      { say: 'For data you need a topographic map. The U.S. Geological Survey publishes them free online. Pick a hill with one clear top and oval-ish contours.' },
      { say: 'Trust the scale bar on your map. On a standard USGS quad, 1 inch is 2,000 feet. Heights are often in feet: times 0.3048 for meters.' },
      {
        say: 'Set up axes: origin at the summit, x east, y north, in meters, heights above the hill’s foot. Then read heights at a small grid of points.',
        board: {
          title: 'Reading the map',
          lines: [
            'Origin (0, 0) = the summit; x east, y north; meters',
            'Read z at (0,0), (±100, 0), (0, ±100)',
            'Then four spare points (±100, ±100): keep them aside',
            'Contours every 10 m: read heights to about ± 5 m',
          ],
        },
      },
      {
        check: {
          ask: 'Which hill makes the best first project for this model?',
          replies: ['A long ridge with five separate tops', 'A flat plain with a single bump of 1 m', 'One rounded hill with a single summit and oval contours', 'A cliff with no contour lines'],
          right: 2,
          why: 'Our model is a single bowl turned upside down. A rounded hill with oval contours fits it. A ridge with several tops needs a model with several peaks.',
        },
      },
      { say: 'The model: a hill looks like an upside-down bowl. The simplest formula is z = h − a x² − b y². Here h is the summit height; a, b set the fall.' },
      {
        say: 'You fit it with the readings. h is the summit height. Then a and b come from one point east of the top and one north of it.',
        board: {
          title: 'The model and its fit',
          lines: [
            'z = h − a x² − b y²',
            'h = height at the summit',
            'a = (h − z(100, 0)) / 100²',
            'b = (h − z(0, 100)) / 100²',
            'Example: h = 40, z(100,0) = 30, z(0,100) = 20',
          ],
        },
      },
      { say: 'In the example, a = (40 − 30)/10,000 = 0.001 and b = (40 − 20)/10,000 = 0.002. So z = 40 − 0.001x² − 0.002y². We carry this hill through.' },
      {
        check: {
          ask: 'With z = 40 − 0.001x² − 0.002y², what height does the model predict at the spare point (100, 100)?',
          replies: ['30 m', '20 m', '0 m', '10 m'],
          right: 3,
          why: 'z = 40 − 0.001(10,000) − 0.002(10,000) = 40 − 10 − 20 = 10 m. We keep this point aside to test the model later.',
        },
      },
      { say: 'Before you start, write the success rule. Say what “good enough” means: for example, the model is within 10% of the map height at the spare points.' },
      { say: 'Writing the rule first keeps you honest. Otherwise it is too easy to decide afterward that whatever you got is fine.' },
      { say: 'Keep the project small enough to finish. Nine readings and one formula are plenty for a first model, and you can always add detail later.' },
      { pause: 'Questions about choosing a hill or setting up the grid? Pick a hill you can actually point to. It is more fun when you have walked it.' },
      {
        solve: {
          title: 'Map scale',
          prompt: 'On a 1:24,000 map, a trail measures 3 inches. How long is it on the ground, in feet? (1 inch = 2,000 ft.)',
          answer: 6000,
          unit: 'feet',
          hints: [
            'Each inch on the map is 2,000 feet on the ground.',
            '3 × 2,000.',
          ],
          solution: '3 inches × 2,000 ft per inch = 6,000 feet.',
        },
      },
      {
        solve: {
          title: 'Fit the north coefficient',
          prompt: 'A hill has summit height h = 40 m, and the map shows z(0, 100) = 20 m. In `z = h − a x² − b y²`, find b.',
          answer: 0.002,
          tolerance: 0.0001,
          hints: [
            'At (0, 100), x = 0, so z = h − b(100²).',
            '20 = 40 − 10,000 b.',
          ],
          solution: '20 = 40 − b(10,000), so b = 20/10,000 = 0.002.',
        },
      },
      {
        solve: {
          title: 'Height at the trailhead',
          prompt: 'The trailhead is at (−100, −50). With z = 40 − 0.001x² − 0.002y², what height does the model give there, in meters?',
          answer: 25,
          unit: 'meters',
          hints: [
            'x² = 10,000 and y² = 2,500.',
            '40 − 10 − 5.',
          ],
          solution: 'z = 40 − 0.001(10,000) − 0.002(2,500) = 40 − 10 − 5 = 25 m.',
          after: 'You will check that number against the map in lesson 15.',
        },
      },
      {
        note: {
          prompt: 'Write your own plan in a few lines: which hill, your three questions, and your success rule.',
          example: 'Hill: Mill Hill behind my school. Questions: how steep and which way at the north trailhead; is the top a peak; average height. Success: within 10% at four spare points.',
        },
      },
    ],
    recap: [
      'A project starts with questions. Ours: the steepness and direction at a trailhead, whether the top is a peak, and the average height.',
      'Set the origin at the summit, x east and y north, in one unit, and read a 3 × 3 grid of heights from a free topographic map. Keep spare points aside.',
      'Model: z = h − a x² − b y², fitted from the summit height and two nearby readings. Write the success rule before you start.',
    ],
    words: [
      { term: 'model', means: 'a simple formula that stands in for something real' },
      { term: 'spare point', means: 'a reading held back from the fit, to test the model' },
      { term: 'paraboloid', means: 'a bowl-shaped surface like z = h − a x² − b y²' },
      { term: 'trailhead', means: 'the point where a trail starts, our spot for the gradient' },
    ],
    homework: {
      deed: 'Project step 1: pick your hill and build its table of heights',
      how: '1. Choose a hill near you with one clear top. 2. Open its free USGS topographic map and note the scale bar and contour interval. 3. Set the summit as (0, 0), x east, y north, measure heights in meters above the foot of the hill (feet × 0.3048), and read the heights at nine points: the center and 100 m east, west, north and south, plus four spare corners (±100, ±100). 4. Write your three questions and your success rule on one page, with a screenshot of the map.',
      link: 'https://ngmdb.usgs.gov/topoview/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math203-14',
    title: 'Your project, step 2: do the math on your hill',
    minutes: 14,
    goals: [
      'Fit the model and find the gradient and grade at a trailhead',
      'Use the second derivative test to decide whether the top is a peak',
      'Find the average height with a double integral and check it two ways',
    ],
    steps: [
      {
        say: 'Today you do the work. We use the example hill, step by step; you do the same on yours, with your own numbers, as your homework.',
        board: {
          title: 'Do the Math',
          lines: [
            'Model: z = h − a x² − b y²',
            'Gradient: ∇z = (−2a x, −2b y)',
            'Peak test: D = zₓₓ z_yy − (zₓy)²',
            'Average height: double integral ÷ area',
          ],
        },
      },
      {
        say: 'Step one is the fit, from lesson 13. Then check the model against the readings you used, as a first test of the arithmetic.',
        board: {
          title: 'The fitted model',
          lines: [
            'h = 40,   a = 0.001,   b = 0.002',
            'z = 40 − 0.001x² − 0.002y²',
            'Check: z(100, 0) = 40 − 10 = 30 ✓',
            'Check: z(0, 100) = 40 − 20 = 20 ✓',
          ],
        },
      },
      { say: 'Question one. The trailhead is at (−100, −50). Its height is 25 meters. Now the gradient, which tells you how steep and which way is uphill.' },
      {
        say: 'Take the partials. The x-partial is −0.002x and the y-partial is −0.004y. At the trailhead both come out at 0.2, so uphill is toward the northeast.',
        board: {
          title: 'At the trailhead (−100, −50)',
          lines: [
            'Height: 40 − 10 − 5 = 25 m',
            '∇z = (−0.002x, −0.004y) = (0.2, 0.2)',
            'Steepest uphill: toward the northeast',
            'Grade = √(0.2² + 0.2²) = 0.283 = 28.3%',
          ],
        },
      },
      { say: 'A grade of 28% is steep: a climb of 28 meters for every 100 meters walked. A real trail would switch back across it rather than go straight up.' },
      { say: 'Notice the unit trick. Height and distance are both in meters, so the gradient has no unit, and 0.283 is the same as 28.3 percent.' },
      {
        check: {
          ask: 'At the point (0, −100), what is the grade of the hill? Use ∇z = (−0.002x, −0.004y).',
          replies: ['20%', '10%', '40%', '4%'],
          right: 2,
          why: 'At (0, −100): zₓ = 0 and z_y = −0.004(−100) = 0.4. The grade is 0.4, which is 40%, and uphill is straight north.',
        },
      },
      { say: 'You need not walk straight up. The directional derivative D_u z = ∇z · u gives the grade along any unit direction u. Along a contour it is 0.' },
      {
        check: {
          ask: 'At the trailhead ∇z = (0.2, 0.2). You walk due east, u = (1, 0). What is the grade you feel?',
          replies: ['0.4', '0.283', '0', '0.2'],
          right: 3,
          why: 'D_u z = (0.2)(1) + (0.2)(0) = 0.2, a 20% climb. That is gentler than the steepest 28.3%, since you are not heading straight uphill.',
        },
      },
      {
        say: 'Question two: is the top a real peak? The gradient is zero at (0, 0). The second derivative test decides, with the numbers from the model.',
        board: {
          title: 'The peak test at (0, 0)',
          lines: [
            '∇z = (0, 0)  at the summit',
            'zₓₓ = −2a = −0.002,   z_yy = −2b = −0.004,   zₓy = 0',
            'D = (−0.002)(−0.004) − 0 = 8 × 10⁻⁶ > 0',
            'D > 0 and zₓₓ < 0: a local maximum, a true peak',
          ],
        },
      },
      { say: 'Question three: the average height. We need the volume above the base level, z = 0, and the footprint area. The footprint is an ellipse.' },
      {
        say: 'Setting z = 0 gives an ellipse, with half-widths 200 m east-west and about 141.4 m north-south. Stretch polar coordinates to fit it.',
        board: {
          title: 'Volume above z = 0',
          lines: [
            'x = 200 r cos θ,  y = 141.4 r sin θ,  0 ≤ r ≤ 1',
            'z = 40(1 − r²),   dA = (200)(141.4) r dr dθ',
            'V = 28,284 · 40 · 2π ∫₀¹ (1 − r²) r dr',
            '∫₀¹ (r − r³) dr = 1/4,   so  V ≈ 1,777,000 m³',
          ],
        },
      },
      { say: 'The footprint area is π(200)(141.4) ≈ 88,900 square meters. Divide the volume by it: the average height is about 20 m, half the summit height.' },
      {
        check: {
          ask: 'What does the average height of 20 m, half the 40 m summit, tell you about this hill’s shape?',
          replies: ['It is a cone, which averages one third of its height', 'It is a bowl-shaped paraboloid, which averages half its height', 'It is a flat-topped plateau', 'The model must be wrong'],
          right: 1,
          why: 'A paraboloid z = h(1 − r²) has average height h/2. A cone would average h/3. So 20 m is just what this shape should give: a nice check.',
        },
      },
      { say: 'Keep a tidy work sheet: the model, the gradient, the test, the volume. Units on every number. If something is wrong later, you can find it quickly.' },
      { pause: 'Questions? Your own hill will not give such round numbers. That is normal. Carry your digits, and round only at the end.' },
      {
        solve: {
          title: 'The grade at the trailhead',
          prompt: 'At (−100, −50), ∇z = (0.2, 0.2). What is the steepest grade there, in percent? Give a decimal.',
          answer: 28.28,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The steepest grade is the length of the gradient.',
            '√(0.2² + 0.2²) = 0.2828.',
          ],
          solution: '|∇z| = √(0.04 + 0.04) = √0.08 ≈ 0.2828, which is 28.28%.',
        },
      },
      {
        solve: {
          title: 'Walking due east',
          prompt: 'At the trailhead, ∇z = (0.2, 0.2). What is the directional derivative walking due east, u = (1, 0)? Give a decimal.',
          answer: 0.2,
          tolerance: 0.005,
          hints: [
            'D_u z = ∇z · u.',
            '0.2 × 1 + 0.2 × 0.',
          ],
          solution: 'D_u z = (0.2)(1) + (0.2)(0) = 0.2. Walking east you climb 20 meters per 100 walked.',
        },
      },
      {
        solve: {
          title: 'Volume of the hill',
          prompt: 'For z = 40 − 0.001x² − 0.002y² above z = 0, the volume is π · 200 · 141.42 · 40 / 2. Compute it in cubic meters.',
          answer: 1777153,
          tolerance: 3000,
          unit: 'm³',
          hints: [
            '200 × 141.42 = 28,284. Times 40 = 1,131,360.',
            'Divide by 2, then multiply by π.',
          ],
          solution: 'π · 28,284 · 40 / 2 = π · 565,680 ≈ 1,777,100 m³ (1,777,153 with the exact 141.4214). It matches the 28,284 · 40 · 2π · (1/4) from the polar set-up.',
        },
      },
      {
        solve: {
          title: 'The average height',
          prompt: 'The hill’s volume is about 1,777,153 m³ and its footprint is about 88,858 m². What is the average height, in meters?',
          answer: 20,
          tolerance: 0.2,
          unit: 'meters',
          hints: [
            'Average height = volume ÷ footprint area.',
            '1,777,153 ÷ 88,858.',
          ],
          solution: '1,777,153 ÷ 88,858 ≈ 20.0 m, which is half of the 40 m summit.',
          after: 'Two routes to the same number: that is the habit of a careful analyst.',
        },
      },
      {
        explain: {
          ask: 'Explain how the gradient and the second derivative test each answer one of your hill questions.',
          look: ['gradient', 'uphill', 'steep', 'peak'],
          model: 'The gradient at the trailhead points uphill and its length is the steepest grade, so it answers how steep and which way. The second derivative test at the summit, where the gradient is zero, uses D and the sign of zₓₓ to say whether the top is a real peak, a pit or a saddle.',
        },
      },
    ],
    recap: [
      'At a trailhead, ∇z points uphill and |∇z| is the steepest grade; the directional derivative ∇z · u is the grade along any direction u.',
      'At the summit, where ∇z = 0, the second derivative test (D > 0 and zₓₓ < 0) shows a true peak.',
      'Average height is the volume above the base divided by the footprint area. Do it two ways and keep your units on every number.',
    ],
    words: [
      { term: 'grade', means: 'the steepness of ground as rise over run, written as a percent' },
      { term: 'footprint', means: 'the area on the map that the hill covers' },
      { term: 'average height', means: 'volume divided by footprint area' },
      { term: 'work sheet', means: 'a tidy page showing every step, so errors can be found' },
    ],
    homework: {
      deed: 'Project step 2: fit your model and answer your three questions',
      how: '1. From your table, find h, a and b for your hill. 2. At your own trailhead, find the height, the gradient, the steepest grade as a percent, and the grade along the path you would actually walk. 3. Use the second derivative test at the summit. 4. Estimate the average height as half the summit height above the base, then check it with a double integral or a spreadsheet. Keep units on everything.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math203-15',
    title: 'Your project, step 3: check and improve the model',
    minutes: 13,
    goals: [
      'Test a model on spare points and compute residuals and relative errors',
      'Read a pattern in the residuals and improve the model for a reason',
      'Run sanity checks and say how uncertain the results are',
    ],
    steps: [
      {
        say: 'A model you have not checked is a guess. Today you test your hill against the heights you held back, then improve it only for a reason.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Residual = measured − predicted',
            'Test on spare points you did NOT fit',
            'Relative error = |residual| / measured',
            'Change the model only for a reason',
          ],
        },
      },
      { say: 'Why spare points? A model always fits the points used to build it. Only points it never saw can tell you whether it works anywhere else.' },
      { say: 'Hold them back from the very start. If you peek at a spare point while fitting, it stops being spare, and your check no longer means anything.' },
      {
        say: 'Our first spare point is (100, 100). The model predicts 10 meters. The map says 12. The difference is a residual, and we turn it into a percent.',
        board: {
          title: 'A residual',
          lines: [
            'Predicted z(100, 100) = 40 − 10 − 20 = 10 m',
            'Measured: 12 m',
            'Residual = 12 − 10 = 2 m',
            'Relative error = 2 / 12 ≈ 16.7%',
          ],
        },
      },
      {
        check: {
          ask: 'At another spare point the model predicts 10 m and the map says 8 m. What is the relative error, measured against the map?',
          replies: ['25%', '20%', '2%', '80%'],
          right: 0,
          why: 'The residual is 8 − 10 = −2 m, and 2/8 = 0.25, which is 25%. Dividing by the prediction instead (2/10) would give 20%; we divide by the measured value.',
        },
      },
      { say: 'Our success rule from lesson 13 said within 10%. At 16.7% and 25% the model fails. That is not a disaster. It is the point of checking.' },
      { say: 'A failed check is information, not a grade. Professionals fail their first check all the time. What matters is what you do next, and writing it down.' },
      {
        say: 'Look at all four spare points together. Random errors would have mixed signs. Here the sign follows a pattern, which means something is missing.',
        board: {
          title: 'Reading the residuals',
          lines: [
            '(100, 100):    +2',
            '(−100, −100):  +2',
            '(−100, 100):   −2',
            '(100, −100):   −2',
            'Positive when x and y match in sign: look at x·y',
          ],
        },
      },
      {
        check: {
          ask: 'The residuals are positive where x and y have the same sign and negative where they differ. What should you add to the model?',
          replies: ['A c·x·y term', 'A larger h', 'Nothing; it is random', 'More decimals in a and b'],
          right: 0,
          why: 'The sign of x·y matches the pattern exactly, so a term c·x·y can correct it. A larger h would shift every residual the same way; the signs here are mixed.',
        },
      },
      { say: 'Fit the new number from one spare point. At (100, 100), xy = 10,000, so we need 10 + 10,000c = 12. That gives c = 0.0002.' },
      {
        say: 'Check the other spare points. At (−100, 100), xy is −10,000, so the model gives 10 − 2 = 8, matching the map. Now recompute the trailhead.',
        board: {
          title: 'The improved model',
          lines: [
            'z = 40 − 0.001x² − 0.002y² + 0.0002xy',
            '∇z = (−0.002x + 0.0002y, −0.004y + 0.0002x)',
            'Trailhead (−100, −50): ∇z = (0.19, 0.18)',
            'Grade = √(0.19² + 0.18²) = 0.262 = 26.2%  (was 28.3%)',
            'Peak test: D = 8×10⁻⁶ − (0.0002)² > 0: still a peak',
          ],
        },
      },
      { say: 'Notice what changed. The grade moved from 28.3% to 26.2%, and the summit is still a peak. Reporting both shows how much the fix mattered.' },
      {
        check: {
          ask: 'You first fitted c using the point (100, 100). To be honest about the test, which points should you now judge the new model on?',
          replies: ['Only (100, 100)', 'The other three spare points', 'The points you used for a and b', 'No points at all'],
          right: 1,
          why: 'A model always fits the point used to build it. The honest test uses spare points it has not seen: here the other three. Real data will leave small residuals; record them, do not hide them.',
        },
      },
      {
        say: 'Now sanity checks. Units: a gradient is meters per meter, so it has no unit; we write it as a percent. Sign: uphill must point toward the summit.',
        board: {
          title: 'Sanity checklist',
          lines: [
            'Units on every number; grade as a percent',
            'Uphill points toward the summit',
            'Size: is 26% plausible for a hill? yes; 260%: no',
            'Heights stay above 0 inside the footprint',
            'Volume done two ways agrees',
          ],
        },
      },
      { say: 'Say how sure you are. Map heights are good to about half an interval, so a smaller miss is no real failure. A wrong h shifts heights, not gradients.' },
      { pause: 'Questions? Your real data will be messier than our example, and a model that fits imperfectly is normal. What matters is that you can say how well.' },
      {
        solve: {
          title: 'A relative error',
          prompt: 'The model predicts 10 m at (100, 100). The map says 12 m. What is the relative error against the map, as a percent? Give a decimal.',
          answer: 16.7,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The residual is 12 − 10 = 2 m.',
            '2 ÷ 12 × 100.',
          ],
          solution: 'Residual = 2 m. Relative error = 2/12 = 0.1667, which is 16.7%.',
        },
      },
      {
        solve: {
          title: 'The improved grade',
          prompt: 'With the improved model, ∇z at the trailhead is (0.19, 0.18). What is the steepest grade, in percent? Give a decimal.',
          answer: 26.17,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The grade is the length of the gradient.',
            '√(0.19² + 0.18²) = √0.0685.',
          ],
          solution: '√(0.0361 + 0.0324) = √0.0685 ≈ 0.2617, which is 26.2%.',
        },
      },
      {
        solve: {
          title: 'A test at a new point',
          prompt: 'The improved model is z = 40 − 0.001x² − 0.002y² + 0.0002xy. What height does it predict at (100, −100), in meters?',
          answer: 8,
          unit: 'meters',
          hints: [
            'The first three terms give 40 − 10 − 20 = 10.',
            'The last is 0.0002 × (100)(−100).',
          ],
          solution: '40 − 10 − 20 + 0.0002(−10,000) = 10 − 2 = 8 m, matching the map’s 8.',
          after: 'That agreement is only meaningful because we fitted c at a different point.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a pattern in the residuals tell you, and why test on points you did not fit?',
          example: 'A pattern means the model is missing something systematic, so I look for a term that matches it. I test on points I did not fit because any model matches the points it was built from.',
        },
      },
    ],
    recap: [
      'Residual = measured − predicted, and relative error = |residual| ÷ measured. Test only on spare points you did not fit.',
      'A pattern in the residuals (here, signs that follow x·y) means something is missing. Add a term for a reason, refit, test on other spare points.',
      'Sanity-check units, signs, sizes and two routes to the same number, and say how uncertain the heights were.',
    ],
    words: [
      { term: 'residual', means: 'measured value minus predicted value' },
      { term: 'relative error', means: 'the size of an error as a share of the true value' },
      { term: 'uncertainty', means: 'how far a reading could be off, such as ± half a contour interval' },
      { term: 'cross term', means: 'a term like c·x·y that mixes two variables' },
      { term: 'sanity check', means: 'a quick test that a result is the right size, sign and unit' },
    ],
    homework: {
      deed: 'Project step 3: test your model on spare points and improve it',
      how: '1. Use your model to predict the heights at your four spare corner points. 2. Write the residual and relative error at each in a table. 3. Compare against your success rule from step 1. 4. If the residuals show a pattern, try one new term, refit it from one point, and recheck the others. Write what changed in your grade and in your peak test, and how uncertain your heights are.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math203-16',
    title: 'Your project, step 4: finish it and show it',
    minutes: 12,
    goals: [
      'Put the hill report on one page that leads with the answer',
      'Write an honest résumé bullet and a 60-second interview story',
      'Name your next steps in math and tools',
    ],
    steps: [
      {
        say: 'You have a model, answers and a check. Now finish it so someone else can read it in a minute. That turns work into something you can show.',
        board: {
          title: 'Finish and Show',
          lines: [
            'One page: question, data, model, results, check, limits',
            'Lead with the answer; units on every number',
            'Say what you are unsure of',
            'Then: résumé line, portfolio, interview story',
          ],
        },
      },
      { say: 'Think of the reader: a classmate, an employer, or you in a year. They want the answer first, then reasons to trust it, then the limits. One page.' },
      {
        say: 'Here is a layout that works for almost any technical report, in any field. Fill in each box with a sentence or two, a table or a picture.',
        board: {
          title: 'The one-page report',
          lines: [
            '1. Title and one-sentence answer',
            '2. Data: the map screenshot with scale, and your table',
            '3. Model: the formula and how you fitted it',
            '4. Results: grade, peak test, average height',
            '5. Check and limits: errors, what you would do next',
          ],
        },
      },
      { say: 'Lead with the answer. For our hill: about 26 percent uphill toward the northeast at the trailhead, a true peak, and an average height near 20 meters.' },
      {
        check: {
          ask: 'Which is the best first line of the report?',
          replies: ['First I downloaded a map and then I read some numbers off it.', 'At the trailhead the hill climbs about 26% toward the northeast; the top is a true peak.', 'Calculus III is a very interesting subject.', 'The model is z = h − a x² − b y² + c x y.'],
          right: 1,
          why: 'A reader wants the answer first, in plain words and with a number. The method comes later in the page. The formula alone says nothing about the hill.',
        },
      },
      { say: 'Now the résumé. Employers read short lines that start with a verb, name the tools and carry a result. It must be true: never claim more than you did.' },
      {
        say: 'Here is a bullet for this project. Notice the verb, the tools from this class, the check and the honest scale. Use your own numbers.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Modeled a local hill from USGS topographic data using',
            'partial derivatives, gradients and a double integral;',
            'tested it on four spare map heights and improved it',
            'when the residuals showed a pattern.',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest and still honest for this project?',
          replies: ['Expert in all of multivariable calculus', 'Did a hill project', 'Modeled a local hill from map data with gradients and integrals, tested on spare points', 'Built software used by thousands'],
          right: 2,
          why: 'It names what you did, the math used and the check, all true. “Expert” and “thousands” claim more than you did, and “did a hill project” says nothing a reader can use.',
        },
      },
      { say: 'For a portfolio, save the page as a PDF or a Google Doc with a link anyone can open. Add the map screenshot and your sheet. A link beats a promise.' },
      { say: 'Keep your work sheet too. If anyone asks how you got a number, you can open it and show every step. That builds trust quickly.' },
      { say: 'In an interview, you tell it as a short story: the problem, what you did, the result, and what you would do next. About sixty seconds, in plain words.' },
      { say: 'Do not memorize it word for word. Know the four beats, and say them the way you would tell a friend. Pauses are fine.' },
      {
        say: 'Here is the story for our hill. Practice yours aloud once, with a timer. You will be surprised how much shorter it is than you think.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Problem: how steep is the hill by my trailhead?',
            'Action: fitted a bowl-shaped model to map heights',
            'Result: about 26% toward the northeast; a true peak',
            'Next: more points, or a fit by least squares',
          ],
        },
      },
      {
        check: {
          ask: 'Your next project has fifty height readings, not nine. Which tool will fit a model to all of them best?',
          replies: ['Fitting by hand through three points', 'Least squares, which is linear algebra', 'Guessing the numbers', 'Using only the summit'],
          right: 1,
          why: 'Least squares finds the model that makes the total squared miss smallest over all the points, and linear algebra is how it is solved. You already met the idea in the loss of lesson 9.',
        },
      },
      { say: 'Where next? Linear algebra, here in the Ivy Room, powers least squares. Differential equations covers change in time. Then try Python and NumPy.' },
      { pause: 'Questions about the report, the résumé line or the story? Finishing and sharing this project is worth more than another lesson. Send it to one person.' },
      {
        solve: {
          title: 'Check the average height',
          prompt: 'In your report you say the hill averages half its summit height. The summit is 40 m. What average height, in meters, goes in the report?',
          answer: 20,
          unit: 'meters',
          hints: [
            'A bowl-shaped paraboloid averages half its height.',
            '40 ÷ 2.',
          ],
          solution: 'Half of 40 m is 20 m. The volume divided by the footprint area gave the same.',
        },
      },
      {
        code: {
          title: 'Your headline and résumé bullet',
          kind: 'write',
          prompt: 'Write three to six sentences: the headline answer with numbers, one honest résumé bullet, and one limit.',
          starter: '',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Two to six sentences', sentences: [2, 6] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the math you used', uses: 'gradient|partial|integral|derivative', flags: 'i' },
            { name: 'Does not oversell', lacks: 'expert|world-class|revolutionary|genius', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|uncertain|error|accura|assum|only', flags: 'i' },
          ],
          hints: [
            'Start with the answer in plain words and a number, such as the grade at the trailhead.',
            'Then one résumé line with a verb and the math you used, and one honest limit such as how well the heights were read.',
          ],
          solution: 'At the trailhead the hill climbs about 26 percent toward the northeast, and the top is a true peak with an average height near 20 meters. Résumé bullet: Modeled a local hill from USGS topographic data using partial derivatives, gradients and a double integral, then tested it on four spare map heights and improved it when the errors showed a pattern. Limit: heights were read from contours to about 5 meters.',
          review: 'Look for the answer up front with a number, a résumé line that starts with a verb and names the math, an honest scale, and one stated limit.',
          after: 'Send that page to someone. A finished project that one person has read beats a perfect one nobody has.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would tell the story of your project in an interview, in about a minute.',
          look: ['problem', 'model', 'result', 'next'],
          model: 'I would start with the question: how steep is the hill at my trailhead. Then I would say I fitted a simple bowl-shaped model to heights from a topographic map, used the gradient and a double integral to answer, and checked it on spare points. The result is the grade and that the top is a peak, and the next step is more data and a least-squares fit.',
        },
      },
    ],
    recap: [
      'Put the report on one page: the answer first, then data, model, results, and the check with its limits. Units on every number.',
      'A résumé bullet starts with a verb, names the tools and the check, and says no more than you did. Save the report as a PDF or a link for a portfolio.',
      'Tell the project in sixty seconds: problem, action, result, next. Next steps: linear algebra, differential equations, Python with NumPy.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that others can open and read' },
      { term: 'résumé bullet', means: 'a short line that starts with a verb and shows what you did' },
      { term: 'headline', means: 'the one-sentence answer that opens a report' },
      { term: 'least squares', means: 'fitting a model by making the total squared miss smallest' },
    ],
    homework: {
      deed: 'Project step 4: finish the one-page report and send it to someone',
      how: '1. Put your hill report on one page: a title with the one-sentence answer, your map screenshot with its scale, the data table, the model, your three results, and your check with limits. 2. Save it as a PDF or a Google Doc with a link. 3. Write one honest résumé bullet and practice the 60-second story aloud once with a timer. 4. Send the page to one real person, a friend, a teacher or a mentor, and ask for one question about it.',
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
  {
    ask: 'z = x² + y with x = 3t and y = t². What is dz/dt at t = 1?',
    replies: ['20', '12', '8', '18'],
    right: 0,
    why: 'dz/dt = 2x(3) + 1(2t). At t = 1, x = 3, so it is 2·3·3 + 2 = 20. Check: z = 9t² + t² = 10t², and 20t at t = 1 is 20.',
  },
  {
    ask: 'The curve x² − y² = 3 passes through (2, 1). What is dy/dx there?',
    replies: ['−2', '1/2', '2', '−1/2'],
    right: 2,
    why: 'F = x² − y² − 3, so Fₓ = 2x = 4 and F_y = −2y = −2. Then dy/dx = −Fₓ/F_y = −4/(−2) = 2.',
  },
  {
    ask: 'For f = x²y at (3, 2), use the partials to estimate f(3.1, 1.9).',
    replies: ['18.9', '18.3', '17.7', '18.0'],
    right: 1,
    why: 'f(3, 2) = 18, fₓ = 2xy = 12 and f_y = x² = 9. The estimate is 18 + 12(0.1) + 9(−0.1) = 18.3. (The exact value is 18.26.)',
  },
  {
    ask: 'What is the largest value of xy when x + 3y = 12?',
    replies: ['9', '6', '18', '12'],
    right: 3,
    why: '(y, x) = λ(1, 3) gives x = 3y. Then 3y + 3y = 12, so y = 2, x = 6 and xy = 12. Check another point, (3, 3): 9, which is less.',
  },
  {
    ask: 'An aluminum plate is 10 in² and 0.5 in thick. Aluminum is about 0.098 lb per in³. What does it weigh?',
    replies: ['0.49 lb', '4.9 lb', '0.049 lb', '0.98 lb'],
    right: 0,
    why: 'Volume = 10 × 0.5 = 5 in³. Weight = 0.098 × 5 = 0.49 lb. Carrying the units (lb/in³ × in³ = lb) confirms the set-up.',
  },
  {
    ask: 'The region is 0 ≤ x ≤ y ≤ 2, set up as dy dx. How is it written as dx dy?',
    replies: ['y from 0 to 2, x from y to 2', 'x from 0 to y, y from 0 to 2', 'y from 0 to 2, x from 0 to y', 'x from 0 to 2, y from 0 to x'],
    right: 2,
    why: 'At each height y, x runs from the left edge x = 0 to the line x = y, and y runs from 0 to 2. The outer limits must be plain numbers.',
  },
  {
    ask: 'A map has a 20-foot contour interval, and two neighboring lines are 500 feet apart on the ground. What is the slope?',
    replies: ['2%', '4%', '10%', '25%'],
    right: 1,
    why: 'Slope = rise ÷ run = 20 ÷ 500 = 0.04, which is 4%. A wrong scale reading would ruin it, so check the scale bar first.',
  },
  {
    ask: 'Using Green’s theorem, what is ∮ F · dr counterclockwise around a 3 by 2 rectangle for F = (−y, x)?',
    replies: ['6', '10', '18', '12'],
    right: 3,
    why: 'Q_x − P_y = 1 − (−1) = 2, so the loop integral is 2 × area = 2 × 6 = 12.',
  },
  {
    ask: 'In gradient descent, m = 1, the learning rate is 0.1 and the gradient ∂L/∂m is −4. What is the new m?',
    replies: ['0.6', '−3', '1.4', '4.1'],
    right: 2,
    why: 'new m = 1 − 0.1(−4) = 1 + 0.4 = 1.4. A negative gradient means the loss falls as m grows, so m goes up.',
  },
  {
    ask: 'Your hill model’s errors at four spare points are +2, +2, −2, −2, and the sign follows x·y. What should you try?',
    replies: ['Add a c·x·y term and refit it from one point', 'Raise the summit height h', 'Say the errors are random', 'Test on the points you used to fit'],
    right: 0,
    why: 'A pattern in the residuals means something systematic is missing, and x·y matches it. Raising h shifts all residuals together, and errors at fitted points prove nothing.',
  },
];
