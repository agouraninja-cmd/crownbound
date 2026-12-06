// QECON 301 — Mathematical Economics. Professor Priya Selvaratnam, the Curve
// Room, in the Goldmark Exchange (stations: the demonstration table, the supply
// and demand board; Lena the graduate assistant stands at the board). Needs
// MATH 202 (Calculus II) and ECON 201. Four lessons and the final test; the
// shape is written at the top of ./index.js.
// Constrained optimization by substitution and by tangency; Lagrange multipliers
// for consumers and firms (and the multiplier as a shadow price); comparative
// statics, implicit differentiation and the envelope theorem; difference and
// differential equations and the Solow growth model.
// Every number is worked by hand and checked.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'qecon301-1',
    title: 'Optimization with constraints',
    minutes: 14,
    goals: [
      'Name the choice variables, objective and constraint of an economic problem',
      'Solve a constrained maximum by substitution and check that it is a maximum',
      'Spot a corner solution, and say what tangency means at the best point',
    ],
    steps: [
      {
        say: 'Welcome to Mathematical Economics. In ECON 201 you found best bundles. This term we turn that into a method that works on any problem you meet.',
        board: {
          title: 'QECON 301 · Lesson 1: Constraints',
          lines: [
            'Choice variables: what you control',
            'Objective: what you want most of (or least of)',
            'Constraint: the limit you cannot break',
            'Substitute, differentiate, check',
            'Tangency: the picture behind it',
          ],
        },
      },
      { say: 'Every optimization problem has three parts. Say them out loud before you touch an equation. Most mistakes are made in the setup, not the calculus.' },
      {
        say: 'Here is a problem like the ones from ECON 201, in full. A shopper picks apples x and nuts y. Apples cost $2, nuts cost $4, and she has $80.',
        board: {
          title: 'The consumer’s problem',
          lines: [
            'Choose: x and y',
            'Maximize: U = x·y',
            'Subject to: 2x + 4y = 80',
            'Is it affordable? (10, 15): 20 + 60 = 80  yes',
            'Is it best? We have not checked yet.',
          ],
        },
      },
      {
        lab: {
          title: 'Sliding along the budget line',
          at: 0,
          intro: 'Come over to the demonstration table. I have a budget line on a card and a bead to slide along it. Watch the utility number.',
          steps: [
            { do: 'Put the bead at x = 10, y = 15', see: 'Utility reads 150. The bead sits on the line: 2(10) + 4(15) = 80, so every dollar is spent.' },
            { do: 'Slide it to x = 20, y = 10', see: 'Utility reads 200. You gave up 5 nuts and gained 10 apples, and you are better off.' },
            { do: 'Slide it on to x = 30, y = 5', see: 'Utility drops to 150. Too many apples, too few nuts. Somewhere between x = 10 and x = 30 there is a peak.' },
            {
              do: 'Read the peak off the card',
              ask: 'Of the three points you tried, which gave the highest utility?',
              replies: ['x = 10, y = 15', 'x = 20, y = 10', 'x = 30, y = 5'],
              right: 1,
              why: 'U was 150, 200 and 150. The middle point wins, and utility falls on both sides of it. Calculus will find the exact peak.',
            },
          ],
          record: 'In your own words: why does utility rise, then fall, as you slide along the line?',
          after: 'A peak on a line. That is all a constrained maximum is. Now let us find it exactly.',
        },
      },
      {
        say: 'The method is substitution. Solve the constraint for one variable and put it into the objective. That leaves a one-variable problem you already know.',
        board: {
          title: 'Substitution',
          lines: [
            '2x + 4y = 80, so y = 20 − x/2',
            'U = x(20 − x/2) = 20x − x²/2',
            'U′ = 20 − x = 0, so x = 20',
            'y = 20 − 10 = 10.   U = 200',
            'Check the budget: 2(20) + 4(10) = 80  ✓',
          ],
        },
      },
      { say: 'A zero first derivative could be a peak or a valley. So look at the second derivative.' },
      { say: 'Here U″ = −1. Negative means the curve bends down, a hilltop. So x = 20 is a maximum.' },
      {
        check: {
          ask: 'You have 60 m of fence for a pen against a barn wall: two sides of length x and one of length y. Which pen has the most area?',
          replies: ['x = 10, y = 40', 'x = 15, y = 30', 'x = 20, y = 20', 'x = 12, y = 36'],
          right: 1,
          why: 'The constraint is 2x + y = 60, so y = 60 − 2x and area A = x(60 − 2x). A′ = 60 − 4x = 0 gives x = 15, y = 30, area 450. The others give 400, 400 and 432.',
        },
      },
      {
        say: 'A warning. A zero derivative assumes you can move both ways. Sometimes the best point is at an edge, where you cannot go further.',
        board: {
          title: 'A corner solution',
          lines: [
            'Maximize U = x + 2y, subject to x + y = 10, x ≥ 0, y ≥ 0',
            'y = 10 − x, so U = x + 20 − 2x = 20 − x',
            'U′ = −1: never zero. U keeps rising as x falls.',
            'It stops at the edge: x = 0, y = 10, U = 20',
            'Always test the endpoints.',
          ],
        },
      },
      { say: 'These goods are perfect substitutes. She likes a nut twice as much as an apple, and they cost the same, so she buys only nuts.' },
      {
        check: {
          ask: 'Maximize U = 4x + y subject to x + y = 10 with x and y at least zero. What is the best bundle?',
          replies: ['x = 5, y = 5', 'x = 10, y = 0', 'x = 0, y = 10', 'There is no best bundle, since U′ is never zero'],
          right: 1,
          why: 'Substitute y = 10 − x: U = 3x + 10, which rises with x, so x goes as high as allowed: x = 10, y = 0, U = 40. There is a best bundle. It is at the edge.',
        },
      },
      {
        say: 'Now the picture behind it. At the best point the indifference curve just touches the budget line, with the same slope. That is tangency.',
        board: {
          title: 'Tangency',
          lines: [
            'Budget line slope: −px/py = −2/4 = −1/2',
            'Indifference curve slope: −MRS = −y/x',
            'Best point: MRS = px/py, so y/x = 1/2',
            'At (20, 10): 10/20 = 1/2  ✓',
            'Next lesson: Lagrange finds this for us',
          ],
        },
      },
      { say: 'If the curve crossed the line, you could slide along the line to a higher curve. At a crossing you can always do better.' },
      { say: 'Only a touch is a peak. Keep that picture in mind: the next lesson turns it into an algebra recipe.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'Her best bundle, by substitution',
          prompt: 'Maximize U = x·y subject to 5x + 2y = 100. Substitute for y, set the derivative to zero. What is the highest utility she can reach?',
          answer: 250,
          hints: [
            'From 5x + 2y = 100, y = 50 − 2.5x. Then U = 50x − 2.5x².',
            'U′ = 50 − 5x = 0, so x = 10 and y = 25. Now multiply.',
          ],
          solution: 'y = (100 − 5x)/2 = 50 − 2.5x. U = x·y = 50x − 2.5x². U′ = 50 − 5x = 0, so x = 10, y = 25. Budget: 50 + 50 = 100 ✓. U″ = −5 < 0, a maximum. U = 10 × 25 = 250.',
          after: 'Two hundred fifty. She spends half her money on each good again, a habit of this utility function.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three parts of an optimization problem and the steps of substitution, with one thing to check at the end.',
          example: 'Choice variables, an objective, a constraint. Solve the constraint for one variable, substitute, set the derivative to zero, then check the second derivative and the edges.',
        },
      },
      { say: 'Substitution is honest and simple. It gets hard when the constraint is messy or there are many variables. The next lesson fixes that.' },
    ],
    recap: [
      'Name the choice variables, the objective and the constraint before you calculate anything.',
      'Substitution: solve the constraint for one variable, plug it in, set the derivative to zero, and check the second derivative.',
      'A corner solution sits at an edge where the derivative is never zero. Test the endpoints.',
      'At an interior best point the indifference curve is tangent to the constraint: MRS equals the price ratio.',
    ],
    words: [
      { term: 'objective function', means: 'the quantity you want to make as large or small as possible' },
      { term: 'constraint', means: 'a limit on the choices, such as a budget' },
      { term: 'substitution', means: 'using the constraint to remove a variable from the objective' },
      { term: 'second-order condition', means: 'a check on the second derivative that tells a peak from a valley' },
      { term: 'corner solution', means: 'a best choice at the edge of what is allowed' },
      { term: 'tangency', means: 'two curves touching with the same slope at one point' },
    ],
    homework: {
      deed: 'Solve a real budget problem with substitution and check it by trying points',
      how: 'Pick two things you buy and a real amount, say $60 to split between food and games, with prices you know. Use U = x·y. Write the budget, substitute, find the best split, and check the second derivative. Then try three other splits on paper to confirm they give less utility.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'qecon301-2',
    title: 'Lagrange multipliers: consumers and firms',
    minutes: 14,
    goals: [
      'Set up a Lagrangian and solve its first-order conditions for a consumer',
      'Say what the multiplier means: the value of relaxing the constraint by one unit',
      'Use the same method to find a firm’s cheapest way to make a given output',
    ],
    steps: [
      {
        say: 'Last time you used substitution. Today you meet a tool built for harder problems, found by Joseph-Louis Lagrange in the 1700s.',
        board: {
          title: 'QECON 301 · Lesson 2: Lagrange',
          lines: [
            'One function holds the goal and the limit',
            'A new unknown, λ, prices the constraint',
            'Consumers: maximize utility',
            'Firms: minimize cost',
            'λ tells you what the limit is costing you',
          ],
        },
      },
      { say: 'Substitution needs a constraint you can solve for one variable. With three goods, or a messy constraint, that hurts.' },
      { say: 'The Lagrangian treats every variable the same way, however many there are or however messy the constraint.' },
      {
        say: 'The recipe: the objective plus λ times the slack in the constraint. Differentiate with respect to every variable, λ too, and set each to zero.',
        board: {
          title: 'The Lagrangian',
          lines: [
            'Maximize f(x, y) subject to px·x + py·y = m',
            'L = f(x, y) + λ(m − px·x − py·y)',
            '∂L/∂x = 0   and   ∂L/∂y = 0',
            '∂L/∂λ = 0 gives back the constraint',
            'Three equations, three unknowns: x, y, λ',
          ],
        },
      },
      { say: 'The derivative with respect to λ is m − px·x − py·y. Set to zero, it gives the budget back. The constraint comes along for free.' },
      {
        say: 'The same apple and nut problem as last time, so you can compare. U = xy, prices 2 and 4, budget 80.',
        board: {
          title: 'Worked example',
          lines: [
            'L = xy + λ(80 − 2x − 4y)',
            '∂L/∂x: y − 2λ = 0, so y = 2λ',
            '∂L/∂y: x − 4λ = 0, so x = 4λ',
            'Budget: 2(4λ) + 4(2λ) = 16λ = 80, so λ = 5',
            'x = 20, y = 10, U = 200: same as substitution  ✓',
          ],
        },
      },
      { say: 'Divide the first two conditions and you get y/x = 2/4. That is MRS equal to the price ratio, last lesson’s tangency.' },
      { say: 'The Lagrangian is tangency in bookkeeping form.' },
      { say: 'Now the bonus. The multiplier λ is not a leftover. It is the shadow price of the constraint.' },
      { say: 'That means how much the best value rises if the limit loosens by one unit.' },
      {
        lab: {
          title: 'One more dollar',
          at: 0,
          intro: 'Back to the demonstration table. I will raise the budget by one dollar and we will see what that dollar is worth.',
          steps: [
            { do: 'Read the best bundle at m = $80', see: 'x = 20, y = 10, utility 200. The multiplier on the card reads λ = 5.' },
            { do: 'Raise the budget to m = $81', see: 'The best bundle moves to x = 20.25, y = 10.125. Utility is now 205.03.' },
            {
              do: 'Compare with the multiplier',
              ask: 'Utility rose from 200 to 205.03 for one extra dollar. What does that say about λ = 5?',
              replies: ['λ is about the utility one more dollar buys', 'λ is the number of apples bought', 'λ is the price of an apple', 'λ is the budget'],
              right: 0,
              why: 'The gain of 5.03 is close to λ = 5. The multiplier is the marginal value of a dollar of budget, which is why it is called the shadow price.',
            },
          ],
          record: 'In your own words: what would a multiplier of zero mean for a budget?',
          after: 'A zero multiplier would mean the limit is not binding, so loosening it buys nothing. That is the idea.',
        },
      },
      {
        check: {
          ask: 'In a consumer problem the multiplier is λ = 3 with a budget of $100. Her budget is cut by $2. About how much does her best utility change?',
          replies: ['It rises by about 6', 'It falls by about 1.5', 'It falls by about 6', 'It falls by about 2'],
          right: 2,
          why: 'Each dollar of budget is worth about λ = 3 utility units. Losing $2 costs about 3 × 2 = 6. It is an approximation that is good for small changes.',
        },
      },
      { say: 'Firms use the same machine, with the goal reversed. A firm wants the cheapest way to make a given output q using labor L and capital K.' },
      {
        say: 'Labor costs w per unit, capital costs r. Output is the square root of L times K. Here is the Lagrangian, written Z because L is taken by labor.',
        board: {
          title: 'Cost minimization',
          lines: [
            'Minimize wL + rK subject to √(L·K) = q',
            'Z = wL + rK + λ(q − √(L·K))',
            'w = λ·MPL     r = λ·MPK',
            'Divide: w/r = MPL/MPK',
            'Cheapest mix: input prices match marginal products',
          ],
        },
      },
      { say: 'Read it like a shopper. At the best mix the last dollar on labor buys as much extra output as the last dollar on capital.' },
      { say: 'If it did not, you would shift dollars toward the better deal.' },
      {
        say: 'A full example. Labor costs $1, capital costs $4, and the firm must make 10 units.',
        board: {
          title: 'Worked example: w = 1, r = 4, q = 10',
          lines: [
            'MPL = ½√(K/L)   MPK = ½√(L/K)   MPL/MPK = K/L',
            'w/r = 1/4 = K/L, so K = L/4',
            'Output: √(L · L/4) = L/2 = 10, so L = 20, K = 5',
            'Cost = 20(1) + 5(4) = $40',
            'λ = 4: the extra cost of one more unit of output',
          ],
        },
      },
      { say: 'Notice λ here is marginal cost. One more unit of output costs about $4. The multiplier of an output target is always the marginal cost of output.' },
      {
        check: {
          ask: 'A firm gets 6 extra units of output per dollar on labor (MPL/w) and 3 per dollar on capital (MPK/r). How can it cut cost for the same output?',
          replies: ['Cut both; output is too high', 'Use more capital and less labor', 'Use more labor and less capital', 'Leave it; the ratios are fine'],
          right: 2,
          why: 'A dollar on labor buys 6 units and a dollar on capital only 3. Shift dollars toward labor until the two ratios are equal, keeping output at its target.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Another consumer, and her multiplier',
          prompt: 'Maximize U = x·y subject to x + 3y = 60 (px = 1, py = 3, m = 60). From ∂L/∂x: y = λ. What is the multiplier λ at the best bundle?',
          answer: 10,
          hints: [
            'The conditions are y − λ = 0 and x − 3λ = 0. So y = λ and x = 3λ.',
            'Budget: 3λ + 3λ = 60, so λ = 10.',
          ],
          solution: 'L = xy + λ(60 − x − 3y). y − λ = 0 and x − 3λ = 0, so y = λ and x = 3λ. Budget: 3λ + 3(λ) = 6λ = 60, so λ = 10. Then x = 30, y = 10, U = 300. One more dollar is worth about 10.',
          after: 'Ten. And you can see it in y = λ: the price of x is $1, so λ is what a dollar of apples is worth at the margin.',
        },
      },
      {
        solve: {
          title: 'The cheapest way to make 6 units',
          prompt: 'Output is √(L·K). Labor costs $9 and capital costs $1. What is the lowest cost of making 6 units? Use w/r = K/L to find the mix.',
          answer: 36,
          unit: 'dollars',
          hints: [
            'w/r = 9 = K/L, so K = 9L. Output: √(L · 9L) = 3L = 6.',
            'L = 2 and K = 18. Cost = 9(2) + 1(18).',
          ],
          solution: 'The tangency condition gives K = (w/r)L = 9L. Output √(L · 9L) = 3L = 6, so L = 2 and K = 18. Cost = 9(2) + 1(18) = 18 + 18 = $36. Check: λ = 6 = marginal cost, and 6 × 6 = 36.',
          after: 'Thirty-six dollars. It is expensive labor, so the firm uses a lot of capital: 18 units against 2.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the multiplier λ means in a consumer problem, and in a cost-minimization problem.',
          look: ['shadow price', 'constraint', 'budget', 'marginal cost', 'one more'],
          model: 'It is the value of loosening the constraint by one unit. For a consumer, it is the extra utility one more dollar of budget buys. For a firm, it is the extra cost of one more unit of output, the marginal cost.',
        },
      },
      { say: 'You can now optimize with a constraint and say what the limit costs. Next: what happens to the answer when a price or a parameter changes.' },
    ],
    recap: [
      'The Lagrangian is the objective plus λ times the slack in the constraint. Set every partial derivative, including the one for λ, to zero.',
      'The conditions give tangency: MRS equals the price ratio for a consumer; MPL/MPK equals w/r for a firm.',
      'λ is the shadow price: the best value changes by about λ for one more unit of the constraint.',
      'In cost minimization, λ is marginal cost, and the cheapest mix equalizes output per dollar across inputs.',
    ],
    words: [
      { term: 'Lagrangian', means: 'the objective plus λ times the constraint’s slack, used to solve constrained problems' },
      { term: 'multiplier', means: 'the unknown λ attached to a constraint' },
      { term: 'shadow price', means: 'what one more unit of the limit is worth to the optimizer' },
      { term: 'first-order conditions', means: 'the equations from setting each partial derivative to zero' },
      { term: 'marginal product', means: 'extra output from one more unit of an input' },
      { term: 'cost minimization', means: 'finding the cheapest inputs that reach a target output' },
    ],
    homework: {
      deed: 'Solve one problem with a Lagrangian and test its multiplier on a spreadsheet',
      how: 'Use U = x·y, a budget m, and prices you choose (say px = 2, py = 5, m = 100). Write the Lagrangian and solve for x, y and λ by hand. Then in a spreadsheet find the best utility at m and at m + 1, and check that the gain is close to λ.',
      link: 'https://www.khanacademy.org/math/multivariable-calculus/applications-of-multivariable-derivatives/constrained-optimization/a/lagrange-multipliers-single-constraint',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'qecon301-3',
    title: 'Comparative statics',
    minutes: 14,
    goals: [
      'Find how an optimal choice changes when a parameter does, by differentiating the answer',
      'Use implicit differentiation when the first-order condition cannot be solved',
      'State the envelope theorem and use it to read off how the best value moves',
    ],
    steps: [
      {
        say: 'You can find the best choice. Now ask what happens to it when a tax, a price or a taste changes. That is comparative statics.',
        board: {
          title: 'QECON 301 · Lesson 3: Comparative statics',
          lines: [
            'Compare two optima, not the path between them',
            'Differentiate the answer with respect to a parameter',
            'Implicit differentiation, when you cannot solve',
            'Envelope theorem: how the best value moves',
            'Signs matter as much as sizes',
          ],
        },
      },
      { say: 'The word statics means we compare resting points, before and after. We do not ask how long the move takes, only where things end up.' },
      {
        say: 'A monopolist faces demand P = a − bQ and a constant marginal cost c. The letters a, b and c are parameters. Solve once, for any values.',
        board: {
          title: 'Monopolist with parameters',
          lines: [
            'Profit π = (a − bQ − c)·Q',
            'FOC: a − 2bQ − c = 0',
            'Q* = (a − c) / (2b)      P* = (a + c) / 2',
            'SOC: π″ = −2b < 0, so it is a maximum',
            'Example a = 100, b = 2, c = 20: Q* = 20, P* = 60',
          ],
        },
      },
      { say: 'Q* is a formula in the parameters. To see how the answer responds, differentiate it. That derivative is a comparative static.' },
      {
        say: 'Costs rise by $4. Differentiate and compare with the numbers.',
        board: {
          title: 'Differentiate the answer',
          lines: [
            '∂Q*/∂c = −1/(2b) = −1/4:  Q falls 1/4 unit per $1 of cost',
            '∂P*/∂c = 1/2:  half of any cost rise reaches the price',
            'Check c = 24: Q* = 76/4 = 19, P* = 124/2 = 62',
            'Q fell by 1 and P rose by 2, as predicted',
            '∂Q*/∂a = 1/(2b) > 0: more demand, more output',
          ],
        },
      },
      {
        check: {
          ask: 'Using the monopolist’s P* = (a + c)/2, her cost c rises by $10. By how much does her price change?',
          replies: ['It rises by $10', 'It rises by $5', 'It rises by $20', 'It does not change'],
          right: 1,
          why: '∂P*/∂c = 1/2, so $10 more cost means $5 more price. A monopolist with this linear demand passes through half of a cost increase and absorbs the rest.',
        },
      },
      { say: 'Often the first-order condition cannot be solved for the choice in a neat formula. You can still get the derivative.' },
      { say: 'Differentiate the condition itself.' },
      {
        say: 'Write the FOC as F(q, p) = 0. Move p a little and q must move to keep F at zero. That is the implicit function rule.',
        board: {
          title: 'Implicit differentiation',
          lines: [
            'F(q, p) = 0 defines q as a function of p',
            'F_q·dq + F_p·dp = 0, so dq/dp = −F_p / F_q',
            'Firm: C = q³/3, FOC: F = p − q² = 0',
            'F_p = 1, F_q = −2q, so dq/dp = 1/(2q)',
            'At p = 16: q = 4, and dq/dp = 1/8',
          ],
        },
      },
      { say: 'Look at the sign. At a maximum the second-order condition makes F_q negative. So dq/dp has the sign of F_p.' },
      { say: 'You often know that sign without solving anything.' },
      {
        check: {
          ask: 'A firm’s first-order condition is F(q, z) = 0 with F_q < 0 at the maximum, and F_z > 0. If the parameter z rises, what happens to q?',
          replies: ['q falls', 'q rises', 'q stays the same', 'It cannot be told'],
          right: 1,
          why: 'dq/dz = −F_z/F_q = −(positive)/(negative), which is positive. The second-order condition fixes the sign of F_q, so the answer is known without a formula.',
        },
      },
      {
        lab: {
          title: 'Moving a market',
          at: 1,
          intro: 'Come to the supply and demand board. Lena has set it to demand Qd = 120 − 2P and supply Qs = 3P. We will shift each line and watch the crossing.',
          steps: [
            { do: 'Read the starting crossing', see: 'Setting 120 − 2P = 3P gives 5P = 120. Price is $24 and quantity is 72.' },
            {
              do: 'Raise the demand intercept to 130',
              ask: 'Demand is now Qd = 130 − 2P. What is the new price?',
              replies: ['$25', '$26', '$27'],
              right: 1,
              why: '130 − 2P = 3P gives 5P = 130, so P = $26 and Q = 78. For each unit the intercept rises, price rises 1/5.',
            },
            { do: 'Now shift supply left: Qs = 3P − 30', see: 'A frost kills part of the crop. Back at demand 120: 120 − 2P = 3P − 30, so 5P = 150. Price is $30 and quantity is 60.' },
            {
              do: 'Compare the two shifts',
              ask: 'Which shift raised price but lowered quantity?',
              replies: ['The demand shift', 'The supply shift to the left', 'Both did', 'Neither did'],
              right: 1,
              why: 'The demand shift moved price and quantity up together. The supply shift left moved price up and quantity down. The directions tell you which curve moved.',
            },
          ],
          record: 'In your own words: how can you tell from price and quantity alone whether demand or supply shifted?',
          after: 'Same crossing, two shifts, two different stories. That is comparative statics at work.',
        },
      },
      { say: 'One more tool. The envelope theorem says how the best value moves when a parameter changes.' },
      { say: 'Only the direct effect counts. The reshuffling of choices does not.' },
      {
        say: 'Why? At the best choice the first-order condition holds, so a tiny change in the choice has no first-order effect on the value.',
        board: {
          title: 'Envelope theorem',
          lines: [
            'V(θ) = max over x of f(x, θ)',
            'dV/dθ = ∂f/∂θ at the best x: only the direct effect',
            'Firm: π = pq − q³/3, q* = √p, π* = (2/3)p^(3/2)',
            'dπ*/dp = √p = q*: profit rises by output per $1 of price',
            'Constrained: differentiate the Lagrangian: dV/dm = λ',
          ],
        },
      },
      {
        check: {
          ask: 'With U = xy, the best utility is V = m²/(4·px·py). At px = 2, py = 4 and m = 80, how fast does V rise per extra dollar of m?',
          replies: ['2.5', '10', '5', '20'],
          right: 2,
          why: 'dV/dm = m/(2·px·py) = 80/16 = 5. That is the multiplier you found in the last lesson. The envelope theorem is why λ is the value of a dollar.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Envelope: profit and price',
          prompt: 'A firm has C(q) = q³/3, so its best profit is π* = (2/3)·p^(3/2). By how much does profit rise for each extra dollar of price when p = 36? Use dπ*/dp = q*.',
          answer: 6,
          hints: [
            'The envelope theorem says dπ*/dp equals the quantity produced, q*.',
            'q* = √p = √36. Or differentiate: (2/3)(3/2)√36.',
          ],
          solution: 'Hotelling’s lemma: dπ*/dp = q*. The firm sets p = q², so q* = √36 = 6. Check by differentiating: (2/3)(3/2)p^(1/2) = √36 = 6. Profit rises by about $6 per $1 of price.',
          after: 'Six. A seller who makes six units gains six dollars of profit from each dollar of price.',
        },
      },
      {
        solve: {
          title: 'Implicit differentiation',
          prompt: 'Same firm, FOC F = p − q² = 0. Using dq/dp = −F_p/F_q, how much does output rise per dollar of price at p = 25?',
          answer: 0.1,
          tolerance: 0.001,
          accept: ['1/10'],
          hints: [
            'F_p = 1 and F_q = −2q, so dq/dp = 1/(2q).',
            'At p = 25, q = √25 = 5, so dq/dp = 1/10.',
          ],
          solution: 'F_p = 1, F_q = −2q. dq/dp = −1/(−2q) = 1/(2q). At p = 25, q = 5, so dq/dp = 1/10 = 0.1. Check with q = √p: dq/dp = 1/(2√p) = 1/10.',
          after: 'One tenth of a unit. It matches the direct way, so you can trust the shortcut when there is no direct way.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the envelope theorem counts only the direct effect of a parameter.',
          look: ['first-order', 'optimum', 'direct', 'zero', 'choice'],
          model: 'At the best choice the first-order condition holds, so a small change in the choice has almost no effect on the value. All that is left is the direct effect of the parameter on the objective.',
        },
      },
      { say: 'Taxes, shocks and policies are all comparative statics. You now have three ways to find the direction and size of the response.' },
    ],
    recap: [
      'Comparative statics compares two optima: differentiate the best choice with respect to a parameter.',
      'When the FOC cannot be solved, F(q, p) = 0 gives dq/dp = −F_p/F_q, and the second-order condition fixes the sign of F_q.',
      'A monopolist with linear demand and constant cost passes half of a cost increase into her price.',
      'Envelope theorem: the best value moves by the direct effect only. For a consumer dV/dm = λ; for a firm dπ*/dp = q*.',
    ],
    words: [
      { term: 'comparative statics', means: 'comparing optimal choices before and after a parameter changes' },
      { term: 'parameter', means: 'a fixed number in a model, such as a price or a taste' },
      { term: 'implicit differentiation', means: 'differentiating an equation to find how one variable changes with another' },
      { term: 'pass-through', means: 'the share of a cost increase that shows up in the price' },
      { term: 'envelope theorem', means: 'the best value changes only by the direct effect of a parameter' },
      { term: 'value function', means: 'the best attainable value as a function of the parameters' },
    ],
    homework: {
      deed: 'Shift a made-up market and check the predicted price change on paper',
      how: 'Choose a market you know, such as used textbooks. Write linear demand Qd = a − 2P and supply Qs = 3P with a number a of your choice. Solve for price and quantity. Raise a by 10, solve again, and check that the price rose by 10 ÷ 5 = 2. Then write one sentence on a real event that would shift it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'qecon301-4',
    title: 'Dynamic models and growth',
    minutes: 14,
    goals: [
      'Write growth over time as a difference equation and as a differential equation',
      'Find the steady state of a simple growth model and say whether it is stable',
      'Use the Solow model to say what raises long-run income per worker',
    ],
    steps: [
      {
        say: 'So far, one choice at one moment. Real economies move: savings pile up, machines wear out. A dynamic model says how today leads to tomorrow.',
        board: {
          title: 'QECON 301 · Lesson 4: Dynamics',
          lines: [
            'State: what describes the economy today',
            'Law of motion: how the state changes',
            'Steady state: where it stops changing',
            'Stable: pulled back if pushed away',
            'The Solow model of growth',
          ],
        },
      },
      { say: 'Time can be counted in steps, like years, or run smoothly. Steps give a difference equation; smooth time gives a differential equation.' },
      {
        say: 'Start with growth at a constant rate g. Capital K grows by a fraction g each period.',
        board: {
          title: 'Growth at a constant rate',
          lines: [
            'Steps: K(t+1) = (1 + g)·K(t), so K(t) = K₀(1 + g)^t',
            'Smooth: dK/dt = gK, so K(t) = K₀·e^(gt)',
            'Doubling time: ln 2 / g ≈ 0.69 / g',
            'K₀ = 100, g = 3%, t = 10: smooth 134.99, steps 134.39',
            'Rule of 70: doubling years ≈ 70 ÷ (percent rate)',
          ],
        },
      },
      {
        check: {
          ask: 'An economy grows continuously at 5% a year. About how long does it take to double?',
          replies: ['About 5 years', 'About 14 years', 'About 20 years', 'About 50 years'],
          right: 1,
          why: 'Doubling time is ln 2 / 0.05 = 13.9 years. The rule of 70 gives 70 ÷ 5 = 14. The answer of 20 years is 100 ÷ 5, the time to add 100% if growth never compounded.',
        },
      },
      { say: 'A fixed growth rate forever is too simple. Capital has diminishing returns: the hundredth machine adds less than the first.' },
      {
        say: 'Each worker has capital k and makes output y = k^α, with α between 0 and 1. People save a share s of output. Capital wears out at rate δ.',
        board: {
          title: 'The Solow model',
          lines: [
            'y = k^α   (we will use α = 1/2, so y = √k)',
            'k(t+1) = k(t) + s·k^α − δ·k',
            'Change in k = investment − depreciation',
            'Steady state: s·k^α = δ·k',
            'k* = (s/δ)^(1/(1−α))',
          ],
        },
      },
      { say: 'Read the law of motion. When investment beats depreciation, k grows.' },
      { say: 'But as k grows, output per unit of capital shrinks, so investment per unit of k falls. Growth slows to a stop.' },
      {
        say: 'Take s = 0.2, δ = 0.05, α = 1/2, and start poor at k = 1. Compute the steady state, then take two steps.',
        board: {
          title: 'Worked example',
          lines: [
            'k* = (0.2/0.05)² = 4² = 16;  y* = √16 = 4',
            'k₁ = 1 + 0.2(1) − 0.05(1) = 1.15',
            'k₂ = 1.15 + 0.2√1.15 − 0.05(1.15) ≈ 1.307',
            'The growth rate falls as k climbs toward 16',
            'Starting above 16, k would fall back to 16',
          ],
        },
      },
      {
        check: {
          ask: 'In this Solow model the steady state is k* = 16. If the economy starts at k = 30, what happens?',
          replies: ['k keeps growing', 'k jumps to 16 at once', 'k falls gradually toward 16', 'k falls to zero'],
          right: 2,
          why: 'Above k*, depreciation 0.05k beats investment 0.2√k, so k shrinks. It slows as it nears 16. The steady state is stable: pushed either way, it pulls back.',
        },
      },
      {
        say: 'The simplest law of motion is linear. The steady state solves x = ax + b, so x* = b/(1 − a). It is stable when |a| < 1.',
        board: { title: 'A linear law of motion', lines: ['x(t+1) = a·x(t) + b', 'Steady state: x* = a·x* + b, so x* = b/(1 − a)', 'Stable when |a| < 1: the gap to x* shrinks by a each step'] },
      },
      {
        check: {
          ask: 'A balance follows x(t+1) = 0.5·x(t) + 20 starting at x = 0. Where does it settle?',
          replies: ['20', '60', '40', '10'],
          right: 2,
          why: 'x* = b/(1 − a) = 20/0.5 = 40. Check: 0.5(40) + 20 = 40. The steps run 20, 30, 35, 37.5 and close in on 40, and since 0.5 is less than 1 it is stable.',
        },
      },
      {
        say: 'Now policy. Raise saving from 0.20 to 0.25. The steady state climbs. But more saving is not always better, because consumption is what people live on.',
        board: {
          title: 'Saving and the golden rule',
          lines: [
            's: 0.20 → 0.25     k*: 16 → 25     y*: 4 → 5',
            'Consumption c* = (1 − s)·y*:  3.2 → 3.75',
            'Save too much and c* falls: s = 0.8 gives c* = 3.2',
            'Golden rule: c* is highest when s = α',
            'Here α = 0.5: s = 0.5, k* = 100, y* = 10, c* = 5',
          ],
        },
      },
      { say: 'Saving changes the level of income, not its long-run growth. Growth that never stops needs better ideas, not just more machines.' },
      { say: 'Lagrange comes back here. Choosing a whole path of saving, given the law of motion, is a constrained problem too: the Ramsey model.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'How long to double',
          prompt: 'Capital grows smoothly at 2% a year, dK/dt = 0.02K. How many years does it take to double? Use t = ln 2 ÷ g with ln 2 = 0.693.',
          answer: 34.7,
          tolerance: 0.5,
          unit: 'years',
          hints: [
            'Doubling means K₀e^(0.02t) = 2K₀, so e^(0.02t) = 2 and 0.02t = ln 2.',
            't = 0.693 ÷ 0.02.',
          ],
          solution: 'K₀e^(0.02t) = 2K₀ gives e^(0.02t) = 2, so 0.02t = ln 2 = 0.693 and t = 0.693 ÷ 0.02 = 34.66 years. The rule of 70 says 70 ÷ 2 = 35.',
          after: 'About 35 years. At 2% a year, an economy is twice its size in a generation.',
        },
      },
      {
        solve: {
          title: 'A steady state',
          prompt: 'Solow with y = √k, saving s = 0.15 and depreciation δ = 0.06. What is the steady-state capital per worker? Use k* = (s/δ)².',
          answer: 6.25,
          accept: ['25/4'],
          hints: [
            's/δ = 0.15 ÷ 0.06 = 2.5.',
            'Square it: 2.5 × 2.5.',
          ],
          solution: 'Set 0.15·√k = 0.06·k. Divide by √k: 0.15 = 0.06·√k, so √k = 2.5 and k* = 6.25. Output per worker is y* = √6.25 = 2.5.',
          after: 'Six and a quarter. A poor economy with a low saving rate has a low steady state, and it stays there.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a steady state, and why does diminishing returns make the Solow economy stop growing?',
          example: 'A steady state is where the state stops changing. Investment per unit of capital falls as k rises because of diminishing returns, until it equals depreciation. Then k stays put.',
        },
      },
      { say: 'You can now solve constrained problems, read multipliers, trace a parameter’s effect and follow an economy through time. That is research language.' },
    ],
    recap: [
      'A dynamic model has a state and a law of motion, as a difference equation (steps) or a differential equation (smooth).',
      'Growth at rate g gives K₀(1 + g)^t or K₀e^(gt); doubling takes about ln 2 ÷ g years.',
      'A steady state is where the state stops changing. For x(t+1) = ax(t) + b it is b/(1 − a), stable when |a| < 1.',
      'In Solow, k* = (s/δ)^(1/(1−α)). More saving raises the level of income, not long-run growth, and c* peaks at s = α.',
    ],
    words: [
      { term: 'state variable', means: 'a quantity that describes the economy today, like capital per worker' },
      { term: 'difference equation', means: 'a rule giving next period’s value from this period’s' },
      { term: 'differential equation', means: 'a rule giving the rate of change of a quantity' },
      { term: 'steady state', means: 'a value that no longer changes from one period to the next' },
      { term: 'stable', means: 'pulled back to the steady state after a small push' },
      { term: 'depreciation', means: 'the share of capital that wears out each period' },
      { term: 'golden rule', means: 'the saving rate that makes steady-state consumption highest' },
    ],
    homework: {
      deed: 'Run a Solow economy on a spreadsheet and change the saving rate',
      how: 'In a spreadsheet, put k = 1 in the first row. Use the rule k(next) = k + s·√k − δ·k with s = 0.2 and δ = 0.05. Fill 150 rows and watch k climb toward 16 (it reaches about 15.5). Then change s to 0.3, compute k* = (s/δ)² = 36, and check that k climbs toward it. Do the numbers match?',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'qecon301-5',
    title: 'Practice: Cobb-Douglas consumers, worked and checked',
    minutes: 13,
    goals: [
      'Solve a Cobb-Douglas consumer problem with a Lagrangian, for two or three goods',
      'Use the shares rule, and normalize the exponents when they do not sum to one',
      'Catch the common mistakes by checking the budget and tangency',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 2 you met the Lagrangian. Now you use it until it is a habit, and you check every answer.',
        board: {
          title: 'QECON 301 · Lesson 5: Practice with Lagrange',
          lines: [
            'Worked example: Cobb-Douglas utility',
            'Then you do one, then one alone',
            'The shares rule, and when it holds',
            'The mistakes people really make',
            'Check: budget, tangency, a guess',
          ],
        },
      },
      { say: 'Most applied demand work starts from one function: Cobb-Douglas, U = x^a · y^b. Economists use it because the answer is so clean.' },
      {
        say: 'Here is a worked example. U = x^0.3 · y^0.7, prices $2 and $7, income $200. Take logs first: it makes the algebra easy.',
        board: {
          title: 'Worked example',
          lines: [
            'Max 0.3 ln x + 0.7 ln y   s.t.  2x + 7y = 200',
            'L = 0.3 ln x + 0.7 ln y + λ(200 − 2x − 7y)',
            '0.3/x = 2λ     and     0.7/y = 7λ',
            'Times x and y, add: 1 = λ(2x + 7y) = 200λ',
            'x = 0.3/(2λ) = 30     y = 0.7/(7λ) = 20',
          ],
        },
      },
      { say: 'Taking logs is allowed. The log is increasing, so the bundle that maximizes ln U also maximizes U. Only the size of λ changes.' },
      {
        say: 'Look at the answer. She spends $60 on x, which is 30% of $200, and $140 on y, which is 70%. That is the shares rule.',
        board: {
          title: 'The shares rule',
          lines: [
            'U = x^a · y^b with a + b = 1',
            'x = a·m/px        y = b·m/py',
            'Spending on x is always the share a of income',
            'Check: 2(30) + 7(20) = 60 + 140 = 200 ✓',
            'If a + b ≠ 1, use the shares a/(a+b) and b/(a+b)',
          ],
        },
      },
      { say: 'Learn the rule, but derive it once by hand. In an exam or an interview you may be asked to show where it comes from.' },
      {
        check: {
          ask: 'U = x^0.25 · y^0.75, income $400, px = $5 and py = $10. How many units of x does she buy?',
          replies: ['20', '80', '30', '40'],
          right: 0,
          why: 'Spending on x is 25% of $400, which is $100. At $5 each that is 20 units. Then y = 0.75 × 400 ÷ 10 = 30, and 5(20) + 10(30) = 400 ✓.',
        },
      },
      {
        say: 'Now the mistakes people really make. I have graded hundreds of these problems, and the same five show up every term.',
        board: {
          title: 'Five common mistakes',
          lines: [
            'Dividing by the wrong price: x = a·m/py',
            'Forgetting to normalize when a + b ≠ 1',
            'Dropping λ from one condition but not the other',
            'Never checking the budget at the end',
            'Answering in dollars when asked for units',
          ],
        },
      },
      { say: 'The fix for most of them is the same: plug your answer back in. Does it spend exactly the income? Does MRS equal the price ratio?' },
      { say: 'Here MRS = (a/b)(y/x) = (0.3/0.7)(20/30) = 2/7. The price ratio is 2/7 too. Tangency holds, so the answer passes.' },
      {
        check: {
          ask: 'U = x² · y³, income $100, px = $4 and py = $2. A student says x = 50. What went wrong?',
          replies: ['He used a = 2 without dividing by a + b = 5', 'Nothing; x = 50 is right', 'He divided by py instead of px', 'He forgot the second-order condition'],
          right: 0,
          why: 'The exponents sum to 5, so the share on x is 2/5. Spending on x is $40 and x = 10. His x = 50 would cost $200, twice the income.',
        },
      },
      { say: 'Your turn. Try one with a different share and prices. Write the conditions first, even if you can see the shortcut.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'Your turn: a two-good bundle',
          prompt: 'U = x^0.4 · y^0.6. Income is $500, px = $4 and py = $10. Use a Lagrangian or the shares rule. How many units of x does she buy?',
          answer: 50,
          unit: 'units',
          hints: [
            'Spending on x is the share 0.4 of income.',
            '0.4 × 500 = 200 dollars on x, at $4 each.',
          ],
          solution: 'FOCs: 0.4/x = 4λ and 0.6/y = 10λ. Multiply by x and y and add: 1 = 500λ. So x = 0.4 × 500 ÷ 4 = 50 and y = 0.6 × 500 ÷ 10 = 30. Budget: 200 + 300 = 500 ✓.',
          after: 'Fifty. Now one on your own, with three goods.',
        },
      },
      { say: 'The method does not care how many goods there are. Each good gets its own condition, and the shares rule holds for all of them.' },
      {
        solve: {
          title: 'On your own: three goods',
          prompt: 'U = x^0.2 · y^0.3 · z^0.5. Income is $1,000. Prices are px = $5, py = $10 and pz = $25. How many units of z does she buy?',
          answer: 20,
          unit: 'units',
          hints: [
            'The shares are 0.2, 0.3 and 0.5, and they already sum to 1.',
            'Spending on z is 0.5 × 1,000 = $500, at $25 each.',
          ],
          solution: 'The share of z is 0.5, so she spends $500 on z: z = 500 ÷ 25 = 20. Also x = 200 ÷ 5 = 40 and y = 300 ÷ 10 = 30. Check: 200 + 300 + 500 = 1,000 ✓.',
          after: 'Twenty. Three goods, one rule.',
        },
      },
      { say: 'One more habit for this unit: guess before you solve. Here z has the biggest share but the highest price, so a middling number makes sense.' },
      { say: 'After you solve, check the budget, check tangency, and check the guess. Three checks take a minute and catch nearly every slip.' },
      {
        explain: {
          ask: 'Explain in your own words why Cobb-Douglas spending on each good is a fixed share of income, and how you check an answer.',
          look: ['share', 'exponent', 'budget', 'price', 'tangency'],
          model: 'Each first-order condition says the exponent equals λ times spending on that good. Adding them gives λ = 1 over income, so spending on each good is its exponent share of income. I check that spending adds up to income and that MRS equals the price ratio.',
        },
      },
      { say: 'Next lesson: the same practice for firms, where the answer is a cost function you can use at any output.' },
    ],
    recap: [
      'Take logs of a Cobb-Douglas utility first; the best bundle does not change.',
      'Shares rule: spend a/(a+b) of income on x, so x = (a/(a+b))·m/px.',
      'Check every answer: the budget is spent exactly and MRS equals the price ratio.',
      'Guess before you solve. A far-off answer means a slip to find.',
    ],
    words: [
      { term: 'Cobb-Douglas utility', means: 'utility of the form x^a · y^b, which gives constant spending shares' },
      { term: 'budget share', means: 'the fraction of income spent on one good' },
      { term: 'monotonic transformation', means: 'a change, such as taking logs, that keeps the ranking of bundles' },
      { term: 'normalize', means: 'rescale the exponents so they sum to one' },
    ],
    homework: {
      deed: 'Work three Cobb-Douglas demand problems and check each one two ways',
      how: '1. On paper, write three problems of your own: two goods, then three goods, then exponents that do not sum to 1. Use real prices from a store or a receipt. 2. Solve each with a Lagrangian. 3. Solve each again with the shares rule. 4. For each, check that the budget is spent and that MRS equals the price ratio. 5. Photograph or scan the page and keep it.',
      link: 'https://www.khanacademy.org/math/multivariable-calculus',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'qecon301-6',
    title: 'Practice: cost minimization and the cost function',
    minutes: 13,
    goals: [
      'Find the cheapest input mix for any output and write the cost function C(q)',
      'Read the multiplier as marginal cost, and cost shares from the exponents',
      'Catch the upside-down ratio and check that the mix really makes q',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 2 you found the cheapest way to make a fixed output. Today you do it until it is quick, and you build a cost function.',
        board: {
          title: 'QECON 301 · Lesson 6: Cost practice',
          lines: [
            'Minimize wL + rK subject to q = f(L, K)',
            'Condition: MRTS = w/r',
            'Solve for L and K as functions of q',
            'Plug in: the cost function C(q)',
            'λ is marginal cost',
          ],
        },
      },
      { say: 'A firm makes q = √(L·K). Labor costs $4 an hour and capital $16 an hour. Find the cheapest mix for any output q, not just one.' },
      {
        say: 'Here it is worked through. Keep q as a letter the whole way, and you get an answer for every output at once.',
        board: {
          title: 'Worked example: w = 4, r = 16',
          lines: [
            'MRTS = MPL/MPK = K/L = w/r = 1/4',
            'So K = L/4',
            'q = √(L · L/4) = L/2, so L = 2q and K = q/2',
            'C = 4(2q) + 16(q/2) = 8q + 8q = 16q',
            'Check q = 10: L = 20, K = 5, √100 = 10 ✓',
          ],
        },
      },
      { say: 'Look at the result. C = 16q: every unit costs $16, at any scale. That is constant returns to scale: double L and K, and q doubles.' },
      { say: 'The multiplier tells the same story. In a cost problem λ is the cost of one more unit of output. Here λ = 16, the marginal cost.' },
      {
        say: 'Do this with letters for the prices too, and you get a formula you can reuse whenever wages or rents change.',
        board: {
          title: 'The general formula',
          lines: [
            'For q = √(L·K):  C(q) = 2q·√(w·r)',
            'w = 4, r = 16:  2q·√64 = 16q ✓',
            'Spending on labor = spending on capital',
            'Each is half of total cost',
            'Wage up 44%: cost up only 20% (√1.44 = 1.2)',
          ],
        },
      },
      { say: 'That last line matters on the job. When one input gets more expensive, the firm moves away from it, so cost rises by less than the price did.' },
      {
        check: {
          ask: 'With q = √(L·K), w = $9 and r = $1, which ratio K/L is cheapest?',
          replies: ['1/9', '9', '3', '1'],
          right: 1,
          why: 'Cost minimization sets K/L = w/r = 9/1. Labor is dear, so the firm uses nine units of capital for each unit of labor.',
        },
      },
      {
        say: 'Your turn in a moment. First, the mistakes I see most often in cost problems.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Writing K/L = r/w, upside down',
            'Forgetting to use the output constraint',
            'Minimizing cost with no output: the answer is zero',
            'Mixing up C(q) with the cost of given L and K',
            'Not checking that the mix makes q',
          ],
        },
      },
      { say: 'The upside-down ratio is the classic. Ask: if labor is expensive, should the firm use more capital per worker? Yes, so K/L rises with w.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'Your turn: the cheapest mix',
          prompt: 'q = √(L·K), w = $1 and r = $9, and the firm must make q = 12 units. Find L and K. What is the lowest total cost?',
          answer: 72,
          unit: 'dollars',
          hints: [
            'K/L = w/r = 1/9, so K = L/9. Then q = √(L²/9) = L/3.',
            'L = 36 and K = 4. Cost is 36(1) + 4(9).',
          ],
          solution: 'K = L/9, so q = L/3 = 12 gives L = 36 and K = 4. Cost = 36 + 36 = $72. Check: √(36 × 4) = √144 = 12 ✓. Formula: 2 × 12 × √9 = 72 ✓.',
          after: 'Seventy-two, and half of it on each input, as the formula said.',
        },
      },
      { say: 'Now uneven exponents. With q = L^a·K^b the condition becomes (a/b)(K/L) = w/r, and cost shares follow the exponents.' },
      {
        check: {
          ask: 'With q = L^0.25 · K^0.75, what share of total cost goes to labor when the firm minimizes cost?',
          replies: ['75%', '50%', '25%', 'It depends on output'],
          right: 2,
          why: 'With Cobb-Douglas production, cost shares match the exponent shares: a/(a+b) = 0.25 on labor. It does not depend on how much is made.',
        },
      },
      {
        solve: {
          title: 'On your own: marginal cost',
          prompt: 'q = L^0.5 · K^0.5, w = $25 and r = $4. Using C(q) = 2q·√(w·r), what is the marginal cost of one more unit (the multiplier λ)?',
          answer: 20,
          unit: 'dollars',
          hints: [
            '√(25 × 4) = √100 = 10.',
            'C(q) = 2q × 10 = 20q. Marginal cost is its derivative.',
          ],
          solution: 'C(q) = 2q√100 = 20q, so dC/dq = 20 and λ = 20 at any output. Check at q = 10: K/L = 25/4, so L = 4 and K = 25, √100 = 10 ✓, and cost 100 + 100 = 200 = 20 × 10 ✓.',
          after: 'Twenty dollars a unit, at any scale.',
        },
      },
      { say: 'Notice the check inside that solution: pick an output, find L and K, and see that the cost matches C(q). Do that every time.' },
      { say: 'Firms use a cost function like this to quote prices, plan shifts and judge a wage change. You will do exactly that in lesson 9.' },
      {
        note: {
          prompt: 'In your own words: the steps from a production function and input prices to a cost function, and one check.',
          example: 'Set MRTS equal to w/r and solve for K in terms of L. Put that in the output constraint to get L and K in terms of q, then plug into wL + rK. Check that the mix really makes q.',
        },
      },
      { say: 'Next lesson: second-order conditions, so you can prove a point is a maximum instead of hoping.' },
    ],
    recap: [
      'Cost minimization: set MRTS = w/r, use the output constraint, then plug into wL + rK to get C(q).',
      'For q = √(L·K), C(q) = 2q√(wr). The multiplier λ is marginal cost.',
      'With Cobb-Douglas production, each input’s share of cost equals its exponent share.',
      'Check the ratio’s direction, and check that the chosen mix really makes q.',
    ],
    words: [
      { term: 'cost function', means: 'the lowest cost of making each level of output, written C(q)' },
      { term: 'MRTS', means: 'marginal rate of technical substitution: MPL/MPK, the rate one input can replace another' },
      { term: 'constant returns to scale', means: 'doubling every input doubles output' },
      { term: 'marginal cost', means: 'the extra cost of making one more unit' },
      { term: 'cost share', means: 'the fraction of total cost spent on one input' },
    ],
    homework: {
      deed: 'Build a cost function in a spreadsheet and check it at three outputs',
      how: '1. Open Google Sheets or LibreOffice Calc (both free). 2. Use q = √(L·K) and input prices you choose, such as a real local wage and a rental rate for equipment. 3. Write formulas for L, K and cost at outputs 10, 50 and 100. 4. Check that √(L·K) gives back each q and that cost matches 2q√(wr). 5. Raise the wage by 21% and note the change in cost (it should be 10%). Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'qecon301-7',
    title: 'Practice: second-order conditions and the Hessian',
    minutes: 13,
    goals: [
      'Test a flat point of a two-variable function with the Hessian',
      'Tell a maximum from a saddle point, and use the bordered Hessian with a constraint',
      'Use concavity as a shortcut when it applies',
    ],
    steps: [
      {
        say: 'Welcome back. First-order conditions find flat points. Today you learn to prove a flat point is a peak, with and without a constraint.',
        board: {
          title: 'QECON 301 · Lesson 7: Is it a maximum?',
          lines: [
            'First-order: every partial derivative is zero',
            'Second-order: the Hessian matrix',
            'Max: f_xx < 0 and det H > 0',
            'With a constraint: the bordered Hessian',
            'Or argue from the shape: concave or convex',
          ],
        },
      },
      { say: 'In lesson 1 you checked one second derivative. With two choice variables you need more: a surface can bend down one way and up another.' },
      {
        say: 'Here is a worked example: a firm sells two products, x and y, that share one crew.',
        board: {
          title: 'Worked example: a two-product firm',
          lines: [
            'π = 100x + 80y − x² − xy − y²',
            'π_x = 100 − 2x − y = 0',
            'π_y = 80 − x − 2y = 0',
            'Solve: x = 40, y = 20',
            'π = 4000 + 1600 − 1600 − 800 − 400 = 2800',
          ],
        },
      },
      { say: 'The cross term xy says the products compete for the crew. Selling more of one lowers the profit from the other.' },
      {
        say: 'Now the test. Write the second derivatives in a square: that is the Hessian.',
        board: {
          title: 'The Hessian test',
          lines: [
            'H = [ π_xx  π_xy ; π_xy  π_yy ] = [ −2  −1 ; −1  −2 ]',
            'π_xx = −2 < 0',
            'det H = (−2)(−2) − (−1)² = 4 − 1 = 3 > 0',
            'Both hold, so (40, 20) is a maximum',
            'det H < 0 would mean a saddle point',
          ],
        },
      },
      { say: 'A saddle point is flat but not a peak: up one way, down another, like a mountain pass. First-order conditions cannot tell it apart.' },
      {
        check: {
          ask: 'At a flat point of f(x, y), f_xx = −4, f_yy = −1 and f_xy = 3. What is the point?',
          replies: ['A maximum', 'A minimum', 'A saddle point', 'You cannot tell'],
          right: 2,
          why: 'det H = (−4)(−1) − 3² = 4 − 9 = −5, which is negative. So it is a saddle point, even though f_xx and f_yy are both negative.',
        },
      },
      { say: 'Now add a constraint. The bordered Hessian puts the constraint’s derivatives around the second derivatives of the Lagrangian.' },
      {
        say: 'Here it is for the shopper from lesson 1, with U = xy and the budget 2x + 4y = 80.',
        board: {
          title: 'Bordered Hessian: U = xy, 2x + 4y = 80',
          lines: [
            '| 0    g_x   g_y  |      | 0  2  4 |',
            '| g_x  L_xx  L_xy |  =   | 2  0  1 |',
            '| g_y  L_xy  L_yy |      | 4  1  0 |',
            'det = 0 − 2(0 − 4) + 4(2 − 0) = 16',
            'Two goods, one constraint: det > 0 means a max',
          ],
        },
      },
      { say: 'That confirms lesson 1: x = 20, y = 10 is a maximum. With two goods and one constraint, a negative determinant would mean a minimum.' },
      { say: 'Often there is a quicker way. If the objective is concave and the constraint is linear, any point that meets the first-order conditions is the max.' },
      { say: 'Log Cobb-Douglas utility is concave. That is one more reason economists take logs before they solve.' },
      {
        check: {
          ask: 'A profit function has a flat point with π_xx = −6, π_yy = −4 and π_xy = 4. Which is it?',
          replies: ['A saddle point', 'A minimum', 'A maximum', 'Neither; the test fails'],
          right: 2,
          why: 'π_xx < 0 and det H = (−6)(−4) − 4² = 24 − 16 = 8 > 0. Both conditions hold, so it is a maximum.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Your turn: a two-product firm',
          prompt: 'π = 90x + 60y − x² − xy − y². Set both partial derivatives to zero, solve, and check the Hessian. What is the highest profit?',
          answer: 2100,
          unit: 'dollars',
          hints: [
            'π_x: 90 − 2x − y = 0.  π_y: 60 − x − 2y = 0.',
            'x = 40 and y = 10. Now put them into π.',
          ],
          solution: 'From the first, y = 90 − 2x. Then 60 − x − 180 + 4x = 0, so x = 40 and y = 10. H = [−2 −1; −1 −2], det = 3 > 0 and π_xx < 0: a maximum. π = 3600 + 600 − 1600 − 400 − 100 = 2100.',
          after: 'Two thousand one hundred, and proved to be the top.',
        },
      },
      { say: 'One more on your own. This time you only need the test, not the whole problem. Speed comes from knowing it cold.' },
      {
        solve: {
          title: 'On your own: the determinant',
          prompt: 'f(x, y) = −3x² + 4xy − 2y². Find f_xx, f_yy and f_xy. What is the determinant of the Hessian?',
          answer: 8,
          hints: [
            'f_xx = −6 and f_yy = −4. Differentiate 4xy once by x and once by y.',
            'f_xy = 4. det = (−6)(−4) − 4².',
          ],
          solution: 'f_xx = −6, f_yy = −4 and f_xy = 4. det H = 24 − 16 = 8 > 0, and f_xx < 0, so f is concave and its flat point (0, 0) is a maximum.',
          after: 'Eight, positive, with f_xx negative: concave everywhere.',
        },
      },
      { say: 'Common slips here: squaring the cross term wrong, and calling a point a max because f_xx and f_yy are both negative. Always find the determinant.' },
      {
        note: {
          prompt: 'In your own words: how to tell a maximum from a saddle point with two variables, and the shortcut when the objective is concave.',
          example: 'Find f_xx and the determinant f_xx·f_yy − f_xy². A max needs f_xx < 0 and a positive determinant; a negative determinant is a saddle. If the function is concave, any flat point is the max.',
        },
      },
      { say: 'Next lesson: practice with models over time, and how to check them on a spreadsheet.' },
    ],
    recap: [
      'With two variables, a flat point is a maximum when f_xx < 0 and det H = f_xx·f_yy − f_xy² > 0.',
      'A negative determinant means a saddle point, even if both second derivatives are negative.',
      'With two goods and one constraint, a positive bordered Hessian determinant means a maximum.',
      'A concave objective with a linear constraint needs no test: the flat point is the max.',
    ],
    words: [
      { term: 'Hessian', means: 'the square matrix of second partial derivatives' },
      { term: 'saddle point', means: 'a flat point that is a peak one way and a valley another' },
      { term: 'bordered Hessian', means: 'the Hessian of the Lagrangian with the constraint’s derivatives around it' },
      { term: 'concave function', means: 'a function whose graph bends down, like a dome' },
      { term: 'cross partial', means: 'a second derivative taken once by each of two variables, such as f_xy' },
    ],
    homework: {
      deed: 'Test three flat points with the Hessian and plot one of the surfaces',
      how: '1. On paper, write three functions of x and y: one with a maximum, one with a minimum and one with a saddle point. 2. Find each flat point and test it with the Hessian. 3. Plot one of them for free in the Desmos 3D calculator or GeoGebra 3D and look at the shape. 4. Note whether the picture agrees with your test. Keep the page and a screenshot.',
      link: 'https://www.desmos.com/3d',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'qecon301-8',
    title: 'Practice: dynamic models, checked on a spreadsheet',
    minutes: 13,
    goals: [
      'Find the steady state and the speed of a linear difference equation',
      'Solve the Solow model with any capital share and with population growth',
      'Check a steady state by plugging back in and by iterating on a spreadsheet',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 4 you met steady states and the Solow model. Today you practice them with harder numbers and check them on a spreadsheet.',
        board: {
          title: 'QECON 301 · Lesson 8: Dynamics practice',
          lines: [
            'Linear rules: steady state and speed',
            'Solow with a general exponent α',
            'Adding population growth',
            'Check by iterating in a spreadsheet',
            'Units: rates go in as decimals',
          ],
        },
      },
      {
        say: 'A worked example first. A linear rule, a starting point, and three steps by hand.',
        board: {
          title: 'Worked example: a linear rule',
          lines: [
            'x(t+1) = 0.8·x(t) + 30',
            'Steady state: x* = 30/(1 − 0.8) = 150',
            'From x(0) = 100: 110, 118, 124.4, …',
            'The gap to 150 shrinks by 0.8 a step: 50, 40, 32',
            'Half the gap is gone in ln 0.5/ln 0.8 ≈ 3.1 steps',
          ],
        },
      },
      { say: 'The gap is the key. Measure the distance from the steady state, and a linear rule shrinks it by the same factor every step.' },
      {
        check: {
          ask: 'For x(t+1) = 1.2·x(t) − 10, where is the steady state, and is it stable?',
          replies: ['50, and stable', '50, and unstable', '−50, and stable', '8.3, and unstable'],
          right: 1,
          why: 'x* = −10/(1 − 1.2) = 50. But a = 1.2 is bigger than 1, so any gap grows by 20% a step. Start at 51 and you drift away.',
        },
      },
      {
        say: 'Now Solow with any capital share α. The method is the one from lesson 4: set investment equal to wear.',
        board: {
          title: 'Solow with a general exponent',
          lines: [
            'y = k^α,    Δk = s·k^α − δ·k',
            'Steady state: s·k^α = δ·k',
            'k* = (s/δ)^(1/(1−α))',
            'α = 1/3, s = 0.2, δ = 0.05:  k* = 4^1.5 = 8',
            'y* = 8^(1/3) = 2,   c* = (1 − s)·y* = 1.6',
          ],
        },
      },
      { say: 'Check it: s·y* = 0.2 × 2 = 0.4 and δ·k* = 0.05 × 8 = 0.4. Investment equals wear. That is what a steady state means.' },
      { say: 'The exponent α is capital’s share of income. In U.S. data it is usually put near one third, so α = 1/3 is the common textbook choice.' },
      {
        say: 'Add workers. If the workforce grows at rate n, the same capital is spread more thinly every year.',
        board: {
          title: 'Adding population growth',
          lines: [
            'Workers grow at rate n, so capital per worker thins',
            'Steady state: s·k^α = (n + δ)·k',
            'k* = (s/(n + δ))^(1/(1−α))',
            'α = 0.5, s = 0.2, n = 0.01, δ = 0.04:  k* = 16',
            'Faster population growth means a lower k*',
          ],
        },
      },
      { say: 'Now the mistakes. The big three: typing 5 for 5% instead of 0.05, using the wrong power, and forgetting n when the problem has it.' },
      { say: 'The power slip is the worst, because the answer still looks reasonable. With α = 1/3 the power is 1.5: not 3, and not 2/3.' },
      {
        check: {
          ask: 'With y = k^(1/3), s = 0.3 and δ = 0.1, what is steady-state capital k*?',
          replies: ['3^1.5 ≈ 5.2', '3^3 = 27', '3^(2/3) ≈ 2.1', '3'],
          right: 0,
          why: 'k* = (s/δ)^(1/(1 − α)) = 3^(1/(2/3)) = 3^1.5 ≈ 5.20. Check: 0.3 × 5.2^(1/3) ≈ 0.52 and 0.1 × 5.2 = 0.52 ✓.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Your turn: steady-state capital',
          prompt: 'y = k^(1/3), saving rate s = 0.27 and depreciation δ = 0.03, with no population growth. What is steady-state capital per worker, k*?',
          answer: 27,
          hints: [
            's/δ = 9, and the power is 1/(1 − 1/3) = 1.5.',
            '9^1.5 = 9 × √9.',
          ],
          solution: 'k* = (0.27/0.03)^1.5 = 9^1.5 = 27. Check: y* = 27^(1/3) = 3, so s·y* = 0.81 and δ·k* = 0.03 × 27 = 0.81 ✓. Consumption c* = 0.73 × 3 = 2.19.',
          after: 'Twenty-seven. Now check it the second way.',
        },
      },
      { say: 'Here is a check you will use for the rest of your career: iterate the rule in a spreadsheet and watch it settle where your algebra says.' },
      {
        say: 'Type this into Google Sheets or LibreOffice Calc. Two cells and a fill-down are enough.',
        board: {
          title: 'Check on a spreadsheet',
          lines: [
            'A1: 1    (the starting k)',
            'A2: =A1 + 0.27*A1^(1/3) - 0.03*A1',
            'Fill A2 down 300 rows',
            'The column should creep up toward 27',
            'If it settles somewhere else, find the slip',
          ],
        },
      },
      { say: 'It is slow. Near the steady state the gap shrinks by only about 2% a period, so it takes a few hundred rows. Real economies move slowly too.' },
      {
        solve: {
          title: 'On your own: a linear rule, two steps',
          prompt: 'A town’s housing stock follows h(t+1) = 0.9·h(t) + 20, in hundreds of homes, starting from h(0) = 150. What is h(2)?',
          answer: 159.5,
          tolerance: 0.05,
          unit: 'hundred homes',
          hints: [
            'h(1) = 0.9 × 150 + 20 = 155.',
            'h(2) = 0.9 × 155 + 20.',
          ],
          solution: 'h(1) = 135 + 20 = 155. h(2) = 139.5 + 20 = 159.5. The steady state is 20/(1 − 0.9) = 200, and the gap shrinks 50, 45, 40.5 ✓: by 0.9 each step.',
          after: 'One fifty-nine and a half, on its way to two hundred.',
        },
      },
      { say: 'Always do both. The formula tells you where it ends, and iteration shows the path. If they disagree, one of them has a slip.' },
      {
        explain: {
          ask: 'Explain in your own words how you would check a steady-state answer for a Solow model, two different ways.',
          look: ['steady state', 'investment', 'depreciation', 'iterate', 'spreadsheet'],
          model: 'First, plug k* back in: saving times output should equal depreciation (plus population growth) times capital, so capital stops changing. Second, iterate the rule in a spreadsheet from some starting k and see that it settles at k*.',
        },
      },
      { say: 'That ends the practice unit. Next unit you go to work: four cases like the ones economists are paid to solve.' },
    ],
    recap: [
      'For x(t+1) = a·x(t) + b, the steady state is b/(1 − a), and the gap shrinks by a each step when |a| < 1.',
      'In Solow, k* = (s/(n + δ))^(1/(1−α)). Rates go in as decimals.',
      'Check a steady state by plugging back in: investment must equal (n + δ)·k.',
      'Iterate the rule in a spreadsheet to see the path and confirm the algebra.',
    ],
    words: [
      { term: 'capital share', means: 'the fraction of income paid to capital, the exponent α' },
      { term: 'iterate', means: 'apply a rule again and again, each output becoming the next input' },
      { term: 'break-even investment', means: '(n + δ)·k: just enough investment to keep capital per worker constant' },
      { term: 'speed of convergence', means: 'how fast the gap to the steady state shrinks each period' },
      { term: 'population growth rate', means: 'n, the yearly rate at which the number of workers grows' },
    ],
    homework: {
      deed: 'Check two steady states by algebra and by spreadsheet',
      how: '1. Open Google Sheets or LibreOffice Calc. 2. In column A, iterate x(t+1) = 0.9·x(t) + 20 from 150 for 60 rows and confirm it nears 200. 3. In column B, iterate k(next) = k + 0.27·k^(1/3) − 0.03·k from 1 for 300 rows and confirm it nears 27. 4. Add a line chart of each column. 5. Change one number in each, predict the new steady state first, then check. Save the sheet.',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'qecon301-9',
    title: 'Case: a wage rise and the cheapest staffing plan',
    minutes: 14,
    goals: [
      'Turn a manager’s question about a wage rise into a cost-minimization model',
      'Solve it by hand and check it with Solver in a spreadsheet',
      'Report the new cost, the change to make and the model’s limits in a short email',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Each lesson is one real case. Today you are an analyst at a distribution company, and operations has a question.',
        board: {
          title: 'QECON 301 · Lesson 9: The input-mix case',
          lines: [
            'The case: wages are rising at the warehouse',
            'The model: cost minimization, from lesson 6',
            'The tool: a spreadsheet and Solver',
            'The product: an email with a number and its limits',
          ],
        },
      },
      {
        say: 'The warehouse ships 200 pallets a day. The manager writes: wages go from $25 to $36 an hour next quarter. What will it cost, and what do we change?',
        board: {
          title: 'What you are given',
          lines: [
            'Output: q = √(L·K), and q = 200 pallets a day',
            'L: labor hours a day, w = $25, rising to $36',
            'K: machine hours a day (forklifts, conveyor), r = $100',
            'The function was fit to last year’s data',
            'Goal: the cheapest L and K that make 200',
          ],
        },
      },
      { say: 'Start with today. You know the method from lesson 6: set K/L = w/r, use the output constraint, then add up the cost.' },
      {
        say: 'Here are both quarters side by side, with the formula as a check and one more line the manager will want.',
        board: {
          title: 'Today and next quarter',
          lines: [
            'Today: K/L = 0.25, L = 400, K = 100, cost $20,000',
            'Next: K/L = 0.36, L ≈ 333, K = 120, cost $24,000',
            'Formula check: 2q√(wr) = 400 × 50, then 400 × 60',
            'Wage up 44%, daily cost up 20%',
            'If nothing changed: 36 × 400 + 10,000 = $24,400',
          ],
        },
      },
      { say: 'Look at the last line. Adjusting the mix saves only $400 a day against standing still. Change helps, but less than people expect.' },
      { say: 'That is a real finding. The manager may hope for a big automation case. The honest answer is a modest one, and you say so.' },
      { say: 'On the job you rarely trust a hand solution alone. You set the problem up in a spreadsheet and let a solver check you.' },
      {
        say: 'Here is how the setup looks in the two common tools.',
        board: {
          title: 'The tool: Solver',
          lines: [
            'Excel: Data > Solver (turn on the add-in first)',
            'LibreOffice Calc: Tools > Solver (free)',
            'Set objective: the cost cell, to Min',
            'By changing: the L and K cells',
            'Subject to: output cell = 200, L and K ≥ 0',
          ],
        },
      },
      { say: 'In Excel choose GRG Nonlinear, since output is curved in L and K. In LibreOffice, pick a nonlinear engine such as DEPS or SCO under Options.' },
      { say: 'If Solver and your algebra disagree, find out why before you report either one.' },
      { say: 'Now the ethics. Fewer labor hours can mean fewer shifts for real people. Your job is to state the numbers plainly, not hide or soften them.' },
      { say: 'Name the limits too. The function was fit to one year. Twenty percent more machine hours may need a new machine, which is not a smooth change.' },
      {
        check: {
          ask: 'The wage rises and the machine rate does not. Which way does the cheapest K/L ratio move?',
          replies: ['Down: fewer machine hours per labor hour', 'Up: more machine hours per labor hour', 'It stays the same', 'It depends on output'],
          right: 1,
          why: 'K/L = w/r, so a higher wage raises the ratio and the firm leans on machines. With this function the ratio does not depend on output.',
        },
      },
      {
        check: {
          ask: 'The manager asks why cost rises only 20% when the wage rises 44%. What is the best short answer?',
          replies: ['Labor is only part of cost, and we shift some work to machines', 'The model must be wrong', 'Wages do not affect cost', 'Output falls by 24%'],
          right: 0,
          why: 'Labor was half of cost, and the firm substitutes toward machines. Both soften the blow. Output stays at 200 pallets a day.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'The new daily cost',
          prompt: 'q = √(L·K), r = $100 an hour and q = 200. If the wage rose to $49 an hour instead, what would the lowest daily cost be? Use C = 2q√(wr).',
          answer: 28000,
          unit: 'dollars',
          hints: [
            '√(49 × 100) = √4900 = 70.',
            'C = 2 × 200 × 70.',
          ],
          solution: 'C = 2 × 200 × √4900 = 400 × 70 = $28,000. Check: K/L = 0.49, so q = 0.7L = 200, L ≈ 285.7 and K = 140. Cost = 49 × 285.7 + 100 × 140 = 14,000 + 14,000 = $28,000 ✓.',
          after: 'Twenty-eight thousand. A wage nearly double today’s raises cost by 40%.',
        },
      },
      {
        code: {
          title: 'The email to the operations manager',
          kind: 'write',
          prompt: 'Write a short email to the manager: lead with the new daily cost ($24,000), say what to change, and state one limit of the model.',
          starter: 'Hi, wages are going up, so costs will go up too.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'States the new daily cost, $24,000', uses: '\\$24,000' },
            { name: 'Says what to change', uses: 'machine|equipment|forklift|automat', flags: 'i' },
            { name: 'States a limit', uses: 'limit|assum|one year|only', flags: 'i' },
            { name: 'Does not promise certainty', lacks: 'guarantee|certain|definitely', flags: 'i' },
          ],
          hints: [
            'Open with the number: at $36 an hour, the cheapest plan costs about $24,000 a day.',
            'Then the change: more machine hours, fewer labor hours, and the $400 a day it saves.',
            'Close with one limit, such as the one year of data behind the model.',
          ],
          solution: 'Hi Maria,\n\nAt $36 an hour, the cheapest way to ship 200 pallets a day costs about $24,000, up from $20,000. To get there, move to about 120 machine hours and about 333 labor hours a day. Standing still would cost $24,400, so the shift saves about $400 a day.\n\nOne limit: the model was fit to one year of data, and extra machine hours may need new equipment. I suggest we check that with the floor team before deciding.\n\nThanks,\nSam',
          review: 'Look for the number first, a concrete change second and an honest limit. Overselling the savings is the common weakness.',
          after: 'Number first, change second, limit last. A manager can act on that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you would explain to a manager why total cost rises by less than the wage does.',
          example: 'Labor is only part of the cost, and when it costs more we shift some work to machines. Both make the cost rise less than the wage. Here a 44% wage rise means a 20% cost rise.',
        },
      },
      { say: 'Lead with the number, then what to do, then the limit. Next case: estimating how customers respond to a price.' },
    ],
    recap: [
      'Cost minimization turns a wage change into a new input mix and a new cost: here a 44% wage rise, a 20% cost rise.',
      'Check the algebra with Solver in Excel or LibreOffice Calc, using GRG Nonlinear for curved problems.',
      'Compare with standing still. The gain from adjusting is often modest, and that is a finding.',
      'State the numbers plainly, including the effect on people, and name the model’s limits.',
    ],
    words: [
      { term: 'Solver', means: 'a spreadsheet tool that finds the best value of a cell by changing other cells' },
      { term: 'GRG Nonlinear', means: 'the Excel Solver method for smooth, curved problems' },
      { term: 'input mix', means: 'the combination of labor and capital a firm uses' },
      { term: 'factor substitution', means: 'moving toward the input that has become relatively cheaper' },
    ],
    homework: {
      deed: 'Solve a cost-minimization problem with Solver and match your algebra',
      how: '1. Open LibreOffice Calc (free; Tools > Solver) or Excel if you have it (Data > Solver, after turning on the add-in; choose GRG Nonlinear). In LibreOffice, choose the DEPS or SCO engine under Options. 2. Put L and K in two cells, cost =w*L+r*K in a third and output =SQRT(L*K) in a fourth. 3. Set Solver to minimize cost by changing L and K, with output = 200 and L, K ≥ 0. 4. Run it with w = 25 and r = 100, then with w = 36. 5. Compare with the hand answers, $20,000 and $24,000. Save the file.',
      link: 'https://www.libreoffice.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'qecon301-10',
    title: 'Case: estimating a price elasticity from data',
    minutes: 14,
    goals: [
      'Estimate a constant price elasticity with logs and a fitted line',
      'Turn the elasticity into a profit-maximizing price with the Lerner rule',
      'Say what can bias the estimate, and how real pricing teams avoid it',
    ],
    steps: [
      {
        say: 'Welcome back. Today you are a pricing analyst at a coffee chain. The manager asks: if we raise the price of a latte, what happens?',
        board: {
          title: 'QECON 301 · Lesson 10: The elasticity case',
          lines: [
            'The case: how much do sales fall when price rises?',
            'The model: Q = A·P^ε, constant elasticity',
            'The tool: logs and a fitted line',
            'The product: a price, with its caveats',
          ],
        },
      },
      { say: 'Constant-elasticity demand is the workhorse. Take logs and it becomes a straight line, and the slope of that line is the elasticity.' },
      {
        say: 'Here is why the logs work.',
        board: {
          title: 'Why logs?',
          lines: [
            'Q = A·P^ε',
            'ln Q = ln A + ε·ln P',
            'Slope of ln Q on ln P = ε, the elasticity',
            'ε = −1.5: a 1% price rise cuts quantity 1.5%',
            'The same at every price: that is the assumption',
          ],
        },
      },
      { say: 'In a spreadsheet: put =LN(A2) for price in column C and =LN(B2) for quantity in D, then =SLOPE(D2:D5, C2:C5).' },
      {
        say: 'Here are four weeks of price tests across similar stores.',
        board: {
          title: 'The test data',
          lines: [
            'Price:          $4.00   $4.50   $5.00   $6.00',
            'Lattes a day:    500     419     358     272',
            'Slope of LN(Q) on LN(P): −1.50',
            'Real data are noisier: expect a spread',
          ],
        },
      },
      { say: 'An elasticity of −1.5 means demand is elastic. A price rise loses more in sales than it gains per cup, so revenue falls.' },
      {
        say: 'Revenue is not the goal, though: profit is. This is the same optimization as before, with a demand curve in place of a budget.',
        board: {
          title: 'From elasticity to price',
          lines: [
            'Maximize (P − c)·A·P^ε',
            'First-order condition: (P − c)/P = −1/ε',
            'So P = c · ε/(1 + ε)',
            'ε = −1.5, c = $1.50:  P = 1.50 × 3 = $4.50',
            'Needs ε < −1, or the formula breaks',
          ],
        },
      },
      { say: 'That condition is the Lerner rule. The less elastic the demand, the higher the markup over cost a firm can charge.' },
      { say: 'Now the honest part. Prices are not set at random. If stores charge more where demand is high, the simple slope is biased toward zero.' },
      { say: 'That problem is called endogeneity, and it is the first question any economist will ask. Good tests vary the price on purpose, at random.' },
      { say: 'The professional tools: a spreadsheet for a first look, then R, Python with statsmodels, or Stata for a regression with standard errors.' },
      {
        check: {
          ask: 'A log-log fit gives a slope of −0.6. What does that say about a 10% price rise?',
          replies: ['Quantity falls 60%', 'Quantity falls about 6% and revenue rises', 'Quantity falls about 6% and revenue falls', 'Quantity rises 6%'],
          right: 1,
          why: 'Elasticity −0.6 is inelastic: a 10% higher price sells about 6% fewer. Revenue is about 1.10 × 0.94 ≈ 1.04 times as much, a rise of about 4%.',
        },
      },
      {
        check: {
          ask: 'Busy downtown stores charge more and also sell more. What happens to a simple slope of ln Q on ln P across stores?',
          replies: ['It is exactly right', 'It cannot be computed', 'It looks less negative than the true elasticity', 'It looks more negative than the true elasticity'],
          right: 2,
          why: 'High demand pushes price and quantity up together, so the data mix demand shifts into the curve. The slope looks less elastic than the truth. Random price tests fix this.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'The elasticity from two points',
          prompt: 'At $5 a store sold 400 sandwiches a week; at $10 it sold 100. Assuming constant elasticity, ε = ln(Q2/Q1) ÷ ln(P2/P1). What is ε?',
          answer: -2,
          accept: ['−2'],
          hints: [
            'Q2/Q1 = 100/400 = 1/4, and P2/P1 = 2.',
            'ln(1/4) ÷ ln 2 = −2 ln 2 ÷ ln 2.',
          ],
          solution: 'ε = ln(100/400) ÷ ln(10/5) = ln 0.25 ÷ ln 2 = −1.386 ÷ 0.693 = −2. Demand is elastic: doubling the price cut sales to a quarter.',
          after: 'Minus two. Now price it.',
        },
      },
      {
        solve: {
          title: 'The profit-maximizing price',
          prompt: 'Use ε = −2 from the last problem. A sandwich costs $3 to make. Using P = c·ε/(1 + ε), what price maximizes profit, in dollars?',
          answer: 6,
          unit: 'dollars',
          hints: [
            'ε/(1 + ε) = −2 ÷ −1 = 2.',
            'P = 3 × 2.',
          ],
          solution: 'P = 3 × (−2)/(1 − 2) = 3 × 2 = $6. Check the Lerner rule: (6 − 3)/6 = 0.5 = −1/ε ✓. And $6 lies inside the tested range of $5 to $10.',
          after: 'Six dollars, inside the tested range. That is a price you can defend.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would estimate a price elasticity from sales data, and what could make the estimate wrong.',
          look: ['log', 'slope', 'elasticity', 'endogeneity', 'random'],
          model: 'Take logs of price and quantity and fit a line; the slope is the elasticity. It can be wrong if prices were set in response to demand, if other things changed at the same time, or if I use it far outside the prices tested. Random price tests help.',
        },
      },
      { say: 'Write it up with the number first, then the method, then the caveats. The next case moves from a firm to a government.' },
    ],
    recap: [
      'With constant elasticity, ln Q on ln P is a straight line, and its slope is the elasticity.',
      'The best markup follows the Lerner rule: (P − c)/P = −1/ε, so P = c·ε/(1 + ε) when ε < −1.',
      'Prices set in response to demand bias the slope toward zero. Random price tests fix this.',
      'Use a spreadsheet for a first look, and R, Python or Stata for standard errors.',
    ],
    words: [
      { term: 'price elasticity of demand', means: 'the percent change in quantity for a 1% change in price' },
      { term: 'constant-elasticity demand', means: 'demand Q = A·P^ε, whose elasticity is ε at every price' },
      { term: 'Lerner rule', means: '(P − c)/P = −1/ε: the profit-maximizing markup' },
      { term: 'endogeneity', means: 'when a cause in the model is itself driven by the outcome, biasing the estimate' },
      { term: 'regression', means: 'fitting a line or curve to data to measure how one variable moves with another' },
    ],
    homework: {
      deed: 'Estimate a price elasticity from data with logs in a spreadsheet',
      how: '1. Open Google Sheets (free). 2. Make a table of six prices and quantities for a product you know, from a public data set or invented to look realistic. 3. Add columns =LN(price) and =LN(quantity). 4. Use =SLOPE for the elasticity, and make a scatter chart with a trendline. 5. Pick a unit cost and, if ε < −1, find P = c·ε/(1 + ε). 6. Write two sentences on what could bias your estimate. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'qecon301-11',
    title: 'Case: who pays a new tax? A policy brief',
    minutes: 14,
    goals: [
      'Use comparative statics to find how a per-unit tax splits between buyers and sellers',
      'Forecast tax revenue with the behavioral response, and the deadweight loss',
      'Write a nonpartisan summary that states the assumptions',
    ],
    steps: [
      {
        say: 'Welcome back. Today you work in a state legislature’s budget office. A lawmaker proposes a $5 tax on each unit of a product, and asks who pays.',
        board: {
          title: 'QECON 301 · Lesson 11: The tax case',
          lines: [
            'The case: a per-unit tax, and who really pays it',
            'The model: comparative statics of a market',
            'The tools: a fiscal note and a spreadsheet',
            'The product: a short, nonpartisan brief',
          ],
        },
      },
      { say: 'Many U.S. states have a nonpartisan fiscal office that writes a fiscal note on each bill. The Congressional Budget Office does this for Congress.' },
      {
        say: 'Your office has estimated the market from past data. Here it is, in thousands of units a month.',
        board: {
          title: 'The market',
          lines: [
            'Demand: Qd = 100 − 2P',
            'Supply: Qs = 3P − 20',
            'No tax: 100 − 2P = 3P − 20, so P = 24, Q = 52',
            'Tax t paid by sellers: Qs = 3(P − t) − 20',
            'Buyer price: P = 24 + 0.6t',
          ],
        },
      },
      { say: 'This is comparative statics from lesson 3. dP/dt = 0.6: buyers pay 60 cents of each tax dollar and sellers 40, whoever writes the check.' },
      {
        say: 'Now put in the $5 the lawmaker proposed.',
        board: {
          title: 'With a $5 tax',
          lines: [
            'Buyers pay P = 24 + 3 = $27',
            'Sellers keep 27 − 5 = $22',
            'Quantity: 100 − 54 = 46 thousand',
            'Revenue: 5 × 46 = $230 thousand a month',
            'Deadweight loss: ½ × 5 × (52 − 46) = $15 thousand',
          ],
        },
      },
      { say: 'The general rule: the buyers’ share is the supply slope over the sum of the slopes. The side less able to walk away pays more.' },
      {
        check: {
          ask: 'Demand is Qd = 90 − P and supply is Qs = 2P. What share of a per-unit tax do buyers pay?',
          replies: ['One third', 'One half', 'Two thirds', 'All of it'],
          right: 2,
          why: 'Buyers’ share = s/(s + d) = 2/(2 + 1) = 2/3. Demand responds less to price than supply does, so buyers bear more of the tax.',
        },
      },
      { say: 'Revenue is not $5 times 52, the old quantity. People buy less once a thing is taxed.' },
      { say: 'Ignoring that would overstate revenue by $30 thousand a month. Budget offices build in this behavioral response.' },
      { say: 'The deadweight loss is trade that no longer happens: buyers who valued the good above its cost, priced out by the tax. It is a real cost.' },
      {
        say: 'Analysts in these offices work to a shared set of standards. Here are the ones that matter most.',
        board: {
          title: 'Standards of the work',
          lines: [
            'Nonpartisan: describe effects, do not take sides',
            'Show assumptions: slopes, data, time period',
            'Give ranges when the slopes are uncertain',
            'Say who pays, not just how much is raised',
            'Sources: CBO, JCT, Tax Policy Center, state offices',
          ],
        },
      },
      { say: 'The slopes came from data with error. A good brief tries a high and a low elasticity and reports the range, not one falsely precise number.' },
      {
        check: {
          ask: 'The lawmaker asks whether the tax is good policy. As a nonpartisan analyst, what do you do?',
          replies: ['Say yes, since it raises money', 'Say no, since it has a deadweight loss', 'Lay out revenue, who pays and the loss, and leave the choice to her', 'Refuse to answer anything'],
          right: 2,
          why: 'Nonpartisan offices report effects and trade-offs. Whether the revenue is worth the cost is a value choice for elected officials.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Tax revenue with behavior',
          prompt: 'Use Qd = 100 − 2P and Qs = 3P − 20, in thousands a month. A $10 tax is paid by sellers, so the buyer price is P = 24 + 0.6t. How much revenue does it raise, in thousands of dollars a month?',
          answer: 400,
          unit: 'thousand dollars',
          hints: [
            'P = 24 + 6 = 30. Quantity is 100 − 2 × 30.',
            'Q = 40 thousand. Revenue = 10 × 40.',
          ],
          solution: 'P = 24 + 0.6 × 10 = $30, so Q = 100 − 60 = 40. Check supply at the seller price of $20: 3 × 20 − 20 = 40 ✓. Revenue = 10 × 40 = $400 thousand a month, not 10 × 52 = 520.',
          after: 'Four hundred thousand a month. Now the cost.',
        },
      },
      {
        solve: {
          title: 'The deadweight loss',
          prompt: 'Same market, $10 tax. Quantity falls from 52 to 40 thousand. What is the deadweight loss, ½ × tax × fall in quantity, in thousands of dollars a month?',
          answer: 60,
          unit: 'thousand dollars',
          hints: [
            'The fall in quantity is 52 − 40 = 12.',
            '½ × 10 × 12.',
          ],
          solution: 'DWL = ½ × 10 × 12 = 60 thousand dollars a month. Doubling the tax from $5 to $10 took the loss from 15 to 60, four times as big. The loss grows with the square of the tax.',
          after: 'Sixty. Double the tax, four times the loss. Put that in the brief.',
        },
      },
      {
        code: {
          title: 'The summary paragraph of the brief',
          kind: 'write',
          prompt: 'Write the summary paragraph of a nonpartisan brief on the $5 tax: the revenue, who pays, and the loss, with one assumption stated.',
          starter: 'This tax is a great idea and will raise a lot of money.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the revenue, $230 thousand', uses: '\\$230' },
            { name: 'Says who pays: 60% buyers', uses: '60' },
            { name: 'States an assumption', uses: 'assum|estimat|range|uncertain', flags: 'i' },
            { name: 'Takes no side', lacks: 'great|terrible|should pass|should not pass|good idea|bad idea', flags: 'i' },
          ],
          hints: [
            'Start with the revenue: about $230 thousand a month.',
            'Then who pays: buyers about 60% through a higher price, sellers about 40%.',
            'End with the loss and the assumption about the slopes.',
          ],
          solution: 'A $5 per-unit tax would raise about $230 thousand a month. Buyers would pay about 60% of it, as the price rises from $24 to $27, and sellers about 40%, keeping $22 instead of $24. Sales would fall from 52 to 46 thousand units a month, a deadweight loss of about $15 thousand a month. These figures assume the demand and supply slopes estimated from last year’s data; with less responsive buyers, revenue would be higher and buyers would pay a larger share.',
          review: 'Look for numbers on revenue, who pays and the loss, plainly stated, with an assumption named and no recommendation.',
          after: 'Numbers, shares, loss and an assumption, with no side taken. That is a fiscal note.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why who writes the check for a tax does not decide who really pays it.',
          example: 'The price moves. If sellers pay the tax, they raise the price, and buyers pay part of it that way. The shares depend on how strongly each side responds to price.',
        },
      },
      { say: 'Next case: you explain why an economy grows, with real productivity data.' },
    ],
    recap: [
      'Who pays a tax depends on the slopes, not on who sends the check: the buyers’ share is s/(s + d).',
      'Forecast revenue at the new, lower quantity: $230 thousand here, not $260 thousand.',
      'Deadweight loss is ½ × tax × fall in quantity, and it grows with the square of the tax.',
      'A nonpartisan brief states effects, assumptions and ranges, and leaves the value choice to elected officials.',
    ],
    words: [
      { term: 'tax incidence', means: 'who really bears the burden of a tax' },
      { term: 'fiscal note', means: 'an official estimate of a bill’s effect on a government budget' },
      { term: 'deadweight loss', means: 'the value of trades that no longer happen because of a tax' },
      { term: 'behavioral response', means: 'how people change what they buy or sell when a tax or price changes' },
      { term: 'nonpartisan', means: 'not taking the side of any political party' },
    ],
    homework: {
      deed: 'Write a one-page brief on a real proposed tax with a simple model',
      how: '1. Find a real per-unit tax in the news or on your state legislature’s site, such as a tax on gasoline, cigarettes or soda. 2. Write simple linear demand and supply with slopes you can defend, and say where they come from. 3. Work out the price change, who pays, the revenue and the deadweight loss. 4. Try a second, steeper demand and report the range. 5. Write it on one page, nonpartisan, with the assumptions stated. Save it.',
      link: 'https://www.cbo.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'qecon301-12',
    title: 'Case: explaining growth with productivity data',
    minutes: 14,
    goals: [
      'Split output growth into capital, labor and total factor productivity',
      'Find and cite the real public data used for this work',
      'Avoid the traps of start years, recessions and data revisions',
    ],
    steps: [
      {
        say: 'Welcome back. Today you are a research analyst at a bank. A senior economist asks: why has output grown, and how much of it is productivity?',
        board: {
          title: 'QECON 301 · Lesson 12: The growth case',
          lines: [
            'The case: split growth into its sources',
            'The model: Y = A·K^α·L^(1−α), from Solow',
            'The tool: growth accounting on public data',
            'The product: a chart and a short brief',
          ],
        },
      },
      { say: 'Take logs of the production function and differentiate with respect to time. Growth rates add, weighted by shares. That is growth accounting.' },
      {
        say: 'Here is the formula, and the one piece you cannot measure directly.',
        board: {
          title: 'Growth accounting',
          lines: [
            'Y = A·K^α·L^(1−α)',
            'ln Y = ln A + α ln K + (1 − α) ln L',
            'g_Y = g_A + α·g_K + (1 − α)·g_L',
            'g_A is what is left over: the Solow residual',
            'α is capital’s share of income, near 0.3 to 0.4',
          ],
        },
      },
      { say: 'You measure g_Y, g_K and g_L. The residual g_A is the part no measured input explains. It is called total factor productivity, or TFP.' },
      {
        say: 'A worked example with round numbers first.',
        board: {
          title: 'Worked example',
          lines: [
            'Output growth g_Y = 2.5% a year',
            'Capital g_K = 4%, labor hours g_L = 1%, α = 0.3',
            'Capital: 0.3 × 4 = 1.2.   Labor: 0.7 × 1 = 0.7',
            'TFP: 2.5 − 1.2 − 0.7 = 0.6% a year',
            'Output per hour: 2.5 − 1 = 1.5% a year',
          ],
        },
      },
      { say: 'Check: output per hour grows by g_A + α(g_K − g_L) = 0.6 + 0.3 × 3 = 1.5. Both routes agree, so the arithmetic holds.' },
      { say: 'Where the real numbers live: the U.S. Bureau of Labor Statistics publishes total factor productivity, and FRED serves thousands of series free.' },
      { say: 'The Penn World Table lets you compare countries. Always note the exact series, the date you downloaded it and the years you used.' },
      {
        check: {
          ask: 'Output grows 3%, capital 3% and hours 0%, with α = 1/3. What is TFP growth?',
          replies: ['3%', '2%', '1%', '0%'],
          right: 1,
          why: 'g_A = 3 − (1/3)(3) − (2/3)(0) = 3 − 1 = 2%. Two thirds of this growth is not explained by more capital or more hours.',
        },
      },
      {
        say: 'Growth numbers are easy to bend by accident. These are the traps a reviewer will look for first.',
        board: {
          title: 'Traps in growth work',
          lines: [
            'Start and end years change the story: say why',
            'Recessions distort one-year numbers: use averages',
            'Data are revised: cite the vintage you used',
            'The residual also holds measurement error',
            'Use log differences for growth rates',
          ],
        },
      },
      { say: 'The economist Moses Abramovitz called the residual a measure of our ignorance. It holds technology, but also management and measurement errors.' },
      { say: 'A chart helps a busy reader. Stack the three pieces for each decade: capital, labor and TFP. The stacks add up to output growth.' },
      {
        check: {
          ask: 'Your chart starts in a recession year and ends in a boom. What is the honest fix?',
          replies: ['Keep it; the data are the data', 'Average over full cycles, or show several start years', 'Drop the TFP bar', 'Start in an even deeper recession'],
          right: 1,
          why: 'Starting at a low point inflates growth. Comparing peak to peak, or showing the result holds for other start years, is the standard fix.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'The Solow residual',
          prompt: 'An economy’s output grew 3.2% a year, capital 4.0% and hours worked 0.8%. Capital’s share α is 0.35. What was TFP growth, in percent a year?',
          answer: 1.28,
          tolerance: 0.01,
          unit: 'percent',
          hints: [
            'Capital adds 0.35 × 4.0 = 1.40 points.',
            'Labor adds 0.65 × 0.8 = 0.52. Subtract both from 3.2.',
          ],
          solution: 'g_A = 3.2 − 0.35 × 4.0 − 0.65 × 0.8 = 3.2 − 1.40 − 0.52 = 1.28% a year. Check per hour: 1.28 + 0.35 × (4.0 − 0.8) = 1.28 + 1.12 = 2.40 = 3.2 − 0.8 ✓.',
          after: 'About 1.3% a year, a healthy rate. Both routes agree.',
        },
      },
      {
        solve: {
          title: 'How long to double',
          prompt: 'Output per hour grows 1.5% a year. Using the exact formula t = ln 2 ÷ ln(1.015), how many years does it take to double? Round to one decimal.',
          answer: 46.6,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'ln(1.015) is about 0.01489.',
            '0.6931 ÷ 0.01489.',
          ],
          solution: 't = 0.6931 ÷ 0.01489 ≈ 46.6 years. The rule of 70 gives 70 ÷ 1.5 ≈ 46.7, almost the same. Half a point more or less of growth changes this by years.',
          after: 'About forty-seven years. Small rates, big differences over a lifetime.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the Solow residual measures, and why you should be careful calling it technology.',
          look: ['residual', 'capital', 'labor', 'productivity', 'measurement'],
          model: 'It is output growth left after taking out the share-weighted growth of capital and labor. It includes technology, but also better organization and any error in measuring the inputs, so it is really a measure of what we cannot explain.',
        },
      },
      { say: 'That ends the job unit. The next unit is yours: one real model of a choice in your own life, built and shown over four lessons.' },
    ],
    recap: [
      'Growth accounting: g_Y = g_A + α·g_K + (1 − α)·g_L, with α capital’s share of income.',
      'TFP growth, the Solow residual, is the growth that measured capital and labor do not explain.',
      'Real data: BLS productivity, FRED and the Penn World Table. Cite the series, the vintage and the years.',
      'Choose start and end years with care, and average over full business cycles.',
    ],
    words: [
      { term: 'growth accounting', means: 'splitting output growth into the parts due to each input and a residual' },
      { term: 'total factor productivity', means: 'output not explained by measured inputs; TFP' },
      { term: 'Solow residual', means: 'the growth of TFP, found as what is left over in growth accounting' },
      { term: 'data vintage', means: 'the release of a data series you used, since later releases revise it' },
      { term: 'FRED', means: 'the free economic database of the Federal Reserve Bank of St. Louis' },
    ],
    homework: {
      deed: 'Do a simple growth accounting for the U.S. from public data',
      how: '1. Go to FRED (free). 2. Download U.S. real GDP, persons engaged, average hours worked and the capital stock (the Penn World Table series on FRED); hours = persons × average hours. 3. Find the average yearly growth of each over ten years, using log differences. 4. Use α = 0.35 and compute the residual. 5. Make a stacked bar chart of the three parts. 6. Write three sentences on what you found and one limit, with the series names and the date you downloaded them. Save the sheet.',
      link: 'https://fred.stlouisfed.org/',
    },
  },

  // ═════════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'qecon301-13',
    title: 'Your project: plan a model of your own choices',
    minutes: 12,
    goals: [
      'Choose a real choice in your own life to model, with a clear question',
      'Write the model spec: variables, objective, constraint and parameters',
      'Estimate the parameters from your own records and plan how to test them',
    ],
    steps: [
      {
        say: 'Welcome to the project unit. For four lessons you build one real model of a choice in your own life, and you keep it.',
        board: {
          title: 'QECON 301 · Lesson 13: Plan your model',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: build and solve it',
            'Lesson 15: test it against your life, and improve it',
            'Lesson 16: write it up and show it',
          ],
        },
      },
      { say: 'The project: model how you split a monthly budget across three spending categories, solve it, and test what it predicts when a price changes.' },
      { say: 'Use money you really manage, such as $600 a month for food, transport and fun. Nothing is bought or invested for this. It is a model on paper.' },
      {
        say: 'Here is the spec, in the language of lesson 1. Write yours the same way.',
        board: {
          title: 'The model spec',
          lines: [
            'Choice variables: x1, x2, x3 (amounts of each)',
            'Objective: U = x1^a1 · x2^a2 · x3^a3',
            'Constraint: p1·x1 + p2·x2 + p3·x3 = m',
            'Parameters: prices, income, exponents',
            'Question: what changes if one price rises 20%?',
          ],
        },
      },
      { say: 'Where do the exponents come from? From your own data. Cobb-Douglas says each budget share is fixed, so your real shares estimate them.' },
      {
        say: 'This is called calibration: you set the parameters so the model matches what you really did.',
        board: {
          title: 'Calibrating from your own records',
          lines: [
            'Last month: food $240, transport $180, fun $180',
            'Total m = $600',
            'Shares: 240/600 = 0.4, then 0.3 and 0.3',
            'So a1 = 0.4 and a2 = a3 = 0.3',
            'Use three months if you can: shares wobble',
          ],
        },
      },
      { say: 'Take the data from a bank app, receipts or a notebook. Keep it private: the model needs totals by category, not account numbers.' },
      {
        check: {
          ask: 'You spent $150 on food, $90 on transport and $60 on fun, out of $300. What is the Cobb-Douglas exponent for transport?',
          replies: ['0.5', '0.2', '0.3', '0.9'],
          right: 2,
          why: 'The exponent is the budget share: 90/300 = 0.3. Food is 0.5 and fun is 0.2. Together they sum to 1.',
        },
      },
      { say: 'Write the question before you build. A model with no question grows forever. Yours: what happens to each category when one price rises?' },
      { say: 'Write a prediction too, before you solve. Later you compare it with the model and with what you really do. That is how a model teaches you.' },
      {
        say: 'Put it all on one page. Here is what that page holds.',
        board: {
          title: 'The plan, on one page',
          lines: [
            'The choice, and why it matters to you',
            'Variables, objective, constraint, parameters',
            'Data: where it comes from, which months',
            'The question, and your prediction',
            'How you will check it: three tests',
          ],
        },
      },
      { say: 'The three tests come in lesson 15: does the budget add up, does it fit a month you kept aside, and does a price change go the way you expect?' },
      {
        check: {
          ask: 'Which is the best question for this project?',
          replies: ['What is the meaning of utility?', 'If bus fares rise 20%, how much less will I travel, and what else changes?', 'How can I spend more?', 'Which stock should I buy?'],
          right: 1,
          why: 'A good model question is specific, has a number for an answer, and can be checked against your life. Buying stocks is no part of this project.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Shares from three months',
          prompt: 'Your food spending was $230, $250 and $240 over three months, and your total budget was $600 each month. What is your average food budget share, as a decimal?',
          answer: 0.4,
          tolerance: 0.001,
          hints: [
            'Average food spending: (230 + 250 + 240) ÷ 3.',
            '$240 out of $600.',
          ],
          solution: 'Average food = 720 ÷ 3 = $240. Share = 240 ÷ 600 = 0.4. That is your estimate of a1. The monthly shares were 0.383, 0.417 and 0.4, so the estimate is steady enough to use.',
          after: 'Point four. That is a parameter estimated from your own life.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: the choice you will model, your question, and your prediction, in two or three sentences.',
          example: 'I will model how I split $600 a month across food, transport and fun. Question: if bus fares rise 20%, what happens? I predict I will ride about 10% less and cut fun a little.',
        },
      },
      { say: 'Your homework is the plan itself. Keep it short and real. Next lesson you build it and solve it.' },
    ],
    recap: [
      'The project: a Cobb-Douglas model of how you split a real monthly budget, with one clear question.',
      'Calibrate each exponent as that category’s budget share, averaged over a few months.',
      'Write the question and your prediction before you solve.',
      'Plan three checks now: the budget adds up, a held-out month, and the direction of a price change.',
    ],
    words: [
      { term: 'model specification', means: 'the written list of a model’s variables, objective, constraints and parameters' },
      { term: 'parameter', means: 'a number the model takes as given, such as a price or an exponent' },
      { term: 'calibration', means: 'setting a model’s parameters so it matches real data' },
      { term: 'held-out data', means: 'data kept aside to test a model, not used to build it' },
    ],
    homework: {
      deed: 'Write a one-page plan for a model of your own monthly budget',
      how: '1. Pick three spending categories and a monthly amount you really manage. 2. Collect three or four months of totals by category from receipts, a bank app or a notebook. Keep only the totals. 3. Compute each month’s shares and their averages, leaving one month aside. 4. On one page, write the variables, objective, constraint, parameters, data source, your question and your prediction. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'qecon301-14',
    title: 'Your project: build and solve the model',
    minutes: 13,
    goals: [
      'Solve your budget model by hand with the shares rule',
      'Build it in a spreadsheet and check it with Solver',
      'Run your question and record what the model predicts',
    ],
    steps: [
      {
        say: 'Welcome back. Today you build your model in a spreadsheet and solve it two ways: by hand with the shares rule, and with Solver.',
        board: {
          title: 'QECON 301 · Lesson 14: Build and solve',
          lines: [
            'Solve by hand: the shares rule',
            'Build it in a spreadsheet',
            'Check it with Solver',
            'Run your question: a price change',
            'Keep a log of every choice',
          ],
        },
      },
      { say: 'I will use my numbers as the example; you use yours. Budget $600, shares 0.4, 0.3 and 0.3. A meal is $8, a bus ride $2.50, an outing $15.' },
      {
        say: 'By hand first. The shares rule from lesson 5 does all the work.',
        board: {
          title: 'Solve by hand',
          lines: [
            'x1 = 0.4 × 600 ÷ 8 = 30 meals',
            'x2 = 0.3 × 600 ÷ 2.50 = 72 rides',
            'x3 = 0.3 × 600 ÷ 15 = 12 outings',
            'Check: 240 + 180 + 180 = 600 ✓',
            'With log utility, λ = 1/600 per dollar',
          ],
        },
      },
      { say: 'Now build it: a row of prices, a row of shares, an income cell, and a formula for each quantity. Then check it with Solver.' },
      {
        say: 'Here is one clean layout. Copy it, then make it yours.',
        board: {
          title: 'The spreadsheet layout',
          lines: [
            'B1: income 600.  B2:D2 prices.  B3:D3 shares',
            'B4: =B3*$B$1/B2, filled right: the quantities',
            'B5: =B2*B4, filled right: spending',
            'B6: =SUM(B5:D5), which should be 600',
            'B8:D8 trial quantities for Solver to move',
          ],
        },
      },
      { say: 'Solver must change plain number cells. Put utility of the trial cells in B9 and let Solver maximize it, with spending at most the income.' },
      { say: 'Now ask your question. The bus fare rises 20%, from $2.50 to $3. What does the model say?' },
      {
        say: 'Change one cell and read the answer.',
        board: {
          title: 'The question: fare up 20%',
          lines: [
            'x2 = 180 ÷ 3 = 60 rides, down from 72',
            'Spending on rides stays $180: shares are fixed',
            'Food and fun do not change at all',
            'Rides fall by 1/6, about 16.7%',
            'Utility falls: pricier rides make you worse off',
          ],
        },
      },
      { say: 'That third line is a strong claim of Cobb-Douglas: a price change in one category never moves the others. Write it down. Lesson 15 tests it.' },
      {
        check: {
          ask: 'In the model, the price of an outing falls from $15 to $12. How many outings does it predict?',
          replies: ['12', '15', '14', '18'],
          right: 1,
          why: 'Spending on fun stays 0.3 × 600 = $180, so outings = 180 ÷ 12 = 15. A 20% price cut raises the quantity by 25%.',
        },
      },
      { say: 'Compare with your prediction from lesson 13. If you guessed something else, note why. That gap is where the learning is.' },
      { say: 'Keep a project log: each date, what you changed and why. On the job this is how others can trust your work and repeat it.' },
      {
        check: {
          ask: 'Solver gives 31 meals and your hand answer is 30. What do you do first?',
          replies: ['Send the Solver answer', 'Average them', 'Check Solver’s cells, constraint and precision before trusting either', 'Throw out the hand answer'],
          right: 2,
          why: 'Two methods should agree. A gap usually means a loose constraint, a wrong cell or a stopping tolerance. Find the cause, then report.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Your model after an income cut',
          prompt: 'Budget $600 with shares 0.4, 0.3 and 0.3. Your money for these three categories falls to $500. With fares at $2.50, how many bus rides does the model predict?',
          answer: 60,
          unit: 'rides',
          hints: [
            'Spending on rides is 0.3 of the new income.',
            '0.3 × 500 = 150, at $2.50 a ride.',
          ],
          solution: 'Rides = 0.3 × 500 ÷ 2.50 = 60. Every category falls by the same 1/6, because with Cobb-Douglas each quantity is proportional to income: the income elasticity is exactly 1.',
          after: 'Sixty. Another strong claim to test against your own life.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what your model predicts when one price rises, and which assumption makes it predict that.',
          look: ['share', 'price', 'Cobb-Douglas', 'spending', 'other'],
          model: 'Spending on that category stays the same share of income, so its quantity falls in proportion to the price rise, and the other categories do not change. That comes from Cobb-Douglas, which fixes every budget share.',
        },
      },
      { say: 'Homework: build yours, solve it both ways, and run your question. Next lesson we try hard to break it.' },
    ],
    recap: [
      'Solve your model by hand with the shares rule, then check it with Solver in a spreadsheet.',
      'Solver must change plain number cells; if it disagrees with the algebra, check its setup first.',
      'Cobb-Douglas says a price change moves only its own category, and spending on it stays fixed.',
      'Keep a dated log of each choice, so others can repeat your work.',
    ],
    words: [
      { term: 'project log', means: 'a dated record of what you changed in a model and why' },
      { term: 'own-price effect', means: 'how the quantity of a good responds to its own price' },
      { term: 'cross-price effect', means: 'how the quantity of one good responds to the price of another' },
      { term: 'income elasticity', means: 'the percent change in quantity for a 1% change in income' },
    ],
    homework: {
      deed: 'Build your budget model in a spreadsheet and run your question',
      how: '1. Open Google Sheets or LibreOffice Calc. 2. Enter your income, prices and the shares from lesson 13. 3. Compute each quantity with a formula and check that spending sums to income. 4. Solve it once with Solver (LibreOffice: Tools > Solver; Google Sheets: the free Solver add-on) and compare. 5. Change one price as your question asks, and record the new quantities. 6. Write two lines in your log. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'qecon301-15',
    title: 'Your project: test the model and improve it',
    minutes: 13,
    goals: [
      'Test your model three ways, including on a month it was not built from',
      'Measure the fit with mean absolute error',
      'Improve the model with must-have spending, and keep the better version',
    ],
    steps: [
      {
        say: 'Welcome back. A model is useful only if you know where it fails. Today you test yours three ways, then make one honest improvement.',
        board: {
          title: 'QECON 301 · Lesson 15: Check and improve',
          lines: [
            'Test 1: does the budget add up?',
            'Test 2: does it fit a month you did not use?',
            'Test 3: does a price change go the right way?',
            'Improve: a minimum you must spend',
            'Report what changed, and what did not',
          ],
        },
      },
      { say: 'Test one is mechanical: every solution must spend exactly the income, and every quantity must be positive. Check it in the spreadsheet.' },
      { say: 'Test two uses the month you kept aside. Run the model with that month’s income and prices, and compare its prediction with what you really spent.' },
      {
        say: 'You need one number for the fit, so you can compare versions of the model fairly.',
        board: {
          title: 'Measuring the fit',
          lines: [
            'Held-out month: predicted against actual spending',
            'Error = actual − predicted, for each category',
            'Mean absolute error: the average size of the misses',
            'Misses of 20, 10 and 30 give MAE = $20',
            'Small next to the budget? The model is usable',
          ],
        },
      },
      { say: 'Test three is the price change. Cobb-Douglas said a pricier bus ride leaves food and fun untouched. Is that true for you?' },
      { say: 'For many people it is not. Some spending is a must: you need some rides to get to class, however high the fare. Cobb-Douglas has no floor.' },
      {
        say: 'The standard fix has a name: Stone-Geary utility. It adds a must-have amount of each good.',
        board: {
          title: 'The improvement: Stone-Geary',
          lines: [
            'U = (x1 − b1)^a1 · (x2 − b2)^a2 · (x3 − b3)^a3',
            'b: the amount of each you must have',
            'Pay for the musts first: p1·b1 + p2·b2 + p3·b3',
            'Split what is left by the shares a1, a2, a3',
            'It is the base of the Linear Expenditure System',
          ],
        },
      },
      { say: 'An example. You must take 40 rides a month. At $2.50 that is $100 of musts. The other $500 is split 0.4, 0.3 and 0.3.' },
      {
        say: 'Here it is worked, then again with the fare at $3.',
        board: {
          title: 'Worked example',
          lines: [
            'Musts: 40 rides × $2.50 = $100; left: $500',
            'Food 0.4 × 500 ÷ 8 = 25 meals, fun 150 ÷ 15 = 10',
            'Rides: 40 + 150 ÷ 2.50 = 100',
            'Fare $3: musts $120, left $480',
            'Food 24 meals, fun 9.6 outings: now they DO fall',
          ],
        },
      },
      { say: 'Now a fare rise squeezes everything, because the must-have rides take a bigger bite. That matches what many people really do.' },
      { say: 'Which model is better? The one with smaller errors on the held-out month. If Stone-Geary does not help your data, keep the simpler one and say so.' },
      {
        check: {
          ask: 'Your held-out month misses are $15, $5 and $25. What is the mean absolute error?',
          replies: ['$5', '$25', '$15', '$45'],
          right: 2,
          why: 'MAE = (15 + 5 + 25) ÷ 3 = $15. It averages the size of the misses, ignoring sign, so over- and under-predictions do not cancel.',
        },
      },
      {
        check: {
          ask: 'Why might Stone-Geary fit your life better than Cobb-Douglas?',
          replies: ['It has more letters in it', 'It lets some spending be a must, so a price rise spills over into other categories', 'It always fits better, by definition', 'It ignores prices'],
          right: 1,
          why: 'With a floor of must-have spending, a price rise on a must leaves less for everything else. Cobb-Douglas cannot show that spillover.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Stone-Geary with a must',
          prompt: 'Budget $600. You must buy 40 rides a month, and the fare is $3. The rest is split 0.4, 0.3 and 0.3 across food, rides and fun. A meal costs $8. How many meals does the model predict?',
          answer: 24,
          unit: 'meals',
          hints: [
            'The musts cost 40 × 3 = $120, leaving $480.',
            'Food gets 0.4 × 480 = $192, at $8 a meal.',
          ],
          solution: 'Left after musts: 600 − 120 = $480. Food = 0.4 × 480 ÷ 8 = 24 meals. Rides = 40 + 0.3 × 480 ÷ 3 = 88, and fun = 144 ÷ 15 = 9.6 outings. Check: 192 + 264 + 144 = 600 ✓.',
          after: 'Twenty-four meals, one fewer than before the fare rise. The spillover is there.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: your three test results, the change you made, and whether it made the model better on the held-out month.',
          example: 'The budget adds up. MAE on the held-out month was $28 with Cobb-Douglas and $14 with a must of 40 rides. Fares rose last spring and I cut fun a little, which only the new model shows.',
        },
      },
      { say: 'Keep the old version too. An honest report shows what you tried, what failed and why you chose the final model.' },
      { say: 'Homework: run all three tests on your model, try one improvement, and record the error before and after.' },
    ],
    recap: [
      'Test a model three ways: the budget adds up, it fits a held-out month, and price changes go the right way.',
      'Mean absolute error is the average size of the misses; compare it with the size of the budget.',
      'Stone-Geary adds must-have amounts, so a price rise on a must squeezes every other category.',
      'Keep the simpler model if the richer one does not cut the error, and report both.',
    ],
    words: [
      { term: 'mean absolute error', means: 'the average size of a model’s misses, ignoring their sign' },
      { term: 'Stone-Geary utility', means: 'a utility function with a must-have amount of each good' },
      { term: 'subsistence quantity', means: 'the amount of a good a person must have before any free choice' },
      { term: 'out-of-sample test', means: 'checking a model on data it was not built from' },
      { term: 'Linear Expenditure System', means: 'the demand system that comes from Stone-Geary utility' },
    ],
    homework: {
      deed: 'Test your budget model on a held-out month and try one improvement',
      how: '1. Open your model spreadsheet. 2. Check that every solution spends exactly the income. 3. Use the held-out month’s income and prices; compute predicted spending and the mean absolute error. 4. Add a must-have amount to one category, as in Stone-Geary, recalibrate the shares and recompute the error. 5. Compare the two, pick one, and write three lines in your log on why. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'qecon301-16',
    title: 'Your project: write it up and show it',
    minutes: 13,
    goals: [
      'Write a short model memo that leads with the answer and states the tests and limits',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next in quantitative economics',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson. Today you finish your project: a short write-up, a chart, and the words to describe it on a résumé and in an interview.',
        board: {
          title: 'QECON 301 · Lesson 16: Finish and show',
          lines: [
            'A two-page model memo',
            'One chart that tells the story',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The memo has five parts, in this order. Two pages is plenty.',
        board: {
          title: 'The model memo',
          lines: [
            'Question and answer, in the first two lines',
            'Model: variables, objective, constraint, data',
            'Results: the price change, in numbers',
            'Tests: budget, held-out error, the improvement',
            'Limits and next steps',
          ],
        },
      },
      { say: 'Lead with the answer, as in the job unit. For example: if fares rise 20%, my model predicts 12% fewer rides and $14 less on food and fun.' },
      { say: 'One chart: predicted against actual spending for the held-out month, for both models. A reader sees at a glance which fits better.' },
      { say: 'Keep personal details out of anything you share. Round the amounts, or show shares instead of dollars. The method is the point.' },
      {
        check: {
          ask: 'Which first line of the memo is best?',
          replies: ['This memo describes a model I built.', 'If bus fares rise 20%, my model predicts 12% fewer rides and less spent on food and fun.', 'Utility theory has a long history.', 'I used a spreadsheet.'],
          right: 1,
          why: 'Answer first. A reader who stops after one line should still get the result. Method and background come later, if at all.',
        },
      },
      {
        say: 'On a résumé, one line under projects. Name the method, the data and a real result.',
        board: {
          title: 'On a résumé',
          lines: [
            'Built a constrained-optimization model of my',
            'household spending; calibrated it to 3 months',
            'of data and cut out-of-sample error by half',
            'with a Stone-Geary extension',
            'Use your real numbers. Never inflate them.',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the question, the model, the test that failed, what you changed, and what you learned. Two minutes.' },
      { say: 'The failed test is your best part. Interviewers want to see that you check your own work and change your mind on evidence.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the strongest answer?',
          replies: ['My first model missed a spillover from fares to other spending; a floor halved the error', 'Nothing went wrong', 'The spreadsheet crashed once', 'I ran out of time'],
          right: 0,
          why: 'A specific failure, the evidence for it, the fix and the result show judgment. Claiming nothing went wrong sounds untested.',
        },
      },
      {
        say: 'Here is where this class leads, depending on where you want to go.',
        board: {
          title: 'What to learn next',
          lines: [
            'Econometrics: estimating models with standard errors',
            'Dynamic optimization: choices over many periods',
            'Python for economists: free lectures at QuantEcon',
            'Real analysis, if graduate school is the goal',
            'Game theory, QECON 302: when others choose too',
          ],
        },
      },
      { say: 'Graduate programs in economics expect this math and more: linear algebra, real analysis and optimization. Quant finance interviews test it too.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'A percent for your memo',
          prompt: 'With a must of 40 rides, the model predicts 100 rides a month at a $2.50 fare and 88 rides at $3. By what percent do rides fall?',
          answer: 12,
          unit: 'percent',
          hints: [
            'The fall is 100 − 88 = 12 rides.',
            '12 ÷ 100, as a percent.',
          ],
          solution: '(100 − 88) ÷ 100 = 12%. Plain Cobb-Douglas predicted a fall of 72 to 60, about 16.7%, because nothing was a must. The floor makes rides less responsive to the fare.',
          after: 'Twelve percent. That number goes in your first line.',
        },
      },
      {
        code: {
          title: 'The opening paragraph of your memo',
          kind: 'write',
          prompt: 'Write the opening paragraph of your model memo: the question, the answer in numbers, how you tested it, and one limit.',
          starter: 'In this memo I will talk about my project.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Gives the answer as a percent', uses: '\\d+%' },
            { name: 'Says what the model predicts', uses: 'predict', flags: 'i' },
            { name: 'Says how it was tested', uses: 'test|held-out|held out|error', flags: 'i' },
            { name: 'States a limit', uses: 'limit|assum|small sample', flags: 'i' },
          ],
          hints: [
            'Start with the answer: if bus fares rise 20%, my model predicts …',
            'Then the method and the test: calibrated to my own data, checked on a month I held out.',
            'End with one limit, such as a small sample.',
          ],
          solution: 'If bus fares rise 20%, my model predicts about 12% fewer rides and about $14 less spent on food and fun each month. I built it as a constrained optimization in a spreadsheet, calibrated it to three months of my own spending, and solved it by hand and with Solver. On a month I held out, a Stone-Geary version with a floor of 40 rides cut the mean absolute error from $28 to $14. One limit: three months is a small sample, and my prices were averages.',
          review: 'Look for the answer first in numbers, the method in a sentence, a real test with its result, and an honest limit.',
          after: 'Answer, method, test, limit. That paragraph would stand up in a job interview.',
        },
      },
      {
        explain: {
          ask: 'Explain your project in your own words as you would in an interview: the question, the model, the test and what you learned.',
          look: ['question', 'model', 'test', 'error', 'learned'],
          model: 'I asked how a fare rise would change my spending. I modeled my budget as a Cobb-Douglas choice calibrated to my own data and tested it on a held-out month. It missed spillovers, so I added a must-have floor, which halved the error. I learned to test before I trust.',
        },
      },
      { say: 'Homework: finish the memo and the chart, and practice your two-minute story aloud once. Then you are done.' },
      { say: 'You now have a working method: set up, solve, check and explain. That is how economists are paid to think. Congratulations on finishing.' },
    ],
    recap: [
      'A model memo leads with the answer, then the model, the tests and the limits.',
      'One chart of predicted against actual spending shows which model fits better.',
      'On a résumé, name the method and a real, honest number; in an interview, tell the failed test and the fix.',
      'Next: econometrics, dynamic optimization, Python at QuantEcon, and game theory in QECON 302.',
    ],
    words: [
      { term: 'model memo', means: 'a short write-up of a model: question, answer, method, tests and limits' },
      { term: 'econometrics', means: 'the statistics of estimating and testing economic models from data' },
      { term: 'dynamic optimization', means: 'choosing the best plan over many periods, such as saving over a lifetime' },
      { term: 'portfolio', means: 'a collection of your finished work to show employers or schools' },
    ],
    homework: {
      deed: 'Finish your model memo and chart, and practice your interview story',
      how: '1. Write the two-page memo: answer first, then the model, results, tests and limits. 2. Add one chart of predicted against actual spending for both models. 3. Round or hide personal amounts if you will share it. 4. Write one résumé line with your real numbers. 5. Record yourself telling the two-minute story on your phone, and listen once. 6. Save the memo, chart and recording together.',
      link: 'https://quantecon.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Maximize U = x·y subject to 2x + y = 24. How many units of x does she buy?',
    replies: ['6', '12', '4', '8'],
    right: 0,
    why: 'Substitute y = 24 − 2x: U = 24x − 2x², U′ = 24 − 4x = 0, so x = 6 and y = 12. Utility is 72. The pairs (12, 0) and (4, 16) cost $24 but are worth less.',
  },
  {
    ask: 'For U = x·y with prices px = 2 and py = 8, what must the MRS equal at the best bundle?',
    replies: ['4', '1/4', '2', '16'],
    right: 1,
    why: 'At the best point MRS equals the price ratio px/py = 2/8 = 1/4. For this utility MRS = y/x, so she buys four times as much x as y.',
  },
  {
    ask: 'In a Lagrange consumer problem the multiplier is λ = 5. Her budget rises by $3. About how much does her best utility rise?',
    replies: ['About 1.7', 'About 8', 'About 15', 'About 3'],
    right: 2,
    why: 'λ is the shadow price: the value of one more dollar of budget. Three more dollars are worth about 5 × 3 = 15 utility units. It is a good approximation for small changes.',
  },
  {
    ask: 'Output is √(L·K), with labor at $1 and capital at $9. What is the lowest cost of making 6 units? Use K = (w/r)L.',
    replies: ['$54', '$12', '$24', '$36'],
    right: 3,
    why: 'K = L/9, so √(L²/9) = L/3 = 6, giving L = 18 and K = 2. Cost = 18(1) + 2(9) = $36. Check the output: √(18 × 2) = √36 = 6.',
  },
  {
    ask: 'Maximize U = 3x + y with 2x + y = 20, x ≥ 0 and y ≥ 0. Which bundle is best?',
    replies: ['x = 10, y = 0', 'x = 0, y = 20', 'x = 5, y = 10', 'x = 4, y = 12'],
    right: 0,
    why: 'Utility per dollar is 3/2 for x and 1/1 for y, so x is the better buy and she spends everything on it. The utilities are 30, 20, 25 and 24. The best bundle is at the edge.',
  },
  {
    ask: 'A monopolist has demand P = 100 − 2Q and cost c per unit, so Q* = (100 − c)/4. Her cost rises from $20 to $24. How does her output change?',
    replies: ['It falls by 4', 'It falls by 1', 'It rises by 1', 'It does not change'],
    right: 1,
    why: 'Q* goes from 80/4 = 20 to 76/4 = 19. The derivative −1/(2b) = −1/4 times the $4 rise in cost is −1. Higher cost means lower output.',
  },
  {
    ask: 'A firm’s first-order condition is p = 2q³, so F = p − 2q³ = 0. At q = 2, what is dq/dp?',
    replies: ['1/48', '1/12', '1/24', '1/6'],
    right: 2,
    why: 'F_p = 1 and F_q = −6q². So dq/dp = −F_p/F_q = 1/(6q²) = 1/24 at q = 2. The sign is positive, so higher price means more output.',
  },
  {
    ask: 'With U = x·y, the best utility is V = m²/(4·px·py). At px = 1, py = 3 and m = 60, what is dV/dm, the multiplier?',
    replies: ['5', '20', '60', '10'],
    right: 3,
    why: 'dV/dm = m/(2·px·py) = 60/6 = 10. This matches λ = y/px = 10/1 for the best bundle (30, 10). The envelope theorem makes the multiplier the value of a dollar.',
  },
  {
    ask: 'In the Solow model with y = √k, saving 0.18 and depreciation 0.02, what is steady-state capital per worker?',
    replies: ['9', '81', '18', '324'],
    right: 1,
    why: 'k* = (s/δ)² = (0.18/0.02)² = 9² = 81. The answer 9 forgets to square. Check: 0.18·√81 = 1.62 and 0.02·81 = 1.62.',
  },
  {
    ask: 'Capital grows smoothly by dK/dt = 0.04K from K = 50. What is K after 5 years, to the nearest whole number?',
    replies: ['$52', '$60', '$61', '$70'],
    right: 2,
    why: 'K(t) = 50e^(0.04t), so K(5) = 50e^0.2 = 50 × 1.2214 = 61.07. The answer of $60 is simple interest at 4% (50 + 5 × $2), which ignores growth on the growth.',
  },
  {
    ask: 'U = x^0.4 · y^0.6 with income $300, px = $6 and py = $9. How many units of y does she buy?',
    replies: ['30', '12', '33.3', '20'],
    right: 3,
    why: 'Spending on y is 60% of $300, or $180. At $9 that is 20 units. Check: x = 120 ÷ 6 = 20, and 120 + 180 = 300 ✓.',
  },
  {
    ask: 'At a flat point of f(x, y), f_xx = −2, f_yy = −8 and f_xy = 5. What kind of point is it?',
    replies: ['A saddle point', 'A maximum', 'A minimum', 'A corner solution'],
    right: 0,
    why: 'det H = (−2)(−8) − 5² = 16 − 25 = −9 < 0, so it is a saddle point. Negative f_xx and f_yy are not enough on their own.',
  },
  {
    ask: 'With q = √(L·K), w = $16 and r = $4, what is the lowest cost of making 10 units? Use C = 2q√(wr).',
    replies: ['$80', '$200', '$160', '$320'],
    right: 2,
    why: 'C = 2 × 10 × √64 = $160. Check: K/L = 4, so q = 2L = 10, L = 5 and K = 20, and 16 × 5 + 4 × 20 = 160 ✓.',
  },
  {
    ask: 'In the Solow model with y = k^(1/3), s = 0.24, population growth n = 0.02 and δ = 0.04, what is steady-state capital k*?',
    replies: ['4', '8', '64', '6'],
    right: 1,
    why: 'k* = (s/(n + δ))^1.5 = (0.24/0.06)^1.5 = 4^1.5 = 8. Forgetting n gives 6^1.5 ≈ 14.7; using the power 3 gives 64.',
  },
  {
    ask: 'With q = √(L·K), the wage rises 44% and the price of capital does not change. By how much does the lowest cost of a fixed output rise?',
    replies: ['44%', '22%', '0%', '20%'],
    right: 3,
    why: 'C = 2q√(wr), so cost moves with √w, and √1.44 = 1.2: a 20% rise. The firm shifts toward capital, so cost rises less than the wage.',
  },
  {
    ask: 'A log-log fit of quantity on price gives a slope of −3. Unit cost is $10. What price maximizes profit?',
    replies: ['$15', '$30', '$13.33', '$20'],
    right: 0,
    why: 'Lerner rule: P = c·ε/(1 + ε) = 10 × (−3)/(−2) = $15. Check: (15 − 10)/15 = 1/3 = −1/ε ✓.',
  },
  {
    ask: 'Demand is Qd = 120 − 3P and supply is Qs = P. A per-unit tax is charged to sellers. What share of it do buyers pay?',
    replies: ['Three quarters', 'One quarter', 'One half', 'One third'],
    right: 1,
    why: 'Buyers’ share = s/(s + d) = 1/(1 + 3) = 1/4. Buyers respond more to price than sellers do here, so sellers bear three quarters.',
  },
  {
    ask: 'Output grows 2% a year, capital 3% and hours 1%, with capital’s share α = 0.4. What is TFP growth?',
    replies: ['1.0%', '0.8%', '0.2%', '2.0%'],
    right: 2,
    why: 'g_A = 2 − 0.4 × 3 − 0.6 × 1 = 2 − 1.2 − 0.6 = 0.2%. Almost all of this growth came from more capital and more hours.',
  },
  {
    ask: 'A Cobb-Douglas budget model has a fun share of 0.25 and income $800. Movie tickets go from $10 to $16. What does it predict for spending on fun?',
    replies: ['It rises to $320', 'It falls to $125', 'It falls 60%', 'It stays at $200'],
    right: 3,
    why: 'Cobb-Douglas fixes spending shares: 0.25 × 800 = $200 before and after. Movies fall from 20 to 12.5, and the other categories do not move.',
  },
  {
    ask: 'A model misses a held-out month by $12, −$18 and $6 in three categories. What is its mean absolute error?',
    replies: ['$12', '$0', '$36', '$18'],
    right: 0,
    why: 'MAE = (12 + 18 + 6) ÷ 3 = $12. Taking absolute values stops misses of opposite sign from canceling, which would give $0.',
  },
];
