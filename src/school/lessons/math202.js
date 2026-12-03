// MATH 202 — Calculus II. Professor Folake Ogunbanjo, the Ivy Room, in the
// Hall of Mathematics & Physics. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math202-1',
    title: 'Techniques of integration',
    minutes: 13,
    goals: [
      'Integrate with a substitution, and change the limits of a definite integral',
      'Use integration by parts, choosing u so the new integral is easier',
      'Split a rational function into partial fractions and integrate it',
    ],
    steps: [
      {
        say: "Welcome to Calculus II. I modeled bridges before I taught, and I used integrals every week. Today you get the tools that make them doable.",
        board: {
          title: 'Techniques of Integration',
          lines: [
            'Substitution: undo the chain rule',
            'By parts: undo the product rule',
            'Partial fractions: split a rational function',
            'Always check: differentiate your answer',
          ],
        },
      },
      { say: 'In Calculus I you integrated powers and a few basics. Most real integrals are not on that list. Each tool today turns one into something that is.' },
      {
        say: 'First, substitution. It undoes the chain rule. Look for a function with its own derivative sitting beside it.',
        board: {
          title: 'Substitution',
          lines: [
            '∫ 2x cos(x²) dx',
            'Let u = x²,  then du = 2x dx',
            '= ∫ cos u du = sin u + C',
            '= sin(x²) + C',
            'Check: d/dx sin(x²) = cos(x²) · 2x  ✓',
          ],
        },
      },
      { say: 'The derivative can be off by a constant. If you see x dx but need 2x dx, write x dx = du/2 and carry the one-half out front.' },
      {
        check: {
          ask: 'Find ∫ x/(x² + 1) dx.',
          replies: ['arctan(x) + C', '½ ln(x² + 1) + C', 'ln(x² + 1) + C', 'x²/2 + C'],
          right: 1,
          why: 'Let u = x² + 1, so du = 2x dx and x dx = du/2. Then ∫ (1/u)(du/2) = ½ ln|u| + C. Dropping the ½ is the common slip; arctan belongs to 1/(1 + x²).',
        },
      },
      {
        say: 'With limits, change them along with the variable. Then you never go back to x.',
        board: {
          title: 'Definite integral by substitution',
          lines: [
            '∫ from 0 to 1 of 2x(x² + 1)³ dx',
            'u = x² + 1.  x = 0 gives u = 1;  x = 1 gives u = 2',
            '= ∫ from 1 to 2 of u³ du',
            '= [u⁴/4] from 1 to 2 = 16/4 − 1/4 = 15/4',
          ],
        },
      },
      { say: 'Second tool: integration by parts. It comes from the product rule. Differentiate u times v, rearrange, and integrate both sides.' },
      {
        say: 'Here is the formula, and one example. Copy both. You will use them all term.',
        board: {
          title: 'Integration by parts',
          lines: [
            '∫ u dv = uv − ∫ v du',
            '∫ x eˣ dx:   u = x,  dv = eˣ dx',
            'so du = dx,  v = eˣ',
            '= x eˣ − ∫ eˣ dx = x eˣ − eˣ + C',
          ],
        },
      },
      { say: 'The art is choosing u. Pick the piece that gets simpler when differentiated. Try, in order: logs, inverse trig, powers of x, trig, exponentials.' },
      {
        say: 'Even ln x works, because you can write it as ln x times 1. Let dv = dx.',
        board: {
          title: 'The integral of ln x',
          lines: [
            'u = ln x,  dv = dx;   du = dx/x,  v = x',
            '∫ ln x dx = x ln x − ∫ x · (1/x) dx',
            '= x ln x − x + C',
            'Check: (ln x + 1) − 1 = ln x  ✓',
          ],
        },
      },
      {
        check: {
          ask: 'Find ∫ x cos x dx.',
          replies: ['x sin x − cos x + C', '(x²/2) sin x + C', 'x sin x + cos x + C', '−x sin x + cos x + C'],
          right: 2,
          why: 'Take u = x, dv = cos x dx, so v = sin x. Then x sin x − ∫ sin x dx = x sin x + cos x + C. Differentiate to confirm: sin x + x cos x − sin x = x cos x.',
        },
      },
      { pause: 'Any questions so far? Choosing u is the part that takes practice, so ask now if the choice still feels like a guess.' },
      {
        say: 'Third tool: partial fractions. A rational function is one polynomial over another. If the bottom factors, you can split it into simple pieces.',
        board: {
          title: 'Partial fractions',
          lines: [
            '1/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2)',
            '1 = A(x + 2) + B(x − 1)',
            'x = 1:  1 = 3A, so A = 1/3',
            'x = −2: 1 = −3B, so B = −1/3',
          ],
        },
      },
      { say: 'Now each piece is easy. ∫1/(x − 1) dx is ln|x − 1|. So the answer is one-third ln|x − 1| minus one-third ln|x + 2|, plus C.' },
      { say: 'If the top has degree equal to or greater than the bottom, divide first. Then split what is left. And always check by differentiating.' },
      {
        check: {
          ask: 'Which tool starts ∫ (3x + 5)/((x + 1)(x + 3)) dx?',
          replies: ['Partial fractions', 'Integration by parts with u = 3x + 5', 'No tool: it is a power rule', 'Substitution u = x + 1 alone'],
          right: 0,
          why: 'It is a rational function whose bottom is already factored, so split it into A/(x + 1) + B/(x + 3). Each piece integrates to a logarithm.',
        },
      },
      {
        solve: {
          title: 'A definite integral by parts',
          prompt: 'Evaluate ∫ from 0 to 2 of x eˣ dx. Give the value as a decimal to two places. (Hint: use the antiderivative you found today.)',
          answer: 8.39,
          tolerance: 0.02,
          hints: [
            'An antiderivative of x eˣ is x eˣ − eˣ. Evaluate it at 2 and at 0.',
            'At 2: 2e² − e² = e². At 0: 0 − 1 = −1. Subtract: e² − (−1).',
          ],
          solution: 'Antiderivative: x eˣ − eˣ. At x = 2: 2e² − e² = e². At x = 0: 0 − 1 = −1. The integral is e² − (−1) = e² + 1 ≈ 7.389 + 1 = 8.39.',
          after: 'That e² + 1 is exact. The decimal is only for checking your work.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you decide between substitution and parts?',
          example: 'If one piece is the derivative of another inside it, substitute. If it is a product of unlike pieces, like x times eˣ, use parts.',
        },
      },
      { say: 'Three tools, one habit: differentiate to check. Next time we use integrals to measure real things, like volumes and work.' },
    ],
    recap: [
      'Substitution undoes the chain rule: let u be the inside function and change the limits with it.',
      'By parts: ∫u dv = uv − ∫v du. Choose u to be the piece that gets simpler when differentiated.',
      'Partial fractions split a rational function into simple pieces, each a logarithm or similar. Divide first if the top is too big.',
    ],
    words: [
      { term: 'substitution', means: 'a change of variable that turns an integral into a simpler one' },
      { term: 'integration by parts', means: 'the rule ∫u dv = uv − ∫v du, from the product rule' },
      { term: 'antiderivative', means: 'a function whose derivative is the one you started with' },
      { term: 'rational function', means: 'one polynomial divided by another' },
      { term: 'partial fractions', means: 'splitting a rational function into a sum of simpler fractions' },
    ],
    homework: {
      deed: 'Work five integrals by hand and check each by differentiating',
      how: 'On paper, find: ∫ x e^(x²) dx, ∫ x sin x dx, ∫ ln x dx, ∫ 1/((x − 2)(x + 3)) dx, and ∫ 2x/(x² + 4) dx. Differentiate each answer to check it. Compare at wolframalpha.com or desmos.com.',
      link: 'https://www.khanacademy.org/math/ap-calculus-bc/bc-integration-new',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math202-2',
    title: 'Areas, volumes and work',
    minutes: 14,
    goals: [
      'Find the area between two curves as top minus bottom',
      'Find a volume by disks, washers or shells',
      'Compute arc length and the work done by a changing force',
    ],
    steps: [
      {
        say: 'Last time you got tools. Now use them. An integral adds up thin slices, and the slices can be anything: strips, disks, even tiny bits of force.',
        board: {
          title: 'Areas, Volumes and Work',
          lines: [
            'Slice it, approximate each slice, add them all up',
            'Area between curves: ∫ (top − bottom) dx',
            'Volume: disks, washers, shells',
            'Arc length and work: the same idea again',
          ],
        },
      },
      {
        say: 'Between two curves, each thin strip has height top minus bottom. Always subtract in that order. The strips add up to the area.',
        board: {
          title: 'Area between y = x and y = x²',
          lines: [
            'They meet where x = x²:  x = 0 and x = 1',
            'On (0, 1) the line is on top:  0.5 > 0.25',
            'Area = ∫ from 0 to 1 of (x − x²) dx',
            '= [x²/2 − x³/3] from 0 to 1 = 1/2 − 1/3 = 1/6',
          ],
        },
      },
      {
        check: {
          ask: 'What is the area between y = 4 and y = x², from x = −2 to x = 2?',
          replies: ['16', '16/3', '32/3', '8/3'],
          right: 2,
          why: 'The line y = 4 is on top. ∫ from −2 to 2 of (4 − x²) dx = [4x − x³/3] = (8 − 8/3) − (−8 + 8/3) = 32/3. Taking only 0 to 2 gives half, 16/3.',
        },
      },
      {
        say: 'Volume works the same way, with slices that are solid. Spin a region about an axis and each slice is a thin disk. Its area is π times radius squared.',
        board: {
          title: 'Volume by disks',
          lines: [
            'V = ∫ π R² dx   (R = distance from the axis)',
            'Spin y = √x, x from 0 to 4, about the x-axis',
            'V = π ∫ from 0 to 4 of (√x)² dx = π ∫ x dx',
            '= π [x²/2] from 0 to 4 = 8π',
          ],
        },
      },
      {
        lab: {
          title: 'Slicing a turned solid',
          at: 0,
          intro: 'Come to the demonstration table. I turned a wooden solid on a lathe, and it comes apart in slices.',
          steps: [
            { do: 'Lift the solid and look at its outline', see: 'It is round, like a nose cone. Its edge is a curve, and the whole thing is that curve spun around a rod through the middle.' },
            { do: 'Slide the first slice off', see: 'It is a flat disk, thin as a coin. Every slice you pull off is a disk, but each has a different radius.' },
            { do: 'Measure the radius of a slice', ask: 'The curve is y = √x. A slice at x = 4 has what radius?', replies: ['4', '2', '16'], right: 1, why: 'The radius is the curve’s height there: √4 = 2. Its area is π(2)² = 4π, and the volume of the thin slice is that times its thickness dx.' },
            { do: 'Stack the disks back up', see: 'The volume is the sum of the slices. When the slices are thin enough, that sum is exactly the integral we wrote on the board.' },
          ],
          record: 'In your own words: why is each slice of the solid a disk, and what does the integral add up?',
          after: 'Slice, measure, add. That is every volume problem in one line.',
        },
      },
      { say: 'If the region does not touch the axis, each slice is a washer: a disk with a hole. Subtract the hole. Outer radius is the farther curve.' },
      { say: 'Between y = x and y = x², spun about the x-axis: V = π∫(x² − x⁴) dx from 0 to 1 = π(1/3 − 1/5) = 2π/15.' },
      { say: 'Square the radii first, then subtract. Squaring the difference is the mistake I see most. A washer is a big disk minus a small one.' },
      {
        say: 'Shells are the third way. Spin about the y-axis, and slice parallel to it. Each slice is a thin cylinder, like the wall of a paper cup.',
        board: {
          title: 'Volume by shells',
          lines: [
            'V = ∫ 2π (radius)(height) dx',
            'Region under y = x², x = 0 to 2, spun about the y-axis',
            'V = 2π ∫ from 0 to 2 of x · x² dx',
            '= 2π [x⁴/4] from 0 to 2 = 8π',
          ],
        },
      },
      { say: 'Washers on this one also give 8π, in y: π ∫ from 0 to 4 of (4 − y) dy. Two methods, same answer. Pick the one with the easier integral.' },
      { pause: 'Any questions? Telling disks, washers and shells apart is a lot to hold. Ask now if it blurs.' },
      {
        solve: {
          title: 'A volume by washers',
          prompt: 'On the board you spun the region between y = x and y = x². Now spin the region between y = 2x and y = x² (they meet at x = 0 and x = 2) about the x-axis. Find V, to one decimal.',
          answer: 13.4,
          tolerance: 0.1,
          hints: [
            'The line is outer: V = π ∫ from 0 to 2 of ((2x)² − (x²)²) dx = π ∫ (4x² − x⁴) dx.',
            'Integrate: [4x³/3 − x⁵/5] from 0 to 2 = 32/3 − 32/5 = 64/15. Multiply by π.',
          ],
          solution: 'The curves meet at x = 0 and x = 2, with y = 2x above. V = π ∫ from 0 to 2 of (4x² − x⁴) dx = π [4x³/3 − x⁵/5] from 0 to 2 = π (32/3 − 32/5) = π (160 − 96)/15 = 64π/15 ≈ 13.4.',
          after: 'Outer radius 2x, inner radius x². Square each, then subtract.',
        },
      },
      {
        say: 'Arc length is the same trick on a curve. A tiny piece is a tiny hypotenuse: its length is √(1 + (dy/dx)²) times dx.',
        board: {
          title: 'Arc length',
          lines: [
            'L = ∫ √(1 + (dy/dx)²) dx',
            'y = (2/3) x^(3/2), from x = 0 to 3',
            'dy/dx = x^(1/2), so 1 + (dy/dx)² = 1 + x',
            'L = ∫ √(1 + x) dx = (2/3)[(1+x)^(3/2)] = (2/3)(8 − 1) = 14/3',
          ],
        },
      },
      { say: 'Textbooks pick that curve so the root disappears. Most arc lengths go to a computer. The setup is what you must know.' },
      {
        say: 'Work is force times distance. If the force changes, slice the distance. A spring pulls back with F = kx, so stretching it takes an integral.',
        board: {
          title: 'Work',
          lines: [
            'Work = ∫ F(x) dx   (force in N, distance in m, work in J)',
            'Spring, k = 200 N/m. Stretch from 0.1 m to 0.3 m',
            'W = ∫ from 0.1 to 0.3 of 200x dx',
            '= 100 x² from 0.1 to 0.3 = 100(0.09 − 0.01) = 8 J',
          ],
        },
      },
      {
        check: {
          ask: 'A spring has k = 100 N/m. What work does it take to stretch it 0.2 m from rest?',
          replies: ['20 J', '4 J', '0.2 J', '2 J'],
          right: 3,
          why: 'W = ∫ 100x dx from 0 to 0.2 = 50(0.2)² = 50(0.04) = 2 J. Using the end force, 20 N, times 0.2 m would give 4 J, which is double: the force grew from zero.',
        },
      },
      { say: 'Check units: newtons times meters is joules. A hanging cable works the same way: each piece’s work is its weight times how far it rises.' },
      {
        solve: {
          title: 'Lifting a cable',
          prompt: 'A 20 m cable hangs straight down and weighs 2 N for each meter. How much work, in joules, to haul all of it up to the top? A piece at depth y must rise y meters: `W = ∫ 2y dy` from 0 to 20.',
          answer: 400,
          unit: 'joules',
          accept: ['400 J'],
          hints: [
            'Each small piece of length dy weighs 2 dy and rises y, so the work is 2y dy.',
            '∫ 2y dy = y². At 20 it is 400; at 0 it is 0.',
          ],
          solution: 'The work for the piece at depth y is 2y dy. W = ∫ from 0 to 20 of 2y dy = [y²] from 0 to 20 = 400 J. Check another way: the cable weighs 40 N and its middle rises 10 m: 40 × 10 = 400 J.',
          after: 'The check by the average distance is a nice one. The middle of the cable rises 10 m.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the one move behind areas, volumes, arc length and work.',
          example: 'Cut it into thin slices, write the size of one slice, and integrate to add them all up.',
        },
      },
      { say: 'Next time we leave the finite behind: infinitely many pieces, added up. That is what a series is.' },
    ],
    recap: [
      'Area between curves is ∫(top − bottom). Volume is ∫ of slice areas: disks π R², washers π(R² − r²), shells 2π(radius)(height).',
      'Arc length is ∫√(1 + (dy/dx)²) dx. Work is ∫ force dx, with a changing force sliced by distance.',
      'Every one of these is the same move: cut into thin slices, write one slice, integrate.',
    ],
    words: [
      { term: 'disk method', means: 'volume by adding up thin circular slices, each of area πR²' },
      { term: 'washer', means: 'a disk with a hole in it; its area is π(outer² − inner²)' },
      { term: 'shell method', means: 'volume by adding up thin cylinders around the axis of spin' },
      { term: 'arc length', means: 'the length of a curve, found by integrating √(1 + (dy/dx)²)' },
      { term: 'work', means: 'force times distance; for a changing force, ∫ F dx' },
      { term: 'Hooke’s law', means: 'a spring pulls back with force F = kx, in proportion to its stretch' },
    ],
    homework: {
      deed: 'Set up and solve one volume and one work problem on paper',
      how: 'Spin the region under y = x² from x = 0 to 2 about the x-axis, and find its volume by disks. Then find the work to stretch a spring with k = 150 N/m from 0 to 0.2 m. Check on Desmos.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math202-3',
    title: 'Sequences and series',
    minutes: 14,
    goals: [
      'Tell a sequence from a series, and sum a geometric series',
      'Know when the terms alone prove divergence, and what a p-series does',
      'Use the ratio test and the alternating series test',
    ],
    steps: [
      {
        say: 'Can you add up infinitely many numbers and get a finite answer? Sometimes. Today you learn how to tell, and it powers your calculator.',
        board: {
          title: 'Sequences and Series',
          lines: [
            'A sequence is a list: a₁, a₂, a₃, …',
            'A series is the sum of that list',
            'Converges: the partial sums settle on a number',
            'Diverges: they do not',
          ],
        },
      },
      { say: 'A sequence is a list, like 1, 1/2, 1/3, … A series adds it up. To add infinitely many, look at partial sums: the first term, the first two, and so on.' },
      {
        say: 'If the partial sums settle toward a number S, the series converges to S. If they run off, or bounce, it diverges. The geometric series is the model.',
        board: {
          title: 'Geometric series',
          lines: [
            'a + ar + ar² + … = a/(1 − r),  if |r| < 1',
            'If |r| ≥ 1 it diverges',
            '1 + 1/2 + 1/4 + … = 1/(1 − 1/2) = 2',
            'Starting at n = 1? The first term goes on top.',
          ],
        },
      },
      { say: 'Why does a geometric series work? Call the sum S. Then S minus rS leaves just a, so S = a/(1 − r). Only valid when r is small enough, below 1 in size.' },
      {
        lab: {
          title: 'Adding up the partial sums',
          at: 1,
          intro: 'Go to the chalk wall. Chidi has written two columns of partial sums there. Watch what each one does.',
          steps: [
            { do: 'Read the first column: 1/2, 1/2 + 1/4, …', see: 'The sums are 0.5, 0.75, 0.875, 0.9375. Each step covers half the gap that is left. They creep toward 1 and never pass it.' },
            { do: 'Read the second column: 1, 1 + 1/2, 1 + 1/2 + 1/3, …', see: 'The sums are 1, 1.5, 1.83, 2.08, … After 10 terms it is 2.93. After 1,000 terms it is only about 7.49, but it keeps climbing.' },
            { do: 'Compare the terms of both columns', ask: 'Both lists of terms head toward 0. What does that prove about convergence?', replies: ['Both series converge', 'Nothing: terms going to 0 is not enough', 'Both series diverge'], right: 1, why: 'The first sum converges and the second, the harmonic series, diverges, though its terms also go to 0. Terms going to 0 is necessary, not sufficient.' },
          ],
          record: 'In your own words: why can a series diverge even if its terms get smaller and smaller?',
          after: 'The harmonic series is the famous warning. It diverges so slowly that you would never guess it from the numbers.',
        },
      },
      { say: 'Chidi is right that slow divergence is sneaky. The harmonic sum needs about 10⁴³ terms to pass 100. But it does pass. It never stops.' },
      {
        say: 'Here is the one-way test. If the terms do not head to 0, the series diverges. It cannot settle if you keep adding chunks of a fixed size.',
        board: {
          title: 'The divergence test, and p-series',
          lines: [
            'If aₙ does not → 0, then Σ aₙ diverges',
            'If aₙ → 0, the test says nothing',
            'p-series: Σ 1/nᵖ converges if p > 1, diverges if p ≤ 1',
            'Σ 1/n diverges;  Σ 1/n² converges',
          ],
        },
      },
      {
        check: {
          ask: 'What can you say about Σ n/(2n + 1), from n = 1 to infinity?',
          replies: ['It converges, since terms shrink', 'It diverges: its terms head to 1/2, not 0', 'It converges to 1/2', 'The test says nothing'],
          right: 1,
          why: 'The terms n/(2n + 1) approach 1/2, not 0. You keep adding about one-half each time, so the sum grows without limit. The divergence test applies.',
        },
      },
      {
        say: 'Most series are not geometric. The ratio test handles the ones with factorials, powers and constants. Compare each term to the one before it.',
        board: {
          title: 'The ratio test',
          lines: [
            'L = limit of |aₙ₊₁ / aₙ| as n → ∞',
            'L < 1: converges      L > 1: diverges',
            'L = 1: the test says nothing',
            'Σ 2ⁿ/n!:  ratio = 2/(n + 1) → 0, converges',
          ],
        },
      },
      { say: 'Try Σ n/2ⁿ. The ratio is (n + 1)/(2n), which heads to 1/2. That is below 1, so it converges. Factorials and powers suit this test.' },
      {
        check: {
          ask: 'The ratio test on Σ 1/n gives L = 1. What do you conclude?',
          replies: ['It converges', 'It diverges', 'The test is inconclusive; use another test', 'It converges to 1'],
          right: 2,
          why: 'L = 1 settles nothing. The series 1/n diverges and 1/n² converges, and both give L = 1. For those, the p-series test is the tool.',
        },
      },
      { pause: 'Any questions? Which test to try first is the real skill, so ask if it is not clear yet.' },
      { say: 'You can also compare, for positive terms. Smaller than a convergent series’ terms: converges too. Bigger than a divergent one’s: diverges.' },
      {
        say: 'One more kind. Alternating series flip sign each term. If the terms shrink to 0 and keep shrinking, the series converges.',
        board: {
          title: 'Alternating series test',
          lines: [
            'Σ (−1)ⁿ⁺¹ bₙ converges if bₙ decreases to 0',
            '1 − 1/2 + 1/3 − 1/4 + … converges (to ln 2)',
            'The error is at most the next term',
            'Absolutely convergent: Σ|aₙ| converges. Conditionally: only Σaₙ.',
          ],
        },
      },
      { say: 'The alternating harmonic series converges. Take away the signs and you get the harmonic series, which diverges. That is conditional convergence.' },
      {
        solve: {
          title: 'The bouncing ball',
          prompt: 'A ball is dropped from 10 ft. Each time it hits the floor it bounces back up to 60% of its last height. How far does it travel in total before it stops, in feet?',
          answer: 40,
          unit: 'feet',
          accept: ['40 ft'],
          hints: [
            'The first drop is 10. After that, each bounce goes up and comes back down: 2 × (6 + 3.6 + …).',
            'Up-and-down distances: 12, 7.2, … ratio 0.6. Sum = 12/(1 − 0.6) = 30. Add the first drop.',
          ],
          solution: 'First drop: 10 ft. Each bounce up and down: 2 × 10 × 0.6ⁿ for n = 1, 2, …. Sum = 12/(1 − 0.6) = 30. Total = 10 + 30 = 40 ft.',
          after: 'Infinitely many bounces, a finite 40 ft. A geometric series, doing real work.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would decide whether a series converges. Name two tests and when you would use each.',
          look: ['ratio', 'factorial', 'geometric', 'p-series', 'terms', 'alternating'],
          model: 'First check if the terms go to 0: if not, it diverges. Geometric series: converges if |r| < 1. Series with factorials or powers: the ratio test. 1/nᵖ: p-series. Alternating: terms must shrink to 0.',
        },
      },
      { say: 'Also, a series can start anywhere. Dropping or adding a few terms at the front changes the sum, but never whether it converges.' },
      { say: 'You now have a toolbox for the infinite. Next, turn a series into a function that stands in for sin, cos and e to the x.' },
    ],
    recap: [
      'A series converges if its partial sums settle on a number. A geometric series a + ar + … equals a/(1 − r) when |r| < 1.',
      'If the terms do not go to 0, the series diverges. A p-series Σ1/nᵖ converges only when p > 1.',
      'The ratio test (L < 1 converges, L > 1 diverges) suits factorials and powers. Alternating series converge when the terms shrink to 0.',
    ],
    words: [
      { term: 'series', means: 'the sum of the terms of a sequence' },
      { term: 'partial sum', means: 'the sum of just the first n terms' },
      { term: 'converges', means: 'the partial sums settle toward a single number' },
      { term: 'geometric series', means: 'terms with a constant ratio r; sums to a/(1 − r) when |r| < 1' },
      { term: 'ratio test', means: 'compare successive terms; a limit below 1 means convergence' },
      { term: 'conditionally convergent', means: 'converges, but the series of absolute values does not' },
    ],
    homework: {
      deed: 'Classify six series as convergent or divergent and say which test you used',
      how: 'On paper, decide: Σ 1/n^1.5, Σ (3/4)ⁿ, Σ 5ⁿ/n!, Σ n/(n + 4), Σ (−1)ⁿ/n and Σ 1/√n. Name the test for each. Then use a spreadsheet to add the first 20 terms of two of them.',
      link: 'https://www.khanacademy.org/math/ap-calculus-bc/bc-series-new',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math202-4',
    title: 'Power series and Taylor polynomials',
    minutes: 14,
    goals: [
      'Find the radius of convergence of a power series with the ratio test',
      'Build a Taylor polynomial from derivatives',
      'Use the standard series for eˣ, sin x, cos x and 1/(1 − x), and bound the error',
    ],
    steps: [
      {
        say: 'Here is the payoff of the course. Your calculator cannot look up sin 0.5. It computes it, often with a polynomial. Today you see how that works.',
        board: {
          title: 'Power Series and Taylor Polynomials',
          lines: [
            'A power series is a polynomial that never ends',
            'It converges on an interval around its center',
            'Taylor polynomial: match the function and its derivatives',
            'Simple pieces approximate hard functions',
          ],
        },
      },
      { say: 'A power series is a sum of constants times xⁿ, for n from 0 on. It is a polynomial with infinitely many terms, convergent for some x and not others.' },
      {
        say: 'The set of x where it converges is an interval centered at 0, with a radius R. Find R with the ratio test. Here is an example.',
        board: {
          title: 'Radius of convergence',
          lines: [
            'Σ xⁿ/(n·3ⁿ)',
            'Ratio: |x|·n/(3(n + 1)) → |x|/3',
            'Converges when |x|/3 < 1, so R = 3',
            'Check the endpoints x = ±3 separately',
          ],
        },
      },
      { say: 'Inside the radius, it converges. Outside, it diverges. At the ends, the ratio test says nothing, so test those two points on their own.' },
      {
        check: {
          ask: 'What is the radius of convergence of Σ xⁿ/n!?',
          replies: ['0', 'e', '1', 'Infinite: it converges for every x'],
          right: 3,
          why: 'The ratio is |x|/(n + 1), which goes to 0 for any x. That is less than 1 for every x, so R is infinite. This is the series for eˣ.',
        },
      },
      {
        say: 'Where do power series come from? Take a function and force a polynomial to match it: its value, then slope, then curve, all at one point.',
        board: {
          title: 'Taylor polynomial at x = a',
          lines: [
            'f(x) ≈ f(a) + f′(a)(x − a) + f″(a)/2! (x − a)² + …',
            'Degree 1 is the tangent line',
            'At a = 0 it is called a Maclaurin series',
            'Each term uses one more derivative',
          ],
        },
      },
      { say: 'Try √x near x = 4. The value is 2 and the slope is 1/(2√x) = 1/4. So the tangent line is 2 + (x − 4)/4.' },
      { say: 'Use it to estimate √4.2: 2 + 0.2/4 = 2.05. The true value is 2.0494. One derivative already gets us within a hundredth.' },
      {
        check: {
          ask: 'Find the degree-2 Maclaurin polynomial of cos x.',
          replies: ['1 − x²/2', '1 + x²/2', 'x − x³/6', '1 − x + x²/2'],
          right: 0,
          why: 'cos 0 = 1, the slope −sin 0 = 0, and the second derivative −cos 0 = −1, so the x² term is −1/2!. Result: 1 − x²/2. Option three is sin x.',
        },
      },
      { pause: 'Any questions so far? The factorials in the denominators come from taking derivatives, and they trip people up.' },
      {
        say: 'Four series cover most of what you will meet. Copy them down. They are worth memorizing.',
        board: {
          title: 'Four series to know',
          lines: [
            'eˣ = 1 + x + x²/2! + x³/3! + …          (all x)',
            'sin x = x − x³/3! + x⁵/5! − …           (all x)',
            'cos x = 1 − x²/2! + x⁴/4! − …           (all x)',
            '1/(1 − x) = 1 + x + x² + x³ + …        (|x| < 1)',
          ],
        },
      },
      {
        lab: {
          title: 'Polynomials chasing sin x',
          at: 0,
          intro: 'Come to the demonstration table. I have a brass board with sin x traced on it, and Taylor polynomials laid over it.',
          steps: [
            { do: 'Lay the degree-1 polynomial P₁ = x over sin x', see: 'It hugs the wave near 0, then peels away. By x = 2 the straight line is far above the curve.' },
            { do: 'Lay the degree-3 polynomial P₃ = x − x³/6 over it', see: 'It follows the curve further, bending down as sin x does, and then it drops too sharply and leaves it.' },
            { do: 'Lay the degree-5 polynomial P₅ over it', ask: 'Which polynomial stays close to sin x the longest?', replies: ['Degree 1', 'Degree 3', 'Degree 5'], right: 2, why: 'Each added term matches one more derivative at 0, so the polynomial stays close longer. Higher degree widens the region where it fits.' },
            { do: 'Read the cost of each fit at x = 0.5', see: 'P₁ gives 0.5. P₃ gives 0.47917. The true value is 0.47943. Two terms are already right to three decimals.' },
          ],
          record: 'In your own words: what does adding more terms do to a Taylor polynomial, and where does it still fail?',
          after: 'That brass board is close to how many calculators work: a short polynomial, evaluated fast.',
        },
      },
      {
        say: 'You can build new series from these. Replace x by −x² in 1/(1 − x) and you get 1/(1 + x²) = 1 − x² + x⁴ − …. Integrate each term and you get arctan x.',
        board: {
          title: 'New series from old',
          lines: [
            '1/(1 + x²) = 1 − x² + x⁴ − x⁶ + …',
            'Integrate term by term:',
            'arctan x = x − x³/3 + x⁵/5 − …',
            'At x = 1:  π/4 = 1 − 1/3 + 1/5 − …',
          ],
        },
      },
      { say: 'Inside the radius you may differentiate and integrate a power series term by term. The arctan series even holds at the edge, x = 1.' },
      {
        say: 'How good is an estimate? For an alternating series, the error is at most the size of the first term you left out.',
        board: {
          title: 'Estimate sin 0.5 and its error',
          lines: [
            'P₃(0.5) = 0.5 − 0.125/6 = 0.47917',
            'Next term: 0.5⁵/5! = 0.03125/120 ≈ 0.00026',
            'So the error is at most 0.00026',
            'Actual error: 0.47943 − 0.47917 = 0.00026',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate cos 0.2',
          prompt: 'Use the Maclaurin polynomial 1 − x²/2 + x⁴/24 to estimate cos 0.2. Give your answer to four decimal places.',
          answer: 0.98007,
          tolerance: 0.0001,
          hints: [
            'x = 0.2, so x² = 0.04 and x⁴ = 0.0016.',
            '1 − 0.04/2 + 0.0016/24 = 1 − 0.02 + 0.0000667.',
          ],
          solution: 'x² = 0.04, x⁴ = 0.0016. P(0.2) = 1 − 0.02 + 0.0016/24 = 1 − 0.02 + 0.0000667 = 0.9800667, about 0.9801. The next term is below 0.000001, so four decimals are safe.',
          after: 'A calculator would give 0.980067. You just did the same thing.',
        },
      },
      {
        solve: {
          title: 'Radius of convergence',
          prompt: 'Find the radius of convergence R of the power series Σ n (x/4)ⁿ, from n = 1 on.',
          answer: 4,
          hints: [
            'Ratio of successive terms: |x/4| · (n + 1)/n → |x|/4.',
            'Converges when |x|/4 < 1.',
          ],
          solution: 'a_n = n (x/4)ⁿ. The ratio |a_{n+1}/a_n| = |x/4|(n + 1)/n → |x|/4. This is less than 1 when |x| < 4, so R = 4.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a Taylor polynomial, and why does it work well near the center?',
          example: 'It is a polynomial built from a function’s derivatives at one point, so it matches the function’s value and its slopes there. Near that point it is almost the same curve.',
        },
      },
      { say: 'From here, in Calculus III, the functions have two or three inputs. The same ideas, in more directions.' },
    ],
    recap: [
      'A power series Σcₙxⁿ converges on an interval of radius R, found with the ratio test; check the endpoints separately.',
      'A Taylor polynomial matches a function’s value and derivatives at one point: f(a) + f′(a)(x − a) + f″(a)/2!(x − a)² + …',
      'Know the series for eˣ, sin x, cos x and 1/(1 − x). For an alternating series the error is at most the first omitted term.',
    ],
    words: [
      { term: 'power series', means: 'a sum of terms cₙxⁿ; a polynomial that never ends' },
      { term: 'radius of convergence', means: 'the distance from the center within which a power series converges' },
      { term: 'Taylor polynomial', means: 'a polynomial matching a function’s value and derivatives at one point' },
      { term: 'Maclaurin series', means: 'a Taylor series centered at 0' },
      { term: 'error bound', means: 'a limit on how far an estimate can be from the true value' },
    ],
    homework: {
      deed: 'Estimate e and sin 1 with series, then check the error against a calculator',
      how: 'On paper, add 1 + 1 + 1/2 + 1/6 + 1/24 + 1/120 to estimate e, and 1 − 1/6 + 1/120 for sin 1 (in radians). Compare each with your calculator and write the size of the error.',
      link: 'https://www.desmos.com/calculator',
    },
  },
];

export const EXAM = [
  {
    ask: 'Find ∫ x e^(x²) dx.',
    replies: ['2x e^(x²) + C', '½ e^(x²) + C', 'e^(x²) + C', 'x² e^(x²) / 2 + C'],
    right: 1,
    why: 'Let u = x², so du = 2x dx and x dx = du/2. Then ∫ eᵘ du/2 = ½ eᵘ + C = ½ e^(x²) + C. Differentiating gives x e^(x²), which confirms it.',
  },
  {
    ask: 'Find ∫ x ln x dx.',
    replies: ['(x²/2) ln x − x²/2 + C', 'x ln x − x + C', '(x²/2) ln x + C', '(x²/2) ln x − x²/4 + C'],
    right: 3,
    why: 'By parts with u = ln x, dv = x dx: du = dx/x, v = x²/2. Then (x²/2) ln x − ∫ x/2 dx = (x²/2) ln x − x²/4 + C.',
  },
  {
    ask: 'Split (x + 5)/((x − 1)(x + 2)) into partial fractions.',
    replies: ['2/(x − 1) − 1/(x + 2)', '1/(x − 1) + 1/(x + 2)', '3/(x − 1) − 2/(x + 2)', '5/(x − 1) + 1/(x + 2)'],
    right: 0,
    why: 'x + 5 = A(x + 2) + B(x − 1). At x = 1: 6 = 3A, so A = 2. At x = −2: 3 = −3B, so B = −1. Check at x = 0: 2/(−1) − 1/2 = −2.5, and 5/((−1)(2)) = −2.5 ✓.',
  },
  {
    ask: 'What is the area between y = √x and y = x², from x = 0 to x = 1?',
    replies: ['1/6', '2/3', '1/3', '1'],
    right: 2,
    why: 'The curves meet at 0 and 1, and √x is on top. ∫(x^½ − x²) dx = 2/3 − 1/3 = 1/3. The 2/3 alone is the area under √x.',
  },
  {
    ask: 'The region under y = x² from x = 0 to 1 is spun about the x-axis. What is its volume?',
    replies: ['π/3', 'π/5', '2π/5', 'π/2'],
    right: 1,
    why: 'Disks: V = π ∫ (x²)² dx = π ∫ x⁴ dx = π/5. The radius is x², and it is squared. π/3 comes from forgetting to square it.',
  },
  {
    ask: 'A spring has k = 50 N/m. How much work does it take to stretch it from its rest length by 0.4 m?',
    replies: ['4 J', '8 J', '20 J', '10 J'],
    right: 0,
    why: 'W = ∫ 50x dx from 0 to 0.4 = 25(0.4)² = 25(0.16) = 4 J. Do not multiply force at the end by distance: the force grows along the way.',
  },
  {
    ask: 'What is the sum of 4 + 4/3 + 4/9 + 4/27 + … ?',
    replies: ['4', '12', '6', 'It diverges'],
    right: 2,
    why: 'It is geometric with a = 4 and r = 1/3, so the sum is a/(1 − r) = 4/(2/3) = 6.',
  },
  {
    ask: 'Which of these series diverges?',
    replies: ['Σ 1/n²', 'Σ (1/2)ⁿ', 'Σ (−1)ⁿ/n²', 'Σ 1/√n'],
    right: 3,
    why: 'Σ 1/√n is a p-series with p = 1/2, which is at most 1, so it diverges. The others converge: a p-series with p = 2, a geometric series with r = 1/2, and an alternating one.',
  },
  {
    ask: 'The ratio test applied to Σ n²/3ⁿ finds a limit L = 1/3. What follows?',
    replies: ['The series converges', 'The series diverges', 'The test is inconclusive', 'The series sums to 1/3'],
    right: 0,
    why: 'Since L = 1/3 < 1, the series converges. The ratio test tells you whether it converges, not what it sums to.',
  },
  {
    ask: 'What are the first three nonzero terms of the Maclaurin series of cos x?',
    replies: ['x − x³/6 + x⁵/120', '1 + x²/2 + x⁴/24', '1 − x + x²/2', '1 − x²/2 + x⁴/24'],
    right: 3,
    why: 'cos x = 1 − x²/2! + x⁴/4! − …, and 4! = 24. Only even powers appear, with alternating signs. The first option is sin x.',
  },
];
