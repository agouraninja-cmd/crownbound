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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math301-5',
    title: 'Harder first-order problems, done carefully',
    minutes: 13,
    goals: [
      'Choose between separation and an integrating factor, and carry either through',
      'Put a linear equation in standard form before finding the factor',
      'Check an answer three ways before trusting it',
    ],
    steps: [
      {
        say: 'Lesson one showed the methods. Today you use them on harder equations, slowly and carefully, the way you will on a real problem set.',
        board: {
          title: 'Practice: First Order',
          lines: [
            'Decide: separable, linear, or both',
            'Solve with the initial condition',
            'Check by substituting back',
            'Know your own favorite slip',
          ],
        },
      },
      { say: 'First, decide the type. Look at the right side of the equation. If it is a function of x times a function of y, it is separable.' },
      { say: 'If it is linear, y and y′ appear only to the first power, never as y² or sin y. Some equations are both. Pick the shorter road.' },
      { say: 'Spend ten seconds on this decision. The wrong method does not fail loudly. It just makes the algebra longer, and that is where mistakes breed.' },
      {
        check: {
          ask: 'Which of these equations is linear in y?',
          replies: ['y′ = x·y²', 'y′ + x·sin(y) = 1', 'y′ = x − 3y', 'y′ = e^y'],
          right: 2,
          why: 'y′ = x − 3y rearranges to y′ + 3y = x, which has y and y′ only to the first power. The others have y², sin y or e^y, which break linearity.',
        },
      },
      {
        say: 'A separable case. dy/dx = x²/y, with y(0) = 2. Multiply by y, integrate both sides, and use the starting value to fix the constant.',
        board: {
          title: 'Separable: dy/dx = x²/y',
          lines: [
            'y dy = x² dx',
            'y²/2 = x³/3 + C',
            'y(0) = 2:  2 = C',
            'y² = 2x³/3 + 4',
            'y = +√(2x³/3 + 4)',
          ],
        },
      },
      { say: 'Taking the square root gives plus or minus. The initial condition says y is positive at the start, so keep the plus sign. Say why you chose it.' },
      { say: 'Check this one now: at x = 0 the answer gives √4 = 2, as required. Always put the starting point back in first. It takes five seconds.' },
      {
        say: 'A linear case: x·y′ + 2y = x, with y(1) = 2. First divide by x. The integrating factor only works once y′ has a coefficient of exactly 1.',
        board: {
          title: 'Linear: x y′ + 2y = x',
          lines: [
            'Standard form: y′ + (2/x) y = 1',
            'μ = e^(2 ln x) = x²',
            '(x² y)′ = x²,  so  x² y = x³/3 + C',
            'y = x/3 + C/x²',
            'y(1) = 2:  2 = 1/3 + C,  C = 5/3',
          ],
        },
      },
      {
        check: {
          ask: 'For x·y′ + 3y = x², what is P(x) once the equation is in standard form?',
          replies: ['3', '3/x', '3x', 'x'],
          right: 1,
          why: 'Divide the whole equation by x: y′ + (3/x)y = x. The coefficient of y is 3/x. Using 3 would give the wrong integrating factor.',
        },
      },
      { say: 'The integrating factor needs only one antiderivative, with no constant. The constant belongs to the last integration. Put it there, once.' },
      { say: 'Now you try. Use y = x/3 + 5/(3x²) from the board, and find what it gives at x = 2. Then a separable one on your own.' },
      {
        say: 'How do you know you are right? Three checks: the starting value holds, the equation holds, and the shape makes sense.',
        board: {
          title: 'Three checks',
          lines: [
            '1. Put in the starting point: does it match?',
            '2. Differentiate and substitute into the equation',
            '3. Does the shape make sense for the story?',
            'A wrong constant fails check 1',
            'A wrong factor fails check 2',
          ],
        },
      },
      {
        check: {
          ask: 'A student solves y′ = 2y and writes y = e^(2x) + C. What is wrong?',
          replies: [
            'Nothing, that is correct',
            'The constant should multiply: y = C e^(2x)',
            'It should be e^(−2x)',
            'It should be 2e^x + C',
          ],
          right: 1,
          why: 'Separating gives ln|y| = 2x + C, so y = A e^(2x). The added constant fails check 2: y′ = 2e^(2x), but 2y = 2e^(2x) + 2C.',
        },
      },
      { say: 'Not every solution lives forever. y′ = y² with y(0) = 1 gives y = 1/(1 − x), which blows up at x = 1. Say where your answer is valid.' },
      { pause: 'Any questions so far? The step that causes the most lost points is the constant: where it goes and what fixes it. Ask now.' },
      {
        solve: {
          title: 'Evaluate the linear solution',
          prompt: 'The solution of x·y′ + 2y = x with y(1) = 2 is y = x/3 + 5/(3x²). What is y(2)?',
          answer: 1.0833,
          tolerance: 0.01,
          hints: [
            'Put x = 2: the first term is 2/3, and the second is 5/(3 × 4).',
            '2/3 + 5/12 = 8/12 + 5/12 = 13/12.',
          ],
          solution: 'y(2) = 2/3 + 5/(3 × 2²) = 2/3 + 5/12 = 8/12 + 5/12 = 13/12 ≈ 1.0833. Check 1: y(1) = 1/3 + 5/3 = 2 ✓.',
          after: 'About 1.083. The 1/x² term fades as x grows, so the answer drifts toward the line x/3.',
        },
      },
      {
        solve: {
          title: 'A separable one on your own',
          prompt: 'Using y = √(2x³/3 + 4), the solution of dy/dx = x²/y with y(0) = 2, find y(3).',
          answer: 4.6904,
          tolerance: 0.02,
          hints: [
            'x³ = 27, so 2x³/3 = 18.',
            'y = √(18 + 4) = √22.',
          ],
          solution: 'At x = 3: 2(27)/3 + 4 = 18 + 4 = 22, so y = √22 ≈ 4.690. Check: y² = 22 and y dy/dx = x² = 9 at x = 3, so dy/dx = 9/4.69 ≈ 1.92.',
          after: 'About 4.69. Notice the answer grows steadily, because the slope x²/y stays positive.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you decide between separable and linear, and which slip are you most likely to make?',
          example: 'If the right side splits into an x part times a y part, separate. If y appears only to the first power, use a factor, after dividing so y′ has coefficient 1. I forget that division.',
        },
      },
    ],
    recap: [
      'Decide the type first: separable if the right side splits, linear if y appears only to the first power.',
      'For a linear equation divide until y′ has coefficient 1, then use e to the integral of P.',
      'Check three ways: the starting value, the equation itself, and whether the shape makes sense.',
    ],
    words: [
      { term: 'standard form', means: 'a linear equation written y′ + P(x)y = Q(x)' },
      { term: 'initial value problem', means: 'an equation together with the starting value that picks one solution' },
      { term: 'branch', means: 'one of the signed roots of a solution, chosen by the starting value' },
      { term: 'validity interval', means: 'the range of x where a solution actually exists' },
      { term: 'substitute back', means: 'putting an answer into the original equation to test it' },
    ],
    homework: {
      deed: 'Solve and fully check two first-order problems on paper',
      how: '1. Solve dy/dx = 2xy with y(0) = 3 by separating. 2. Solve y′ + 2y = 4 with y(0) = 0 by an integrating factor. 3. For each, run all three checks from the board and write one line for each check. 4. Photograph your page.',
      link: 'https://tutorial.math.lamar.edu/Classes/DE/Linear.aspx',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math301-6',
    title: 'Springs, damping and a steady push',
    minutes: 14,
    goals: [
      'Solve a second-order equation with complex roots, with initial conditions',
      'Add a constant forcing term and find the particular solution',
      'Classify damping and read the swing rate from the roots',
    ],
    steps: [
      {
        say: 'In lesson two you met the spring equation. Today you drill it: all three cases, then a steady push, then a way to read damping at a glance.',
        board: {
          title: 'Practice: Second Order',
          lines: [
            'a y″ + b y′ + c y = 0: solve the quadratic',
            'Two real roots, a double root, or complex roots',
            'A steady push: add a particular solution',
            'Fit the initial conditions last',
          ],
        },
      },
      { say: 'Every case comes from the roots of the characteristic equation. Complex roots are the case people drill least, so start there.' },
      {
        say: 'y″ + 4y′ + 13y = 0, with y(0) = 1 and y′(0) = 0. The roots are complex, and each gives a decay times a cosine and a sine.',
        board: {
          title: 'Complex roots',
          lines: [
            'r² + 4r + 13 = 0',
            'r = (−4 ± √(16 − 52))/2 = −2 ± 3i',
            'y = e^(−2t) (C1 cos 3t + C2 sin 3t)',
            'y(0) = 1:  C1 = 1',
            'y′(0) = 0:  −2C1 + 3C2 = 0,  C2 = 2/3',
          ],
        },
      },
      { say: 'Read it like a story. The e^(−2t) is the dying out. The 3 is how fast it swings. It rings at 3 radians a second while the swing fades.' },
      { say: 'Why cosine and sine? Euler’s formula turns e^(3it) into cos 3t + i sin 3t, and its real and imaginary parts are the two solutions.' },
      {
        check: {
          ask: 'The roots of y″ + 2y′ + 5y = 0 are −1 ± 2i. What does a solution do?',
          replies: [
            'Grows while oscillating',
            'Decays with no oscillation',
            'Oscillates at 2 rad/s while decaying like e^(−t)',
            'Oscillates forever at constant size',
          ],
          right: 2,
          why: 'The real part −1 gives the decay e^(−t). The imaginary part 2 gives the oscillation, cos 2t and sin 2t. Together: a fading swing.',
        },
      },
      { say: 'Now add a push. A constant force on the spring turns y″ + 4y = 0 into y″ + 4y = 8. The answer is the old family plus one particular solution.' },
      { say: 'If the push is not constant, say 8 cos t, you try a cosine and a sine instead. The trial guess follows the shape of the forcing.' },
      {
        say: 'For a constant right side, try a constant. Put y = A into the equation, solve for A, then add the homogeneous family and fit the starting values last.',
        board: {
          title: 'y″ + 4y = 8,  y(0) = y′(0) = 0',
          lines: [
            'Try y = A:  4A = 8,  so A = 2',
            'Homogeneous part: C1 cos 2t + C2 sin 2t',
            'y = 2 + C1 cos 2t + C2 sin 2t',
            'y(0) = 0:  C1 = −2.   y′(0) = 0:  C2 = 0',
            'y = 2 − 2 cos 2t',
          ],
        },
      },
      { say: 'The usual slip: fitting the constants before adding the particular solution. Add the 2 first, then use the starting values.' },
      { say: 'Compare with lesson two’s spring: the same swing rate, now centered on a new level. The push moved the middle without changing the rate.' },
      { say: 'Sanity check: the mass swings between 0 and 4, centered on 2, the new rest position under the push. A constant force shifts the middle.' },
      {
        check: {
          ask: 'For y″ + 9y = 18, which constant particular solution works?',
          replies: ['y = 9', 'y = 18', 'y = 0.5', 'y = 2'],
          right: 3,
          why: 'Put y = A in: 0 + 9A = 18, so A = 2. The derivatives of a constant are zero, so only the 9y term remains.',
        },
      },
      {
        say: 'Damping next. For y″ + c y′ + k y = 0 (mass 1), the sign of c² − 4k sorts every case. You can name the behavior without solving anything.',
        board: {
          title: 'Reading damping',
          lines: [
            'c² − 4k > 0: overdamped, no swings',
            'c² − 4k = 0: critically damped, fastest return',
            'c² − 4k < 0: underdamped, it rings',
            'Roots −c/2 ± i ω_d,  ω_d = √(k − c²/4)',
            'Bigger c: the ring dies out faster',
          ],
        },
      },
      {
        check: {
          ask: 'For y″ + 8y′ + 25y = 0, how does the spring behave?',
          replies: [
            'Overdamped',
            'Critically damped',
            'Undamped at 5 rad/s',
            'Underdamped, ringing at 3 rad/s',
          ],
          right: 3,
          why: 'c² − 4k = 64 − 100 < 0, so it rings. The roots are −4 ± 3i, so the ringing rate is 3 rad/s, and the swing decays like e^(−4t).',
        },
      },
      { pause: 'Any questions so far? Complex roots and the particular solution are the two places where the algebra gets long. Ask now.' },
      {
        lab: {
          title: 'A weight on a spring at the model shelf',
          at: 2,
          intro: 'Come to the model shelf. A 1 kilogram weight hangs from a spring, with a jar of oil beside it. We will read the equation off the motion.',
          steps: [
            { do: 'Pull the weight down 5 cm and let go', see: 'It bobs up and down, each swing a little smaller than the last. The ringing slowly fades: the spring is underdamped.' },
            {
              do: 'Time ten swings with the shelf clock',
              ask: 'Ten swings take 31.4 seconds. What is one period?',
              replies: ['3.14 s', '31.4 s', '0.314 s'],
              right: 0,
              why: 'Divide the time by the number of swings: 31.4/10 = 3.14 s. Then the swing rate is 2π/3.14 = 2 radians per second.',
            },
            { do: 'Dip the weight into the jar of oil', see: 'The motion slows to a crawl. It never swings. It creeps back to rest: the damping is now so large that it is overdamped.' },
            {
              do: 'Write the undamped equation',
              ask: 'With a swing rate of 2 rad/s and a 1 kg mass, which equation fits?',
              replies: ['y″ + 4y = 0', 'y″ + 2y = 0', 'y″ + 16y = 0'],
              right: 0,
              why: 'The swing rate is ω = √(k/m), so k/m = ω² = 4. The equation is y″ + 4y = 0. Using 2 instead of 4 forgets the square.',
            },
          ],
          record: 'In your own words: what changed about the motion when the damping grew, and what changed in the roots?',
          after: 'You read an equation straight off a spring. Engineers do exactly this when they test a part and then fit a model to it.',
        },
      },
      {
        solve: {
          title: 'The ringing rate',
          prompt: 'The equation y″ + 2y′ + 10y = 0 describes a damped spring. At what angular rate, in radians per second, does it ring?',
          answer: 3,
          unit: 'rad/s',
          hints: [
            'Solve r² + 2r + 10 = 0 with the quadratic formula.',
            'r = (−2 ± √(4 − 40))/2 = −1 ± 3i. The imaginary part is the ringing rate.',
          ],
          solution: 'r = (−2 ± √(4 − 40))/2 = (−2 ± 6i)/2 = −1 ± 3i. The imaginary part is 3, so the spring rings at 3 rad/s while the swing decays like e^(−t).',
          after: 'Three radians a second. The real part, −1, is only the fading.',
        },
      },
      {
        solve: {
          title: 'A push on the spring',
          prompt: 'Solve y″ + 4y = 12 with y(0) = 0 and y′(0) = 0. What is y at t = π/2?',
          answer: 6,
          hints: [
            'A constant particular solution: 4A = 12, so A = 3. Add C1 cos 2t + C2 sin 2t.',
            'The starting values give y = 3 − 3 cos 2t. At t = π/2, cos π = −1.',
          ],
          solution: 'Particular: y = 3. General: y = 3 + C1 cos 2t + C2 sin 2t. y(0) = 0 gives C1 = −3, and y′(0) = 0 gives C2 = 0. So y = 3 − 3 cos 2t. At t = π/2: 3 − 3(−1) = 6.',
          after: 'Six: the far end of the swing. The mass swings between 0 and twice the new rest position, 3.',
        },
      },
      {
        explain: {
          ask: 'Explain how you tell overdamped, critically damped and underdamped springs apart, and what each one looks like.',
          look: ['roots', 'complex', 'ring', 'overdamped', 'critical'],
          model: 'Look at the roots of the characteristic equation. Two different real roots: overdamped, a slow creep back with no swing. A double root: critically damped, the fastest return with no overshoot. Complex roots: underdamped, it rings and fades.',
        },
      },
    ],
    recap: [
      'Complex roots a ± bi give e^(at) times a cosine and a sine of bt: a fading swing at rate b.',
      'For a constant push, try a constant, add it to the homogeneous family, and fit the starting values last.',
      'The sign of c² − 4k names the damping, and for the ringing case the imaginary part of the root is the rate.',
    ],
    words: [
      { term: 'characteristic equation', means: 'the quadratic you get by trying e^(rt) in a constant-coefficient equation' },
      { term: 'particular solution', means: 'any one solution of the equation with its forcing term' },
      { term: 'homogeneous', means: 'with the forcing term set to zero' },
      { term: 'underdamped', means: 'damped so lightly that it still rings' },
      { term: 'critically damped', means: 'damped just enough to return fastest with no ringing' },
      { term: 'overdamped', means: 'damped so heavily that it creeps back with no ringing' },
    ],
    homework: {
      deed: 'Time a real spring or bouncing weight and find its equation',
      how: '1. Hang a small bag of coins or a light weight from a rubber band or a soft spring. 2. Pull the weight down a little and time ten full bounces with your phone. 3. Divide to get the period, then ω = 2π/period. 4. Write y″ + ω²y = 0 with your number, and note how fast the bounce died out.',
      link: 'https://tutorial.math.lamar.edu/Classes/DE/Vibrations.aspx',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math301-7',
    title: 'Classifying equilibria of a system',
    minutes: 14,
    goals: [
      'Solve x′ = Ax from eigenvalues and eigenvectors, with a starting point',
      'Classify an equilibrium from the trace and determinant',
      'Linearize a nonlinear system at an equilibrium and read the result',
    ],
    steps: [
      {
        say: 'Lesson three introduced systems. Today you take a fresh matrix all the way to a formula, then learn a shortcut and the Jacobian.',
        board: {
          title: 'Practice: Systems',
          lines: [
            'Find eigenvalues and eigenvectors',
            'Fit the starting point',
            'Trace and determinant: a quick verdict',
            'Nonlinear: linearize at an equilibrium',
          ],
        },
      },
      {
        say: 'Take the matrix A with rows (1, 2) and (3, 2). Its trace is 3 and its determinant is 2 − 6 = −4. The eigenvalues come from λ² − 3λ − 4 = 0.',
        board: {
          title: 'A = [1 2; 3 2]',
          lines: [
            'trace = 3,  det = −4',
            'λ² − 3λ − 4 = 0',
            '(λ − 4)(λ + 1) = 0:  λ = 4 and λ = −1',
            'det < 0: opposite signs, a saddle',
            'Unstable: the growing direction wins',
          ],
        },
      },
      {
        say: 'Now the eigenvectors. For each λ, solve (A − λI)v = 0. One equation is enough, because the two rows are multiples of each other.',
        board: {
          title: 'Eigenvectors',
          lines: [
            'λ = 4:  −3a + 2b = 0,  v = (2, 3)',
            'λ = −1:  2a + 2b = 0,  v = (1, −1)',
            'x(t) = c1 e^(4t) (2, 3) + c2 e^(−t) (1, −1)',
            'x(0) = (3, 2):  2c1 + c2 = 3,  3c1 − c2 = 2',
            'Add: 5c1 = 5,  so c1 = 1 and c2 = 1',
          ],
        },
      },
      {
        check: {
          ask: 'With c1 = 1 and c2 = 1, what is the first component x1(t)?',
          replies: ['e^(4t) + e^(−t)', '3e^(4t) − e^(−t)', '2e^(4t) + e^(−t)', '2e^(−t) + e^(4t)'],
          right: 2,
          why: 'The first components of the eigenvectors are 2 and 1. So x1 = 2e^(4t) + 1·e^(−t). The 2 stays with the λ = 4 term.',
        },
      },
      { say: 'Each eigenvalue gives one solution. Because the equation is linear, any combination of the two is a solution too. That is why we use c1 and c2.' },
      { say: 'Check the starting point: at t = 0, x1 = 2 + 1 = 3 and x2 = 3 − 1 = 2. That matches x(0) = (3, 2). Always check the start before anything else.' },
      { say: 'Each eigenvalue also tells its direction’s fate. Positive: solutions grow along it. Negative: they shrink along it. A saddle has one of each.' },
      { say: 'You do not always need eigenvalues. The trace and determinant sort the origin into a type, by a short list.' },
      {
        say: 'Copy the list. The discriminant, trace squared minus four times the determinant, splits nodes from spirals.',
        board: {
          title: 'The trace–determinant list',
          lines: [
            'det < 0: saddle (unstable)',
            'det > 0, trace < 0: stable',
            'det > 0, trace > 0: unstable',
            'trace² − 4det < 0: spiral;  > 0: node',
            'trace = 0, det > 0: center, closed loops',
          ],
        },
      },
      {
        check: {
          ask: 'A matrix has trace −2 and determinant 5. What is the origin?',
          replies: ['A stable node', 'A stable spiral', 'A saddle', 'An unstable spiral'],
          right: 1,
          why: 'det > 0 and trace < 0 means stable. trace² − 4det = 4 − 20 < 0 means a spiral. So it is a stable spiral: solutions wind inward.',
        },
      },
      { say: 'Real systems are nonlinear. Near an equilibrium, use the Jacobian, the matrix of partial derivatives there, and classify that matrix.' },
      {
        say: 'A damped pendulum: θ′ = ω and ω′ = −sin θ − 0.5ω. Equilibria need ω = 0 and sin θ = 0, so θ = 0 (hanging down) and θ = π (balanced up).',
        board: {
          title: 'Damped pendulum',
          lines: [
            'θ′ = ω,   ω′ = −sin θ − 0.5 ω',
            'Jacobian: [0  1;  −cos θ  −0.5]',
            'At (0, 0): trace −0.5, det 1: stable spiral',
            'At (π, 0): trace −0.5, det −1: saddle',
            'Hanging: settles.  Balanced up: any nudge leaves',
          ],
        },
      },
      { say: 'That matches what you know. Hanging down, the pendulum swings in smaller loops and rests. Balanced straight up, it is a saddle: one nudge, it falls.' },
      { say: 'Common slips: a sign error in the trace, forgetting that the Jacobian depends on the point, and calling a zero trace a spiral. It is a center.' },
      {
        check: {
          ask: 'In the Jacobian [0 1; −cos θ  −0.5], what is the determinant at θ = π?',
          replies: ['1', '−1', '0.5', '−0.5'],
          right: 1,
          why: 'At θ = π, −cos θ = 1. The determinant is (0)(−0.5) − (1)(1) = −1. A negative determinant means a saddle.',
        },
      },
      { pause: 'Any questions so far? The Jacobian is the new idea. Ask now if it is not clear why we take the partial derivatives.' },
      {
        solve: {
          title: 'The larger eigenvalue',
          prompt: 'Find the larger eigenvalue of the matrix with rows (3, 1) and (2, 4).',
          answer: 5,
          hints: [
            'trace = 7 and det = 12 − 2 = 10. Solve λ² − 7λ + 10 = 0.',
            '(λ − 2)(λ − 5) = 0.',
          ],
          solution: 'trace = 3 + 4 = 7, det = 3·4 − 1·2 = 10. λ² − 7λ + 10 = (λ − 2)(λ − 5) = 0, so λ = 2 and λ = 5. The larger is 5. Both positive: an unstable node.',
          after: 'Five. Both eigenvalues are positive, so everything moves away from the origin.',
        },
      },
      {
        solve: {
          title: 'A new starting point',
          prompt: 'For x′ = Ax with A = [1 2; 3 2], the solution is c1 e^(4t)(2, 3) + c2 e^(−t)(1, −1). If x(0) = (4, −1), what is c2?',
          answer: 2.8,
          tolerance: 0.02,
          hints: [
            'Write the two equations: 2c1 + c2 = 4 and 3c1 − c2 = −1.',
            'Add them: 5c1 = 3, so c1 = 0.6. Then c2 = 4 − 2(0.6).',
          ],
          solution: '2c1 + c2 = 4 and 3c1 − c2 = −1. Adding gives 5c1 = 3, so c1 = 0.6. Then c2 = 4 − 1.2 = 2.8. Check the second equation: 1.8 − 2.8 = −1 ✓.',
          after: 'c2 = 2.8. Since c1 is not zero, the growing e^(4t) term will win in the end.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the quick rules for classifying an equilibrium from the trace and the determinant.',
          example: 'Negative determinant: saddle. Positive determinant: stable if the trace is negative, unstable if positive. Trace squared minus four times the determinant below zero means a spiral.',
        },
      },
    ],
    recap: [
      'Solve x′ = Ax with eigenvalues and eigenvectors, then fit c1 and c2 to the starting point and check it.',
      'The trace and determinant classify the origin: det < 0 is a saddle, det > 0 with trace < 0 is stable.',
      'For a nonlinear system, take the Jacobian at each equilibrium and classify that matrix.',
    ],
    words: [
      { term: 'eigenvector', means: 'a direction the matrix only stretches, which solutions can ride along' },
      { term: 'trace', means: 'the sum of the diagonal entries of a matrix' },
      { term: 'determinant', means: 'a number from the matrix that is the product of its eigenvalues' },
      { term: 'Jacobian', means: 'the matrix of partial derivatives of a system at a point' },
      { term: 'linearize', means: 'replace a nonlinear system near an equilibrium by its Jacobian' },
      { term: 'center', means: 'an equilibrium surrounded by closed loops' },
    ],
    homework: {
      deed: 'Classify four systems and sketch one phase portrait',
      how: '1. Write four 2 by 2 matrices of your own, including one with a negative determinant. 2. For each, find trace and determinant and write the type. 3. For the saddle, find both eigenvectors and sketch the lines they lie on with arrows on each. 4. Photograph your page.',
      link: 'https://tutorial.math.lamar.edu/Classes/DE/PhasePlane.aspx',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math301-8',
    title: 'Laplace transforms and models, with checks',
    minutes: 14,
    goals: [
      'Run the Laplace recipe, including partial fractions, on first and second order problems',
      'Turn a words problem into an equation with the right units',
      'Check a model by units, start value and plausibility',
    ],
    steps: [
      {
        say: 'Laplace is a recipe, and the skill is in the algebra. Today you run it twice, then turn a money problem into an equation and test it.',
        board: {
          title: 'Practice: Laplace and Models',
          lines: [
            'Transform, solve for Y, split, invert',
            'A forcing term becomes a fraction in s',
            'Models: check the units first',
            'Check the start, the limit and the size',
          ],
        },
      },
      {
        say: 'First: y′ + 3y = e^(−t) with y(0) = 0. The transform of e^(−t) is 1/(s + 1). The whole equation becomes algebra.',
        board: {
          title: 'y′ + 3y = e^(−t),  y(0) = 0',
          lines: [
            'sY + 3Y = 1/(s + 1)',
            'Y = 1/((s + 1)(s + 3))',
            'Y = ½/(s + 1) − ½/(s + 3)',
            'y = ½ (e^(−t) − e^(−3t))',
            'Check: y(0) = ½(1 − 1) = 0 ✓',
          ],
        },
      },
      { say: 'To split it, use cover-up. For the number over (s + 1), cover that factor and put s = −1 in the rest: 1/(−1 + 3) = ½. For (s + 3), it is −½.' },
      {
        check: {
          ask: 'Split 1/((s + 2)(s + 5)) into A/(s + 2) + B/(s + 5). What is A?',
          replies: ['1/7', '−1/3', '3', '1/3'],
          right: 3,
          why: 'Cover (s + 2) and put s = −2 in what is left: 1/(−2 + 5) = 1/3. Then B = 1/(−5 + 2) = −1/3.',
        },
      },
      { say: 'Second order now: y″ + 3y′ + 2y = 0, with y(0) = 0 and y′(0) = 1. Apply the derivative rules twice. The starting values go in automatically.' },
      {
        say: 'The 1 in the numerator comes from y′(0): the s·y(0) term is zero and the −y′(0) moves to the other side as +1.',
        board: {
          title: 'y″ + 3y′ + 2y = 0',
          lines: [
            's²Y − 0 − 1 + 3(sY − 0) + 2Y = 0',
            '(s² + 3s + 2) Y = 1',
            'Y = 1/((s + 1)(s + 2)) = 1/(s + 1) − 1/(s + 2)',
            'y = e^(−t) − e^(−2t)',
            'Check y′(0) = −1 + 2 = 1 ✓',
          ],
        },
      },
      { say: 'Why does the table work backward? Each entry is a pair. Once Y is split into table-sized pieces, you read off each piece’s partner by sight.' },
      { say: 'Notice the check. y′(0) comes out as 1, as given. The transform builds the starting values in, so checking them catches an algebra slip.' },
      {
        check: {
          ask: 'Which function of t has the transform 5/(s − 2)?',
          replies: ['5e^(−2t)', 'e^(5t)', '5e^(2t)', '5 sin 2t'],
          right: 2,
          why: 'L{e^(at)} = 1/(s − a). With a = 2 that is 1/(s − 2), and the 5 just multiplies. So 5e^(2t). The sign in s − 2 is opposite to the exponent’s sign.',
        },
      },
      {
        say: 'Now a model from words. You put money away steadily at 1,200 dollars a year, and the account earns 5% a year. How much do you have after ten years?',
        board: {
          title: 'The savings model',
          lines: [
            'B(t) dollars,  t in years',
            'B′ = 0.05 B + 1200,   B(0) = 0',
            'B′ − 0.05 B = 1200:  linear',
            'B = 24,000 (e^(0.05t) − 1)',
            'B(10) = 24,000 (e^(0.5) − 1) ≈ 15,569',
          ],
        },
      },
      { say: 'If a factor repeats or is complex, cover-up needs more care. For now every factor is a simple real root, so cover-up is all you need.' },
      { say: 'Check it. You paid in 12,000 dollars over ten years. The model says 15,569, so interest added about 3,570. It is positive and modest at 5%. Plausible.' },
      { say: 'One more habit: write the table entry you use beside each step. A wrong table entry is harder to spot later than a wrong number.' },
      { say: 'Always check units. The 0.05 is per year, so time is in years and the 1,200 is dollars per year. Mixing months and years is the commonest model error.' },
      {
        check: {
          ask: 'The rate is 0.05 per year and you deposit 100 dollars a month. What deposit rate goes in the equation, with t in years?',
          replies: ['100 per year', '1,200 per year', '12 per year', '100 per month, keeping t in years'],
          right: 1,
          why: 'With t in years, every rate must be per year. 100 dollars a month is 1,200 dollars a year. Putting 100 in would model a much smaller deposit.',
        },
      },
      { pause: 'Any questions so far? Partial fractions and unit checks are the two habits to build. Ask now if either is unclear.' },
      {
        solve: {
          title: 'Evaluate the first answer',
          prompt: 'Using y = ½(e^(−t) − e^(−3t)), find y(1). Take e^(−1) ≈ 0.3679 and e^(−3) ≈ 0.0498.',
          answer: 0.159,
          tolerance: 0.005,
          hints: [
            'Subtract: 0.3679 − 0.0498 = 0.3181.',
            'Half of 0.3181.',
          ],
          solution: 'y(1) = ½(0.3679 − 0.0498) = ½(0.3181) ≈ 0.159. Check: y starts at 0, rises, then falls back toward 0, so a small positive value near t = 1 is sensible.',
          after: 'About 0.159. The answer rises and then fades as both exponentials die out.',
        },
      },
      {
        solve: {
          title: 'Evaluate the second-order answer',
          prompt: 'Using y = e^(−t) − e^(−2t), the solution with y(0) = 0 and y′(0) = 1, find y(1). Take e^(−1) ≈ 0.3679 and e^(−2) ≈ 0.1353.',
          answer: 0.2326,
          tolerance: 0.005,
          hints: [
            'Subtract the two exponentials.',
            '0.3679 − 0.1353.',
          ],
          solution: 'y(1) = 0.3679 − 0.1353 = 0.2326. Check: at t = 0 the value is 0 and the slope is 1, so the curve rises at first, as 0.2326 at t = 1 suggests.',
          after: 'About 0.233. A quick rise from rest, then a slow fade.',
        },
      },
      {
        explain: {
          ask: 'Explain how you check a model’s answer, using the savings model as your example.',
          look: ['units', 'start', 'plausible', 'paid in', 'interest'],
          model: 'Check that the units agree (everything per year), that the start value is right (B of 0 is 0), and that the size is plausible: 12,000 paid in and 15,569 at the end means about 3,570 of interest, which is sensible at 5%.',
        },
      },
    ],
    recap: [
      'The Laplace recipe: transform, solve for Y, split by partial fractions, invert with the table, then check the starting values.',
      'Cover-up finds each partial-fraction number quickly: cover a factor and put its root in the rest.',
      'A model check has three parts: units agree, the start is right, and the size is plausible.',
    ],
    words: [
      { term: 'cover-up', means: 'a shortcut for partial fractions: cover one factor and put its root in the rest' },
      { term: 'forcing term', means: 'the right side of the equation, the outside push' },
      { term: 'continuous deposit', means: 'money added steadily, as a rate, rather than in lumps' },
      { term: 'plausible', means: 'the right size and sign for the story, even before it is exact' },
      { term: 'units check', means: 'making sure every rate uses the same time unit' },
    ],
    homework: {
      deed: 'Solve one Laplace problem and test one money model',
      how: '1. Solve y′ + 2y = e^(−t) with y(0) = 0 by Laplace, and check y(0). 2. Write B′ = rB + d for a savings goal you choose (any made-up numbers, with t in years). 3. Solve it, then check units, start and size in three written lines. 4. Photograph the page.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math301-9',
    title: 'A kitchen case: will the stew cool in time?',
    minutes: 14,
    goals: [
      'Fit Newton’s law of cooling to two temperature readings',
      'Compare a predicted time with a written safety rule',
      'Write a short note that leads with the answer and states its assumptions',
    ],
    steps: [
      {
        say: 'Now the work itself. A restaurant kitchen has a problem, and the tool for it is the cooling equation you already know.',
        board: {
          title: 'On the Job: A Kitchen Case',
          lines: [
            'Client: a restaurant kitchen manager',
            'Question: will a big pot cool fast enough?',
            'Tools: a thermometer and a calculator',
            'Product: a short note she can act on',
          ],
        },
      },
      { say: 'You work for a food-safety consultant. A kitchen manager emails: her stew keeps coming out of the walk-in cooler too warm. Is the pot the problem?' },
      { say: 'In the U.S., the FDA Food Code, which most states build their rules on, says cooked food must cool from 135 to 70 degrees Fahrenheit within two hours.' },
      {
        say: 'Then from 70 down to 41 within four more hours. The first two hours are the strict part. Your state or county may add its own rules, so check them.',
        board: {
          title: 'The rule (FDA Food Code)',
          lines: [
            '135 °F to 70 °F: within 2 hours',
            '70 °F to 41 °F: within 4 more hours',
            'The first stage is the hard one',
            'Local rules may differ: check yours',
          ],
        },
      },
      { say: 'Why two hours? Between 41 and 135 degrees bacteria can multiply quickly. The aim is to spend as little time in that range as you can.' },
      { say: 'The cooler holds steady at 38 degrees. The cook takes two readings in the middle of the pot: 135 at the start and 120 after 30 minutes.' },
      {
        say: 'Newton’s law fits. The surroundings are 38, so the gap is T − 38. Two readings fix the two unknowns, the constant A and the rate k.',
        board: {
          title: 'The model',
          lines: [
            'T′ = −k (T − 38),   T(0) = 135',
            'T(t) = 38 + 97 e^(−kt)',
            'T(30) = 120:  97 e^(−30k) = 82',
            'k = ln(97/82) / 30 ≈ 0.0056 per minute',
            'Reach 70 °F:  97 e^(−kt) = 32',
          ],
        },
      },
      { say: 'Solve for t: e^(−kt) = 32/97, so t = ln(97/32)/k. That is about 198 minutes. The limit is 120. This pot fails the first stage.' },
      {
        check: {
          ask: 'The model says the stew reaches 70 °F at about 198 minutes. What do you tell the manager?',
          replies: [
            'It passes, because 198 minutes is under six hours',
            'It fails the first stage, because 198 is over 120 minutes',
            'It passes if she stirs it now and then',
            'Nothing can be said from two readings',
          ],
          right: 1,
          why: 'The first stage is 135 to 70 within 2 hours, which is 120 minutes. 198 is well over that. The six-hour figure belongs to the whole cooling, not to this stage.',
        },
      },
      { say: 'Be honest about the model. Newton’s law treats the pot as one temperature. Thick stew cools from the outside in, so the middle lags. Say so.' },
      { say: 'So tell her to measure the center of the pot, where it is hottest. A reading near the edge would make the stew look safer than it is.' },
      { say: 'Next, the fix. Shallow pans, an ice bath, an ice paddle: each one raises k, the cooling rate. In the model, a bigger k is the whole story.' },
      {
        check: {
          ask: 'Which change would help the stew cool fastest?',
          replies: [
            'Pour it into one deep pot and cover it',
            'Split it into shallow pans in the cooler',
            'Raise the cooler’s temperature',
            'Wait until it is lukewarm before cooling',
          ],
          right: 1,
          why: 'Shallow pans give more surface for the volume, so heat leaves faster: a bigger k. A deep covered pot, a warmer cooler or a delay all make it worse.',
        },
      },
      {
        say: 'Now the deliverable. A good note leads with the answer, gives the number and limit, says what it assumes, and names a next step.',
        board: {
          title: 'The note',
          lines: [
            'Answer first: "The pot will not cool in time."',
            'The number: "About 198 minutes; the limit is 120."',
            'The assumption: "Two readings, cooler at 38 °F."',
            'The next step: "Try shallow pans, then re-measure."',
          ],
        },
      },
      { pause: 'Any questions so far? The step people skip is saying what the model assumes. A number with no assumptions looks more certain than it is.' },
      {
        code: {
          title: 'Write the note to the manager',
          kind: 'write',
          prompt: 'Write the note to the kitchen manager in three to six sentences. Lead with the answer, give the 198 minutes and the 120 limit, name an assumption, and suggest a next step.',
          starter: 'Hello, I looked at your stew and the numbers are interesting.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Gives the 198 minutes', uses: '198' },
            { name: 'Gives the 120-minute limit', uses: '120' },
            { name: 'Names an assumption or its basis', uses: 'assum|based on|rests on|readings', flags: 'i' },
            { name: 'Suggests a next step', uses: 'shallow|ice|re-?measure|next', flags: 'i' },
          ],
          hints: [
            'Start with the verdict in plain words: it will not cool in time.',
            'Then give the number and the limit, then what the model rests on, then what to try next.',
          ],
          solution: 'Your stew will not cool in time. The model says it takes about 198 minutes to reach 70 °F, and the limit is 120. This rests on two readings and a cooler held at 38 °F, so please measure the center of the pot too. Next, try shallow pans, then re-measure.',
          review: 'The professor looks for: the verdict first, both numbers, one honest assumption, and one concrete next step, in plain words a kitchen manager can use.',
          after: 'That note is something a consultant could send. It answers, shows the number, says what it rests on and what to do.',
        },
      },
      {
        solve: {
          title: 'A second pot',
          prompt: 'A second pot reads 135 °F at the start and 105 °F after 30 minutes in the same 38 °F cooler. In how many minutes does it reach 70 °F?',
          answer: 89.9,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'T = 38 + 97 e^(−kt). The gap at 30 minutes is 105 − 38 = 67, so e^(−30k) = 67/97, giving k ≈ 0.01234.',
            'Reaching 70 means a gap of 32, so e^(−kt) = 32/97 and t = ln(97/32)/k.',
          ],
          solution: 'e^(−30k) = 67/97, so k = ln(97/67)/30 = 0.3700/30 ≈ 0.01234. Then t = ln(97/32)/k = 1.109/0.01234 ≈ 89.9 minutes. That is under 120, so this pot passes the first stage.',
          after: 'About 90 minutes, so this pot passes. Same equation, a larger k, a different verdict.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does your note give the assumptions as well as the number?',
          example: 'A number alone sounds exact. The assumptions tell the reader how far to trust it, such as two readings, a steady cooler and a pot that behaves like one temperature.',
        },
      },
    ],
    recap: [
      'Two readings fit Newton’s law: T = ambient + A e^(−kt), with A from the start and k from the second reading.',
      'Compare the predicted time with the written rule: here 135 to 70 °F within two hours, in the U.S. Food Code.',
      'A good note leads with the answer, gives the number and limit, states the assumptions and names the next step.',
    ],
    words: [
      { term: 'ambient temperature', means: 'the temperature of the surroundings' },
      { term: 'cooling constant', means: 'the k in Newton’s law, how fast the gap shrinks' },
      { term: 'FDA Food Code', means: 'the U.S. model rules for safe food handling that states adopt' },
      { term: 'assumption', means: 'something a model takes as true without checking' },
      { term: 'handoff note', means: 'a short message that passes a result to the person who must act' },
    ],
    homework: {
      deed: 'Compare how fast a cup cools on the counter and in the fridge',
      how: '1. Fill two mugs with hot tap water, hot but not scalding, and do not use boiling water. 2. Put one on the counter and one in the fridge. 3. Read each with a kitchen thermometer every 5 minutes for 30 minutes and log the times. 4. For each, use the first and last readings and the surrounding temperature (the room, or the fridge’s setting) to find k, and say which is larger. 5. Write a three-sentence note about it, answer first.',
      link: 'https://www.fda.gov/food/retail-food-protection/fda-food-code',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math301-10',
    title: 'A pharmacy case: how a drug level builds up',
    minutes: 14,
    goals: [
      'Model a steady drip as C′ = R/V − kC and find its steady state',
      'Build Euler’s method in a spreadsheet and compare it with the formula',
      'State a model’s assumptions and its place beside real clinical judgment',
    ],
    steps: [
      {
        say: 'Next case: a clinical pharmacology team. The drug is made up, because the point is the method and not any real dose.',
        board: {
          title: 'On the Job: A Drug Model',
          lines: [
            'Client: a clinical pharmacology team',
            'Question: how fast does a drug level settle?',
            'Tools: one equation and a spreadsheet',
            'Rule: a model informs, clinicians decide',
          ],
        },
      },
      { say: 'The team studies a new drug, Drug X, given as a steady drip into a vein. They ask how long until the level in the blood settles, and where.' },
      { say: 'Model the body as one well-mixed pool of V liters. The drip adds R milligrams an hour. The body clears a fixed fraction k of what is there each hour.' },
      {
        say: 'Concentration is amount over volume, so the drip adds R/V to C each hour, and the body removes kC. That is the whole model.',
        board: {
          title: 'One-compartment model',
          lines: [
            'C = concentration, mg per liter;  t in hours',
            'C′ = R/V − k C',
            'R = 50 mg/h,  V = 40 L,  half-life 6 h',
            'k = ln 2 / 6 ≈ 0.1155 per hour',
            'Steady state: C′ = 0, so C = R/(kV)',
          ],
        },
      },
      { say: 'Does the shape look familiar? C′ = a − kC is the same as the cooling coffee. A new subject, the same equation. That is why this class travels so well.' },
      { say: 'Steady state first: 50 over (0.1155 × 40) is about 10.8 milligrams per liter. And the whole curve is C(t) = 10.8 (1 − e^(−kt)), rising from zero.' },
      {
        say: 'The half-life gives a rule of thumb. Each half-life closes half of the remaining gap to steady state. You can read the timing without a calculator.',
        board: {
          title: 'How long to settle',
          lines: [
            '1 half-life (6 h):  50% of steady state',
            '2 half-lives (12 h):  75%',
            '3 half-lives (18 h):  87.5%',
            'About 3.3 half-lives (20 h):  90%',
            '5 half-lives (30 h):  about 97%',
          ],
        },
      },
      {
        check: {
          ask: 'After three half-lives of the drip, how close is C to its steady value?',
          replies: ['75%', '87.5%', '90%', '95%'],
          right: 1,
          why: 'The remaining gap halves each half-life: 1/2, then 1/4, then 1/8. A gap of 1/8 means C is at 7/8, which is 87.5% of steady state.',
        },
      },
      { say: 'A spreadsheet cannot integrate. It steps. Euler’s method: new value = old value + step × the equation’s right side. Anyone can build it in a minute.' },
      {
        say: 'One row an hour. Column A is the time, column B the concentration. Each cell below the first uses the cell above it.',
        board: {
          title: 'Euler in a sheet (1-hour steps)',
          lines: [
            'A2 = 0 (time),   B2 = 0 (C at the start)',
            'A3 = A2 + 1',
            'B3 = B2 + 1 * (1.25 − 0.1155 * B2)',
            'Fill down 48 rows, then chart B against A',
            'R/V = 50/40 = 1.25 mg/L per hour',
          ],
        },
      },
      { say: 'Check the sheet against the formula. After two hours Euler gives 2.356; the exact value is 2.232. Euler runs high, as the rate falls during a step.' },
      {
        check: {
          ask: 'You halve Euler’s step, from one hour to half an hour. What happens to its error?',
          replies: ['It gets smaller', 'It gets larger', 'It stays the same', 'It becomes exactly zero'],
          right: 0,
          why: 'Euler’s error shrinks roughly in proportion to the step. Half the step means about half the error, at the cost of twice as many rows. It never reaches exactly zero.',
        },
      },
      { say: 'Now the ethics, part of the job. This drug and every number are invented. Real dosing is decided by clinicians using real patient data.' },
      { say: 'When you hand a model over, state its assumptions: one pool, constant clearance, a steady drip. Real bodies differ, so give a range, not a promise.' },
      {
        check: {
          ask: 'Which sentence belongs in the handoff note?',
          replies: [
            'Patients should receive 50 mg an hour',
            'The model proves the drip is safe',
            'The model assumes one pool and constant clearance, so treat results as estimates',
            'Real patients will follow the curve exactly',
          ],
          right: 2,
          why: 'A model note states what it assumes and how far to trust it. It does not give medical orders, claim safety, or promise that real bodies will match.',
        },
      },
      { pause: 'Any questions so far? A good question is what happens if clearance changes, because that is exactly what a changed k does in the equation.' },
      {
        solve: {
          title: 'A stronger drip',
          prompt: 'A made-up drug has a half-life of 8 hours, is dripped at R = 80 mg/h, and spreads through V = 40 L. What is the steady-state concentration, in mg per liter?',
          answer: 23.08,
          tolerance: 0.1,
          unit: 'mg/L',
          hints: [
            'First k = ln 2 / 8 ≈ 0.08664 per hour.',
            'Steady state is R/(kV) = 80 / (0.08664 × 40).',
          ],
          solution: 'k = ln 2 / 8 = 0.08664 per hour. C = R/(kV) = 80 / (0.08664 × 40) = 80 / 3.466 ≈ 23.08 mg/L. Check: a longer half-life and a bigger R both raise the level above the earlier 10.8.',
          after: 'About 23.1. Both the stronger drip and the slower clearance push the steady level up.',
        },
      },
      {
        solve: {
          title: 'Two Euler steps',
          prompt: 'Use Euler with a one-hour step on C′ = 2 − 0.2C, starting at C(0) = 0. What is C after two steps, at t = 2?',
          answer: 3.6,
          hints: [
            'First step: C1 = 0 + 1 × (2 − 0.2 × 0) = 2.',
            'Second step: C2 = 2 + 1 × (2 − 0.2 × 2).',
          ],
          solution: 'C1 = 0 + (2 − 0) = 2. C2 = 2 + (2 − 0.4) = 2 + 1.6 = 3.6. The exact value is 10(1 − e^(−0.4)) = 3.30, so Euler runs high, as it did before.',
          after: '3.6. Each step adds a little less than the one before, because the clearance grows with the level.',
        },
      },
      {
        explain: {
          ask: 'Explain why one equation fits both a cooling cup of coffee and a drug drip.',
          look: ['rate', 'proportional', 'gap', 'steady state', 'same'],
          model: 'In both, something pushes the quantity toward a target, and the push is proportional to the gap. Coffee moves toward room temperature. The drug level moves toward R/(kV). Same equation, same exponential approach.',
        },
      },
    ],
    recap: [
      'A drip into a well-mixed pool gives C′ = R/V − kC: the same equation shape as cooling, with steady state R/(kV).',
      'Each half-life closes half the gap to steady state, so about five half-lives reach roughly 97%.',
      'Euler’s method steps a sheet row by row. A smaller step is closer to the formula, and the note states the assumptions.',
    ],
    words: [
      { term: 'half-life', means: 'the time for an amount to fall to half through steady clearance' },
      { term: 'clearance rate', means: 'the fraction of a drug the body removes per unit time' },
      { term: 'compartment', means: 'a well-mixed pool a model treats as one place' },
      { term: 'Euler’s method', means: 'stepping a solution forward using the equation’s current rate' },
      { term: 'steady state', means: 'the level where input and output balance' },
    ],
    homework: {
      deed: 'Build the made-up drug model in a spreadsheet and compare it',
      how: '1. In Google Sheets or Excel, make columns for time and C. 2. Use R/V = 1.25 and k = 0.1155, with C = 0 at the start, and Euler steps of one hour for 48 hours. 3. Add a second column using the exact formula 10.82 × (1 − e^(−0.1155 t)). 4. Chart both and write one sentence on how close they are. Do this with the made-up drug only.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math301-11',
    title: 'A health office case: how an outbreak grows',
    minutes: 14,
    goals: [
      'Read the SIR model’s equations and the meaning of R0',
      'Compute a growth rate, a doubling time and a herd immunity threshold',
      'Report model scenarios with ranges and limits, not one exact forecast',
    ],
    steps: [
      {
        say: 'Third case: a county health office. People in this job use a three-line model every season. You will build it.',
        board: {
          title: 'On the Job: An Outbreak Model',
          lines: [
            'Client: a county health office',
            'Question: how fast could an outbreak grow?',
            'Tool: the SIR model in a spreadsheet',
            'Product: scenarios with their limits',
          ],
        },
      },
      { say: 'A health analyst gets a call: a school of 1,000 students has a flu-like illness going around. Managers ask how bad it could get, and when.' },
      { say: 'The SIR model sorts everyone into three groups: Susceptible, Infected and Recovered. Two rates move people from one group to the next.' },
      {
        say: 'Here are the equations. Contacts move people from S to I, and recovery moves people from I to R. The total N stays fixed.',
        board: {
          title: 'The SIR equations',
          lines: [
            'S′ = −β S I / N',
            'I′ = β S I / N − γ I',
            'R′ = γ I',
            'β: spreading rate per day;  γ: recovery rate',
            'N = S + I + R, a constant',
          ],
        },
      },
      { say: 'A check for your head: add the three equations. S′ + I′ + R′ = 0, so nobody appears or vanishes. If your sheet’s total drifts, you mistyped.' },
      { say: 'Early on almost everyone is susceptible, so S/N is near 1. Then I′ is about (β − γ) I. That is exponential growth when β is bigger than γ.' },
      {
        say: 'The key number is R0, the number of new cases each case causes early on. It is β over γ. Above 1, the outbreak grows.',
        board: {
          title: 'Reading the rates',
          lines: [
            'R0 = β / γ',
            'β = 0.5/day, γ = 0.25/day:  R0 = 2',
            'Early growth rate: β − γ = 0.25 per day',
            'Doubling time: ln 2 / 0.25 ≈ 2.8 days',
            'It grows only while R0 × S/N > 1',
          ],
        },
      },
      {
        check: {
          ask: 'If R0 = 0.8, what happens to a small outbreak?',
          replies: ['It grows slowly', 'It fades out', 'It stays at one level', 'It infects everyone'],
          right: 1,
          why: 'R0 below 1 means each case causes fewer than one new case. Each wave is smaller than the last, so the outbreak dies out, even with no one immune.',
        },
      },
      { say: 'The epidemic turns over when S/N falls to 1/R0. With R0 = 2, that is half the school. After that, new cases fall, even before everyone has had it.' },
      { say: 'The same arithmetic gives the herd immunity threshold: the immune share needed is 1 − 1/R0. For R0 = 2, that is 50%, in this simple model.' },
      {
        check: {
          ask: 'In this simple model, R0 = 4. What share must be immune so a case infects fewer than one other?',
          replies: ['25%', '50%', '75%', '100%'],
          right: 2,
          why: 'The threshold is 1 − 1/R0 = 1 − 1/4 = 3/4, or 75%. Then S/N is 1/4, and R0 × S/N = 1, the point where growth stops.',
        },
      },
      {
        say: 'Now the sheet. One row a day, with Euler steps. Each row is computed from the one above. Start with 990 susceptible, 10 infected and none recovered.',
        board: {
          title: 'SIR rows in a sheet',
          lines: [
            'Row 2: S = 990,  I = 10,  R = 0',
            'New cases = 0.5 * S2 * I2 / 1000',
            'S3 = S2 − new cases',
            'I3 = I2 + new cases − 0.25 * I2',
            'R3 = R2 + 0.25 * I2',
          ],
        },
      },
      { say: 'Run it for 100 days, find the peak of I and the day it comes, then change β and run again. You are producing scenarios, not forecasts.' },
      { say: 'The report matters as much as the run. Give a range from several values of β. Say what the model leaves out, like school closures, masks and vaccines.' },
      {
        check: {
          ask: 'Which sentence best fits a report on this model?',
          replies: [
            'Exactly 312 students will be sick on day 21',
            'Nothing needs to be done until the peak',
            'The model shows the outbreak cannot be stopped',
            'If R0 is near 2, the peak could come within weeks; the range depends on the data',
          ],
          right: 3,
          why: 'A scenario report gives a range tied to an assumption and avoids exact promises. The other lines claim certainty or advise actions the model cannot support.',
        },
      },
      { pause: 'Any questions so far? A good question is where β comes from. In real work it is fitted to case counts, and it changes as people change their behavior.' },
      {
        solve: {
          title: 'A faster spreader',
          prompt: 'In an SIR model, β = 0.6 per day and γ = 0.2 per day. Early on, how many days does it take for infections to double?',
          answer: 1.73,
          tolerance: 0.02,
          unit: 'days',
          hints: [
            'The early growth rate is β − γ = 0.4 per day.',
            'Doubling time is ln 2 divided by the growth rate.',
          ],
          solution: 'Early on I′ ≈ (β − γ)I = 0.4 I, so I grows like e^(0.4t). It doubles when e^(0.4t) = 2, so t = ln 2 / 0.4 = 0.693/0.4 ≈ 1.73 days. Here R0 = 3.',
          after: 'About 1.7 days. A bigger β shortens the doubling time a lot.',
        },
      },
      {
        solve: {
          title: 'One Euler step',
          prompt: 'N = 1,000, S = 990, I = 10, β = 0.5 and γ = 0.25 per day. With a one-day step, how many people are infected after one day, in the second row?',
          answer: 12.45,
          tolerance: 0.05,
          hints: [
            'New cases = 0.5 × 990 × 10 / 1000 = 4.95.',
            'I after one day = 10 + 4.95 − 0.25 × 10.',
          ],
          solution: 'New cases = 0.5 × 990 × 10 / 1000 = 4.95. Recoveries = 0.25 × 10 = 2.5. So I = 10 + 4.95 − 2.5 = 12.45. The infected count grows about 24% in the first day.',
          after: '12.45 infected after one day: growth of about 25% a day, which is β − γ = 0.25.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does R0 tell you, and why can a model like this not give one exact prediction?',
          example: 'R0 is how many new cases each case causes at first; above 1 it grows. The model cannot be exact because β changes with behavior and the model leaves out masks, closures and vaccines.',
        },
      },
    ],
    recap: [
      'SIR sorts people into Susceptible, Infected and Recovered, with S + I + R constant, and rates β and γ.',
      'R0 = β/γ. Early growth is e^((β − γ)t), and the herd immunity threshold in the simple model is 1 − 1/R0.',
      'Report scenarios with ranges and the model’s limits, never a single forecast stated as certain.',
    ],
    words: [
      { term: 'SIR model', means: 'a model that sorts a population into susceptible, infected and recovered' },
      { term: 'R0', means: 'the average number of new cases each early case causes' },
      { term: 'doubling time', means: 'how long a growing quantity takes to double' },
      { term: 'herd immunity threshold', means: 'the immune share at which each case infects fewer than one other' },
      { term: 'scenario', means: 'a what-if run of a model under stated assumptions' },
    ],
    homework: {
      deed: 'Build an SIR sheet for 1,000 people and run three scenarios',
      how: '1. In a spreadsheet, start with S = 990, I = 10, R = 0, and γ = 0.25. 2. Fill 100 daily rows with the formulas on the board. 3. Run it with β = 0.4, 0.5 and 0.7 and note the day and height of the peak of I for each. 4. Make one chart with three lines, and write two sentences reporting the range. This is a classroom model, not a forecast of anything real.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math301-12',
    title: 'An engineering case: a fan that shakes',
    minutes: 14,
    goals: [
      'Compute a natural frequency and compare it with a driving frequency',
      'Find a steady vibration amplitude with damping from the formula',
      'Write a design note that says what to change and what a licensed engineer must still check',
    ],
    steps: [
      {
        say: 'Fourth case: an engineering firm. A fan on a roof, and a spring equation with a push. This is the second-order work of lesson two, at work.',
        board: {
          title: 'On the Job: A Vibration Check',
          lines: [
            'Client: a mechanical engineering firm',
            'Question: will a fan shake its mounts?',
            'Tool: the damped, forced spring equation',
            'Product: a short design note',
          ],
        },
      },
      { say: 'A building engineer asks about a rooftop fan. It weighs 100 kilograms and sits on mounts that act like a spring of 400,000 newtons per meter.' },
      { say: 'The fan runs at 600 revolutions a minute, which is 10 a second. A small imbalance pushes on the mounts once a turn. Is 10 pushes a second a problem?' },
      {
        say: 'Set up the equation: mass times acceleration, plus damping, plus the spring, equals the push. The push is a cosine at the fan’s speed.',
        board: {
          title: 'The setup',
          lines: [
            'm y″ + c y′ + k y = F0 cos(ωt)',
            'm = 100 kg,  k = 400,000 N/m',
            'c = 2,000 N·s/m,  F0 = 500 N',
            'Natural frequency: ω0 = √(k/m)',
            'Fan: ω = 2π × 10 = 62.8 rad/s',
          ],
        },
      },
      { say: 'Natural frequency: √(400,000/100) = √4,000, about 63.2 radians a second. Divide by 2π for hertz: about 10.07 hertz.' },
      { say: 'The fan pushes at 10 hertz and the mounts like to swing at 10.07. That is resonance, like pushing a swing in time with its rhythm. The motion builds.' },
      {
        check: {
          ask: 'A child on a swing is pushed once each swing, in step with its own rhythm. What happens to the swing’s motion?',
          replies: [
            'It dies out',
            'It stays small and steady',
            'It builds up until friction or the child limits it',
            'It stops after one push',
          ],
          right: 2,
          why: 'Pushing in step with the natural rhythm adds energy each cycle, so the swing builds. In a real system, damping limits how high it gets.',
        },
      },
      { say: 'For a steady drive the size of the swing settles at a fixed amplitude. The damping term keeps the bottom of the fraction from reaching zero.' },
      {
        say: 'Put the fan’s numbers in. The spring term nearly cancels, since the fan is close to resonance. The damping term does almost all the work.',
        board: {
          title: 'Steady amplitude',
          lines: [
            'A = F0 / √( (k − mω²)² + (cω)² )',
            'k − mω² = 400,000 − 394,784 = 5,216',
            'cω = 2,000 × 62.83 = 125,664',
            'A = 500 / 125,775 ≈ 0.0040 m',
            'About 4 mm of motion at the mounts',
          ],
        },
      },
      { say: 'Compare: a steady 500 newtons would push the spring only 1.25 millimeters. At resonance it moves about 4 millimeters, over three times more.' },
      { say: 'Damping set that limit. With less damping the amplitude rises sharply. So engineers add damping, or move the frequencies apart, rather than hope.' },
      { say: 'Also ask what the push really is. F0 = 500 newtons came from the fan’s maker, who knows its imbalance. An engineer uses data like that, not a guess.' },
      {
        check: {
          ask: 'Which change moves the fan away from resonance?',
          replies: [
            'Paint the mounts and keep running it at 10 Hz',
            'Mount it on softer springs so the natural frequency is well below 10 Hz',
            'Add weight until it feels solid',
            'Do nothing, since 4 mm is always fine',
          ],
          right: 1,
          why: 'Softer springs lower the natural frequency, and a drive well above it is isolated. The rule of thumb is to drive faster than about 1.4 times the natural frequency.',
        },
      },
      {
        lab: {
          title: 'A driven weight at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A weight on a spring, with a crank that shakes its top end. We will drive it at three speeds.',
          steps: [
            { do: 'Turn the crank slowly', see: 'The weight follows your hand, moving about as far as the top moves. A slow drive just carries it along.' },
            { do: 'Turn the crank near the weight’s own rhythm', see: 'The weight swings far wider than your hand moves. That is resonance, and it grows with every turn.' },
            {
              do: 'Turn the crank quickly',
              ask: 'What does the weight do when the drive is much faster than its natural rhythm?',
              replies: ['It barely moves', 'It swings wildly', 'It moves exactly as far as the hand'],
              right: 0,
              why: 'Far above resonance the mass cannot keep up with the quick push, so it hardly moves. That is how a soft mount isolates a machine.',
            },
            { do: 'Clip on a damper and run through resonance again', see: 'The big swing is much smaller. Damping flattens the peak, as the cω term in the formula said.' },
          ],
          record: 'In your own words: what are two ways to keep a machine from shaking its mounts?',
          after: 'You saw the three regions of the curve: carried along, resonance, and isolated. The formula describes all three.',
        },
      },
      {
        say: 'Now the standards. A calculation like this is a screen, not a signoff. Real designs follow building codes and are checked by a licensed engineer.',
        board: {
          title: 'The design note',
          lines: [
            'Finding: "10 Hz drive; natural frequency 10.07 Hz"',
            'Effect: "About 4 mm motion at the mounts"',
            'Change: "Softer mounts, or add damping"',
            'Limit: "A licensed engineer must verify the design"',
          ],
        },
      },
      { pause: 'Any questions so far? One that engineers ask: what if the fan speed drifts? Then the same formula tells you how close you can afford to be.' },
      {
        solve: {
          title: 'A different mount',
          prompt: 'A 64 kg unit sits on mounts of stiffness 400,000 N/m. What is its natural frequency in hertz?',
          answer: 12.58,
          tolerance: 0.05,
          unit: 'Hz',
          hints: [
            'First ω0 = √(k/m) = √(400,000/64) = √6,250.',
            '√6,250 ≈ 79.06 rad/s. Divide by 2π ≈ 6.283.',
          ],
          solution: 'ω0 = √(400,000/64) = √6,250 ≈ 79.06 rad/s. In hertz that is 79.06/(2π) ≈ 12.58 Hz. A fan at 600 rpm (10 Hz) would be below it, close enough to worry about.',
          after: 'About 12.6 hertz. A lighter unit has a higher natural frequency, but 10 hertz is still within about 20% of it, so distance alone is not safe.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is resonance, and what are two ways an engineer avoids it?',
          example: 'Resonance is pushing a system at its own natural frequency so the motion builds. Avoid it by moving the natural frequency away from the drive, such as with softer mounts, or by adding damping.',
        },
      },
    ],
    recap: [
      'The natural frequency is ω0 = √(k/m). A drive close to it causes resonance, and damping limits how large the motion gets.',
      'The steady amplitude is F0 over √((k − mω²)² + (cω)²), which makes the damping term the limit at resonance.',
      'A design note gives the finding, the effect, the change and the limit, including a licensed engineer’s check.',
    ],
    words: [
      { term: 'natural frequency', means: 'the rate a system swings at when left alone' },
      { term: 'resonance', means: 'large motion from pushing at the natural frequency' },
      { term: 'steady-state amplitude', means: 'the size of the swing once the start-up has died out' },
      { term: 'isolation', means: 'mounting a machine so little of its shake passes on' },
      { term: 'licensed professional engineer', means: 'an engineer legally allowed to sign off a design' },
    ],
    homework: {
      deed: 'Test a pendulum’s period against its formula',
      how: '1. Tie a washer or small key to a string and hang it from a doorframe. 2. Cut lengths of about 25, 50 and 100 cm, measured from the pivot to the middle of the weight. 3. With small swings only, time ten swings with your phone and divide by ten. 4. Compare each with T = 2π√(L/9.8), which gives about 1.00, 1.42 and 2.01 seconds. 5. Write down the percent difference for each.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math301-13',
    title: 'Project, plan: choose a balance to model',
    minutes: 12,
    goals: [
      'Choose one real or invented balance and state a question the model can answer',
      'Write the equation, the variables with units, and the four numbers it needs',
      'Do a sign check that catches a wrong equation in ten seconds',
    ],
    steps: [
      {
        say: 'For the rest of the class you build one thing: a model of a balance in your own life, tested against real numbers, finished as a one-page report.',
        board: {
          title: 'Project: Your Money Model',
          lines: [
            'One balance: savings, a loan or a card',
            'One equation: B′ = r B + d (or minus a payment)',
            'Four sittings: plan, build, check, show',
            'You keep the sheet and a one-page report',
          ],
        },
      },
      { say: 'Why money? It has everything we practiced: a rate in, a rate out, a starting value, and real data to check against on any statement or app.' },
      { say: 'Pick one: a savings account or goal, a student or car loan, or a credit card. With none, invent one with realistic numbers. That is fine here.' },
      {
        say: 'Each has the same shape. Interest adds to the balance in proportion to it. A deposit adds a steady amount. A payment takes a steady amount away.',
        board: {
          title: 'Choose your balance',
          lines: [
            'Savings:  B′ = r B + d   (deposits d per year)',
            'Loan:  L′ = r L − p   (payments p per year)',
            'Card or other debt: the same, if payments are steady',
            'Real statement or invented numbers: both fine',
            'Never share account numbers or passwords',
          ],
        },
      },
      {
        check: {
          ask: 'Which equation fits a loan balance L with interest rate r and payments p per year?',
          replies: ['L′ = r L + p', 'L′ = r L − p', 'L′ = −r L', 'L′ = p − r'],
          right: 1,
          why: 'Interest raises the balance by r L and the payments lower it by p, so L′ = rL − p. A plus sign would make payments increase the debt.',
        },
      },
      { say: 'Write four numbers: the starting balance, the yearly rate, the yearly deposit or payment, and the time span. Time in years, money per year.' },
      { say: 'A good plan starts with a question the model can answer. For savings: what will I have in five years? For a loan: how long until it is gone?' },
      {
        say: 'Put the plan on one page. A reader should see the question, the equation, the numbers and the way you will test it, in under a minute.',
        board: {
          title: 'A plan on one page',
          lines: [
            'Question: what will I find out?',
            'Variables with units: B in dollars, t in years',
            'Equation:  B′ = r B + d,   B(0) = B0',
            'Numbers: B0, r, d, and the time span',
            'Check: compare with real statement balances',
          ],
        },
      },
      { say: 'Worked example: save 3,600 dollars a year steadily at 4% a year, starting from zero. The equation is B′ = 0.04B + 3,600 with B(0) = 0.' },
      {
        say: 'It is linear with a constant right side, so find the constant solution first, add the decaying family, and fit the start.',
        board: {
          title: 'Solve the plan',
          lines: [
            'B′ − 0.04 B = 3,600',
            'Constant solution: B = −3,600/0.04 = −90,000',
            'B = −90,000 + C e^(0.04t);  B(0) = 0:  C = 90,000',
            'B = 90,000 (e^(0.04t) − 1)',
            'B(5) = 90,000 (e^(0.2) − 1) ≈ 19,926 dollars',
          ],
        },
      },
      {
        check: {
          ask: 'A loan has L(0) = 10,000, r = 0.06 and p = 2,400 a year. How does the balance change at the start?',
          replies: [
            'Rises by 600 a year',
            'Falls by 1,800 a year',
            'Falls by 2,400 a year',
            'Does not change',
          ],
          right: 1,
          why: 'L′ = rL − p = 0.06 × 10,000 − 2,400 = 600 − 2,400 = −1,800. The balance falls by 1,800 a year at first.',
        },
      },
      { say: 'Why a model at all, when a calculator exists? Because the model answers what-if questions: what if I pay 50 more a month, or the rate changes?' },
      { say: 'Do that sign check before anything else. If the balance should shrink and the equation says it grows, a sign is wrong. It takes ten seconds.' },
      { say: 'Also decide what to compare with. A statement shows the balance each month. Three or four real balances are enough to test the model.' },
      { pause: 'Any questions so far? The decision that matters most is which balance to pick. Pick the one you will really have numbers for.' },
      {
        solve: {
          title: 'Savings after three years',
          prompt: 'A savings plan has B′ = 0.04B + 5,000 with B(0) = 0, time in years. Use B = 125,000 (e^(0.04t) − 1) to find B(3), in dollars. Take e^(0.12) ≈ 1.12750.',
          answer: 15937,
          tolerance: 20,
          unit: 'dollars',
          hints: [
            'The constant is 5,000/0.04 = 125,000. At t = 3 the exponent is 0.12.',
            '125,000 × (1.1275 − 1) = 125,000 × 0.1275.',
          ],
          solution: 'B(3) = 125,000 (e^(0.12) − 1) = 125,000 × 0.1275 ≈ 15,937 dollars. Check: 3 × 5,000 = 15,000 paid in, and interest adds about 940.',
          after: 'About 15,940 dollars. Interest added about 940 on 15,000 paid in, plausible for three years at 4%.',
        },
      },
      {
        note: {
          prompt: 'Write your project plan in one or two sentences: which balance, what question, and which numbers.',
          example: 'I will model my laptop loan: L(0) = 1,200, r = 0.08, p = 480 a year. When will it be paid off, and how much interest will I pay?',
        },
      },
    ],
    recap: [
      'The project is a model of one balance: B′ = rB + d for savings, L′ = rL − p for a loan, with units kept consistent.',
      'A plan states the question, the variables with units, the equation, the four numbers, and how you will check it.',
      'Do the sign check first: at the start, should the balance rise or fall, and does the equation agree?',
    ],
    words: [
      { term: 'balance', means: 'the amount of money in an account or owed on a loan at a time' },
      { term: 'APR', means: 'annual percentage rate, the yearly interest rate a lender or bank quotes' },
      { term: 'deposit rate', means: 'money added per unit time, such as dollars per year' },
      { term: 'payment rate', means: 'money paid per unit time against a debt' },
      { term: 'sign check', means: 'testing whether the equation’s rise or fall at the start matches reality' },
    ],
    homework: {
      deed: 'Choose your balance and write the one-page plan',
      how: '1. Pick one balance: a savings goal, a loan or a card (made-up numbers are fine). 2. Write the question you want answered. 3. Write the four numbers with units (years, dollars per year). 4. Write the equation with its starting value and do the sign check in one line. 5. If you have a real statement, note three balances and dates to test against later, with no account numbers on the page.',
      link: 'https://www.consumerfinance.gov/consumer-tools/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math301-14',
    title: 'Project, build: the formula and the sheet',
    minutes: 13,
    goals: [
      'Solve a balance equation in closed form and find a payoff time',
      'Build a month-by-month Euler sheet for the same model',
      'Compare the two and find a typo or units slip when they disagree',
    ],
    steps: [
      {
        say: 'Today you build the model twice: once as a formula from calculus, and once as a sheet that steps month by month. They should agree.',
        board: {
          title: 'Build the Model',
          lines: [
            'Solve the equation by hand',
            'Build an Euler sheet, one row a month',
            'Compare the two answers',
            'Keep both, with units labeled',
          ],
        },
      },
      { say: 'Savings first, from last time: B = (B0 + d/r) e^(rt) − d/r. A loan is the same pattern with the payment p in place of the deposit d.' },
      {
        say: 'For L′ = rL − p, the constant solution is L = p/r, and the family is C e^(rt). Fit L(0) = L0 and you have the whole loan.',
        board: {
          title: 'Loan formula',
          lines: [
            'L′ = r L − p,   L(0) = L0',
            'L = (L0 − p/r) e^(rt) + p/r',
            'L0 = 10,000,  r = 0.06,  p = 2,400',
            'p/r = 40,000:  L = −30,000 e^(0.06t) + 40,000',
            'Check t = 0:  −30,000 + 40,000 = 10,000 ✓',
          ],
        },
      },
      { say: 'Read the formula for meaning. The p/r term is the balance where interest alone equals the payment. Start above it and the debt grows.' },
      { say: 'When is it paid off? Set L = 0: e^(0.06t) = 40,000/30,000 = 4/3. So t = ln(4/3)/0.06, about 4.79 years.' },
      { say: 'In general T = (1/r) ln( p / (p − rL0) ). It exists only if p is more than rL0, the first year’s interest. Otherwise the payments never catch up.' },
      {
        check: {
          ask: 'A loan has L0 = 10,000 and r = 0.06. Which yearly payment never pays it off?',
          replies: ['2,400', '1,200', '600', '900'],
          right: 2,
          why: 'The first year’s interest is 0.06 × 10,000 = 600. A payment of exactly 600 only covers interest, so the balance never falls. Anything bigger does pay it off.',
        },
      },
      {
        say: 'Now the sheet. One row a month. Each new balance is the old one plus one-twelfth of the yearly rate of change.',
        board: {
          title: 'Euler, one row a month',
          lines: [
            'A2 = 0 (month),   B2 = 10000 (balance)',
            'A3 = A2 + 1',
            'B3 = B2 + (1/12) * (0.06 * B2 − 2400)',
            'Fill down until the balance is zero or less',
            'Months / 12 = years. The formula said 4.79',
          ],
        },
      },
      { say: 'Why do the two differ at all? The sheet freezes the rate for a whole month. The formula lets it move every instant. Smaller steps close the gap.' },
      { say: 'The first step on the board: 10,000 + (1/12)(600 − 2,400) = 10,000 − 150 = 9,850. Check that your own first row says the same.' },
      { say: 'Then compare the two answers. A few percent apart is fine, because they step differently. If they differ by half, one of them has a typo. Find it now.' },
      {
        check: {
          ask: 'Your formula says 4.8 years and your sheet says 9.6 years. What do you do?',
          replies: [
            'Trust the sheet',
            'Average the two',
            'Hunt for a typo or a units mix-up in one of them',
            'Round both to 5',
          ],
          right: 2,
          why: 'A factor of two is not rounding error. It is nearly always a typo or a units slip, such as a payment per month used with a rate per year.',
        },
      },
      { say: 'The common slips: a percent typed as 6 instead of 0.06, a monthly payment with a yearly rate, and the payment’s sign. Check the rate cell first.' },
      {
        say: 'Keep a short list beside the sheet. Each line is a check that passed. It is the same habit as the three checks in lesson five.',
        board: {
          title: 'Checks before you move on',
          lines: [
            'Rate is 0.06, not 6',
            'Payment is per year if the rate is per year',
            'The first step goes the right way',
            'Sheet and formula agree within a few percent',
          ],
        },
      },
      { pause: 'Any questions so far? If your balance is a savings goal, the same steps work with the deposit added instead of subtracted.' },
      {
        solve: {
          title: 'Payoff time of a smaller loan',
          prompt: 'A loan has L0 = 6,000, r = 0.05 and p = 1,800 a year. Using T = (1/r) ln( p / (p − r L0) ), how many years until it is paid off?',
          answer: 3.646,
          tolerance: 0.02,
          unit: 'years',
          hints: [
            'First the yearly interest: r L0 = 0.05 × 6,000 = 300, so p − rL0 = 1,500.',
            'T = 20 × ln(1,800/1,500) = 20 × ln(1.2).',
          ],
          solution: 'p − rL0 = 1,800 − 300 = 1,500. T = (1/0.05) ln(1,800/1,500) = 20 ln(1.2) = 20 × 0.1823 ≈ 3.65 years. Check: 3.65 years of 1,800 is about 6,570, a bit more than 6,000 because of interest.',
          after: 'About 3.65 years. The payments total a little over the loan, since interest is added.',
        },
      },
      {
        solve: {
          title: 'The first sheet step',
          prompt: 'For L′ = 0.06 L − 2,400 with L(0) = 10,000, one Euler step of one month gives what balance after month 1, in dollars?',
          answer: 9850,
          hints: [
            'The yearly rate of change is 0.06 × 10,000 − 2,400.',
            'A month is 1/12 of a year, so add (1/12) times that rate.',
          ],
          solution: 'Rate of change = 600 − 2,400 = −1,800 per year. A month is 1/12 of a year, so the change is −150. New balance 10,000 − 150 = 9,850 dollars.',
          after: '9,850. The balance falls a little under 150 a month at the start, and by a little more each month later, because the interest shrinks.',
        },
      },
      {
        explain: {
          ask: 'Explain why the formula and the sheet should agree, and what you do if they do not.',
          look: ['same', 'equation', 'step', 'typo', 'units'],
          model: 'Both solve the same equation: the formula exactly, the sheet by small steps. They should agree within a few percent. If not, look for a typo or a units slip, like a monthly payment with a yearly rate.',
        },
      },
    ],
    recap: [
      'The loan formula is L = (L0 − p/r) e^(rt) + p/r. It is paid off at T = (1/r) ln(p/(p − rL0)) if p exceeds the first year’s interest.',
      'The Euler sheet adds one-twelfth of the yearly change each month, row by row.',
      'Compare the two. A few percent apart is fine, and a factor like two means a typo or a units slip.',
    ],
    words: [
      { term: 'closed form', means: 'an exact formula for the solution' },
      { term: 'payoff time', means: 'how long until a loan balance reaches zero' },
      { term: 'Euler step', means: 'a small step that adds the step size times the current rate of change' },
      { term: 'units slip', means: 'mixing per-month and per-year numbers in one equation' },
      { term: 'cross-check', means: 'solving the same problem two ways to catch mistakes' },
    ],
    homework: {
      deed: 'Build your formula and your Euler sheet and compare them',
      how: '1. Solve your own balance equation by hand, as on the board, and write the answer to your plan’s question. 2. In a spreadsheet, build the monthly Euler rows for the same numbers. 3. Put the sheet’s answer beside the formula’s and compute the percent difference. 4. If they differ by more than a few percent, find the typo or units slip and write down what it was. 5. Save the file.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math301-15',
    title: 'Project, check: real numbers against the model',
    minutes: 12,
    goals: [
      'Build a table of real balances against model balances and measure the gap',
      'Convert a monthly-compounded rate to a continuous one',
      'Change one cause at a time and say what the model still ignores',
    ],
    steps: [
      {
        say: 'Now the honest part. You put real balances next to what your model predicted and see how far off it is. A model is only worth what it survives.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Real balances against the model',
            'Find the gap and name its cause',
            'Fix the biggest cause, one at a time',
            'Say what the model still ignores',
          ],
        },
      },
      { say: 'Put a table in your sheet: the month, the real balance, the model balance and the gap. Add a column for the gap as a percent of the real balance.' },
      {
        say: 'Three or four real points are enough. If you used invented numbers, make a pretend statement from a lender’s calculator and test against that.',
        board: {
          title: 'The check table',
          lines: [
            'Month | Real | Model | Gap | Gap %',
            'Gap = model − real, in dollars',
            'Gap % = gap / real × 100',
            'A small gap, steady in size: good',
            'A gap that grows each month: find the cause',
          ],
        },
      },
      { say: 'A gap has causes. The commonest: the bank compounds monthly, but our equation compounds continuously, every instant. Close, but not equal.' },
      { say: 'Fix it by converting the rate. If the bank’s yearly rate, APR, is compounded monthly, the matching continuous rate is r = 12 ln(1 + APR/12).' },
      {
        say: 'Why? In a month the bank multiplies the balance by (1 + APR/12). The model multiplies it by e^(r/12). Make them equal and solve for r.',
        board: {
          title: 'Converting the rate',
          lines: [
            'Bank each month: × (1 + APR/12)',
            'Model each month: × e^(r/12)',
            'Set equal:  e^(r/12) = 1 + APR/12',
            'r = 12 ln(1 + APR/12)',
            'APR 12%:  r = 12 ln(1.01) ≈ 0.1194',
          ],
        },
      },
      {
        check: {
          ask: 'A bank pays 6% APR, compounded monthly. Which continuous rate matches it?',
          replies: [
            '0.0600 exactly',
            '0.0599, a little below 0.06',
            '0.0612, a little above 0.06',
            '0.0500',
          ],
          right: 1,
          why: 'r = 12 ln(1.005) = 12 × 0.0049875 ≈ 0.05985. Continuous compounding earns slightly more than monthly compounding at the same rate, so matching the bank needs a slightly smaller r.',
        },
      },
      { say: 'If the gap grows steadily each month, suspect the rate. If it jumps once, suspect a single payment or fee. The shape of the gap points to its cause.' },
      { say: 'Other causes: a payment on a different day, a fee, a rate that changed, or a payment of another size. Check the dates and amounts on the statement.' },
      { say: 'Pick the biggest cause first. Fixing a one-dollar effect while a hundred-dollar one stands is a lot of work for nothing.' },
      { say: 'Fix one cause at a time and recheck the table. If the gap shrinks, keep the fix. If it does not, put it back and try another cause.' },
      {
        check: {
          ask: 'You fix two things at once and the gap shrinks. What is the problem with that?',
          replies: [
            'There is none',
            'You cannot tell which fix helped',
            'The gap cannot shrink with two fixes',
            'You should have fixed three',
          ],
          right: 1,
          why: 'With two changes at once you do not know which one worked, or whether one made things worse and the other covered for it. One change, one check.',
        },
      },
      { say: 'A last honest step: say what the model ignores. Rates may change, fees, a missed payment. A model is a good guess, never a promise.' },
      {
        say: 'Write the limits on your page. They make your answer more believable, not less, because they show you know where it could break.',
        board: {
          title: 'What the model leaves out',
          lines: [
            'Rates that change over time',
            'Fees and penalties',
            'A missed or an extra payment',
            'Taxes',
            'Your own choices next year',
          ],
        },
      },
      { pause: 'Any questions so far? If your gap will not shrink, that is a finding too. Say so on the page, and say what you tried.' },
      {
        solve: {
          title: 'Convert a rate',
          prompt: 'A card charges 12% APR compounded monthly. What continuous yearly rate r matches it? Use r = 12 ln(1 + APR/12).',
          answer: 0.1194,
          tolerance: 0.0005,
          hints: [
            'APR/12 = 0.01, so 1 + APR/12 = 1.01.',
            'ln(1.01) ≈ 0.00995. Multiply by 12.',
          ],
          solution: 'r = 12 ln(1.01) = 12 × 0.00995033 = 0.11940. The continuous rate is about 0.1194 per year, a bit below the 12% APR’s plain 0.12.',
          after: 'About 0.1194. The model should use this, not 0.12, to match the bank month for month.',
        },
      },
      {
        solve: {
          title: 'Measure a gap',
          prompt: 'Your statement says the real balance is 5,000 dollars and your model says 4,925. How big is the gap, as a percent of the real balance?',
          answer: 1.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The gap is 5,000 − 4,925 = 75 dollars.',
            'Divide 75 by 5,000 and multiply by 100.',
          ],
          solution: 'The model is 75 dollars low, so the gap is 75 in size. 75/5,000 = 0.015, so the gap is 1.5% of the real balance. Whether that is good enough depends on what you need the model for.',
          after: '1.5 percent. For planning a budget that is usually plenty. For checking a bank’s math, it is too loose.',
        },
      },
      {
        note: {
          prompt: 'Write down the biggest gap you found or expect, and your best guess at its cause.',
          example: 'My model is 2% high after six months. I think the cause is monthly versus continuous compounding, so I will convert the rate.',
        },
      },
    ],
    recap: [
      'Test the model with a table of real balances, model balances, the gap and the gap as a percent.',
      'A bank compounding monthly matches a continuous rate r = 12 ln(1 + APR/12), a little below the APR.',
      'Fix one cause at a time, recheck, and write down what the model still ignores.',
    ],
    words: [
      { term: 'compounding', means: 'adding interest to the balance so it earns interest too' },
      { term: 'continuous rate', means: 'the rate in e^(rt), as if interest were added every instant' },
      { term: 'gap', means: 'the difference between the model and the real number' },
      { term: 'validation', means: 'testing a model against real data it was not fitted to' },
      { term: 'limitation', means: 'something the model ignores that could change the answer' },
    ],
    homework: {
      deed: 'Check your model against real or realistic balances and fix the biggest gap',
      how: '1. In your sheet, add a table: month, real balance, model balance, gap, gap percent, for three or four months. Use your statement, or a lender’s online calculator if your numbers are invented. 2. Find the biggest gap and name a likely cause. 3. Try one fix, such as converting the rate with 12 ln(1 + APR/12), and recompute the table. 4. Write three lines: the gap before, the gap after, and what the model still ignores.',
      link: 'https://www.consumerfinance.gov/ask-cfpb/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math301-16',
    title: 'Project, show: the one-page report',
    minutes: 12,
    goals: [
      'Turn a model into a one-page report that leads with the answer and gives a range',
      'Describe the work on a résumé and in an interview, truthfully',
      'Name what to learn next and which tools to use',
    ],
    steps: [
      {
        say: 'You have a model, a sheet and a check. Today you finish: a page a stranger can read in a minute, and a way to talk about the work.',
        board: {
          title: 'Finish and Show',
          lines: [
            'One page: question, model, check, answer',
            'A chart a stranger can read',
            'One résumé line, one interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Lead with the answer. The question you asked in lesson thirteen becomes the title, and the answer becomes the first sentence.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title: a question, not a topic',
            'The equation with units and the numbers used',
            'A chart: model as a line, real balances as dots',
            'The answer in a sentence, with a range',
            'Limits: what the model ignores',
          ],
        },
      },
      { say: 'For example: "At 200 dollars a month, my loan is paid off in about 4.8 years." Then show how you know. Readers decide in the first line.' },
      { say: 'Give a range, not one number. Run the model with the rate a bit higher and lower. "Between 4.7 and 4.9 years" is honest and more useful.' },
      {
        check: {
          ask: 'Which is the best opening line of the report?',
          replies: [
            'This report uses differential equations.',
            'Here is my spreadsheet.',
            'At 200 a month, the loan is paid off in about 4.8 years, give or take two months.',
            'I tried a model.',
          ],
          right: 2,
          why: 'It gives the answer, the number and the uncertainty in one line. The others tell the reader about the method or the author and make them dig for the point.',
        },
      },
      {
        say: 'The chart is the proof. Dots that sit on the line say the model works.',
        board: {
          title: 'The chart',
          lines: [
            'Time in years across the bottom',
            'Balance in dollars up the side',
            'Units on both axes',
            'Model: a smooth line',
            'Real balances: dots on top of it',
          ],
        },
      },
      { say: 'Now the story of the work. For a résumé, say what you built, with what method, and the result. One line, and a number if you have one.' },
      {
        say: 'A better line has a verb, a method and a result. Claim only what you really did, and say so if your numbers were invented.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: "Used differential equations."',
            'Better: "Modeled a loan balance with a first-order',
            'equation; tested it against 6 statements to within 1%."',
            'Verb, method, check, result',
            'Claim only what you truly did',
          ],
        },
      },
      { say: 'The wrong part really is the best part. Anyone can report a result that worked. Showing how you caught and fixed an error shows judgment.' },
      { say: 'In an interview they say: tell me about a project. Use four beats: the question, what you built, what went wrong, what you learned.' },
      {
        check: {
          ask: 'In an interview, how should you talk about the gap you found in your model?',
          replies: [
            'Leave it out',
            'As evidence of careful work: the gap, its cause and the fix',
            'Blame the bank for it',
            'Say the model was perfect',
          ],
          right: 1,
          why: 'A gap you found, explained and fixed shows you test your work. Hiding it looks careless. Blaming others or claiming perfection looks worse.',
        },
      },
      { say: 'Keep the finished page. A folder of two or three real projects, each with a page like this, is a portfolio, and it speaks for you better than a grade.' },
      { say: 'What to learn next: numerical methods, where computers solve what no formula can. Here at the Commons, linear algebra and probability build on this.' },
      { say: 'Real tools too. Python with SciPy solves differential equations in a few lines. Pick a tool and rebuild this project in it.' },
      { pause: 'Any questions about finishing, or about where this goes next? A good last question is where else you could use the same equation.' },
      {
        code: {
          title: 'Write the opening of the report',
          kind: 'write',
          prompt: 'A 10,000 dollar loan at 6% with 200 dollars paid each month is paid off in about 4.8 years. Write the opening paragraph of the report: answer first, a range, how you checked it, and one limit.',
          starter: 'This report is about a loan.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Gives a range or says about', uses: 'between|about|roughly|give or take|range', flags: 'i' },
            { name: 'Names a limit of the model', uses: 'ignor|assum|leaves out|does not include', flags: 'i' },
            { name: 'Does not open with "This report"', lacks: '^\\s*(This|In this) report', flags: 'i' },
          ],
          hints: [
            'Open with the result: how long the loan takes at that payment.',
            'Then say how you checked it, and end with what the model ignores, such as fees or a change in rate.',
          ],
          solution: 'At 200 dollars a month, a 10,000 dollar loan at 6% is paid off in about 4.8 years, give or take two months. I found this by solving L′ = rL − p and checking it against my monthly statements. The model ignores fees and any change in the rate, so treat the answer as an estimate.',
          review: 'The professor looks for: the answer in the first sentence, a number with a range, one sentence on how it was checked, and one honest limit.',
          after: 'That paragraph does the job. A reader who stops there still has the answer, the uncertainty and the limit.',
        },
      },
      {
        solve: {
          title: 'How long to double',
          prompt: 'Savings earn 5% a year, continuous, with no deposits: B′ = 0.05 B. How many years until the balance doubles?',
          answer: 13.86,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'B = B0 e^(0.05t). Doubling means e^(0.05t) = 2.',
            't = ln 2 / 0.05.',
          ],
          solution: 'B = B0 e^(0.05t). Set e^(0.05t) = 2, so t = ln 2 / 0.05 = 0.6931/0.05 ≈ 13.86 years. A rule of thumb: about 70 divided by the rate in percent.',
          after: 'About 13.9 years. The same time it takes at any starting balance, because doubling does not depend on how much.',
        },
      },
      {
        explain: {
          ask: 'Tell your project to an interviewer in your own words, in four beats: the question, what you built, what went wrong and what you learned.',
          look: ['question', 'equation', 'gap', 'checked', 'learned'],
          model: 'I wanted to know how long my loan would take. I modeled it with an equation, solved it and built a sheet. My model was off by a percent because the bank compounds monthly, so I converted the rate. I learned to check a model against real numbers.',
        },
      },
    ],
    recap: [
      'A one-page report leads with the answer, gives a range, shows the equation and a chart with real dots, and states the limits.',
      'A résumé line names what you built, the method, the check and the result, and claims only what you did.',
      'Next steps: numerical methods, linear algebra and probability, and tools like Python with SciPy or a spreadsheet.',
    ],
    words: [
      { term: 'range', means: 'a low and a high value that the answer probably lies between' },
      { term: 'portfolio', means: 'a collection of your finished work to show others' },
      { term: 'numerical methods', means: 'ways of solving equations on a computer by many small steps' },
      { term: 'SciPy', means: 'a Python library that includes differential equation solvers' },
      { term: 'doubling time', means: 'how long a growing balance takes to double' },
    ],
    homework: {
      deed: 'Finish the one-page report and write your résumé line and interview story',
      how: '1. Build the page: a title that is a question, the equation with units and numbers, one chart with the model as a line and the real balances as dots, the answer with a range, and the limits. 2. Write one résumé line with a verb, the method, the check and the result. 3. Write four sentences for the interview story: question, build, problem, lesson. 4. Save all three together as a PDF or a folder. Keep the page free of account numbers.',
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
  {
    ask: 'To solve x·y′ + 2y = x with an integrating factor, what must you do first?',
    replies: [
      'Multiply by x²',
      'Separate the variables',
      'Divide by x to get y′ + (2/x)y = 1',
      'Take the Laplace transform',
    ],
    right: 2,
    why: 'The integrating factor method needs y′ with coefficient 1. Divide by x first: y′ + (2/x)y = 1. Then the factor is e to the integral of 2/x, which is x².',
  },
  {
    ask: 'A damped spring has roots r = −3 ± 2i. What does the motion look like?',
    replies: [
      'A swing at 2 rad/s that fades like e^(−3t)',
      'A swing at 3 rad/s that fades like e^(−2t)',
      'A slow creep back with no swing',
      'A swing of constant size at 2 rad/s',
    ],
    right: 0,
    why: 'The real part, −3, sets the fading e^(−3t). The imaginary part, 2, is the swing rate. A negative real part means the swing dies out.',
  },
  {
    ask: 'For y″ + 4y = 12, which constant particular solution works?',
    replies: ['y = 12', 'y = 4', 'y = 48', 'y = 3'],
    right: 3,
    why: 'Try y = A. The second derivative is zero, so 4A = 12 and A = 3. Then add the homogeneous family and fit the starting values last.',
  },
  {
    ask: 'A system has a matrix with trace −4 and determinant 3. What is the origin?',
    replies: ['A saddle', 'A stable node', 'A stable spiral', 'A center'],
    right: 1,
    why: 'det > 0 and trace < 0 means stable. trace² − 4det = 16 − 12 = 4 > 0, so it is a node, not a spiral. The eigenvalues are −1 and −3.',
  },
  {
    ask: 'You get Y(s) = 1/((s + 1)(s + 3)) after transforming y′ + 3y = e^(−t) with y(0) = 0. What is y(t)?',
    replies: [
      'e^(−t) + e^(−3t)',
      '2(e^(−t) − e^(−3t))',
      '½(e^(−t) − e^(−3t))',
      'e^(−t) − e^(−3t)',
    ],
    right: 2,
    why: 'Partial fractions: Y = ½/(s + 1) − ½/(s + 3). The table gives e^(−t) and e^(−3t), so y = ½(e^(−t) − e^(−3t)). Check y(0) = 0.',
  },
  {
    ask: 'A pot cools by T = 38 + 97e^(−kt) in a 38 °F cooler. What does a larger k, from shallow pans, do?',
    replies: [
      'It makes the pot reach 70 °F sooner',
      'It makes the pot reach 70 °F later',
      'It changes the final temperature',
      'It changes the starting temperature',
    ],
    right: 0,
    why: 'k is the rate the gap shrinks. Bigger k means the exponential falls faster, so any target is reached sooner. The final temperature stays at 38.',
  },
  {
    ask: 'A drug drips in at R mg/h, is cleared at rate k, and spreads through volume V. What is the long-run concentration?',
    replies: ['R·k·V', 'k/(R·V)', 'V/(R·k)', 'R/(k·V)'],
    right: 3,
    why: 'In the long run C′ = R/V − kC = 0, so C = R/(kV). Check the units: mg per hour over (per hour times liters) is mg per liter.',
  },
  {
    ask: 'In the simple SIR model R0 = 5. What share must be immune to keep a new case from infecting more than one other?',
    replies: ['20%', '80%', '50%', '95%'],
    right: 1,
    why: 'The threshold is 1 − 1/R0 = 1 − 1/5 = 0.8, or 80%. Then R0 × (S/N) = 5 × 0.2 = 1, and the outbreak stops growing.',
  },
  {
    ask: 'A lightly damped machine is driven at its natural frequency. What happens to its vibration?',
    replies: [
      'It stays very small',
      'It stops',
      'It becomes large, limited mainly by the damping',
      'It doubles exactly',
    ],
    right: 2,
    why: 'At resonance the spring and mass terms nearly cancel, so the damping term alone limits the amplitude. Less damping means a bigger swing.',
  },
  {
    ask: 'A loan of 10,000 dollars charges 8% a year. Which yearly payment can never pay it off in the model L′ = rL − p?',
    replies: [
      '1,000 dollars',
      '900 dollars',
      '1,500 dollars',
      '800 dollars',
    ],
    right: 3,
    why: 'The first year’s interest is 0.08 × 10,000 = 800. A payment of 800 just covers interest, so the balance never falls. A larger payment does pay it off.',
  },
];
