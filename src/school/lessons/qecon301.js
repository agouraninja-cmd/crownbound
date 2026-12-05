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
];
