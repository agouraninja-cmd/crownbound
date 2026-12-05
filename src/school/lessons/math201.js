// MATH 201 — Calculus I. Professor Rina Tambunan, the Lantern Room, in the Hall
// of Mathematics & Physics. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math201-1',
    title: 'Limits and continuity',
    minutes: 13,
    goals: [
      'Say what a limit is, and estimate one from a table of values',
      'Find limits by substitution, factoring, conjugates and dividing by the top power',
      'Test a function for continuity, and name the kinds of break',
    ],
    steps: [
      {
        say: 'Welcome to Calculus: the mathematics of change. It rests on one idea, the limit. Today is the idea. Next time it becomes the derivative.',
        board: {
          title: 'Limits and Continuity',
          lines: [
            'What a function approaches, not where it is',
            'Finding limits: substitute, factor, simplify',
            'One-sided limits, and limits at infinity',
            'Continuity: no holes, jumps or breaks',
          ],
        },
      },
      { say: 'A stone drops from rest. After t seconds it has fallen about 16t² feet, ignoring air. How fast is it going at exactly t = 1 second?' },
      { say: 'Speed is distance over time, which needs an interval. At one instant there is no interval: 0 feet in 0 seconds. So we shrink the interval and watch.' },
      {
        say: 'Average speed from t = 1 to t = 1 + h is the distance fallen divided by h. Watch what happens as h gets small.',
        board: {
          title: 'Average speed from t = 1 to 1 + h',
          lines: [
            '(16(1 + h)² − 16) / h',
            'h = 1:      (64 − 16)/1 = 48 ft/s',
            'h = 0.1:    (19.36 − 16)/0.1 = 33.6 ft/s',
            'h = 0.01:   32.16 ft/s       h = 0.001:  32.016 ft/s',
            'Algebra: it simplifies to 32 + 16h, which heads for 32',
          ],
        },
      },
      {
        lab: {
          title: 'The falling stone',
          at: 0,
          intro: 'Come to the demonstration table. A brass tower, a stone on a trapdoor, and two light gates that time it. We will narrow the timing window.',
          steps: [
            { do: 'Time the stone from t = 1 to t = 2', see: 'It falls from 16 ft to 64 ft, 48 feet in 1 second. The average speed is 48 ft/s.' },
            { do: 'Narrow the window: t = 1 to t = 1.1', see: 'It falls 19.36 − 16 = 3.36 ft in 0.1 s. The average speed is 33.6 ft/s.' },
            { do: 'Narrow it again: t = 1 to t = 1.01', see: 'The average speed is 32.16 ft/s. The readings are settling down.' },
            {
              do: 'Read the trend',
              ask: 'What speed are the averages closing in on?',
              replies: ['32 ft/s', '16 ft/s', '0 ft/s'],
              right: 0,
              why: 'The averages 48, 33.6, 32.16 keep falling toward 32. Algebra agrees: the average is 32 + 16h, and as h shrinks it approaches 32.',
            },
            {
              do: 'Try to set the window to zero',
              ask: 'Why can’t we just put h = 0 into the formula?',
              replies: ['It gives 0/0, which has no value; we ask what it approaches', 'The stone stops falling at h = 0', 'h must be a whole number'],
              right: 0,
              why: 'At h = 0 the distance and the time are both zero, and 0/0 means nothing. The limit sidesteps it. It asks where the values are heading, without ever using h = 0.',
            },
          ],
          record: 'In your own words: what is the speed at an instant, if no instant has a length?',
          after: 'Speed at an instant is the limit of average speeds over shrinking windows. That is the first big idea of calculus.',
        },
      },
      { say: 'That idea has a name and a notation. The limit of f(x) as x approaches a is L if f(x) gets as close to L as you like by taking x close enough to a.' },
      {
        say: 'Notice what the limit ignores. It does not care about the value at a itself. The function does not even have to exist there.',
        board: {
          title: 'The limit of (x² − 9)/(x − 3) at x = 3',
          lines: [
            'lim f(x) = L  as x → a:  f(x) heads for L as x nears a',
            'At x = 3 the formula is 0/0: not defined',
            'x = 2.9: 5.9    x = 2.99: 5.99    x = 3.01: 6.01',
            'Factor: (x − 3)(x + 3)/(x − 3) = x + 3  (for x ≠ 3)',
            'So the limit is 6, even though f(3) does not exist',
          ],
        },
      },
      {
        say: 'You can find most limits without a table. Try substitution first. If you get 0/0, there is a common factor hiding. Factor and cancel it.',
        board: {
          title: 'Techniques',
          lines: [
            '1. Substitute. If you get a number, you are done',
            '2. 0/0: factor and cancel, then substitute',
            '3. Square roots: multiply top and bottom by the conjugate',
            '(√(x+4) − 2)/x  →  multiply by (√(x+4) + 2)',
            '= x / (x(√(x+4) + 2)) = 1/(√(x+4) + 2)  →  1/4 at x = 0',
          ],
        },
      },
      {
        check: {
          ask: 'What is the limit of (x² − 4)/(x − 2) as x approaches 2?',
          replies: ['0', '4', 'It does not exist', '2'],
          right: 1,
          why: 'Substituting gives 0/0, a sign to factor: (x − 2)(x + 2)/(x − 2) = x + 2. As x approaches 2, that approaches 4. A 0/0 is never the answer by itself.',
        },
      },
      {
        solve: {
          title: 'Factor and cancel',
          prompt: 'Find the limit of (x² + x − 2)/(x − 1) as x approaches 1.',
          answer: 3,
          hints: [
            'Substituting x = 1 gives 0/0. Try factoring the top: x² + x − 2 = (x + 2)(x − 1).',
            'Cancel the (x − 1). What is left, x + 2, at x = 1?',
          ],
          solution: 'x² + x − 2 = (x + 2)(x − 1), so the fraction is x + 2 for x ≠ 1. As x approaches 1 it approaches 1 + 2 = 3.',
        },
      },
      { say: 'Sometimes you must come at a point from one side.' },
      { say: 'Write x → a⁻ for from the left and x → a⁺ for from the right. A limit exists only if both sides agree.' },
      {
        say: 'Here are limits that fail, and one at infinity. Each failure has a different cause.',
        board: {
          title: 'Limits that fail, and limits at infinity',
          lines: [
            '|x|/x at 0: −1 from the left, +1 from the right: no limit',
            '1/x² at 0: grows without bound, so no finite limit (∞)',
            'x → ∞: divide top and bottom by the highest power',
            '(3x² + 1)/(x² − 5) = (3 + 1/x²)/(1 − 5/x²) → 3',
            'Useful: sin x / x → 1 as x → 0 (x in radians)',
          ],
        },
      },
      { say: 'Now continuity. The picture: you can draw the graph through the point without lifting your pencil. The definition is three conditions.' },
      {
        say: 'A function is continuous at a when all three hold. Failing any one gives one of three kinds of break.',
        board: {
          title: 'Continuous at x = a',
          lines: [
            '1. f(a) exists   2. the limit as x → a exists',
            '3. the limit equals f(a)',
            'Polynomials, sin, cos, eˣ: continuous everywhere',
            'Breaks: a hole (removable), a jump, an asymptote (infinite)',
          ],
        },
      },
      {
        check: {
          ask: 'f(x) = (x² − 9)/(x − 3) for x ≠ 3, and f(3) = 5. Is f continuous at 3?',
          replies: ['Yes, because f(3) exists', 'No: the limit is 6 but f(3) = 5', 'No: the limit does not exist', 'Yes, because the limit exists'],
          right: 1,
          why: 'The limit is 6 (we found it earlier). But f(3) = 5, which is not equal to 6, so condition 3 fails. A hole where the point sits in the wrong place.',
        },
      },
      {
        solve: {
          title: 'Making a function continuous',
          prompt: 'Let f(x) = x + 1 for x < 2, and f(x) = kx − 1 for x ≥ 2. For what value of k is f continuous at x = 2?',
          answer: 2,
          hints: [
            'From the left, f approaches 2 + 1 = 3.',
            'From the right, f(2) = 2k − 1. For continuity the two must be equal: 2k − 1 = 3.',
          ],
          solution: 'The left limit is 2 + 1 = 3. The right side gives f(2) = 2k − 1. For no jump, 2k − 1 = 3, so k = 2. Then both sides meet at 3 with no break.',
        },
      },
      { say: 'One consequence is worth knowing. If f is continuous on [a, b], it takes every value between f(a) and f(b).' },
      { say: 'No jumping over a value. That is the Intermediate Value Theorem.' },
      {
        check: {
          ask: 'For f(x) = x³ − x − 1, f(1) = −1 and f(2) = 5. What can you conclude?',
          replies: ['f has no root, since neither value is zero', 'The root is exactly at 1.5', 'f has a root between 1 and 2, because f is continuous', 'f has a root only if it is negative at 0'],
          right: 2,
          why: 'A continuous function going from −1 to 5 must cross zero somewhere between. The theorem says a root exists. It does not say where; for that you could try 1.5, then narrow in.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what a limit is, and why it does not depend on the value at the point itself.',
          example: 'A limit is the value a function heads toward as x gets close to a point. It ignores the point itself, so a hole can still have a limit.',
        },
      },
      { pause: 'Any questions? Limits are the foundation. A little fuzziness here costs more later, so ask now.' },
    ],
    recap: [
      'A limit is the value f(x) heads toward as x approaches a. It does not depend on f(a), which may not even exist.',
      'Substitute first. For 0/0, factor and cancel, or use a conjugate. At infinity, divide by the highest power of x.',
      'A limit exists only if the left and right limits agree. Jumps and unbounded growth have no limit.',
      'Continuous at a means f(a) exists, the limit exists, and they are equal. Continuous functions cannot skip values.',
    ],
    words: [
      { term: 'limit', means: 'the value a function approaches as its input approaches a point' },
      { term: 'one-sided limit', means: 'the limit approaching a point from only the left or only the right' },
      { term: 'continuous', means: 'having no hole, jump or break; the limit at the point equals the value there' },
      { term: 'removable discontinuity', means: 'a single-point hole that could be filled in by redefining the value' },
      { term: 'asymptote', means: 'a line the graph approaches while it grows without bound' },
      { term: 'Intermediate Value Theorem', means: 'a continuous function takes every value between its values at two ends' },
    ],
    homework: {
      deed: 'Estimate a limit from a table, then confirm it with a graph',
      how: 'Take f(x) = (√(x + 9) − 3)/x. On a calculator find f at x = 1, 0.1, 0.01, 0.001 and then −0.1, −0.01, −0.001. Write down what the values head toward (it is 1/6). Then graph it on Desmos and zoom in on x = 0 to see the hole. Check it by multiplying by the conjugate on paper.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math201-2',
    title: 'Derivatives and their rules',
    minutes: 14,
    goals: [
      'Define the derivative as a limit, and read it as a slope and a rate',
      'Differentiate with the power, product, quotient and chain rules',
      'Write the equation of a tangent line',
    ],
    steps: [
      {
        say: 'Last time: speed at an instant is a limit of average speeds. Today we name that limit and learn to find it fast. It is called the derivative.',
        board: {
          title: 'Derivatives and Their Rules',
          lines: [
            'The slope of a curve at one point',
            'The definition, as a limit',
            'Rules: power, sum, product, quotient, chain',
            'Tangent lines, and rates of change',
          ],
        },
      },
      { say: 'Here it is as a picture. A line through two points of a curve is a secant. Slide one point toward the other, and the secant turns into the tangent.' },
      {
        say: 'Remember the slope ladder: each rod is tagged with its slope. The derivative is the slope of the rod that just touches the curve at one point.',
        board: {
          title: 'The derivative',
          lines: [
            'f′(a) = lim (f(a + h) − f(a)) / h  as h → 0',
            'f(x) = x²: ((x + h)² − x²)/h = (2xh + h²)/h = 2x + h',
            'As h → 0:  f′(x) = 2x.  At x = 1 the slope is 2.',
            'The falling stone: s = 16t² gives s′ = 32t, so 32 ft/s at t = 1',
            'Same 32 we found by shrinking the window',
          ],
        },
      },
      {
        lab: {
          title: 'Secants turning into a tangent',
          at: 2,
          intro: 'Come to the graph table. A wire bent into the curve y = x², pins, and a length of string. We will stretch the string through the point (1, 1).',
          steps: [
            { do: 'Stretch the string from (1, 1) to (2, 4)', see: 'The rise is 3 over a run of 1: slope 3. The string cuts well above the wire.' },
            { do: 'Slide the second pin to x = 1.5', see: 'The point is (1.5, 2.25). The slope is (2.25 − 1)/0.5 = 2.5. The string tilts flatter.' },
            {
              do: 'Slide the second pin to x = 1.1',
              ask: 'What is the slope of the string now?',
              replies: ['2.1', '2.5', '3.1'],
              right: 0,
              why: 'The point is (1.1, 1.21). The slope is (1.21 − 1)/0.1 = 2.1. Each step closer to x = 1 gives a slope closer to 2.',
            },
            { do: 'Slide the second pin to x = 1.01', see: 'The slope is 2.01. The string now lies almost on top of the wire. It looks like a tangent.' },
            {
              do: 'Read the trend',
              ask: 'What is the slope of the tangent at x = 1?',
              replies: ['2', '1', '0.01'],
              right: 0,
              why: 'The secant slopes 3, 2.5, 2.1, 2.01 head for 2, which is f′(1) = 2(1). The derivative is the limit of secant slopes.',
            },
          ],
          record: 'In your own words: how does a secant line turn into a tangent line?',
          after: 'The derivative is the limit of secant slopes. Now let us learn to get it without a table.',
        },
      },
      { say: 'Using the limit every time is slow. We prove a few rules once, and then use them forever. First the power rule, the workhorse.' },
      {
        say: 'To differentiate x to a power, bring the power down and subtract one from it. Constants vanish. Sums go term by term.',
        board: {
          title: 'The power rule',
          lines: [
            'd/dx xⁿ = n xⁿ⁻¹        d/dx (constant) = 0',
            '(c f)′ = c f′          (f + g)′ = f′ + g′',
            '(3x⁴ − 5x + 2)′ = 12x³ − 5',
            '√x = x^(1/2):   (x^(1/2))′ = 1/(2√x)',
            '1/x² = x⁻²:     (x⁻²)′ = −2x⁻³',
          ],
        },
      },
      {
        check: {
          ask: 'What is the derivative of f(x) = 4x³ − 6x + 9?',
          replies: ['12x² − 6', '12x² − 6x', '4x² − 6', '12x² + 9'],
          right: 0,
          why: 'Differentiate each term: 4x³ gives 12x², −6x gives −6, and the constant 9 gives 0. The slip of leaving the x on −6x comes from forgetting the power rule on x¹.',
        },
      },
      { say: 'A few derivatives to take on trust. The proof for sine uses sin x / x → 1 from last time, which only works with x in radians, as in Precalculus.' },
      {
        say: 'Memorize these four. They are used constantly.',
        board: {
          title: 'Four derivatives',
          lines: [
            '(sin x)′ = cos x',
            '(cos x)′ = −sin x',
            '(eˣ)′ = eˣ',
            '(ln x)′ = 1/x          (for x > 0)',
          ],
        },
      },
      { say: 'Now products. The derivative of a product is NOT the product of the derivatives. One factor changes while the other stands still, and then they swap.' },
      {
        say: 'Here are the product and quotient rules. In words: derivative of the first times the second, plus the first times the derivative of the second.',
        board: {
          title: 'Product and quotient rules',
          lines: [
            '(fg)′ = f′g + f g′',
            'x² sin x  →  2x sin x + x² cos x',
            '(f/g)′ = (f′g − f g′) / g²',
            'tan x = sin x / cos x  →  (cos²x + sin²x)/cos²x = 1/cos²x',
          ],
        },
      },
      {
        say: 'The chain rule handles a function inside a function: differentiate the outside, leave the inside alone, then multiply by the derivative of the inside.',
        board: {
          title: 'The chain rule',
          lines: [
            '(f(g(x)))′ = f′(g(x)) · g′(x)',
            '(3x + 1)⁵  →  5(3x + 1)⁴ · 3 = 15(3x + 1)⁴',
            'sin(x²)  →  cos(x²) · 2x',
            'e^(5x)  →  e^(5x) · 5',
          ],
        },
      },
      {
        check: {
          ask: 'What is the derivative of (x² + 1)⁴?',
          replies: ['4(x² + 1)³', '8x(x² + 1)³', '4x(x² + 1)³', '8x(x² + 1)⁴'],
          right: 1,
          why: 'Outside: 4(x² + 1)³. Inside: x² + 1 has derivative 2x. Multiply: 8x(x² + 1)³. Forgetting the 2x gives 4(x² + 1)³, the usual slip.',
        },
      },
      {
        solve: {
          title: 'A slope on a curve',
          prompt: 'What is the slope of the tangent line to y = x³ − 4x at x = 3?',
          answer: 23,
          hints: [
            'Differentiate: y′ = 3x² − 4.',
            'The slope at x = 3 is y′(3) = 3(9) − 4.',
          ],
          solution: 'y′ = 3x² − 4. At x = 3: 3(9) − 4 = 27 − 4 = 23. The curve is climbing steeply there: 23 units up per unit across.',
        },
      },
      {
        solve: {
          title: 'The chain rule at a point',
          prompt: 'Let f(x) = (2x² + 1)³. Find f′(1).',
          answer: 108,
          hints: [
            'Outside: 3(2x² + 1)². Inside: 2x² + 1 has derivative 4x.',
            'f′(x) = 3(2x² + 1)² · 4x. At x = 1: 3(3)² · 4.',
          ],
          solution: 'f′(x) = 3(2x² + 1)² · 4x. At x = 1 the inside is 3, so f′(1) = 3 · 9 · 4 = 108.',
        },
      },
      { say: 'The tangent line at x = a goes through (a, f(a)) with slope f′(a). For x³ at x = 2 the point is (2, 8), the slope is 3x² = 12, and y − 8 = 12(x − 2).' },
      {
        check: {
          ask: 'What is the derivative of x · eˣ?',
          replies: ['x eˣ', 'eˣ', '(1 + x) eˣ', 'eˣ + x'],
          right: 2,
          why: 'Product rule: (x)′ eˣ + x (eˣ)′ = 1 · eˣ + x eˣ = (1 + x)eˣ. The eˣ alone forgets the x; x eˣ forgets that x changes.',
        },
      },
      { say: 'Not every function has a derivative everywhere. At a sharp corner, like |x| at 0, there is no one tangent.' },
      { say: 'A differentiable function is always continuous, but a continuous one need not be differentiable.' },
      {
        note: {
          prompt: 'In your own words: what a derivative tells you, in terms of a graph and in terms of a rate.',
          example: 'On a graph it is the slope of the tangent line. As a rate it tells how fast the output changes, per unit of input, at that instant.',
        },
      },
      { pause: 'Any questions? The chain rule is the one that grows with practice. Ask if you want one more example.' },
    ],
    recap: [
      'f′(a) = lim (f(a + h) − f(a))/h is the slope of the tangent line and the instantaneous rate of change.',
      'Power rule: (xⁿ)′ = n xⁿ⁻¹. Constants drop out, and sums go term by term.',
      'Product: f′g + f g′. Quotient: (f′g − f g′)/g². Chain: differentiate the outside, then multiply by the derivative of the inside.',
      'The tangent at a: y − f(a) = f′(a)(x − a). A sharp corner has no derivative.',
    ],
    words: [
      { term: 'derivative', means: 'the limit of the difference quotient; the slope of the tangent and the instantaneous rate of change' },
      { term: 'secant line', means: 'a line through two points of a curve' },
      { term: 'tangent line', means: 'the line that just touches a curve at a point, with the curve’s slope there' },
      { term: 'power rule', means: 'd/dx xⁿ = n xⁿ⁻¹' },
      { term: 'chain rule', means: 'the derivative of f(g(x)) is f′(g(x)) · g′(x)' },
      { term: 'differentiable', means: 'having a derivative at a point; no corner, jump or vertical tangent' },
    ],
    homework: {
      deed: 'Differentiate five functions by rule and check each one on a graph',
      how: 'Find the derivative of x⁴ − 3x² + 5, x² sin x, (3x + 2)⁵, x²/(x + 1) and e^(2x). Then check each on Desmos: graph f(x) and type f′(x) on the next line, and compare the shape of f′ with the slope of f. Does f′ cross zero where f has a peak or valley?',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math201-3',
    title: 'Applications: optimization and related rates',
    minutes: 14,
    goals: [
      'Find the highest and lowest values of a function with the first and second derivative tests',
      'Set up and solve an optimization problem, from the words to the answer',
      'Set up and solve a related rates problem',
    ],
    steps: [
      {
        say: 'Now we put the derivative to work. Two kinds of problem: finding the best choice, and finding how fast one thing changes when another does.',
        board: {
          title: 'Optimization and Related Rates',
          lines: [
            'Where a function peaks or bottoms out',
            'The first and second derivative tests',
            'Optimization: the steps, and a box and a fence',
            'Related rates: a changing balloon and ladder',
          ],
        },
      },
      { say: 'A hill’s top is flat for an instant. The slope is zero. That is the whole idea: the best value of a smooth function sits where its derivative is zero.' },
      { say: 'Where f′ > 0 the function is climbing. Where f′ < 0 it is falling.' },
      { say: 'A peak is where it switches from up to down. Points where f′ = 0 are called critical points.' },
      {
        say: 'Two ways to decide which critical point is a peak and which is a valley. The first looks at the sign of f′. The second looks at the curve’s bend.',
        board: {
          title: 'Max or min?',
          lines: [
            'First derivative test: f′ goes + to −: max; − to +: min',
            'Second derivative test: f′ = 0 and f″ < 0: max; f″ > 0: min',
            'f = x³ − 3x:  f′ = 3x² − 3 = 0 at x = ±1,  f″ = 6x',
            'f″(−1) = −6: max, value 2.   f″(1) = 6: min, value −2',
            'On [a, b]: also compare the ends. The best can sit at an end.',
          ],
        },
      },
      {
        check: {
          ask: 'For f(x) = x² − 6x + 5, at what x is the minimum?',
          replies: ['x = 3', 'x = 6', 'x = −3', 'x = 5'],
          right: 0,
          why: 'f′(x) = 2x − 6 = 0 gives x = 3. Since f″ = 2 > 0, it is a minimum. (f(3) = −4.) The x = 5 is only a root of f, not where it bottoms out.',
        },
      },
      { say: 'Optimization is that idea applied to a story. The hard part is the story, not the calculus. So follow the same steps every time.' },
      {
        say: 'A farmer has 200 feet of fence for a pen against a barn, so the barn is one side and needs no fence. What shape holds the most area?',
        board: {
          title: 'The steps, and the fence',
          lines: [
            '1. Draw it, name the variables   2. Write what to maximize',
            '3. Use the constraint to reduce to one variable',
            '4. Set the derivative to 0   5. Check   6. Answer with units',
            'Width x, length 200 − 2x:  A = x(200 − 2x) = 200x − 2x²',
            'A′ = 200 − 4x = 0, x = 50. Length 100, area 5,000 ft²',
          ],
        },
      },
      { say: 'Check it. A″ = −4 is negative, so x = 50 is a maximum. And it is sensible: the pen is twice as long along the barn as it is wide.' },
      { say: 'Before any calculus, try some cuts by hand. Which corner size makes the biggest box? Guess first, and then test your guess.' },
      {
        lab: {
          title: 'The best box from a sheet of card',
          at: 0,
          intro: 'Come to the demonstration table. A 12-inch square of card and scissors. Cut equal squares from the corners, fold up the sides, and make an open box.',
          steps: [
            { do: 'Cut 1-inch squares from the corners and fold', see: 'The box is 10 by 10 by 1. Volume: 100 cubic inches.' },
            { do: 'Cut 3-inch squares and fold', see: 'The base is 6 by 6 and the height 3. Volume: 108 cubic inches.' },
            {
              do: 'Cut 2-inch squares and fold',
              ask: 'What is the volume?',
              replies: ['128', '144', '96'],
              right: 0,
              why: 'The base is 12 − 2(2) = 8 on a side and the height is 2. 8 × 8 × 2 = 128. That is bigger than either of the first two boxes.',
            },
            { do: 'Write V(x) = x(12 − 2x)², then differentiate', see: 'V′(x) = (12 − 2x)(12 − 6x). It is zero at x = 2 and x = 6. At x = 2 the volume is 128 cubic inches.' },
            {
              do: 'Look at the other critical point, x = 6',
              ask: 'What box does cutting 6-inch squares give?',
              replies: ['The biggest box', 'No box: all the card is cut away, volume 0', 'A box of volume 144'],
              right: 1,
              why: 'At x = 6 the base is 12 − 12 = 0. No card is left to fold, so the volume is 0. A critical point can be a minimum, so you must check which is which.',
            },
          ],
          record: 'In your own words: why does the best box sit where V′ = 0, and how do you know it is a maximum?',
          after: 'Try the cuts, then let the derivative find the best. That is how engineers size a part.',
        },
      },
      { say: 'A can has a radius and a height, but a fixed volume ties them together. Write the metal used in terms of r alone, and then optimize.' },
      {
        solve: {
          title: 'The cheapest can',
          prompt: 'A closed can holds 54π cubic inches. With radius r inches its surface area is S = 2πr² + 108π/r. For what radius is the surface area (the metal used) smallest?',
          answer: 3,
          unit: 'inches',
          hints: [
            'Differentiate: S′ = 4πr − 108π/r². Set it to zero.',
            '4πr = 108π/r² gives r³ = 27. What is the cube root of 27?',
          ],
          solution: 'S′ = 4πr − 108π/r² = 0 gives 4πr³ = 108π, so r³ = 27 and r = 3. Then h = 54/r² = 6, which is twice the radius. The second derivative is positive, so this is a minimum.',
          after: 'Height equal to the diameter is the least metal for a given volume. Real cans are taller for other reasons.',
        },
      },
      { say: 'Related rates are different. Two or more quantities change with time, and an equation links them. Differentiate that equation with respect to time.' },
      {
        say: 'One rule matters most: differentiate first, THEN put in the numbers. A number plugged in too early stops changing, and its derivative becomes zero.',
        board: {
          title: 'A balloon being filled',
          lines: [
            'V = (4/3)πr³.  Differentiate with respect to t:',
            'dV/dt = 4πr² · dr/dt',
            'Air flows in at 100 cm³/s. How fast is r growing at r = 10?',
            '100 = 4π(10)² · dr/dt = 400π · dr/dt',
            'dr/dt = 1/(4π) ≈ 0.08 cm/s',
          ],
        },
      },
      { say: 'Notice what the balloon says: it swells fastest when small. The same air makes a bigger jump in a small radius than in a large one.' },
      {
        check: {
          ask: 'A circle’s radius is 5 cm and grows at 2 cm/s. How fast is its area A = πr² growing?',
          replies: ['10π cm²/s', '20π cm²/s', '25π cm²/s', '4π cm²/s'],
          right: 1,
          why: 'dA/dt = 2πr · dr/dt = 2π(5)(2) = 20π. The 10π forgets the 2 from the power rule. Putting in r = 5 first would make A a constant, with no change at all.',
        },
      },
      {
        solve: {
          title: 'The sliding ladder',
          prompt: 'A 13-foot ladder leans on a wall. Its bottom is 5 feet from the wall and slides away at 2 ft/s. At that instant, how fast is the top sliding down, in ft/s? (Use x² + y² = 169, and give the speed as a positive number.)',
          answer: 0.83,
          tolerance: 0.01,
          unit: 'ft/s',
          accept: ['5/6'],
          hints: [
            'Differentiate x² + y² = 169 with respect to t: 2x·x′ + 2y·y′ = 0. At x = 5 the wall height is y = 12.',
            'y′ = −(x/y)·x′ = −(5/12)(2). The minus sign only says it is going down.',
          ],
          solution: 'x² + y² = 169 gives 2x x′ + 2y y′ = 0. With x = 5, y = 12 and x′ = 2: 10 + 24 y′ = 0, so y′ = −5/6 ≈ −0.83 ft/s. The top slides down at about 0.83 ft/s.',
          after: 'It speeds up as the ladder falls. Near the ground the top moves very fast. That is why ladders slip suddenly.',
        },
      },
      {
        check: {
          ask: 'The sign of f′ is negative just left of x = c and positive just right of it. What is at x = c?',
          replies: ['A local maximum', 'Neither a max nor a min', 'The function is zero there', 'A local minimum'],
          right: 3,
          why: 'The function falls and then rises, so it bottoms out at c: a local minimum. A switch from positive to negative would have been a local maximum.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps you follow for an optimization problem, and one trap to watch for.',
          example: 'Draw, name variables, write what to maximize, use the constraint to get one variable, set the derivative to zero, check, answer in units. Watch for ends and critical points that are not the best.',
        },
      },
      { pause: 'Any questions? Setting up from the words is the hard part. We can set up one more from scratch if that would help.' },
    ],
    recap: [
      'Best values hide at critical points (f′ = 0 or undefined) and at the ends of an interval. The sign of f′ or f″ tells max from min.',
      'Optimization: draw, name variables, write the quantity, use the constraint to leave one variable, set the derivative to 0, check, answer with units.',
      'Related rates: write an equation linking the quantities, differentiate with respect to time, and only then substitute the numbers.',
      'Always ask whether the answer makes sense: a length that is not negative, a rate that goes the right way.',
    ],
    words: [
      { term: 'critical point', means: 'an input where the derivative is zero or does not exist' },
      { term: 'local maximum', means: 'a point higher than all its close neighbors' },
      { term: 'second derivative test', means: 'at a critical point, f″ < 0 means a max and f″ > 0 means a min' },
      { term: 'constraint', means: 'a fixed condition, like a fixed amount of fence, linking the variables' },
      { term: 'related rates', means: 'finding how fast one quantity changes from how fast a linked quantity does' },
    ],
    homework: {
      deed: 'Find the best size for a real can and compare it with one in your kitchen',
      how: 'A 355 mL can holds 355 cm³. Using S = 2πr² + 2πrh with h = 355/(πr²), the least metal is at r = (355/(2π))^(1/3), about 3.84 cm, with h = 2r, about 7.67 cm. Now measure a real soda can: diameter and height. How far from the best shape is it? Write two reasons a company might still choose it.',
      link: 'https://www.khanacademy.org/math/ap-calculus-ab',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math201-4',
    title: 'The integral and the Fundamental Theorem',
    minutes: 14,
    goals: [
      'Estimate an area under a curve with rectangles, and say what the definite integral means',
      'Find antiderivatives and use them to evaluate a definite integral',
      'State the Fundamental Theorem of Calculus and use it on a rate problem',
    ],
    steps: [
      {
        say: 'Calculus has two great problems. The slope of a curve gave us the derivative. The area under a curve gives the integral. They are opposites.',
        board: {
          title: 'The Integral and the Fundamental Theorem',
          lines: [
            'Area under a curve, from rectangles',
            'The definite integral',
            'Antiderivatives',
            'The Fundamental Theorem: the two problems are one',
          ],
        },
      },
      { say: 'To find an area under a curve, slice it into thin strips, treat each as a rectangle, and add them up. The thinner the strips, the better.' },
      {
        lab: {
          title: 'Strips under a parabola',
          at: 0,
          intro: 'Come to the demonstration table. A board with y = x² cut into it from x = 0 to 3, and bins of wooden strips. Let us fill the area under the curve.',
          steps: [
            { do: 'Fit three strips of width 1, heights from their left edges', see: 'The heights are f(0) = 0, f(1) = 1, f(2) = 4. Total area 5. Every strip sits under the curve, so this is too small.' },
            { do: 'Use heights from the right edges instead', see: 'The heights are 1, 4, 9. Total area 14. Now every strip pokes above the curve, so this is too big.' },
            { do: 'Use six strips of width 0.5, left edges', see: 'Heights 0, 0.25, 1, 2.25, 4, 6.25 add to 13.75. Times the width 0.5: 6.875. A better underestimate.' },
            {
              do: 'Now six strips, right edges',
              ask: 'What is the total area?',
              replies: ['11.375', '9', '6.875'],
              right: 0,
              why: 'Right-edge heights are 0.25, 1, 2.25, 4, 6.25, 9. They add to 22.75, and 22.75 × 0.5 = 11.375. An overestimate, but closer than 14.',
            },
            {
              do: 'Compare the two sets of totals',
              ask: 'As the strips get thinner, what happens to the low and high totals?',
              replies: ['They squeeze toward one number, which is 9', 'Both shoot off to infinity', 'They stay at 5 and 14'],
              right: 0,
              why: 'The low totals rise (5, 6.875…) and the high totals fall (14, 11.375…). They are squeezing toward 9, the true area. In a moment you will see how to get exactly 9.',
            },
          ],
          record: 'In your own words: why does using thinner strips give a better answer?',
          after: 'The area is what the low and high estimates both close in on. That limit is the integral.',
        },
      },
      {
        say: 'That limit of sums is the definite integral of f from a to b. The symbol is an elongated S for sum. The dx is the thin width of a strip.',
        board: {
          title: 'The definite integral',
          lines: [
            '∫ from a to b of f(x) dx = lim of Σ f(xᵢ) Δx as strips thin',
            'It measures signed area: above the axis +, below the axis −',
            '∫ from a to a = 0.   Swapping the limits flips the sign.',
            'If f is a rate, the integral is the total change',
          ],
        },
      },
      { say: 'Computing a limit of sums is painful. The way out is a surprise: area problems are slope problems run backward.' },
      { say: 'An antiderivative of f is a function F whose derivative is f.' },
      {
        say: 'Think of it as the power rule in reverse. Because constants vanish when you differentiate, an antiderivative is never unique. We add a constant C.',
        board: {
          title: 'Antiderivatives',
          lines: [
            'F′ = f.   x³/3, x³/3 + 7, x³/3 − 2 all work for x²',
            '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C    (n ≠ −1)',
            '∫ cos x dx = sin x + C        ∫ eˣ dx = eˣ + C',
            '∫ 1/x dx = ln|x| + C',
            'Always check: differentiate your answer to get back f',
          ],
        },
      },
      {
        check: {
          ask: 'What is the antiderivative of 6x² + 4?',
          replies: ['12x + C', '2x³ + 4x + C', '2x³ + 4 + C', '6x³ + 4x + C'],
          right: 1,
          why: 'Reverse the power rule on each term: 6x² gives 6x³/3 = 2x³, and the 4 gives 4x. Differentiating 2x³ + 4x returns 6x² + 4. The 12x + C is the derivative, not the antiderivative.',
        },
      },
      { say: 'Now the theorem. If F is any antiderivative of f, then the definite integral from a to b is F(b) − F(a).' },
      { say: 'No strips, no limits. Just evaluate at the two ends and subtract.' },
      {
        say: 'Look at the lab’s area. The antiderivative of x² is x³/3. At 3 it is 9, and at 0 it is 0. So the area is 9, exactly where the strips were headed.',
        board: {
          title: 'Evaluating: F(b) − F(a)',
          lines: [
            '∫ from 0 to 3 of x² dx = [x³/3] from 0 to 3 = 9 − 0 = 9',
            '∫ from 1 to 4 of (2x + 1) dx = [x² + x] from 1 to 4',
            '   = (16 + 4) − (1 + 1) = 18',
            'The C cancels in F(b) − F(a), so leave it out',
          ],
        },
      },
      { say: 'Why does it work? Let F(x) be the area collected from a up to x. A thin sliver of width dx adds about f(x) dx, so F′ = f.' },
      {
        say: 'That gives both halves of the Fundamental Theorem. Integrating undoes differentiating, and differentiating undoes integrating.',
        board: {
          title: 'The Fundamental Theorem of Calculus',
          lines: [
            'Part 1:  d/dx ∫ from a to x of f(t) dt = f(x)',
            'Part 2:  ∫ from a to b of F′(x) dx = F(b) − F(a)',
            'In words: adding up all the small changes gives the total change',
            'A tank filling at 6t liters/min for 5 minutes:',
            '∫ from 0 to 5 of 6t dt = [3t²] = 75 liters',
          ],
        },
      },
      {
        check: {
          ask: 'If 6t is the rate in liters per minute at time t, what does the integral from 0 to 5 of 6t dt tell you?',
          replies: ['The rate at t = 5', 'The slope of the rate curve', 'The average rate over 5 minutes', 'The total liters added in the first 5 minutes'],
          right: 3,
          why: 'Rate times time adds up to a quantity. The integral of a rate is the total change over the interval: here, 75 liters in the first 5 minutes. The rate at 5 minutes is 30 L/min.',
        },
      },
      {
        solve: {
          title: 'Evaluate an integral',
          prompt: 'Find the integral from 0 to 2 of (3x² + 2) dx.',
          answer: 12,
          hints: [
            'An antiderivative of 3x² + 2 is x³ + 2x.',
            'Evaluate at 2 and at 0, and subtract: (8 + 4) − 0.',
          ],
          solution: 'F(x) = x³ + 2x. F(2) = 8 + 4 = 12 and F(0) = 0. The integral is F(2) − F(0) = 12. As a check, f ≥ 2 everywhere, so the area over a width of 2 must be at least 4. It is 12.',
        },
      },
      { say: 'One subtlety: the integral is signed. A runner with velocity v(t) = 10 − 2t m/s starts forward and turns around when v = 0, at t = 5.' },
      {
        say: 'Over 8 seconds the net displacement is the integral from 0 to 8, 80 − 64 = 16 m.',
        board: {
          title: 'Net versus total',
          lines: [
            'v(t) = 10 − 2t,   F(t) = 10t − t²',
            '0 to 5 (forward): F(5) − F(0) = 25 m',
            '5 to 8 (backward): F(8) − F(5) = 16 − 25 = −9 m',
            'Net displacement = 25 − 9 = 16 m',
            'Total distance = 25 + 9 = 34 m',
          ],
        },
      },
      { say: 'But that nets the forward and the backward. Total distance asks for the sizes.' },
      {
        solve: {
          title: 'Distance traveled',
          prompt: 'A cart has velocity v(t) = 6 − 2t m/s. It turns around at t = 3. What total distance does it travel, forward and back, from t = 0 to t = 5? An antiderivative of v is 6t − t².',
          answer: 13,
          unit: 'meters',
          hints: [
            'Split at the turnaround: t = 0 to 3, then t = 3 to 5.',
            'From 0 to 3: F(3) − F(0) = 9. From 3 to 5: F(5) − F(3) = 5 − 9 = −4. Add the sizes.',
          ],
          solution: 'F(t) = 6t − t². From 0 to 3 the net is 18 − 9 = 9 m forward. From 3 to 5 it is F(5) − F(3) = 5 − 9 = −4, so 4 m back. Total distance = 9 + 4 = 13 m. (Net displacement is only 5 m.)',
          after: 'Net says where you ended up. Total says how far you actually went. They differ whenever the direction flips.',
        },
      },
      {
        check: {
          ask: 'An object moves with velocity −3 m/s for 4 seconds. What is the integral from 0 to 4 of v dt?',
          replies: ['−12 m: it ended 12 m behind where it began', '12 m, since distance is never negative', '0 m, since the speed is constant', '−3 m, the velocity itself'],
          right: 0,
          why: 'The integral of velocity is displacement, and it is signed. Moving backward at 3 m/s for 4 s is −12 m. Distance traveled would be 12, but that is not what the integral gives.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what the Fundamental Theorem says, and why it is such a big deal.',
          example: 'It says that finding area under a curve is the same as finding an antiderivative and subtracting at the ends. It links slope and area, so we do not need sums.',
        },
      },
      { pause: 'Any questions? That ties the whole course together. Ask about whichever piece feels least solid.' },
    ],
    recap: [
      'The definite integral is the limit of sums of thin strips. It measures signed area, and it gives the total change of a rate.',
      'An antiderivative F has F′ = f. The power rule runs backward: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C.',
      'Fundamental Theorem: the integral of f from a to b equals F(b) − F(a), and d/dx of the integral up to x gives f(x).',
      'Integrating a velocity gives signed displacement. For total distance, split where the velocity changes sign and add the sizes.',
    ],
    words: [
      { term: 'definite integral', means: 'the limit of sums of f(x)Δx; signed area under a curve between two limits' },
      { term: 'antiderivative', means: 'a function whose derivative is the given function' },
      { term: 'Riemann sum', means: 'the sum of strip areas used to estimate an integral' },
      { term: 'Fundamental Theorem of Calculus', means: 'integrals are found by antiderivatives, and differentiating an integral gives back the function' },
      { term: 'net displacement', means: 'the integral of velocity: the signed change in position' },
    ],
    homework: {
      deed: 'Use the integral on a real rate, such as your own spending or distance',
      how: 'Choose a rate you can model, such as walking speed v(t) = 4 − 0.5t mph for the first 6 hours of a hike, or a savings rate of 20 + 2t dollars a week. Find the antiderivative and the total change over the period. Then estimate the same total with a few rectangles by hand. How close are the two answers?',
      link: 'https://www.khanacademy.org/math/ap-calculus-ab',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math201-5',
    title: 'Limits you can trust: a practice set',
    minutes: 12,
    goals: [
      'Pick the right method for a limit by looking at its shape',
      'Use the sin(kx)/x trick and the highest-power rule without slips',
      'Check any limit with a quick table before you trust it',
    ],
    steps: [
      {
        say: 'Unit one taught the methods. Today is practice: choosing a method fast, and catching your own slips before anyone else does.',
        board: {
          title: 'Limits You Can Trust',
          lines: [
            'Read the shape first, then pick the method',
            '0/0: factor, or use a conjugate',
            'Toward infinity: compare the highest powers',
            'sin(kx)/x heads for k as x → 0',
            'Always check with a table',
          ],
        },
      },
      {
        say: 'A good habit: substitute first, and read what you get. A number means you are done. A 0/0 means more work. Here is how the shapes sort.',
        board: {
          title: 'Reading the shape',
          lines: [
            'A plain number: substitute and stop',
            '0/0, polynomials: (x² − 5x + 6)/(x − 2)  factor, cancel',
            '0/0, square roots: (√(x+1) − 1)/x  conjugate',
            'x → ∞: divide top and bottom by the highest power',
            'sin(kx)/x at 0: rewrite so the inside matches the bottom',
          ],
        },
      },
      { say: 'Let us do the root one in full. Multiply top and bottom by the conjugate, √(x+1) + 1. The top becomes (x + 1) − 1, which is just x.' },
      { say: 'Now the x on top cancels the x on the bottom. What is left is 1/(√(x+1) + 1). At x = 0 that is 1/(1 + 1) = 1/2.' },
      {
        check: {
          ask: 'What is the limit of (x² − 5x + 6)/(x − 3) as x approaches 3?',
          replies: ['0', '1', '−1', 'It does not exist'],
          right: 1,
          why: 'Substituting gives 0/0. Factor the top: (x − 2)(x − 3). Cancel (x − 3) and you are left with x − 2, which is 1 at x = 3.',
        },
      },
      { say: 'Take a moment to notice what the conjugate did: it turned a subtraction of roots into a plain difference, and that is what made the zero cancel.' },
      { say: 'Sine needs one trick. We know sin x / x heads for 1. For sin(3x)/x, multiply and divide by 3 so that the inside of the sine matches the bottom.' },
      {
        say: 'That makes the limit 3 times 1. In general, sin(kx)/x heads for k as x goes to 0, with x in radians.',
        board: {
          title: 'The sin(kx)/x trick',
          lines: [
            'sin(3x)/x = 3 · sin(3x)/(3x)',
            'As x → 0, sin(3x)/(3x) → 1',
            'So the limit is 3 · 1 = 3',
            'In general: sin(kx)/x → k',
            'Table check: x = 0.01 gives sin(0.03)/0.01 = 2.9996',
          ],
        },
      },
      {
        solve: {
          title: 'A sine limit',
          prompt: 'Find the limit of sin(5x)/(2x) as x approaches 0. Use x in radians.',
          answer: 2.5,
          accept: ['5/2'],
          hints: [
            'sin(5x)/x heads for 5. Here there is an extra 2 in the bottom.',
            'Write it as (1/2) · sin(5x)/x. That is (1/2) · 5.',
          ],
          solution: 'sin(5x)/(2x) = (1/2) · sin(5x)/x. The second part heads for 5, so the limit is 5/2 = 2.5.',
        },
      },
      { say: 'Limits at infinity come out three ways, and the shape tells you which. Compare the highest power on top with the highest power on the bottom.' },
      {
        say: 'Lower on top, the fraction fades to 0. Equal powers, you get the ratio of the front numbers. Higher on top, it grows without bound.',
        board: {
          title: 'Top power against bottom power',
          lines: [
            'Top lower: (2x + 1)/(x² + 3) → 0',
            'Equal: (5x³ − 2x)/(x³ + 4x²) → 5/1 = 5',
            'Top higher: (x² + 1)/(3x + 2) grows without bound',
            'To see why, divide by the bottom’s highest power',
            'Going to −∞? Watch the signs of odd powers',
          ],
        },
      },
      {
        check: {
          ask: 'What is the limit of (7x² + 3x)/(2x² − 1) as x goes to infinity?',
          replies: ['7', '0', '7/2', 'It grows without bound'],
          right: 2,
          why: 'The top and bottom powers match, so divide everything by x²: (7 + 3/x)/(2 − 1/x²). The small terms vanish, leaving 7/2.',
        },
      },
      { say: 'Here is a promise that saves you time on tests: if the table agrees with your algebra at two points, one on each side, you can be quite sure.' },
      { say: 'Now the mistakes. Almost every wrong limit comes from one of four slips, and each one has a quick test that catches it.' },
      {
        say: 'Cancel only factors, never terms. And treat 0/0 as a signal to keep working. It is not an answer.',
        board: {
          title: 'Four slips to catch',
          lines: [
            'Cancelling terms: (x + 5)/(x + 2) is not 5/2',
            'Stopping at 0/0: it means keep working',
            'Treating ∞ as a number: ∞ − ∞ is not 0',
            'Checking only one side at a jump',
            'Cure for all four: a table at a ± 0.001',
          ],
        },
      },
      {
        solve: {
          title: 'Factor on both parts',
          prompt: 'Find the limit of (x² + 2x − 3)/(x² − 9) as x approaches −3. Give a decimal or a fraction.',
          answer: 0.6667,
          tolerance: 0.005,
          accept: ['2/3'],
          hints: [
            'Both parts factor: x² + 2x − 3 = (x + 3)(x − 1), and x² − 9 = (x − 3)(x + 3).',
            'Cancel (x + 3). What is (x − 1)/(x − 3) at x = −3?',
          ],
          solution: 'The fraction is (x + 3)(x − 1)/((x − 3)(x + 3)) = (x − 1)/(x − 3). At x = −3 that is −4/−6 = 2/3.',
        },
      },
      {
        check: {
          ask: 'A student cancels the x in (x + 5)/(x + 2) to get 5/2. What is wrong?',
          replies: ['Nothing; cancelling x is always allowed', 'The answer should be 7', 'x is only a term, not a factor of the whole top and bottom', 'It only fails when x is negative'],
          right: 2,
          why: 'You may cancel only things that multiply the whole top and the whole bottom. Here x is added to 5 and to 2, so it cannot be cancelled. A table check at x = 100 gives about 1.03, not 2.5.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you decide which method to use on a new limit, and how you check it.',
          example: 'I substitute first. A number means done. 0/0 means factor or use a conjugate. At infinity I compare highest powers. Then I check with x slightly off the point.',
        },
      },
      { pause: 'Any questions? If one of the four slips sounds like you, tell me which, and we will do one more example of just that.' },
    ],
    recap: [
      'Substitute first and read the result. A number is the answer. 0/0 means factor or use a conjugate.',
      'sin(kx)/x heads for k as x goes to 0. Rewrite so the inside matches the bottom.',
      'At infinity, compare the highest powers: lower on top gives 0, equal gives the ratio, higher on top grows without bound.',
      'Cancel only factors. Check every limit with a table at a ± 0.001 before you trust it.',
    ],
    words: [
      { term: 'conjugate', means: 'the same two terms with the sign between them flipped, used to clear a root' },
      { term: 'indeterminate form', means: 'a result like 0/0 that does not tell you the limit yet' },
      { term: 'leading term', means: 'the term with the highest power; it decides limits at infinity' },
      { term: 'table check', means: 'trying inputs just either side of a point to see where the outputs head' },
    ],
    homework: {
      deed: 'Do six mixed limits and check each one with a table',
      how: '1. Find these on paper: the limit of (x² − 25)/(x − 5) at 5; (√(x + 4) − 2)/x at 0; sin(4x)/(3x) at 0; (3x² + x)/(5x² − 2) at infinity; (x³ + 1)/(x + 1) at −1; (2x + 1)/(x² + 1) at infinity. 2. For each limit at a point a, type x = a + 0.001 and x = a − 0.001 into a calculator; for the two at infinity, try x = 1000 and x = 1,000,000. 3. Write your answer and the two table values side by side. Where they disagree, find your slip.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math201-6',
    title: 'Derivatives without slips: a practice set',
    minutes: 13,
    goals: [
      'Stack the product, quotient and chain rules on one function',
      'Differentiate logarithms and exponentials with a chain inside',
      'Check any derivative with a quick numerical test',
    ],
    steps: [
      {
        say: 'Real functions stack the rules. Today you practice seeing the outer layer first, and checking your derivative without an answer key.',
        board: {
          title: 'Derivatives Without Slips',
          lines: [
            'Rules stack: a product with a chain inside',
            'Logs and exponentials with a chain',
            'The quotient rule, said aloud',
            'Check: the difference quotient at one point',
          ],
        },
      },
      {
        say: 'Peel the function like an onion. Name the outermost operation first. Here it is a product, and one factor has a chain inside it.',
        board: {
          title: 'Peel it like an onion',
          lines: [
            'f(x) = x² e^(3x): outer layer is a product',
            'f′ = (x²)′ e^(3x) + x² (e^(3x))′',
            '= 2x e^(3x) + x² · 3e^(3x)',
            '= x e^(3x) (2 + 3x)',
            'Say the outer rule first, then work inward',
          ],
        },
      },
      { say: 'A pattern to notice: every chain rule answer ends with a factor from the inside. If your answer has no such factor, ask where it went.' },
      { say: 'Logs follow the same pattern. The derivative of ln of anything is one over that thing, times the derivative of what is inside.' },
      {
        say: 'Exponentials and trig keep their shape, and the chain adds a factor from the inside.',
        board: {
          title: 'Log and exponential chains',
          lines: [
            '(ln(x² + 1))′ = 2x/(x² + 1)',
            '(e^(−x²))′ = −2x e^(−x²)',
            '(sin(2x))′ = 2 cos(2x)',
            '(ln x)′ = 1/x, with no chain inside',
          ],
        },
      },
      {
        check: {
          ask: 'What is the derivative of ln(5x² + 2)?',
          replies: ['1/(5x² + 2)', '5x/(5x² + 2)', '10x/(5x² + 2)', '10x + 1/(5x² + 2)'],
          right: 2,
          why: 'The outside gives 1/(5x² + 2). The inside, 5x² + 2, has derivative 10x. Multiply: 10x/(5x² + 2). The first reply forgets the chain.',
        },
      },
      { say: 'Before the quotient rule, ask whether you need it. Sometimes you can rewrite a quotient as a product with a negative power and avoid it.' },
      { say: 'Quotients get a bad name, but the rule is mechanical: low times the derivative of high, minus high times the derivative of low, all over low squared.' },
      {
        say: 'One worked quotient, done slowly. Notice that the numerator gets simplified last, once everything is written out.',
        board: {
          title: 'Quotient, worked',
          lines: [
            'f(x) = (x² + 1)/(x − 1)',
            'f′ = (2x(x − 1) − (x² + 1)(1)) / (x − 1)²',
            '= (2x² − 2x − x² − 1)/(x − 1)²',
            '= (x² − 2x − 1)/(x − 1)²',
            'Check at x = 0: (−1)/1 = −1',
          ],
        },
      },
      { say: 'How do you know you are right without an answer key? Compute the slope numerically at one point and compare it with your formula.' },
      {
        say: 'Use a small step h like 0.001 and the difference quotient from unit one. It will not match exactly, but it will be close.',
        board: {
          title: 'The numerical check',
          lines: [
            'Claim: (x³)′ = 3x², so f′(2) = 12',
            '(f(2.001) − f(2))/0.001',
            '= (8.012006 − 8)/0.001 = 12.006',
            'Close to 12: the formula passes',
            'A value far off means a slip; look again',
          ],
        },
      },
      {
        solve: {
          title: 'A quotient at a point',
          prompt: 'Let f(x) = (x² + 3)/(x + 2). Find f′(1). Give a decimal or a fraction.',
          answer: 0.2222,
          tolerance: 0.005,
          accept: ['2/9'],
          hints: [
            'Quotient rule: f′ = (2x(x + 2) − (x² + 3)(1))/(x + 2)².',
            'At x = 1 the top is 2·3 − 4 = 2 and the bottom is 3² = 9.',
          ],
          solution: 'f′(x) = (2x(x + 2) − (x² + 3))/(x + 2)². At x = 1: (6 − 4)/9 = 2/9 ≈ 0.222.',
        },
      },
      {
        check: {
          ask: 'A student gets (x² sin x)′ = 2x cos x. What is the slip?',
          replies: ['He took the derivative of each factor and multiplied', 'The derivative of sin x is −cos x', 'x² should differentiate to x', 'Nothing is wrong'],
          right: 0,
          why: 'The product rule is f′g + f g′, not f′g′. The right answer is 2x sin x + x² cos x. A numeric check at x = 1 would have caught it: the slope is about 2.22, not 1.08.',
        },
      },
      { say: 'Keep each check cheap. Spend thirty seconds on it now, and you will not spend thirty minutes next week wondering which line went wrong.' },
      { say: 'The everyday use of a derivative is a tangent line: y = f(a) + f′(a)(x − a). It is the best straight-line stand-in for a curve near a.' },
      {
        solve: {
          title: 'A slope with a log',
          prompt: 'Find the slope of y = ln(3x² + 1) at x = 1.',
          answer: 1.5,
          hints: [
            'Chain rule: the derivative is (6x)/(3x² + 1).',
            'At x = 1 that is 6/4.',
          ],
          solution: 'y′ = 6x/(3x² + 1). At x = 1: 6/(3 + 1) = 6/4 = 1.5.',
        },
      },
      {
        check: {
          ask: 'What is the tangent line to y = e^(2x) at x = 0?',
          replies: ['y = 2x', 'y = e^2 x', 'y = 1 + x', 'y = 1 + 2x'],
          right: 3,
          why: 'At x = 0 the point is (0, 1). The slope is 2e^(2x) = 2. So y = 1 + 2(x − 0) = 1 + 2x. The first reply forgets the starting height of 1.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three checks you can run on a derivative without an answer key.',
          example: 'Name the outer rule first. Check units and signs. Compare the formula with a difference quotient at one point.',
        },
      },
      { pause: 'Any questions? If a stacked rule still trips you, give me a function and we will peel it together.' },
    ],
    recap: [
      'Name the outermost operation first, then work inward. Rules stack: a product can hold a chain.',
      'The derivative of ln(g) is g′/g. Exponentials and trig keep their shape and gain the inside’s derivative.',
      'Quotient rule: low d high minus high d low, over low squared. Simplify the top last.',
      'Check a derivative with (f(a + 0.001) − f(a))/0.001. A big gap means a slip.',
    ],
    words: [
      { term: 'outer function', means: 'the last operation applied; the first rule to name' },
      { term: 'difference quotient', means: '(f(a + h) − f(a))/h, the slope of a secant line' },
      { term: 'tangent line formula', means: 'y = f(a) + f′(a)(x − a), the line touching the curve at a' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and sign' },
    ],
    homework: {
      deed: 'Differentiate four stacked functions and check each by numbers',
      how: '1. Find the derivatives of x³ e^(−x), ln(x² + 4), (x + 1)/(x² + 1) and sin(x²). 2. For each, pick a point a such as 1. Compute your f′(a). 3. On a calculator, compute (f(a + 0.001) − f(a))/0.001 and compare. 4. Write both numbers in a table. Fix any pair that is not within about 0.01.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math201-7',
    title: 'Optimization and rates on fresh problems',
    minutes: 14,
    goals: [
      'Set up a constrained optimization from a word problem and confirm the answer',
      'Set up a related rates problem with a cone and substitute last',
      'Check an answer for sense, units, signs and endpoints',
    ],
    steps: [
      {
        say: 'Unit one showed the steps on a fence, a box and a can. Now new stories with the same steps. The story, not the calculus, is usually the hard part.',
        board: {
          title: 'Fresh Problems',
          lines: [
            'Draw, name, constrain, differentiate, check',
            'Rates: write an equation, differentiate in time',
            'Substitute the numbers last',
            'Sanity checks save points',
          ],
        },
      },
      { say: 'A gardener wants a rectangular bed of 800 square feet against a wall, fenced on three sides. What dimensions use the least fence?' },
      {
        say: 'Let x be the width away from the wall and y the length along it. The area fixes y = 800/x, so fence length is a function of x alone.',
        board: {
          title: 'Least fence',
          lines: [
            'xy = 800, fence F = 2x + y = 2x + 800/x',
            'F′ = 2 − 800/x² = 0, so x² = 400 and x = 20',
            'y = 800/20 = 40, and F = 40 + 40 = 80 ft',
            'F″ = 1600/x³ > 0: a minimum',
          ],
        },
      },
      { say: 'Notice the constraint at work: the area gave y in terms of x, leaving one variable to differentiate. That is the move in every problem like this.' },
      { say: 'Check the sense. The bed is 20 wide and 40 along the wall, and it takes 80 feet of fence. Try something else, and it should cost more.' },
      {
        check: {
          ask: 'A neighbor says the best bed is 40 wide and 20 along the wall, still 800 square feet. How much fence is that?',
          replies: ['80 ft, the same', '100 ft, which is worse than 80', '60 ft', '120 ft'],
          right: 1,
          why: 'With x = 40, F = 2(40) + 800/40 = 80 + 20 = 100 feet. That is more than 80, so the calculus answer wins. Testing a nearby alternative is a fast sanity check.',
        },
      },
      { say: 'An open-top box with a square base holds 32 cubic meters. Which size uses the least material? Write the area with base side x and height h.' },
      {
        solve: {
          title: 'Least material for a box',
          prompt: 'An open-top box has a square base of side x meters and height h, and holds 32 m³, so h = 32/x². Its material area is A = x² + 4xh. What is the smallest area?',
          answer: 48,
          unit: 'square meters',
          hints: [
            'Put h in: A = x² + 4x(32/x²) = x² + 128/x. Differentiate: A′ = 2x − 128/x².',
            'Set A′ = 0: x³ = 64, so x = 4. Then A = 16 + 128/4.',
          ],
          solution: 'A = x² + 128/x, A′ = 2x − 128/x² = 0 gives x³ = 64 and x = 4. Then h = 2, and A = 16 + 32 = 48 m². A″ is positive, so it is a minimum.',
        },
      },
      { say: 'Now rates. Water pours into a cone, point down, 12 feet tall with a top radius of 6 feet. The radius is always half the water’s height, r = h/2.' },
      {
        say: 'Volume is V = (1/3)πr²h. Put in r = h/2 first, because that is true at every moment. Then differentiate with respect to time.',
        board: {
          title: 'Water in a cone',
          lines: [
            'r = h/2, so V = (1/3)π(h/2)²h = (π/12)h³',
            'dV/dt = (π/4) h² · dh/dt',
            'Pouring 9π ft³/min, at h = 6:',
            '9π = (π/4)(36) dh/dt = 9π · dh/dt',
            'dh/dt = 1 ft/min',
          ],
        },
      },
      { say: 'A relation true at every moment, like r = h/2, can go in early. A number true only at one instant, like h = 6, goes in last.' },
      {
        solve: {
          title: 'A cone at a different level',
          prompt: 'Use the same cone (r = h/2, so dV/dt = (π/4)h² · dh/dt). Water now pours in at 4π cubic feet per minute. How fast is the level rising when h = 8 feet?',
          answer: 0.25,
          unit: 'ft/min',
          accept: ['1/4'],
          hints: [
            'Put in dV/dt = 4π and h = 8: 4π = (π/4)(64) · dh/dt.',
            '(π/4)(64) = 16π, so dh/dt = 4π/(16π).',
          ],
          solution: '4π = (π/4)(8²) dh/dt = 16π dh/dt, so dh/dt = 4π/16π = 1/4 ft/min. The level rises more slowly as the cone widens.',
        },
      },
      {
        check: {
          ask: 'In the cone problem, what goes wrong if you put h = 6 into V before differentiating?',
          replies: ['h becomes negative', 'The cone becomes a cylinder', 'The answer is the same', 'V becomes a constant, so its derivative is 0'],
          right: 3,
          why: 'Once h = 6 is plugged in, V is a fixed number and nothing changes with time, so dV/dt would be 0. Differentiate first, substitute the instant’s numbers after.',
        },
      },
      { say: 'Optimization and related rates feel alike but ask different things: one wants the best value, the other wants how fast something changes right now.' },
      { say: 'Before you hand in any answer, run four quick checks. They take under a minute and catch most mistakes that calculus cannot.' },
      {
        say: 'Look at units, signs, the ends of the allowed range, and a nearby value that should do worse.',
        board: {
          title: 'Four sanity checks',
          lines: [
            'Units: area in square units, rates in units per time',
            'Sign: should it grow or shrink?',
            'Ends: compare f at both ends of the allowed range',
            'Nearby: a value close by must do worse than a max',
            'Size: could a person really measure this answer?',
          ],
        },
      },
      {
        check: {
          ask: 'On 0 ≤ x ≤ 10, f′ is 0 only at x = 4, where f(4) = 20. Also f(0) = 25 and f(10) = 22. Where is the maximum?',
          replies: ['x = 0, because f(0) = 25 is the largest value', 'x = 4, because f′ = 0 there', 'x = 10, the far end', 'There is no maximum'],
          right: 0,
          why: 'Compare f at the critical point and at both ends: 20, 25 and 22. The largest is 25 at x = 0. The critical point here was actually a low spot. Always compare the ends.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you decide what to put in early and what to put in last in a related rates problem.',
          example: 'A relation that always holds, like r = h/2, goes in early to cut down variables. A number true only at one instant goes in last, after differentiating.',
        },
      },
      { pause: 'Any questions? Stories are where most people stumble. Give me one from your own life and we will set it up together.' },
    ],
    recap: [
      'Optimization: use the constraint to leave one variable, set the derivative to zero, and confirm with f″ or by testing nearby.',
      'Related rates: put in always-true relations early, differentiate with respect to time, then substitute the instant’s numbers.',
      'Compare the critical points with the ends of the allowed range. A critical point may be a low spot.',
      'Check units, signs, size and a nearby value before you trust an answer.',
    ],
    words: [
      { term: 'constraint', means: 'a fixed condition, like a fixed area, that links the variables' },
      { term: 'objective', means: 'the quantity you are trying to make as large or small as possible' },
      { term: 'implicit rate', means: 'a rate found by differentiating a relation with respect to time' },
      { term: 'endpoint check', means: 'comparing the function at the ends of its allowed range' },
    ],
    homework: {
      deed: 'Fold paper boxes by hand and find the best one by calculus',
      how: '1. Take a sheet of letter paper, 8.5 by 11 inches. 2. Cut equal squares of side x from the corners and fold up the sides: V = x(8.5 − 2x)(11 − 2x). 3. Compute V for x = 1, 1.5 and 2 by hand and note the largest. 4. Solve V′ = 0: expand V = 4x³ − 39x² + 93.5x and find x near 1.6. 5. Fold the box with that x and compare. Write down the best x and V.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math201-8',
    title: 'Integrals and areas: practice and self-checks',
    minutes: 13,
    goals: [
      'Evaluate definite integrals of powers, exponentials and trig functions',
      'Use a simple substitution and change the limits with it',
      'Check an integral by differentiating and by bracketing with rectangles',
    ],
    steps: [
      {
        say: 'Unit one gave you the Fundamental Theorem. Today you use it until it is automatic, and learn to check an integral without an answer key.',
        board: {
          title: 'Integrals, Practiced',
          lines: [
            'Find an antiderivative, then F(b) − F(a)',
            'Substitution undoes the chain rule',
            'Check by differentiating your answer',
            'Check by bracketing with rectangles',
          ],
        },
      },
      { say: 'Think of integrating as running the derivative rules in reverse. If you know the derivative table, you already know most of the integral table.' },
      {
        say: 'First, the antiderivatives you should know cold. Each one is a derivative read backward.',
        board: {
          title: 'Basic antiderivatives',
          lines: [
            '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C   (n ≠ −1)',
            '∫ 1/x dx = ln|x| + C        ∫ eˣ dx = eˣ + C',
            '∫ cos x dx = sin x + C',
            '∫ sin x dx = −cos x + C',
            '∫ e^(kx) dx = e^(kx)/k + C',
          ],
        },
      },
      { say: 'Example: the integral from 0 to 2 of 3x² + 1. An antiderivative is x³ + x. At 2 that is 10, at 0 it is 0, so the answer is 10.' },
      { say: 'The check takes five seconds: differentiate x³ + x and you get 3x² + 1 again. If it does not match, the antiderivative is wrong.' },
      {
        check: {
          ask: 'What is the integral from 0 to 1 of 4x³ + 2x?',
          replies: ['6', '2', '3', '1'],
          right: 1,
          why: 'An antiderivative is x⁴ + x². At 1 it is 2 and at 0 it is 0, so the answer is 2. The 6 comes from adding the coefficients instead of integrating.',
        },
      },
      { say: 'Substitution undoes the chain rule. When you see a function times the derivative of its inside, let u be the inside.' },
      {
        say: 'Here the inside is x² + 1, and its derivative 2x is sitting right there as a factor. That is the signal.',
        board: {
          title: 'Substitution',
          lines: [
            '∫ 2x(x² + 1)³ dx: let u = x² + 1, du = 2x dx',
            '= ∫ u³ du = u⁴/4 + C = (x² + 1)⁴/4 + C',
            'Check: its derivative is (x² + 1)³ · 2x',
            'Limits x: 0 to 1 become u: 1 to 2',
            '[u⁴/4] from 1 to 2 = 4 − 1/4 = 15/4',
          ],
        },
      },
      { say: 'Two traps. One is dropping the du. The other is keeping the old x limits after switching to u. Change them, or go back to x first.' },
      {
        solve: {
          title: 'A mixed antiderivative',
          prompt: 'Find the integral from x = 1 to x = 3 of 2x + 1/x². Give a decimal or a fraction.',
          answer: 8.6667,
          tolerance: 0.01,
          accept: ['26/3'],
          hints: [
            'An antiderivative of 2x is x². An antiderivative of 1/x² = x⁻² is −1/x.',
            'F(x) = x² − 1/x. F(3) = 9 − 1/3 and F(1) = 1 − 1 = 0.',
          ],
          solution: 'F(x) = x² − 1/x. F(3) = 9 − 1/3 = 26/3 and F(1) = 0. So the integral is 26/3 ≈ 8.667.',
        },
      },
      {
        solve: {
          title: 'A substitution',
          prompt: 'Find the integral from 0 to 2 of x e^(x²) dx. Use u = x². Round to one decimal.',
          answer: 26.8,
          tolerance: 0.05,
          hints: [
            'u = x², du = 2x dx, so x dx = du/2. The limits become u = 0 to u = 4.',
            'The integral is (1/2) times the integral of e^u from 0 to 4, which is (e⁴ − 1)/2.',
          ],
          solution: 'With u = x², the integral is (1/2)∫ e^u du from 0 to 4 = (e⁴ − 1)/2 = (54.60 − 1)/2 ≈ 26.8.',
        },
      },
      { say: 'How do you know 26.8 is not nonsense? Bracket it. The curve rises, so left rectangles come out low and right rectangles come out high.' },
      {
        say: 'If your integral lands outside the bracket, there is a slip somewhere. Try it on this one.',
        board: {
          title: 'Bracket the answer',
          lines: [
            'x e^(x²) on [0, 2], four strips of width 0.5',
            'Left edges: 0 + 0.64 + 2.72 + 14.23 = 17.59; × 0.5 = 8.8',
            'Right edges: 0.64 + 2.72 + 14.23 + 109.2 = 126.8; × 0.5 = 63.4',
            'The true value is between: 8.8 < 26.8 < 63.4',
            'Rising curve: left sum low, right sum high',
          ],
        },
      },
      {
        check: {
          ask: 'A curve is rising on [0, 4]. A left sum gives 3.0, a right sum gives 5.0, and you compute the integral as 1.2. What now?',
          replies: ['Trust the 1.2; sums are rough', 'Look for a slip; the answer must lie between 3.0 and 5.0', 'Average the sums to get 4.0 and call it exact', 'The curve cannot be rising'],
          right: 1,
          why: 'For a rising curve the left sum is a low bound and the right sum a high bound. An answer of 1.2 is below the low bound, so something went wrong in the antiderivative or the arithmetic.',
        },
      },
      { say: 'Notice the pattern: every check today costs less than a minute. That is the habit that makes a person trustworthy with numbers.' },
      { say: 'One more reminder. Area below the axis counts as negative. For a total area you split where the curve crosses the axis and add the sizes.' },
      {
        check: {
          ask: 'What is the integral of sin x from 0 to π?',
          replies: ['0', '−2', '1', '2'],
          right: 3,
          why: 'An antiderivative is −cos x. At π it is 1 and at 0 it is −1, so the integral is 1 − (−1) = 2. On [0, π] sine is above the axis, so the area is positive.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the two checks you can run on an integral before you trust it.',
          example: 'Differentiate my antiderivative and see if I get the original back. Bracket the answer with a left sum and a right sum.',
        },
      },
      { pause: 'Any questions? Substitution is the one people find strange at first. We can do one more from scratch.' },
    ],
    recap: [
      'Evaluate with an antiderivative: F(b) − F(a). Check by differentiating F to see the original function come back.',
      'Substitution undoes the chain rule: let u be the inside, replace du, and change the limits with it.',
      'Bracket an integral with left and right sums. For a rising curve the left sum is low and the right is high.',
      'Below the axis counts negative. For total area, split at the crossings and add sizes.',
    ],
    words: [
      { term: 'substitution', means: 'a change of variable that turns a chain-rule pattern into a simple integral' },
      { term: 'left sum', means: 'rectangles whose heights come from each strip’s left edge' },
      { term: 'right sum', means: 'rectangles whose heights come from each strip’s right edge' },
      { term: 'bracket', means: 'trapping an answer between a low estimate and a high one' },
    ],
    homework: {
      deed: 'Build a left and right sum in a spreadsheet and watch them close in',
      how: '1. Open a spreadsheet. 2. Put x values 0, 0.5, 1, 1.5, 2 in a column and f(x) = x·EXP(x^2) next to them. 3. Add the left sum (first four f values times 0.5) and the right sum (last four times 0.5). 4. Repeat with step 0.25 (eight strips). 5. Compare both sums with the exact answer, about 26.80. Write one sentence about what happened as the strips got thinner.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math201-9',
    title: 'Case: a marginal-cost memo for a bakery manager',
    minutes: 14,
    goals: [
      'Find marginal cost and marginal revenue as derivatives',
      'Find the output that maximizes profit and check it in a spreadsheet',
      'Write a short memo that gives the recommendation first',
    ],
    steps: [
      {
        say: 'Unit three is the job. Each lesson is a case, in the tools and documents people use at work. Today: a business question, answered with a derivative.',
        board: {
          title: 'The Case: How Many Loaves?',
          lines: [
            'A bakery manager asks: how many loaves a day?',
            'Tools: a spreadsheet (Excel or Google Sheets), a memo',
            'Cost C(q), revenue R(q), profit P(q)',
            'Calculus finds the best q; the sheet checks it',
            'Result: a short memo she can act on',
          ],
        },
      },
      { say: 'Dana manages a small bakery. She emails: how many sourdough loaves should we bake each day to make the most profit? You are the analyst she asked.' },
      { say: 'Her records fit a cost of C(q) = 200 + 2q + 0.005q² dollars. The 200 is rent and ovens. The q² term is overtime: each extra loaf costs more.' },
      {
        say: 'Her sales fit a price that falls as she bakes more, p = 10 − 0.01q dollars, because the extra loaves must sell to fewer, pickier customers.',
        board: {
          title: 'The model from her records',
          lines: [
            'Cost: C(q) = 200 + 2q + 0.005q²',
            'Price: p = 10 − 0.01q',
            'Revenue: R(q) = q · p = 10q − 0.01q²',
            'Profit: P(q) = R − C = 8q − 0.015q² − 200',
            'A model fitted to past weeks, not a law of nature',
          ],
        },
      },
      { say: 'Marginal cost is the cost of one more loaf. It is the derivative: C′(q) = 2 + 0.01q. Marginal revenue is R′(q) = 10 − 0.02q.' },
      {
        solve: {
          title: 'Marginal cost',
          prompt: 'With C(q) = 200 + 2q + 0.005q² dollars, what is the marginal cost, in dollars per loaf, when q = 150?',
          answer: 3.5,
          unit: 'dollars per loaf',
          hints: [
            'Differentiate: C′(q) = 2 + 0.01q.',
            'Put in q = 150: 2 + 0.01 × 150.',
          ],
          solution: 'C′(q) = 2 + 0.01q. At q = 150: 2 + 1.5 = 3.5. The 150th-ish loaf costs about $3.50 to make.',
        },
      },
      { say: 'Profit peaks where one more loaf adds nothing: marginal revenue equals marginal cost. In calculus that is P′(q) = 0.' },
      {
        say: 'Set 8 − 0.03q = 0 and you get q about 266.7. The same equation comes from setting 10 − 0.02q equal to 2 + 0.01q.',
        board: {
          title: 'The best output',
          lines: [
            'P′(q) = 8 − 0.03q = 0, so q ≈ 266.7',
            'Same as MR = MC: 10 − 0.02q = 2 + 0.01q',
            'P″ = −0.03 < 0: a maximum',
            'P(267) ≈ 8(267) − 0.015(267²) − 200 ≈ $867',
            'Check: q = 200 gives $800; q = 330 gives $807',
          ],
        },
      },
      { say: 'You cannot bake 266.7 loaves. Compare 266 and 267 in the sheet. Near a smooth peak the two profits differ by only a few cents.' },
      {
        solve: {
          title: 'The profit-maximizing output',
          prompt: 'Dana’s profit is P(q) = 8q − 0.015q² − 200 dollars. At what q is it largest? Round to the nearest loaf.',
          answer: 266.7,
          tolerance: 0.5,
          accept: ['267'],
          hints: [
            'Set the derivative to zero: 8 − 0.03q = 0.',
            'q = 8/0.03.',
          ],
          solution: 'P′(q) = 8 − 0.03q = 0, so q = 8/0.03 ≈ 266.7. P″ is negative, so it is a maximum. About 267 loaves.',
        },
      },
      { say: 'Now the spreadsheet check. List q from 100 to 400 by 25, add formulas for profit, and chart it. The top should sit near 267.' },
      { say: 'A habit that earns trust: keep inputs, like fixed cost and price slope, in labeled cells. Dana can change one and watch the answer move.' },
      {
        check: {
          ask: 'At the profit-maximizing q, which statement is true?',
          replies: ['Revenue is as large as possible', 'Cost is as small as possible', 'Marginal revenue equals marginal cost', 'Marginal cost is zero'],
          right: 2,
          why: 'Past that q, one more loaf costs more than it earns, and before it, one more loaf still adds profit. At the peak, marginal revenue equals marginal cost.',
        },
      },
      { say: 'A model is only as good as its data. Say where it came from, the range it covers, and what could break it: a holiday rush, a new oven, a price war.' },
      {
        say: 'And remember who decides. You advise, Dana decides. A good memo gives her the recommendation first, then enough to trust it.',
        board: {
          title: 'What goes in the memo',
          lines: [
            'Recommendation first: bake about 265 to 270 loaves a day',
            'Why: marginal revenue meets marginal cost there',
            'Payoff: about $867 a day, against $800 at 200 loaves',
            'Assumptions: fitted to past weeks, valid for 100 to 400',
            'Next step: try it two weeks, then compare',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line serves Dana best?',
          replies: [
            'The profit function is a quadratic with a negative leading coefficient.',
            'I recommend about 267 loaves a day: roughly $67 more profit than at 200.',
            'Calculus says the derivative of profit must be zero at the optimum.',
            'There are many ways to think about how many loaves to bake.',
          ],
          right: 1,
          why: 'A manager wants the answer and its size first. The method can come after. Profit at 267 is about $867 against $800 at 200, so about $67 more a day.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what marginal cost means, and why the best output is where marginal revenue equals marginal cost.',
          example: 'Marginal cost is what one more unit adds to cost. While one more unit earns more than it costs, keep going; the best point is where they are equal.',
        },
      },
      { pause: 'Any questions? Business cases use the same derivative as the falling stone. Only the units have changed.' },
    ],
    recap: [
      'Marginal cost and marginal revenue are derivatives: the cost and the income of one more unit.',
      'Profit is largest where marginal revenue equals marginal cost, which means P′(q) = 0 with P″ < 0.',
      'Check the calculus in a spreadsheet: a column of q, formulas for profit, and a chart whose peak should match.',
      'Write the recommendation first, then the size of the payoff, the assumptions and the next step.',
    ],
    words: [
      { term: 'marginal cost', means: 'the extra cost of making one more unit; the derivative of cost' },
      { term: 'marginal revenue', means: 'the extra income from selling one more unit; the derivative of revenue' },
      { term: 'profit', means: 'revenue minus cost' },
      { term: 'fixed cost', means: 'a cost that stays the same however much you make, like rent' },
      { term: 'assumption', means: 'something a model takes for granted, which a memo should state' },
    ],
    homework: {
      deed: 'Re-run the bakery analysis with your own made-up product',
      how: '1. Choose something you might sell, such as a batch of cookies. Invent a fixed cost F, a per-item cost a, and a price p = c − d·q with c about 8 and d small. 2. In a spreadsheet, put q in a column and write formulas for cost, revenue and profit. 3. Chart profit. 4. Find the best q on paper by solving P′(q) = 0 and compare with the chart. 5. Write a four-sentence memo that starts with your recommendation. No real money is involved.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math201-10',
    title: 'Case: a tracer curve for an environmental lab report',
    minutes: 14,
    goals: [
      'Read a concentration curve with its derivative and find its peak',
      'Compute an area under it, make the units cancel, and check it with trapezoids',
      'Report results with their limits, as a lab would',
    ],
    steps: [
      {
        say: 'Today’s case comes from a field lab. A harmless dye is dropped into a stream, and a sensor downstream watches it pass. You analyze the data.',
        board: {
          title: 'The Case: A Dye in a Stream',
          lines: [
            'A technician logs a dye tracer at a sensor',
            'Task: report the peak, the rates and the total passed',
            'Tools: a spreadsheet, formulas, a labeled chart',
            'Result: a lab-report paragraph with units',
            'You analyze data; the lab’s procedures govern fieldwork',
          ],
        },
      },
      { say: 'Priya, a field technician, sends you the sensor file and asks two things: when did the dye peak, and how much of it passed the sensor?' },
      { say: 'The lab has fitted her readings to a simple curve: c(t) = 2.4t − 0.3t² micrograms per liter, for t from 0 to 8 hours. At t = 8 it is back to zero.' },
      {
        say: 'Use the derivative first. It says how fast the concentration is changing, and where it stops rising.',
        board: {
          title: 'Reading the curve',
          lines: [
            'c(t) = 2.4t − 0.3t² (µg/L), 0 ≤ t ≤ 8 hours',
            'c′(t) = 2.4 − 0.6t (µg/L per hour)',
            'c′ = 0 at t = 4; peak c(4) = 4.8 µg/L',
            'c′(1) = 1.8 rising;  c′(6) = −1.2 falling',
            'c(0) = c(8) = 0, so 4 hours is the high point',
          ],
        },
      },
      {
        check: {
          ask: 'What does c′(6) = −1.2 mean for Priya’s report?',
          replies: ['At 6 hours the concentration is falling by about 1.2 µg/L each hour', 'The concentration at 6 hours is −1.2 µg/L', 'The sensor failed at 6 hours', 'The dye has passed completely by 6 hours'],
          right: 0,
          why: 'A derivative is a rate. Negative means falling, and the units are µg/L per hour. A concentration cannot be negative, so the second reply cannot be right.',
        },
      },
      { say: 'The total that passed is an integral. But look at its units. Concentration is µg per liter and time is hours, so the area is in µg·h per liter.' },
      {
        say: 'Compute the area with an antiderivative, then check it with trapezoids on hourly values, the way you would on a spreadsheet.',
        board: {
          title: 'Area under the curve',
          lines: [
            '∫ from 0 to 8 of (2.4t − 0.3t²) dt = [1.2t² − 0.1t³]',
            '= (76.8 − 51.2) − 0 = 25.6 µg·h/L',
            'Hourly values: 0, 2.1, 3.6, 4.5, 4.8, 4.5, 3.6, 2.1, 0',
            'Trapezoids: add the middle values (25.2), ends count half',
            '25.2 is a little under 25.6, as it should be',
          ],
        },
      },
      { say: 'Notice the trapezoid answer is slightly low. On a curve bending downward, straight tops sit under the curve, so the sum comes up short.' },
      {
        solve: {
          title: 'Area under the tracer curve',
          prompt: 'Find the integral of c(t) = 2.4t − 0.3t² from t = 0 to t = 8, in µg·h/L.',
          answer: 25.6,
          unit: 'µg·h/L',
          hints: [
            'An antiderivative is 1.2t² − 0.1t³.',
            'At t = 8: 1.2(64) − 0.1(512) = 76.8 − 51.2.',
          ],
          solution: 'F(t) = 1.2t² − 0.1t³. F(8) = 76.8 − 51.2 = 25.6 and F(0) = 0. The area is 25.6 µg·h/L.',
        },
      },
      { say: 'To turn the area into a mass you need the flow. Mass is flow times area, and the units must cancel to micrograms. If they do not, stop.' },
      {
        say: 'Suppose the stream carries 40 cubic meters an hour, which is 40,000 liters an hour. Watch the liters and hours cancel.',
        board: {
          title: 'From area to mass',
          lines: [
            'Flow Q = 40 m³/h = 40,000 L/h',
            'Mass = Q × ∫c dt',
            '= 40,000 L/h × 25.6 µg·h/L',
            '= 1,024,000 µg ≈ 1.02 g',
            'Units: (L/h)(µg·h/L) = µg, so it checks',
          ],
        },
      },
      {
        solve: {
          title: 'Mass in a different stream',
          prompt: 'Another stream flows at 25,000 liters per hour, and its sensor curve has the same area, 25.6 µg·h/L. How many grams of dye passed? (1 gram = 1,000,000 µg.)',
          answer: 0.64,
          tolerance: 0.005,
          unit: 'grams',
          hints: [
            'Mass = flow × area = 25,000 × 25.6 micrograms.',
            '25,000 × 25.6 = 640,000 µg. Divide by 1,000,000.',
          ],
          solution: '25,000 L/h × 25.6 µg·h/L = 640,000 µg. That is 0.64 g.',
        },
      },
      { say: 'The average value of a function over an interval is its integral divided by the interval’s length. One number stands in for a whole day’s curve.' },
      {
        check: {
          ask: 'The area under the curve is 25.6 µg·h/L over 8 hours. What is the average concentration?',
          replies: ['4.8 µg/L', '25.6 µg/L', '3.2 µg/L', '2.4 µg/L'],
          right: 2,
          why: 'Average = area divided by the time: 25.6/8 = 3.2 µg/L. The 4.8 is the peak, which is higher than the average because the curve spends time lower.',
        },
      },
      { say: 'Honest reporting beats a pretty curve. State the range the model covers, that it is a fit and not raw readings, and the sensor’s accuracy.' },
      {
        say: 'Here is how the findings read as one paragraph a supervisor can use at a glance.',
        board: {
          title: 'A lab-report paragraph',
          lines: [
            'Peak: 4.8 µg/L, 4 hours after the readings began',
            'Rates: +1.8 µg/L per hour at 1 h; −1.2 at 6 h',
            'Total: 25.6 µg·h/L; at 40,000 L/h, about 1.0 g passed',
            'Method: fitted curve; trapezoid check within 2%',
            'Limits: valid 0 to 8 h; sensor error not included',
          ],
        },
      },
      {
        check: {
          ask: 'Priya’s file has one reading far off the curve at 3 hours. What do you do?',
          replies: ['Delete it so the fit looks cleaner', 'Change it to match the curve', 'Ignore it silently because the fit is good', 'Keep it, mark it, and report the result with and without it'],
          right: 3,
          why: 'Data are not yours to tidy. A strange reading may be an error or a real event, and the supervisor should see both versions of the result and decide.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why you check the units when you turn an area into a mass.',
          example: 'If the units do not cancel to what I wanted, like micrograms, the formula is wrong somewhere. Units are a free check.',
        },
      },
      { pause: 'Any questions? Notice that the same two tools, derivative for rates and integral for totals, did the whole job.' },
    ],
    recap: [
      'The derivative of a concentration curve gives its rate, and its zero marks the peak, if the ends are lower.',
      'The integral gives a total in units like µg·h/L. Multiply by a flow to get a mass, and make the units cancel.',
      'Check an integral with trapezoids on hourly values. For a curve bending down, they come out slightly low.',
      'Report the range, the method and the limits. Never quietly delete data.',
    ],
    words: [
      { term: 'tracer', means: 'a harmless dye or marker used to follow how a fluid moves' },
      { term: 'concentration', means: 'how much of a substance there is in a given amount of liquid' },
      { term: 'trapezoid rule', means: 'estimating an area by adding trapezoids between readings' },
      { term: 'average value', means: 'the integral over an interval divided by its length' },
      { term: 'dimensional check', means: 'making sure the units of an answer come out as intended' },
    ],
    homework: {
      deed: 'Put the tracer curve in a spreadsheet and write a lab note',
      how: '1. Open a spreadsheet. In column A put t = 0 to 8. In B enter =2.4*A2-0.3*A2^2 and fill down. 2. Chart B against A with both axes labeled with units. 3. In a cell, compute the trapezoid sum: =SUM(B2:B10)-(B2+B10)/2 and compare with 25.6. 4. Write a three-sentence lab note with the peak, the total and one limit of the model.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math201-11',
    title: 'Case: tolerances on a machined part',
    minutes: 13,
    goals: [
      'Use linear approximation to estimate a small change in an output',
      'Turn a tolerance on a measurement into a tolerance on a computed quantity',
      'Write a note to a machinist that states the numbers and the limits',
    ],
    steps: [
      {
        say: 'Today’s case is a machine shop. Parts must fit, and fit depends on small differences. A small change is exactly what the derivative handles best.',
        board: {
          title: 'The Case: A Steel Pin',
          lines: [
            'A drawing: pin radius 5.00 mm, plus or minus 0.05 mm',
            'Question: how much can its volume vary?',
            'Tool: linear approximation, a calculator, a spreadsheet',
            'Check: compute the exact extremes',
            'Result: a note to the machinist',
          ],
        },
      },
      { say: 'Marcus is a quality inspector. His drawing shows a round pin, 40 mm long, radius 5.00 mm, plus or minus 0.05. How much can its volume vary?' },
      { say: 'A tolerance is the allowed variation in a measurement. Drawings state it so that parts from different machines still fit together.' },
      { say: 'The calculus tool is linear approximation. Near a point a, a curve and its tangent line are almost the same, so f(a + h) is about f(a) + f′(a)h.' },
      {
        say: 'Here it is at work on a number you can check on a calculator. Pick a nearby point where the root is easy.',
        board: {
          title: 'Linear approximation',
          lines: [
            'f(a + h) ≈ f(a) + f′(a)·h',
            'Estimate √26: a = 25, f′ = 1/(2√x) = 1/10',
            '√26 ≈ 5 + (1/10)(1) = 5.1   (calculator: 5.0990)',
            'Change in output ≈ slope × change in input',
            'Written as: Δf ≈ f′(x)·Δx',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate a cube root',
          prompt: 'Use linear approximation near x = 8 to estimate the cube root of 8.12. Use f(x) = x^(1/3), so f′(x) = (1/3)x^(−2/3).',
          answer: 2.01,
          tolerance: 0.001,
          hints: [
            'At x = 8: f(8) = 2 and f′(8) = (1/3)(1/4) = 1/12.',
            'f(8.12) ≈ 2 + (1/12)(0.12).',
          ],
          solution: 'f(8) = 2 and f′(8) = 1/12. So f(8.12) ≈ 2 + 0.12/12 = 2 + 0.01 = 2.01. The calculator says 2.00998.',
        },
      },
      { say: 'Now the pin. With length 40, volume is V = 40πr². So dV/dr = 80πr, which at r = 5 is 400π, about 1,257 cubic millimeters per millimeter.' },
      {
        say: 'Multiply by the tolerance on the radius. Then divide by the volume to see the tolerance as a percentage.',
        board: {
          title: 'Volume tolerance',
          lines: [
            'V = πr²h, h = 40 mm;  V(5) = π(25)(40) ≈ 3141.6 mm³',
            'dV/dr = 2πrh = 2π(5)(40) = 400π ≈ 1256.6 mm²',
            'Δr = 0.05:  ΔV ≈ 1256.6 × 0.05 ≈ 62.8 mm³',
            'Relative change: 62.8 / 3141.6 = 2.0%',
            'Radius tolerance is 1%; volume tolerance is 2%',
          ],
        },
      },
      { say: 'Check the extremes. Radius 5.05 gives 40π(25.5025) = 3204.7, which is 63.1 above 3141.6. The tangent line said 62.8: close enough.' },
      { say: 'Linear approximation is for small changes. For a big change, use the exact function. Part of your skill is knowing which one a question needs.' },
      {
        solve: {
          title: 'A ball bearing',
          prompt: 'A steel ball has radius 5 mm, plus or minus 0.02 mm. Its volume is V = (4/3)πr³. Using dV = 4πr² dr, about how much can its volume vary, in cubic millimeters?',
          answer: 6.28,
          tolerance: 0.01,
          unit: 'mm³',
          hints: [
            'dV/dr = 4πr². At r = 5 that is 100π.',
            'Multiply by 0.02: 100π × 0.02 = 2π.',
          ],
          solution: 'dV = 4πr² dr = 4π(25)(0.02) = 2π ≈ 6.28 mm³. The ball’s volume can vary by about 6.3 cubic millimeters.',
        },
      },
      {
        check: {
          ask: 'A pin’s radius is off by 1 percent, and its volume is proportional to r². About how far off is its volume?',
          replies: ['0.5 percent', '1 percent', '2 percent', '3 percent'],
          right: 2,
          why: 'If V ∝ r², then ΔV/V ≈ 2 · Δr/r. A 1 percent error in the radius gives about 2 percent in the volume. For r³, the factor would be 3.',
        },
      },
      { say: 'The rule hiding there is worth keeping. Errors in a squared quantity count double, and in a cubed quantity count triple.' },
      { say: 'Drawings follow standards, such as ISO limits and fits and ASME Y14.5. Inspectors use calipers or micrometers, which have their own accuracy.' },
      {
        say: 'Here is the note Marcus sends. Units on every line, and a question at the end so the machinist can reply.',
        board: {
          title: 'The note to the machinist',
          lines: [
            'Subject: Volume tolerance, 5.00 mm pin',
            'Radius 5.00 ± 0.05 mm (1%)',
            'Volume 3141.6 mm³, varies about ± 62.8 mm³ (± 2%)',
            'Checked: exact extremes are within 0.5 mm³ of that estimate',
            'Is ± 2% in volume acceptable to the customer?',
          ],
        },
      },
      {
        check: {
          ask: 'A caliper accurate to ±0.02 mm reads a pin radius of 5.04 mm. The limit is 5.05. Can Marcus be sure the pin passes?',
          replies: ['Yes, 5.04 is below 5.05', 'No; the true radius could be as large as 5.06', 'Yes, since the tolerance is larger than the error', 'No; a caliper cannot be used'],
          right: 1,
          why: 'With ±0.02, the true radius lies between 5.02 and 5.06. Part of that range is over 5.05, so he cannot be sure. Measurement error eats into the tolerance.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a small error in a measurement turns into an error in a computed quantity.',
          example: 'Multiply the slope of the formula by the size of the measurement error. The slope says how sensitive the result is to the input.',
        },
      },
      { pause: 'Any questions? The derivative as a sensitivity is among the most useful things in this course. Engineers use it daily.' },
    ],
    recap: [
      'Linear approximation: f(a + h) ≈ f(a) + f′(a)h. It is a tangent line used as a stand-in for a small step.',
      'Turn a tolerance into another quantity with ΔV ≈ V′(r)·Δr, then express it as a percent of the whole.',
      'Errors in r² count double and in r³ triple. Check with the exact extremes.',
      'Measurement error eats into a tolerance. State both in the note, with units on every line.',
    ],
    words: [
      { term: 'tolerance', means: 'the allowed variation in a measurement, such as ±0.05 mm' },
      { term: 'linear approximation', means: 'using the tangent line to estimate a function near a point' },
      { term: 'sensitivity', means: 'how much an output changes per unit change in an input; the derivative' },
      { term: 'relative error', means: 'an error as a fraction or percent of the whole quantity' },
      { term: 'caliper', means: 'a hand tool that measures a length to a fraction of a millimeter' },
    ],
    homework: {
      deed: 'Measure a can and report its volume with an honest error bar',
      how: '1. Pick a cylindrical can or jar. Measure its outside diameter and height with a ruler, in millimeters. A ruler reads to about ±0.5 mm, so use that as your error on each. 2. Compute r = d/2 (error ±0.25 mm) and V = πr²h. 3. Compute ΔV from r: 2πrh × 0.25, and from h: πr² × 0.5, and add them. 4. Check with the exact largest and smallest volumes. 5. Write one line: V = ___ ± ___ mm³ (___%).',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math201-12',
    title: 'Case: rates and totals from a spreadsheet of readings',
    minutes: 14,
    goals: [
      'Estimate rates from readings with differences and central differences',
      'Estimate totals from rate readings with trapezoids',
      'Write a short email with a chart, a result and a caveat',
    ],
    steps: [
      {
        say: 'At work you rarely get a formula. You get a table of readings. Calculus still applies: differences stand in for derivatives, sums for integrals.',
        board: {
          title: 'The Case: The Meter Readings',
          lines: [
            'Omar manages an office building; a meter logs kWh hourly',
            'Question: when is use highest? How much in all?',
            'Tools: Excel or Google Sheets, a chart',
            'Idea: the slope of a running total is the rate',
            'Result: a short email with a chart and numbers',
          ],
        },
      },
      { say: 'Omar emails a table: the meter read each hour from 8 a.m. to 2 p.m. When does the building draw the most power, and how much did it use?' },
      {
        say: 'A meter is a running total, so it holds the integral of use. Its slope is the rate of use. Here are the readings and the differences.',
        board: {
          title: 'The data',
          lines: [
            'Hour t:       0     1     2     3     4     5     6',
            'Meter, kWh: 1000  1002  1005  1009  1012  1014  1015',
            'In C3: =B3−B2 gives the kWh used in that hour',
            'Since Δt = 1 hour, each difference is an average kW',
            'Rates: 2, 3, 4, 3, 2, 1 kW',
          ],
        },
      },
      { say: 'A table of readings has a limit: between two readings you see nothing. Estimates from it are only as fine as the spacing of the readings.' },
      { say: 'A kilowatt is a power, a rate. A kilowatt hour is an energy, an amount. Mixing them up is the most common error in any review of an electric bill.' },
      {
        say: 'Now the pieces fit together. The peak rate is the largest difference. The total is the sum of rates times the hour. It must match the meter.',
        board: {
          title: 'Slope and area together',
          lines: [
            'Peak: 4 kW, between hour 2 and hour 3 (10 to 11 a.m.)',
            'Total: (2+3+4+3+2+1) × 1 h = 15 kWh',
            'Meter: 1015 − 1000 = 15 kWh, so it matches',
            'Average: 15 kWh / 6 h = 2.5 kW',
            'Slope up gives rate; area under rate gives total',
          ],
        },
      },
      { say: 'For the rate at one hour, not over an hour, use a central difference: the reading after minus the reading before, over the two hours between.' },
      {
        solve: {
          title: 'A central difference',
          prompt: 'Using the meter at hour 3 (1009 kWh) and hour 5 (1014 kWh), estimate the rate at hour 4 by a central difference, in kW.',
          answer: 2.5,
          unit: 'kW',
          hints: [
            'Reading after minus reading before: 1014 − 1009.',
            'Divide by the two hours between: 5 / 2.',
          ],
          solution: '(1014 − 1009)/(5 − 3) = 5/2 = 2.5 kW. It sits between the hour’s own rates of 3 and 2.',
        },
      },
      { say: 'The other direction: Omar has a power log, kW each hour. To get energy, add trapezoids: the two readings averaged, times the width.' },
      {
        say: 'In a sheet that is the SUM of all readings minus half of the first and last. Try the arithmetic once by hand first.',
        board: {
          title: 'Trapezoids from rate readings',
          lines: [
            'kW at hours 0, 1, 2, 3: 1, 3, 4, 2',
            'Hour 0 to 1: (1 + 3)/2 × 1 = 2 kWh',
            'Hour 1 to 2: (3 + 4)/2 × 1 = 3.5 kWh',
            'Hour 2 to 3: (4 + 2)/2 × 1 = 3 kWh',
            'Total 8.5 kWh. Sheet: SUM − half of the two ends',
          ],
        },
      },
      {
        solve: {
          title: 'Trapezoids on a power log',
          prompt: 'A power log reads 2, 5, 6 and 3 kW at hours 0, 1, 2 and 3. Estimate the energy used from hour 0 to hour 3 with trapezoids, in kWh.',
          answer: 13.5,
          unit: 'kWh',
          hints: [
            'Average each neighboring pair, then add: (2+5)/2, (5+6)/2, (6+3)/2.',
            '3.5 + 5.5 + 4.5.',
          ],
          solution: '(2+5)/2 = 3.5, (5+6)/2 = 5.5, (6+3)/2 = 4.5. The total is 13.5 kWh.',
        },
      },
      {
        check: {
          ask: 'A meter reads 4,200 kWh at 9 a.m. and 4,236 kWh at 3 p.m. What was the average power?',
          replies: ['36 kW', '6 kWh', '6 kW', '216 kW'],
          right: 2,
          why: 'The building used 36 kWh in 6 hours, so the average power is 36/6 = 6 kW. The 6 kWh answer has the wrong unit, since kWh is energy.',
        },
      },
      { say: 'On charts: plot the running total as a line and the hourly rate as bars. Label axes with units. A chart that misleads is a mistake, not a style.' },
      { say: 'Know what hourly readings hide. A spike inside one hour is averaged away. For the real peak demand, Omar needs readings every fifteen minutes.' },
      {
        say: 'Here is the email. Result first, then the numbers, then the caveat, then the next step.',
        board: {
          title: 'The email to Omar',
          lines: [
            'Subject: Building electricity use, 8 a.m. to 2 p.m.',
            'Peak: about 4 kW, between 10 and 11 a.m.',
            'Total: 15 kWh in six hours; average 2.5 kW',
            'Caveat: hourly readings hide short spikes',
            'Next: 15-minute readings would show the real peak',
          ],
        },
      },
      {
        check: {
          ask: 'Hourly readings show an average of 3 kW for one hour. Which statement is safe?',
          replies: ['Power never went above 3 kW in that hour', 'The average power in that hour was 3 kW', 'The peak power in that hour was 3 kW', 'Power stayed at exactly 3 kW all hour'],
          right: 1,
          why: 'An hourly difference tells you only the average. Power could have spiked and dipped inside the hour and still averaged 3 kW. The other three go beyond what the data show.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how differences in a table stand in for a derivative, and how sums stand in for an integral.',
          example: 'A difference of readings over the time between them is a rate. Adding rate times time over many steps gives the total, like the meter reading.',
        },
      },
      { pause: 'Any questions? Next unit you carry a project of your own through four sittings. Start thinking about something you could measure.' },
    ],
    recap: [
      'Differences of readings over the time between them estimate derivatives. A central difference estimates the rate at a point.',
      'Sums of rate times time, or trapezoids, estimate integrals. A running total’s change must match them.',
      'Keep kW (power) and kWh (energy) apart, and put units on every number.',
      'Say what hourly data hide, and report the result first, with a caveat and a next step.',
    ],
    words: [
      { term: 'cumulative reading', means: 'a running total, like an odometer or a utility meter' },
      { term: 'central difference', means: 'the change between the readings before and after a point, over the time between them' },
      { term: 'kilowatt', means: 'a unit of power, a rate of using energy' },
      { term: 'kilowatt hour', means: 'a unit of energy: one kilowatt used for one hour' },
      { term: 'peak demand', means: 'the highest rate of use over a period' },
    ],
    homework: {
      deed: 'Collect readings of something that adds up and find its rate',
      how: '1. Choose a running total you can read safely: your electric or water meter (read-only, never open anything), the odometer on a trip where you are a passenger, or the steps counter on your phone. 2. Write down at least seven readings at equal times. 3. In a spreadsheet, compute the differences, the peak rate, the total and the average. 4. Make a chart with labeled axes. 5. Write a three-sentence email with a result and a caveat.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math201-13',
    title: 'Plan your project: a rate report from your own readings',
    minutes: 12,
    goals: [
      'Choose a real quantity to measure and write three questions about it',
      'Plan how many readings, how often and in what units',
      'Guess the answer first so the data cannot quietly steer you',
    ],
    steps: [
      {
        say: 'Unit four is one project in four lessons. You will measure something real, find its rates and totals, check your work, and finish a report.',
        board: {
          title: 'Your Project: A Rate Report',
          lines: [
            'One real project, four lessons, yours to keep',
            'A quantity that changes: you measure it and model it',
            'Questions: how fast, when fastest, how much in all',
            'Deliverable: a one-page report with a chart',
            'Today: plan it',
          ],
        },
      },
      { say: 'A rate report is what analysts, technicians and engineers hand a manager. The only difference is that the thing you measure here is your own.' },
      {
        say: 'Choose one quantity. It must change over time, be readable at least eight times, and be safe to measure.',
        board: {
          title: 'Choose your quantity',
          lines: [
            'Cooling mug: tap-hot water, a thermometer, every 5 min',
            'Phone battery: percent every 30 min through a normal day',
            'Steps: your phone’s running count, every hour',
            'Needs: it changes, 8+ readings, nothing risky',
            'Never boiling water; a stable table; nothing opened',
          ],
        },
      },
      {
        say: 'A good report asks three questions. Write them before you measure, so the answers cannot reshape them.',
        board: {
          title: 'Three questions and a forecast',
          lines: [
            'How fast is it changing right now?',
            'When is it changing fastest?',
            'How much did it change in all?',
            'Forecast: when will it reach a chosen value?',
          ],
        },
      },
      { say: 'Then make a guess. Will the mug cool fastest at the start or the end? Write it down. Being wrong is information, if you wrote it first.' },
      { say: 'Decide the spacing. Too wide and you miss the action. Too narrow and instrument wobble swamps the change. Aim for a clear change between readings.' },
      {
        say: 'Here is the whole plan in five lines. If you cannot fill one in, that is the line to think about today.',
        board: {
          title: 'The plan, in five lines',
          lines: [
            'Quantity and its units',
            'Questions: how fast, when fastest, how much, a forecast',
            'Readings: how many, how often, how recorded',
            'Tools: a spreadsheet, a thermometer or phone, a timer',
            'Done means: a one-page report with a chart',
          ],
        },
      },
      {
        solve: {
          title: 'How many readings?',
          prompt: 'You will log a mug’s temperature every 5 minutes for 30 minutes, with a reading at time 0 as well. How many readings is that?',
          answer: 7,
          hints: [
            'Readings fall at 0, 5, 10 and so on up to 30.',
            'Count the readings, not the gaps. Six gaps need seven readings.',
          ],
          solution: 'Readings at 0, 5, 10, 15, 20, 25 and 30 minutes make 7. There are 6 intervals between them, so 7 readings give 6 rates.',
        },
      },
      { say: 'Notice that readings and intervals differ by one, like posts and sections of a fence. Your table will always have one more reading than rate.' },
      {
        check: {
          ask: 'A mug cools from 70 °C to near room temperature over 30 minutes. Which reading schedule is best?',
          replies: ['Once, at the end', 'Every 2 hours', 'Every 5 minutes', 'Every 5 seconds'],
          right: 2,
          why: 'Every 5 minutes shows a clear change between readings and gives seven points for a curve. Every 5 seconds drowns the change in thermometer wobble, and once at the end gives no rate at all.',
        },
      },
      { say: 'Choose something you will actually do. A small project finished beats a grand one abandoned, and four short sittings are plenty.' },
      { say: 'Write units at the top of every column. Minutes and degrees Celsius, or hours and percent. A number without a unit is a guess.' },
      {
        solve: {
          title: 'A first forecast',
          prompt: 'A phone battery falls from 100% to 82% in 3 hours, a rate of 6% an hour. At that rate, how many more hours until it reaches 20%?',
          answer: 10.3,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            'It has to fall from 82% to 20%, which is 62 percentage points.',
            '62 divided by 6.',
          ],
          solution: '82 − 20 = 62 points. At 6% an hour that takes 62/6 ≈ 10.3 hours, if use stays the same.',
        },
      },
      { say: 'That rough number is a forecast. Later you will test it against your readings, so keep the "if use stays the same" in mind.' },
      {
        check: {
          ask: 'Why write down your guess before you measure anything?',
          replies: ['It makes the chart look better', 'Every report is required to have one', 'So you can edit it to match the data', 'So the data cannot quietly steer your question'],
          right: 3,
          why: 'If you guess after seeing the numbers, you will guess what they say. A guess written first lets you notice surprise, and surprise is where you learn something.',
        },
      },
      { say: 'Stay safe. Tap-hot water only, a stable table, nothing near an edge. Read a meter without opening anything. No project is worth a burn or a shock.' },
      {
        note: {
          prompt: 'Write your project: the quantity and its units, your three questions, and your guess.',
          example: 'Quantity: my mug’s temperature in °C every 5 minutes. Questions: how fast, when fastest, how much, and when it hits 40 °C. Guess: fastest at the start.',
        },
      },
      { pause: 'Any questions? If you cannot decide, pick the mug: it is cheap, quick, and has the nicest curve to study.' },
    ],
    recap: [
      'Choose a quantity that changes over time, can be read at least eight times, and is safe to measure.',
      'Write three questions first: how fast, when fastest, and how much in all. Add a forecast.',
      'Plan the spacing and the units. N readings give N − 1 rates.',
      'Write your guess before you measure, so the data cannot steer the question.',
    ],
    words: [
      { term: 'reading', means: 'one measured value, written with its time and its units' },
      { term: 'interval', means: 'the stretch of time between two neighboring readings' },
      { term: 'forecast', means: 'a prediction of a later value from the rate so far' },
      { term: 'hypothesis', means: 'a guess about what you will find, written before measuring' },
    ],
    homework: {
      deed: 'Plan your rate report project and set up its spreadsheet',
      how: '1. Pick your quantity: a cooling mug, your phone battery, or your steps. 2. Write your three questions and one forecast question. 3. Write your guess about when the rate is largest. 4. Decide how many readings and how often. 5. Open a spreadsheet and make columns for time, reading, change and rate, with units in each header. Save it with a clear name. This is project step one.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math201-14',
    title: 'Do it: collect readings and find rates and totals',
    minutes: 13,
    goals: [
      'Build a table of readings, changes and rates in a spreadsheet',
      'Estimate the rate at a reading time with a central difference',
      'Check your table by summing the changes against last minus first',
    ],
    steps: [
      {
        say: 'Today the project gets real. You turn raw readings into rates and totals. Take your readings first if you have not; the data are yours.',
        board: {
          title: 'Do It: From Readings to Rates',
          lines: [
            'Table: time, reading, change, rate per minute',
            'Peak rate: where the change is largest',
            'Total change: add the changes',
            'It must equal last reading minus first',
            'A worked example shows the method',
          ],
        },
      },
      {
        say: 'A worked example: a mug starting at 70 °C in a 20 °C room. Yours will start cooler, from hot tap water. Each change subtracts neighboring readings.',
        board: {
          title: 'Worked example: a cooling mug',
          lines: [
            'Minutes:  0   5    10   15  20   25   30',
            'Temp °C: 70  59   50.5  44  39  35.5  33',
            'Change: −11, −8.5, −6.5, −5, −3.5, −2.5',
            'Rate (÷ 5 min): −2.2, −1.7, −1.3, −1.0, −0.7, −0.5 °C/min',
            'Fastest cooling is in the first five minutes',
          ],
        },
      },
      { say: 'The rate column is your estimated derivative. Each rate belongs to the middle of its interval: the first 2.2 is the rate at minute 2.5.' },
      {
        solve: {
          title: 'A rate from the table',
          prompt: 'Using the mug’s readings, 50.5 °C at 10 minutes and 44 °C at 15 minutes, how fast was it cooling over that interval, in °C per minute? Give it as a positive number.',
          answer: 1.3,
          unit: '°C per minute',
          hints: [
            'The change is 44 − 50.5 = −6.5 °C.',
            'Divide by the 5 minutes between the readings.',
          ],
          solution: '(44 − 50.5)/5 = −6.5/5 = −1.3 °C per minute. It was cooling at 1.3 °C per minute.',
        },
      },
      { say: 'To put a rate at a reading time, use a central difference as in the meter case: the reading after minus the reading before, over twice the spacing.' },
      {
        solve: {
          title: 'A rate at a reading',
          prompt: 'Estimate the cooling rate at the 15-minute reading by a central difference, using 50.5 °C at 10 minutes and 39 °C at 20 minutes. Give it as a positive number, in °C per minute.',
          answer: 1.15,
          tolerance: 0.01,
          unit: '°C per minute',
          hints: [
            'Reading after minus reading before: 39 − 50.5 = −11.5.',
            'Divide by the 10 minutes between them.',
          ],
          solution: '(39 − 50.5)/(20 − 10) = −11.5/10 = −1.15 °C per minute. It sits between the two neighboring interval rates, 1.3 and 1.0.',
        },
      },
      {
        check: {
          ask: 'Which interval of the example shows the fastest cooling?',
          replies: ['0 to 5 minutes', '10 to 15 minutes', '25 to 30 minutes', 'They are all about equal'],
          right: 0,
          why: 'The first change is −11 °C in 5 minutes, which is 2.2 °C per minute, the largest of the six. A hot mug loses heat fastest when it is farthest above the room.',
        },
      },
      {
        say: 'Now the total. The changes add up to the last reading minus the first. Check it on the example.',
        board: {
          title: 'The total, two ways',
          lines: [
            'Sum of changes: −11 − 8.5 − 6.5 − 5 − 3.5 − 2.5 = −37',
            'Last minus first: 33 − 70 = −37',
            'Same number, so the table is consistent',
            'Average rate: −37 / 30 min ≈ −1.23 °C/min',
          ],
        },
      },
      { say: 'That match is the Fundamental Theorem in a spreadsheet, and it is a check on your own arithmetic. If it fails, a number was mistyped.' },
      {
        say: 'Here is how the table looks in a sheet, with the formulas that make it work. Type them once, then fill down.',
        board: {
          title: 'Your table, in a spreadsheet',
          lines: [
            'A: minutes   B: reading (units in the header)',
            'C3: =B3−B2 (change)    D3: =C3/(A3−A2) (rate)',
            'E3: =(B4−B2)/(A4−A2) (central rate)',
            'Check: =SUM(C3:C8) should equal =B8−B2',
            'Make two charts: reading vs time, rate vs time',
          ],
        },
      },
      { say: 'Before you chart, scan the rate column for a sign change or a sudden jump. Those are the places a reader will ask about, so know the answer.' },
      { say: 'The first chart tells the story of the quantity. The second shows where it moves fastest. Label both axes, with units.' },
      {
        check: {
          ask: 'Your changes sum to −36 but the last reading minus the first is −37. What do you do?',
          replies: ['Round it; one off is fine', 'Look for a mistyped reading or difference', 'Change the last reading to fit', 'Delete the first row'],
          right: 1,
          why: 'The two must match exactly, because the changes are built from the same readings. A gap means a typing slip or a wrong formula. Find it instead of forcing the numbers.',
        },
      },
      { say: 'Collect honestly. Write each reading as you see it, even if it looks odd. Note anything unusual, like a bumped thermometer. Smooth nothing.' },
      { say: 'If you chose the battery or steps, the same table works. Only the units change: percent per hour, or steps per hour, in place of degrees per minute.' },
      { say: 'Save the file with the date and project name. You will open it again in the next lesson to check it and to try to improve it.' },
      {
        note: {
          prompt: 'In your own words: what the rate column tells you, what the total change tells you, and how they connect.',
          example: 'The rate column shows how fast it changes in each interval. Adding the changes gives the total, which must equal last minus first. That is the Fundamental Theorem in a table.',
        },
      },
      { pause: 'Any questions? If your readings look strange, bring them. A strange table is usually where the most interesting thing is.' },
    ],
    recap: [
      'A table of readings gives changes by subtraction and rates by dividing by the time between readings.',
      'A central difference estimates the rate at a reading itself.',
      'The changes must add up to last minus first. If they do not, there is a slip to find.',
      'Chart the readings and the rates, label the axes with units, and keep the data as you measured them.',
    ],
    words: [
      { term: 'difference column', means: 'a column of changes between neighboring readings' },
      { term: 'rate column', means: 'the changes divided by the time between readings, in units per time' },
      { term: 'central difference', means: 'the change across two intervals centered on a reading, over their length' },
      { term: 'fill down', means: 'copying a formula down a column in a spreadsheet' },
      { term: 'raw data', means: 'readings kept exactly as they were measured' },
    ],
    homework: {
      deed: 'Collect your readings and build the table with rates and a check',
      how: '1. Take your readings: at least eight, equally spaced, written with units as you see them. Use hot tap water for the mug (it can already scald, so carry it carefully), never boiling or kettle water, and keep the mug on a stable table. 2. Put them in your spreadsheet. 3. Add the change, rate and central-rate columns. 4. Check that SUM of changes equals last minus first. 5. Make two charts with labeled axes. 6. Note the largest rate and when it happened. This is project step two.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math201-15',
    title: 'Check and improve: units, error and a simple model',
    minutes: 13,
    goals: [
      'Run four checks on your table: units, sum, sense and spread',
      'Say how a measurement error limits a rate',
      'Test whether a simple pattern fits and improve one thing at a time',
    ],
    steps: [
      {
        say: 'Now you are your own reviewer. Look at your table the way a skeptical manager would, and find whatever would make you doubt it.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Four checks: units, sum, sense, spread',
            'How measurement error limits a rate',
            'A simple model, if the data suggest one',
            'Improve one thing at a time, then re-measure',
            'Say what you trust and why',
          ],
        },
      },
      {
        say: 'Four checks, quick and cheap. The fourth one, the spread, is the one beginners skip and managers ask about.',
        board: {
          title: 'Four checks',
          lines: [
            'Units: every number has one; rates say "per" time',
            'Sum: the changes add up to last minus first',
            'Sense: signs and sizes make physical sense',
            'Spread: read the same thing twice; how far apart?',
            'A ±1 °C thermometer cannot show a 0.3 °C change',
          ],
        },
      },
      { say: 'Do the checks in order, and stop at the first one that fails. A units slip makes everything after it pointless to examine.' },
      { say: 'The spread is your measurement error. Read the thermometer twice, or the same line of the ruler. No rate you compute can be more precise than that.' },
      {
        solve: {
          title: 'An error on a difference',
          prompt: 'Each thermometer reading may be off by ±0.5 °C, so a difference of two readings may be off by up to ±1.0 °C. A difference of 2.0 °C is measured. By what percent of itself could it be off?',
          answer: 50,
          unit: 'percent',
          hints: [
            'The possible error is 1.0 °C, and the measured difference is 2.0 °C.',
            '1.0 divided by 2.0, as a percent.',
          ],
          solution: '1.0/2.0 = 0.5, which is 50 percent. Small differences between readings are fragile: the late, small rates of a table are the least certain.',
        },
      },
      { say: 'If the data follow a pattern, a simple model helps you check and predict. For the mug, the rate seems to depend on how far it is above the room.' },
      {
        say: 'Test that by dividing each rate by the average temperature gap above the 20 °C room. If the ratio is steady, the pattern holds.',
        board: {
          title: 'Does a pattern fit? The mug',
          lines: [
            '0 to 5 min: rate 2.2, gap 44.5, ratio 0.049',
            '5 to 10 min: rate 1.7, gap 34.75, ratio 0.049',
            '10 to 15 min: 1.3 over 27.25, ratio 0.048',
            '15 to 20 min: 1.0 over 21.5, ratio 0.047',
            'Nearly steady near 0.05; the late ratios sag to 0.04, 0.035',
          ],
        },
      },
      {
        solve: {
          title: 'A ratio from the table',
          prompt: 'For the 5 to 10 minute interval the rate is 1.7 °C per minute, the average temperature is 54.75 °C, and the room is 20 °C. What is the rate divided by the gap above the room?',
          answer: 0.049,
          tolerance: 0.001,
          hints: [
            'The gap is 54.75 − 20 = 34.75 °C.',
            '1.7 divided by 34.75.',
          ],
          solution: 'The gap is 34.75 and 1.7/34.75 ≈ 0.0489, about 0.049 per minute.',
        },
      },
      { say: 'A steady ratio near 0.05 suggests the model T = 20 + 50e^(−0.05t). You test a model against a reading you did not use to fit it.' },
      {
        solve: {
          title: 'Test the model',
          prompt: 'The model is T = 20 + 50e^(−0.05t) degrees Celsius, with t in minutes. What temperature does it predict at t = 25 minutes? (The measured reading was 35.5.)',
          answer: 34.3,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            'Put in t = 25: the exponent is −0.05 × 25 = −1.25.',
            'e^(−1.25) ≈ 0.2865. So T ≈ 20 + 50 × 0.2865.',
          ],
          solution: 'e^(−1.25) ≈ 0.2865, so T ≈ 20 + 14.3 = 34.3 °C. The reading was 35.5, which is 1.2 °C higher: close, but not exact.',
        },
      },
      {
        check: {
          ask: 'The model predicts 34.3 °C at 25 minutes but the reading is 35.5 °C. What is the honest thing to write?',
          replies: ['The model is perfect', 'The model is 1.2 °C off, close to the thermometer’s possible error; report the gap', 'The reading must be wrong, so delete it', 'The model is useless and should be thrown away'],
          right: 1,
          why: 'A gap close to your instrument’s possible error does not condemn the model, and it does not prove it either. Report the gap, say how it compares with the error, and leave the judgment to the reader.',
        },
      },
      {
        say: 'Improving means changing one thing at a time, so you know what mattered. Pick the change that attacks your biggest doubt.',
        board: {
          title: 'One change at a time',
          lines: [
            'Closer readings early, where it moves fast',
            'A second run, to measure the scatter',
            'A lid or a shelter, to cut drafts',
            'Same time of day, same spot, same method',
          ],
        },
      },
      { say: 'Models can mislead too. With only seven points, many curves fit. A model earns trust by predicting a reading it has not seen.' },
      { say: 'Keep the original file and save a copy for each change. If a change makes things worse, you can go back.' },
      {
        check: {
          ask: 'A second run gives a first-interval rate 0.3 °C per minute different from run one. What does this tell you?',
          replies: ['Run two is correct and run one is wrong', 'Rates cannot be measured', 'The room changed temperature', 'Your repeat scatter is at least that big, so quote rates to about that precision'],
          right: 3,
          why: 'Two honest runs disagreeing by 0.3 is your measurement scatter. A rate quoted more finely than that, like 2.213, claims more than your method can know.',
        },
      },
      { say: 'Whichever quantity you chose, the habit is the same: check before you claim. Managers forgive a limit that was stated and never a hidden one.' },
      { say: 'Write what you trust and what you do not: early rates solid, late rates within thermometer noise. That sentence makes a report credible.' },
      {
        note: {
          prompt: 'In your own words: what you trust in your own data, what you do not, and one improvement you will make.',
          example: 'I trust the big early rates and the total change. I do not trust the small late rates, which are near my thermometer error. I will read every 2 minutes at the start.',
        },
      },
      { pause: 'Any questions? Whatever your quantity, the checks are the same. If your data do not fit the mug’s pattern, that is a result too.' },
    ],
    recap: [
      'Check your table four ways: units, the sum of changes, physical sense, and the spread of repeated readings.',
      'A rate cannot be more precise than the measurement error. Small differences are the most fragile.',
      'To test a pattern, divide the rate by what it might depend on and see whether the ratio is steady.',
      'Improve one thing at a time, keep copies, and write what you trust and what you do not.',
    ],
    words: [
      { term: 'spread', means: 'how far repeated readings of the same thing differ' },
      { term: 'measurement error', means: 'the amount a reading may differ from the true value' },
      { term: 'model', means: 'a formula that stands in for the data and lets you predict' },
      { term: 'ratio test', means: 'dividing a rate by what it may depend on to see if the result stays steady' },
      { term: 'precision', means: 'how finely a result can honestly be quoted' },
    ],
    homework: {
      deed: 'Review your project data, test one pattern and improve one thing',
      how: '1. Check your units, the sum of changes, the signs and one repeated reading for spread. 2. Decide whether a simple pattern fits: a steady rate, or a rate that depends on something, like the gap above the room. Divide the rate by that quantity and see if the ratio is steady. 3. Make one improvement, such as closer readings, and take at least four new readings. 4. Write three sentences: what you trust, what you do not, and what you changed. This is project step three.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math201-16',
    title: 'Finish and show it: the report, the résumé line, what next',
    minutes: 13,
    goals: [
      'Write a one-page rate report that leads with the result',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Name what to learn after Calculus I',
    ],
    steps: [
      {
        say: 'You have data, rates, totals and checks. Now you make it something another person can read in two minutes, and something you can show.',
        board: {
          title: 'Finish and Show It',
          lines: [
            'The report: answer first, then the evidence',
            'The résumé line: a verb, a number, a tool',
            'The portfolio: report, sheet, next steps',
            'The interview story: situation, action, result',
            'Then: what to learn next',
          ],
        },
      },
      {
        say: 'The report fits one page. Lead with the result, because a reader gives you about a minute, and the rest is for the reader who wants to check you.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title: a plain sentence stating the result',
            'Question, and what you measured, with units',
            'Chart: readings, with labeled axes',
            'Results: peak rate, total change, one forecast',
            'Limits: your error size and what you did not test',
          ],
        },
      },
      { say: 'Include one forecast and how far you trust it: at 6 percent an hour, a battery at 82 percent reaches 20 in ten hours, if use stays the same.' },
      {
        solve: {
          title: 'A headline number',
          prompt: 'Your report says a mug cooled from 70 °C to 33 °C in 30 minutes. What is the average rate of cooling over the whole time, in °C per minute? Give it as a positive number.',
          answer: 1.23,
          tolerance: 0.01,
          unit: '°C per minute',
          hints: [
            'The total change is 70 − 33 = 37 °C.',
            'Divide by the 30 minutes.',
          ],
          solution: '37 °C over 30 minutes is 37/30 ≈ 1.23 °C per minute. It is the average of the six interval rates.',
        },
      },
      { say: 'Read your report aloud once before you show anyone. A sentence that is awkward to say is awkward to read, and you will hear it at once.' },
      { say: 'Now the résumé. A project line has three parts: a strong verb, one number, and the tool you used. Keep it true: only what your data show.' },
      {
        say: 'Here is a template you can fill in with your own numbers. Start with the verb, never with "I", and keep it to a line or two.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: measured, modeled, estimated',
            'Add one number: a peak rate, a total, an error',
            'Name the tool: spreadsheet, calculus',
            'Template: Measured ___ every ___ for ___, found a',
            'peak rate of ___, and checked it with a spreadsheet model.',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project, one or two sentences of 18 to 45 words. Start with a verb, include at least one number, and name your tool. Do not start with "I".',
          starter: 'Did a calculus project about rates.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool (spreadsheet, Sheets, Excel or calculus)', uses: 'spreadsheet|sheets|excel|calculus', flags: 'i' },
            { name: 'Does not start with "I" or "My"', lacks: '^\\s*(I|My)\\b' },
          ],
          hints: [
            'Start with a verb such as Measured, Modeled or Estimated, and put a real number in.',
            'Say what you measured, how often, what you found, and which tool you used to check it.',
          ],
          solution: 'Measured a cooling mug every five minutes for half an hour, found a peak rate of 2.2 °C per minute, and checked the result with a spreadsheet model.',
          after: 'That line says what you did, how much, and with what. An employer can picture it in a few seconds.',
        },
      },
      { say: 'A portfolio piece is the report, your sheet with its formulas showing, and a line on what you would do next. Save a PDF; name files plainly.' },
      { say: 'Before you share a screenshot, look for what is in it that is not yours to share: notifications, phone numbers, addresses. Crop or cover them.' },
      {
        check: {
          ask: 'Which set belongs in a portfolio piece for this project?',
          replies: ['The finished report, the sheet with formulas shown, and a note on next steps', 'Only the chart', 'Phone screenshots with notifications and numbers showing', 'Only the final answer'],
          right: 0,
          why: 'A reviewer wants the result, a way to check it, and a sign of what you would do next. A chart alone cannot be checked, and screenshots with private details should never go in.',
        },
      },
      { say: 'An interviewer may say: tell me about a time you used math. Answer in thirty seconds: the situation, what you did, what you found.' },
      {
        say: 'Here is a story from the mug project. Swap in your own project and your own numbers, and keep it to one number.',
        board: {
          title: 'A thirty-second story',
          lines: [
            'Situation: I wanted to know how fast my tea cooled',
            'Action: logged it every 5 min; found rates in a sheet',
            'Result: fastest first, 2.2 °C/min; 5% of the gap a minute',
            'Lesson: small errors matter, so I repeated a reading',
            'Use your own numbers; never claim more than you did',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest opening for your interview story?',
          replies: ['Calculus is the study of change.', 'I got an A in a calculus class.', 'I wanted to know how fast my tea cooled, so I logged it and measured the rate.', 'It was hard, but I finished.'],
          right: 2,
          why: 'A story starts with a real situation and an action. The others state a fact, a grade or a feeling, and an interviewer learns little from them about what you can do.',
        },
      },
      { say: 'What next? Calculus II, MATH 202, goes deeper into integrals and series. Differential Equations, MATH 301, solves rate patterns like your mug’s.' },
      { say: 'Linear Algebra, MATH 204, is the tool behind data and graphics. Statistics, MATH 103, handles measurement error properly.' },
      {
        explain: {
          ask: 'Explain your project to a friend in three sentences: what you measured, what you found, and how far you trust it.',
          look: ['rate', 'total', 'error'],
          model: 'I measured how my mug cooled every five minutes. It cooled fastest at the start, about 2.2 degrees a minute, and lost 37 degrees in all. I trust the early rates, but small late rates are within my thermometer’s error.',
        },
      },
      { pause: 'Any questions? Your project is yours to keep. Tell the story to one real person this week; it sticks when you say it aloud.' },
    ],
    recap: [
      'A one-page report leads with the result, then shows the question, the chart, the results and the limits.',
      'A résumé line has a verb, a number and a tool, and says only what your data show.',
      'A portfolio piece is the report, the sheet with its formulas and a next step, without private details.',
      'An interview story has a situation, an action and a result, in thirty seconds. Next: Calculus II, Differential Equations, Linear Algebra, Statistics.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'résumé', means: 'a one-page summary of what you have done and can do' },
      { term: 'headline number', means: 'the one figure a reader should remember from a report' },
      { term: 'caveat', means: 'a stated limit on how far a result can be trusted' },
    ],
    homework: {
      deed: 'Finish your report, résumé line and thirty-second story',
      how: '1. Write a one-page report: a result title, your question, a chart with labeled axes, the peak rate, the total change, a forecast, and your limits. 2. Save it as a PDF with your sheet. 3. Write your résumé line with a verb, a number and a tool. 4. Practice your thirty-second story aloud once, or record it on your phone. 5. Show the report to one real person and note their question. This is project step four.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is the limit of (x² − 4)/(x + 2) as x approaches −2?',
    replies: ['0', '4', '−4', 'It does not exist'],
    right: 2,
    why: 'Substituting gives 0/0. Factor: (x − 2)(x + 2)/(x + 2) = x − 2, so the limit is −2 − 2 = −4. A 0/0 means keep working, not that the limit fails.',
  },
  {
    ask: 'What is the limit of (4x³ − x)/(2x³ + 5) as x goes to infinity?',
    replies: ['4', '2', '0', 'It grows without bound'],
    right: 1,
    why: 'Divide the top and bottom by x³: (4 − 1/x²)/(2 + 5/x³). The small terms vanish, leaving 4/2 = 2. Equal top powers give the ratio of the leading coefficients.',
  },
  {
    ask: 'Let f(x) = x² for x < 1, and f(x) = ax + 3 for x ≥ 1. For what a is f continuous at x = 1?',
    replies: ['−2', '2', '0', '4'],
    right: 0,
    why: 'From the left the value heads to 1² = 1. From the right it is a + 3. Continuity needs a + 3 = 1, so a = −2.',
  },
  {
    ask: 'What is the derivative of 5x⁴ − 3x² + 7?',
    replies: ['20x³ − 6x + 7', '5x³ − 3x', '20x⁴ − 6x²', '20x³ − 6x'],
    right: 3,
    why: 'Power rule on each term: 5x⁴ gives 20x³, −3x² gives −6x, and the constant 7 gives 0. A constant never survives differentiation.',
  },
  {
    ask: 'What is the derivative of x³ sin x?',
    replies: ['3x² cos x', '3x² sin x', '3x² sin x + x³ cos x', '3x² cos x + x³ sin x'],
    right: 2,
    why: 'Product rule: (x³)′ sin x + x³ (sin x)′ = 3x² sin x + x³ cos x. The derivative of a product is not the product of the derivatives.',
  },
  {
    ask: 'What is the derivative of sin(x²)?',
    replies: ['cos(x²)', '2x cos(x²)', '2x sin(x²)', 'cos(2x)'],
    right: 1,
    why: 'Chain rule: differentiate the outside, cos(x²), then multiply by the derivative of the inside, 2x. Leaving off the 2x is the usual slip.',
  },
  {
    ask: 'What is the slope of the tangent line to y = √x at x = 4?',
    replies: ['1/2', '1/8', '4', '1/4'],
    right: 3,
    why: 'y = x^(1/2), so y′ = 1/(2√x). At x = 4 that is 1/(2 · 2) = 1/4. Forgetting the 2 in the denominator gives 1/2.',
  },
  {
    ask: 'A rectangle has a perimeter of 40. What is the largest area it can have?',
    replies: ['100', '80', '96', '120'],
    right: 0,
    why: 'Sides x and 20 − x give A = x(20 − x) = 20x − x². A′ = 20 − 2x = 0 at x = 10, a square of 10 by 10. The area is 100, and A″ = −2 confirms a maximum.',
  },
  {
    ask: 'The side s of a square grows at 3 cm/s. When s = 10 cm, how fast is the area growing?',
    replies: ['30 cm²/s', '100 cm²/s', '60 cm²/s', '3 cm²/s'],
    right: 2,
    why: 'A = s², so dA/dt = 2s · ds/dt = 2(10)(3) = 60 cm²/s. Differentiate first, then substitute the numbers.',
  },
  {
    ask: 'What is the integral from 0 to π of sin x dx?',
    replies: ['0', '2', '1', '−2'],
    right: 1,
    why: 'An antiderivative of sin x is −cos x. Then −cos π − (−cos 0) = 1 + 1 = 2. The area under one arch of the sine wave is exactly 2.',
  },
  {
    ask: 'What is the limit of sin(6x)/(3x) as x approaches 0, with x in radians?',
    replies: ['6', '1/2', '2', '3'],
    right: 2,
    why: 'Write sin(6x)/(3x) = 2 · sin(6x)/(6x). As x approaches 0, sin(6x)/(6x) approaches 1, so the limit is 2. In general sin(kx)/(mx) approaches k/m.',
  },
  {
    ask: 'What is the derivative of x² e^(−x)?',
    replies: ['x(2 − x)e^(−x)', '2x e^(−x)', '−2x e^(−x)', 'x²(1 − x)e^(−x)'],
    right: 0,
    why: 'Product rule with a chain inside: 2x e^(−x) + x²(−e^(−x)) = x(2 − x)e^(−x). The second reply forgets the second term, and the third forgets the first.',
  },
  {
    ask: 'A student claims f′(3) = 27 for f(x) = x³. A calculator gives (f(3.001) − f(3))/0.001 = 27.009. What do you conclude?',
    replies: ['The formula is wrong, because 27.009 is not 27', 'The formula passes; the small gap comes from h being 0.001, not zero', 'The formula passes only if h = 0', 'Derivatives cannot be checked numerically'],
    right: 1,
    why: 'A difference quotient with a small h lands close to the true derivative, not exactly on it. 27.009 is very near 27, so the formula 3x² passes. A value far off would signal a slip.',
  },
  {
    ask: 'A balloon’s radius is 2 cm and is growing at 0.5 cm/s. How fast is its volume V = (4/3)πr³ growing?',
    replies: ['2π cm³/s', '4π cm³/s', '16π cm³/s', '8π cm³/s'],
    right: 3,
    why: 'dV/dt = 4πr² · dr/dt = 4π(4)(0.5) = 8π cm³/s. Putting r = 2 in before differentiating would make V a constant and give 0.',
  },
  {
    ask: 'What is the integral from 0 to 1 of 2x e^(x²) dx?',
    replies: ['2(e − 1)', 'e', 'e − 1', '(e − 1)/2'],
    right: 2,
    why: 'Let u = x², so du = 2x dx. The integral becomes the integral of e^u from 0 to 1, which is e − 1. The limits change with u: x from 0 to 1 is u from 0 to 1.',
  },
  {
    ask: 'A cost function is C(q) = 100 + 3q + 0.02q² dollars. What is the marginal cost at q = 50?',
    replies: ['$5 per unit', '$3 per unit', '$6 per unit', '$300 per unit'],
    right: 0,
    why: 'Marginal cost is the derivative: C′(q) = 3 + 0.04q. At q = 50 that is 3 + 2 = $5 per unit. The $300 is the total cost C(50), not the cost of one more unit.',
  },
  {
    ask: 'A stream flows at 30,000 L/h, and the area under a tracer sensor’s curve is 10 µg·h/L. How much tracer passed?',
    replies: ['0.3 µg', '3,000 g', '300 g', '0.3 g'],
    right: 3,
    why: 'Mass = flow × area = 30,000 L/h × 10 µg·h/L = 300,000 µg, and 300,000 µg is 0.3 g. The hours and liters cancel, leaving micrograms, which is a check on the formula.',
  },
  {
    ask: 'A sphere’s volume is proportional to r³. If its radius is measured 1 percent too large, about how far off is the volume?',
    replies: ['About 1%', 'About 3%', 'About 0.3%', 'About 6%'],
    right: 1,
    why: 'For V ∝ r³, ΔV/V ≈ 3 · Δr/r, so a 1 percent error in r gives about 3 percent in V. The power of r is the multiplier on the relative error.',
  },
  {
    ask: 'A building’s meter rises by 48 kWh over 8 hours. What was the average power?',
    replies: ['6 kW', '48 kW', '6 kWh', '384 kW'],
    right: 0,
    why: 'Average power is energy over time: 48 kWh / 8 h = 6 kW. kWh is energy and kW is power, so 6 kWh would be the wrong unit.',
  },
  {
    ask: 'In your table the interval changes sum to −35, but the last reading minus the first is −37. What does the mismatch tell you?',
    replies: ['The thermometer is broken', 'A reading or a difference was mistyped; recheck the table', 'Rates cannot be found from readings', 'The average rate is zero'],
    right: 1,
    why: 'The changes come from the same readings, so they must add to last minus first exactly. A mismatch means a typing slip or a wrong formula somewhere, and you should find it.',
  },
];
