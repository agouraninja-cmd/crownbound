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
];
