// ECON 201 — Intermediate Microeconomics. Professor Priya Selvaratnam, the Curve
// Room, in the Goldmark Exchange (stations: the demonstration table, the supply
// and demand board; Lena the graduate assistant stands at the board). Needs
// ECON 101 and Calculus I (MATH 201): one derivative at a time, no more.
// Four lessons and the final test; the shape is written at the top of ./index.js.
// Consumer choice (utility, budget, tangency, demand); production and cost (firm
// supply, entry); monopoly, price discrimination and Cournot duopoly;
// efficiency, deadweight loss and a two-person exchange economy.
// Every number is worked by hand and checked.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'econ201-1',
    title: 'Consumer choice and demand',
    minutes: 14,
    goals: [
      'Set up a consumer’s problem: a utility function and a budget line',
      'Find the best bundle where MRS equals the price ratio, using a derivative',
      'Get a demand function from the choice, and say what changes it',
    ],
    steps: [
      {
        say: 'Welcome back to the Curve Room. In ECON 101 you drew demand curves. Today you will derive one, from a person choosing the best bundle she can afford.',
        board: {
          title: 'ECON 201 · Lesson 1: Choice',
          lines: [
            'Utility: a way to rank bundles',
            'MRS: how much y she will trade for x',
            'The budget line',
            'Best bundle: MRS = price ratio',
            'Demand falls out of the answer',
          ],
        },
      },
      { say: 'Every consumer problem has two parts: what she wants, as utility, and what she can afford, as a budget. Pick the best bundle inside the budget.' },
      {
        say: 'Utility is only a ranking. Bundle A beats B if its utility number is higher. The size of the gap means nothing. We will use one simple function.',
        board: {
          title: 'Utility and indifference',
          lines: [
            'U(x, y) = x·y   (x apples, y nuts)',
            'Bundle (4, 9): U = 36.  Bundle (6, 6): U = 36.',
            'Same utility, so she is indifferent between them.',
            'All bundles with U = 36 form an indifference curve.',
          ],
        },
      },
      {
        say: 'Marginal utility is the extra utility from one more unit: a partial derivative, taken in one good with the other held fixed. Their ratio is the MRS.',
        board: {
          title: 'MU and MRS',
          lines: [
            'U = x·y: MUx = ∂U/∂x = y   MUy = ∂U/∂y = x',
            'MRS = MUx ÷ MUy = y ÷ x',
            'At (4, 9): MRS = 9/4: she would give 2.25 y for one more x.',
            'Slope of the indifference curve = −MRS',
          ],
        },
      },
      {
        say: 'Now the budget. She has income m. Good x costs px and good y costs py. Spending cannot pass income. Take m = 120, px = 4, py = 2.',
        board: {
          title: 'The budget line',
          lines: [
            'px·x + py·y = m   →   4x + 2y = 120',
            'All on x: 30.  All on y: 60.',
            'Slope = −px ÷ py = −2: one x costs two y.',
            'She can afford any point on or below the line.',
          ],
        },
      },
      { say: 'At her best bundle the line just touches an indifference curve. There the curve’s slope equals the line’s slope. That is the condition: MRS = px ÷ py.' },
      { say: 'Plain meaning: MRS is what she is willing to trade. The price ratio is what the market lets her trade. If they differ, trading helps her.' },
      {
        say: 'You have calculus, so solve it directly. Put y from the budget into U, and you have one variable. Set the derivative to zero.',
        board: {
          title: 'Solving with a derivative',
          lines: [
            'y = (m − px·x) ÷ py',
            'U = x(m − px·x) ÷ py',
            'dU/dx = (m − 2·px·x) ÷ py = 0',
            'x = m ÷ (2px)    y = m ÷ (2py)',
            'd²U/dx² = −2px ÷ py < 0, so it is a maximum.',
          ],
        },
      },
      { say: 'With m = 120, px = 4, py = 2: x = 120 ÷ 8 = 15 and y = 120 ÷ 4 = 30. Check the budget: 4(15) + 2(30) = 60 + 60 = 120. Utility is 15 × 30 = 450.' },
      {
        lab: {
          title: 'Walking the budget line',
          at: 0,
          intro: 'Come to the demonstration table. The budget line is chalked on it, with a marker at each affordable bundle. Walk along it and watch utility.',
          steps: [
            { do: 'Read the budget line', see: 'Income $120, x costs $4, y costs $2. The markers sit at (10, 40), (15, 30), (20, 20) and so on. Every one costs exactly $120.' },
            {
              do: 'Stand on (10, 40)',
              ask: 'U = x·y. What is her utility at (10, 40)?',
              replies: ['50', '400', '4,000'],
              right: 1,
              why: 'U = 10 × 40 = 400. The other numbers add the goods, or pile on a zero.',
            },
            { do: 'Stand on (20, 20)', see: 'U = 20 × 20 = 400. The same as (10, 40). She is indifferent between those two, so the best point must lie between them.' },
            {
              do: 'Stand on (15, 30)',
              ask: 'Of the three markers, which gives the most utility?',
              replies: ['(10, 40)', '(15, 30)', '(20, 20)'],
              right: 1,
              why: '(15, 30) gives 450, against 400 at each of the others. That is the derivative’s answer, x = 15 and y = 30. There MRS = 30 ÷ 15 = 2, the price ratio.',
            },
            {
              do: 'Test the rule at (10, 40)',
              ask: 'There MRS = y ÷ x = 4, but the market trades one x for two y. What should she do?',
              replies: ['Buy more x and less y', 'Buy more y and less x', 'Stay: she is at the best point'],
              right: 0,
              why: 'She values an apple at 4 nuts, but the market sells it for 2. A trade she values at 4 for a cost of 2 is a bargain. She keeps trading until MRS falls to 2.',
            },
          ],
          record: 'In your own words: why is the best bundle where MRS equals the price ratio?',
          after: 'Away from the tangent point, a trade makes her better off. At it, no trade does. That is what optimum means.',
        },
      },
      { say: 'Now read x = m ÷ (2px) as a function of price. That is one consumer’s demand curve, derived from choice. Price down, quantity up: the law of demand.' },
      { say: 'Income up means x up: a normal good. And y = m ÷ (2py) does not depend on px at all. For this utility she spends half her income on each good.' },
      {
        check: {
          ask: 'With x = m ÷ (2px), income is 120 and px falls from $4 to $2. What happens to x?',
          replies: ['Rises from 15 to 30', 'Rises from 15 to 20', 'Stays at 15', 'Falls from 15 to 7.5'],
          right: 0,
          why: 'x = 120 ÷ (2 × 2) = 30. Halving the price doubles the quantity here. That is a demand curve with elasticity of exactly −1.',
        },
      },
      {
        say: 'A price change has two effects. The good is cheaper than others, so she substitutes toward it. And her income buys more: the income effect.',
        board: {
          title: 'Two effects of a price fall',
          lines: [
            'Substitution effect: x is cheaper than y, so buy more x',
            'Income effect: the same money buys more, so she is richer',
            'Normal good: both effects raise x',
            'Inferior good (ramen): the income effect lowers it',
          ],
        },
      },
      {
        check: {
          ask: 'When a student gets a raise, she buys less instant ramen and more fresh food. What is ramen for her?',
          replies: ['A normal good', 'An inferior good', 'A Giffen good', 'A complement'],
          right: 1,
          why: 'Demand for an inferior good falls as income rises. A normal good rises. Giffen goods are a rare extreme that break the law of demand; this case is ordinary.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'Her best bundle',
          prompt: 'U = x·y. Income is $240, px = $3 and py = $6. Use x = m ÷ (2px) and y = m ÷ (2py). What utility does she get at her best bundle?',
          answer: 800,
          hints: [
            'x = 240 ÷ 6 = 40 and y = 240 ÷ 12 = 20.',
            'Check the budget: 3(40) + 6(20) = 240. Then U = 40 × 20.',
          ],
          solution: 'x = 240 ÷ (2 × 3) = 40. y = 240 ÷ (2 × 6) = 20. Budget: 120 + 120 = 240 ✓. U = 40 × 20 = 800.',
          after: 'Eight hundred. She spends half her income on each good: a feature of this utility, not of every consumer.',
        },
      },
      { say: 'The market demand curve is the sum of everyone’s. At each price, add up the quantities. That is a horizontal sum: add along the quantity axis.' },
      {
        explain: {
          ask: 'Explain in your own words why a consumer’s demand curve slopes down, using MRS and the price ratio.',
          look: ['MRS', 'price', 'ratio', 'substitute', 'income'],
          model: 'She buys until her MRS equals the price ratio. When x gets cheaper, the ratio falls, so she trades toward x until MRS falls to meet it. That also frees income, so she buys more.',
        },
      },
      { say: 'Everything about a firm’s choices next will use the same move: write the objective, add the constraint, set a derivative to zero.' },
    ],
    recap: [
      'A consumer maximizes utility subject to the budget px·x + py·y = m. Utility only ranks bundles.',
      'MRS = MUx ÷ MUy. At the best bundle MRS equals the price ratio px ÷ py.',
      'For U = x·y: x = m ÷ (2px) and y = m ÷ (2py). That is her demand curve.',
      'A price change has a substitution and an income effect. Normal goods rise with income; inferior goods fall.',
    ],
    words: [
      { term: 'utility', means: 'a number that ranks bundles; only the order matters' },
      { term: 'indifference curve', means: 'all bundles that give the same utility' },
      { term: 'marginal utility', means: 'the extra utility from one more unit of a good' },
      { term: 'MRS', means: 'marginal rate of substitution: how much y she would give for one more x' },
      { term: 'budget line', means: 'all bundles that cost exactly her income' },
      { term: 'substitution effect', means: 'buying more of a good because it got cheaper relative to others' },
      { term: 'income effect', means: 'buying more or less because a price change alters real purchasing power' },
      { term: 'normal good', means: 'a good whose demand rises with income' },
    ],
    homework: {
      deed: 'Write your own budget problem and find where you trade at the margin',
      how: 'Pick two things you spend on each month, say food out and streaming. Write the budget line with real prices and your real income for them. Estimate your MRS: how much of one would you give up for a little more of the other? Compare to the price ratio and decide whether you should shift. Then solve x = m ÷ (2px) for a made-up case and check it spends the whole budget.',
      link: 'https://mru.org/courses/principles-economics-microeconomics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'econ201-2',
    title: 'Production, costs and firm supply',
    minutes: 14,
    goals: [
      'Get a cost function from a production function, and take marginal and average cost',
      'Find a competitive firm’s output where price equals marginal cost',
      'Explain how entry sets the long-run price at minimum average cost',
    ],
    steps: [
      {
        say: 'Last time a person maximized utility. Now a firm maximizes profit, and we derive its supply curve the same way: objective, derivative, answer.',
        board: {
          title: 'ECON 201 · Lesson 2: The firm',
          lines: [
            'Production function and diminishing returns',
            'Cost function: C(q) = F + variable cost',
            'MC, ATC and where they cross',
            'Supply: p = MC. Entry: p = min ATC.',
          ],
        },
      },
      {
        say: 'A production function says how much output comes from inputs. In the short run capital is fixed, so output depends on labor L. Try q = 2√L.',
        board: {
          title: 'A production function',
          lines: [
            'q = 2·√L   (capital fixed in the short run)',
            'L = 1: q = 2.  L = 4: q = 4.  L = 9: q = 6.',
            'Marginal product MP = dq/dL = L^(−1/2)',
            'MP falls as L rises: diminishing returns',
          ],
        },
      },
      { say: 'From 1 worker to 4 adds 2 units. From 4 to 9 adds 2 more but takes five workers. Each added worker adds less. That is diminishing returns.' },
      {
        say: 'Now a cost function. Invert it: making q takes L = q² ÷ 4 workers. At a wage of $16, variable cost is 16L. Capital costs a fixed $100.',
        board: {
          title: 'From production to cost',
          lines: [
            'L = q² ÷ 4',
            'Variable cost = w·L = 16 · q²/4 = 4q²',
            'Fixed cost F = 100',
            'C(q) = 100 + 4q²',
          ],
        },
      },
      {
        say: 'Marginal cost is the derivative of total cost. Average total cost is C divided by q. Here are both, for this firm.',
        board: {
          title: 'MC and ATC',
          lines: [
            'MC = dC/dq = 8q',
            'ATC = C/q = 100/q + 4q',
            'AVC = 4q    AFC = 100/q',
            'MC crosses ATC at the minimum of ATC.',
          ],
        },
      },
      { say: 'Why cross at the minimum? A marginal unit cheaper than average pulls the average down; a dearer one pulls it up. At the bottom they are equal.' },
      {
        say: 'Find that bottom: set MC equal to ATC. This is the efficient scale, and it will matter in a minute.',
        board: {
          title: 'Minimum ATC',
          lines: [
            '8q = 100/q + 4q',
            '4q = 100/q,  so  q² = 25,  q = 5',
            'ATC(5) = 20 + 20 = 40',
            'MC(5) = 8 · 5 = 40  ✓ equal',
          ],
        },
      },
      { say: 'Now profit. A competitive firm takes the price p as given. Profit is pq − C(q). Set its derivative to zero and you get the rule: p = MC.' },
      {
        say: 'For this firm, p = 8q, so q = p ÷ 8. That is its supply curve: the MC curve, read sideways. Higher price, more output.',
        board: {
          title: 'Firm supply',
          lines: [
            'Maximize pq − C(q):  p − MC(q) = 0',
            'p = 8q   →   q = p ÷ 8',
            'p = $24: q = 3',
            'Profit = 24(3) − (100 + 36) = −$64',
          ],
        },
      },
      {
        check: {
          ask: 'The firm faces p = $24 with C(q) = 100 + 4q². It loses $64. Should it shut down this year, if the $100 of capital is owed anyway?',
          replies: ['Yes: any loss means shut down', 'No: shutting down loses $100, producing loses only $64', 'Yes: price is below the minimum ATC of $40', 'No: it is making a profit'],
          right: 1,
          why: 'The $100 is fixed: owed either way. Shut down and you lose it all. Producing earns revenue of 72 against variable cost of 36, so the loss is smaller. Stay open if price covers average variable cost.',
        },
      },
      {
        solve: {
          title: 'A firm’s profit',
          prompt: 'A firm has C(q) = 50 + 2q², so MC = 4q. It sells at a price of $24, choosing q where p = MC. What is its profit?',
          answer: 22,
          unit: 'dollars',
          hints: [
            'Set 24 = 4q, so q = 6.',
            'Revenue 24 × 6 = 144. Cost 50 + 2 × 36.',
          ],
          solution: 'p = MC: 24 = 4q, so q = 6. Revenue = 24 × 6 = 144. Cost = 50 + 2(36) = 122. Profit = 144 − 122 = $22.',
          after: 'A profit of 22. Positive profit is a signal, and signals attract entry.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Adding up the firms',
          at: 1,
          intro: 'Come to the board. Lena has 80 identical firms from the first example, each with C = 100 + 4q², and the market demand: Q = 1,000 − 10p.',
          steps: [
            { do: 'Add up the supplies', see: 'Each firm supplies q = p ÷ 8. With 80 firms, the market supplies Q = 80 × p/8 = 10p. A horizontal sum of identical curves.' },
            {
              do: 'Meet demand',
              ask: 'Demand is Q = 1,000 − 10p and supply is 10p. What is the price?',
              replies: ['$40', '$50', '$60'],
              right: 1,
              why: 'Set 1,000 − 10p = 10p, so 1,000 = 20p and p = $50. Quantity is 500, which is 6.25 per firm.',
            },
            { do: 'Check one firm’s books', see: 'At $50, q = 6.25. Revenue = 312.50. Cost = 100 + 4(6.25)² = 256.25. Profit is $56.25 a firm. Everyone in the market earns it.' },
            {
              do: 'Watch what profit does',
              ask: 'These firms earn a profit, and anyone can enter. What happens?',
              replies: ['Firms leave the market', 'New firms enter, shifting supply right and cutting the price', 'Nothing changes'],
              right: 1,
              why: 'Profit invites entry. More firms means more supply at each price, so the price falls until entry stops paying.',
            },
            {
              do: 'Find the long run',
              ask: 'Entry stops when profit is zero. What is the market price then?',
              replies: ['$40, the minimum ATC', '$50, where it started', '$30'],
              right: 0,
              why: 'Zero profit means price equals ATC, and each firm also sets price equal to MC, so both hold only at the minimum ATC, $40. Demand then gives Q = 600, so 120 firms of 5.',
            },
          ],
          record: 'In your own words: why does free entry push the price down to the minimum average cost?',
          after: 'That is the long run of a competitive market. Price equals the lowest cost anyone can produce at. Profit is zero.',
        },
      },
      { say: 'Short run versus long run is whether firms can enter and capital can change. Profit above zero brings entry; a loss brings exit.' },
      { say: 'In the long run a competitive market ends at p = MC = min ATC, with zero profit. Each firm sits at its efficient scale: the best deal buyers can get.' },
      {
        solve: {
          title: 'The long-run price',
          prompt: 'Every firm has C(q) = 50 + 2q², so MC = 4q and ATC = 50/q + 2q. With free entry, what is the long-run price? Find where MC equals ATC.',
          answer: 20,
          unit: 'dollars',
          hints: [
            'Set 4q = 50/q + 2q, so 2q = 50/q and q² = 25.',
            'q = 5. Price = MC = 4 × 5.',
          ],
          solution: '4q = 50/q + 2q gives 2q² = 50, so q = 5. ATC(5) = 10 + 10 = 20 and MC(5) = 20. Price = $20. At that price profit is 20(5) − (50 + 50) = 0.',
          after: 'Twenty dollars. It is also what the profit of 22 in the last problem told you: at $24 above cost, firms enter.',
        },
      },
      {
        check: {
          ask: 'A firm’s marginal cost is $12 and its average total cost is $15 at its current output. What is happening to ATC if it makes one more unit?',
          replies: ['It rises', 'It stays at $15', 'It falls', 'It cannot be known'],
          right: 2,
          why: 'The next unit costs $12, below the $15 average, so it pulls the average down. When MC is below ATC, ATC falls; above, it rises.',
        },
      },
      { say: 'One more idea. If doubling every input more than doubles output, cost per unit falls with size: economies of scale. Scale can leave room for one firm.' },
      {
        note: {
          prompt: 'In your own words: how a competitive firm decides its output, and what happens to profits in the long run.',
          example: 'It makes units until price equals marginal cost. If that earns profit, new firms enter and push the price down until profit is zero at the minimum of average cost.',
        },
      },
      { say: 'Next, what changes when a firm is not a price taker: the monopolist, and a few firms who watch each other.' },
    ],
    recap: [
      'A production function with diminishing returns gives a cost function. Marginal cost is dC/dq and ATC is C ÷ q.',
      'MC crosses ATC at the minimum of ATC.',
      'A competitive firm maximizes profit where p = MC, so its supply curve is its MC curve. It stays open if price covers average variable cost.',
      'Free entry drives the long-run price to min ATC and profit to zero.',
    ],
    words: [
      { term: 'production function', means: 'the output a firm can make from given inputs, like q = 2√L' },
      { term: 'diminishing returns', means: 'each added unit of an input adds less output than the last' },
      { term: 'marginal cost', means: 'the derivative of cost: the extra cost of one more unit' },
      { term: 'average total cost', means: 'total cost divided by output' },
      { term: 'shutdown rule', means: 'stay open in the short run if price covers average variable cost' },
      { term: 'efficient scale', means: 'the output where average total cost is lowest' },
      { term: 'economies of scale', means: 'average cost falls as the firm gets larger' },
    ],
    homework: {
      deed: 'Find the fixed and marginal cost of a real small business',
      how: 'Choose a business you know: a food truck, a campus club, a freelance gig. List its fixed costs per month and its cost to make one more unit. Write C(q) = F + c·q and ask whether marginal cost rises. Compute ATC at two different volumes and say which is the better scale. Then write why no new rival can or cannot enter easily.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'econ201-3',
    title: 'Monopoly, oligopoly and pricing',
    minutes: 14,
    goals: [
      'Derive marginal revenue and solve a monopolist’s price and output',
      'Measure the monopoly’s deadweight loss and explain third-degree price discrimination',
      'Solve a two-firm Cournot game and say why collusion is hard to hold',
    ],
    steps: [
      {
        say: 'A price taker has no choice about price. A monopolist’s own output moves the price, and marginal revenue takes calculus.',
        board: {
          title: 'ECON 201 · Lesson 3: Market power',
          lines: [
            'Monopoly: marginal revenue below price',
            'Deadweight loss',
            'Price discrimination',
            'Oligopoly: Cournot, and why cartels crack',
          ],
        },
      },
      {
        say: 'Say demand is P = 100 − 2Q. Revenue is price times quantity. Differentiate, and notice the slope doubles.',
        board: {
          title: 'Marginal revenue',
          lines: [
            'P = 100 − 2Q',
            'TR = P·Q = 100Q − 2Q²',
            'MR = dTR/dQ = 100 − 4Q',
            'MR has twice the slope of demand, so it lies below it.',
          ],
        },
      },
      { say: 'Why below? To sell one more unit she must cut the price on every unit she was already selling. MR is the new unit’s price minus that loss.' },
      {
        say: 'Now set MR equal to MC. Take a constant MC of $20. Then read the price from demand, not from MC. Compare with competition.',
        board: {
          title: 'Monopoly vs. competition',
          lines: [
            'MR = MC:  100 − 4Q = 20,  Q = 20',
            'Price from demand: P = 100 − 40 = $60',
            'Profit = (60 − 20) × 20 = $800',
            'Competition: P = MC = 20, Q = 40',
            'Deadweight loss = ½(20)(40) = $400',
          ],
        },
      },
      {
        lab: {
          title: 'The monopolist’s menu',
          at: 0,
          intro: 'Come to the demonstration table. I have three cards, each a quantity she might pick. Test them against marginal cost, which is $20.',
          steps: [
            { do: 'Read the demand card', see: 'P = 100 − 2Q. At Q = 10 the price is $80. At Q = 20, $60. At Q = 30, $40. Marginal cost is flat at $20 a unit.' },
            {
              do: 'Try Q = 10',
              ask: 'MR = 100 − 4(10) = 60, and MC is 20. Should she make more or fewer?',
              replies: ['More: the next unit adds more than it costs', 'Fewer', 'This is the best quantity'],
              right: 0,
              why: 'The next unit brings $60 of extra revenue for $20 of extra cost, so she gains $40 by making it. Keep going.',
            },
            {
              do: 'Try Q = 30',
              ask: 'MR = 100 − 4(30) = −20. Should she make more or fewer?',
              replies: ['More', 'Fewer: the last unit loses money', 'Stay at 30'],
              right: 1,
              why: 'Revenue falls when she sells more here, since the price cut costs more than the new unit brings. Add the $20 cost and she should cut back.',
            },
            { do: 'Try Q = 20', see: 'MR = 100 − 80 = 20 = MC. No gain from changing. Price is $60. Profit is (60 − 20) × 20 = $800. This is the monopolist’s best quantity.' },
            {
              do: 'Compare competition',
              ask: 'If many firms competed, price would equal MC. What price and quantity would result?',
              replies: ['$20 and 40 units', '$60 and 20 units', '$40 and 30 units'],
              right: 0,
              why: 'Competition sets P = MC = 20, and demand gives 100 − 2Q = 20, so Q = 40. The monopolist sells half as much, at three times the price.',
            },
          ],
          record: 'In your own words: why is the monopolist’s price above marginal cost?',
          after: 'The gap between 60 and 20 is her markup. The units she refuses to sell are worth more to buyers than they cost to make.',
        },
      },
      { say: 'Her markup ties to elasticity: the Lerner index, (P − MC) ÷ P, equals 1 ÷ |ε|. Here it is 40 ÷ 60 = 2/3. Elasticity at Q = 20 is 0.5 × 60 ÷ 20 = 1.5.' },
      { say: 'And 1 ÷ 1.5 = 2/3, so it checks. Also, she never prices where demand is inelastic: MR would be negative there. She picks the elastic part.' },
      {
        solve: {
          title: 'The monopolist’s profit',
          prompt: 'Demand is P = 120 − 3Q and marginal cost is a constant $30. A monopolist sets MR = MC. What is her profit, in dollars?',
          answer: 675,
          unit: 'dollars',
          hints: [
            'TR = 120Q − 3Q², so MR = 120 − 6Q. Set it equal to 30.',
            'Q = 15, P = 120 − 45 = 75. Profit = (75 − 30) × 15.',
          ],
          solution: 'MR = 120 − 6Q = 30, so Q = 15. Price = 120 − 3(15) = $75. Profit = (75 − 30) × 15 = 45 × 15 = $675.',
          after: 'Six hundred seventy-five. Now count what the market loses.',
        },
      },
      {
        solve: {
          title: 'The deadweight loss',
          prompt: 'Same market: P = 120 − 3Q, MC = $30, and the monopolist sells 15 at $75. Competition would set P = MC. What is the monopoly’s deadweight loss? Use ½ × base × height.',
          answer: 337.5,
          unit: 'dollars',
          hints: [
            'Competition: 120 − 3Q = 30, so Q = 30. The lost quantity is 30 − 15 = 15.',
            'Height is the markup, 75 − 30 = 45. Half of 15 × 45.',
          ],
          solution: 'Competitive Q: 120 − 3Q = 30, so Q = 30. Lost quantity = 30 − 15 = 15. Height = 75 − 30 = 45. DWL = ½ × 15 × 45 = $337.50.',
          after: 'About $337.50 of gains that nobody gets. That is why governments regulate monopolies.',
        },
      },
      { pause: PAUSE },
      {
        say: 'A monopolist can do better by splitting customers. Charging different groups different prices for the same good is third-degree price discrimination.',
        board: {
          title: 'Price discrimination',
          lines: [
            'Rule: P = MC ÷ (1 − 1/|ε|) in each group',
            'Students |ε| = 3, adults |ε| = 1.5, MC = $4',
            'Students: 4 ÷ (1 − 1/3) = $6',
            'Adults: 4 ÷ (1 − 1/1.5) = $12',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the discriminating seller charge adults more than students in this example?',
          replies: ['Adults have less elastic demand, so a higher markup earns more', 'Adults cost more to serve', 'Students are more elastic, so they get the higher price', 'It is required by law'],
          right: 0,
          why: 'Adults respond less to price (1.5 against 3), so raising their price loses fewer sales. The group with less elastic demand pays more. The cost to serve is the same, $4.',
        },
      },
      { say: 'Now a few firms: oligopoly. Each firm’s best output depends on what the others make. In the Cournot model they pick quantities at once.' },
      {
        say: 'Two firms, same cost, market price P = 100 − Q where Q is the total. Each takes the other’s output as given and maximizes its own profit.',
        board: {
          title: 'Cournot duopoly',
          lines: [
            'P = 100 − (q1 + q2), MC = 10 each',
            'π1 = (90 − q1 − q2)·q1; set d/dq1 = 0',
            '90 − 2q1 − q2 = 0,  so  q1 = (90 − q2) ÷ 2',
            'Symmetric: q = 30 each. Q = 60, P = 40, π = $900 each',
          ],
        },
      },
      { say: 'Compare. A monopoly here would make 45 at $55. Perfect competition would make 90 at $10. Two firms land between: 60 at $40. More firms, lower price.' },
      {
        solve: {
          title: 'A Cournot duopoly',
          prompt: 'Two identical firms face P = 60 − Q, where Q = q1 + q2. Each has marginal cost $6. Each picks output taking the other’s as given. What is the market price?',
          answer: 24,
          unit: 'dollars',
          hints: [
            'Firm 1: π = (54 − q1 − q2)q1. Derivative: 54 − 2q1 − q2 = 0.',
            'By symmetry q1 = q2 = q, so 54 = 3q and q = 18. Then P = 60 − 36.',
          ],
          solution: 'Firm 1’s best reply: 54 − 2q1 − q2 = 0. Symmetric: q = 18 each, Q = 36, P = 60 − 36 = $24. Each earns (24 − 6) × 18 = $324.',
          after: 'Twenty-four dollars. Monopoly would charge 33; competition, 6.',
        },
      },
      {
        check: {
          ask: 'A third identical firm joins the Cournot market. What happens to the market price?',
          replies: ['It rises', 'It falls', 'It stays the same', 'It doubles'],
          right: 1,
          why: 'Each firm’s share of the market shrinks, but total output rises. More competitors push the price toward marginal cost. In the limit of many firms, it equals marginal cost.',
        },
      },
      {
        say: 'Two firms could do better by agreeing to hold output down and share a monopoly’s profit. But each is tempted to cheat. Payoffs show why.',
        board: {
          title: 'The cartel’s dilemma (profit, in $ millions)',
          lines: [
            'Each firm: keep price HIGH or cut to LOW',
            'Both HIGH: 10 each',
            'One LOW, one HIGH: 15 for the cutter, 2 for the other',
            'Both LOW: 5 each',
            'Whatever the other does, LOW pays more. So both go LOW.',
          ],
        },
      },
      { say: 'Price-fixing is illegal in the U.S. under the Sherman Act. And as you see, such deals tend to crack anyway, since each member gains by cheating.' },
      {
        explain: {
          ask: 'Explain in your own words why a monopolist produces less than a competitive industry and charges more.',
          look: ['marginal revenue', 'price', 'marginal cost', 'quantity', 'demand'],
          model: 'The monopolist faces the whole demand curve, so selling more means cutting the price on every unit. Her marginal revenue is below the price. She stops where MR equals MC, so she sells less at a higher price.',
        },
      },
      { say: 'Now you have the tools to compare market structures with numbers. Next, a standard for judging them: efficiency.' },
    ],
    recap: [
      'For linear demand P = a − bQ, MR = a − 2bQ. A monopolist sets MR = MC and charges the price demand allows at that Q.',
      'The monopoly’s deadweight loss is the triangle between demand and MC over the units she does not sell.',
      'Third-degree price discrimination charges more to the group with less elastic demand.',
      'In Cournot each firm’s output depends on the other’s; more firms push price toward MC. Cartels crack because each member gains by cheating.',
    ],
    words: [
      { term: 'marginal revenue', means: 'the extra revenue from selling one more unit; the derivative of total revenue' },
      { term: 'markup', means: 'the amount price exceeds marginal cost' },
      { term: 'Lerner index', means: '(P − MC) ÷ P, a measure of market power that equals 1 over the elasticity' },
      { term: 'price discrimination', means: 'charging different prices to different customers for the same good' },
      { term: 'oligopoly', means: 'a market with a few firms, each aware of the others' },
      { term: 'Cournot model', means: 'firms choose quantities at once, each taking the others’ as given' },
      { term: 'collusion', means: 'rivals agreeing to restrict output or fix prices' },
    ],
    homework: {
      deed: 'Find a real market with few sellers and describe its power',
      how: 'Pick a market near you with one or a few sellers: your internet provider, a campus bookstore, airlines on a route. Write who the sellers are and what blocks new ones. Guess whether demand for it is elastic or inelastic and what that suggests for the markup. If you can find two prices charged to different groups (student, senior, early bird), write what the seller is doing.',
      link: 'https://mru.org/courses/principles-economics-microeconomics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'econ201-4',
    title: 'Efficiency, welfare and general equilibrium',
    minutes: 14,
    goals: [
      'Compute consumer surplus, producer surplus and the deadweight loss of a tax',
      'Say what Pareto efficiency means, and what it does not mean',
      'Find the prices that clear a simple two-person, two-good exchange economy',
    ],
    steps: [
      {
        say: 'We have compared markets by price and quantity. Today, a better scorecard: who gains, who loses, and whether any gain is wasted.',
        board: {
          title: 'ECON 201 · Lesson 4: Welfare',
          lines: [
            'Consumer and producer surplus',
            'Deadweight loss of a tax',
            'Pareto efficiency',
            'General equilibrium: all markets at once',
          ],
        },
      },
      {
        say: 'Consumer surplus is what buyers would pay minus what they do pay. Producer surplus is what sellers get minus their cost. They are triangles.',
        board: {
          title: 'The market: Qd = 100 − P, Qs = P',
          lines: [
            'Equilibrium: 100 − P = P,  P = 50,  Q = 50',
            'CS = ½ × 50 × 50 = 1,250',
            'PS = ½ × 50 × 50 = 1,250',
            'Total surplus = 2,500',
          ],
        },
      },
      { say: 'Why is this answer special? It trades every unit worth more to a buyer than it costs, and no others. A 51st unit costs 51 but is worth 49.' },
      {
        say: 'Now a $20 tax on sellers. Buyers pay Pb and sellers keep Pb − 20. The market clears where demand at Pb equals supply at Pb − 20.',
        board: {
          title: 'A $20 tax on sellers',
          lines: [
            '100 − Pb = Pb − 20  →  Pb = 60, Ps = 40, Q = 40',
            'CS = ½ × 40 × 40 = 800',
            'PS = ½ × 40 × 40 = 800',
            'Tax revenue = 20 × 40 = 800',
          ],
        },
      },
      {
        lab: {
          title: 'Triangles and the lost one',
          at: 1,
          intro: 'Come to the board. Lena has the market and the tax drawn to scale, with a triangle shaded for each surplus. Count each one.',
          steps: [
            { do: 'Read the market without the tax', see: 'Demand P = 100 − Q and supply P = Q cross at (50, 50). Consumer surplus is the triangle above $50 under demand: ½ × 50 × 50 = 1,250. Producers get 1,250 too.' },
            {
              do: 'Add the $20 tax',
              ask: 'Buyers now pay $60 and 40 units are traded. By how much did consumer surplus fall?',
              replies: ['$450', '$1,250', '$50'],
              right: 0,
              why: 'The new triangle is ½ × 40 × 40 = 800. It was 1,250, so it fell by 450. Producers also fall from 1,250 to 800.',
            },
            { do: 'Count the tax revenue', see: 'The government collects $20 on each of 40 units: $800. The tax is moved from buyers and sellers to the government, so it is not lost, only moved.' },
            {
              do: 'Add everything back up',
              ask: 'Before: 2,500. After: CS 800 + PS 800 + tax 800 = 2,400. How much surplus vanished?',
              replies: ['$100', '$450', '$800'],
              right: 0,
              why: '2,500 − 2,400 = 100. That is the deadweight loss: gains from trades that no longer happen. The tax drove 10 units out of the market.',
            },
            { do: 'Find the lost triangle on the graph', see: 'Its base is the tax, $20. Its height is the 10 units that stopped trading. ½ × 20 × 10 = $100. It matches the arithmetic.' },
          ],
          record: 'In your own words: why is a deadweight loss not money that went to anyone?',
          after: 'Revenue moves from one pocket to another. Deadweight loss is the part that goes to no pocket at all.',
        },
      },
      { say: 'So a quick formula: DWL = ½ × tax × the drop in quantity. With t = $20 the drop is 10 and DWL is 100.' },
      { say: 'Double the tax to $40 and Q falls to 30, a drop of 20. DWL = ½ × 40 × 20 = 400. Double the tax, quadruple the loss.' },
      {
        solve: {
          title: 'The cost of a tax',
          prompt: 'Demand is Qd = 120 − 2P and supply is Qs = P. A $9 tax is put on sellers, so buyers pay Pb and sellers keep Pb − 9. What is the deadweight loss, in dollars?',
          answer: 27,
          unit: 'dollars',
          hints: [
            'Before: 120 − 2P = P, so Q = 40. After: 120 − 2Pb = Pb − 9, so Pb = 43 and Q = 34.',
            'The quantity drop is 40 − 34 = 6. DWL = ½ × 9 × 6.',
          ],
          solution: 'No tax: 120 = 3P, so P = 40 and Q = 40. With the tax: 120 − 2Pb = Pb − 9, so 129 = 3Pb, Pb = 43, Q = 34. Drop = 6. DWL = ½ × 9 × 6 = $27.',
          after: 'Twenty-seven. A tax this size raised 9 × 34 = $306 but destroyed 27 more.',
        },
      },
      {
        check: {
          ask: 'The government taxes two goods at the same rate. Demand for one is very elastic; for the other, inelastic. Which tax causes more deadweight loss?',
          replies: ['The inelastic one', 'The elastic one: more quantity disappears', 'Both the same', 'Neither'],
          right: 1,
          why: 'DWL depends on the drop in quantity. Elastic buyers cut back more when the price rises, so more trades vanish. If efficiency is the only goal, tax inelastic goods.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Another meaning of efficient. An outcome is Pareto efficient if no one can be made better off without making someone worse off. It is a low bar.',
        board: {
          title: 'Pareto efficiency',
          lines: [
            'Pareto improvement: someone gains, nobody loses',
            'Pareto efficient: no such improvement is left',
            'One person owning everything can be efficient.',
            'Efficiency is not fairness.',
          ],
        },
      },
      {
        check: {
          ask: 'A change makes Ann much better off and makes Bob slightly worse off. Is it a Pareto improvement?',
          replies: ['Yes, since the gain is bigger than the loss', 'No, since Bob is worse off', 'Yes, if Ann could in theory repay Bob', 'Only if Ann pays tax'],
          right: 1,
          why: 'A Pareto improvement requires that no one be worse off. Big gains for Ann do not make up for Bob’s loss unless he is compensated, and then it is a different outcome.',
        },
      },
      {
        say: 'Now two people and two goods, with no producers. Ann has 8 apples and 2 nuts. Bob has 2 apples and 8 nuts. Both like apples and nuts equally: U = x·y.',
        board: {
          title: 'An exchange economy',
          lines: [
            'Ann: (8 apples, 2 nuts), U = 16.  Bob: (2, 8), U = 16.',
            'Total: 10 apples, 10 nuts',
            'Prices px = py = 1: each is worth $10',
            'Each demands x = y = 5, as in lesson 1',
            'After trading: each has (5, 5), U = 25',
          ],
        },
      },
      { say: 'Both are better off, 16 to 25, and no one was forced. The markets clear: 5 + 5 = 10 apples demanded, 10 supplied. Every market balances at once.' },
      {
        solve: {
          title: 'Ann’s demand',
          prompt: 'Ann has (9 apples, 3 nuts) and Bob has (3, 9). Both have U = x·y. Prices are px = py = 1. Use x = m ÷ (2px), where m is the value of Ann’s endowment. How many apples does Ann demand?',
          answer: 6,
          unit: 'apples',
          hints: [
            'Ann’s income m = 9(1) + 3(1) = 12.',
            'x = 12 ÷ (2 × 1).',
          ],
          solution: 'Ann’s wealth: 9 × 1 + 3 × 1 = 12. Her demand: x = 12 ÷ (2 × 1) = 6 apples (and 6 nuts). Bob’s wealth is also 12, so he demands 6 apples: 6 + 6 = 12 = the total supply. Prices clear.',
          after: 'Six. Ann moves from utility 27 to 36. Total apples demanded, 12, equals the supply: that is an equilibrium.',
        },
      },
      {
        say: 'General equilibrium: every market clears at once, with prices set so demand matches supply everywhere. Only relative prices matter.',
        board: {
          title: 'Two welfare theorems',
          lines: [
            'First: a competitive equilibrium is Pareto efficient.',
            'It needs: no externalities, no market power, full information',
            'Second: any efficient outcome can be reached by competition',
            'if you first redistribute the starting endowments.',
          ],
        },
      },
      { say: 'That list is the market failures: monopoly, pollution that hits bystanders, public goods nobody buys, hidden information. ECON 303 takes them on.' },
      { say: 'The second theorem separates two questions. Efficiency is the size of the pie. Fairness is the slices, a question for voters, not only economists.' },
      {
        explain: {
          ask: 'Explain in your own words why a tax creates a deadweight loss even though the government collects the money.',
          look: ['trades', 'quantity', 'surplus', 'revenue', 'lost'],
          model: 'The tax raises the price buyers pay and cuts what sellers keep, so some trades that benefit both sides no longer happen. The government gets revenue from trades that do happen, but the surplus from the lost trades goes to nobody.',
        },
      },
      { say: 'That is the toolkit: choice, cost, market power and welfare. The advanced classes add uncertainty, strategy and data to the same logic.' },
    ],
    recap: [
      'Consumer surplus is willingness to pay minus price; producer surplus is price minus cost. A competitive equilibrium maximizes their sum.',
      'A tax moves some surplus to the government and destroys the rest: DWL = ½ × t × the drop in quantity. It grows with elasticity.',
      'Pareto efficient means no one can gain without someone losing. It says nothing about fairness.',
      'In general equilibrium all markets clear together, and the first welfare theorem says that, absent market failures, the result is efficient.',
    ],
    words: [
      { term: 'consumer surplus', means: 'the gap between what buyers would pay and what they pay' },
      { term: 'producer surplus', means: 'the gap between the price sellers get and their cost' },
      { term: 'deadweight loss', means: 'surplus that disappears when beneficial trades do not happen' },
      { term: 'Pareto efficient', means: 'no one can be made better off without making someone worse off' },
      { term: 'general equilibrium', means: 'all markets clearing at the same time' },
      { term: 'endowment', means: 'what each person owns before trade' },
      { term: 'welfare theorems', means: 'results linking competitive equilibrium to efficiency' },
    ],
    homework: {
      deed: 'Shade the deadweight loss of a real tax on paper',
      how: 'Pick a real tax on a good: a soda tax, a gas tax, a tariff. Draw its market with a supply and a demand line, mark the price buyers pay and the price sellers keep, and shade the revenue rectangle and the deadweight loss triangle. Guess which is bigger. Write which side bears more and how elasticity decides it. Then name one real market failure and the policy that tries to fix it.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },
];

export const EXAM = [
  {
    ask: 'A consumer has U = x·y, income $100, px = $5 and py = $10. Which affordable bundle gives her the most utility?',
    replies: ['(10, 5)', '(20, 0)', '(5, 7.5)', '(8, 6)'],
    right: 0,
    why: 'x = m ÷ (2px) = 10 and y = m ÷ (2py) = 5, utility 50. The others cost $100 too but give 0, 37.5 and 48.',
  },
  {
    ask: 'At her bundle MRS = 3: she would give up 3 units of y for one more x. The price ratio px ÷ py is 1. What should she do?',
    replies: ['Buy more y and less x', 'Stay put', 'Buy more x and less y', 'Spend less in total'],
    right: 2,
    why: 'She values x at 3 y but the market sells it for 1 y. She keeps trading toward x until her MRS falls to 1. She is at the best point only when MRS equals the price ratio.',
  },
  {
    ask: 'A firm’s cost is C(q) = 200 + 2q². At what output is its average total cost lowest?',
    replies: ['q = 5', 'q = 10', 'q = 20', 'q = 40'],
    right: 1,
    why: 'MC = 4q and ATC = 200/q + 2q. Setting them equal: 2q = 200/q, so q² = 100 and q = 10. There ATC = 20 + 20 = 40 = MC.',
  },
  {
    ask: 'A price-taking firm has C(q) = 50 + 2q², so MC = 4q. The price is $32. How much does it produce?',
    replies: ['q = 4', 'q = 6', 'q = 16', 'q = 8'],
    right: 3,
    why: 'It sets p = MC: 32 = 4q, so q = 8. Fixed cost does not affect the choice. The q = 16 slip comes from using 2q as marginal cost.',
  },
  {
    ask: 'Every firm in a free-entry market has C(q) = 18 + 2q². What is the long-run price?',
    replies: ['$6', '$12', '$18', '$24'],
    right: 1,
    why: 'Long-run price equals the minimum ATC. ATC = 18/q + 2q is lowest where 2q = 18/q, so q = 3, and ATC = 6 + 6 = $12. Profit is then zero.',
  },
  {
    ask: 'A monopolist faces P = 80 − 2Q with constant marginal cost $20. What price does she charge?',
    replies: ['$20', '$35', '$50', '$65'],
    right: 2,
    why: 'MR = 80 − 4Q = 20, so Q = 15. The price comes from demand: P = 80 − 2(15) = $50. Marginal cost is $20, so she marks up by $30.',
  },
  {
    ask: 'A seller has MC = $6. Group A has elasticity −4 and group B has elasticity −2. Using P = MC ÷ (1 − 1/|ε|), what does group B pay?',
    replies: ['$6', '$8', '$10', '$12'],
    right: 3,
    why: 'B: 6 ÷ (1 − 1/2) = $12. A pays 6 ÷ (1 − 1/4) = $8. The group with less elastic demand pays more.',
  },
  {
    ask: 'Two identical firms face P = 80 − Q, with marginal cost $8 each, and pick quantities at the same time (Cournot). What is the market price?',
    replies: ['$32', '$8', '$44', '$24'],
    right: 0,
    why: 'Each best reply is q = (72 − other) ÷ 2, so q = 24 each and Q = 48. Price = 80 − 48 = $32. A monopoly would charge 44, competition 8.',
  },
  {
    ask: 'Demand is Qd = 100 − P and supply is Qs = P. A $10 tax is put on sellers. What is the deadweight loss?',
    replies: ['$50', '$10', '$25', '$250'],
    right: 2,
    why: 'Before: Q = 50. After: 100 − Pb = Pb − 10, so Pb = 55 and Q = 45. DWL = ½ × tax × drop in quantity = ½ × 10 × 5 = $25.',
  },
  {
    ask: 'A change in the economy makes Ann better off and leaves Bob exactly as well off as before. Is it a Pareto improvement?',
    replies: ['Yes: Ann gains and Bob loses nothing', 'No: Bob did not gain too', 'No: both must gain', 'Yes, but only if Bob pays Ann'],
    right: 0,
    why: 'A Pareto improvement makes at least one person better off and no one worse off. Bob need not gain. If Ann gained at Bob’s expense, it would not qualify.',
  },
];
