// MATH 301 — Differential Equations. Professor Folake Ogunbanjo, the Ivy Room,
// in the Hall of Mathematics & Physics. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math301-1',
    title: 'First-order equations and slope fields',
    minutes: 13,
    goals: [
      'Read a slope field and say how a solution behaves',
      'Solve a separable equation, with an initial condition',
      'Solve a linear first-order equation with an integrating factor',
    ],
    steps: [
      {
        say: 'A differential equation describes how something changes. Solve it, and you get the thing itself. Today: the simplest kind, first order.',
        board: {
          title: 'First-Order Equations',
          lines: [
            'The equation gives the rate of change',
            'Slope fields: see the answer without solving',
            'Separable equations: split and integrate',
            'Linear equations: the integrating factor',
          ],
        },
      },
      { say: 'Start with coffee. It is 90 degrees Celsius in a 20-degree room. It cools fast at first, and more slowly as it nears room temperature.' },
      {
        say: 'Newton noticed the rate of cooling is proportional to the gap between the coffee and the room. That sentence is already the equation.',
        board: {
          title: 'Newton’s law of cooling',
          lines: [
            'dT/dt = −k (T − 20)',
            'T = temperature, t = minutes, k > 0 a constant',
            'Hot coffee: T − 20 > 0, so dT/dt < 0 (cooling)',
            'T = 20 makes dT/dt = 0: it stops changing',
          ],
        },
      },
      { say: 'A solution is a function T(t) that makes the equation true for every t. Because integration brings a constant, there is a whole family of solutions.' },
      { say: 'An initial condition, like T(0) = 90, picks one member of the family. Equation plus initial condition is called an initial value problem.' },
      {
        say: 'Before solving, you can draw. A slope field puts a short arrow at every point, with the slope the equation gives. Solutions follow the arrows.',
      },
      {
        check: {
          ask: 'For dy/dx = x − y, what slope does the field show at the point (1, 3)?',
          replies: ['4', '2', '−2', '3'],
          right: 2,
          why: 'Put x = 1 and y = 3 into the right side: 1 − 3 = −2. The arrow at that point tilts downward with slope −2.',
        },
      },
      {
        say: 'Now solving. An equation is separable if you can get all the y on one side with dy and all the x on the other with dx. Then integrate both sides.',
        board: {
          title: 'Separable: dy/dx = xy',
          lines: [
            'dy/y = x dx',
            'ln|y| = x²/2 + C',
            'y = A e^(x²/2)     (A = ±e^C)',
            'With y(0) = 2:  A = 2, so y = 2e^(x²/2)',
            'Also y = 0 is a solution, lost when we divided by y',
          ],
        },
      },
      { say: 'Watch the division by y. If y can be zero, check that case by itself. Here y = 0 works, and it is the A = 0 member of the family.' },
      {
        say: 'Back to the coffee. Separate: dT/(T − 20) = −k dt. Integrate: ln|T − 20| = −kt + C. So T = 20 + A e^(−kt). Now fit the data.',
        board: {
          title: 'Fitting the coffee',
          lines: [
            'T(0) = 90:  20 + A = 90, so A = 70',
            'T(5) = 70:  20 + 70e^(−5k) = 70',
            'e^(−5k) = 5/7, so k = ln(1.4)/5 ≈ 0.067 per minute',
            'T(t) = 20 + 70e^(−kt)',
            'Check: T(0) = 90 and T(5) = 20 + 70(5/7) = 70  ✓',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these first-order equations is separable?',
          replies: [
            'dy/dx = x + y',
            'dy/dx = sin(x)·y²',
            'dy/dx = y + sin(y)·x',
            'dy/dx = (x + y)²',
          ],
          right: 1,
          why: 'sin(x)·y² splits into a function of x times a function of y, so dy/y² = sin x dx. The others mix x and y in a sum, and cannot be pulled apart that way.',
        },
      },
      { pause: 'Any questions so far? The step that trips people up is the constant. Ask if it is not clear how A appears.' },
      {
        say: 'Some equations are linear instead: y′ + P(x)y = Q(x). The trick is a multiplier that turns the left side into one product rule.',
        board: {
          title: 'Integrating factor: y′ + 2y = e^(−x)',
          lines: [
            'μ(x) = e^(2x)    (e to the integral of P)',
            '(e^(2x) y)′ = e^(2x)·y′ + 2e^(2x)·y = e^(2x)·e^(−x) = e^x',
            'e^(2x) y = e^x + C',
            'y = e^(−x) + C e^(−2x)',
            'With y(0) = 3:  C = 2',
          ],
        },
      },
      { say: 'Why does it work? Multiplying by e^(2x) turns the left side into the derivative of e^(2x)y, the product rule backward. Then you just integrate.' },
      {
        check: {
          ask: 'For y′ + 3y = x, which integrating factor makes the left side one derivative?',
          replies: ['e^(−3x)', 'e^x', '3x', 'e^(3x)'],
          right: 3,
          why: 'The factor is e raised to the integral of the coefficient 3, which is e^(3x). Then (e^(3x)y)′ = e^(3x)y′ + 3e^(3x)y, exactly the left side times e^(3x).',
        },
      },
      { say: 'Check any answer by differentiating it. For y = e^(−x) + 2e^(−2x): y′ = −e^(−x) − 4e^(−2x), and y′ + 2y comes out to e^(−x). Always verify.' },
      {
        lab: {
          title: 'A slope field on brass arrows',
          at: 0,
          intro: 'Come to the demonstration table. A board of brass arrows is set for dy/dt = y(4 − y), a population limited by its food. We read it together.',
          steps: [
            { do: 'Read the arrow at y = 1', see: 'The slope is 1(4 − 1) = 3. A steep upward tilt: the population is growing fast.' },
            { do: 'Read the arrows at y = 2 and y = 3', see: 'The slopes are 4 and 3. The steepest arrow is at y = 2, halfway up. Beyond that the arrows flatten.' },
            {
              do: 'Read the arrow at y = 5',
              ask: 'What is the slope at y = 5?',
              replies: ['−5', '5', '0'],
              right: 0,
              why: 'The slope is 5(4 − 5) = −5. Above 4 the population exceeds what food supports, so it falls.',
            },
            { do: 'Read the arrow at y = 4', see: 'The slope is zero: a flat arrow. A solution starting exactly at y = 4 never moves. That is an equilibrium.' },
            {
              do: 'Draw a solution starting at y = 1',
              ask: 'What does the curve do over a long time?',
              replies: ['Rises, then levels off near 4', 'Rises forever', 'Falls to 0'],
              right: 0,
              why: 'It climbs, steepest near y = 2, then flattens as the arrows flatten near 4. It approaches 4 but never crosses it.',
            },
          ],
          record: 'In your own words: what can a slope field tell you without solving the equation?',
          after: 'You just learned the long-term fate of a population without solving anything. That is the power of the picture.',
        },
      },
      {
        solve: {
          title: 'The coffee in ten minutes',
          prompt: 'The coffee follows T(t) = 20 + 70e^(−kt) with e^(−5k) = 5/7. What is its temperature after 10 minutes, in degrees Celsius?',
          answer: 55.71,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            'Ten minutes is two five-minute steps, so e^(−10k) = (e^(−5k))² = (5/7)².',
            '(5/7)² = 25/49 ≈ 0.5102. So T = 20 + 70 × 0.5102.',
          ],
          solution: 'e^(−10k) = (5/7)² = 25/49. T(10) = 20 + 70 × 25/49 = 20 + 35.71 = 55.71 °C. Check: the temperature fell from 90 to 70 in the first 5 minutes and from 70 to 55.71 in the next 5, a smaller drop, as the gap shrinks.',
          after: 'About 55.7 degrees. The gap shrinks by the same fraction in every equal span of time. That is exponential decay.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you solve a separable equation, and how is an integrating factor different?',
          example: 'Separable: move all y to one side and all x to the other, then integrate both. Integrating factor: for y′ + Py = Q, multiply by e to the integral of P, so the left side is one derivative.',
        },
      },
    ],
    recap: [
      'A differential equation gives a rate of change. A solution is a function, and an initial condition picks one member of the family.',
      'A slope field shows solutions without solving: they follow the arrows, and flat arrows mark equilibria.',
      'Separable equations split and integrate. Linear ones, y′ + Py = Q, use the integrating factor e to the integral of P.',
    ],
    words: [
      { term: 'differential equation', means: 'an equation involving a function and its derivatives' },
      { term: 'initial condition', means: 'the value of the solution at a starting point, which picks one solution' },
      { term: 'slope field', means: 'a picture with a short arrow of the right slope at every point' },
      { term: 'separable', means: 'able to be rearranged so each variable sits on its own side' },
      { term: 'integrating factor', means: 'a multiplier that turns the left side of a linear equation into one derivative' },
      { term: 'equilibrium', means: 'a constant solution, where the rate of change is zero' },
    ],
    homework: {
      deed: 'Sketch a slope field by hand for dy/dx = x − y',
      how: 'On graph paper draw a grid, from −2 to 2 each way. At each integer point compute x − y and draw a short arrow with that slope. Then sketch two solution curves that follow the arrows.',
      link: 'https://www.khanacademy.org/math/differential-equations/first-order-differential-equations',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math301-2',
    title: 'Second-order equations and oscillation',
    minutes: 14,
    goals: [
      'Solve ay″ + by′ + cy = 0 using the characteristic equation',
      'Say what the roots mean: growth, decay or oscillation',
      'Model a spring and classify its damping',
    ],
    steps: [
      {
        say: 'Hang a weight on a spring and let go. It bobs up and down. Force gives acceleration, a second derivative. That is second order.',
        board: {
          title: 'Second-Order Equations',
          lines: [
            'ay″ + by′ + cy = 0',
            'Guess y = e^(rt): get the characteristic equation',
            'Three cases for the roots',
            'The spring: oscillation and damping',
          ],
        },
      },
      { say: 'Newton says mass times acceleration is force. For a spring the force pulls back in proportion to the stretch, and friction pushes against the motion.' },
      {
        say: 'Put those together. With stretch y, the equation is m y″ + c y′ + k y = 0. That one equation describes shock absorbers, door closers and bridge decks.',
        board: {
          title: 'The spring equation',
          lines: [
            'm y″ + c y′ + k y = 0',
            'm = mass,  k = spring stiffness,  c = damping',
            'y″ = acceleration,  y′ = velocity',
            'Linear and constant coefficients: solvable by a guess',
          ],
        },
      },
      {
        say: 'The guess: y = e^(rt). Then y′ = r e^(rt) and y″ = r² e^(rt). Every term has e^(rt), never zero, so divide it out. Plain algebra is left.',
        board: {
          title: 'y″ − 5y′ + 6y = 0',
          lines: [
            'r² − 5r + 6 = 0   (characteristic equation)',
            '(r − 2)(r − 3) = 0,  so r = 2 and r = 3',
            'y = C1 e^(2t) + C2 e^(3t)',
            'y(0) = 1 and y′(0) = 0:  C1 + C2 = 1,  2C1 + 3C2 = 0',
            'C2 = −2, C1 = 3:  y = 3e^(2t) − 2e^(3t)',
          ],
        },
      },
      { say: 'Two constants need two conditions: where it starts and how fast it moves. Without both, a second-order equation has a whole family of answers.' },
      {
        check: {
          ask: 'What is the general solution of y″ − 3y′ + 2y = 0?',
          replies: [
            'C1 e^(−t) + C2 e^(−2t)',
            'C1 e^(t) + C2 e^(2t)',
            'C1 e^(3t) + C2 e^(2t)',
            'C1 cos t + C2 sin 2t',
          ],
          right: 1,
          why: 'r² − 3r + 2 = (r − 1)(r − 2) = 0, so r = 1 and r = 2. Each root gives one exponential, and the general solution is their combination.',
        },
      },
      {
        say: 'The characteristic equation is a quadratic, so there are three outcomes: two real roots, one repeated root, or a complex pair. Each has its own shape.',
        board: {
          title: 'Three cases',
          lines: [
            'Distinct real r1, r2:  C1 e^(r1 t) + C2 e^(r2 t)',
            'Repeated r:  (C1 + C2 t) e^(rt)',
            'Complex r = α ± βi:  e^(αt)(C1 cos βt + C2 sin βt)',
            'The real part α decides growth or decay',
            'The imaginary part β decides how fast it oscillates',
          ],
        },
      },
      { say: 'Example of the complex case: y″ + 4y = 0. The roots are r = ±2i, so α = 0 and β = 2. The solution is C1 cos 2t + C2 sin 2t: pure oscillation, forever.' },
      {
        say: 'A spring with no friction has m y″ + k y = 0, so it oscillates at ω = √(k/m) radians a second, and its period is 2π/ω. A stiffer spring is faster.',
        board: {
          title: 'The undamped spring',
          lines: [
            'y″ + (k/m) y = 0,   ω = √(k/m)',
            'y = C1 cos ωt + C2 sin ωt',
            'Period T = 2π/ω',
            'm = 1 kg, k = 4 N/m: ω = 2, T = π ≈ 3.14 s',
          ],
        },
      },
      {
        check: {
          ask: 'A mass of 1 kg hangs on a spring with k = 9 N/m, with no damping. What is the period?',
          replies: ['2π/3 ≈ 2.09 s', '2π ≈ 6.28 s', '3 s', 'π/3 ≈ 1.05 s'],
          right: 0,
          why: 'ω = √(9/1) = 3 rad/s, and the period is 2π/ω = 2π/3, about 2.09 seconds. The 3 is a frequency, not a time.',
        },
      },
      {
        say: 'Now add friction. The sign of c² − 4mk decides. Negative: swings that shrink. Zero: a return with no overshoot. Positive: a slow creep back.',
        board: {
          title: 'Damping (m = 1)',
          lines: [
            'y″ + 2y′ + 5y = 0:  r = −1 ± 2i   underdamped',
            'y″ + 4y′ + 4y = 0:  r = −2 twice   critically damped',
            'y″ + 5y′ + 4y = 0:  r = −1, −4   overdamped',
            'c² − 4mk < 0, = 0, > 0 respectively',
            'The real part is negative: every case decays',
          ],
        },
      },
      { say: 'A door closer is tuned near critical damping. Too little, and the door swings back and forth. Too much, and it takes forever to shut.' },
      { pause: 'Any questions so far? The three cases are easy to mix up. Ask now if the damping table needs another look.' },
      { say: 'One last idea: resonance. Push a swing in time with its natural rhythm and the swing grows. Push at the wrong rhythm and it does not.' },
      { say: 'Books often blame resonance for the Tacoma Narrows bridge in 1940. Engineers now say aeroelastic flutter: wind fed energy into the deck’s own motion.' },
      {
        lab: {
          title: 'A weight on a spring at the model shelf',
          at: 2,
          intro: 'Come to the model shelf. A 1 kg brass weight hangs from a spring rig with a stiffness dial and an oil damper. We start without the damper.',
          steps: [
            { do: 'Set k = 4 and pull the weight down, release', see: 'It bobs up and down without ever stopping. One full swing takes about 3.14 seconds, which is π.' },
            {
              do: 'Turn the dial to k = 16',
              ask: 'How long does a swing take now?',
              replies: ['About half as long, π/2 ≈ 1.57 s', 'Four times as long', 'The same'],
              right: 0,
              why: 'ω = √16 = 4, so the period is 2π/4 = π/2. Four times the stiffness doubles the frequency and halves the period.',
            },
            { do: 'Set k = 4 again, lower the damper to c = 1 and release', see: 'The weight still bobs, but each swing is smaller than the last, dying away. That is underdamped.' },
            { do: 'Set the damper to c = 6', see: 'The weight sags back to rest slowly and never crosses the middle. That is overdamped.' },
            {
              do: 'Tune the damper to return fastest without overshoot',
              ask: 'Which setting, for k = 4 and m = 1, is critical damping?',
              replies: ['c = 4', 'c = 2', 'c = 8'],
              right: 0,
              why: 'Critical damping is where c² = 4mk, so c² = 16 and c = 4. The characteristic equation r² + 4r + 4 has the double root −2.',
            },
          ],
          record: 'In your own words: what changes about the motion as damping goes from small to large?',
          after: 'Small damping rings, critical damping settles fastest, and heavy damping crawls. Engineers tune to the middle one.',
        },
      },
      {
        solve: {
          title: 'The natural frequency',
          prompt: 'A 2 kg mass hangs on a spring of stiffness 32 N/m, with no damping: `2y″ + 32y = 0`. What is the angular frequency ω, in radians per second?',
          answer: 4,
          unit: 'rad/s',
          hints: [
            'Divide through by 2: y″ + 16y = 0. Compare with y″ + ω²y = 0.',
            'ω² = 16, so ω is the positive square root of 16.',
          ],
          solution: 'Divide by 2: y″ + 16y = 0. The characteristic equation is r² + 16 = 0, so r = ±4i, and ω = 4 rad/s. Equivalently ω = √(k/m) = √(32/2) = √16 = 4. The period is 2π/4 = π/2, about 1.57 seconds.',
          after: 'Four radians per second. A heavier mass would slow it, and a stiffer spring would speed it up.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how the roots of the characteristic equation tell you whether a spring oscillates, and whether it dies out.',
          look: ['complex', 'real part', 'oscillate', 'decay'],
          model: 'If the roots are complex, the solution oscillates, at a rate set by the imaginary part. The real part sets the growth or decay: negative means the motion dies out. Real roots mean no oscillation at all, only exponential change.',
        },
      },
    ],
    recap: [
      'For ay″ + by′ + cy = 0, try y = e^(rt) and solve the characteristic equation ar² + br + c = 0.',
      'Distinct real roots, a repeated root, or a complex pair each give their own form. The real part gives growth or decay, the imaginary part oscillation.',
      'A spring m y″ + c y′ + k y = 0 oscillates at ω = √(k/m). The sign of c² − 4mk gives underdamped, critical or overdamped.',
    ],
    words: [
      { term: 'characteristic equation', means: 'the quadratic ar² + br + c = 0 from the guess y = e^(rt)' },
      { term: 'angular frequency', means: 'ω, the oscillation rate in radians per second' },
      { term: 'period', means: 'the time for one full oscillation, 2π/ω' },
      { term: 'underdamped', means: 'damped enough to shrink the swings, but still oscillating' },
      { term: 'critically damped', means: 'just enough damping to return to rest fastest without overshoot' },
      { term: 'overdamped', means: 'so much damping that it returns slowly, with no oscillation' },
      { term: 'resonance', means: 'large response when a push matches the natural frequency' },
    ],
    homework: {
      deed: 'Time a real pendulum or bouncing weight and compare with theory',
      how: 'Hang a weight on a string, 1 meter long. Time ten swings with a phone stopwatch and divide by ten. Theory for small swings says T = 2π√(L/g), about 2.0 seconds for 1 m (g = 9.8 m/s²). Compare.',
      link: 'https://www.khanacademy.org/math/differential-equations/second-order-differential-equations',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math301-3',
    title: 'Systems of equations and stability',
    minutes: 14,
    goals: [
      'Write a system x′ = Ax and solve it with eigenvalues and eigenvectors',
      'Classify an equilibrium as a node, saddle, spiral or center',
      'Test the stability of an equilibrium, including for a nonlinear system',
    ],
    steps: [
      {
        say: 'Real things rarely change alone. Predators and prey, two connected tanks, a spring and its mass: each quantity affects the others. That is a system.',
        board: {
          title: 'Systems and Stability',
          lines: [
            'Several quantities, each changing with the others',
            'x′ = Ax: solve with eigenvalues',
            'Phase portraits: nodes, saddles, spirals, centers',
            'Equilibria and their stability',
          ],
        },
      },
      { say: 'Here is a link to last lesson. A spring, y″ = −4y, becomes a system if you call the position x and the velocity v. Then x′ = v and v′ = −4x.' },
      {
        say: 'In matrix form, the vector (x, v) changes by A times itself. That matrix has trace 0 and determinant 4, so its eigenvalues are ±2i: oscillation.',
        board: {
          title: 'A system in matrix form',
          lines: [
            'x′ = v,  v′ = −4x',
            '[ x ]′  =  [  0  1 ] [ x ]',
            '[ v ]      [ −4  0 ] [ v ]',
            'λ² + 4 = 0, so λ = ±2i',
          ],
        },
      },
      { say: 'New to eigenvalues? An eigenvector v of A obeys Av = λv. Find λ from det(A − λI) = 0, then solve (A − λI)v = 0. MATH 204 covers this in depth.' },
      {
        say: 'For x′ = Ax, an eigenvector v with eigenvalue λ gives a solution e^(λt)v. Differentiate it: λe^(λt)v, and A(e^(λt)v) is the same, since Av = λv.',
        board: {
          title: 'Solving x′ = Ax',
          lines: [
            'A = [ −2  1 ; 1  −2 ]',
            'λ = −1, v = (1, 1)      λ = −3, v = (1, −1)',
            'x(t) = C1 e^(−t)(1, 1) + C2 e^(−3t)(1, −1)',
            'x(0) = (2, 0):  C1 + C2 = 2,  C1 − C2 = 0',
            'C1 = C2 = 1',
          ],
        },
      },
      { say: 'The eigenvectors give the natural directions. Along (1, 1) the solution simply shrinks at rate 1. Along (1, −1) it shrinks faster, at rate 3.' },
      { say: 'In general you need as many independent eigenvectors as unknowns. Then the C values are found from the starting point, as in a linear system.' },
      {
        check: {
          ask: 'In x(t) = C1 e^(−t)(1, 1) + C2 e^(−3t)(1, −1), which term dominates for large t?',
          replies: [
            'The e^(−3t) term, because 3 is larger',
            'Neither: they cancel',
            'The e^(−t) term: it decays more slowly',
            'They are always equal',
          ],
          right: 2,
          why: 'e^(−3t) is much smaller than e^(−t) once t is large. The slow term is left standing, so the solution lines up with the direction (1, 1).',
        },
      },
      {
        say: 'The eigenvalues sort the whole picture, called a phase portrait. Look at their signs, and whether they are complex.',
        board: {
          title: 'What the eigenvalues say',
          lines: [
            'Both real and negative: stable node (all roads lead in)',
            'Both real and positive: unstable node',
            'One of each sign: saddle (unstable)',
            'Complex, real part < 0: stable spiral; > 0: unstable spiral',
            'Pure imaginary: center (closed loops)',
          ],
        },
      },
      { say: 'For a 2 by 2, the trace and determinant are enough. A negative determinant means a saddle. A positive one with a negative trace is stable.' },
      {
        check: {
          ask: 'A 2 by 2 system has trace −2 and determinant 5. What is the equilibrium at the origin?',
          replies: [
            'A saddle',
            'An unstable spiral',
            'A center',
            'A stable spiral',
          ],
          right: 3,
          why: 'The eigenvalues satisfy λ² + 2λ + 5 = 0, so λ = −1 ± 2i: complex with a negative real part. Trajectories spiral in, so it is a stable spiral. (Check: trace² = 4 < 4 × 5.)',
        },
      },
      {
        say: 'An equilibrium is where nothing changes. For y′ = f(y), find where f = 0. It is stable if f′ is negative there, so nearby solutions fall back in.',
        board: {
          title: 'One equation: y′ = y(4 − y)',
          lines: [
            'f(y) = 4y − y²,  equilibria: y = 0 and y = 4',
            'f′(y) = 4 − 2y',
            'f′(0) = 4 > 0:  unstable (solutions leave)',
            'f′(4) = −4 < 0:  stable (solutions return)',
            'Matches the slope field from lesson one',
          ],
        },
      },
      {
        say: 'Nonlinear systems are harder, but near an equilibrium they look linear. Use the matrix of partial derivatives there, the Jacobian, and classify that.',
        board: {
          title: 'Predator and prey',
          lines: [
            'x′ = x(2 − y),   y′ = y(x − 3)',
            'Equilibria: (0, 0) and (3, 2)',
            'J = [ 2 − y   −x ; y   x − 3 ]',
            'At (0, 0): [ 2  0 ; 0  −3 ], a saddle',
            'At (3, 2): [ 0  −3 ; 2  0 ], λ = ±i√6',
          ],
        },
      },
      { say: 'Each row of J takes one equation’s derivative in x, then in y, holding the other fixed. For x(2 − y) that gives 2 − y, then −x.' },
      { say: 'Pure imaginary is borderline: linearizing alone cannot decide. For this classic predator–prey model, the populations do cycle in closed loops.' },
      { say: 'The point of all this: you can learn how a system behaves, stable or wild, without ever solving it. That is how engineers check a design early.' },
      { pause: 'Any questions so far? Linearizing is a big idea. Ask if it is not clear why the Jacobian replaces the system.' },
      {
        lab: {
          title: 'Testing points on the chalk wall',
          at: 1,
          intro: 'Come to the chalk wall. The system x′ = Ax with A = [ −2  1 ; 1  −2 ] is chalked up. We will test which way the arrows point at three places.',
          steps: [
            { do: 'Compute A(1, 1)', see: 'A(1, 1) = (−1, −1). The velocity points straight back toward the origin along the line y = x.' },
            { do: 'Compute A(1, −1)', see: 'A(1, −1) = (−3, 3) = −3(1, −1). Again straight at the origin, three times faster.' },
            {
              do: 'Compute A(1, 0)',
              ask: 'Which way does the arrow at (1, 0) point?',
              replies: ['Left and up: (−2, 1)', 'Left and down: (−2, −1)', 'Straight up'],
              right: 0,
              why: 'A(1, 0) is the first column of A, (−2, 1): leftward toward the origin and slightly up, bending toward the slow direction (1, 1).',
            },
            {
              do: 'Sketch several solutions',
              ask: 'What does the phase portrait look like?',
              replies: ['All curves flow into the origin: a stable node', 'Curves circle the origin', 'Curves fly away from the origin'],
              right: 0,
              why: 'Both eigenvalues, −1 and −3, are negative, so every solution decays to the origin. That is a stable node.',
            },
          ],
          record: 'In your own words: how did the three test arrows tell you what the whole picture looks like?',
          after: 'Two eigendirections, both inward, and everything else bends into the slow one. That is a stable node.',
        },
      },
      {
        solve: {
          title: 'The slow direction',
          prompt: 'The system x′ = Ax has A = [ −4  2 ; 1  −3 ]. Its eigenvalues are both negative. What is the one closest to zero, the slow decay rate? Type it with a minus sign.',
          answer: -2,
          accept: ['−2'],
          hints: [
            'The trace is −7 and the determinant is 12 − 2 = 10. The eigenvalues add to −7 and multiply to 10.',
            'Solve λ² + 7λ + 10 = 0, which factors as (λ + 2)(λ + 5).',
          ],
          solution: 'The characteristic equation is λ² − (trace)λ + det = λ² + 7λ + 10 = (λ + 2)(λ + 5) = 0. The eigenvalues are −2 and −5. The slow one is −2, with eigenvector (1, 1). Both negative, so the origin is a stable node.',
          after: 'Negative two. In the long run, the e^(−2t) piece is what is left of any solution.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do the eigenvalues of A tell you what a system x′ = Ax does over time?',
          example: 'Negative real parts mean solutions decay to the origin (stable); a positive one means some solutions blow up. Complex eigenvalues add rotation, so they spiral. One positive and one negative is a saddle.',
        },
      },
    ],
    recap: [
      'A system x′ = Ax is solved by eigenvectors: each eigenpair gives a solution e^(λt)v, and the general solution combines them.',
      'The eigenvalues classify the origin: node, saddle, spiral or center. Negative real parts mean stable.',
      'For nonlinear systems, find the equilibria, linearize with the Jacobian, and classify each. A zero real part is a borderline case.',
    ],
    words: [
      { term: 'system of equations', means: 'several differential equations for several quantities that affect each other' },
      { term: 'phase portrait', means: 'a picture of solution paths in the plane of the quantities' },
      { term: 'equilibrium', means: 'a point where every rate of change is zero' },
      { term: 'stable', means: 'solutions that start nearby stay near, or return, to it' },
      { term: 'saddle', means: 'an unstable equilibrium: solutions come in along one line and leave along another' },
      { term: 'spiral', means: 'an equilibrium that solutions circle while moving in or out' },
      { term: 'Jacobian', means: 'the matrix of partial derivatives used to linearize a system' },
    ],
    homework: {
      deed: 'Classify the origin for three 2-by-2 matrices of your choice',
      how: 'Pick three matrices. For each, compute the trace and determinant, then the eigenvalues, and say: node, saddle, spiral or center, stable or not. Try to get at least one saddle.',
      link: 'https://www.khanacademy.org/math/differential-equations',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math301-4',
    title: 'Laplace transforms and modeling projects',
    minutes: 14,
    goals: [
      'Use the Laplace transform and its table to solve an initial value problem',
      'Turn a word problem into a differential equation',
      'Check a model against common sense and say what it leaves out',
    ],
    steps: [
      {
        say: 'Engineers love a trick that turns calculus into algebra. The Laplace transform does that. Then we model a real tank with everything this term.',
        board: {
          title: 'Laplace and Modeling',
          lines: [
            'L{f} = ∫ e^(−st) f(t) dt, from 0 to ∞',
            'Derivatives become multiplication by s',
            'Solve the algebra, then invert',
            'Model, solve, check, interpret',
          ],
        },
      },
      { say: 'The idea: transform the whole equation. A derivative becomes a multiplication by s, so a differential equation becomes algebra about a new function.' },
      {
        say: 'You solve the algebra, then run the transform backward with a table. These entries, for large enough s, are the ones you use most. Copy them.',
        board: {
          title: 'A short table',
          lines: [
            'L{1} = 1/s',
            'L{e^(at)} = 1/(s − a)',
            'L{t} = 1/s²',
            'L{sin bt} = b/(s² + b²)',
            'L{cos bt} = s/(s² + b²)',
          ],
        },
      },
      { say: 'The key is what happens to derivatives. Integration by parts gives it: the transform of y′ is sY − y(0), where Y is the transform of y.' },
      {
        say: 'And for the second derivative, apply the rule twice. The initial conditions arrive built in. No constants to fit afterward.',
        board: {
          title: 'Derivative rules',
          lines: [
            'L{y′} = sY − y(0)',
            'L{y″} = s²Y − s·y(0) − y′(0)',
            'Test: y = e^(at):  L{y′} = a/(s − a)',
            'and sY − 1 = s/(s − a) − 1 = a/(s − a)  ✓',
          ],
        },
      },
      {
        say: 'Here is the whole method. Solve y′ + 2y = 6 with y(0) = 1. Transform, solve for Y, split by partial fractions, and read the answer from the table.',
        board: {
          title: 'y′ + 2y = 6, y(0) = 1',
          lines: [
            'sY − 1 + 2Y = 6/s',
            'Y (s + 2) = (s + 6)/s,  Y = (s + 6)/(s(s + 2))',
            'Partial fractions:  Y = 3/s − 2/(s + 2)',
            'y(t) = 3 − 2e^(−2t)',
            'Check: y(0) = 1;  y′ + 2y = 4e^(−2t) + 6 − 4e^(−2t) = 6  ✓',
          ],
        },
      },
      {
        check: {
          ask: 'You transform an equation and get Y(s) = 3/(s² + 9). Which y(t) is that?',
          replies: ['3 sin 3t', 'sin 3t', 'cos 3t', 'e^(−3t)'],
          right: 1,
          why: 'The table gives L{sin 3t} = 3/(s² + 3²) = 3/(s² + 9). So y = sin 3t. The 3 in the top is the frequency, not a multiplier.',
        },
      },
      {
        say: 'Remember the second-order example from lesson two? y″ − 5y′ + 6y = 0, with y(0) = 1 and y′(0) = 0. Transform it: (s² − 5s + 6)Y = s − 5.',
      },
      { say: 'Then Y = (s − 5)/((s − 2)(s − 3)) = 3/(s − 2) − 2/(s − 3). Invert: y = 3e^(2t) − 2e^(3t). The same answer as before, with no guessing.' },
      {
        check: {
          ask: 'What is the Laplace transform of e^(−2t)?',
          replies: ['1/(s − 2)', '−2/s', '1/(s + 2)', 's/(s² + 4)'],
          right: 2,
          why: 'L{e^(at)} = 1/(s − a). With a = −2 that is 1/(s − (−2)) = 1/(s + 2). The sign flips because the exponent is negative.',
        },
      },
      { say: 'Its real strength is forcing that switches on, like a motor starting or a one-time hit. Steps and impulses are easy for the transform.' },
      { pause: 'Any questions so far? Partial fractions are the usual sticking point. Ask now if the splitting step is not clear.' },
      {
        say: 'Now modeling. Real problems arrive in words. The method is a loop: describe, write the equation, solve, check against common sense, question it.',
        board: {
          title: 'The modeling loop',
          lines: [
            '1. Name the quantity and the time unit',
            '2. Rate of change = rate in − rate out',
            '3. Solve with the initial condition',
            '4. Sanity-check: units, limits, signs',
            '5. Ask what the model ignores',
          ],
        },
      },
      {
        say: 'A tank holds 100 liters of pure water. Brine, 0.5 kg of salt per liter, flows in at 4 liters a minute. It is stirred, and 4 liters a minute leave.',
        board: {
          title: 'The salt tank',
          lines: [
            'Q(t) = kg of salt in the tank',
            'In: 0.5 kg/L × 4 L/min = 2 kg/min',
            'Out: (Q/100) kg/L × 4 L/min = 0.04 Q kg/min',
            'Q′ = 2 − 0.04 Q,   Q(0) = 0',
            'Q(t) = 50(1 − e^(−0.04t))',
          ],
        },
      },
      { say: 'Check it against common sense. At t = 0 it gives 0, right. As t grows it approaches 50 kg. And 100 liters at 0.5 kg per liter is exactly 50 kg.' },
      { say: 'A good model fits the facts, but has limits. This one assumes perfect stirring and constant flow. Real tanks have dead corners. Say what you left out.' },
      {
        lab: {
          title: 'The brine tank at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A glass tank of 100 liters of clear water with a stirrer and two taps. Dyed brine comes in, and the mix runs out.',
          steps: [
            { do: 'Open both taps at 4 liters a minute', see: 'Dyed brine streams in, the stirrer spreads it, and the mix drains at the same rate. The water level stays put.' },
            {
              do: 'Predict the long-run salt',
              ask: 'When the tank has run for hours, how much salt will it hold?',
              replies: ['50 kg, the full strength of the brine', '100 kg', '25 kg'],
              right: 0,
              why: 'Eventually the tank matches the inflow: 100 L × 0.5 kg/L = 50 kg. At equilibrium Q′ = 0, so 2 = 0.04Q and Q = 50.',
            },
            { do: 'Read the gauge after 25 minutes', see: 'The gauge says about 31.6 kg: Q(25) = 50(1 − e^(−1)). The time 25 minutes is 1/0.04, one time constant.' },
            {
              do: 'Double the flow to 8 liters a minute, both taps',
              ask: 'What happens to how fast the tank fills with salt?',
              replies: ['Twice as fast, and the final amount is still 50 kg', 'The final amount doubles', 'Nothing changes'],
              right: 0,
              why: 'Now Q′ = 4 − 0.08Q. The rate constant doubles, so it approaches the same limit, 4/0.08 = 50 kg, in half the time.',
            },
          ],
          record: 'In your own words: why does the final amount depend on the brine strength but not on the flow rate?',
          after: 'You just checked a model against an experiment. That is how modeling really works.',
        },
      },
      {
        solve: {
          title: 'Solve with Laplace',
          prompt: 'Use Laplace to solve y′ + y = 2 with y(0) = 0. What is y(1)? (Y = 2/(s(s + 1)) splits as 2/s − 2/(s + 1).)',
          answer: 1.2642,
          tolerance: 0.01,
          hints: [
            'sY + Y = 2/s, so Y = 2/(s(s + 1)) = 2/s − 2/(s + 1).',
            'Invert: y(t) = 2 − 2e^(−t). Now put t = 1, with e^(−1) ≈ 0.3679.',
          ],
          solution: 'sY − 0 + Y = 2/s, so Y = 2/(s(s + 1)) = 2/s − 2/(s + 1). Then y(t) = 2 − 2e^(−t). At t = 1: 2 − 2(0.3679) = 2 − 0.7358 = 1.2642. Check: y(0) = 0, and y′ + y = 2e^(−t) + 2 − 2e^(−t) = 2.',
          after: 'About 1.26. The answer climbs from 0 toward 2, the steady value where y′ = 0.',
        },
      },
      {
        solve: {
          title: 'The tank at 50 minutes',
          prompt: 'In the salt tank, Q(t) = 50(1 − e^(−0.04t)) kg. How many kilograms of salt are in the tank after 50 minutes? Use e^(−2) ≈ 0.1353.',
          answer: 43.23,
          tolerance: 0.1,
          unit: 'kg',
          hints: [
            'At t = 50, the exponent is −0.04 × 50 = −2.',
            'Q = 50(1 − 0.1353) = 50 × 0.8647.',
          ],
          solution: 'The exponent is −0.04 × 50 = −2. So Q(50) = 50(1 − e^(−2)) = 50(1 − 0.1353) = 50 × 0.8647 = 43.2 kg. Check: that is 86% of the 50 kg limit, which is what two time constants give.',
          after: 'About 43.2 kg. The gap to 50 kg shrinks to 37% every 25 minutes, so two of them leave 13.5% of 50, about 6.8 kg.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the steps of building and checking a differential equation model, using the salt tank as your example.',
          look: ['rate in', 'rate out', 'initial', 'check', 'assumes'],
          model: 'Name the quantity, write its rate of change as rate in minus rate out, add the initial condition, solve, then check: the start value, the long-run limit and the units. Finally say what the model assumes, such as perfect stirring and constant flow.',
        },
      },
    ],
    recap: [
      'The Laplace transform turns derivatives into multiplication by s: L{y′} = sY − y(0), with the initial conditions built in.',
      'Transform, solve the algebra, split with partial fractions, and invert with the table.',
      'A model is rate in minus rate out. Check it at the start and in the long run, and say what it leaves out.',
    ],
    words: [
      { term: 'Laplace transform', means: 'an integral that turns a function of t into a function of s' },
      { term: 'inverse transform', means: 'going back from the function of s to the function of t' },
      { term: 'partial fractions', means: 'splitting one fraction into simpler ones so each is in the table' },
      { term: 'time constant', means: 'the time scale of exponential change, like 1/0.04 = 25 minutes' },
      { term: 'steady state', means: 'the long-run value, where the rate of change is zero' },
      { term: 'mathematical model', means: 'equations that stand in for part of the real world' },
    ],
    homework: {
      deed: 'Model one real cooling or filling process and test it',
      how: 'Cool a mug of hot tap water in a room. Read the temperature every 5 minutes for 30 minutes with a kitchen thermometer. Fit T = Troom + A e^(−kt) and see how well it predicts the next reading.',
      link: 'https://tutorial.math.lamar.edu/Classes/DE/LaplaceIntro.aspx',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which function solves dy/dx = 3x²y?',
    replies: ['y = x³ + C', 'y = C e^(3x)', 'y = C e^(x³)', 'y = C x³'],
    right: 2,
    why: 'Separate: dy/y = 3x² dx. Integrate: ln|y| = x³ + C, so y = A e^(x³). Differentiating gives 3x²·A e^(x³), as required.',
  },
  {
    ask: 'Coffee cools by dT/dt = −k(T − 20), with k > 0. What does the temperature approach after a very long time?',
    replies: ['20, the room temperature', '0', '90, where it began', '−20'],
    right: 0,
    why: 'T = 20 + Ae^(−kt) and the exponential goes to zero, leaving 20. The coffee ends at the temperature of the room.',
  },
  {
    ask: 'To solve y′ + 3y = e^x with an integrating factor, what do you multiply by?',
    replies: ['e^(−3x)', '3e^x', 'e^x', 'e^(3x)'],
    right: 3,
    why: 'The integrating factor is e to the integral of 3, which is e^(3x). Then the left side becomes (e^(3x)y)′.',
  },
  {
    ask: 'For y′ = y(4 − y), which equilibrium is stable?',
    replies: ['y = 0', 'y = 4', 'Both are stable', 'Neither is stable'],
    right: 1,
    why: 'f(y) = 4y − y², f′(y) = 4 − 2y. At y = 4, f′ = −4 < 0, so nearby solutions return. At y = 0, f′ = 4 > 0, so they leave.',
  },
  {
    ask: 'What is the general solution of y″ − 7y′ + 12y = 0?',
    replies: ['C1 e^(−3t) + C2 e^(−4t)', 'C1 cos 3t + C2 sin 4t', 'C1 e^(3t) + C2 e^(4t)', '(C1 + C2 t) e^(3.5t)'],
    right: 2,
    why: 'r² − 7r + 12 = (r − 3)(r − 4) = 0, so r = 3 and r = 4. Two distinct real roots give C1 e^(3t) + C2 e^(4t).',
  },
  {
    ask: 'A mass of 1 kg hangs on a spring with k = 16 N/m and no damping. What is the period of oscillation?',
    replies: ['π/2 s', '2π s', '4 s', '8π s'],
    right: 0,
    why: 'ω = √(16/1) = 4 rad/s. The period is 2π/ω = 2π/4 = π/2, about 1.57 seconds.',
  },
  {
    ask: 'The equation y″ + 6y′ + 9y = 0 has the repeated root r = −3. How is the spring damped?',
    replies: ['Underdamped, oscillating', 'Overdamped', 'Undamped', 'Critically damped'],
    right: 3,
    why: 'A double root means c² − 4mk = 36 − 36 = 0: critical damping. The solution (C1 + C2 t)e^(−3t) returns fastest without overshoot.',
  },
  {
    ask: 'A system x′ = Ax has eigenvalues 2 and −3. What is the origin?',
    replies: ['A stable node', 'A saddle', 'A stable spiral', 'A center'],
    right: 1,
    why: 'Eigenvalues of opposite sign make a saddle: solutions approach along one direction, then are thrown out along the other. It is unstable.',
  },
  {
    ask: 'What is the Laplace transform of sin 2t?',
    replies: ['s/(s² + 4)', '1/(s − 2)', '2/(s² + 4)', '2/(s² − 4)'],
    right: 2,
    why: 'L{sin bt} = b/(s² + b²). With b = 2 that is 2/(s² + 4). The cosine has s on top instead.',
  },
  {
    ask: 'A 200 L tank, stirred, gets brine with 0.3 kg of salt per liter at 5 L/min, and the mix leaves at 5 L/min. How much salt in the long run?',
    replies: ['60 kg', '300 kg', '1.5 kg', '30 kg'],
    right: 0,
    why: 'In the long run the tank matches the inflow concentration: 200 L × 0.3 kg/L = 60 kg. The flow rate affects only how fast it gets there.',
  },
];
