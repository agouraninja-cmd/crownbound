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
];
