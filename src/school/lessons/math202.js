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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math202-5',
    title: 'Choosing the right integration tool',
    minutes: 13,
    goals: [
      'Look at an integral and pick substitution, parts, partial fractions or algebra first',
      'Rewrite an integral, by dividing or simplifying, before using a tool',
      'Check any antiderivative by differentiating it, and catch a wrong one',
    ],
    steps: [
      {
        say: 'Welcome to Practice. You own three tools now. Today is about the part nobody can hand you: looking at an integral and knowing which tool to reach for.',
        board: {
          title: 'Choosing the Right Tool',
          lines: [
            'Ask in order: can I simplify it first?',
            'Is the derivative of an inside piece beside it? Substitute',
            'Is it a product of unlike pieces? Parts',
            'Is it a rational function with a factored bottom? Split it',
          ],
        },
      },
      { say: 'On bridge projects I never started an integral without a thirty-second look. That look saves an hour of wrong turns. Let me show you what I look for.' },
      {
        say: 'First case. The top is almost the derivative of the bottom, and that is the signal for substitution.',
        board: {
          title: 'Case 1: the derivative is beside it',
          lines: [
            '∫ (2x + 3)/(x² + 3x) dx',
            'Let u = x² + 3x, then du = (2x + 3) dx',
            '= ∫ du/u = ln|u| + C',
            '= ln|x² + 3x| + C',
          ],
        },
      },
      { say: 'Partial fractions would also work here, but it takes three times as long. When the top is the derivative of the bottom, always try substitution first.' },
      { say: "Compare ∫ (ln x)/x dx. Here 1/x is the derivative of ln x, so substitution wins. The pieces look like a parts problem, but the tool is different." },
      {
        say: 'Second case. A product of unlike things, a power of x times an exponential. Nothing inside is the derivative of anything else. That means parts.',
        board: {
          title: 'Case 2: unlike pieces multiplied',
          lines: [
            '∫ x² ln x dx    u = ln x,  dv = x² dx',
            'du = dx/x,  v = x³/3',
            '= (x³/3) ln x − ∫ (x²/3) dx',
            '= (x³/3) ln x − x³/9 + C',
          ],
        },
      },
      {
        check: {
          ask: 'Which tool starts ∫ x e^(−x) dx?',
          replies: ['Substitution with u = −x', 'Partial fractions', 'Integration by parts with u = x', 'No tool: it is a power rule'],
          right: 2,
          why: 'It is a product of unlike pieces, x and an exponential. Take u = x, dv = e^(−x) dx, so v = −e^(−x). The answer is −x e^(−x) − e^(−x) + C. Watch the minus signs.',
        },
      },
      {
        say: 'Third case. Look at the top and the bottom. If the top is the same size as the bottom or bigger, divide first. Do it before any tool.',
        board: {
          title: 'Case 3: simplify first',
          lines: [
            '∫ (x² + 1)/(x + 1) dx',
            'Divide: x² + 1 = (x − 1)(x + 1) + 2',
            '(x² + 1)/(x + 1) = x − 1 + 2/(x + 1)',
            '= x²/2 − x + 2 ln|x + 1| + C',
          ],
        },
      },
      { say: 'And a fourth habit. If the bottom factors as a difference of squares, like x² − 9, split it: 1/(x² − 9) is one-sixth of 1/(x − 3) minus 1/(x + 3).' },
      { say: "Dividing first turned one hard integral into three easy ones. Algebra before calculus is the cheapest trick you own, so always check for it." },
      {
        lab: {
          title: 'Catching a wrong antiderivative',
          at: 1,
          intro: 'Go to the chalk wall. Chidi has written three answers to one integral. Two are wrong, and the way to tell is to differentiate.',
          steps: [
            { do: 'Read the problem on the wall', see: 'It says ∫ x e^(−x) dx. Chidi wrote three answers: (A) −x e^(−x) + C, (B) −x e^(−x) − e^(−x) + C, (C) x e^(−x) − e^(−x) + C.' },
            { do: 'Differentiate answer A', see: 'The product rule gives −e^(−x) + x e^(−x). There is an extra −e^(−x), so A is not the integrand. A forgot the second piece of the parts formula.' },
            { do: 'Differentiate answer B', ask: 'What do you get for the derivative of −x e^(−x) − e^(−x)?', replies: ['x e^(−x)', '−x e^(−x)', 'e^(−x) − x e^(−x)'], right: 0, why: 'The first piece gives −e^(−x) + x e^(−x). The second gives +e^(−x). The e terms cancel and x e^(−x) is left, which is the integrand, so B is right.' },
            { do: 'Differentiate answer C', see: 'You get e^(−x) − x e^(−x) − (−e^(−x)) = 2e^(−x) − x e^(−x). That is not x e^(−x). C lost the minus sign on v.' },
          ],
          record: 'In your own words: what are the two commonest ways an integration by parts answer goes wrong?',
          after: 'Differentiating takes a minute and never lies. Do it every time, even when you feel sure.',
        },
      },
      { say: 'Notice both wrong answers looked fine at a glance. A sign error hides well. That is why checking is part of the method, not an extra.' },
      {
        check: {
          ask: 'Which first step helps most for ∫ (x³ + 2)/(x² + 1) dx?',
          replies: ['Substitute u = x² + 1', 'Divide the top by the bottom', 'Integrate by parts', 'Split into A/x + B/(x² + 1)'],
          right: 1,
          why: 'The top has degree 3 and the bottom degree 2, so it is top-heavy. Divide first: x³ + 2 = x(x² + 1) − x + 2. Then each piece is easy. Splitting fractions needs the top to be smaller.',
        },
      },
      { pause: 'Any questions so far? If the order of the questions feels arbitrary, ask. The order is why this works.' },
      { say: "Two definite integrals now. Do the first with me and the second alone. Find the exact form first, then the decimal, and keep both." },
      {
        solve: {
          title: 'A definite integral by parts',
          prompt: 'Evaluate ∫ from 1 to e of x² ln x dx. Use the antiderivative (x³/3) ln x − x³/9 from the board. Give the value to two decimals.',
          answer: 4.57,
          tolerance: 0.02,
          hints: [
            'At x = e the antiderivative is e³/3 − e³/9, since ln e = 1. That is 2e³/9.',
            'At x = 1 it is 0 − 1/9. Subtract: 2e³/9 + 1/9. Use e³ ≈ 20.0855.',
          ],
          solution: 'F(e) = e³/3 − e³/9 = 2e³/9 ≈ 4.4634. F(1) = 0 − 1/9 ≈ −0.1111. The integral is 4.4634 + 0.1111 ≈ 4.57.',
          after: 'The exact answer is (2e³ + 1)/9. Keep the exact form in your notes and the decimal for checking.',
        },
      },
      {
        solve: {
          title: 'Now one on your own',
          prompt: 'Evaluate ∫ from 2 to 4 of 1/(x² − 1) dx to two decimals. Split 1/((x − 1)(x + 1)) into A/(x − 1) + B/(x + 1) first.',
          answer: 0.29,
          tolerance: 0.01,
          hints: [
            'Set 1 = A(x + 1) + B(x − 1). At x = 1, A = 1/2. At x = −1, B = −1/2.',
            'The antiderivative is ½ ln|x − 1| − ½ ln|x + 1| = ½ ln((x − 1)/(x + 1)). Evaluate at 4 and at 2.',
          ],
          solution: '1/(x² − 1) = ½[1/(x − 1) − 1/(x + 1)]. The antiderivative is ½ ln((x − 1)/(x + 1)). At 4: ½ ln(3/5) ≈ −0.2554. At 2: ½ ln(1/3) ≈ −0.5493. The difference is ≈ 0.294, so 0.29.',
        },
      },
      {
        note: {
          prompt: 'Write your own decision list for integrals: the questions you will ask, in order, and the tool each answer points to.',
          example: 'Simplify first? Top the derivative of the bottom or inside? Substitute. Product of unlike things? Parts. Factored bottom? Split it. Then differentiate to check.',
        },
      },
      { say: 'Next time we practice the harder versions of these tools: parts twice, and integrals with sines and cosines.' },
    ],
    recap: [
      'Look before you integrate: simplify or divide first, then ask whether to substitute, use parts, or split into partial fractions.',
      'When the top is the derivative of an inside piece, substitution is fastest. Unlike pieces multiplied call for parts.',
      'Differentiate every answer. Missing terms and lost minus signs in parts show up at once.',
    ],
    words: [
      { term: 'integrand', means: 'the function inside the integral sign' },
      { term: 'long division', means: 'dividing one polynomial by another to split off a whole part' },
      { term: 'difference of squares', means: 'a factoring pattern, a² − b² = (a − b)(a + b)' },
      { term: 'verify', means: 'to confirm an answer, here by differentiating it' },
    ],
    homework: {
      deed: 'Do six mixed integrals and write the tool you chose for each',
      how: '1. On paper, work: ∫ x³/(x⁴ + 1) dx, ∫ x e^(2x) dx, ∫ 1/(x² − 4) dx, ∫ (x² + 3)/(x + 1) dx, ∫ tan x dx, ∫ x ln x dx. 2. Beside each, write the tool and why. 3. Differentiate every answer and tick it. 4. Keep the page.',
      link: 'https://www.khanacademy.org/math/ap-calculus-bc/bc-integration-new',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math202-6',
    title: 'Parts twice, and powers of sine and cosine',
    minutes: 13,
    goals: [
      'Apply integration by parts twice, with the table method to keep it tidy',
      'Solve the integral that comes back to itself, such as eˣ sin x',
      'Integrate powers of sine and cosine with an identity or by peeling one off',
    ],
    steps: [
      {
        say: 'Sometimes one round of parts leaves an integral that still needs parts. Do it again. The table method keeps the bookkeeping straight.',
        board: {
          title: 'Parts Twice',
          lines: [
            '∫ x² eˣ dx.  Differentiate x² down; integrate eˣ along',
            'x²  → 2x  → 2  → 0',
            'eˣ  → eˣ  → eˣ → eˣ',
            'Signs alternate + − + : eˣ(x² − 2x + 2) + C',
          ],
        },
      },
      { say: 'Read the table diagonally: x² times eˣ with a plus, 2x times eˣ with a minus, 2 times eˣ with a plus. Stop when the left column hits zero.' },
      { say: 'The table works when one factor is a polynomial that dies when differentiated and the other is easy to integrate again, like eˣ, sin x or cos x.' },
      { say: "Why does it work? Each row is one round of parts, with the sign flipping each time. The table just lays the rounds out in a list." },
      {
        check: {
          ask: 'Using the table, what is ∫ x² cos x dx?',
          replies: ['x² sin x + 2x cos x − 2 sin x + C', 'x² sin x − 2x cos x − 2 sin x + C', 'x² sin x + 2x cos x + 2 sin x + C', '(x³/3) sin x + C'],
          right: 0,
          why: 'Column of derivatives: x², 2x, 2. Column of integrals: sin x, −cos x, −sin x. Multiply diagonally with signs + − +: x² sin x − 2x(−cos x) + 2(−sin x) = x² sin x + 2x cos x − 2 sin x.',
        },
      },
      {
        say: 'Now a trick. With eˣ times sin x, neither factor ever dies. Do parts twice, and the original integral comes back. Treat it like an unknown.',
        board: {
          title: 'The integral that comes back',
          lines: [
            'I = ∫ eˣ sin x dx = eˣ sin x − ∫ eˣ cos x dx',
            '∫ eˣ cos x dx = eˣ cos x + ∫ eˣ sin x dx',
            'So I = eˣ sin x − eˣ cos x − I',
            '2I = eˣ(sin x − cos x),  I = ½ eˣ (sin x − cos x) + C',
          ],
        },
      },
      { say: 'Watch the signs. The second parts brings its own minus, and subtracting it flips the integral to the other side. Then it is just algebra: solve for I.' },
      { say: "This loop shows up in real signal work. An exponential times a sine describes a fading note or a ringing beam, and engineers integrate them often." },
      {
        check: {
          ask: 'Using the same method, what is ∫ eˣ cos x dx?',
          replies: ['½ eˣ (cos x − sin x) + C', '½ eˣ (sin x + cos x) + C', 'eˣ (sin x + cos x) + C', '½ eˣ (sin x − cos x) + C'],
          right: 1,
          why: 'Differentiate the second choice: ½[eˣ(sin x + cos x) + eˣ(cos x − sin x)] = ½ · 2eˣ cos x = eˣ cos x. The last choice is the sine integral from the board.',
        },
      },
      {
        say: 'Switch to trig. Odd power of sine or cosine: peel one off, turn the rest into the other function with sin² + cos² = 1, then substitute.',
        board: {
          title: 'Odd power: peel one off',
          lines: [
            '∫ sin³x dx = ∫ sin²x · sin x dx',
            '= ∫ (1 − cos²x) sin x dx',
            'u = cos x, du = −sin x dx',
            '= −cos x + cos³x/3 + C',
          ],
        },
      },
      {
        say: 'Even power of sine or cosine: peeling does not work. Use the half-angle identities to bring the power down. They are worth memorizing.',
        board: {
          title: 'Even power: half-angle identities',
          lines: [
            'sin²x = (1 − cos 2x)/2',
            'cos²x = (1 + cos 2x)/2',
            '∫ sin²x dx = x/2 − sin(2x)/4 + C',
            'Check: ½ − ½ cos 2x = sin²x ✓',
          ],
        },
      },
      { say: 'Mind the chain rule going back. The integral of cos 2x is sin 2x over 2, so the 1/2 out front becomes 1/4. Most slips here are a missing factor.' },
      { say: "Summary: odd power, peel one off. Even power, half-angle identity. A product with an exponential and a sine or cosine, try the loop." },
      {
        check: {
          ask: 'What is ∫ cos²x dx?',
          replies: ['x/2 − sin(2x)/4 + C', 'sin²x/2 + C', 'x/2 + sin(2x)/4 + C', 'x/2 + sin(2x)/2 + C'],
          right: 2,
          why: 'cos²x = (1 + cos 2x)/2. Integrating gives x/2 + sin(2x)/4. Differentiate to check: ½ + ½ cos 2x = cos²x. The first choice is the sine version.',
        },
      },
      { pause: 'Any questions? The loop trick and the half-angle identities are the two things people forget, so ask if either feels shaky.' },
      {
        solve: {
          title: 'Parts twice, definite',
          prompt: 'Evaluate ∫ from 0 to 1 of x² eˣ dx using the antiderivative eˣ(x² − 2x + 2). Give two decimals.',
          answer: 0.72,
          tolerance: 0.01,
          hints: [
            'At x = 1: e(1 − 2 + 2) = e. At x = 0: 1 · (0 − 0 + 2) = 2.',
            'The integral is e − 2.',
          ],
          solution: 'F(1) = e(1 − 2 + 2) = e ≈ 2.7183. F(0) = 1 · 2 = 2. The integral is e − 2 ≈ 0.72.',
        },
      },
      {
        solve: {
          title: 'On your own: a cube of sine',
          prompt: 'Evaluate ∫ from 0 to π/2 of sin³x dx. Peel one sine, use u = cos x. Give a decimal to two places.',
          answer: 0.67,
          tolerance: 0.01,
          hints: [
            'The antiderivative is −cos x + cos³x/3. At π/2, cos is 0.',
            'At 0, cos is 1, so F(0) = −1 + 1/3 = −2/3. The integral is 0 − (−2/3).',
          ],
          solution: 'F(x) = −cos x + cos³x/3. F(π/2) = 0. F(0) = −1 + 1/3 = −2/3. The integral is 2/3 ≈ 0.67.',
          after: 'Exactly two-thirds. A nice check: the area under sin x is 1, and sin³x is smaller, so below 1.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide how to integrate sin to a power or cos to a power. Say what you do for odd and for even powers.',
          look: ['odd', 'even', 'peel', 'identity', 'half-angle', 'substitution'],
          model: 'For an odd power, peel one factor off, convert the rest with sin² + cos² = 1, and substitute. For an even power, use the half-angle identity to cut the power in half.',
        },
      },
      { say: 'Next, setting up areas and volumes. The integral is the easy part. The setup is where marks are lost.' },
    ],
    recap: [
      'The table method handles parts twice: differentiate one column to zero, integrate the other, multiply diagonally with alternating signs.',
      'When the integral returns, as with eˣ sin x, treat it as an unknown I and solve the equation.',
      'Odd powers of sine or cosine: peel one off and substitute. Even powers: use a half-angle identity.',
    ],
    words: [
      { term: 'table method', means: 'a tidy way to do integration by parts several times in a row' },
      { term: 'half-angle identity', means: 'sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2' },
      { term: 'Pythagorean identity', means: 'sin²x + cos²x = 1' },
      { term: 'peeling', means: 'pulling one factor off an odd power so the rest can be rewritten' },
    ],
    homework: {
      deed: 'Do five trig and parts integrals and verify each by differentiating',
      how: '1. On paper, work: ∫ x² sin x dx, ∫ eˣ cos x dx, ∫ cos³x dx, ∫ sin²x dx and ∫ x² e^(−x) dx. 2. Differentiate each answer and write the check. 3. Graph one integrand and its antiderivative together in Desmos and notice that the slope of the second is the height of the first.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math202-7',
    title: 'Setting up area and volume problems',
    minutes: 14,
    goals: [
      'Sketch a region, find where the curves meet, and decide which is on top',
      'Choose disks, washers or shells and write the integral before computing',
      'Spin a region about a line other than an axis, and sanity-check the result',
    ],
    steps: [
      {
        say: 'In Calculus II exams the integral is rarely what loses points. The setup is. A good setup is a routine, and today we make it yours.',
        board: {
          title: 'The Setup Routine',
          lines: [
            '1. Sketch the region and the axis of spin',
            '2. Find where the curves meet',
            '3. Draw one slice. Label its pieces',
            '4. Write the integral, then compute',
            '5. Sanity check with a box or a known shape',
          ],
        },
      },
      {
        say: 'Start with area. Sketch both curves, solve for where they meet, and test one point between them to see which is on top.',
        board: {
          title: 'Area between y = x² and y = 2 − x',
          lines: [
            'Meet: x² = 2 − x,  (x + 2)(x − 1) = 0,  x = −2, 1',
            'Test x = 0: line is 2, parabola is 0, so the line is on top',
            'A = ∫ from −2 to 1 of (2 − x − x²) dx',
            '= [2x − x²/2 − x³/3] from −2 to 1 = 7/6 + 10/3 = 9/2',
          ],
        },
      },
      { say: 'Sanity check. The region is 3 wide and at most 4 tall, so it fits in a box of area 12. An area of 4.5 is believable. An area of 40 would be a flag.' },
      { say: 'Step five is the one people skip. A solid fits inside the box around its region. If your volume is bigger than the box, you slipped.' },
      { say: "Test points beat guessing. One substitution, like x = 0, tells you which curve is on top, and you can do it in your head." },
      {
        say: 'A trap: curves that cross. Between y = x and y = x³ from −1 to 1 they cross at 0, so top and bottom swap there. Split the integral, or use symmetry.',
        board: {
          title: 'Curves that cross',
          lines: [
            'y = x and y = x³ meet at x = −1, 0, 1',
            '∫ from −1 to 1 of (x − x³) dx = 0   ✗  (areas cancel)',
            'Area = 2 ∫ from 0 to 1 of (x − x³) dx',
            '= 2 (1/2 − 1/4) = 1/2',
          ],
        },
      },
      {
        check: {
          ask: 'What is the area between y = x and y = x³, from x = −1 to 1?',
          replies: ['0', '1/4', '1/2', '1'],
          right: 2,
          why: 'The curves cross at 0. Area is never negative, so the two halves add. By symmetry the total is 2 × (1/4) = 1/2. An integral of 0 would say there is no region at all.',
        },
      },
      {
        say: 'Now volume. Which slice? Slice perpendicular to the axis of spin and you get disks or washers. Slice parallel to it and you get shells.',
        board: {
          title: 'Which method?',
          lines: [
            'Slices cross the axis → disks or washers: π(R² − r²)',
            'Slices parallel to the axis → shells: 2π · radius · height',
            'Pick the one whose integral is easier to write',
            'R and r are DISTANCES from the axis of spin',
          ],
        },
      },
      { say: 'The last line is the whole secret. If the axis is not the x-axis, the radius is the distance from the curve to that axis, not just the height.' },
      { say: "Shells shine when the region is tall and thin and the axis is vertical. With washers you would have to solve for x, which can get nasty." },
      {
        say: 'Example. Region between y = x and y = x², spun about the line y = −1. The line sits below the region, so add one to each height.',
        board: {
          title: 'Spinning about y = −1',
          lines: [
            'Outer radius R = x + 1,  inner r = x² + 1',
            'V = π ∫ from 0 to 1 of ((x + 1)² − (x² + 1)²) dx',
            '= π ∫ (2x − x² − x⁴) dx',
            '= π (1 − 1/3 − 1/5) = 7π/15 ≈ 1.47',
          ],
        },
      },
      {
        lab: {
          title: 'Moving the axis of spin',
          at: 2,
          intro: 'Visit the model shelf. There is a wooden crescent that spins on a rod, and the rod can be moved up and down.',
          steps: [
            { do: 'Spin the crescent with the rod along its flat bottom', see: 'It makes a solid with a narrow neck. Its slices are disks, because the region touches the axis.' },
            { do: 'Slide the rod one inch below the crescent and spin', see: 'Now the solid has a hole through it, like a spool. Each slice is a washer. The hole is the gap between the axis and the region.' },
            { do: 'Measure the inner radius of a slice', ask: 'The crescent is at height x² and the rod is at y = −1. What is the inner radius there?', replies: ['x²', 'x² + 1', '1 − x²'], right: 1, why: 'The inner radius is the distance from the axis to the nearest edge of the region. The edge is at height x², the axis at −1, so the distance is x² + 1.' },
          ],
          record: 'In your own words: what changes when the axis of spin moves away from the region?',
          after: 'Move the axis and the radii change by that same shift, but the method stays the same.',
        },
      },
      {
        check: {
          ask: 'The region under y = x from 0 to 2 is spun about y = −3. What is the outer radius at x?',
          replies: ['x + 3', 'x − 3', 'x', '3 − x'],
          right: 0,
          why: 'The outer edge of the region is at height x, and the axis is at −3. The distance is x − (−3) = x + 3. The inner radius is 3, the distance to the x-axis.',
        },
      },
      { pause: 'Any questions? Locating the radius from a moved axis trips up almost everyone at first. Ask if you want one more example.' },
      { say: "Two to do now: one with me, one alone. Write R and r first, every time, and say out loud which axis they are measured from." },
      {
        solve: {
          title: 'Washers with a moved axis',
          prompt: 'Check the board: spin the region between y = x and y = x² about y = −1. Give V to two decimals. Use V = 7π/15.',
          answer: 1.47,
          tolerance: 0.02,
          hints: [
            'Evaluate 7π/15: π is about 3.1416, and 7/15 is about 0.4667.',
            '3.1416 × 0.4667 is about 1.466.',
          ],
          solution: '(2x − x² − x⁴) integrates to x² − x³/3 − x⁵/5. At 1 that is 1 − 1/3 − 1/5 = 7/15. V = 7π/15 ≈ 1.47.',
        },
      },
      {
        solve: {
          title: 'On your own: shells',
          prompt: 'The region under y = 1 − x² for x from 0 to 1 is spun about the y-axis. Use shells, V = 2π ∫ x(1 − x²) dx from 0 to 1. Give V to two decimals.',
          answer: 1.57,
          tolerance: 0.02,
          hints: [
            '∫ (x − x³) dx = x²/2 − x⁴/4. At 1 that is 1/4.',
            'V = 2π × 1/4 = π/2.',
          ],
          solution: '∫ from 0 to 1 of (x − x³) dx = 1/2 − 1/4 = 1/4. V = 2π · 1/4 = π/2 ≈ 1.57. Sanity check: a paraboloid is half of a cylinder of radius 1 and height 1, and π/2 is half of π.',
          after: 'Half of the enclosing cylinder. That check works for any paraboloid.',
        },
      },
      {
        note: {
          prompt: 'Write your setup routine for volume problems in your own words, in four or five steps.',
          example: 'Sketch the region and the axis. Find the meeting points. Draw one slice. Decide disk, washer or shell. Write R and r as distances from the axis. Then integrate.',
        },
      },
      { say: 'Next, series practice. Choosing the right test is the same kind of skill as choosing the right tool: look first.' },
    ],
    recap: [
      'Sketch first, find where the curves meet, and test a point to see which is on top. If they cross, split the integral.',
      'Slices across the axis give disks or washers π(R² − r²). Slices along the axis give shells 2π · radius · height.',
      'Radii are distances to the axis of spin. Move the axis and add or subtract the shift. Always sanity-check the size.',
    ],
    words: [
      { term: 'axis of spin', means: 'the line the region is rotated around to make a solid' },
      { term: 'outer radius', means: 'the distance from the axis to the farther edge of the region' },
      { term: 'inner radius', means: 'the distance from the axis to the nearer edge, the hole in a washer' },
      { term: 'sanity check', means: 'a quick estimate showing whether an answer is the right size' },
    ],
    homework: {
      deed: 'Set up and compute three volume problems, with sketches and a size check',
      how: '1. On paper, sketch each region and mark its axis: y = x² and y = 4 spun about the x-axis; y = √x from 0 to 4 spun about y = −2; y = x² from 0 to 2 spun about the y-axis by shells. 2. Write R, r and the integral for each. 3. Compute, then compare each with the box that holds the solid. 4. Check one in Desmos or WolframAlpha.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math202-8',
    title: 'Series drills: picking the test and bounding the error',
    minutes: 13,
    goals: [
      'Choose a convergence test by looking at the shape of the terms',
      'Use comparison and limit comparison on terms that look like a p-series',
      'Say how many terms of an alternating series give a stated accuracy',
    ],
    steps: [
      {
        say: 'Series are like integrals: the work is picking the test. Today you drill a short routine that sends almost every series to the right test in seconds.',
        board: {
          title: 'The Series Routine',
          lines: [
            '1. Do the terms go to 0? If not, it diverges',
            '2. Geometric? Check |r| < 1',
            '3. Factorials or powers of n? Ratio test',
            '4. Looks like 1/nᵖ? Compare with a p-series',
            '5. Signs alternate? Alternating series test',
          ],
        },
      },
      { say: 'Always begin with step one. It is free, and it rejects series quickly. Then the shape of the terms tells you the next step.' },
      { say: "Step one is the one students skip. It costs ten seconds, and it settles a surprising number of series before any other test is tried." },
      {
        say: 'Case one: Σ 1/(n² + 1) looks like Σ 1/n². The bottom is bigger, so each term is smaller, and a positive series under a convergent one converges.',
        board: {
          title: 'Direct comparison',
          lines: [
            '0 < 1/(n² + 1) < 1/n²   for every n',
            'Σ 1/n² converges (p = 2)',
            'So Σ 1/(n² + 1) converges',
            'Smaller than a convergent one converges',
          ],
        },
      },
      { say: 'The inequality must point the right way. Σ 1/(n² − 1) is bigger than 1/n², so the same comparison tells you nothing. That needs a different test.' },
      {
        say: 'Limit comparison handles those. Divide your terms by the terms of a series you know. If the ratio settles on a positive number, both behave the same.',
        board: {
          title: 'Limit comparison',
          lines: [
            'Σ (n + 1)/(n³ + 2)  vs  Σ 1/n²',
            'Ratio: (n + 1) n² / (n³ + 2) → 1',
            'The limit is positive and finite',
            'Σ 1/n² converges, so the first one converges',
          ],
        },
      },
      {
        check: {
          ask: 'What does limit comparison with Σ 1/n say about Σ (3n + 1)/(n² + 5)?',
          replies: ['It converges, like 1/n²', 'It diverges, like 1/n', 'It converges to 3', 'Nothing: the limit is infinite'],
          right: 1,
          why: 'For large n the terms look like 3n/n² = 3/n. The ratio to 1/n settles on 3, a positive number. Σ 1/n diverges, so this series diverges too.',
        },
      },
      {
        say: 'Case two: factorials and powers. Σ 3ⁿ/n! gets the ratio test. The ratio is 3/(n + 1), which goes to 0, far under 1.',
        board: {
          title: 'Factorials: ratio test',
          lines: [
            'Σ 3ⁿ/n!:  aₙ₊₁/aₙ = 3/(n + 1) → 0',
            'L = 0 < 1, so it converges',
            'Σ n!/2ⁿ:  ratio = (n + 1)/2 → ∞',
            'L > 1, so it diverges',
          ],
        },
      },
      { say: 'Compare speeds. Factorials beat any exponential, and any exponential beats any power of n. That one idea settles most ratio problems early.' },
      {
        check: {
          ask: 'Which test is most direct for Σ (2n² + 1)/(5n² + 3)?',
          replies: ['The ratio test', 'The divergence test, since terms go to 2/5', 'An alternating series test', 'A p-series with p = 2'],
          right: 1,
          why: 'The terms approach 2/5, not 0. A series whose terms do not go to 0 cannot converge. The divergence test finishes it in one line, so look at the terms first.',
        },
      },
      { pause: 'Any questions? If limit comparison seems like magic, ask. It is just checking that two lists behave alike far out.' },
      { say: "A warning: the ratio test on a p-series always gives L = 1, which says nothing. For terms like 1/nᵖ, use the p-series test, not the ratio test." },
      {
        say: 'Case three: how good is an answer? For an alternating series the error of a partial sum is at most the first term you left out.',
        board: {
          title: 'Error bound',
          lines: [
            'Σ (−1)ⁿ⁺¹ bₙ with bₙ decreasing to 0',
            '|S − Sₙ| ≤ bₙ₊₁',
            'For Σ (−1)ⁿ⁺¹/n²: bₙ₊₁ = 1/(n + 1)²',
            'Want error ≤ 0.005:  (n + 1)² ≥ 200,  n + 1 ≥ 15',
          ],
        },
      },
      {
        solve: {
          title: 'How many terms?',
          prompt: 'The alternating series 1 − 1/4 + 1/9 − 1/16 + … sums to a number S. How many terms must you add so that the error is guaranteed no larger than 0.005?',
          answer: 14,
          unit: 'terms',
          hints: [
            'You need the first omitted term 1/(n + 1)² to be at most 0.005, so (n + 1)² ≥ 200.',
            '14² = 196 is too small and 15² = 225 works, so n + 1 = 15.',
          ],
          solution: 'The error is at most 1/(n + 1)². We need 1/(n + 1)² ≤ 0.005, so (n + 1)² ≥ 200. Since 14² = 196 fails and 15² = 225 works, n + 1 = 15 and n = 14 terms.',
          after: 'Fourteen terms for two and a half digits. This series is slow, and that is worth knowing before you compute.',
        },
      },
      {
        solve: {
          title: 'On your own: a shifted geometric series',
          prompt: 'Find the sum of Σ from n = 2 to infinity of (1/3)ⁿ, as a decimal to four places. The series starts at n = 2.',
          answer: 0.1667,
          tolerance: 0.001,
          accept: ['1/6'],
          hints: [
            'The first term is (1/3)² = 1/9, and the ratio is 1/3.',
            'The sum is a/(1 − r) = (1/9)/(2/3).',
          ],
          solution: 'The first term is a = 1/9 and r = 1/3. The sum is (1/9)/(1 − 1/3) = (1/9)(3/2) = 1/6 ≈ 0.1667. Always put the first term you actually have on top.',
        },
      },
      {
        explain: {
          ask: 'Pick one series, such as Σ n/(n² + 1), and explain which tests you would try, in order, and why.',
          look: ['terms', 'compare', 'limit', 'diverge', 'ratio', 'p-series'],
          model: 'First check the terms: they go to 0. They look like 1/n, so limit comparison with Σ 1/n gives a positive limit, and since 1/n diverges, this series diverges.',
        },
      },
      { say: 'Always say which test and why. A conclusion with no test named is not an answer on an exam, or in a design review.' },
      { say: "Software does the same with an error bound. It adds terms until the next one is too small to matter, and you can now say how many that takes." },
      { say: 'That finishes Practice. Next unit: how people use all of this at work. We start with the work of pumping water out of a tank.' },
    ],
    recap: [
      'Begin with whether the terms go to 0, then use the shape of the terms to choose: geometric, ratio, comparison or alternating.',
      'Comparison needs the inequality to point the right way. Limit comparison asks only that the ratio settles on a positive number.',
      'For an alternating series the error is at most the first omitted term, which tells you how many terms an accuracy needs.',
    ],
    words: [
      { term: 'direct comparison', means: 'bounding a positive series between a smaller and a larger one' },
      { term: 'limit comparison', means: 'comparing two positive series by the limit of their term ratio' },
      { term: 'error bound', means: 'a guaranteed limit on how far a partial sum is from the true sum' },
      { term: 'first omitted term', means: 'the first term left out of a partial sum' },
    ],
    homework: {
      deed: 'Classify eight series with a named test for each, and check two in a spreadsheet',
      how: '1. On paper, decide whether each converges: Σ 1/(n² + n), Σ n/(n² + 1), Σ 2ⁿ/n!, Σ (n + 1)/(2n + 5), Σ (−1)ⁿ/√n, Σ ln n/n², Σ 1/(2ⁿ + 1), Σ n²/3ⁿ. 2. Name the test and write one sentence of why. 3. In Google Sheets or Excel, add the first 30 terms of two of them and see whether the partial sums settle. 4. Keep the page and the sheet.',
      link: 'https://www.khanacademy.org/math/ap-calculus-bc/bc-series-new',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math202-9',
    title: 'On the job: sizing a pump for a tank',
    minutes: 14,
    goals: [
      'Turn a pumping request into a work integral with the right units',
      'Check the integral against a spreadsheet of layers',
      'Report the answer with its assumptions, a margin and a safety note',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson is a real request, the kind engineers and technicians get. Today a client emails: how big a pump does she need?',
        board: {
          title: 'The Request',
          lines: [
            'Client: a round water tank, radius 1 m, height 3 m, full',
            'She wants it emptied out of the top',
            'Question: how much work, and what size pump?',
            'You answer in a short email',
          ],
        },
      },
      { say: 'First, what is she really asking? Pump size is about power, and power is work divided by time. So work is the number to find first.' },
      {
        say: 'Slice the water into thin horizontal layers. A layer at height y has to rise 3 − y to reach the top. Its work is its weight times that distance.',
        board: {
          title: 'One layer of water',
          lines: [
            'Layer at height y, thickness dy',
            'Volume = π r² dy = π dy   (r = 1 m)',
            'Weight = ρ g × volume = 1000 · 9.8 · π dy newtons',
            'Distance lifted = 3 − y meters',
          ],
        },
      },
      { say: 'Two numbers to learn: water is 1000 kilograms per cubic meter, and gravity is 9.8 meters per second squared. Mass times 9.8 gives weight in newtons.' },
      {
        say: 'Add up the layers. The integral is the work, and the units come out in joules because newtons times meters is joules.',
        board: {
          title: 'The integral',
          lines: [
            'W = ∫ from 0 to 3 of 9800π (3 − y) dy',
            '= 9800π [3y − y²/2] from 0 to 3',
            '= 9800π (9 − 4.5) = 44,100π',
            '≈ 138,544 J',
          ],
        },
      },
      {
        check: {
          ask: 'Why is the distance each layer rises 3 − y, not y?',
          replies: ['Water at the top has the least distance to go', 'Gravity is stronger at the bottom', 'The tank is wider at the bottom', 'It is a convention'],
          right: 0,
          why: 'A layer near the top barely has to rise, so 3 − y is small there. A layer at the bottom has to rise almost 3 m. Using y would count the bottom layers as cheap, which is backward.',
        },
      },
      { say: 'Now a habit professionals have. Before trusting an integral, compute the same thing a crude way in a spreadsheet and see whether the two agree.' },
      {
        lab: {
          title: 'The spreadsheet check',
          at: 1,
          intro: 'Walk to the chalk wall. Chidi has laid out the tank as six layers, half a meter thick, in a table, the way you would in Excel or Google Sheets.',
          steps: [
            { do: 'Read the first column: layer midpoints', see: 'The midpoints are 0.25, 0.75, 1.25, 1.75, 2.25 and 2.75 meters above the bottom. Each layer is 0.5 m thick.' },
            { do: 'Read the lift column: 3 minus the midpoint', see: 'The lifts are 2.75, 2.25, 1.75, 1.25, 0.75 and 0.25 meters. They add up to 9.0.' },
            { do: 'Work out the mass of one layer', ask: 'A layer is π × 1² × 0.5 m³. At 1000 kg per m³, what is its mass?', replies: ['About 1,571 kg', 'About 157 kg', 'About 15,708 kg'], right: 0, why: 'Volume is π × 0.5 ≈ 1.571 m³. Times 1000 kg per m³ is about 1,571 kg. Times 9.8 gives its weight, about 15,394 N.' },
            { do: 'Multiply: weight of a layer × the lifts added up', see: '15,394 N × 9.0 m ≈ 138,544 J. It matches the integral. Two methods agree, so you can send the number.' },
          ],
          record: 'In your own words: why is it worth checking an integral with a crude spreadsheet?',
          after: 'The midpoint of a straight-line lift is exact. For curved cases the spreadsheet is close, and that is still a useful warning.',
        },
      },
      { say: 'Now from work to pump size. A pump is rated by useful power in watts. One watt is one joule per second, so time equals work divided by power.' },
      { say: "Sizing is always two numbers: the ideal one from the calculus, and the real one with a margin. The client pays for the second." },
      {
        say: 'A pump that delivers 250 watts of useful power does 250 joules every second. Real pumps waste some energy, so the motor rating must be larger.',
        board: {
          title: 'From work to time',
          lines: [
            'time = work ÷ useful power',
            '138,544 J ÷ 250 W ≈ 554 s, about 9 minutes',
            'Real pumps are not 100% efficient',
            'Efficiency 50%: the motor draws about twice that power',
          ],
        },
      },
      { say: 'Be honest in the email about what you left out. Pipes and the height of the discharge add work, and friction in the hose does too. Say that out loud.' },
      {
        check: {
          ask: 'A pump delivers 400 W of useful power. How long to do 138,544 J of work?',
          replies: ['About 0.003 s', 'About 346 s', 'About 55 million s', 'About 3 s'],
          right: 1,
          why: 'Time is work divided by power: 138,544 ÷ 400 ≈ 346 s, a bit under six minutes. Multiplying instead of dividing gives the silly 55 million.',
        },
      },
      { pause: 'Any questions so far? Ask about anything: the layers, the units, or how the real world differs from the neat tank.' },
      {
        solve: {
          title: 'A shallower tank',
          prompt: 'The same round tank (radius 1 m) is only filled 2 m deep, and the water is pumped up to the 2 m level. Work in joules, using W = ∫ 9800π (2 − y) dy from 0 to 2.',
          answer: 61575,
          unit: 'joules',
          tolerance: 100,
          hints: [
            '∫ from 0 to 2 of (2 − y) dy = [2y − y²/2] = 4 − 2 = 2.',
            'W = 9800π × 2 = 19,600π. Use π ≈ 3.1416.',
          ],
          solution: '∫ (2 − y) dy from 0 to 2 = 4 − 2 = 2. W = 9800π × 2 = 19,600π ≈ 61,575 J.',
        },
      },
      {
        solve: {
          title: 'On your own: how long?',
          prompt: 'Back to the 3 m tank, W ≈ 138,544 J. The client’s pump delivers 250 W of useful power. How many seconds to empty the tank? Give the nearest second.',
          answer: 554,
          unit: 'seconds',
          tolerance: 3,
          hints: [
            'Time = work ÷ power.',
            '138,544 ÷ 250 = 554.2.',
          ],
          solution: 'Time = 138,544 J ÷ 250 W ≈ 554 s, about 9.2 minutes. A 50% efficient motor would need about 500 W electrical.',
        },
      },
      {
        say: "One more professional point: safety. A pump near water is an electrical hazard, so a licensed electrician wires it, on a grounded outlet.",
        board: {
          title: 'Your email, in four parts',
          lines: [
            '1. The answer: about 138 kJ, ideal work',
            '2. The assumptions: full tank, lift to the top, no friction',
            '3. The recommendation: about 500 W motor, with margin',
            '4. The caution: licensed electrician, grounded outlet',
          ],
        },
      },
      {
        code: {
          title: 'The email to the client',
          kind: 'write',
          prompt: 'Write a short email (about 60 to 110 words) to the client. Give the work in joules, say the pump efficiency is a real-world factor, and tell her to use a licensed electrician.',
          starter: '',
          tests: [
            { name: 'Between 55 and 120 words', words: [55, 120] },
            { name: 'Gives the work, about 138,000 joules', uses: '138[,.]?5|138 ?k|138,000|138000', flags: 'i' },
            { name: 'Mentions efficiency or losses', uses: 'efficien|friction|loss', flags: 'i' },
            { name: 'Mentions a licensed electrician', uses: 'electrician', flags: 'i' },
          ],
          hints: [
            'Open with the answer: about 138,000 joules of work to empty the tank.',
            'Then one sentence on why the real pump needs more: efficiency and friction. Close with the electrician.',
          ],
          solution: 'Hi Dana, emptying your tank takes about 138,000 joules of work if the water is lifted to the rim. Real pumps lose energy to friction and efficiency, so I suggest a motor rated near 500 watts for a margin. That empties the tank in under ten minutes. Please have a licensed electrician do the wiring and use a grounded outlet near the water.',
          after: 'That email has the answer, the assumption and the caution. An employer would recognize it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the steps from a client’s question to an answer you can send?',
          example: 'Turn the request into a quantity, slice and integrate, check with a spreadsheet, convert to what they asked for, and say what I assumed.',
        },
      },
      { say: 'Next time: a surveyor’s data, a garden bed, and the trapezoid rule, the way real jobs turn measurements into a quantity to order.' },
    ],
    recap: [
      'Work for lifting a fluid is ∫ (weight of a layer) × (distance it rises). Layers near the top rise least.',
      'Check an integral against a quick spreadsheet of layers. Time equals work divided by useful power.',
      'An answer to a client states its assumptions, leaves a margin for efficiency and friction, and names the safety step.',
    ],
    words: [
      { term: 'joule', means: 'the unit of work and energy: one newton moving something one meter' },
      { term: 'watt', means: 'the unit of power: one joule per second' },
      { term: 'efficiency', means: 'the share of energy a machine turns into useful work' },
      { term: 'density', means: 'mass per unit volume; water is about 1000 kg per cubic meter' },
      { term: 'assumption', means: 'a simplification you state, such as ignoring friction' },
    ],
    homework: {
      deed: 'Find the work to lift the water in a pot, and write a four-line email',
      how: '1. Pick a pot or bucket with straight sides. Measure its inside radius and the water depth in meters. 2. Work out the work to lift all the water to the rim with W = ρ g π r² (depth²/2), where ρ = 1000 and g = 9.8. 3. Do it again with a six-layer table in a spreadsheet and compare. 4. Write a four-line email to a friend giving the answer, your assumptions and the units. Save the sheet.',
      link: 'https://www.khanacademy.org/science/physics/work-and-energy',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math202-10',
    title: 'On the job: estimating a quantity from measurements',
    minutes: 14,
    goals: [
      'Estimate an area from measured widths with the trapezoid rule',
      'Convert the result to the unit a supplier sells, with a margin',
      'Say whether the estimate is likely too high or too low, and why',
    ],
    steps: [
      {
        say: "Real jobs rarely give you a formula. They give you measurements. A landscaper has a garden bed and a tape, and must order soil.",
        board: {
          title: 'The Job: How Much Topsoil?',
          lines: [
            'An irregular garden bed, 24 ft long',
            'Widths measured every 4 ft: 0, 6, 9, 10, 8, 5, 0 ft',
            'Soil goes 6 inches deep',
            'Suppliers sell by the cubic yard',
          ],
        },
      },
      { say: 'No formula, so no antiderivative. But an integral is still an area, and an area can be estimated by adding strips. That is numerical integration.' },
      { say: "Keep the units straight on a job like this. Feet for length, square feet for area, cubic feet for volume. The supplier's unit comes last." },
      {
        say: "The trapezoid rule treats the edge between two measurements as a straight line. Each strip is a trapezoid: average two widths, times the gap.",
        board: {
          title: 'The trapezoid rule',
          lines: [
            'One strip: (w₀ + w₁)/2 × h',
            'All strips: h × (w₀/2 + w₁ + … + wₙ₋₁ + wₙ/2)',
            'Ends count half; the middle values count in full',
            'In a sheet: =(B2+B3)/2*(A3-A2), copied down, then SUM',
          ],
        },
      },
      {
        say: 'Apply it. Gap h = 4. The ends are 0 and 0, so they add nothing. The middle widths 6, 9, 10, 8 and 5 add to 38.',
        board: {
          title: 'The garden bed',
          lines: [
            'Area ≈ 4 × (0/2 + 6 + 9 + 10 + 8 + 5 + 0/2)',
            '= 4 × 38 = 152 square feet',
            'Volume = 152 ft² × 0.5 ft = 76 cubic feet',
            '76 ÷ 27 ≈ 2.81 cubic yards',
          ],
        },
      },
      { say: 'The 27 matters. A cubic yard is three feet on each side, so 3 × 3 × 3 = 27 cubic feet. Forgetting it, or dividing by 3, is a common and costly slip.' },
      {
        check: {
          ask: 'A bed needs 54 cubic feet of mulch. How many cubic yards is that?',
          replies: ['18', '2', '162', '0.5'],
          right: 1,
          why: 'A cubic yard is 27 cubic feet. 54 ÷ 27 = 2. Dividing by 3 would give 18, which treats a volume like a length.',
        },
      },
      { say: 'Now an honest question. Is 2.81 too high or too low? Measurements, rules and rounding all hide errors. Good workers ask, and then add a margin.' },
      {
        say: 'Test the rule on a case you can check. The area under y = x² from 0 to 2 is exactly 8/3. See what the trapezoid rule does with two strips, then four.',
        board: {
          title: 'Testing the rule on x²',
          lines: [
            'Exact: ∫ from 0 to 2 of x² dx = 8/3 ≈ 2.667',
            'Two strips (h = 1): 1 × (0/2 + 1 + 4/2) = 3.000',
            'Four strips (h = 0.5): 0.5 × 5.5 = 2.750',
            'Error 0.333, then 0.083: about four times smaller',
          ],
        },
      },
      { say: "Two lessons. The rule runs high here because the curve bends upward, so chords lie above it. And halving the gap cuts the error to about a quarter." },
      { say: "We tested on x² because its exact area is known. A tool you trust on a known answer is one you can trust where there is none." },
      {
        lab: {
          title: 'Trapezoids on the model shelf',
          at: 2,
          intro: 'Visit the model shelf. There is a wooden curve with strips of string you can pull straight across its top.',
          steps: [
            { do: 'Lay the string across a curve that bends upward', see: 'The string lies above the wood between the pegs. The trapezoids hold slightly more area than the curve does.' },
            { do: 'Lay it across a curve that bends downward, like a hill', see: 'Now the string sits below the wood. The trapezoids are slightly short of the true area.' },
            { do: 'Compare the garden bed with these curves', ask: 'The bed’s edges bulge outward between the measuring points, like a hill. Is the trapezoid estimate likely high or low?', replies: ['Low: the chords cut inside the bulge', 'High: the chords cut outside it', 'Exactly right'], right: 0, why: 'A bulge bends downward, like a hill. Chords between pegs lie below it, so the trapezoids miss a thin sliver and the estimate is a little low.' },
          ],
          record: 'In your own words: how does the bending of a curve tell you whether the trapezoid rule is high or low?',
          after: 'Up-bending gives a high estimate, down-bending a low one. That tells you which way to put your margin.',
        },
      },
      {
        say: "So her estimate is probably a touch low. Round up, add a margin, and ask the supplier how loads are sold: by the half yard, or by the scoop.",
        board: {
          title: 'The order',
          lines: [
            'Estimate: 2.81 cubic yards',
            'Likely a little low, and soil settles',
            'Add about 10%: 2.81 × 1.1 ≈ 3.1 cubic yards',
            'Ask the supplier what size load they deliver',
          ],
        },
      },
      {
        check: {
          ask: 'You halve the strip width in a trapezoid estimate. About what happens to the error for a smooth curve?',
          replies: ['It halves', 'It drops to about a quarter', 'It stays the same', 'It doubles'],
          right: 1,
          why: 'The error shrinks with the square of the strip width. On x² it went from 0.333 to 0.083, a quarter. That is why a finer table is a cheap way to get a better answer.',
        },
      },
      { pause: 'Any questions? Anything about turning measured numbers into a quantity to order is fair game.' },
      {
        solve: {
          title: 'Another bed',
          prompt: 'A second bed is 20 ft long. Widths measured every 5 ft are 0, 8, 10, 6 and 0 ft. Use the trapezoid rule for the area, in square feet.',
          answer: 120,
          unit: 'square feet',
          hints: [
            'Here h = 5, and the ends are both 0.',
            'Area = 5 × (0/2 + 8 + 10 + 6 + 0/2) = 5 × 24.',
          ],
          solution: 'Area ≈ h × (w₀/2 + w₁ + w₂ + w₃ + w₄/2) = 5 × (0 + 8 + 10 + 6 + 0) = 5 × 24 = 120 ft².',
        },
      },
      {
        solve: {
          title: 'On your own: cubic yards',
          prompt: 'That 120 ft² bed gets mulch 4 inches deep. How many cubic yards is that? Remember 4 inches is 1/3 ft. Give two decimals.',
          answer: 1.48,
          unit: 'cubic yards',
          tolerance: 0.02,
          hints: [
            'Volume = 120 × (1/3) = 40 cubic feet.',
            'Divide by 27 cubic feet per cubic yard.',
          ],
          solution: '120 ft² × 1/3 ft = 40 ft³. 40 ÷ 27 ≈ 1.48 yd³. With a 10% margin, about 1.63 yd³.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would go from a tape measure and a notebook to the amount of soil to order. Name each step.',
          look: ['measure', 'trapezoid', 'depth', 'cubic', 'margin', 'supplier'],
          model: 'Measure the widths at equal gaps, use the trapezoid rule for the area, multiply by depth, convert to cubic yards, add a margin, and ask the supplier how it sells.',
        },
      },
      { say: "Surveyors, engineers and contractors do this every week, often in a spreadsheet. Next: small angles, and when an approximation is good enough." },
    ],
    recap: [
      'When the curve is only measured, estimate the area with the trapezoid rule: h × (half the ends + all the middles).',
      'Convert to the unit that is sold: a cubic yard is 27 cubic feet. Round up and add a margin.',
      'A curve bending up makes the rule too high, bending down too low. Halving the strip width cuts the error to about a quarter.',
    ],
    words: [
      { term: 'trapezoid rule', means: 'estimating an area by adding trapezoids under a measured curve' },
      { term: 'numerical integration', means: 'estimating an integral from numbers instead of a formula' },
      { term: 'cubic yard', means: 'a volume of 27 cubic feet, a common unit for soil and concrete' },
      { term: 'margin', means: 'extra added to an estimate to cover error and waste' },
    ],
    homework: {
      deed: 'Estimate an irregular shape’s area with the trapezoid rule in a spreadsheet',
      how: '1. Draw an irregular shape like a leaf or a puddle outline on paper, or use a floor mat. 2. With a ruler, measure its width every 2 cm (or every 6 inches) along its length. 3. In Google Sheets or Excel, put the positions in one column and the widths in the next, add =(B2+B3)/2*(A3-A2) down the strips, and SUM them. 4. Redo it with every other measurement and see how much the answer moves. Save the sheet.',
      link: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-integration-new/ab-6-2/a/riemann-sums-review',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math202-11',
    title: 'On the job: when is an approximation good enough?',
    minutes: 13,
    goals: [
      'Use a Taylor polynomial in place of a function and state its error',
      'Find the largest input for which an approximation stays within a tolerance',
      'Write a short engineering note that says what the approximation costs',
    ],
    steps: [
      {
        say: "Engineers replace hard functions with simple ones, then say how wrong that is. A friend is building a pendulum clock and asks what swing is safe.",
        board: {
          title: 'The Request',
          lines: [
            'A pendulum clock: period T = 2π √(L/g)',
            'That formula assumes small swings',
            'The friend asks: how big a swing is too big?',
            'We will answer with a series and its error',
          ],
        },
      },
      { say: 'The exact motion has sin θ in it. The simple formula replaces sin θ with θ, the angle in radians. Radians matter. In degrees the replacement is wrong.' },
      {
        say: 'Why is that fair? The Taylor series for sine starts with θ. The first term alone is the approximation, and the next term tells you the mistake.',
        board: {
          title: 'Sine near zero',
          lines: [
            'sin θ = θ − θ³/3! + θ⁵/5! − …',
            'Approximation: sin θ ≈ θ',
            'The series alternates and its terms shrink',
            'So the error is at most the next term, θ³/6',
          ],
        },
      },
      { say: 'That bound is the engineer’s tool. It does not need the exact sine at all. You can say how wrong you are before you check against anything.' },
      { say: "Notice what we did not do. We never computed sin 0.3 to check. The series told us the size of the mistake in advance, and that is its real value." },
      {
        check: {
          ask: 'At θ = 0.3 radians, the error in sin θ ≈ θ is at most about what?',
          replies: ['0.3', '0.0045', '0.027', '0.00003'],
          right: 1,
          why: 'The bound is θ³/6 = 0.027/6 = 0.0045. The actual error is 0.3 − sin 0.3 ≈ 0.00448, almost exactly the bound.',
        },
      },
      {
        say: 'Percentages are what clients understand. The relative error is the error divided by the value. For sine it comes to about θ squared over six.',
        board: {
          title: 'Relative error',
          lines: [
            'relative error ≈ (θ³/6)/θ = θ²/6',
            'θ = 0.1745 (10°):  0.1745²/6 ≈ 0.5%',
            'θ = 0.5236 (30°):  0.5236²/6 ≈ 4.6%',
            'Always convert degrees to radians first',
          ],
        },
      },
      { say: 'To convert, multiply degrees by π over 180. Ten degrees is 0.1745 radians. Thirty degrees is 0.5236, a bit more than half a radian.' },
      { say: "Calculators have a degree mode and a radian mode. If your series answers look wrong, check the mode before you check anything else." },
      {
        lab: {
          title: 'Polynomials chasing the sine',
          at: 1,
          intro: 'Go to the chalk wall, where Chidi has graphed sine and drawn the line y = x and a cubic over it.',
          steps: [
            { do: 'Look at the line y = x against sine near zero', see: 'The two curves lie on top of each other close to the origin. By x = 1 the line is visibly higher than the sine curve.' },
            { do: 'Add the cubic, x − x³/6', see: 'The cubic hugs sine much farther out, far past x = 1 before a gap shows. One more term buys a lot of range.' },
            { do: 'Read off the gap at x = 0.5', ask: 'sin 0.5 is about 0.4794. What is the error of the line y = x there?', replies: ['About 0.0206', 'About 0.5', 'About 0.0002'], right: 0, why: 'The line gives 0.5 and sine is 0.4794, so the error is 0.0206. The bound θ³/6 = 0.125/6 ≈ 0.0208 agrees.' },
          ],
          record: 'In your own words: what does adding one more term of a Taylor series buy you?',
          after: 'Each added term widens the range where the polynomial is a good stand-in.',
        },
      },
      { say: 'Now answer the friend’s question. Ask: how large can the swing be before the error is above one percent? That is θ squared over six equal to 0.01.' },
      {
        say: 'Solve for θ: θ² = 0.06, so θ is about 0.245 radians. Convert it back to degrees by multiplying by 180 over π.',
        board: {
          title: 'The largest swing for 1% error',
          lines: [
            'θ²/6 ≤ 0.01  →  θ² ≤ 0.06',
            'θ ≤ 0.245 radians',
            '0.245 × 180/π ≈ 14°',
            'Up to about 14° the sine is within 1% of θ',
          ],
        },
      },
      {
        check: {
          ask: 'Which angle is out of range if you need sin θ ≈ θ within 1%?',
          replies: ['5°', '8°', '12°', '20°'],
          right: 3,
          why: 'The limit is about 14°. Twenty degrees is 0.349 rad, and 0.349²/6 ≈ 2%. The smaller angles are all inside the limit.',
        },
      },
      { pause: 'Any questions? Ask about radians, the error bound, or why relative error is the number clients care about.' },
      {
        say: "One more fact for the clock. Its period grows a little with the swing: T is about T₀(1 + θ₀²/16), with the amplitude θ₀ in radians. Also a series.",
        board: {
          title: 'Period and amplitude',
          lines: [
            'T ≈ T₀ (1 + θ₀²/16)   (θ₀ in radians)',
            '10° = 0.1745 rad:  θ₀²/16 ≈ 0.00190',
            '5° = 0.0873 rad:   θ₀²/16 ≈ 0.00048',
            'A clock runs a day = 86,400 seconds',
          ],
        },
      },
      {
        solve: {
          title: 'Error bound',
          prompt: 'Use the alternating-series bound θ³/6 to find the largest possible error in sin θ ≈ θ at θ = 0.2 radians. Give the answer to four decimals.',
          answer: 0.0013,
          tolerance: 0.0001,
          hints: [
            '0.2³ = 0.008.',
            '0.008 ÷ 6 ≈ 0.001333.',
          ],
          solution: 'Error ≤ θ³/6 = 0.008/6 ≈ 0.00133. The true error is 0.2 − sin 0.2 ≈ 0.00133 too, so the bound is tight.',
        },
      },
      {
        solve: {
          title: 'On your own: seconds a day',
          prompt: 'A clock’s swing drifts from 10° down to 5°. Its period shrinks by 0.00190 − 0.00048 = 0.00142 as a fraction. How many seconds a day does that change it, in 86,400 seconds? Nearest second.',
          answer: 123,
          unit: 'seconds',
          tolerance: 3,
          hints: [
            'Multiply the fractional change by 86,400.',
            '0.001428 × 86,400 ≈ 123.',
          ],
          solution: '(0.1745²/16 − 0.0873²/16) = 0.001904 − 0.000476 = 0.001428. Times 86,400 s is about 123 s a day, two minutes. Real clocks therefore keep the amplitude steady.',
          after: 'Two minutes a day from a swing change that looks tiny. That is why clockmakers care.',
        },
      },
      {
        explain: {
          ask: 'Explain to the friend, in plain words, why the clock formula is only good for small swings and how small is small.',
          look: ['sin', 'radians', 'series', 'error', 'percent', 'small'],
          model: 'The formula replaces sin θ by θ, which is the first term of its series. The error grows like θ³/6, so under about 14 degrees it stays within 1%, and beyond that it grows quickly.',
        },
      },
      { say: "Write it up as a short note: the approximation, its range, its cost. Next, a manager asks how long a product lasts, and an integral runs to infinity." },
    ],
    recap: [
      'A Taylor polynomial can stand in for a function. For an alternating series, the error is at most the first term left out.',
      'sin θ ≈ θ works for θ in radians. Its relative error is about θ²/6, which is within 1% up to about 14 degrees.',
      'A good engineering note states the approximation, the range it holds, and what it costs when pushed.',
    ],
    words: [
      { term: 'approximation', means: 'a simpler stand-in for something exact, used when its error is small enough' },
      { term: 'radian', means: 'the angle unit calculus needs: 180 degrees is π radians' },
      { term: 'tolerance', means: 'the amount of error an application can accept' },
      { term: 'relative error', means: 'the error divided by the true value, often shown as a percent' },
      { term: 'amplitude', means: 'the size of a swing, measured from the middle position' },
    ],
    homework: {
      deed: 'Time a homemade pendulum and compare it with the formula',
      how: '1. Tie a washer or small weight to a string about 1 m long. Measure from the pivot to the weight in meters, L. 2. Hold the pivot steady and let it swing about 10° to each side. Time 20 swings with a phone stopwatch and divide by 20. 3. Compare with T = 2π√(L/9.8). 4. Write two sentences on the difference and on why a swing under about 14° is the safe range. Keep your numbers. Do this in a clear space.',
      link: 'https://www.khanacademy.org/science/physics/work-and-energy/simple-harmonic-motion-with-calculus/a/simple-harmonic-motion-of-a-pendulum',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math202-12',
    title: 'On the job: lifetimes, warranties and improper integrals',
    minutes: 14,
    goals: [
      'Evaluate an improper integral with a limit, and say when one converges',
      'Use an exponential model to find survival and failure probabilities',
      'Write a warranty recommendation that states its model and its assumption',
    ],
    steps: [
      {
        say: "A manager asks: our lamps last 1000 hours on average, so how many fail in the first month? It is a calculus question about an area that never ends.",
        board: {
          title: 'The Request',
          lines: [
            'Lamp life T in hours, average 1000',
            'Model: density f(t) = (1/1000) e^(−t/1000)',
            'P(T > t) is the area under f from t to infinity',
            'The manager wants a warranty period',
          ],
        },
      },
      { say: 'That area stretches forever to the right. It is an improper integral. The trick is to stop at b, compute, and then see what happens as b grows.' },
      { say: "Infinity is never plugged in. It is always a limit, and that habit will keep you from errors in every later course, in series as well as integrals." },
      {
        say: 'Replace the infinity with a letter, integrate, then take the limit. If the limit is a number, the integral converges to that number.',
        board: {
          title: 'An improper integral',
          lines: [
            '∫ from 1 to ∞ of 1/x² dx = lim ∫ from 1 to b',
            '= lim (1 − 1/b) = 1   converges',
            '∫ from 1 to ∞ of 1/x dx = lim ln b = ∞   diverges',
            'Same cutoff as p-series: p > 1 converges',
          ],
        },
      },
      { say: 'This is the cousin of the p-series test. 1/x² has a finite area to infinity, and 1/x does not. Same borderline, same answer.' },
      {
        check: {
          ask: 'Which improper integral converges?',
          replies: ['∫ from 1 to ∞ of 1/√x dx', '∫ from 1 to ∞ of 1/x dx', '∫ from 1 to ∞ of 1/x³ dx', '∫ from 1 to ∞ of x dx'],
          right: 2,
          why: 'Like p-series, 1/xᵖ converges to infinity only when p > 1. Here p = 3, and the value is 1/2. The first has p = 1/2, the second p = 1, and the last grows.',
        },
      },
      {
        say: 'Now the lamps. The chance a lamp lasts longer than t is the area from t to infinity. With the exponential density, that area has a clean answer.',
        board: {
          title: 'Survival of a lamp',
          lines: [
            'P(T > t) = ∫ from t to ∞ of (1/1000) e^(−s/1000) ds',
            '= lim [−e^(−s/1000)] from t to b',
            '= e^(−t/1000)',
            'P(T > 500) = e^(−0.5) ≈ 0.607',
          ],
        },
      },
      { say: 'Read it out. About 61 in 100 lamps last past 500 hours. The chance of failing by t is the rest: 1 minus e to the minus t over 1000.' },
      { say: "The model has one number, the mean. That is why it is popular in reliability work, and also why you must say when it is a simplification." },
      {
        lab: {
          title: 'The survival table',
          at: 1,
          intro: 'At the chalk wall, Chidi has typed the lamp model into a table, the way a quality analyst would in a spreadsheet using EXP.',
          steps: [
            { do: 'Read the table at 500 and 1000 hours', see: 'At 500 hours 0.607 survive. At 1000 hours, the average life, only 0.368 survive. More than half fail before the average.' },
            { do: 'Read it at 2000 and 3000 hours', see: 'At 2000 hours 0.135 survive, and at 3000 hours 0.050. The curve falls fast and then flattens, a long tail.' },
            { do: 'Compare the average with the middle', ask: 'About half the lamps fail by 693 hours, below the 1000-hour average. Why?', replies: ['A few long-lived lamps pull the average up', 'The model is wrong', 'Averages are always lower'], right: 0, why: 'The long tail has a few lamps lasting many thousands of hours, which drags the average above the median. Skewed data do this all the time.' },
          ],
          record: 'In your own words: why can half the lamps fail before the average life?',
          after: 'The average is a long-run balance point. It is not what a typical lamp does.',
        },
      },
      {
        say: 'Now the warranty. The manager will accept 10% failing under warranty. Solve for the time when 1 minus e to the minus t over 1000 is 0.10.',
        board: {
          title: 'Warranty time',
          lines: [
            '1 − e^(−t/1000) = 0.10',
            'e^(−t/1000) = 0.90',
            't = −1000 ln 0.90 ≈ 105 hours',
            'A one-month warranty is about 720 hours',
          ],
        },
      },
      { say: 'So 10% fail by about 105 hours. Half a year of use is far past that. This is a model, so say its limits out loud in the report.' },
      {
        check: {
          ask: 'The model assumes lamps are equally likely to fail at any age. If lamps really wear out, the model is…',
          replies: ['Exact', 'Too pessimistic early and too optimistic late', 'Better than the data', 'Useless for everything'],
          right: 1,
          why: 'Wear-out means few early failures and many late ones, but the model gives a steady rate. It overstates early failure and understates late failure. State it, and check with real test data.',
        },
      },
      { pause: 'Any questions? Improper integrals, the model, or how a warranty number gets chosen are all fair.' },
      {
        solve: {
          title: 'Survival at 1500 hours',
          prompt: 'Use P(T > t) = e^(−t/1000). What fraction of lamps last longer than 1500 hours? Give three decimals.',
          answer: 0.223,
          tolerance: 0.002,
          hints: [
            'Put t = 1500, so the exponent is −1.5.',
            'e^(−1.5) ≈ 0.2231.',
          ],
          solution: 'P(T > 1500) = e^(−1.5) ≈ 0.2231, about 22% of lamps survive past 1500 hours.',
        },
      },
      {
        solve: {
          title: 'On your own: a stricter warranty',
          prompt: 'The manager decides only 10% of lamps may fail under warranty. That is the time t with 1 − e^(−t/1000) = 0.10. Give t in hours, to the nearest hour.',
          answer: 105,
          unit: 'hours',
          tolerance: 1,
          hints: [
            'e^(−t/1000) = 0.9, so −t/1000 = ln 0.9.',
            'ln 0.9 ≈ −0.10536.',
          ],
          solution: 't = −1000 ln 0.9 ≈ 105.4 hours. So 105 hours is the longest warranty with at most 10% claims, if the model holds.',
        },
      },
      {
        say: 'Last piece: the report. A good one is five lines. Say the model, the result, the assumption, what data would confirm it, and the recommendation.',
        board: {
          title: 'Your note to the manager',
          lines: [
            'Model: exponential, mean 1000 h',
            'Result: 10% fail by about 105 h; 61% last past 500 h',
            'Assumption: constant failure rate, not wear-out',
            'Next: compare with test data before fixing a warranty',
          ],
        },
      },
      {
        note: {
          prompt: 'Write a three-line note to a manager giving the warranty result, the model you used, and one doubt about it.',
          example: 'With a mean life of 1000 hours, about 10% fail by 105 hours. That assumes a constant failure rate. Real lamps may wear out, so please compare with test data first.',
        },
      },
      { say: 'That ends On the Job. Next unit: your own project. You will measure something from your life and use calculus to compute it.' },
    ],
    recap: [
      'An improper integral is a limit: integrate to b, then let b grow. ∫ from 1 to ∞ of 1/xᵖ converges only when p > 1.',
      'For an exponential lifetime with mean m, P(T > t) = e^(−t/m). Failure by t is 1 − e^(−t/m).',
      'A warranty recommendation names the model, the result and the assumption, and asks for real data before it is final.',
    ],
    words: [
      { term: 'improper integral', means: 'an integral with an infinite limit, found as a limit' },
      { term: 'probability density', means: 'a curve whose area over an interval is the probability of landing there' },
      { term: 'survival probability', means: 'the chance something lasts past a given time' },
      { term: 'median', means: 'the middle value, half below and half above' },
      { term: 'warranty', means: 'a promise to repair or replace within a period' },
    ],
    homework: {
      deed: 'Build a survival table for a product and write a three-line note',
      how: '1. Pick a product with a stated life, such as a bulb or battery that lists hours. Treat that number as the mean m, and say that this is a simplification. 2. In Google Sheets or Excel, make a column of hours (0, 100, 200 up to 3m) and a second column =EXP(-A2/m). 3. Find the time when 10% have failed with =-m*LN(0.9). 4. Write a three-line note giving the number, the model and one doubt. Save the sheet.',
      link: 'https://www.khanacademy.org/math/ap-calculus-bc/bc-integration-new/bc-6-10/v/improper-integral-with-infinite-bounds',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math202-13',
    title: 'Your project: plan a volume by slices',
    minutes: 14,
    goals: [
      'Choose an object and a way to measure its radius at equal heights',
      'Plan the slices, the table and a guess of the answer before measuring',
      'Say how you will check the result, and how wrong it could be',
    ],
    steps: [
      {
        say: "This is your project. Over four lessons you will do what a surveyor or packaging engineer does: find the volume of a curved object with calculus.",
        board: {
          title: 'Your Project: Volume by Slices',
          lines: [
            'Pick a round object at home: a bottle, a pot, a mug',
            'Measure its radius at equal heights',
            'Add up the disks in a spreadsheet',
            'Check the answer by pouring in water',
          ],
        },
      },
      { say: "It costs nothing, it is safe, and at the end you hold a sheet, a photo and a one-page report. That is something to show an employer." },
      {
        say: 'Choose with care. You need round cross-sections, an opening you can pour into, and a body you can wrap with string. Avoid anything fragile or heavy.',
        board: {
          title: 'Choosing your object',
          lines: [
            'Round in cross-section, plastic or metal, not glass',
            'Holds water and is open at the top',
            'Curves: a bottle, a vase, a pot or a bowl, not a plain can',
            'A can is a good test run: the answer is πr²h',
          ],
        },
      },
      { say: "Why avoid a plain can? Its radius never changes, so there is no calculus. But a can is a case where you know the answer, so it can test your method." },
      {
        say: "To measure the radius, wrap string round the object, mark where it closes, and lay it on a ruler. That is C. The radius is C over 2π.",
        board: {
          title: 'From string to radius',
          lines: [
            'C = 2π r,  so  r = C / (2π)',
            'Example: C = 25.1 cm',
            'r = 25.1 / 6.283 = 3.99 cm',
            'Use the same height marks on every measurement',
          ],
        },
      },
      {
        check: {
          ask: 'The string around a bottle measures 31.4 cm. What is the radius?',
          replies: ['10.0 cm', '5.0 cm', '15.7 cm', '98.6 cm'],
          right: 1,
          why: 'r = C/(2π) = 31.4/6.283 ≈ 5.0 cm. Dividing by π alone gives the diameter, 10 cm. Multiplying by π would give nonsense.',
        },
      },
      { say: 'Mark the heights with a pencil or tape every so often. Equal gaps are essential, because the trapezoid rule you used for the garden bed needs them.' },
      {
        say: 'Here is Sam’s plan. Sam picked a vase 16 cm tall, split it into 8 equal slices of 2 cm, and so takes 9 measurements.',
        board: {
          title: 'Sam’s table (the plan)',
          lines: [
            'Height H = 16 cm,  slices n = 8,  gap h = H/n = 2 cm',
            'Heights y: 0, 2, 4, 6, 8, 10, 12, 14, 16',
            'Measure C at each y, then r = C/(2π)',
            'Columns: y | C | r | area πr²',
          ],
        },
      },
      { say: 'Always one more measurement than slices. Eight gaps need nine marks, because both ends count. Counting the gaps and not the marks is a classic slip.' },
      {
        check: {
          ask: 'An object is 20 cm tall and you want 8 slices. What gap h do you use?',
          replies: ['2 cm', '2.5 cm', '3 cm', '8 cm'],
          right: 1,
          why: 'h = H/n = 20/8 = 2.5 cm, so you mark at 0, 2.5, 5, and so on up to 20. That is nine marks for eight slices.',
        },
      },
      { say: 'Next, predict before you measure. A guess you made first lets you tell whether the measured answer is sensible. Professionals do this on every job.' },
      { say: "Think of your guess as a fence. If the final answer lands outside it, something went wrong in the measuring, and you go and look." },
      {
        lab: {
          title: 'A vase cut into rings',
          at: 0,
          intro: 'Come to the demonstration table. A wooden vase there is stacked from rings, each ring one slice, so you can see where the disks come from.',
          steps: [
            { do: 'Lift the top ring off and look at it', see: 'It is a thin round disk, with a radius a little smaller than the ring below. Each ring is one slice of height 2 cm.' },
            { do: 'Pick the widest and the narrowest rings', see: 'The widest ring has radius about 4.5 cm and the narrowest, at the top, about 2.6 cm. The true volume must lie between two cylinders.' },
            { do: 'Bound the volume', ask: 'The vase is 16 cm tall. A cylinder of radius 4.5 cm that tall holds π × 4.5² × 16 ≈ 1,018 cm³. What does that tell you?', replies: ['The vase holds less than 1,018 cm³', 'The vase holds exactly 1,018 cm³', 'The vase holds more than 1,018 cm³'], right: 0, why: 'The vase fits inside the widest cylinder, so its volume is below 1,018. The narrowest cylinder, radius 2.6, gives about 340 as a floor.' },
          ],
          record: 'In your own words: why does the volume of the object lie between two cylinders you can compute?',
          after: 'Between 340 and 1,018 is a wide range, but it already catches big mistakes. Your guess goes inside it.',
        },
      },
      {
        say: 'Last, how wrong could you be? Volume depends on r squared, so a small error in the radius counts twice. Plan for that now, not after.',
        board: {
          title: 'How wrong could I be?',
          lines: [
            'V depends on r², so a 1% error in r is about 2% in V',
            '1 mm too small on r = 4 cm:  2 × 0.1/4 = 5% in V',
            'String sag, a slack wrap, or a tilted ruler all matter',
            'Goal: within 5% of the poured water',
          ],
        },
      },
      {
        check: {
          ask: 'Which volume is impossible for Sam’s vase, 16 cm tall with radius between 2.6 and 4.5 cm?',
          replies: ['500 cm³', '780 cm³', '1,100 cm³', '900 cm³'],
          right: 2,
          why: 'The most the vase could hold is the widest cylinder, about 1,018 cm³. 1,100 is more than that, so it must be a mistake. The others are all inside the allowed range.',
        },
      },
      { pause: 'Any questions? Ask about choosing the object, the string method, or the plan before we write it down.' },
      {
        solve: {
          title: 'Radius from a string',
          prompt: 'The string around your pot at one height measures 25.1 cm. What is the radius, in cm? Give two decimals.',
          answer: 3.99,
          unit: 'cm',
          tolerance: 0.02,
          hints: [
            'Use r = C/(2π). 2π is about 6.283.',
            '25.1 ÷ 6.283 ≈ 3.99.',
          ],
          solution: 'r = C/(2π) = 25.1 / 6.2832 ≈ 3.995, so 3.99 cm to two decimals.',
        },
      },
      {
        solve: {
          title: 'On your own: how wrong?',
          prompt: 'Your radius is about 4.0 cm and you may be off by 0.1 cm. Volume goes with r². About what percent error in volume could that cause? Use 2 × (0.1/4.0) × 100.',
          answer: 5,
          unit: 'percent',
          tolerance: 0.2,
          hints: [
            '0.1 ÷ 4.0 = 0.025, that is 2.5% in r.',
            'Doubling gives 5%.',
          ],
          solution: 'Relative error in r is 0.1/4.0 = 2.5%. Because V depends on r², the relative error in V is about twice that, 5%.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a plan of 3 to 5 sentences: what object you chose, its height and your slice gap, how you will measure the radius, and how you will check the volume.',
          starter: '',
          tests: [
            { name: 'Between 30 and 120 words', words: [30, 120] },
            { name: 'Names the height or slice gap', uses: 'height|tall|gap|slice', flags: 'i' },
            { name: 'Says how the radius is measured', uses: 'string|circumference|ruler|tape', flags: 'i' },
            { name: 'Says how the volume is checked', uses: 'pour|water|measuring cup|cup|jug', flags: 'i' },
          ],
          hints: [
            'Start with the object and its height, then the gap between slices.',
            'Then the string method, then pouring water into a measuring cup to check.',
          ],
          solution: 'I chose a plastic water bottle, 20 cm tall, and I will take 8 slices of 2.5 cm each. At every mark I will wrap string round it, read the circumference on a ruler and divide by 2π for the radius. I will add up the disks in a spreadsheet. To check the answer I will pour water into a measuring cup and compare.',
          after: 'That plan is your contract with yourself. Keep it and follow it.',
        },
      },
      {
        note: {
          prompt: 'Write your guess for the volume of your object before measuring it, and how you got it.',
          example: 'My bottle is 20 cm tall and about 4 cm in radius, so a cylinder would hold about 1,000 mL. It narrows, so I guess 850 mL.',
        },
      },
      { say: 'Next lesson you do it: measure, build the sheet, and test the sheet on a shape whose volume you already know.' },
    ],
    recap: [
      'Choose a round, safe, open object. The string gives the circumference C, and the radius is C/(2π).',
      'Plan equal slices: gap h = H/n, with n + 1 measurements. Guess the volume first, between two cylinders.',
      'Volume goes with r², so a small radius error counts double. Decide how you will check, and what error is acceptable.',
    ],
    words: [
      { term: 'circumference', means: 'the distance round a circle, 2πr' },
      { term: 'cross-section', means: 'the shape you see when you slice an object straight through' },
      { term: 'slice', means: 'one thin piece of the object, about one disk tall' },
      { term: 'prediction', means: 'a guess made before measuring, to judge the result against' },
    ],
    homework: {
      deed: 'Choose your object and write your measurement plan and table',
      how: '1. Choose a round, plastic or metal, open object that you can pour water into. 2. Measure its inside height in cm. Pick an even number of slices, 8 is good, and work out the gap h = H/n. 3. In a spreadsheet or on paper, make a table with columns height y, circumference C, radius r, and area πr², with a row for each mark. 4. Guess the volume, and write down how you got it. Save the plan.',
      link: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-applications-of-integration-new/ab-8-7/a/disc-method',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math202-14',
    title: 'Your project: measure and build the sheet',
    minutes: 14,
    goals: [
      'Take careful, repeatable measurements and enter them in a spreadsheet',
      'Add up disks with the trapezoid rule using spreadsheet formulas',
      'Test the sheet on a shape whose exact volume you know',
    ],
    steps: [
      {
        say: 'Today you do the work. Measure carefully, build the sheet, and, before you trust it, test it on a cone. A tool you have not tested is a guess.',
        board: {
          title: 'Doing It',
          lines: [
            '1. Measure C at every mark, twice',
            '2. Enter y and C in the sheet',
            '3. Formulas: r, area, trapezoid strips, total',
            '4. Test the formulas on a known shape',
          ],
        },
      },
      { say: 'Measuring first. Wrap the string flat, with no twist, pulled snug but not tight. Mark where it closes with a fingernail, then lay it along the ruler.' },
      { say: "Hold the object still on a table. Use a pencil to mark each height on its side before any string goes on, so every wrap sits at the same level." },
      {
        say: 'Your sheet should look like this before any formula goes in. Plain columns, units in the headings, one row for each mark, and the raw numbers kept.',
        board: {
          title: 'Layout of the sheet',
          lines: [
            'Row 1 headings: y (cm) | C (cm) | r (cm) | area (cm²) | strip',
            'One row per mark, from y = 0 up to y = H',
            'Raw circumferences C typed exactly as measured',
            'Formulas go in the other columns, never over the raw data',
          ],
        },
      },
      { say: 'Measure each height twice and write both. If the two differ by more than a millimeter, measure again. That is a habit of every careful technician.' },
      { say: "Write the numbers on paper first, then type them. A typing slip in a sheet is hard to see later, and a paper record lets you check it." },
      {
        say: 'Now the sheet. Put heights in column A and radii in column B. In column C compute the area of each disk. Then add a column for each strip.',
        board: {
          title: 'Sam’s sheet: the formulas',
          lines: [
            'B2:  =C2/(2*PI())      radius from circumference',
            'C2:  =PI()*B2^2        area of the disk, cm²',
            'D3:  =(C2+C3)/2*(A3-A2)   volume of one strip, cm³',
            'D11: =SUM(D3:D10)      total volume in cm³ (= mL)',
          ],
        },
      },
      { say: 'Units. Area comes out in square centimeters, and times a gap in centimeters gives cubic centimeters. One cubic centimeter is exactly one milliliter.' },
      { say: "Glance down your own area column before the cone test. The biggest area should sit where the object is widest. If it does not, a number was mistyped." },
      {
        check: {
          ask: 'In the sheet, what does =(C2+C3)/2*(A3-A2) compute?',
          replies: ['The area of one disk', 'The volume of one strip between two marks', 'The total volume', 'The radius'],
          right: 1,
          why: 'It averages the two end areas and multiplies by the gap in height. That is the trapezoid rule on one strip, a thin slab with volume in cm³. SUM then adds the strips.',
        },
      },
      {
        lab: {
          title: 'Reading Sam’s sheet',
          at: 1,
          intro: 'At the chalk wall, Chidi has copied Sam’s sheet. Read it from the top, the way a reviewer would.',
          steps: [
            { do: 'Read the radius column', see: 'Sam’s radii in cm are 3.0, 3.6, 4.1, 4.4, 4.5, 4.4, 4.0, 3.4, 2.6. They swell to the middle and narrow toward the top, like a vase.' },
            { do: 'Read the area column', see: 'The areas π r² are 28.3, 40.7, 52.8, 60.8, 63.6, 60.8, 50.3, 36.3, 21.2 cm². Notice they grow and shrink faster than the radii, because of the square.' },
            { do: 'Add the strips', ask: 'Sam’s strips add to 780 cm³. What is that in milliliters?', replies: ['780 mL', '7.8 mL', '78,000 mL'], right: 0, why: 'One cm³ is one mL, so 780 cm³ is 780 mL. It is a vase that holds about three quarters of a liter.' },
          ],
          record: 'In your own words: why do the areas change faster than the radii?',
          after: 'The square makes a 10% change in radius into about a 21% change in area. Keep that in mind when you measure.',
        },
      },
      { say: "Now the test. Run the same formulas on a shape with a known answer, a cone. If the sheet gets it nearly right for a reason you understand, trust it." },
      {
        say: "A cone of radius 4 cm and height 12 cm has volume one-third π r² h. Find it exactly, then run the sheet with only three strips.",
        board: {
          title: 'Testing on a cone',
          lines: [
            'Exact: V = (1/3) π (4²)(12) = 64π ≈ 201.06 cm³',
            'Sheet, 3 strips (h = 4): radii 4, 2.67, 1.33, 0',
            'Areas: 50.3, 22.3, 5.6, 0',
            'Sheet gives about 212.2 cm³, 5.5% too high',
          ],
        },
      },
      {
        check: {
          ask: 'The sheet gives 212 cm³ for a cone of exact volume 201 cm³. What is the best next step?',
          replies: ['Decide the formulas are broken and start again', 'Halve the strip gap and see if the answer moves toward 201', 'Round the answer to 200 and move on', 'Change the radii until it says 201'],
          right: 1,
          why: 'The trapezoid rule runs high when the area curve bends upward, and coarse strips make it worse. If a finer table moves the answer toward 201, the formulas are fine. Never change data to fit.',
        },
      },
      { pause: 'Any questions? Spreadsheet formulas, units and the cone test are all fair game.' },
      {
        solve: {
          title: 'A small sheet by hand',
          prompt: 'A jar is measured at heights 0, 5, 10 and 15 cm with radii 3, 4, 4 and 3 cm. Use the trapezoid rule on the disk areas π r². Give the volume in cm³, to the nearest cm³.',
          answer: 644,
          unit: 'cm³',
          tolerance: 3,
          hints: [
            'The gap is 5 cm. The areas are π times 9, 16, 16 and 9.',
            'V = 5 × (9π/2 + 16π + 16π + 9π/2) = 5 × 41π.',
          ],
          solution: 'Areas: 9π, 16π, 16π, 9π. Trapezoid: 5 × (4.5π + 16π + 16π + 4.5π) = 5 × 41π = 205π ≈ 644 cm³.',
        },
      },
      {
        solve: {
          title: 'On your own: the cone’s exact volume',
          prompt: 'A cone has radius 4 cm and height 12 cm. Compute its exact volume (1/3)π r² h, in cm³ to one decimal. This is the number your sheet is tested against.',
          answer: 201.1,
          unit: 'cm³',
          tolerance: 0.3,
          hints: [
            'π r² h = π × 16 × 12 = 192π.',
            'One third of 192π is 64π ≈ 201.06.',
          ],
          solution: 'V = (1/3) π (16)(12) = 64π ≈ 201.06, so 201.1 cm³.',
          after: 'A tool is checked on a known case before it is used on an unknown one.',
        },
      },
      {
        note: {
          prompt: 'Write down any measurement that worried you, and what you did about it.',
          example: 'The string slipped near the neck of the bottle, so I measured that height three times and used the middle value.',
        },
      },
      { say: 'Keep your raw numbers, even the ones you replaced. They are part of the record. Next, the real test: pour the water and compare.' },
    ],
    recap: [
      'Measure each height twice, with snug, untwisted string and the same marks every time. Keep the raw numbers.',
      'In the sheet: radius = C/(2π), area = π r², one trapezoid per strip, then SUM. One cm³ is one mL.',
      'Test the sheet on a known shape first. If a cone comes out a little high, halve the gap and see if it improves.',
    ],
    words: [
      { term: 'formula', means: 'a spreadsheet instruction that starts with = and computes from other cells' },
      { term: 'strip', means: 'the slab of the object between two neighboring marks' },
      { term: 'raw data', means: 'the measurements as first written, before any cleaning up' },
      { term: 'test case', means: 'a problem with a known answer used to check a method' },
    ],
    homework: {
      deed: 'Measure your object, build the sheet, and test it on a cone',
      how: '1. At every mark from your plan, wrap string round the object, mark where it closes, and measure it on a ruler. Do each twice. 2. In Google Sheets or Excel, enter the heights and circumferences, then add the radius, area, strip and total formulas from the lesson. 3. Test the same sheet on a cone of radius 4 and height 12 and see how close it gets to 201.1. 4. Write down your volume in mL. Save the sheet and a photo of your object.',
      link: 'https://support.google.com/docs/answer/3093377',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math202-15',
    title: 'Your project: check it and make it better',
    minutes: 14,
    goals: [
      'Compare your estimate with a poured volume and give the percent error',
      'Halve the step and use Simpson’s rule to improve the estimate',
      'List the real sources of error and fix the biggest one',
    ],
    steps: [
      {
        say: "You have a number. Now find out whether it deserves belief. Pour the water in, compare, then improve the estimate without new measurements.",
        board: {
          title: 'Check and Improve',
          lines: [
            '1. Pour the water, read the volume',
            '2. Percent error = |estimate − true| / true',
            '3. Halve the step, then combine (Simpson)',
            '4. Find the biggest source of error',
          ],
        },
      },
      { say: 'How to pour. Fill the object to the brim over a sink with a measuring cup, then pour that water back into the cup and read the level at eye height.' },
      { say: "Wipe the rim first and pour slowly. A spill during the pour is the most common way to lose twenty milliliters in one go." },
      { say: "Read the bottom of the curved surface. Water clings to the walls, so a few milliliters are always lost. That is a real error source." },
      {
        say: 'Percent error is the size of the gap as a share of the true value. Sam’s sheet said 780.2, and the poured water read 790.',
        board: {
          title: 'Sam’s first check',
          lines: [
            'Estimate (sheet): 780.2 mL.  Poured: 790 mL',
            'Gap = 9.8 mL',
            'Percent error = 9.8 / 790 = 1.2%',
            'Goal was within 5%, so Sam met it',
          ],
        },
      },
      {
        check: {
          ask: 'Sam’s estimate is 780 mL and the poured volume is 790 mL. What is the percent error?',
          replies: ['About 0.1%', 'About 1.3%', 'About 10%', 'About 13%'],
          right: 1,
          why: 'The gap is 10 mL, and 10 divided by the true volume, 790, is about 1.3%. Dividing by the estimate gives nearly the same here, but by convention use the true value.',
        },
      },
      { say: 'Now improve it for free. Use only every other measurement and compute again. That uses a gap of 4 cm instead of 2 and gives a coarser estimate.' },
      { say: "Write both estimates down, each with the gap that made it. Two numbers and the step behind each tell a reader exactly what you did." },
      {
        lab: {
          title: 'Halving the step',
          at: 2,
          intro: 'At the model shelf, Chidi has two strings across the same wooden vase profile, one with big strips and one with strips half the size.',
          steps: [
            { do: 'Read Sam’s coarse estimate, gap 4 cm', see: 'Using marks at 0, 4, 8, 12 and 16 cm gives 765.8 mL. That is 24 mL below the poured volume.' },
            { do: 'Read Sam’s fine estimate, gap 2 cm', see: 'Using all nine marks gives 780.2 mL, 10 mL below. The finer strips cut the gap by more than half.' },
            { do: 'Combine them', ask: 'Simpson’s rule is (4 × fine − coarse)/3. What does it give with 780.2 and 765.8?', replies: ['About 785.0 mL', 'About 773 mL', 'About 1,546 mL'], right: 0, why: '4 × 780.2 = 3,120.8. Subtract 765.8 to get 2,355.0. Divide by 3 for 785.0. It lands closer to the poured 790 than either estimate alone.' },
          ],
          record: 'In your own words: why should the finer estimate be better, and what does Simpson’s rule add?',
          after: 'Simpson’s rule is the trapezoid rule with the leading error removed. It costs only a bit of arithmetic.',
        },
      },
      {
        say: "Why does it work? Halving the gap cuts the trapezoid error to about a quarter. Two estimates with that ratio let you cancel most of it.",
        board: {
          title: 'Simpson from two trapezoids',
          lines: [
            'T(h) = coarse,  T(h/2) = fine',
            'Error of fine ≈ ¼ of the error of coarse',
            'Better = (4 · fine − coarse) / 3',
            'Sam: (4 × 780.2 − 765.8)/3 ≈ 785.0 mL',
          ],
        },
      },
      {
        check: {
          ask: 'After combining, your estimate barely changes from the fine one. What does that most likely mean?',
          replies: ['The strips were already fine enough', 'The sheet is broken', 'The object is not round', 'Water is hard to measure'],
          right: 0,
          why: 'If coarse and fine nearly agree, the strips are small enough and the rule is no longer the main error. Your measurements and the pouring are then what limit you.',
        },
      },
      { say: "Be honest about where leftover error lives. For Sam it was not the rule. It was the string, the pouring, and radii rounded to a tenth of a centimeter." },
      { say: "One more habit: never nudge a number until the answer matches. Find the cause, change it for a stated reason, and write down what changed." },
      {
        say: 'Make a list of the sources, then rank them by size. Fix only the biggest one. That is how an engineer spends a limited hour.',
        board: {
          title: 'Where did the error come from?',
          lines: [
            'String slack or sag: radius too big or small',
            'Rounding radii to 0.1 cm: 2 × 0.05/4 = 2.5% worst case',
            'Water clinging and the meniscus: a few mL',
            'Rule error: a few mL, and Simpson reduces it',
          ],
        },
      },
      { pause: 'Any questions? Ask about percent error, Simpson’s rule or how to find the biggest source of error in your own numbers.' },
      {
        solve: {
          title: 'Simpson on Sam’s numbers',
          prompt: 'Sam’s fine estimate is 780.2 mL and the coarse is 765.8 mL. Compute (4 × fine − coarse) / 3, to one decimal.',
          answer: 785,
          unit: 'mL',
          tolerance: 0.3,
          hints: [
            '4 × 780.2 = 3,120.8.',
            '3,120.8 − 765.8 = 2,355.0, then divide by 3.',
          ],
          solution: '(4 × 780.2 − 765.8)/3 = (3,120.8 − 765.8)/3 = 2,355.0/3 = 785.0 mL.',
        },
      },
      {
        solve: {
          title: 'On your own: the final percent error',
          prompt: 'Sam’s improved estimate is 785.0 mL and the poured volume is 790 mL. What is the percent error, to two decimals?',
          answer: 0.63,
          unit: 'percent',
          tolerance: 0.03,
          hints: [
            'The gap is 790 − 785.0 = 5.0 mL.',
            '5 ÷ 790 × 100 ≈ 0.63.',
          ],
          solution: 'Gap = 5.0 mL. Percent error = 5/790 × 100 ≈ 0.63%. From 1.2% to 0.63% with no new measurement.',
          after: 'Half the error, and no new measurements. That is the point of a better method.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would decide whether your answer is good, and what you would do first if it were off by more than 5%.',
          look: ['pour', 'percent', 'error', 'halve', 'string', 'check'],
          model: 'Compare with the poured volume and compute the percent error. If it is over 5%, halve the step to see whether the rule is the cause, then recheck the biggest measurement error, usually the string and the rounding.',
        },
      },
      { say: 'Next lesson you finish: a one-page report, a line for your résumé, and what to study next.' },
    ],
    recap: [
      'Pour the water and read it at eye level. Percent error is |estimate − true| ÷ true.',
      'Halving the gap cuts trapezoid error to about a quarter. Combine with (4 × fine − coarse)/3 for Simpson’s rule.',
      'List the sources of error, rank them, and fix the biggest first. When two estimates agree, the rule is no longer the limit.',
    ],
    words: [
      { term: 'percent error', means: 'the gap between an estimate and the true value, as a percent of the true value' },
      { term: 'Simpson’s rule', means: 'a better estimate built from a fine and a coarse trapezoid result' },
      { term: 'meniscus', means: 'the curved top of water in a container' },
      { term: 'source of error', means: 'a reason an estimate could be off, such as slack string or rounding' },
    ],
    homework: {
      deed: 'Pour out your object, find the percent error, and improve the estimate',
      how: '1. Fill your object to the brim over a sink, pour it into a measuring cup and read the volume at eye level. 2. In your sheet, compute the percent error against your estimate. 3. Compute a coarse estimate with every other mark, and then the Simpson combination (4 × fine − coarse)/3. Compute its percent error too. 4. List three sources of error, rank them, and write what you would change. Save the sheet.',
      link: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-integration-new/ab-6-2/a/riemann-sums-review',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math202-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page report that someone else can follow and check',
      'Describe the project honestly on a résumé and in an interview',
      'Name the next courses and tools that build on this class',
    ],
    steps: [
      {
        say: "A result nobody can read is a result nobody can use. Today your sheet becomes a one-page report, a résumé line, and a story you can tell.",
        board: {
          title: 'Finishing and Showing',
          lines: [
            'A one-page report with the sheet attached',
            'One honest résumé bullet',
            'A 60-second story for an interview',
            'What to study next',
          ],
        },
      },
      { say: 'Start with the report. A reader should learn five things in this order: the question, the method, the result, the check, and the limits.' },
      {
        say: 'Here is Sam’s report in outline. Each part is one or two sentences, a table or a photo. The whole thing fits one page.',
        board: {
          title: 'A one-page report',
          lines: [
            'Question: how much does this vase hold?',
            'Method: radius at 9 heights, disks, trapezoid and Simpson',
            'Result: 785 mL, from sheet; poured: 790 mL, 0.6% off',
            'Limits: string precision ±1 mm; thin-walled plastic only',
          ],
        },
      },
      { say: "Put the table of heights and radii on the page, or attach the sheet. A reader who can recompute your number will trust it much more." },
      { say: "If your report names a number, it names the unit next to it, every time. A bare 785 could be milliliters, liters or cubic inches." },
      {
        check: {
          ask: 'Which sentence belongs under “Limits” in the report?',
          replies: ['The method is very accurate', 'Radii were measured to about 1 mm with string, so the result is good to about 1 to 2%', 'My answer is exactly 785.0 mL', 'Calculus always gives the right answer'],
          right: 1,
          why: 'Limits say how far to trust the number and why. Claiming exactness, or accuracy with no reason, is what a reader will not believe. A stated, specific error range earns trust.',
        },
      },
      {
        say: 'Now the résumé. One line, built from a verb, what you did, the tools, and a number. And it must be completely true. Never stretch a bullet.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what + tools + result',
            'Computed the volume of a vase from 9 string measurements',
            'using disk integration and Simpson’s rule in Google Sheets;',
            'estimate within 0.6% of the poured volume',
            'Skills line: calculus, numerical integration, spreadsheets',
          ],
        },
      },
      { say: "Say what it was. It is a personal project, not a job, and employers like that. Put it under Projects, with a link to your sheet if you can." },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet, 15 to 45 words, about your project. Use an action verb, name the tools, and give one true number. Do not use the words passionate or responsible for.',
          starter: '',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Names the calculus or the method', uses: 'integr|volume|disk|trapezoid|Simpson|calculus', flags: 'i' },
            { name: 'Names a tool', uses: 'spreadsheet|sheets|excel|ruler|string', flags: 'i' },
            { name: 'Has a number', uses: '[0-9]' },
            { name: 'Avoids filler words', lacks: 'passionate|responsible for', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as measured, computed or modeled.',
            'Add the tool, such as Google Sheets, and your percent error as the number.',
          ],
          solution: 'Computed the volume of a vase from nine string measurements using disk integration and Simpson’s rule in Google Sheets; the estimate came within 0.6% of the poured volume.',
          after: 'That is a bullet an employer can picture. Keep it true and keep it short.',
        },
      },
      { say: 'For an interview, tell the story in sixty seconds. A good shape is: the problem, what I did, what went wrong, and what I learned.' },
      {
        say: 'The part about what went wrong matters most. Interviewers know every real project has a slip. A calm account of yours is a sign of a careful person.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Problem: I wanted the volume of a curved object',
            'Action: string, a sheet, disks added by the trapezoid rule',
            'Snag: 1.2% off, so I halved the step and used Simpson',
            'Lesson: test on a known shape first; state your error',
          ],
        },
      },
      { pause: 'Any questions? Ask about the report, the bullet or the story, or about how to describe the project to a particular reader.' },
      {
        check: {
          ask: 'In an interview, how should you describe the part of the project that did not go smoothly?',
          replies: ['Leave it out so the project sounds perfect', 'State what went wrong, what you changed and what you learned', 'Blame the equipment and move on', 'Say it was all easy'],
          right: 1,
          why: 'Every real project has a snag. A calm, specific account of yours shows care and honesty. Leaving it out sounds rehearsed, and blaming tools sounds like you did not look.',
        },
      },
      {
        solve: {
          title: 'How much did it move?',
          prompt: 'Halving the step moved Sam’s estimate from 765.8 to 780.2 mL. As a percent of 780.2, how much did it move? Two decimals.',
          answer: 1.85,
          unit: 'percent',
          tolerance: 0.05,
          hints: [
            '780.2 − 765.8 = 14.4 mL.',
            '14.4 ÷ 780.2 × 100 ≈ 1.85.',
          ],
          solution: 'The change is 14.4 mL. 14.4/780.2 × 100 ≈ 1.85%. Reporting this tells the reader the answer is stable to about a couple of percent.',
          after: 'A number that stays put when you refine it is a number worth reporting.',
        },
      },
      {
        say: "What next? Calculus III takes all this to many variables: double and triple integrals. Linear algebra comes in alongside it.",
        board: {
          title: 'What to learn next',
          lines: [
            'Calculus III: integrals over regions and solids',
            'Differential equations: models that change with time',
            'Probability: densities and expected values',
            'Numerical methods: error, step size, better rules',
          ],
        },
      },
      { say: 'For your own practice, try the project again on a differently shaped object, or write the sheet as a small program. The ideas will carry over.' },
      {
        note: {
          prompt: 'Write your own 60-second story in four lines: the problem, what you did, a snag, and what you learned.',
          example: 'I wanted a vase’s volume. I measured it with string and built a sheet. It was 1.2% off, so I halved the step and used Simpson. I learned to test on a known shape first.',
        },
      },
      { say: 'You have finished Calculus II. You can integrate, slice, sum series and use them on real work. Keep the sheet. It is yours.' },
    ],
    recap: [
      'A one-page report: the question, the method, the result, the check, and the limits, with the table so a reader can recompute it.',
      'A résumé bullet is a verb, what you did, the tools and one true number. State that it is a personal project.',
      'Tell the story as problem, action, snag, lesson. Next: Calculus III, differential equations, probability or numerical methods.',
    ],
    words: [
      { term: 'report', means: 'a short written account of a question, method and result' },
      { term: 'résumé', means: 'a one-page list of your work, projects, skills and education' },
      { term: 'portfolio', means: 'a collection of your work to show others' },
      { term: 'limits', means: 'the part of a report that says how far the result can be trusted' },
    ],
    homework: {
      deed: 'Write your one-page report and your résumé bullet, and show them to someone',
      how: '1. Write a one-page report with five parts: question, method, result, check and limits. Put your table or a photo of the object on it. 2. Write one résumé bullet that is completely true, with a number. 3. Save the sheet and the report together in one folder. 4. Show the report to one person, a friend, a teacher or a relative, and ask what was unclear. Fix one thing they name.',
      link: 'https://www.khanacademy.org/college-careers-more/career-content/resume-help',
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
  {
    ask: 'Which step should come first for ∫ (x² + 5)/(x − 1) dx?',
    replies: ['Substitute u = x² + 5', 'Integrate by parts with u = x² + 5', 'Divide the top by the bottom', 'Split into A/x² + B/(x − 1)'],
    right: 2,
    why: 'The top has a higher degree than the bottom, so divide first. x² + 5 = (x + 1)(x − 1) + 6, which leaves x + 1 + 6/(x − 1), and each piece is easy.',
  },
  {
    ask: 'Doing parts twice on ∫ eˣ sin x dx gives I = eˣ sin x − eˣ cos x − I. What is I?',
    replies: ['½ eˣ (sin x − cos x) + C', 'eˣ (sin x − cos x) + C', '0', '½ eˣ (sin x + cos x) + C'],
    right: 0,
    why: 'Move I to the left: 2I = eˣ sin x − eˣ cos x, so I = ½ eˣ (sin x − cos x) + C. Forgetting the half is the usual slip.',
  },
  {
    ask: 'The string round your bottle reads 31.4 cm. About what is the bottle’s radius?',
    replies: ['10.0 cm', '5.0 cm', '15.7 cm', '98.6 cm'],
    right: 1,
    why: 'r = C/(2π) = 31.4/6.283 ≈ 5.0 cm. Dividing by π alone gives the diameter, 10 cm.',
  },
  {
    ask: 'The region between y = x² and y = x is spun about the line y = 2. What is the outer radius at x?',
    replies: ['x − 2', '2 − x', 'x² + 2', '2 − x²'],
    right: 3,
    why: 'The axis is above the region, and the farther edge is the lower curve, y = x². The distance from it to y = 2 is 2 − x². The inner radius is 2 − x.',
  },
  {
    ask: 'The alternating series 1 − 1/8 + 1/27 − … (terms 1/n³) is added up. How many terms guarantee an error of at most 0.001?',
    replies: ['9', '10', '99', '999'],
    right: 0,
    why: 'The error is at most the first omitted term, 1/(n + 1)³. We need (n + 1)³ ≥ 1000, so n + 1 = 10 and n = 9. With 9 terms the first omitted term is 1/1000.',
  },
  {
    ask: 'A job needs 90,000 J of work. A pump delivers 300 W of useful power. About how long does it take?',
    replies: ['30 s', '3,000 s', '300 s', '27,000,000 s'],
    right: 2,
    why: 'Time is work divided by power: 90,000/300 = 300 s, five minutes. Multiplying gives the absurd 27 million. A real pump needs a margin for efficiency.',
  },
  {
    ask: 'Widths of a bed measured every 3 ft are 2, 4, 6 and 2 ft. What does the trapezoid rule give for the area?',
    replies: ['42 ft²', '36 ft²', '28 ft²', '12 ft²'],
    right: 1,
    why: 'Ends count half: 3 × (2/2 + 4 + 6 + 2/2) = 3 × 12 = 36 ft². Counting the ends in full gives 42, a common slip.',
  },
  {
    ask: 'What does ∫ from 2 to ∞ of 1/x² dx equal?',
    replies: ['1/2', '2', 'It diverges', '1/4'],
    right: 0,
    why: 'The integral is lim (1/2 − 1/b) = 1/2 as b grows. Since the power is 2, which is more than 1, it converges. The 1/x version would diverge.',
  },
  {
    ask: 'Using relative error ≈ θ²/6, about how large is the error in sin θ ≈ θ at θ = 0.6 radians?',
    replies: ['0.6%', '1.2%', '36%', '6%'],
    right: 3,
    why: 'θ² = 0.36, and 0.36/6 = 0.06, so about 6%. The true figure is about 6.3%. That is too big for most tolerances, so the small-angle shortcut is not safe here.',
  },
  {
    ask: 'Your volume sheet gives 212 cm³ for a cone whose exact volume is 201 cm³. What is the best next step?',
    replies: ['Throw away the formulas', 'Halve the strip gap and see if the answer moves toward 201', 'Round it to 200', 'Change the radii until it matches'],
    right: 1,
    why: 'Coarse trapezoids run high where the area curve bends up. A finer table that moves toward 201 shows the formulas work. Changing data to fit is never correct.',
  },
];
