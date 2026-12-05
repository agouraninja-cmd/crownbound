// MATH 101 — College Algebra. Professor Rina Tambunan, the Lantern Room, in
// the Hall of Mathematics & Physics. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math101-1',
    title: 'Solving equations and inequalities',
    minutes: 12,
    goals: [
      'Solve a linear equation step by step, and check the answer',
      'Clear fractions, and spot values a variable can never take',
      'Solve a linear inequality, flipping the sign when you must',
    ],
    steps: [
      {
        say: "Welcome to College Algebra. Nobody is bad at math; people are just taught it in a hurry. We will not hurry.",
        board: {
          title: 'Solving Equations and Inequalities',
          lines: [
            'An equation is a balance',
            'Undo, step by step, on both sides',
            'Fractions, and a variable below the line',
            'Inequalities: the one rule that changes',
          ],
        },
      },
      { say: 'An equation says two things are equal. Think of a balance scale. Whatever you do to one side, you do to the other, and it stays level.' },
      {
        say: 'Here is the whole method in one example. Copy it down, every step.',
        board: {
          title: 'Solve 3x + 7 = 22',
          lines: [
            '3x + 7 = 22',
            '3x = 15        subtract 7 from both sides',
            'x = 5          divide both sides by 3',
            'Check: 3(5) + 7 = 15 + 7 = 22  ✓',
          ],
        },
      },
      { say: 'Notice the order. To build 3x + 7, you multiply by 3, then add 7. To undo it, go backward: take away the 7 first, then divide by 3.' },
      { say: "Jonah, by the chalk wall, failed algebra twice. Now he tutors it. His secret: write every step, even the obvious ones, then plug the answer back in." },
      {
        check: {
          ask: 'Solve 5 − 2x = 11.',
          replies: ['x = 3', 'x = −3', 'x = 8', 'x = −8'],
          right: 1,
          why: 'Subtract 5 from both sides: −2x = 6. Divide by −2: x = −3. Check: 5 − 2(−3) = 5 + 6 = 11. The minus sign belongs to the 2x.',
        },
      },
      {
        say: 'When x is on both sides, gather the x terms on one side first. Then it is the same two moves as before.',
        board: {
          title: 'x on both sides',
          lines: [
            '4x − 9 = x + 9',
            '3x − 9 = 9      subtract x from both sides',
            '3x = 18         add 9 to both sides',
            'x = 6           Check: 24 − 9 = 15 and 6 + 9 = 15  ✓',
          ],
        },
      },
      {
        say: "Fractions scare people. Don't fight them. Get rid of them: multiply every term by the least common denominator.",
        board: {
          title: 'Clear the fractions',
          lines: [
            'x/3 + x/4 = 7',
            'The LCD of 3 and 4 is 12. Multiply EVERY term by 12:',
            '4x + 3x = 84',
            '7x = 84, so x = 12',
            'Check: 12/3 + 12/4 = 4 + 3 = 7  ✓',
          ],
        },
      },
      { say: 'Every term, on both sides. Multiplying the fractions and forgetting the 7 is the slip I see most often.' },
      {
        say: "Now x in a denominator. Before anything else, write down what x can't be. Division by zero is never allowed.",
        board: {
          title: 'A variable below the line',
          lines: [
            'Solve 6/x = 3/(x − 2)',
            'Excluded: x ≠ 0 and x ≠ 2',
            'Multiply both sides by x(x − 2):  6(x − 2) = 3x',
            '6x − 12 = 3x, so 3x = 12, and x = 4',
            'Check: 6/4 = 1.5 and 3/(4 − 2) = 1.5  ✓',
          ],
        },
      },
      { say: 'If your answer turns out to be an excluded value, throw it out. It is called an extraneous solution. Sometimes nothing is left: no solution.' },
      { pause: 'Any questions so far? Equations with fractions are worth asking about now, before they pile up.' },
      {
        say: 'An inequality has a whole range of answers. You solve it just like an equation, with one exception.',
        board: {
          title: 'Inequalities',
          lines: [
            'Multiply or divide by a NEGATIVE: flip the sign',
            '−2x < 8',
            'x > −4        divided by −2, so < became >',
            'Test x = 0:  −2(0) = 0 < 8  ✓',
            'Test x = −5: −2(−5) = 10 < 8 is false, so −5 is out  ✓',
          ],
        },
      },
      { say: 'Why flip? 2 < 3 is true. Multiply both sides by −1 and you get −2 and −3. Now −2 is the bigger one. Negatives reverse the order.' },
      {
        check: {
          ask: 'Solve 7 − 3x ≥ 1.',
          replies: ['x ≥ 2', 'x ≤ 2', 'x ≥ −2', 'x ≤ −2'],
          right: 1,
          why: 'Subtract 7: −3x ≥ −6. Divide by −3 and flip: x ≤ 2. Test x = 0: 7 ≥ 1 is true, and 0 ≤ 2, so it agrees.',
        },
      },
      { say: 'Now the payoff. Real problems arrive in words. Name the unknown, write what the words say in symbols, then solve.' },
      {
        solve: {
          title: 'Months at the gym',
          prompt: 'A gym charges a $49 sign-up fee plus $25 a month. You have $300 to spend on it. What is the greatest whole number of months you can pay for? Let m be the months: `49 + 25m ≤ 300`.',
          answer: 10,
          unit: 'months',
          hints: [
            'Subtract 49 from both sides: 25m ≤ 251.',
            'Divide by 25: m ≤ 10.04. You can only pay for whole months.',
          ],
          solution: '49 + 25m ≤ 300. Subtract 49: 25m ≤ 251. Divide by 25: m ≤ 10.04. The greatest whole number of months is 10. Check: 49 + 25(10) = $299, under $300; 11 months would be $324.',
          after: 'Ten months. Notice the answer was not 10.04. The words decide what a sensible answer looks like.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps for solving a linear equation, and the one rule that changes for an inequality.',
          example: 'Gather x on one side. Undo adding, then undo multiplying, on both sides. Check by plugging in. With an inequality, flip the sign if I multiply or divide by a negative.',
        },
      },
      { say: 'Every equation you meet this term is solved with these moves. Do the same thing to both sides, and always check.' },
    ],
    recap: [
      'Undo what was done to x in reverse order, doing the same thing to both sides. Then plug your answer back in.',
      'Clear fractions by multiplying every term by the LCD. With x in a denominator, list the excluded values first.',
      'An inequality solves like an equation, but multiplying or dividing by a negative flips the sign.',
      'A word problem: name the unknown, write the words as symbols, solve, and ask whether the answer makes sense.',
    ],
    words: [
      { term: 'equation', means: 'a statement that two expressions are equal, like 3x + 7 = 22' },
      { term: 'solution', means: 'a value of the variable that makes the equation or inequality true' },
      { term: 'least common denominator (LCD)', means: 'the smallest number every denominator divides into; multiplying by it clears fractions' },
      { term: 'excluded value', means: 'a value the variable cannot take because it would make a denominator zero' },
      { term: 'extraneous solution', means: 'an answer the algebra produces that does not work in the original equation' },
      { term: 'inequality', means: 'a statement using <, >, ≤ or ≥; its solutions are a whole range of numbers' },
    ],
    homework: {
      deed: 'Solve a real savings goal of yours with an equation',
      how: 'Pick something you want and its price. Write what you have now (h) and what you can save each week (s). Solve h + s·w = price for w, round up to whole weeks, and check it by plugging in. Then solve x/2 + x/3 = 10 and 3 − 2x ≤ 9, and check each. (Answers: x = 12; x ≥ −3.)',
      link: 'https://openstax.org/details/books/college-algebra-2e',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math101-2',
    title: 'Functions and their graphs',
    minutes: 12,
    goals: [
      'Use function notation: evaluate f(x) for a given input',
      'Find the slope and intercept of a line, and say what they mean',
      'Read a graph: intercepts, rising and falling, and the vertical line test',
    ],
    steps: [
      {
        say: 'Today: functions. They are the idea every later math class is built on, so we will take them slowly.',
        board: {
          title: 'Functions and Their Graphs',
          lines: [
            'A function: each input gives exactly one output',
            'f(x) notation',
            'Slope and intercept',
            'Reading what a graph says',
          ],
        },
      },
      { say: 'A function is a rule that takes an input and gives back exactly one output. A vending machine: press B4, and you get one thing, every time.' },
      {
        say: 'We name a function with a letter and write its input in parentheses.',
        board: {
          title: 'Function notation',
          lines: [
            'f(x) = 2x + 3',
            'f(4) = 2(4) + 3 = 11',
            'f(−1) = 2(−1) + 3 = 1',
            'Read f(4) as "f of 4": the output when x is 4',
            'f(4) does NOT mean f times 4',
          ],
        },
      },
      {
        check: {
          ask: 'If g(x) = x² − 1, what is g(−3)?',
          replies: ['8', '−10', '−7', '5'],
          right: 0,
          why: '(−3)² = 9, because a negative times a negative is positive. Then 9 − 1 = 8. Writing −3² = −9 gives −10, the most common slip.',
        },
      },
      { say: 'The domain is every input the rule allows. The range is every output it can give back.' },
      {
        say: 'Two things limit a domain: math that breaks, and the real situation.',
        board: {
          title: 'Domain',
          lines: [
            'f(x) = 1/(x − 5)     domain: every x except 5',
            'g(x) = √x            domain: x ≥ 0 (for real outputs)',
            'In a real problem, the situation limits it too:',
            'hours worked or items sold cannot be negative',
          ],
        },
      },
      { say: "A graph is a picture of every input and its output: each point (x, y) means f(x) = y. That is Descartes' idea, cut into the lantern above us." },
      { say: 'For a straight line, the key number is the slope: how much y changes each time x goes up by 1. Rise over run.' },
      {
        say: 'Here is how to find it from any two points, and the form of a line it lives in.',
        board: {
          title: 'Slope and intercept',
          lines: [
            'slope m = (y2 − y1) / (x2 − x1)',
            'y = mx + b: m is the slope, b is where it crosses the y-axis',
            'm > 0 rises left to right; m < 0 falls; m = 0 is flat',
            'Points (1, 4) and (3, 10): m = (10 − 4)/(3 − 1) = 3',
          ],
        },
      },
      { say: 'Look at the slope ladder by the wall. Each rod is tagged with its slope. The bigger the number, the steeper the rod climbs.' },
      {
        lab: {
          title: 'Graphing a taxi fare',
          at: 2,
          intro: "Come over to the graph table. A taxi charges $3 to start plus $2 a mile. Let's draw that function: f(x) = 3 + 2x.",
          steps: [
            { do: 'Fill in the table', see: 'At 0 miles, $3. At 1 mile, $5. At 2 miles, $7. At 4 miles, $11.' },
            { do: 'Pin the four points to the grid', see: 'The pins fall in a perfectly straight line, climbing to the right. For each mile to the right, the line rises $2.' },
            {
              do: 'Lay the ruler through the pins',
              ask: 'Where does the line cross the vertical axis?',
              replies: ['At $3', 'At $2', 'At $0'],
              right: 0,
              why: 'At 0 miles you still pay the $3 to start. The y-intercept is the starting value: b = 3.',
            },
            {
              do: 'Measure rise over run',
              ask: 'What is the slope, and what does it mean here?',
              replies: ['3 dollars per mile', '2 dollars per mile', '1/2 mile per dollar'],
              right: 1,
              why: 'From (1, 5) to (2, 7) the rise is 2 and the run is 1. A slope is a rate: $2 more for each extra mile.',
            },
            {
              do: 'Predict a 10-mile ride',
              ask: 'What is f(10)?',
              replies: ['$20', '$30', '$23'],
              right: 2,
              why: 'f(10) = 3 + 2(10) = 23. Extend the ruler to 10 miles and the graph says the same. They are one function.',
            },
          ],
          record: 'In your own words: what do the slope and the intercept mean for the taxi ride?',
          after: 'Slope is a rate and the intercept is a starting value. That is how you read almost every straight line in the real world.',
        },
      },
      { say: 'One more test. If any vertical line crosses a graph twice, it is not a function: one input would have two outputs.' },
      {
        check: {
          ask: 'Which of these is NOT a function of x?',
          replies: ['y = 3x − 1', 'y = x²', 'the circle x² + y² = 25', 'y = 7'],
          right: 2,
          why: 'At x = 3 the circle has y = 4 and y = −4: two outputs. y = 7 is fine: every input gives the same single output, 7.',
        },
      },
      {
        say: 'Read a graph left to right, like a sentence. Here is what to look for.',
        board: {
          title: 'Reading a graph',
          lines: [
            'x-intercept: where the graph meets the x-axis (y = 0)',
            'y-intercept: where x = 0; its height is f(0)',
            'Increasing: rises left to right. Decreasing: falls',
            'Maximum or minimum: the top of a hill, the floor of a valley',
          ],
        },
      },
      { pause: 'Questions? Slope and notation come back in every lesson from here, so ask anything that felt shaky.' },
      {
        solve: {
          title: 'A phone plan as a line',
          prompt: 'A phone plan costs a fixed fee plus a price per gigabyte. Using 2 GB costs $35 a month; using 5 GB costs $50. Write it as `C(g) = mg + b`. What is b, the cost at 0 GB?',
          answer: 25,
          unit: 'dollars',
          hints: [
            'Find the slope first: m = (50 − 35)/(5 − 2).',
            'm = 5. Put the point (2, 35) in: 35 = 5(2) + b. Solve for b.',
          ],
          solution: 'm = (50 − 35)/(5 − 2) = 15/3 = 5 dollars per GB. Then 35 = 5(2) + b, so b = 35 − 10 = 25. C(g) = 5g + 25. Check with the other point: C(5) = 25 + 25 = 50 ✓.',
          after: 'b = $25 is the base fee you pay even with no data. The slope, $5, is the price of each gigabyte.',
        },
      },
      {
        explain: {
          ask: 'Explain what the 5 and the 25 in C(g) = 5g + 25 mean for someone paying this phone bill.',
          look: ['slope', 'per', 'gigabyte', 'fee', 'intercept'],
          model: 'The 5 is the slope: each extra gigabyte adds $5 to the bill. The 25 is the y-intercept: the base fee you pay even if you use no data.',
        },
      },
      { say: 'A line has the same slope everywhere. Next lesson the graph bends, like the parabola the lantern throws on the floor.' },
    ],
    recap: [
      'A function gives exactly one output for each input. f(4) means the output when the input is 4.',
      'Slope = rise over run = (y2 − y1)/(x2 − x1). In y = mx + b, m is a rate and b is the starting value.',
      'The domain is the inputs allowed: no zero denominators, no square roots of negatives, nothing the situation forbids.',
      'A graph fails the vertical line test if some vertical line meets it twice; then it is not a function.',
    ],
    words: [
      { term: 'function', means: 'a rule that gives exactly one output for each input' },
      { term: 'f(x)', means: 'function notation: the output of f when the input is x' },
      { term: 'domain', means: 'the set of inputs a function allows' },
      { term: 'range', means: 'the set of outputs a function can produce' },
      { term: 'slope', means: 'rise over run: how much y changes when x increases by 1' },
      { term: 'y-intercept', means: 'where a graph crosses the y-axis; the value f(0)' },
      { term: 'vertical line test', means: 'if some vertical line meets a graph twice, the graph is not a function' },
    ],
    homework: {
      deed: 'Graph a real bill of yours as a line',
      how: 'Find a cost in your life with a fixed fee plus a rate: a phone plan, a ride, a utility bill, a subscription. Write it as C(x) = mx + b. Make a table of four points and graph it on paper or in the free Desmos calculator. Write one sentence on what m means and one on what b means.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math101-3',
    title: 'Quadratics and polynomials',
    minutes: 13,
    goals: [
      'Solve a quadratic equation by factoring and by the quadratic formula',
      'Find a parabola\'s zeros, y-intercept and vertex, and sketch it',
      'Read a polynomial\'s degree, zeros and end behavior',
    ],
    steps: [
      {
        say: 'Today the graph bends. We meet the quadratic, the first curve, and its larger family, the polynomials.',
        board: {
          title: 'Quadratics and Polynomials',
          lines: [
            'ax² + bx + c: the parabola',
            'Solving by factoring',
            'The quadratic formula',
            'Polynomials: degree, zeros, ends',
          ],
        },
      },
      { say: 'A quadratic has an x² term: f(x) = ax² + bx + c, with a not zero. Its graph is a parabola, like the curve the lantern throws on the floor.' },
      { say: 'If a is positive, the parabola opens up like a cup. If a is negative, it opens down like a hill. A thrown ball traces the hill.' },
      {
        say: 'To solve a quadratic equation, first try factoring.',
        board: {
          title: 'Solve x² − 6x + 8 = 0',
          lines: [
            'Find two numbers that multiply to 8 and add to −6: −2 and −4',
            '(x − 2)(x − 4) = 0',
            'Zero product: x − 2 = 0 or x − 4 = 0',
            'x = 2 or x = 4',
            'Check: 4 − 12 + 8 = 0 ✓ and 16 − 24 + 8 = 0 ✓',
          ],
        },
      },
      { say: 'The zero product property is the whole trick. If two things multiply to zero, at least one of them must be zero.' },
      { say: 'So it only works with zero on one side. If you have x² − 6x = −8, add 8 to both sides first. Then factor.' },
      {
        check: {
          ask: 'Solve x² + x − 12 = 0.',
          replies: ['x = 3 or x = 4', 'x = −3 or x = 4', 'x = 3 or x = −4', 'x = 12 or x = −1'],
          right: 2,
          why: 'You need two numbers that multiply to −12 and add to 1: 4 and −3. So (x + 4)(x − 3) = 0, and x = −4 or x = 3.',
        },
      },
      {
        lab: {
          title: 'Sketching a parabola',
          at: 2,
          intro: "Come to the graph table. I've drawn the parabola y = x² − 6x + 8 on the grid. Let's read everything it tells us.",
          steps: [
            { do: 'Trace where it meets the x-axis', see: 'The curve crosses the x-axis at 2 and at 4: the very solutions you just found by factoring.' },
            {
              do: 'Read where it crosses the y-axis',
              ask: 'What is the y-intercept?',
              replies: ['−6', '8', '2'],
              right: 1,
              why: 'Put x = 0: 0 − 0 + 8 = 8. For any quadratic ax² + bx + c, the y-intercept is c.',
            },
            {
              do: 'Find the lowest point',
              ask: 'The vertex sits halfway between the two zeros. Where is it?',
              replies: ['(3, 1)', '(4, 0)', '(3, −1)'],
              right: 2,
              why: 'Halfway between 2 and 4 is x = 3. Then y = 9 − 18 + 8 = −1. The vertex is (3, −1), the bottom of the cup.',
            },
            { do: 'Fold the grid paper along x = 3', see: 'The two halves of the curve land exactly on each other. A parabola is symmetric about the vertical line through its vertex.' },
          ],
          record: 'Sketch this parabola in your notebook. Mark its zeros, its y-intercept and its vertex.',
          after: 'Zeros, intercept, vertex and which way it opens. With those four, you can sketch any parabola by hand.',
        },
      },
      {
        say: 'Factoring is quick when it works, but many quadratics will not factor nicely. The quadratic formula always works.',
        board: {
          title: 'The quadratic formula',
          lines: [
            'For ax² + bx + c = 0:   x = (−b ± √(b² − 4ac)) / (2a)',
            'Discriminant: D = b² − 4ac',
            'D > 0: two real solutions.  D = 0: one.  D < 0: none real',
            'The vertex is at x = −b / (2a)',
          ],
        },
      },
      { say: 'The ± means two answers: one with plus, one with minus. The discriminant under the root tells you how many to expect before you start.' },
      { say: 'The vertex formula gives the middle of the curve. For x² − 6x + 8, −b/(2a) = 6/2 = 3, the same x we found by folding. Put it in to get y.' },
      {
        check: {
          ask: 'How many real solutions does x² + 2x + 5 = 0 have?',
          replies: ['Two', 'One', 'None'],
          right: 2,
          why: 'D = 2² − 4(1)(5) = 4 − 20 = −16. No real number squared is negative, so there are no real solutions. The parabola never touches the x-axis.',
        },
      },
      { pause: 'Any questions? The formula is worth memorizing. You will use it for years, in physics, finance and code.' },
      {
        solve: {
          title: 'When does the ball land?',
          prompt: 'A ball is thrown upward from 6 feet above the ground. Its height after t seconds is `h(t) = −16t² + 32t + 6` feet. When does it hit the ground? Give t in seconds, to two decimal places.',
          answer: 2.17,
          tolerance: 0.01,
          unit: 'seconds',
          hints: [
            'Set h(t) = 0 and use the formula with a = −16, b = 32, c = 6.',
            'D = 32² − 4(−16)(6) = 1024 + 384 = 1408, and √1408 ≈ 37.52.',
            't = (−32 − 37.52)/(2 × −16) = −69.52/−32. The other root is negative.',
          ],
          solution: 'Set −16t² + 32t + 6 = 0. a = −16, b = 32, c = 6. D = 1024 + 384 = 1408; √1408 ≈ 37.52. t = (−32 ± 37.52)/(−32). With +: 5.52/−32 ≈ −0.17, a time before the throw, so reject it. With −: −69.52/−32 ≈ 2.17 seconds.',
          after: 'The negative root is real math but not real time. Always ask which answer the situation allows.',
        },
      },
      { say: 'Quadratics are the first polynomials past lines. A polynomial is a sum of terms like 3x⁴, −x² and 7, with whole-number powers only.' },
      {
        say: 'Three things to read off any polynomial.',
        board: {
          title: 'Polynomials',
          lines: [
            'Degree: the highest power. x³ − 4x has degree 3',
            'Factored form shows the zeros:',
            'f(x) = x(x − 3)(x + 2) has zeros 0, 3 and −2',
            'The ends follow the leading term. +x³: falls left, rises right',
            'Even degree: both ends go the same way',
          ],
        },
      },
      { say: 'A polynomial of degree n has at most n real zeros and at most n − 1 turns. A cubic can wiggle twice. A line never turns.' },
      {
        check: {
          ask: 'What do the ends of f(x) = −2x⁴ + x do?',
          replies: ['Both ends go down', 'Both ends go up', 'Up on the left, down on the right'],
          right: 0,
          why: 'The leading term is −2x⁴. An even power makes both ends go the same way, and the negative sign sends them both down.',
        },
      },
      {
        note: {
          prompt: 'Write the quadratic formula from memory, and what the discriminant tells you.',
          example: 'x = (−b ± √(b² − 4ac)) / (2a). If b² − 4ac is positive, two real answers; zero, one; negative, none.',
        },
      },
      { say: 'Next time: functions that grow by multiplying instead of adding. That is where savings, debt and medicine live.' },
    ],
    recap: [
      'Factor, then use the zero product property: if AB = 0, then A = 0 or B = 0. Get zero on one side first.',
      'The quadratic formula x = (−b ± √(b² − 4ac))/(2a) always works; the discriminant b² − 4ac says how many real solutions.',
      'A parabola opens up if a > 0 and down if a < 0. Its y-intercept is c and its vertex is at x = −b/(2a).',
      'A polynomial\'s degree limits its zeros and turns, and its leading term decides where its ends go.',
    ],
    words: [
      { term: 'quadratic', means: 'a polynomial of degree 2: ax² + bx + c with a not zero' },
      { term: 'parabola', means: 'the U-shaped graph of a quadratic' },
      { term: 'zero product property', means: 'if a product is zero, at least one factor is zero' },
      { term: 'quadratic formula', means: 'x = (−b ± √(b² − 4ac)) / (2a), the solutions of ax² + bx + c = 0' },
      { term: 'discriminant', means: 'b² − 4ac; positive, zero or negative means two, one or no real solutions' },
      { term: 'vertex', means: 'the highest or lowest point of a parabola, at x = −b/(2a)' },
      { term: 'degree', means: 'the highest power of x in a polynomial' },
    ],
    homework: {
      deed: 'Solve three quadratics by hand and check one on a graph',
      how: 'Solve x² − 7x + 10 = 0 and x² + 2x − 15 = 0 by factoring, then again with the quadratic formula. Solve x² − 2x − 4 = 0 with the formula (it will not factor). Graph one of them in Desmos and check its zeros and vertex. (Answers: 2 and 5; 3 and −5; 1 ± √5, about 3.24 and −1.24.)',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math101-4',
    title: 'Exponentials, logarithms and word problems',
    minutes: 13,
    goals: [
      'Write an exponential model for growth or decay',
      'Use logarithms to solve for an unknown exponent',
      'Turn a money or growth word problem into an equation and solve it',
    ],
    steps: [
      {
        say: 'A riddle to start. One job pays $100 more each week. Another pays a penny on day one and doubles it daily. Which would you take for a month?',
        board: {
          title: 'Exponentials, Logarithms and Word Problems',
          lines: [
            'Adding vs. multiplying',
            'Growth and decay: f(x) = a · b^x',
            'Logarithms: solving for the exponent',
            'Word problems, start to finish',
          ],
        },
      },
      { say: 'Take the penny. On day 30 alone it pays 2 to the 29th cents: over five million dollars. Adding is linear growth. Multiplying is exponential.' },
      {
        say: 'An exponential function multiplies by the same factor each step.',
        board: {
          title: 'Exponential functions',
          lines: [
            'f(x) = a · b^x     a = the start, b = the growth factor',
            'Growth: grows by rate r each step, so b = 1 + r',
            'Decay: shrinks by rate r each step, so b = 1 − r',
            'Linear adds the same amount; exponential multiplies',
          ],
        },
      },
      { say: 'A town of 20,000 growing 3% a year: P(t) = 20,000 × 1.03^t. The 1.03 is the whole story: keep 100% of last year, and add 3%.' },
      {
        check: {
          ask: 'A medicine leaves the body so that half of it is left every 6 hours. You take 200 mg. How much is left after 24 hours?',
          replies: ['50 mg', '0 mg', '12.5 mg', '25 mg'],
          right: 2,
          why: '24 hours is four half-lives: 200 → 100 → 50 → 25 → 12.5 mg. Exponential decay halves; it never subtracts its way down to zero.',
        },
      },
      {
        lab: {
          title: 'Doubling by hand',
          intro: 'Come to the demonstration table and take a sheet of paper. We are going to watch doubling happen in your hands.',
          steps: [
            { do: 'Fold it in half, then in half again', see: 'Two folds, four layers. Each fold doubles the layers: 1, then 2, then 4.' },
            {
              do: 'Fold it a third time',
              ask: 'How many layers now?',
              replies: ['6', '8', '9'],
              right: 1,
              why: 'Each fold doubles: 4 × 2 = 8. After n folds there are 2^n layers. Adding 2 each time would give 6; folding multiplies.',
            },
            { do: 'Try for a seventh fold', see: 'By the sixth fold the wad is stiff and thick, and a seventh is very hard to press flat. That would be 2^7 = 128 layers.' },
            {
              do: 'Predict twenty folds',
              ask: 'Paper is about 0.1 mm thick. If you could fold it 20 times, how thick would it be?',
              replies: ['About 2 mm', 'About 10 cm', 'About 100 m'],
              right: 2,
              why: '0.1 mm × 2^20 = 0.1 × 1,048,576 ≈ 104,858 mm: about 105 meters, taller than most buildings. Exponential growth outruns intuition.',
            },
            {
              do: 'Ask it backward',
              ask: 'How many folds would give at least 1,000 layers?',
              replies: ['10', '100', '500'],
              right: 0,
              why: '2^9 = 512 and 2^10 = 1,024, so ten folds. You were asked for an exponent. That is exactly the question a logarithm answers.',
            },
          ],
          record: 'Write the rule for the layers after n folds, and why twenty folds would be so thick.',
          after: "You felt exponential growth in your hands. Now let's name the tool that runs it backward.",
        },
      },
      { say: 'A logarithm answers one question: what power? Log base 2 of 8 asks, "2 to what power is 8?" The answer is 3.' },
      {
        say: 'Copy this down. It is the definition, and the one move that solves for an exponent.',
        board: {
          title: 'Logarithms',
          lines: [
            'log_b(x) = y  means  b^y = x',
            'log_2(8) = 3 because 2^3 = 8',
            'log(1000) = 3: "log" alone means base 10',
            'ln(x) is base e ≈ 2.718, the natural log',
            'To solve b^x = c:   x = log(c) / log(b)',
          ],
        },
      },
      {
        say: 'Three rules make logs useful. The last one is the reason they exist: it brings an exponent down where you can solve for it.',
        board: {
          title: 'Rules of logarithms',
          lines: [
            'log(xy) = log(x) + log(y)',
            'log(x / y) = log(x) − log(y)',
            'log(x^n) = n · log(x)',
            'Your calculator: log(c)/log(b) and ln(c)/ln(b) agree',
          ],
        },
      },
      {
        check: {
          ask: 'Solve 5 · 2^x = 40.',
          replies: ['x = 4', 'x = 8', 'x = 35', 'x = 3'],
          right: 3,
          why: 'Divide both sides by 5 first: 2^x = 8, so x = 3. Do not multiply 5 · 2 = 10 first; the exponent belongs to the 2 alone.',
        },
      },
      { pause: 'Questions? Logarithms feel strange at first. Just keep asking, "what power?" and they settle down.' },
      {
        say: 'Now word problems, the reason we learn all this. Every one, from a recipe to a loan, goes in four steps.',
        board: {
          title: 'Word problems in four steps',
          lines: [
            '1. Name the unknown, with its unit',
            '2. Write what the words say, in symbols',
            '3. Solve, one written step at a time',
            '4. Check: plug it in. Does the answer make sense?',
          ],
        },
      },
      {
        say: 'Savings grow exponentially. Here is the formula a bank uses, with an example worked through.',
        board: {
          title: 'Compound interest',
          lines: [
            'A = P(1 + r/n)^(nt)',
            'P = principal, r = yearly rate, n = times a year, t = years',
            '$1,000 at 4%, compounded monthly, for 10 years:',
            'A = 1000(1 + 0.04/12)^120 ≈ $1,490.83',
          ],
        },
      },
      {
        solve: {
          title: 'How long to reach $1,500?',
          prompt: 'You put $1,000 in an account paying 4% a year, compounded monthly. How many years until it reaches $1,500? Solve `1000(1 + 0.04/12)^(12t) = 1500`. Give t to the nearest tenth of a year.',
          answer: 10.2,
          tolerance: 0.06,
          unit: 'years',
          hints: [
            'Divide by 1000: (1 + 0.04/12)^(12t) = 1.5.',
            'Take logs: 12t · log(1.0033333) = log(1.5).',
            '12t = log(1.5)/log(1.0033333) ≈ 121.8 months. Divide by 12.',
          ],
          solution: 'Divide by 1000: (1.0033333)^(12t) = 1.5. Take logs: 12t · log(1.0033333) = log(1.5). So 12t = 0.17609/0.0014452 ≈ 121.8 months, and t ≈ 10.15, about 10.2 years. Check: at 10 years it was $1,490.83, just short. ✓',
          after: 'About 10.2 years. Banks, lenders and spreadsheets all run this one formula. Now you can run it backward too.',
        },
      },
      { say: 'A shortcut worth keeping: the rule of 72. Divide 72 by the yearly rate in percent for a rough doubling time. At 6%, about 12 years.' },
      { say: 'As Jonah says: check by plugging your answer back in. If it makes the equation true, you are done. No one has to tell you.' },
      {
        explain: {
          ask: 'Explain the difference between linear and exponential growth, with one example of each from your own life.',
          look: ['add', 'multiply', 'same amount', 'percent', 'factor'],
          model: 'Linear growth adds the same amount each step, like saving $20 every week. Exponential growth multiplies by the same factor, like a balance earning 5% a year, so it grows faster and faster.',
        },
      },
      { say: 'That is College Algebra: equations, functions, curves and growth. You will use it every time you read a loan, a dose or a spreadsheet.' },
    ],
    recap: [
      'Linear growth adds the same amount each step; exponential growth multiplies by the same factor, b = 1 + r or 1 − r.',
      'A logarithm answers "what power?": log_b(x) = y means b^y = x. To solve b^x = c, x = log(c)/log(b).',
      'Compound interest is A = P(1 + r/n)^(nt). The rule of 72 gives a quick doubling time.',
      'A word problem: name the unknown, write it in symbols, solve step by step, and check that the answer makes sense.',
    ],
    words: [
      { term: 'exponential function', means: 'f(x) = a · b^x: multiplies by the same factor b for each step in x' },
      { term: 'growth factor', means: 'the b in a · b^x; 1 + r for growth at rate r, 1 − r for decay' },
      { term: 'half-life', means: 'the time it takes for an amount decaying exponentially to fall to half' },
      { term: 'logarithm', means: 'the exponent: log_b(x) = y means b^y = x' },
      { term: 'natural log', means: 'ln(x), the logarithm with base e ≈ 2.718' },
      { term: 'compound interest', means: 'interest earned on earlier interest too: A = P(1 + r/n)^(nt)' },
      { term: 'rule of 72', means: '72 ÷ the yearly percent rate ≈ the years for money to double' },
    ],
    homework: {
      deed: 'Work out how long your savings would take to double',
      how: 'Find the yearly rate (APY) on a savings account you have, or one offered online. Solve (1 + r)^t = 2 with logs: t = log(2)/log(1 + r). Compare with the rule of 72. Then do it for a debt that grows 24% a year: how fast would it double? (About 3.2 years; the rule of 72 says 3.)',
      link: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math101-5',
    title: 'Solving for any letter',
    minutes: 11,
    goals: [
      'Rearrange a formula to solve for any letter in it',
      'Factor when the letter you want appears more than once',
      'Check a rearranged formula with easy numbers',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In the first unit you learned the moves. Now we use them until they are automatic.',
        board: {
          title: 'Solving for Any Letter',
          lines: [
            'A formula is an equation with more than one letter',
            'Treat the other letters like numbers',
            'Same moves: undo in reverse, both sides',
            'Check with easy numbers',
          ],
        },
      },
      { say: 'Real formulas are everywhere: pay equals rate times hours, distance equals rate times time. The trouble is that the letter you need is rarely alone.' },
      { say: 'Good news: you already know how to do this. Pretend every letter except your target is just a number, and use the same balance-scale moves.' },
      {
        say: 'Temperature first. This formula turns Celsius into Fahrenheit. We want it the other way around, so we solve for C.',
        board: {
          title: 'Solve F = 9C/5 + 32 for C',
          lines: [
            'F = 9C/5 + 32',
            'F − 32 = 9C/5          subtract 32 from both sides',
            '5(F − 32) = 9C         multiply both sides by 5',
            'C = 5(F − 32)/9        divide both sides by 9',
          ],
        },
      },
      { say: 'Same order as before. C was multiplied by 9, divided by 5, then 32 was added. We undo it backward: subtract 32, multiply by 5, divide by 9.' },
      { say: 'Notice nothing here is new. Rearranging is just solving, with letters standing in for the numbers you have not been given yet.' },
      {
        check: {
          ask: 'Solve I = Prt for r. This is simple interest: interest = principal × rate × time.',
          replies: ['r = I − Pt', 'r = I/(Pt)', 'r = Pt/I', 'r = I·Pt'],
          right: 1,
          why: 'r is multiplied by P and by t. Undo that by dividing both sides by Pt, so r = I/(Pt). Test with I = 60, P = 500, t = 2: r = 60/1000 = 0.06, which is 6%.',
        },
      },
      {
        say: 'Now the tricky kind: the letter shows up twice. Total owed with simple interest is A = P + Prt, and P is in both terms.',
        board: {
          title: 'Solve A = P + Prt for P',
          lines: [
            'A = P + Prt',
            'A = P(1 + rt)         factor P out of both terms',
            'P = A/(1 + rt)        divide both sides by (1 + rt)',
            'Never write P = A − Prt: P is still on the right',
          ],
        },
      },
      { say: 'When your target is in more than one term, get all those terms on one side, factor the letter out, then divide. That is the whole trick.' },
      { say: 'Why bother? Rearrange once, and you can answer every version of the question just by putting numbers in. A spreadsheet does exactly that.' },
      {
        say: 'Here are the slips I see most often. Copy this list. It is also your checklist when an answer looks wrong.',
        board: {
          title: 'Common slips',
          lines: [
            'Dividing only one term instead of the whole side',
            'Losing a minus sign when moving a term',
            'Leaving your letter on both sides of the answer',
            'Cancelling across a + sign: (a + b)/a is not 1 + b',
          ],
        },
      },
      { say: 'Jonah says to test every rearranged formula with easy numbers. If a formula works for 100 degrees Celsius and 0, it is probably right.' },
      {
        check: {
          ask: 'Solve P = 2L + 2W for W. Which answer is correct?',
          replies: ['W = P − 2L', 'W = P/2 − L', 'W = (P − L)/2', 'W = P − L/2'],
          right: 1,
          why: 'Subtract 2L: P − 2L = 2W. Divide the whole left side by 2: W = (P − 2L)/2, which is the same as P/2 − L. Test P = 30, L = 10: W = 5, and 2(10) + 2(5) = 30.',
        },
      },
      { pause: 'Any questions? Factoring a letter out is the step people skip, so ask now if it still feels strange.' },
      {
        solve: {
          title: 'How hot is a fever?',
          prompt: 'A thermometer reads 100°F. Use `C = 5(F − 32)/9` to find the temperature in Celsius, to one decimal place.',
          answer: 37.8,
          tolerance: 0.06,
          unit: '°C',
          hints: [
            'Subtract 32 first: 100 − 32 = 68.',
            'Multiply by 5, then divide by 9: 68 × 5 = 340, and 340/9 is about 37.8.',
          ],
          solution: 'C = 5(100 − 32)/9 = 5(68)/9 = 340/9 = 37.78, so about 37.8°C. Check with F = 9C/5 + 32: 9(37.78)/5 + 32 = 68 + 32 = 100. ✓',
          after: 'Good. Plugging the answer into the original formula is the cleanest check there is.',
        },
      },
      {
        solve: {
          title: 'What was borrowed?',
          prompt: 'You owe $1,260 after 2 years on a simple-interest loan at 6% a year. Solve `A = P(1 + rt)` for P first, then find the amount originally borrowed.',
          answer: 1125,
          unit: 'dollars',
          hints: [
            'Rearranged: P = A/(1 + rt). Here r = 0.06 and t = 2.',
            '1 + rt = 1 + 0.12 = 1.12. Now divide 1,260 by 1.12.',
          ],
          solution: 'P = A/(1 + rt) = 1260/(1 + 0.06 × 2) = 1260/1.12 = 1125. Check: interest is 1125 × 0.06 × 2 = $135, and 1125 + 135 = 1260. ✓',
          after: 'Exactly $1,125. Notice you rearranged once and could then answer any version of the question.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you solve a formula for one letter, and what do you do when the letter appears twice?',
          example: 'Treat the other letters like numbers and undo in reverse order. If my letter is in two terms, move them together, factor it out, then divide.',
        },
      },
      { say: 'For homework you will rearrange three formulas from your own life and test each one. Keep them. You will use rearranging all term.' },
    ],
    recap: [
      'To solve a formula for one letter, treat the other letters as numbers and undo what was done to it, in reverse order.',
      'If the letter appears in two terms, gather them, factor the letter out, then divide by what is left in the parentheses.',
      'Check a rearranged formula with easy numbers, or by plugging your answer into the original.',
      'The usual slips are dropped minus signs, dividing only part of a side, and cancelling across a plus sign.',
    ],
    words: [
      { term: 'formula', means: 'an equation that gives one quantity in terms of others, like d = rt' },
      { term: 'literal equation', means: 'an equation made mostly of letters, which you solve for one of them' },
      { term: 'isolate', means: 'to get one letter alone on one side of the equals sign' },
      { term: 'factor out', means: 'to pull a common letter out of terms, like Prt + P = P(rt + 1)' },
      { term: 'substitute', means: 'to replace a letter with a number or an expression' },
    ],
    homework: {
      deed: 'Rearrange three formulas from your life and test each one',
      how: '1) Pick three formulas you actually use: pay = rate × hours, miles = mpg × gallons, a recipe or temperature conversion. 2) Rearrange each to solve for a different letter than it was written for. 3) Test each with easy numbers, like 10 hours at $20, and write the check beside it. 4) Keep the page: photograph it or save it in a file.',
      link: 'https://openstax.org/details/books/college-algebra-2e',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math101-6',
    title: 'Lines from real data',
    minutes: 12,
    goals: [
      'Build the equation of a line from two data points',
      'Use the line to predict, and say what its numbers mean',
      'Find where two lines meet and say when one plan beats another',
    ],
    steps: [
      {
        say: 'Lines are the workhorse of everyday math. Today you build them from data and use them to make decisions.',
        board: {
          title: 'Lines from Real Data',
          lines: [
            'Two points make a line: slope, then intercept',
            'Predict, and say what the numbers mean',
            'Where two lines cross: break-even',
            'Check with the points you started from',
          ],
        },
      },
      { say: "Say you saved $80 by week 2 and $140 by week 6. If you keep saving at the same pace, when do you reach $350? A line can answer that." },
      {
        say: 'Step one is the slope: how much y changes for each step in x. Then you use one point to find the intercept.',
        board: {
          title: 'Points (2, 80) and (6, 140)',
          lines: [
            'slope m = (140 − 80)/(6 − 2) = 60/4 = 15  dollars per week',
            'y = 15x + b, and (2, 80) is on it',
            '80 = 15(2) + b, so b = 50',
            'y = 15x + 50     Check (6, 140): 90 + 50 = 140  ✓',
          ],
        },
      },
      { say: 'Read the numbers aloud with units. The 15 is dollars per week. The 50 is what you had at week 0. If you cannot say what one means, keep going.' },
      { say: 'A positive slope means y rises as x rises. A negative slope means it falls. The sign alone tells you the direction.' },
      {
        check: {
          ask: 'A line passes through (1, 40) and (5, 100). What is its slope?',
          replies: ['15', '60', '4', '20'],
          right: 0,
          why: 'Slope = change in y over change in x = (100 − 40)/(5 − 1) = 60/4 = 15. Subtract in the same order on top and bottom. 60 is only the rise.',
        },
      },
      {
        say: 'Now a decision. Plan A charges $30 a month plus $5 per gigabyte. Plan B charges $55 plus $2 per gigabyte. Which is cheaper?',
        board: {
          title: 'Where two lines cross',
          lines: [
            'A: cost = 30 + 5g        B: cost = 55 + 2g',
            'Set them equal: 30 + 5g = 55 + 2g',
            '3g = 25, so g = 8.33 gigabytes',
            'Below 8.33 GB, A is cheaper. Above it, B is.',
          ],
        },
      },
      { say: 'The crossing point tells you where the decision flips. Test one value on each side. At 4 GB, A costs $50 and B costs $63, so A wins there.' },
      { say: 'The same idea gives break-even for a business. Costs are one line, income is another, and break-even is where they cross.' },
      {
        check: {
          ask: 'Plan A is 20 + 3g and Plan B is 5 + 6g. At 4 GB, which costs less?',
          replies: ['A, at $32', 'B, at $29', 'A, at $23', 'They cost the same'],
          right: 1,
          why: 'A costs 20 + 3(4) = $32. B costs 5 + 6(4) = $29. They cross at g = 5, so below 5 GB the plan with the lower fee, B, wins. Here B is cheaper.',
        },
      },
      {
        say: 'Watch for these three mistakes. They cause most wrong answers in this kind of problem.',
        board: {
          title: 'Common slips',
          lines: [
            'Subtracting x and y in different orders for the slope',
            'Forgetting the units: dollars per week is not dollars',
            'Predicting far past your data without saying so',
          ],
        },
      },
      { say: 'That last one matters. A line fit to six weeks says little about year ten. Near your data it is safe. Far away, say you are guessing.' },
      { say: 'Two lines with the same slope never cross. Then one plan is cheaper at every amount, and there is no break-even to find.' },
      { pause: 'Questions so far? Setting two lines equal is the idea we use all unit, so stop me if it is not clear.' },
      {
        solve: {
          title: 'The saving line',
          prompt: 'Using the line `y = 15x + 50` from your savings data (x is weeks, y is dollars), how much will you have at week 20?',
          answer: 350,
          unit: 'dollars',
          hints: [
            'Put x = 20 into y = 15x + 50.',
            '15 × 20 is 300. Add the 50 you started with.',
          ],
          solution: 'y = 15(20) + 50 = 300 + 50 = 350. So at week 20 you would have $350, if the pace holds.',
          after: 'And it hits exactly $350, which answers the question we started with. Plan around what a line says, not what you hope.',
        },
      },
      {
        solve: {
          title: 'Bakery break-even',
          prompt: "A bakery's weekly costs are `C = 450 + 1.2n` dollars for n loaves. It sells each loaf for $3. How many loaves must it sell in a week to break even?",
          answer: 250,
          unit: 'loaves',
          hints: [
            'Income is 3n. Break-even means income equals cost: 3n = 450 + 1.2n.',
            'Subtract 1.2n from both sides: 1.8n = 450. Divide by 1.8.',
          ],
          solution: '3n = 450 + 1.2n gives 1.8n = 450, so n = 250. Check: income is 3(250) = $750 and cost is 450 + 1.2(250) = $750. ✓',
          after: 'At 250 loaves the shop breaks even. Every loaf after that is profit.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would decide between two plans that each charge a fee plus a rate per unit.',
          look: ['equal', 'cross', 'fee', 'rate', 'test'],
          model: 'Write each plan as fee plus rate times units. Set them equal and solve to find where they cross. Then test a number on each side to see which plan is cheaper there.',
        },
      },
      { say: 'Lines are simple, and that is the point. Simple models you can check beat complicated ones you cannot.' },
    ],
    recap: [
      'To build a line from two points, find the slope (change in y over change in x), then use a point to find the intercept.',
      'Say what the slope and intercept mean with units, such as dollars per week and dollars at the start.',
      'Set two lines equal to find where they cross: that is a break-even or the point where the better plan flips.',
      'Test one value on each side of the crossing, and be careful predicting far beyond the data.',
    ],
    words: [
      { term: 'slope', means: 'how much y changes for each one step in x, as a rate with units' },
      { term: 'intercept', means: 'the value of y when x is zero, the starting amount' },
      { term: 'fixed cost', means: 'a cost you pay no matter how many units you make or use' },
      { term: 'variable cost', means: 'a cost that grows with each unit, like a price per loaf' },
      { term: 'break-even', means: 'the amount where income equals cost, so profit is zero' },
      { term: 'extrapolate', means: 'to predict beyond the data you have, which is riskier than predicting inside it' },
    ],
    homework: {
      deed: 'Compare two real plans and find where they cross',
      how: '1) Find two plans with a fee plus a rate: phone plans, gym memberships, streaming bundles or ride services. 2) Write each as cost = fee + rate × units. 3) Set them equal and solve for the crossing point. 4) Test one number on each side and write which plan wins for you, given your real usage. 5) Keep your page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math101-7',
    title: 'Quadratics in the wild',
    minutes: 13,
    goals: [
      'Set up a quadratic from a story about area or a thrown ball',
      'Choose between factoring and the formula, and reject answers that make no sense',
      'Find the best value of a quadratic with its vertex',
    ],
    steps: [
      {
        say: 'Quadratics turn up wherever something is multiplied by something that is changing: area, revenue, and anything thrown through the air.',
        board: {
          title: 'Quadratics in the Wild',
          lines: [
            'Set up from a story, then solve',
            'Factor if it is quick, otherwise the formula',
            'Throw out answers that make no sense',
            'The vertex gives the best value',
          ],
        },
      },
      { say: 'In the first unit you learned to solve them. The new skill is the setup, and knowing which solution to keep.' },
      {
        say: 'A garden is 3 feet longer than it is wide, and its area is 130 square feet. How wide is it? Let w be the width.',
        board: {
          title: 'Garden: length = w + 3, area = 130',
          lines: [
            'w(w + 3) = 130',
            'w² + 3w − 130 = 0      move everything to one side',
            'a = 1, b = 3, c = −130. b² − 4ac = 9 + 520 = 529',
            'w = (−3 ± 23)/2 = 10 or −13',
          ],
        },
      },
      { say: 'Two answers, but a width of −13 feet is nonsense. Keep w = 10. The length is 13 and 10 × 13 = 130. Always read the answer back in the story.' },
      { say: 'A quadratic has at most two solutions. The discriminant says how many: positive means two, zero means one, negative means none.' },
      {
        check: {
          ask: 'A rectangle is 2 feet longer than it is wide and its area is 80. Which equation is right?',
          replies: ['w + 2 = 80', 'w(w − 2) = 80', 'w(w + 2) = 80', '2w + 2 = 80'],
          right: 2,
          why: 'Length is w + 2, and area is width times length, so w(w + 2) = 80. That is w² + 2w − 80 = 0, which factors as (w + 10)(w − 8), so w = 8.',
        },
      },
      {
        say: 'Next, a thrown ball. Its height in feet after t seconds is h = −16t² + 48t + 4. When does it hit the ground? That is when h = 0.',
        board: {
          title: 'When does it land?',
          lines: [
            '−16t² + 48t + 4 = 0',
            'Divide by −4: 4t² − 12t − 1 = 0',
            't = (12 ± √(144 + 16))/8 = (12 ± √160)/8',
            't = 3.08 or −0.08. Keep 3.08 seconds.',
          ],
        },
      },
      { say: 'The formula handled it when factoring would not. The negative answer is a moment before the throw. It solves the equation, but it is not in the story.' },
      {
        say: 'Which method? Try factoring for about ten seconds. If nothing jumps out, use the formula. It always works, so never be embarrassed to reach for it.',
        board: {
          title: 'Which method?',
          lines: [
            'No constant term: factor out x  (x² − 5x = 0)',
            'Easy numbers: try factoring',
            'Otherwise: the quadratic formula',
            'Always check the story: keep what makes sense',
          ],
        },
      },
      {
        check: {
          ask: 'Solve (x − 2)(x − 3) = 6. What are the solutions?',
          replies: ['x = 8 or x = 9', 'x = 0 or x = 5', 'x = 2 or x = 3', 'x = 4 or x = 5'],
          right: 1,
          why: 'The zero-product rule needs zero on one side. Expand: x² − 5x + 6 = 6, so x² − 5x = 0 and x(x − 5) = 0. Then x = 0 or x = 5. Check x = 5: (3)(2) = 6.',
        },
      },
      { say: 'That check is the most common mistake in this topic: setting each factor equal to 6. The rule works only when the product is zero.' },
      { say: 'If the parabola opens down, its vertex is a maximum, like best revenue. If it opens up, it is a minimum, like least cost.' },
      {
        say: 'Last piece: the best value. A quadratic that opens down has a top, and one that opens up has a bottom. That point is the vertex, at x = −b/(2a).',
        board: {
          title: 'The vertex',
          lines: [
            'Tickets: attendance 100 − 4p at price p',
            'Revenue R = p(100 − 4p) = −4p² + 100p',
            'Vertex: p = −100/(2 × −4) = 12.5 dollars',
            'R(12.5) = 12.5 × 50 = 625 dollars',
          ],
        },
      },
      { pause: 'Questions? The setup is the hard part, so tell me which kind of story still feels slippery.' },
      {
        solve: {
          title: 'The garden',
          prompt: 'A garden is 3 feet longer than it is wide, and its area is 130 square feet. Solve `w(w + 3) = 130` and give the width.',
          answer: 10,
          unit: 'feet',
          hints: [
            'Move everything to one side: w² + 3w − 130 = 0. Use the formula.',
            'The discriminant is 9 + 520 = 529, and the square root of 529 is 23.',
          ],
          solution: 'w² + 3w − 130 = 0. w = (−3 ± √529)/2 = (−3 ± 23)/2, so w = 10 or w = −13. Width cannot be negative, so w = 10. The length is 13, and 10 × 13 = 130. ✓',
          after: 'Width 10, length 13. Notice the check came from reading the answer back into the story.',
        },
      },
      {
        solve: {
          title: 'Best ticket price',
          prompt: 'A theater finds that at price p dollars, attendance is `100 − 4p`. Revenue is `R = p(100 − 4p)`. What is the greatest revenue the theater can earn, in dollars?',
          answer: 625,
          unit: 'dollars',
          hints: [
            'Expand: R = −4p² + 100p. The greatest value is at the vertex, p = −b/(2a).',
            'p = −100/(2 × −4) = 12.5. Put p = 12.5 back into R.',
          ],
          solution: 'R = −4p² + 100p. Vertex at p = −100/(−8) = 12.5. R = 12.5 × (100 − 50) = 12.5 × 50 = 625. Check nearby: p = 12 gives 12 × 52 = 624, a little less. ✓',
          after: 'At $12.50 per ticket, $625. Charging more loses so many people that revenue falls.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you decide between factoring and the formula, and how do you decide which answer to keep?',
          example: 'Try factoring first, and if it is not quick, use the formula. Then put each answer back in the story and keep only the one that makes sense, like a positive width.',
        },
      },
      { say: 'That setup skill is what employers and later classes ask of you. The algebra is easy once the words are in symbols.' },
    ],
    recap: [
      'Set up from the story: name the unknown, write each quantity in terms of it, then write the equation.',
      'Factor if the numbers are friendly, factor out x if there is no constant term, and otherwise use the quadratic formula.',
      'The zero-product rule needs the product to equal zero. Move everything to one side first.',
      'Read each solution back into the story and throw out ones that make no sense, like a negative width.',
    ],
    words: [
      { term: 'zero-product rule', means: 'if a product equals zero, at least one factor is zero' },
      { term: 'discriminant', means: 'b² − 4ac, which tells how many real solutions a quadratic has' },
      { term: 'vertex', means: 'the top or bottom point of a parabola, at x = −b/(2a)' },
      { term: 'revenue', means: 'the money coming in: price times the number sold' },
      { term: 'reject', means: 'to throw out a solution that solves the equation but not the story' },
    ],
    homework: {
      deed: 'Find the area or best price for a quadratic in your own life',
      how: '1) Pick a real rectangle: a rug, a garden bed or a poster, and measure one side with a tape or ruler. 2) Invent a second side that is a few inches longer, and pick an area target. 3) Write the equation, solve it with factoring or the formula, and reject any nonsense answer. 4) Check by multiplying the sides. 5) Keep your page.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math101-8',
    title: 'Growth, decay and sanity checks',
    minutes: 12,
    goals: [
      'Set up exponential growth and decay from a rate or a half-life',
      'Use logs to find how long something takes',
      'Catch your own mistakes with estimates and reverse checks',
    ],
    steps: [
      {
        say: 'Exponentials are where people make the biggest mistakes, and also where the biggest decisions are made. Let us get fast and careful.',
        board: {
          title: 'Growth, Decay and Sanity Checks',
          lines: [
            'Percent change becomes a factor',
            'Half-life and doubling time',
            'Logs find the time',
            'Estimate first, then check',
          ],
        },
      },
      { say: 'Start with the factor. A 15% drop each year does not multiply by 0.15. It multiplies by 0.85, because you keep 85 percent.' },
      {
        say: 'A car worth $24,000 loses 15% of its value every year. What is it worth after 3 years?',
        board: {
          title: 'Depreciation',
          lines: [
            'Factor: 1 − 0.15 = 0.85',
            'V = 24000 × 0.85^t',
            'V(3) = 24000 × 0.614125',
            'V(3) = $14,739',
          ],
        },
      },
      { say: 'Estimate first. Three 15 percent losses are under 45 percent gone, so over $13,200 is left. $14,739 fits.' },
      {
        check: {
          ask: 'A price rises 8% a year. Which factor goes in the formula?',
          replies: ['0.08', '1.8', '1.08', '8'],
          right: 2,
          why: 'Growth of 8% means you keep 100% and add 8%, so the factor is 1.08. After t years the price is the starting price times 1.08^t.',
        },
      },
      { say: 'Half-lives work the same way. If a substance has a half-life of 5 hours, then 200 milligrams becomes 100 after 5 hours, 50 after 10, and 25 after 15.' },
      {
        say: 'Now the reverse question: how long? Money doubling at 7 percent a year. This is where logs earn their keep.',
        board: {
          title: 'How long to double at 7%?',
          lines: [
            '1.07^t = 2',
            't = log(2)/log(1.07)',
            't = 0.30103/0.029384 = 10.24',
            'About 10.2 years. Rule of 72: 72/7 ≈ 10.3',
          ],
        },
      },
      { say: 'The rule of 72 is not a coincidence or a trick. It is a quick estimate of exactly this log. It agrees with the calculator, so we trust both.' },
      { say: 'Percent and percentage points differ. Going from 4% to 6% is two points, but it is a 50 percent increase in the rate.' },
      {
        check: {
          ask: 'A $2,000 balance grows 3% per month. Which is the balance after 2 months?',
          replies: ['$2,120.00', '$2,121.80', '$2,060.00', '$2,126.18'],
          right: 1,
          why: 'Multiply by 1.03 twice: 2000 × 1.03² = 2000 × 1.0609 = $2,121.80. $2,120 adds 3% of the starting amount twice, which ignores interest on interest.',
        },
      },
      {
        say: 'Here is how to catch your own mistakes. Write this down and use all three, every time.',
        board: {
          title: 'Three sanity checks',
          lines: [
            'Estimate: is the answer between two easy values?',
            'Direction: growth should go up, decay should go down',
            'Reverse: put the answer back into the equation',
            'Round only at the very end',
          ],
        },
      },
      { say: 'Most real errors are not hard algebra. They are 0.15 where 0.85 should be, percent signs not turned into decimals, or rounding too early.' },
      { say: 'Do not round the factor early. Use 1.0033333, not 1.003, or a long calculation drifts. Keep every digit until the last step.' },
      { pause: 'Any questions? Percent to factor is the step that causes the most damage, so ask now.' },
      {
        solve: {
          title: 'Caffeine leaving the body',
          prompt: 'Suppose a drink leaves you with 200 mg of caffeine, and its half-life in your body is 5 hours. How many milligrams are left after 15 hours?',
          answer: 25,
          unit: 'mg',
          hints: [
            'Fifteen hours is three half-lives. Each one cuts the amount in half.',
            '200 → 100 → 50 → 25.',
          ],
          solution: '15 ÷ 5 = 3 half-lives. 200 × (1/2)³ = 200/8 = 25 mg. Check the direction: it went down, and by more than half, which is right for three halvings.',
          after: 'Twenty-five milligrams. This is a made-up example about arithmetic. It is not advice about caffeine or medicine.',
        },
      },
      {
        solve: {
          title: 'Doubling at 7 percent',
          prompt: 'An account grows 7% a year. How many years until it doubles? Solve `1.07^t = 2` and give t to one decimal place.',
          answer: 10.2,
          tolerance: 0.06,
          unit: 'years',
          hints: [
            'Take the log of both sides: t · log(1.07) = log(2).',
            't = log(2)/log(1.07), which is 0.30103 divided by 0.029384.',
          ],
          solution: 't = log(2)/log(1.07) = 0.30103/0.029384 = 10.24, so about 10.2 years. Check: 1.07^10 = 1.967, just under 2, and 1.07^11 = 2.105, just over. ✓',
          after: 'About 10.2 years. The check by bracketing, 10 is too small and 11 is too big, takes ten seconds and catches most mistakes.',
        },
      },
      {
        explain: {
          ask: 'Explain why a 15% yearly loss in value uses the factor 0.85, and how you would check your answer after solving.',
          look: ['factor', 'keep', '85', 'estimate', 'plug'],
          model: 'If you lose 15 percent you keep 85 percent, so each year multiplies by 0.85. To check, I estimate the answer first and then plug it back into the equation.',
        },
      },
      { say: 'Next unit you will use these in the workplace, with spreadsheets and real documents. Estimating first is the habit that will serve you there.' },
    ],
    recap: [
      'A percent change becomes a factor: growth of r is 1 + r, and a loss of r is 1 − r. A 15% loss uses 0.85.',
      'Half-life problems count halvings. Doubling and how-long problems use logs: t = log(target)/log(factor).',
      'Estimate first, check that growth goes up and decay goes down, and put your answer back into the equation.',
      'Round only at the end, and turn percents into decimals before you calculate.',
    ],
    words: [
      { term: 'depreciation', means: 'the loss of value over time, as with a car' },
      { term: 'growth factor', means: 'the number you multiply by each step: 1 plus the rate' },
      { term: 'half-life', means: 'the time for an amount to fall to half its size' },
      { term: 'doubling time', means: 'the time for an amount to grow to twice its size' },
      { term: 'sanity check', means: 'a quick test, like an estimate, to see if an answer is believable' },
    ],
    homework: {
      deed: 'Predict a real price or balance and check it three ways',
      how: '1) Pick something that changes by a percent: a car value, a savings balance or a price that rises each year. 2) Write the factor and the equation. 3) Predict its value in 5 years. 4) Check three ways: an estimate, the direction, and plugging back in. 5) Use logs to find how long it takes to double or halve. 6) Save your page.',
      link: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math101-9',
    title: 'The break-even sheet',
    minutes: 13,
    goals: [
      'Build a small spreadsheet model with labeled inputs and formulas',
      'Find break-even from cells, and test what happens if a price changes',
      'Report the result in a short, clear email',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Now the algebra goes to work. Today you are helping Priya, who sells candles at weekend markets.',
        board: {
          title: 'The Break-Even Sheet',
          lines: [
            'The case: Priya wants to know how many candles to sell',
            'Inputs in labeled cells, formulas below',
            'Break-even = fixed cost / profit per unit',
            'Report it: the answer, the assumptions',
          ],
        },
      },
      { say: 'Priya pays $60 for a booth each weekend. Each candle costs her $4.50 in wax and jars, and she sells it for $12. She asks: how many to cover my costs?' },
      { say: 'You did this in the practice unit with two lines. At work, nobody solves it on paper. They put it in a spreadsheet, in Excel or Google Sheets.' },
      {
        say: 'A good sheet has two parts: inputs, which are numbers someone might change, and formulas, which calculate from them. Never mix the two.',
        board: {
          title: 'Layout of the sheet',
          lines: [
            'A1 Booth fee           B1 60',
            'A2 Cost per candle     B2 4.50',
            'A3 Price per candle    B3 12',
            'A4 Profit per candle   B4  =B3-B2',
            'A5 Break-even candles  B5  =B1/B4',
          ],
        },
      },
      { say: 'A formula starts with an equals sign and points at cells instead of copying numbers. Change the price in B3, and everything below updates by itself.' },
      {
        check: {
          ask: 'Cost per candle is in B2 and price is in B3. Which formula gives the profit per candle?',
          replies: ['=B2-B3', '=B3-B2', '=B3*B2', '=B3/B2'],
          right: 1,
          why: 'Profit per candle is price minus cost, so =B3-B2, which is 12 − 4.50 = 7.50. Subtracting the other way gives −7.50, a negative profit, which should be a warning sign.',
        },
      },
      { say: 'Why not type =60/7.5 in one cell? Then the 60 and 7.5 are hidden, and changing either means editing a formula.' },
      {
        say: 'Now the algebra. Break-even means profit covers the fixed cost: 7.50 times n equals 60. So n equals 60 divided by 7.50, which is 8.',
        board: {
          title: 'Break-even, by algebra',
          lines: [
            'Profit per candle: 12 − 4.50 = 7.50',
            '7.50n = 60',
            'n = 60 / 7.50 = 8 candles',
            'Check: 8 × 7.50 = 60, so profit is exactly 0  ✓',
          ],
        },
      },
      { say: 'If the answer were 6.3, Priya cannot sell 0.3 of a candle. She needs 7. For break-even counts, round UP. Rounding down leaves her short.' },
      {
        say: 'Now the useful part: what if? Priya wonders about a $14 price. Change one cell and watch. This is what a model is for.',
        board: {
          title: 'What if the price is $14?',
          lines: [
            'B3 = 14, so profit per candle = 9.50',
            'B5 = 60 / 9.50 = 6.32 candles',
            'Round up: she needs 7 candles',
            'A $2 rise saves her one candle',
          ],
        },
      },
      {
        check: {
          ask: 'Why should the booth fee sit in its own cell instead of being typed inside a formula?',
          replies: ['Formulas are slower with typed numbers', 'So anyone can see it and change it in one place', 'Excel will not accept numbers in formulas', 'It makes the answer more accurate'],
          right: 1,
          why: 'Keeping each assumption in a labeled cell makes the sheet readable and easy to change. A number buried in a formula is a hidden assumption, a common source of mistakes.',
        },
      },
      { say: 'Always label units and check one result by hand, as we did. A sheet that gives an answer nobody can check is just a guess with decimals.' },
      { say: 'Before you share any sheet, read it as a stranger would. Could they find the inputs, follow the formulas and see the units?' },
      {
        note: {
          prompt: 'In your own words: what goes in input cells, what goes in formulas, and why do they stay apart?',
          example: 'Inputs are the numbers someone might change, kept in labeled cells. Formulas point at them, so one change updates everything and nothing is hidden.',
        },
      },
      { pause: 'Questions? Cell references are the part that feels odd at first, so ask now.' },
      {
        solve: {
          title: 'A higher booth fee',
          prompt: 'The market raises the booth fee to $90. Candles still cost $4.50 and sell for $12. How many candles must Priya sell to break even?',
          answer: 12,
          unit: 'candles',
          hints: [
            'Profit per candle is still 12 − 4.50 = 7.50.',
            'Break-even is the fixed cost divided by that: 90 / 7.50.',
          ],
          solution: 'Profit per candle = 12 − 4.50 = 7.50. Break-even = 90 / 7.50 = 12 candles. Check: 12 × 7.50 = 90, so profit is zero. ✓',
          after: 'Twelve candles. Fifty percent more booth fee meant fifty percent more candles to cover it.',
        },
      },
      {
        solve: {
          title: 'The $14 candle',
          prompt: 'With the original $60 booth fee and a $4.50 cost, Priya prices the candle at $14. How many candles must she sell to break even? Remember: whole candles only.',
          answer: 7,
          unit: 'candles',
          hints: [
            'Profit per candle is 14 − 4.50 = 9.50. Break-even is 60 / 9.50.',
            '60 / 9.50 is about 6.32. She cannot sell part of a candle, so round up.',
          ],
          solution: '60 / 9.50 = 6.32, so she needs 7 candles to cover her costs. Check: 6 candles give 57, which is short of 60; 7 give 66.50. ✓',
          after: 'Seven. Round break-even up, always.',
        },
      },
      {
        code: {
          title: 'Reply to Priya',
          kind: 'write',
          prompt: 'Write a short email to Priya, 40 to 110 words. Give her break-even for the $90 booth fee (12 candles), name the assumptions, and say what you would change next.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names break-even', uses: 'break[- ]?even', flags: 'i' },
            { name: 'Gives the number 12', uses: '\\b12\\b' },
            { name: 'States an assumption', uses: 'assum|if |based on', flags: 'i' },
          ],
          hints: [
            'Open with the answer: Priya, you break even at 12 candles with the new booth fee.',
            'Add what the answer depends on: a $12 price, a $4.50 cost, and a $90 fee.',
            'Close with a suggestion, like testing a $14 price.',
          ],
          solution: 'Hi Priya, with the new $90 booth fee you break even at 12 candles. That assumes a $12 price and $4.50 cost per candle, so each candle earns $7.50. If you raise the price to $14, break-even drops to 10 candles. I suggest we try that next weekend and see whether sales hold.',
          review: 'Look for the answer first, assumptions stated with numbers, and one concrete next step.',
          after: 'That is a real handoff. The answer comes first, the assumptions second, and one next step last.',
        },
      },
      { say: 'Notice the email order: answer first, assumptions next, suggestion last. A busy person may read only the first line, so make it count.' },
    ],
    recap: [
      'A good sheet keeps inputs in labeled cells and calculates everything else with formulas that point at them.',
      'Break-even is fixed cost divided by profit per unit. Round up, because you cannot sell part of a unit.',
      'A model lets you ask what-if by changing one cell. Check one result by hand so you can trust the rest.',
      'Report the answer first, then your assumptions, then one next step.',
    ],
    words: [
      { term: 'cell reference', means: 'a formula part that points to a cell, like B3, instead of typing its number' },
      { term: 'input', means: 'a number someone might change, kept in its own labeled cell' },
      { term: 'formula', means: 'a spreadsheet entry beginning with =, which calculates from other cells' },
      { term: 'assumption', means: 'something treated as true in a model, like a fixed price' },
      { term: 'what-if', means: 'changing one input to see how the result moves' },
    ],
    homework: {
      deed: 'Build a break-even sheet for a pretend side business',
      how: '1) Open Google Sheets or Excel. 2) Pick something you could sell: cookies, tutoring hours or stickers. 3) Put the fixed cost, the cost per unit and the price in labeled input cells. 4) Add formulas for profit per unit and break-even, rounded up with =ROUNDUP(B5,0). 5) Change the price and see what moves. 6) Write a 3-sentence note giving the answer first, and keep both.',
      link: 'https://support.google.com/docs',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math101-10',
    title: 'Ratios, units and materials lists',
    minutes: 12,
    goals: [
      'Convert units by cancelling them like fractions',
      'Turn a coverage rate into a materials quantity',
      'Write a materials list that rounds the way the store sells',
    ],
    steps: [
      {
        say: 'Today the case is Maria, a painter. A client wants one bedroom painted, two coats. How much paint should she buy?',
        board: {
          title: 'Ratios, Units and Materials',
          lines: [
            'The case: how much paint for one room?',
            'Units cancel like fractions',
            'Coverage rate turns area into quantity',
            'Buy in whole units, rounded up',
          ],
        },
      },
      { say: 'Every trade does this: paint, flooring, concrete, fabric, fertilizer. Measure, apply a rate, add a bit extra, and round to how it is sold.' },
      {
        say: 'First the area. Maria measures the walls: two walls 12 feet by 8 feet, two walls 10 feet by 8. Then she subtracts a door and a window.',
        board: {
          title: 'Wall area',
          lines: [
            'Two walls 12 × 8:  2 × 96 = 192 sq ft',
            'Two walls 10 × 8:  2 × 80 = 160 sq ft',
            'Door 3 × 7 = 21, window 15:  subtract 36',
            'Paintable: 352 − 36 = 316 sq ft',
          ],
        },
      },
      { say: 'Two coats means the paint has to cover the area twice. So 316 times 2 is 632 square feet of coverage.' },
      { say: 'Add a little extra, about ten percent, for spills. Here that is 1.99 gallons, still 2.' },
      {
        say: "The can's label says one gallon covers about 350 square feet. Divide to get gallons. The units show you what to do.",
        board: {
          title: 'Gallons needed',
          lines: [
            '632 sq ft ÷ 350 sq ft per gallon',
            '= 1.81 gallons',
            'Paint is sold by the gallon: buy 2',
            'Always round UP for materials',
          ],
        },
      },
      {
        check: {
          ask: 'The job needs 1.81 gallons of paint. The store sells whole gallons. How many does Maria buy?',
          replies: ['1', '1.81', '2', '3'],
          right: 2,
          why: 'Paint is sold by the gallon, and 1 would leave the room unfinished. She buys 2, since rounding down runs short. Three would be waste she does not need, unless she wants a spare.',
        },
      },
      { say: 'Now units. Cancel them like fractions. To change 12 feet to inches, multiply by 12 inches per foot. The feet cancel and inches remain.' },
      {
        say: 'Here is the method on a speed. How many feet per second is 60 miles per hour? Write each conversion as a fraction equal to one.',
        board: {
          title: '60 mi/h to ft/s',
          lines: [
            '60 mi/h × 5280 ft/mi × 1 h/3600 s',
            'miles cancel, hours cancel',
            '= 60 × 5280 / 3600',
            '= 88 ft/s',
          ],
        },
      },
      { say: 'If the units that are left are not the ones you wanted, something is upside down. Units are a free check on your arithmetic.' },
      { say: 'Ratios work the same way. If 2 gallons cover one room, then 6 gallons cover three rooms. Scale with a ratio, then check that it is sensible.' },
      {
        check: {
          ask: 'A hallway is 30 feet long. Which calculation converts it to inches so the feet cancel?',
          replies: ['30 ft × 12 in/ft', '30 ft ÷ 12 in/ft', '30 ft × 1 ft/12 in', '30 ft + 12 in'],
          right: 0,
          why: 'Multiply by 12 in/ft so the feet cancel and inches remain: 30 × 12 = 360 inches. The other forms leave feet squared or feet per inch, and the units warn you.',
        },
      },
      { say: 'This same arithmetic sizes medicine doses. Those are always checked by a licensed pharmacist or nurse. Never use homework for real medicine.' },
      { pause: 'Questions? Units that cancel is the idea that catches the most errors, so ask until it clicks.' },
      {
        solve: {
          title: 'Feet per second',
          prompt: 'A cyclist travels 15 miles per hour. How many feet per second is that? (5,280 feet in a mile, 3,600 seconds in an hour.) Give your answer to one decimal place.',
          answer: 22,
          tolerance: 0.06,
          unit: 'ft/s',
          hints: [
            'Write 15 mi/h × 5280 ft/mi × 1 h/3600 s so that miles and hours cancel.',
            '15 × 5280 = 79,200. Divide by 3,600.',
          ],
          solution: '15 × 5280 / 3600 = 79,200 / 3,600 = 22 ft/s. Check with the earlier fact: 60 mi/h is 88 ft/s, and 15 is a quarter of 60, so a quarter of 88 is 22. ✓',
          after: 'Twenty-two feet per second. Checking against a number you already know is the quickest sanity test.',
        },
      },
      {
        solve: {
          title: 'A second room',
          prompt: 'Another room has 280 square feet of paintable wall and needs two coats. One gallon covers about 350 square feet. How many whole gallons must Maria buy?',
          answer: 2,
          unit: 'gallons',
          hints: [
            'Two coats cover the area twice: 280 × 2 = 560 square feet.',
            '560 / 350 = 1.6 gallons. Paint is sold whole, so round up.',
          ],
          solution: '280 × 2 = 560 sq ft of coverage. 560 / 350 = 1.6 gallons. Round up to 2 whole gallons. Check: 2 gallons cover 700 sq ft, which is more than 560. ✓',
          after: 'Two gallons. Notice that 1 gallon would have covered only one coat.',
        },
      },
      {
        explain: {
          ask: 'Explain how you turn a measured area into a number of cans, and why you round the way you do.',
          look: ['area', 'coats', 'coverage', 'divide', 'round up'],
          model: 'Multiply the area by the number of coats, divide by how much one gallon covers, and round up to a whole gallon, because paint is sold whole and rounding down leaves the job short.',
        },
      },
      { say: 'Maria texts the client her list: 2 gallons, a roller and tape. A clear list with the math behind it builds trust.' },
    ],
    recap: [
      'Area × number of coats ÷ coverage per unit gives the quantity. Subtract doors and windows from the wall area first.',
      'Round materials UP to the unit the store sells. Rounding down leaves the job unfinished.',
      'To convert units, multiply by fractions equal to one so the unwanted units cancel.',
      'If the units left over are wrong, something is upside down. Real medicine math is always checked by a licensed professional.',
    ],
    words: [
      { term: 'coverage', means: 'how much area one unit of paint or material covers, from the label' },
      { term: 'unit conversion', means: 'changing a measurement to other units, like feet to inches' },
      { term: 'dimensional analysis', means: 'cancelling units like fractions to set up and check a calculation' },
      { term: 'materials list', means: 'a list of what to buy, with quantities and units' },
      { term: 'waste factor', means: 'extra material added for cuts, spills and mistakes' },
    ],
    homework: {
      deed: 'Write a paint list for one real room of yours',
      how: '1) Measure the height and each wall of one room at home with a tape (floor-level work only, no ladders). 2) Subtract doors and windows. 3) Find a paint can online and read its coverage per gallon. 4) Calculate gallons for two coats and round up. 5) Write the list with quantities and the arithmetic under it, and keep it.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math101-11',
    title: 'Reading a loan',
    minutes: 13,
    goals: [
      'Use the loan payment formula and find the total interest',
      'Compare two loan lengths and say what the difference costs',
      'Explain the choice in a short reply to a customer',
    ],
    steps: [
      {
        say: "Today the case is Devon, who wants a $12,000 car loan. Is the dealer's payment fair, and which length is smarter?",
        board: {
          title: 'Reading a Loan',
          lines: [
            'The case: a $12,000 loan at 4.8% a year',
            'Monthly rate = APR / 12',
            'Payment formula, then total interest',
            'Shorter means higher payments, less interest',
          ],
        },
      },
      { say: 'Loans use the compound interest idea from the first unit, but in reverse: the bank wants a steady payment that ends the debt exactly on time.' },
      {
        say: 'The formula looks scary but uses only what you know. P is the amount borrowed, r is the monthly rate, and n is the number of months.',
        board: {
          title: 'Loan payment formula',
          lines: [
            'M = P · r / (1 − (1 + r)^(−n))',
            'P = amount borrowed',
            'r = APR / 12, as a decimal',
            'n = number of monthly payments',
          ],
        },
      },
      { say: 'APR is the yearly rate. Divide by 12 for the monthly rate. At 4.8 percent, r is 0.048 divided by 12, which is 0.004.' },
      { say: 'Use your calculator carefully. Type the exponent as a negative power, or divide 1 by (1 + r) raised to n. Check that the result is near, not above, 1.' },
      {
        say: "Let's use a loan we can check by feel. $18,000 at 6 percent for 60 months. The payment comes to $347.99.",
        board: {
          title: '$18,000 at 6% for 60 months',
          lines: [
            'r = 0.06 / 12 = 0.005, n = 60',
            '(1.005)^(−60) = 0.7414',
            'M = 18000 × 0.005 / (1 − 0.7414) = $347.99',
            'Total paid: 60 × 347.99 = $20,879.40',
          ],
        },
      },
      { say: 'Total interest is total paid minus borrowed: $20,879.40 − $18,000, about $2,879. Lenders round each payment, so cents may differ.' },
      {
        check: {
          ask: 'A loan has an APR of 9%. What monthly rate r goes in the payment formula?',
          replies: ['0.09', '0.0075', '0.9', '0.00075'],
          right: 1,
          why: 'Divide the yearly rate by 12: 0.09/12 = 0.0075. Using 0.09 would treat each month as a whole year of interest. Always turn the percent into a decimal and divide by 12.',
        },
      },
      {
        say: 'Now Devon\'s loan. Same $12,000 at 4.8 percent, but two lengths: 36 months and 48 months. Compare them side by side.',
        board: {
          title: '$12,000 at 4.8% APR',
          lines: [
            '36 months: payment $358.57, total interest $908.67',
            '48 months: payment $275.27, total interest $1,212.75',
            'Longer: payment drops $83.30 a month',
            'Longer: costs $304.08 more in interest',
          ],
        },
      },
      { say: 'This is the trade a lender hopes you will not think about. A lower payment feels cheaper, but the loan runs longer, so you pay more interest in total.' },
      {
        check: {
          ask: 'Devon picks the 48-month loan instead of the 36-month. What does the choice do?',
          replies: ['Lowers the payment and raises the total interest', 'Lowers both the payment and total interest', 'Raises the payment and lowers the interest', 'Changes nothing but the due date'],
          right: 0,
          why: 'Spreading the same debt over more months makes each payment smaller, but interest builds for longer, so the total is higher. Here it is $304.08 more.',
        },
      },
      { say: 'Fair questions to ask any lender: what is the APR, are there fees, is there a penalty for paying early, and what is the total I will pay?' },
      { say: 'Interest is heaviest at the start, because the balance is highest. As the balance falls, more of each payment goes to the loan itself.' },
      {
        explain: {
          ask: 'Explain in your own words why a longer loan has a lower payment but costs more in total.',
          look: ['payment', 'longer', 'interest', 'total', 'months'],
          model: 'A longer loan spreads the debt over more months, so each payment is smaller. But interest keeps building for more months, so the total paid, and the interest, are higher.',
        },
      },
      { say: 'In the U.S., lenders must show you the APR and total of payments in the loan disclosure. Read those lines first. Never sign unread.' },
      { pause: 'Questions? The formula only needs three inputs, so tell me which part still feels murky.' },
      {
        solve: {
          title: 'First month of interest',
          prompt: 'Devon borrows $12,000 at 4.8% APR. How much interest does the loan charge in the very first month? (Monthly interest is the balance times the monthly rate.)',
          answer: 48,
          unit: 'dollars',
          hints: [
            'The monthly rate is 0.048 / 12 = 0.004.',
            'Interest = 12,000 × 0.004.',
          ],
          solution: 'Monthly rate = 0.048 / 12 = 0.004. Interest = 12,000 × 0.004 = $48. Check: $48 a month is $576 a year, which is 4.8% of $12,000. ✓',
          after: 'Forty-eight dollars. Of the $358.57 payment, only about $310 goes to the balance in month one.',
        },
      },
      {
        solve: {
          title: 'The cost of waiting longer',
          prompt: 'Devon compares two loans. The 36-month loan totals $12,908.67 in payments and the 48-month totals $13,212.75. How many more dollars in interest does the longer loan cost?',
          answer: 304.08,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Both loans borrow the same $12,000, so just compare the totals.',
            'Subtract: 13,212.75 − 12,908.67.',
          ],
          solution: '13,212.75 − 12,908.67 = 304.08. The longer loan costs $304.08 more in interest. Check: interest is 1,212.75 − 908.67 = 304.08. ✓',
          after: '$304.08. That is what the lower payment costs Devon in total.',
        },
      },
      {
        code: {
          title: 'Reply to Devon',
          kind: 'write',
          prompt: 'Write a reply to Devon in 40 to 110 words. Compare the 36-month ($358.57 a month) and 48-month ($275.27 a month) loans, say what the longer loan costs in total, and let Devon decide.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Mentions both loan lengths', uses: '36', flags: '' },
            { name: 'Mentions the 48-month loan', uses: '48', flags: '' },
            { name: 'Mentions interest', uses: 'interest', flags: 'i' },
          ],
          hints: [
            'Start with the trade: the longer loan has a lower payment but costs more.',
            'Give the numbers: $83.30 a month lower, about $304 more interest.',
            'End by leaving the choice with Devon, based on the budget.',
          ],
          solution: 'Hi Devon, here is the trade. The 48-month loan lowers your payment from $358.57 to $275.27, which saves $83.30 a month. But the 36-month loan has less total interest: about $909 against $1,213, a difference of $304. If the higher payment fits your budget, 36 months costs less overall. If cash is tight, 48 is fine. It is your call.',
          review: 'Look for both loan lengths compared with numbers, the total-interest difference, and the decision left with the customer.',
          after: 'That is an honest answer: the numbers, the trade-off, and the decision left with the person who owns it.',
        },
      },
    ],
    recap: [
      'The payment is M = P·r / (1 − (1 + r)^(−n)), with r the APR divided by 12 and n the number of months.',
      'Total interest is the total of all payments minus the amount borrowed.',
      'A longer loan lowers the monthly payment but raises the total interest.',
      'Read the APR and total of payments on the loan disclosure, and ask about fees and early-payoff penalties.',
    ],
    words: [
      { term: 'APR', means: 'annual percentage rate: the yearly cost of borrowing, shown as a percent' },
      { term: 'principal', means: 'the amount borrowed, before interest' },
      { term: 'term', means: 'how long a loan lasts, such as 36 or 48 months' },
      { term: 'amortization', means: 'paying off a loan with equal payments over time' },
      { term: 'total interest', means: 'all the payments added up, minus the principal' },
      { term: 'loan disclosure', means: 'the form that states the APR and total of payments' },
    ],
    homework: {
      deed: 'Check a loan payment by formula and by calculator',
      how: '1) Find a real loan ad or invent one: a car, a phone on payments or a student loan example. 2) Write down P, the APR and the number of months. 3) Compute the monthly rate and the payment with the formula, using a calculator. 4) Check it against a free online loan calculator. 5) Work out the total interest and write one sentence saying whether you would take it. Never enter personal data into a calculator site.',
      link: 'https://www.consumerfinance.gov/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math101-12',
    title: 'Models, forecasts and honest reports',
    minutes: 13,
    goals: [
      'Choose a linear or exponential model by checking differences and ratios',
      'Make a forecast and say how far you can trust it',
      'Write the forecast with its assumptions and limits',
    ],
    steps: [
      {
        say: 'Today the case is Sam, who runs a small community gym. The owner asks how many members we will have next year. Be honest about it.',
        board: {
          title: 'Models, Forecasts, Reports',
          lines: [
            'The case: forecast gym membership',
            'Linear or exponential? Test the data',
            'Forecast, then say how far to trust it',
            'Report: number, assumption, limit',
          ],
        },
      },
      { say: 'Members at the end of months 1 to 6: 120, 135, 150, 165, 180, 195. Is this a line, or does it grow by a percent?' },
      {
        say: 'Two quick tests. Look at the differences between months. If they are equal, it is linear. Look at the ratios. If they are equal, it is exponential.',
        board: {
          title: 'Differences or ratios?',
          lines: [
            'Members: 120, 135, 150, 165, 180, 195',
            'Differences: 15, 15, 15, 15, 15  → equal: linear',
            'Ratios: 1.125, 1.11, 1.10 ...  → not equal',
            'Model: n = 105 + 15m',
          ],
        },
      },
      { say: 'The slope is 15 members a month, and the intercept is 105. Check month 1: 105 plus 15 is 120. Month 6: 105 plus 90 is 195. It fits both ends.' },
      { say: 'A model is only a story that fits the numbers so far. A good analyst checks the story against every point, not just the first and last.' },
      {
        check: {
          ask: 'Data: 100, 110, 121, 133.1. Is the growth linear or exponential?',
          replies: ['Linear: it keeps adding about 10', 'Exponential: each term is 1.1 times the last', 'Neither: the data is random', 'Linear: it adds 11'],
          right: 1,
          why: 'Differences are 10, 11 and 12.1, which are not equal. Ratios are all 1.1, so it is exponential with factor 1.1. Month 8 would be 100 × 1.1^7, about 194.9.',
        },
      },
      {
        say: 'A spreadsheet can check you: select the data, insert a chart, add a trendline and show its equation. Use it to check your own work.',
        board: {
          title: 'The spreadsheet check',
          lines: [
            'Insert a scatter chart of the data',
            'Add a trendline, choose linear or exponential',
            'Show the equation on the chart',
            'It should match (an exponential one reads a·e^(bx))',
          ],
        },
      },
      { say: 'Now forecast. Month 12 at 105 plus 15 times 12 is 285 members. That is the model\'s answer. But a good analyst says more than one number.' },
      {
        say: 'Say how far you trust it. Six months of data is a short run. Seasons, price changes, a new competitor, all can bend a line.',
        board: {
          title: 'Honest forecasts',
          lines: [
            'State the model: n = 105 + 15m',
            'State the assumption: same pace continues',
            'Near the data, trust more. Far away, less.',
            'Month 120 would say 1,905 members: absurd',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the most honest way to report the forecast?',
          replies: ['The gym will have 285 members in month 12.', 'If growth continues at 15 a month, we expect about 285 members in month 12.', 'Membership will keep growing forever.', 'The data cannot tell us anything.'],
          right: 1,
          why: 'It gives the number, the assumption it depends on, and the word "expect" instead of promising. A forecast is a conditional statement, not a guarantee.',
        },
      },
      { say: 'Charts can mislead too. If a bar chart starts its axis at 100 instead of 0, a small rise looks huge. Label axes with units and start bars at zero.' },
      { say: 'Present a range when you can. Saying about 270 to 300 members is more honest than one sharp number, and it invites a useful discussion.' },
      { say: 'Never invent or round data to fit a story. If a point does not fit the line, note it. An honest report earns the next job.' },
      { say: 'When the owner asks why, show your table and your formula. A forecast you can explain is worth more than one you cannot.' },
      {
        note: {
          prompt: 'In your own words: how do you tell linear data from exponential data, and what three things should a forecast report say?',
          example: 'Equal differences mean linear and equal ratios mean exponential. A forecast gives the number, the assumption it depends on, and its limit.',
        },
      },
      { pause: 'Questions? Telling a line from an exponential is worth getting right, so ask now.' },
      {
        solve: {
          title: 'When do we reach 400?',
          prompt: 'The model is `n = 105 + 15m`, where m is months. In which month does the model first reach at least 400 members? Give a whole number of months.',
          answer: 20,
          unit: 'months',
          hints: [
            'Set 105 + 15m = 400 and solve for m.',
            '15m = 295, so m = 19.67. Membership counts at the end of whole months, so round up.',
          ],
          solution: '105 + 15m = 400 gives 15m = 295, so m = 19.67. At month 19 the model gives 390, still short. At month 20 it gives 405. So month 20. ✓',
          after: 'Month twenty. Rounding up again: the model has to actually reach 400.',
        },
      },
      {
        solve: {
          title: 'The exponential case',
          prompt: 'A rival gym has 100 members in month 1 and grows 10% each month (factor 1.1). How many members does it have in month 8? Give your answer to the nearest member.',
          answer: 195,
          tolerance: 0.6,
          unit: 'members',
          hints: [
            'Month 1 is 100, so month 8 has seven growth steps: 100 × 1.1^7.',
            '1.1^7 is about 1.9487. Multiply by 100.',
          ],
          solution: 'Month 8 is 100 × 1.1^7 = 100 × 1.9487 = 194.87, about 195 members. Check: 1.1^7 is a little under 2, since doubling at 10% takes 7.3 months. ✓',
          after: 'About 195. It multiplies each month, so it would soon leave any straight line far behind.',
        },
      },
      {
        code: {
          title: 'The forecast paragraph',
          kind: 'write',
          prompt: 'Write the forecast paragraph for the gym owner in 50 to 110 words. Give the month-12 forecast of 285, the assumption it rests on, and one limit of the forecast.',
          starter: '',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Gives the forecast of 285', uses: '\\b285\\b' },
            { name: 'States an assumption', uses: 'assum|if |continue', flags: 'i' },
            { name: 'Names a limit or risk', uses: 'limit|risk|uncertain|only six|short|season|change', flags: 'i' },
          ],
          hints: [
            'Lead with the forecast: about 285 members in month 12.',
            'Say what has to stay true: growth stays near 15 new members a month.',
            'Name one thing that could break it: only six months of data, or the season.',
          ],
          solution: 'We expect about 285 members at the end of month 12. This assumes growth continues at 15 new members a month, as it has for the past six months. The main limit is that six months is a short record. A new competitor, a price change or a seasonal drop could all change the pace, so I suggest we recheck the line each month.',
          review: 'Look for the forecast number, a stated assumption, and an honest limit.',
          after: 'Number, assumption, limit. That is what a trustworthy forecast sounds like.',
        },
      },
    ],
    recap: [
      'Equal differences mean linear growth; equal ratios mean exponential growth. Check both before choosing a model.',
      'A trendline in a spreadsheet is a good check on a model you worked out by hand.',
      'A forecast is conditional: state the model, the assumption, and how far you trust it. Trust is highest near the data.',
      'Label axes with units, start bar charts at zero, and never change data to fit a story.',
    ],
    words: [
      { term: 'model', means: 'an equation that describes how something changes, used to predict' },
      { term: 'forecast', means: 'a prediction about the future made with a model' },
      { term: 'trendline', means: 'a line or curve fitted to data on a chart' },
      { term: 'extrapolation', means: 'predicting past the range of the data, which is less reliable' },
      { term: 'assumption', means: 'something taken to be true for the model to work' },
      { term: 'common ratio', means: 'the constant factor between steps in exponential growth' },
    ],
    homework: {
      deed: 'Chart six real numbers, fit a trend and write a forecast',
      how: '1) Gather six numbers over time from your own life: weekly steps, savings balance, words written or screen time. 2) Put them in a sheet and test the differences and the ratios. 3) Insert a chart with a trendline and the equation. 4) Forecast one point ahead. 5) Write a short paragraph with the forecast, the assumption and one limit. Keep the sheet and the paragraph.',
      link: 'https://support.google.com/docs',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math101-13',
    title: 'Project: ask one question about your money',
    minutes: 12,
    goals: [
      'Choose one question about your own money that a model can answer',
      'Name the inputs and the output, and write the equation by hand',
      'Estimate the answer before you build anything',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you build one thing for yourself: a spreadsheet model that answers a real question about your money.',
        board: {
          title: 'Project: My Money Model',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: build it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'It is yours to keep. Use it next month, put it in a portfolio, talk about it in an interview. We start with the plan, the step people skip.' },
      {
        say: 'A model answers one question. A vague wish is not a question. Compare these two, then write yours.',
        board: {
          title: 'A question a model can answer',
          lines: [
            'Vague: "How do I save more?"',
            'Better: "When do I reach $1,200 if I add $60 a month?"',
            'A number goal, an amount per step, a time unit',
            'Debt works too: "When is this $2,400 paid off?"',
          ],
        },
      },
      { say: 'If you have no savings goal, pretend to. Use a real wish, like a laptop or a trip. The skill is the same, and nothing here puts real money at risk.' },
      { say: 'Keep it small enough to finish in four short sittings. A modest model you finish beats a grand one you abandon.' },
      {
        check: {
          ask: 'Which of these is a question a spreadsheet model can answer?',
          replies: ['Am I good with money?', 'How long until I have $900 if I save $45 a week?', 'Should I be saving more?', 'What will the economy do?'],
          right: 1,
          why: 'It has a goal ($900), a rate ($45 a week) and a result you can calculate (weeks). The others are opinions or too broad to model with your own numbers.',
        },
      },
      {
        say: 'Next, list the pieces. Inputs are numbers you choose or know. The output is what you want to find. Here is the savings project.',
        board: {
          title: 'Inputs and output',
          lines: [
            'Goal: $1,200',
            'Starting balance: $150',
            'Deposit each month: $60',
            'Yearly interest rate: 4%   Output: months to the goal',
          ],
        },
      },
      { say: 'Write the equation by hand first. Ignore interest and the balance after m months is 150 plus 60 times m. Set it equal to 1,200 and solve.' },
      {
        say: 'That is a line, the same kind you built from data. Interest makes it curve a little, which the sheet will handle later.',
        board: {
          title: 'The equation by hand (no interest)',
          lines: [
            'balance = 150 + 60m',
            '150 + 60m = 1200',
            '60m = 1050',
            'm = 17.5, so month 18',
          ],
        },
      },
      {
        check: {
          ask: 'With 4% yearly interest added, will the goal be reached sooner than 17.5 months, later, or at the same time?',
          replies: ['Later: interest slows saving', 'Sooner: interest adds to the balance', 'The same time', 'It cannot be told'],
          right: 1,
          why: 'Interest only adds money, so the balance is higher each month than the no-interest line. The goal comes a little sooner. Estimating the direction first is how you catch a bug later.',
        },
      },
      { say: 'This is your estimate: about 17 or 18 months. When the sheet gives 17 months you will believe it. If it said 40, you would know to hunt for a mistake.' },
      { say: 'Writing your estimate down before building is a professional habit. You cannot quietly change it after you see the answer.' },
      {
        note: {
          prompt: 'In your own words: what are the inputs and the output of your project, and what is your estimate?',
          example: 'My inputs are a goal, a starting balance, a monthly deposit and a rate. The output is months to the goal. I estimate about 17 or 18.',
        },
      },
      {
        say: 'Last, decide what finished looks like, so you know when to stop. Write it now. It keeps the project small.',
        board: {
          title: 'Done means',
          lines: [
            'Inputs in labeled cells, units shown',
            'One column of balances, one answer cell',
            'Matches my hand calculation',
            'One chart, and one sentence of what I learned',
          ],
        },
      },
      { say: 'Real data about your money is private. Keep your sheet to yourself, or use rounded or made-up numbers if you ever share it. No account numbers, ever.' },
      { pause: 'Questions? Choosing the question is the hardest step, so ask now if yours is still fuzzy.' },
      {
        solve: {
          title: 'Months by hand',
          prompt: 'Your plan: goal $1,200, start $150, deposit $60 a month, no interest. Solve `150 + 60m = 1200` for m, in months. A decimal is fine here.',
          answer: 17.5,
          tolerance: 0.05,
          unit: 'months',
          hints: [
            'Subtract 150 from both sides: 60m = 1050.',
            'Divide 1,050 by 60.',
          ],
          solution: '150 + 60m = 1200, so 60m = 1050 and m = 1050/60 = 17.5. Since deposits come monthly, the balance first passes $1,200 in month 18. Check: 150 + 60(17.5) = 1200. ✓',
          after: 'Seventeen and a half, so month 18 without interest. That is your first estimate.',
        },
      },
      {
        solve: {
          title: 'A debt version',
          prompt: 'If your project is a debt: you owe $2,400 at 18% APR. How much interest does the first month add? (Monthly rate is the APR divided by 12.)',
          answer: 36,
          unit: 'dollars',
          hints: [
            'Monthly rate = 0.18 / 12 = 0.015.',
            'Interest = 2,400 × 0.015.',
          ],
          solution: 'Monthly rate = 0.18/12 = 0.015. Interest = 2,400 × 0.015 = $36. Check: $36 a month is $432 a year, which is 18% of $2,400. ✓',
          after: 'Thirty-six dollars. If you pay $150 a month, only $114 of the first payment shrinks the debt.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your own project plan in 30 to 90 words: your question, the inputs you know, and your rough estimate of the answer. Use your own numbers, or invented ones.',
          starter: '',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Uses numbers', uses: '\\d' },
            { name: 'Gives an estimate', uses: 'estimate|about|roughly|guess|expect', flags: 'i' },
          ],
          hints: [
            'Start with the question: When will I reach $1,200 if I add $60 a month?',
            'List your inputs: a start of $150 and a 4% yearly rate.',
            'End with your estimate: about 17 or 18 months.',
          ],
          solution: 'When will I reach $1,200 if I add $60 a month? My inputs are a $150 starting balance and a 4% yearly interest rate. By hand, without interest, I estimate about 17.5 months, so the model should say 17 or 18. If the sheet says something far from that, I will look for a mistake.',
          review: 'Look for a real question, named inputs with numbers, and an estimate made before building.',
          after: 'That is a plan: a question, the inputs, and an estimate to test the sheet against.',
        },
      },
    ],
    recap: [
      'A model answers one question with a goal, a rate and a time unit. A vague wish is not yet a question.',
      'List the inputs and the one output, and write the equation by hand before opening a spreadsheet.',
      'Estimate the answer and its direction first, so you can tell when the sheet is wrong.',
      'Decide what done looks like, and keep private financial data private.',
    ],
    words: [
      { term: 'model', means: 'a set of numbers and equations that stands in for something real, to predict' },
      { term: 'input', means: 'a number you know or choose, like a deposit or an interest rate' },
      { term: 'output', means: 'the result you want to find, like months to a goal' },
      { term: 'estimate', means: 'a rough answer worked out before the exact one' },
      { term: 'scope', means: 'how much a project includes, kept small enough to finish' },
    ],
    homework: {
      deed: 'Write your project plan: the question, inputs and an estimate',
      how: '1) Choose one question about your own money: a savings goal or paying off a debt. Use made-up numbers if you prefer. 2) Write the goal, the starting amount, the amount per month and the yearly rate. 3) Write the equation by hand and solve it with no interest. 4) Write your estimate and whether interest makes it sooner or later. 5) Write what done looks like. Keep this page: it is step one of your portfolio piece.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math101-14',
    title: 'Project: build the sheet',
    minutes: 13,
    goals: [
      'Lay out inputs and a month-by-month table in a spreadsheet',
      'Write a formula that fills down, with fixed references where needed',
      'Make a cell that reports the month the goal is reached',
    ],
    steps: [
      {
        say: 'Today you build. Open Google Sheets or Excel. Use your plan from last time: inputs, one output, and your estimate written down.',
        board: {
          title: 'Project: Build the Sheet',
          lines: [
            'Inputs in labeled cells at the top',
            'A table: month, balance',
            'One formula, filled down',
            'One answer cell: the month the goal is reached',
          ],
        },
      },
      { say: 'Nothing new here: a changing balance, written so the computer repeats it. For a debt, subtract the payment and count balances above zero.' },
      { say: 'Build in small steps and look at the sheet after each one. A bug you find after three cells is easy. After thirty it is a puzzle.' },
      {
        say: 'Start with the inputs, each in its own labeled cell, with units. This is the top of the sheet. Use your own numbers.',
        board: {
          title: 'Inputs block',
          lines: [
            'A1 Goal ($)             B1 1200',
            'A2 Starting balance ($) B2 150',
            'A3 Deposit per month    B3 60',
            'A4 Yearly rate          B4 4%',
          ],
        },
      },
      { say: 'Type 4% with the percent sign, or enter 0.04 and format it as a percent. A bare 4 means 400 percent, and that is a classic bug.' },
      {
        say: 'Now the table. Month zero is today. Each new row takes the balance above, adds a month of interest, and adds the deposit.',
        board: {
          title: 'The table',
          lines: [
            'A8 Month    B8 Balance',
            'A9  0       B9  =B2',
            'A10 1       B10 =B9*(1+$B$4/12)+$B$3',
            'Copy B10 down about 40 rows',
          ],
        },
      },
      { say: 'The dollar signs lock a reference. Without them, copying down slides B4 to B5, B6 and on, which are not your rate and deposit.' },
      {
        check: {
          ask: 'You copy =B9*(1+B4/12)+B3 down the column without dollar signs. What goes wrong?',
          replies: ['Nothing: the references stay put', 'B4 and B3 slide down to the wrong cells, so rows below the first are wrong', 'The balance column turns negative', 'The spreadsheet refuses to copy it'],
          right: 1,
          why: 'Copying moves relative references down with the formula. Row 11 would use B5 and B4 instead of the rate and deposit. The dollar signs, as in $B$4, lock them in place.',
        },
      },
      { say: 'After you fill down, check the first two rows by hand. Row 1 is your start times the monthly rate, plus the deposit. Fix it before going on.' },
      {
        say: 'Last piece: an answer cell. Count how many balances are below the goal. That count is the first month at or above it.',
        board: {
          title: 'The answer cell',
          lines: [
            'B5 Month goal reached',
            '=COUNTIF(B9:B49,"<"&B1)',
            'Counts balances below the goal, starting at month 0',
            'Check: the answer matches the first row at or above',
          ],
        },
      },
      {
        check: {
          ask: 'Why use =B9*(1+$B$4/12)+$B$3 instead of typing =B9*1.0033+60?',
          replies: ['It is faster for the computer', 'So changing an input updates every row, and nothing is hidden', 'Typed numbers are not allowed', 'It gives a more accurate answer'],
          right: 1,
          why: 'With references, you change one input cell and the whole table follows. Typed numbers are hidden assumptions, and the rounded 1.0033 would also drift. You practiced this in the break-even sheet.',
        },
      },
      { say: 'Format money cells as dollars with two decimals, and keep the full precision underneath. Do not round inside formulas. Round only what you show.' },
      { say: 'Give the sheet a title and one line saying what it answers. Someone opening it in a month, maybe you, should know at once what it is for.' },
      { pause: 'Questions? Absolute references are the new idea today, so ask now if the dollar signs still seem odd.' },
      {
        solve: {
          title: 'Row 1 by hand',
          prompt: 'With start $150, deposit $60 and a 4% yearly rate, what balance should row 1 (month 1) show? Use `150 × (1 + 0.04/12) + 60`. Give dollars to the cent.',
          answer: 210.5,
          tolerance: 0.02,
          unit: 'dollars',
          hints: [
            'The monthly rate is 0.04/12 = 0.003333.',
            '150 × 1.003333 = 150.50. Then add the 60 deposit.',
          ],
          solution: '150 × (1 + 0.04/12) = 150 × 1.0033333 = 150.50. Add the deposit: 150.50 + 60 = $210.50. Check: one month of 4% interest on $150 is 50 cents. ✓',
          after: 'Two hundred ten fifty. If your sheet shows that in row 1, your formula is right.',
        },
      },
      {
        solve: {
          title: 'Row 2 by hand',
          prompt: 'Row 1 shows $210.50. What should row 2 (month 2) show with the same inputs? Give dollars to the cent.',
          answer: 271.2,
          tolerance: 0.02,
          unit: 'dollars',
          hints: [
            'Interest on 210.50 for one month is 210.50 × 0.003333 = 0.70.',
            'Add the interest and the 60 deposit to 210.50.',
          ],
          solution: '210.50 × 1.0033333 = 211.20. Add the deposit: 211.20 + 60 = $271.20. Check: months 1 and 2 each add 60 plus a little interest, so the gain is about 60.70. ✓',
          after: 'Two seventy-one twenty. Hand-checking two rows gives you real confidence in the other forty.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a dollar sign in a reference like $B$4 do, and why do you need it when filling down?',
          example: 'It locks the reference so it does not slide when the formula is copied. Without it, the rate and deposit cells move down into the wrong cells.',
        },
      },
      { say: 'Homework is the build. Take your time with row 1 and row 2, and check them by hand before you copy the formula down.' },
    ],
    recap: [
      'Put inputs in labeled cells with units, and build a table where each row is computed from the row above.',
      'Lock references to inputs with dollar signs, like $B$4, so copying the formula down does not slide them.',
      'Type percents as 4% or 0.04, never a bare 4, and do not round inside formulas.',
      'Check the first rows by hand before trusting the rest, and add an answer cell for the month the goal is reached.',
    ],
    words: [
      { term: 'relative reference', means: 'a cell reference like B4 that shifts when a formula is copied' },
      { term: 'absolute reference', means: 'a locked reference like $B$4 that stays the same when copied' },
      { term: 'fill down', means: 'copying a formula down a column so each row repeats it' },
      { term: 'COUNTIF', means: 'a spreadsheet function that counts cells meeting a condition' },
      { term: 'recurrence', means: 'a rule that gets each value from the one before it' },
    ],
    homework: {
      deed: 'Build your money model in a spreadsheet',
      how: '1) Open Google Sheets or Excel. 2) Make your inputs block with labels and units. 3) Make the month and balance table with =B9*(1+$B$4/12)+$B$3 style formulas, using your own cells. 4) Fill down at least 36 rows. 5) Check rows 1 and 2 by hand and write the check beside them. 6) Add the answer cell with COUNTIF (for a debt, =COUNTIF(B9:B49,">0")) and compare it to your estimate. Save the file.',
      link: 'https://support.google.com/docs',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math101-15',
    title: 'Project: check and improve it',
    minutes: 13,
    goals: [
      'Test a model with extreme inputs and a hand cross-check',
      'Recognize the symptoms of common spreadsheet errors',
      'Use what-if tests to learn something and improve the sheet',
    ],
    steps: [
      {
        say: 'Your sheet gives an answer. Now the professional step: try to break it. A model you have not tested is a guess with a nice layout.',
        board: {
          title: 'Project: Check and Improve',
          lines: [
            'Cross-check with a different method',
            'Extreme inputs: zero rate, zero deposit',
            'Spot the symptoms of common errors',
            'What-if tests, then one improvement',
          ],
        },
      },
      { say: 'People who build models for a living do this on every sheet. Mistakes in spreadsheets are common, and they can cost real money.' },
      { say: 'Write down each test and what you found. If you ever share the sheet, those notes show that you checked it.' },
      {
        say: 'Test one is the cross-check. Set the rate to zero. Then your table should match the simple line from your plan.',
        board: {
          title: 'Cross-check with rate = 0',
          lines: [
            'Line: balance = 150 + 60m',
            'Month 17: 150 + 60(17) = 1,170',
            'Month 18: 150 + 60(18) = 1,230',
            'The table must show exactly these',
          ],
        },
      },
      { say: 'If it matches, the structure is right. If not, the bug is in the formula itself, so nothing else is worth looking at yet.' },
      {
        check: {
          ask: 'With the rate set to 0%, start $150 and deposit $60, which balance should month 17 show?',
          replies: ['$1,200', '$1,170', '$1,230', '$1,020'],
          right: 1,
          why: 'With no interest, balance = 150 + 60m. For m = 17 that is 150 + 1,020 = $1,170. At month 18 it is $1,230, which is why the goal is first reached in month 18.',
        },
      },
      {
        say: 'Test two is the extreme. Set the deposit to zero. Now the balance should grow only by interest, a little each month and never fall.',
        board: {
          title: 'More tests',
          lines: [
            'Deposit 0: balance rises by interest only',
            'Rate 0 and deposit 0: balance never changes',
            'Goal below the start: answer should be 0',
            'Change one input at a time',
          ],
        },
      },
      { say: 'Zeros and extremes are powerful because you know the right answer without a calculator. Any mismatch points straight at a bug.' },
      { say: 'You can also change one input by a small amount and watch the answer. If a tiny change makes a huge jump, something is wrong or fragile.' },
      {
        say: 'Now learn the symptoms. When the numbers look wrong, the pattern of the wrongness tells you the cause.',
        board: {
          title: 'Symptoms and causes',
          lines: [
            'Balance jumps far too fast: rate typed as 4, not 4%',
            'Same number in every row: formula not copied down',
            'Rows below row 1 wrong: missing $ signs',
            'Goal never reached: table too short, or deposit 0',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet shows $260.00 for month 1 with start $150, deposit $60 and a 4% rate. What is the likely bug?',
          replies: ['The deposit was added twice', 'The rate was typed as 4 instead of 4% or 0.04', 'The start balance is wrong', 'The month column is off by one'],
          right: 1,
          why: 'With a rate of 4, the monthly factor is 1 + 4/12 = 1.333, and 150 × 1.3333 + 60 = $260. The correct answer is $210.50. A jump that big in one month is the clue.',
        },
      },
      { say: 'Test three: compare an online savings calculator with the same inputs. Close is good; check how it compounds and times deposits.' },
      { pause: 'Questions? Tell me which test you plan to run first, or which symptom you want to hear about again.' },
      {
        solve: {
          title: 'What the bug shows',
          prompt: 'To see the bug for yourself: suppose the rate is typed as 4 instead of 4%. With start $150 and deposit $60, what balance does row 1 show? Use the factor `1 + 4/12`. Give dollars.',
          answer: 260,
          unit: 'dollars',
          hints: [
            'The monthly factor is 1 + 4/12 = 1.3333.',
            '150 × 1.3333 = 200. Add the deposit.',
          ],
          solution: '1 + 4/12 = 1.3333, and 150 × 1.3333 = 200. Add the deposit: 200 + 60 = $260. The correct row 1 is $210.50, so a $260 reading means the rate was typed as 4, which the sheet reads as 400%.',
          after: 'Two-sixty. Knowing the symptom makes the bug quick to find.',
        },
      },
      {
        solve: {
          title: 'What if you save more?',
          prompt: 'With no interest, start $150 and goal $1,200, how many months does a deposit of $75 take? Solve `150 + 75m = 1200`.',
          answer: 14,
          unit: 'months',
          hints: [
            'Subtract 150: 75m = 1050.',
            'Divide 1,050 by 75.',
          ],
          solution: '150 + 75m = 1200 gives 75m = 1050, and m = 1050/75 = 14. Check: 150 + 75(14) = 1200 exactly. So $75 a month reaches the goal in 14 months instead of 17.5.',
          after: 'Fourteen months. Fifteen more dollars a month saved about three and a half months.',
        },
      },
      {
        explain: {
          ask: 'Explain two different ways you can check that your spreadsheet model is right.',
          look: ['hand', 'zero', 'extreme', 'compare', 'calculator'],
          model: 'I can check the first rows by hand, and set the rate to zero so the table matches a simple line. I can also try extreme inputs like zero deposit, or compare to an online calculator.',
        },
      },
      { say: 'Add a what-if table: deposits of 50, 60, 75 and 100. Change the deposit, read the answer cell, and type each result in.' },
      { say: 'Then chart it: month along the bottom, balance up the side, and a column repeating the goal as a flat line. They cross at your answer.' },
    ],
    recap: [
      'Cross-check by setting the rate to zero: the table must match the simple line from your plan.',
      'Test extremes whose answers you already know: zero deposit, zero rate, a goal below the start.',
      'Symptoms point to causes: a huge jump means a percent typed as a whole number, and wrong lower rows mean missing dollar signs.',
      'Use what-if tests to learn something, then add a small table and a chart to make the answer clear.',
    ],
    words: [
      { term: 'cross-check', means: 'checking a result with a different method' },
      { term: 'extreme input', means: 'a very simple value, like zero, whose right answer you know' },
      { term: 'symptom', means: 'a visible sign of a bug, like a balance that jumps too fast' },
      { term: 'sensitivity', means: 'how much the answer changes when one input changes' },
      { term: 'what-if table', means: 'a small table showing the answer for several values of one input' },
    ],
    homework: {
      deed: 'Test your sheet three ways, then add a what-if table and chart',
      how: '1) Set the rate to 0% and confirm the table matches your hand line, such as 150 + 60m. 2) Set the deposit to 0 and confirm the balance only grows by interest. 3) Compare your result to a free online savings calculator with the same inputs, and use made-up numbers on any website. 4) Write down what you found and any bug you fixed. 5) Add a what-if table of four deposit amounts and a chart of balance against the goal. Save the file.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math101-16',
    title: 'Project: finish it and show it',
    minutes: 12,
    goals: [
      'Write a one-page summary that answers the question first',
      'Describe the project in a résumé line and in an interview answer',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the project. You have a plan, a working sheet and a checked answer. Now we make it something other people can understand and use.',
        board: {
          title: 'Project: Finish and Show It',
          lines: [
            'One page: the answer first',
            'A résumé line with a number in it',
            'A 30-second story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A model nobody can understand is wasted. A busy person reads the top of the page and maybe one more line, so we write for that reader.' },
      { say: 'Write the page last, once you trust the numbers. Then every figure on it is one you have already checked.' },
      {
        say: 'Your one-page summary has five parts. Put the answer at the very top, then give the evidence behind it.',
        board: {
          title: 'One-page summary',
          lines: [
            'Answer: "Goal reached in month 17 at $60 a month"',
            'Inputs and assumptions, with numbers',
            'The chart, labeled with units',
            'What I learned, and the next step',
          ],
        },
      },
      { say: 'State your assumptions plainly: a steady deposit, a steady rate, no surprises. An honest limit makes people trust the rest more, not less.' },
      {
        check: {
          ask: 'Which opening line belongs at the top of the one-page summary?',
          replies: ['I built a spreadsheet with many columns.', 'My sheet uses a recurrence formula.', 'At $60 a month, I reach my $1,200 goal in month 17.', 'This took me four sittings.'],
          right: 2,
          why: 'Lead with the answer. The reader should know the result before they know how you got it. The details follow, for anyone who wants them.',
        },
      },
      {
        say: 'Now your résumé. A good line starts with an action verb, says what you made, and ends with a number or a result. Compare these.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: "Responsible for a spreadsheet about money"',
            'Better: "Built a spreadsheet model that projects when a',
            'savings goal is reached, and showed a 25% larger deposit',
            'shortens the timeline by about 20%"',
          ],
        },
      },
      { say: 'Only claim what is true. If it was a class project with made-up numbers, say so if asked. Honest and specific beats impressive and vague.' },
      {
        say: 'For an interview, tell it in thirty seconds: the situation, what you did, and what happened. Practice it aloud once, even alone in a room.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: I wanted to know when I would reach a goal',
            'Action: I built and tested a spreadsheet model',
            'Result: it showed 17 months, and what to change',
            'Lesson: I learned to check a model before trusting it',
          ],
        },
      },
      {
        check: {
          ask: 'A friend asks to see your project. What should you do with the real numbers in it?',
          replies: ['Share everything, including account numbers', 'Round or replace real balances, and leave out account details', 'Never share it with anyone', 'Print it and post it'],
          right: 1,
          why: 'Your sheet is a portfolio piece, but your balances and accounts are private. Use rounded or sample numbers when you share, and never include account numbers.',
        },
      },
      { say: 'Keep the file, a screenshot of the chart, and your one page together in a folder. That is a portfolio piece you can show in under two minutes.' },
      { say: 'Name the file clearly, like money-model-goal.xlsx, not Untitled. Small habits like that make you look careful before anyone reads a word.' },
      { say: 'Next steps if you liked this: Precalculus builds curves and trigonometry, and Statistics finds patterns in noisy data. Both are on this peak.' },
      { say: 'Spreadsheet skills are worth practicing, too. Functions like SUMIF, lookups and pivot tables are asked about in many entry-level jobs.' },
      { pause: 'Any questions about finishing, sharing, or what to do next?' },
      {
        solve: {
          title: 'What a bigger deposit buys',
          prompt: 'Your plan reaches the goal in 17.5 months at $60 a month. At $75 a month it takes 14 months (no interest). By what percent does the $75 deposit shorten the time? Use (17.5 − 14)/17.5 × 100.',
          answer: 20,
          unit: 'percent',
          hints: [
            'The time saved is 17.5 − 14 = 3.5 months.',
            'Divide 3.5 by the original 17.5 and multiply by 100.',
          ],
          solution: '17.5 − 14 = 3.5 months saved. 3.5/17.5 = 0.2, which is 20 percent. A deposit 25% larger (75 vs 60) cuts the time by 20%, because time is inversely related to the deposit.',
          after: 'Twenty percent. That is a finding you can put on your page: a 25% bigger deposit means about 20% less waiting (exactly 20% with no interest).',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line about your project in 15 to 40 words. Start with an action verb, say what you built, and include a number or result. Do not write "responsible for" or use "I".',
          starter: 'Responsible for making a spreadsheet about my money.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Built|Created|Modeled|Designed|Developed|Analyzed|Calculated)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No "responsible for"', lacks: 'responsible for', flags: 'i' },
            { name: 'No "I" as a word', lacks: '\\bI\\b' },
          ],
          hints: [
            'Start with a verb like Built or Modeled, not "I" or "Responsible for".',
            'Say what it is: a spreadsheet model that projects when a savings goal is reached.',
            'End with a number: a 25% larger deposit shortens the time by about 20%.',
          ],
          solution: 'Built a spreadsheet model that projects when a savings goal is reached, and showed that a 25% larger monthly deposit shortens the timeline by about 20%.',
          review: 'Look for an action verb first, a clear description of what was built, and a specific number.',
          after: 'That line is specific, true and short. Interviewers love a line they can ask about.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what will you say about this project in an interview, in about thirty seconds?',
          example: 'I wanted to know when I would reach a savings goal, so I built a spreadsheet model, tested it with extreme inputs, and found a bigger deposit shortens the wait a lot.',
        },
      },
    ],
    recap: [
      'Put the answer first on your one-page summary, then the assumptions, the chart and what you learned.',
      'A résumé line starts with an action verb, says what you built and ends with a number. Claim only what is true.',
      'For an interview, tell it in thirty seconds: situation, action, result and lesson.',
      'Protect private numbers when you share, and choose what to learn next: precalculus, statistics and more spreadsheet skills.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'action verb', means: 'a strong first word for a résumé line, like built, modeled or analyzed' },
      { term: 'summary', means: 'a short page that gives the answer first, then the reasons' },
      { term: 'assumption', means: 'something treated as true for a model to work, stated openly' },
      { term: 'inverse relationship', means: 'when one quantity goes up, the other goes down, like deposit and months' },
    ],
    homework: {
      deed: 'Finish your project: one page, a résumé line and a practice answer',
      how: '1) Write a one-page summary: the answer first, your inputs and assumptions, your chart and one lesson. 2) Write one résumé line starting with an action verb and ending with a number. 3) Say your 30-second interview story aloud once and record it on your phone if you like. 4) Put the sheet, chart, page and line in one folder. 5) Remove or round real balances before you share anything with anyone.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Solve 2(x − 3) = 4x + 10.',
    replies: ['x = −8', 'x = 8', 'x = −6.5', 'x = −2'],
    right: 0,
    why: 'Distribute first: 2x − 6 = 4x + 10. Subtract 4x and add 6: −2x = 16, so x = −8. Check: 2(−11) = −22 and 4(−8) + 10 = −22.',
  },
  {
    ask: 'Solve the inequality −4x + 1 > 13.',
    replies: ['x > −3', 'x < −3', 'x > 3', 'x < 3'],
    right: 1,
    why: 'Subtract 1: −4x > 12. Dividing by −4 flips the sign: x < −3. Test x = −4: 16 + 1 = 17 > 13, true.',
  },
  {
    ask: 'Solve x/(x − 1) = 1/(x − 1) + 2.',
    replies: ['x = 1', 'x = 2', 'No solution: the only answer, x = 1, is excluded', 'x = 0'],
    right: 2,
    why: 'x cannot be 1. Multiply by (x − 1): x = 1 + 2(x − 1), so x = 2x − 1 and x = 1. But x = 1 makes a denominator zero, so it is extraneous: no solution.',
  },
  {
    ask: 'Which line passes through the points (−1, 2) and (3, 10)?',
    replies: ['y = 4x + 6', 'y = 2x + 4', 'y = 2x + 2', 'y = 0.5x + 2.5'],
    right: 1,
    why: 'm = (10 − 2)/(3 − (−1)) = 8/4 = 2. Then 10 = 2(3) + b gives b = 4. Check (−1, 2): 2(−1) + 4 = 2 ✓. A slope of 0.5 is run over rise, upside down.',
  },
  {
    ask: "A car's value in dollars is V(t) = 18,000 − 2,500t, where t is years since it was bought. What does the −2,500 tell you?",
    replies: ['It loses $2,500 in value each year', 'It was worth $2,500 when new', 'It is worth nothing after 2,500 years', 'It loses 2,500% of its value a year'],
    right: 0,
    why: 'The −2,500 is the slope: a rate, dollars per year. The value falls $2,500 each year. The starting value, $18,000, is the intercept.',
  },
  {
    ask: 'Solve x² − 5x = 0.',
    replies: ['x = 5 only', 'x = 0 or x = −5', 'x = −5 only', 'x = 0 or x = 5'],
    right: 3,
    why: 'Factor out x: x(x − 5) = 0, so x = 0 or x = 5. Dividing both sides by x would throw away the solution x = 0.',
  },
  {
    ask: "A ball's height is h(t) = −16t² + 64t feet after t seconds. What is its greatest height, and when?",
    replies: ['64 feet, at t = 2 s', '32 feet, at t = 2 s', '128 feet, at t = 4 s', '64 feet, at t = 4 s'],
    right: 0,
    why: 'The vertex is at t = −b/(2a) = −64/(−32) = 2 seconds. h(2) = −64 + 128 = 64 feet. At t = 4 the ball is back on the ground.',
  },
  {
    ask: 'You save $5,000 at 5% a year, compounded yearly. How much is there after 3 years?',
    replies: ['$5,750.00', '$15,750.00', '$5,788.13', '$5,250.00'],
    right: 2,
    why: 'A = 5000 × 1.05³ = 5000 × 1.157625 = $5,788.13. $5,750 is simple interest: it forgets the interest earned on earlier interest.',
  },
  {
    ask: 'Solve 2^x = 50, to two decimal places.',
    replies: ['x = 25', 'x ≈ 1.70', 'x ≈ 0.18', 'x ≈ 5.64'],
    right: 3,
    why: 'x = log(50)/log(2) ≈ 1.699/0.301 ≈ 5.64. Check: 2^5 = 32 and 2^6 = 64, so the answer must lie between 5 and 6.',
  },
  {
    ask: 'A plumber charges $65 for the visit plus $45 an hour. The bill was $222.50. How many hours did the job take?',
    replies: ['4.9 hours', '2.5 hours', '5 hours', '3.5 hours'],
    right: 3,
    why: '65 + 45h = 222.50, so 45h = 157.50 and h = 3.5. Check: 65 + 45(3.5) = 65 + 157.50 = 222.50 ✓. Forgetting the visit fee gives 4.9.',
  },
  {
    ask: 'Solve A = P(1 + rt) for r.',
    replies: ['r = A/(Pt) − 1', 'r = (A − 1)/(Pt)', 'r = (A − P)/(Pt)', 'r = (A + P)/(Pt)'],
    right: 2,
    why: 'Expand: A = P + Prt. Subtract P: A − P = Prt. Divide by Pt: r = (A − P)/(Pt). Test A = 1,120, P = 1,000, t = 2: r = 120/2,000 = 0.06.',
  },
  {
    ask: 'A stall has a $200 fee and each item costs $3 to make and sells for $8. How many items must it sell to break even?',
    replies: ['40 items', '25 items', '67 items', '200 items'],
    right: 0,
    why: 'Profit per item is 8 − 3 = $5. Break-even is 200/5 = 40 items. Check: 40 × 5 = 200, so profit is zero. 25 items would be 200/8, which ignores the cost per item.',
  },
  {
    ask: 'Plan A costs 15 + 4g and Plan B costs 35 + g, where g is gigabytes. At what usage do they cost the same?',
    replies: ['5 GB', '8 GB', '20 GB', 'About 6.7 GB'],
    right: 3,
    why: 'Set them equal: 15 + 4g = 35 + g, so 3g = 20 and g = 6.67. Below that, A is cheaper; above it, B is. Check: both cost about $41.67.',
  },
  {
    ask: 'A rectangle is 5 feet longer than it is wide, and its area is 84 square feet. How wide is it?',
    replies: ['12 feet', '7 feet', '−12 feet', '16.8 feet'],
    right: 1,
    why: 'w(w + 5) = 84 gives w² + 5w − 84 = 0, which factors as (w + 12)(w − 7). The width is 7, since −12 is not possible. Check: 7 × 12 = 84.',
  },
  {
    ask: 'A sheet shows $260.00 for month 1 with start $150, deposit $60 and a 4% yearly rate. The right answer is $210.50. What is the likely bug?',
    replies: ['The deposit was added twice', 'The balance column started at month 1', 'The rate was typed as 4, not 4% or 0.04', 'The spreadsheet rounded the balance'],
    right: 2,
    why: 'A rate of 4 gives a monthly factor of 1 + 4/12 = 1.333, and 150 × 1.333 + 60 = $260. Typing 4% or 0.04 fixes it. A jump that big is a clue.',
  },
  {
    ask: 'A $10,000 asset loses 20% of its value each year. What is it worth after 2 years?',
    replies: ['$6,400', '$6,000', '$8,000', '$2,000'],
    right: 0,
    why: 'Each year multiplies by 0.80: 10,000 × 0.8² = 10,000 × 0.64 = $6,400. $6,000 takes 20% off the original twice, which ignores that the second loss is on a smaller amount.',
  },
  {
    ask: 'A loan has a 7.2% APR. What monthly rate r goes into the loan payment formula?',
    replies: ['0.072', '0.0072', '0.06', '0.006'],
    right: 3,
    why: 'Divide the yearly rate by 12: 0.072/12 = 0.006. Using 0.072 treats each month as a full year of interest.',
  },
  {
    ask: 'Devon takes a 60-month loan instead of a 36-month loan for the same amount and APR. What happens?',
    replies: ['The payment and the total interest both fall', 'The payment falls and the total interest rises', 'The payment rises and the total interest falls', 'The payment and the total interest both rise'],
    right: 1,
    why: 'Spreading the debt over more months makes each payment smaller, but interest builds for more months, so the total interest is higher.',
  },
  {
    ask: 'A floor is 14 feet by 11 feet. Tiles are sold in boxes that each cover 20 square feet. How many boxes should you buy?',
    replies: ['7', '7.7', '8', '9'],
    right: 2,
    why: 'The area is 14 × 11 = 154 sq ft, and 154/20 = 7.7. Boxes are sold whole, so round up to 8. Seven boxes would leave the floor short.',
  },
  {
    ask: 'Monthly sales are 50, 58, 66 and 74 for months 1 to 4. Which model and forecast fit the data?',
    replies: ['Linear: 8 more each month, so about 122 in month 10', 'Exponential with a factor of 1.16, so about 200 in month 10', 'Linear, so about 130 in month 10', 'Neither: no forecast can be made'],
    right: 0,
    why: 'The differences are all 8, so the data is linear: n = 50 + 8(m − 1). Month 10 is 50 + 72 = 122. The ratios 1.16, 1.14, 1.12 are not equal, so it is not exponential.',
  },
];
