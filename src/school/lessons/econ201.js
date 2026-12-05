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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'econ201-5',
    title: 'Harder consumer problems: other tastes',
    minutes: 14,
    goals: [
      'Solve a choice problem for Cobb-Douglas, complement and substitute tastes',
      'Pick the right method for each taste instead of forcing one formula',
      'Check every answer against the budget before you trust it',
    ],
    steps: [
      {
        say: 'Welcome back. This unit is practice. Lesson 1 gave you one taste, U = x·y. Today you meet three more, and you learn to check your own answers.',
        board: {
          title: 'ECON 201 · Lesson 5: Other tastes',
          lines: [
            'Cobb-Douglas: a fixed share of income on each good',
            'Complements: bought in a fixed ratio',
            'Substitutes: usually a corner choice',
            'Always finish with a budget check',
          ],
        },
      },
      { say: 'In lesson 1 she spent half her income on each good. Real people differ. A student may spend a quarter of her money on coffee and the rest elsewhere.' },
      {
        say: 'Start with the general Cobb-Douglas taste. The exponent a is the share of income she puts on x. Set MRS equal to the price ratio and use the budget.',
        board: {
          title: 'Cobb-Douglas: U = x^a · y^(1−a)',
          lines: [
            'MRS = [a ÷ (1 − a)] · (y ÷ x)',
            'Set MRS = px ÷ py and use px·x + py·y = m',
            'x = a·m ÷ px      y = (1 − a)·m ÷ py',
            'She spends share a of income on x, whatever the prices.',
            'a = ½ is the U = x·y of lesson 1.',
          ],
        },
      },
      { say: 'Try a = 0.25, income 200, px = 5, py = 10. Then x = 0.25 × 200 ÷ 5 = 10 and y = 0.75 × 200 ÷ 10 = 15. Spending is 50 + 150 = 200. The budget checks.' },
      { say: 'That check is your first habit. Multiply each price by its quantity and add. If the total is not her income, something is wrong.' },
      {
        say: 'Now complements: things used together, like left and right shoes. Extra left shoes are useless, so she buys them in a fixed ratio. Reason it out.',
        board: {
          title: 'Perfect complements: U = min(x, y)',
          lines: [
            'A pair needs one left and one right shoe.',
            'So she buys x = y and spends it all.',
            'px·x + py·x = m   →   x = m ÷ (px + py)',
            'px = 2, py = 1, m = 90:  x = y = 30',
            'No tangency: the indifference curves have a corner.',
          ],
        },
      },
      { say: 'Calculus fails at a corner: there is no slope to set equal to anything. For complements, skip the derivative. Buy in the ratio and spend everything.' },
      {
        say: 'Last, substitutes: goods that do the same job, like two brands of cola. Compare how much she values a unit with what the market charges for it.',
        board: {
          title: 'Perfect substitutes: U = 2x + y',
          lines: [
            'MUx = 2, MUy = 1, so MRS = 2 at every bundle.',
            'MRS > px ÷ py: buy only x.   MRS < px ÷ py: buy only y.',
            'px = 3, py = 1, m = 60: the ratio 3 is above 2, so buy all y.',
            'y = 60 ÷ 1 = 60.  Utility = 60.',
            'Bang per dollar: MUx ÷ px = 2/3, MUy ÷ py = 1.',
          ],
        },
      },
      { say: 'The same rule in words: put each dollar where it buys the most utility. Only when two goods tie on utility per dollar does she buy both.' },
      {
        lab: {
          title: 'Three shoppers, one budget',
          at: 0,
          intro: 'Come to the demonstration table. Three shoppers stand here, each with $60 and a different taste. Predict what each one buys.',
          steps: [
            { do: 'Meet the shoe shopper', see: 'She wears only matched pairs, so U = min(x, y). Left shoes cost $2 each and right shoes cost $1 each. Her $60 sits on the table.' },
            {
              do: 'Predict her pairs',
              ask: 'How many pairs does she buy with $60?',
              replies: ['20 pairs', '30 pairs', '60 pairs'],
              right: 0,
              why: 'A pair costs 2 + 1 = $3, so 60 ÷ 3 = 20. Thirty would spend only on the cheaper shoe, and 60 would ignore the left one’s price.',
            },
            { do: 'Meet the cola shopper', see: 'He thinks two brands taste the same: U = x + y. Brand x costs $3 a bottle and brand y costs $2.' },
            {
              do: 'Predict his basket',
              ask: 'With $60, what does he buy?',
              replies: ['20 of brand x', '30 of brand y', '10 of each'],
              right: 1,
              why: 'The brands are equal to him, so he buys the cheaper one: 60 ÷ 2 = 30 of y. A corner choice, with no tangency anywhere.',
            },
            {
              do: 'Meet the third shopper',
              ask: 'She spends 40% of income on x, always (U = x^0.4 · y^0.6). How much does she spend on x with $60?',
              replies: ['$24', '$40', '$6'],
              right: 0,
              why: 'Share a = 0.4, so she spends 0.4 × 60 = $24 on x and $36 on y. The share holds at any prices. Prices change only how many units that money buys.',
            },
          ],
          record: 'In your own words: how do you decide whether to use calculus or plain reasoning?',
          after: 'Each shopper spent exactly $60. What differed was the shape of the taste, and so the shape of what she demands.',
        },
      },
      { say: 'Each taste shapes demand. Cobb-Douglas gives a smooth curve, x = a·m ÷ px. Complements fall with either price. Substitutes jump between goods.' },
      {
        say: 'Here is how to choose a method, and the slips that cost points on exams. Read the taste first, because the taste tells you which tool fits.',
        board: {
          title: 'Choosing a method',
          lines: [
            'Smooth, wants both goods: tangency, MRS = px ÷ py',
            'Fixed ratio: buy in the ratio and spend it all',
            'Interchangeable: compare utility per dollar, buy one',
            'Slips: MRS upside down, tangency at a corner',
            'Last step every time: does the bundle cost exactly m?',
          ],
        },
      },
      {
        check: {
          ask: 'U = min(x, y), px = $4, py = $1 and income $50. How many units of x does she buy?',
          replies: ['10', '12.5', '25', '50'],
          right: 0,
          why: 'x = y = 50 ÷ (4 + 1) = 10. Check: 4(10) + 1(10) = 50. Twelve and a half spends all of it on x, forgetting that she needs y too.',
        },
      },
      {
        check: {
          ask: 'A student finds x = 40 and y = 30 with px = $3, py = $2 and income $150. What does the budget check say?',
          replies: ['It passes, since the quantities are whole numbers', 'It fails: she would spend $180, over her income', 'It fails: she would spend $120, under her income', 'It passes, since 40 + 30 = 70'],
          right: 1,
          why: '3(40) + 2(30) = 120 + 60 = 180, which is more than 150. The bundle is not affordable, so the algebra has a mistake somewhere. Find it before moving on.',
        },
      },
      {
        check: {
          ask: 'At her bundle MUx = 6 and MUy = 2, with px = $2 and py = $1. What should she do?',
          replies: ['Buy more y and less x', 'Buy more x and less y', 'Stay: she is at the best point', 'Spend less in total'],
          right: 1,
          why: 'MRS = 6 ÷ 2 = 3, above the price ratio of 2. She values x at 3 units of y but the market sells it for 2, so she shifts toward x.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Cobb-Douglas demand',
          prompt: 'U = x^0.3 · y^0.7. Income is $400, px = $5 and py = $8. Use y = (1 − a)·m ÷ py. How many units of y does she buy?',
          answer: 35,
          unit: 'units of y',
          hints: [
            'The exponent on y is 0.7, so she spends 0.7 of her income on y.',
            'Spending on y is 0.7 × 400 = 280. Divide by the price of y.',
          ],
          solution: 'Share on y = 0.7, so spending = 0.7 × 400 = $280. y = 280 ÷ 8 = 35. Check: x = 0.3 × 400 ÷ 5 = 24, and 5(24) + 8(35) = 120 + 280 = 400 ✓.',
          after: 'Thirty-five. And the check closed at exactly $400.',
        },
      },
      {
        solve: {
          title: 'Buying in a fixed ratio',
          prompt: 'A café buys cups at $0.40 and lids at $0.10, one lid for every cup. With a $100 budget, how many cups can it buy?',
          answer: 200,
          unit: 'cups',
          hints: [
            'One cup with its lid costs $0.40 + $0.10.',
            'Divide the budget by the cost of one cup-and-lid set.',
          ],
          solution: 'One set costs 0.40 + 0.10 = $0.50. 100 ÷ 0.50 = 200 sets, so 200 cups and 200 lids. Check: 0.40(200) + 0.10(200) = 80 + 20 = 100 ✓.',
          after: 'Two hundred. That is the shoes problem in a real business: buy things in the ratio you use them.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name one thing you buy that is a complement, one that is a substitute, and how you would spot each.',
          example: 'A phone and its charger are complements: one is useless without the other. Two streaming services are substitutes if I would just pick the cheaper.',
        },
      },
      { say: 'Next the same kind of practice for the firm: cost tables with real numbers, and the decision to produce or to shut the doors for now.' },
    ],
    recap: [
      'For U = x^a · y^(1−a) she spends share a of income on x: x = a·m ÷ px. The share does not change with prices.',
      'Complements are bought in a fixed ratio: x = m ÷ (px + py) for U = min(x, y). Substitutes are a corner choice, by utility per dollar.',
      'Pick the method from the taste: tangency for smooth tastes, reasoning at a corner.',
      'Always check that the bundle costs exactly her income.',
    ],
    words: [
      { term: 'Cobb-Douglas', means: 'a taste of the form x^a · y^(1−a), where a is the share of income spent on x' },
      { term: 'perfect complements', means: 'goods used together in a fixed ratio, like left and right shoes' },
      { term: 'perfect substitutes', means: 'goods that do the same job, so only the cheaper one is bought' },
      { term: 'corner solution', means: 'a best choice that uses none of one good' },
      { term: 'budget check', means: 'adding price times quantity to confirm it equals income' },
    ],
    homework: {
      deed: 'Find your own spending shares and predict a price change',
      how: '1. Take one month of your own spending: a bank or card statement or receipts. Group it into four categories, such as food, transport, fun and other. 2. Add each category and divide by the total to get your shares. 3. Pick the category you most might cut. If its price rose 25%, a Cobb-Douglas shopper would buy 20% fewer units (quantity is a·m ÷ price). 4. In three sentences, say whether you would really behave that way, and why not. 5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'econ201-6',
    title: 'Cost tables, supply and the shutdown choice',
    minutes: 14,
    goals: [
      'Read marginal, average total and average variable cost from a table',
      'Choose a price taker’s output and tell profit from a loss worth bearing',
      'Spot sunk and fixed costs that should not drive the decision',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you cost functions. Real firms keep tables: what it cost to make one unit, two, three. Today you decide from a table, like an owner.',
        board: {
          title: 'ECON 201 · Lesson 6: Cost tables',
          lines: [
            'Read MC, ATC and AVC from a table of totals',
            'Choose output where price meets marginal cost',
            'Produce at a loss, or shut down?',
            'Spot the costs that should not matter',
          ],
        },
      },
      { say: 'The numbers come from a small workshop. Fixed cost is $40 a day: the lease on a bench and a kiln. The totals for one to six units are in the table.' },
      {
        say: 'Marginal cost is the change in total cost. Average total cost is total cost divided by units. Average variable cost drops the fixed $40 first.',
        board: {
          title: 'A cost table (fixed cost $40)',
          lines: [
            'Units q:    1     2     3     4     5     6',
            'Total TC:  50    61    73    88   106   128',
            'MC:        10    11    12    15    18    22',
            'ATC:       50  30.5  24.3    22  21.2  21.3',
            'AVC:       10  10.5    11    12  13.2  14.7',
          ],
        },
      },
      { say: 'Check one cell by hand. The third unit raised total cost from 61 to 73, so MC is 12. ATC at three units is 73 ÷ 3 = 24.3. AVC is (73 − 40) ÷ 3 = 11.' },
      { say: 'The lowest ATC is $21.20 at five units. The fifth unit costs $18, under the old average, so ATC fell. The sixth costs $22, above it, so ATC turns up.' },
      {
        say: 'Now she takes the market price as given. Make a unit if the price covers its marginal cost, and stop at the first unit that costs more than the price.',
        board: {
          title: 'The rule at a price of $17',
          lines: [
            'Units 1 to 4 cost 10, 11, 12, 15: all at or under 17',
            'Unit 5 costs 18: more than the price, so stop at 4',
            'Revenue 17 × 4 = 68.  Total cost = 88.  Profit = −$20',
            'Variable cost is 48, so revenue covers it with $20 over',
            'Closed, she loses the $40 fixed cost. Open, only $20.',
          ],
        },
      },
      { say: 'Why produce at a loss? The $40 is owed either way. Four units bring $68 of revenue for $48 of extra cost. She is $20 ahead of closing.' },
      { say: 'Now a price of $9. The first unit costs $10, so she makes nothing, and the lowest AVC is $10. Price under AVC means shut down, losing just the $40.' },
      {
        say: 'Put it together and you have her supply schedule: how much she offers at each price. It steps up as each unit’s marginal cost is covered.',
        board: {
          title: 'Her supply schedule',
          lines: [
            'Price under $10: 0 units (shut down)',
            '$10 to $10.99: 1 unit.   $11 to $11.99: 2 units',
            '$12 to $14.99: 3 units',
            '$15 to $17.99: 4 units.   $18 to $21.99: 5 units',
            '$22 and up: 6 units (the table stops here)',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the table at the board',
          at: 1,
          intro: 'Come to the board. Lena has chalked the same cost table and a price tag she can slide up and down. Work each price through.',
          steps: [
            { do: 'Read the marginal cost row', see: 'Unit 1 costs 10, unit 2 costs 11, unit 3 costs 12, then 15, 18 and 22. Each is the change in total cost, the cost of that one unit alone.' },
            {
              do: 'Slide the price to $13',
              ask: 'At a price of $13, how many units does she make?',
              replies: ['3', '4', '5'],
              right: 0,
              why: 'Units 1 to 3 cost 10, 11 and 12, all under 13. Unit 4 costs 15, which is more than the price, so she stops at three.',
            },
            {
              do: 'Work out the result',
              ask: 'Revenue is 13 × 3 = 39 and total cost for three units is 73. What is her result?',
              replies: ['A profit of $34', 'A loss of $34', 'A loss of $73'],
              right: 1,
              why: '39 − 73 = −34, a loss of $34. That is smaller than the $40 she would lose by closing.',
            },
            {
              do: 'Run the shutdown test',
              ask: 'Revenue is $39 and variable cost is $33. Does she produce or shut down?',
              replies: ['Shut down, since she has a loss', 'Produce: revenue covers variable cost by $6', 'Shut down, since price is under ATC'],
              right: 1,
              why: 'The test is revenue against variable cost, not against all cost. She covers variable cost with $6 to spare, which goes toward the fixed $40.',
            },
            { do: 'Raise the price to $22', see: 'Now the sixth unit qualifies. Revenue is 132 and total cost is 128, a profit of $4. At about $21.20, the bottom of ATC, profit would be zero. Above it, firms profit.' },
          ],
          record: 'In your own words: why can a firm lose money and still be right to keep producing?',
          after: 'The loss is real, but the alternative was a bigger one. The test compares what she can still avoid with what it brings in.',
        },
      },
      { say: 'A table gives marginal cost only at the units listed. If the price falls between two rows, stop at the last unit whose marginal cost fits.' },
      {
        say: 'Four slips show up on every cost problem. Learn them now. The first two are about which average to use, the last two about money that is already gone.',
        board: {
          title: 'Where people slip',
          lines: [
            'Choosing output where price = ATC, not MC',
            'Counting fixed cost in the shutdown test',
            'Treating money already spent (sunk) as savable',
            'Reading the MC row as if it were total cost',
            'Fix: marginal for output, variable for shutdown',
          ],
        },
      },
      {
        check: {
          ask: 'At a price of $17 she makes 4 units and loses $20. Her friend says shut down. Variable cost is $48 and revenue is $68. Who is right?',
          replies: ['Her friend: any loss means shut down', 'Her friend: price is under the ATC of $22', 'She should produce: revenue covers variable cost with $20 over', 'Neither: shut down only at exactly zero profit'],
          right: 2,
          why: 'Shutting down loses the $40 of fixed cost. Producing loses $20. The test is revenue against variable cost, and 68 beats 48.',
        },
      },
      {
        check: {
          ask: 'Last year she paid $500 for a mold that cannot be resold. Should that $500 change whether she produces this month?',
          replies: ['Yes: she must earn it back', 'Yes: add it to marginal cost', 'Only if price is above ATC', 'No: it is sunk and the same either way'],
          right: 3,
          why: 'A sunk cost is gone whatever she does now, so it cannot make one choice better than the other. Only costs she can still avoid or incur belong in the decision.',
        },
      },
      {
        check: {
          ask: 'The seventh unit would cost $25, and the price is $24. Does she make it?',
          replies: ['Yes: price beats ATC of $21.3', 'No: it would cost $25 and bring only $24', 'Yes: price beats AVC', 'No: a seventh unit is never made'],
          right: 1,
          why: 'Make a unit only if it brings in at least what it costs. Here it brings $24 and costs $25. Comparing with the averages is the slip.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'A loss worth taking?',
          prompt: 'Use the table: total cost for 1 to 6 units is 50, 61, 73, 88, 106, 128, and marginal costs are 10, 11, 12, 15, 18, 22. At a price of $20 she makes units while MC is at or below the price. How big is her loss, in dollars?',
          answer: 6,
          unit: 'dollars',
          hints: [
            'MC of unit 5 is 18, under 20. MC of unit 6 is 22, over 20. So she makes 5.',
            'Revenue is 20 × 5 = 100. Compare with total cost for five units.',
          ],
          solution: 'She makes 5 units. Revenue = 20 × 5 = 100. Total cost = 106. Loss = $6. Variable cost is 66, so revenue covers it and she stays open.',
          after: 'A $6 loss, against a $40 loss closed. Producing is right.',
        },
      },
      {
        solve: {
          title: 'The same rule with a formula',
          prompt: 'A firm has C(q) = 30 + 3q + q², so MC = 3 + 2q. The price is $17. What is its profit, in dollars?',
          answer: 19,
          unit: 'dollars',
          hints: [
            'Set 17 = 3 + 2q, so q = 7.',
            'Revenue 17 × 7 = 119. Cost 30 + 3(7) + 49.',
          ],
          solution: 'p = MC: 17 = 3 + 2q gives q = 7. Revenue = 17 × 7 = 119. Cost = 30 + 21 + 49 = 100. Profit = $19. AVC = 3 + q = 10, well under 17.',
          after: 'Nineteen. Same rule as the table, just with a formula for MC.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words when a firm should keep producing at a loss, and when it should shut down for now.',
          look: ['fixed', 'variable', 'revenue', 'shut', 'sunk'],
          model: 'It should keep producing if revenue covers variable cost, because the fixed cost is owed anyway and producing loses less. It shuts down only when price falls below average variable cost. Sunk costs should not count.',
        },
      },
      { say: 'Next, market power with the same kind of practice: a new demand curve, a different number of firms, and the checks that catch a slip.' },
    ],
    recap: [
      'From a cost table: MC is the change in total cost, ATC is TC ÷ q, and AVC drops the fixed cost first.',
      'A price taker makes units while marginal cost is at or below the price. Her supply schedule steps up with each unit.',
      'Shutdown test: revenue against variable cost. If revenue covers it, producing loses less than closing.',
      'Sunk costs and fixed costs she cannot avoid do not belong in the decision.',
    ],
    words: [
      { term: 'average variable cost', means: 'variable cost divided by output; the price floor for staying open' },
      { term: 'supply schedule', means: 'a table of how many units a firm offers at each price' },
      { term: 'sunk cost', means: 'money already spent that cannot be recovered whatever she does now' },
      { term: 'shutdown', means: 'making nothing this period because revenue would not cover variable cost' },
      { term: 'break-even price', means: 'the price at which profit is exactly zero; the bottom of ATC' },
    ],
    homework: {
      deed: 'Build a small cost table in a spreadsheet and pick an output',
      how: '1. Open Google Sheets or Excel (free). 2. Think of a tiny business you could run: baking, lawn care, tutoring. Make up a fixed cost per day and a cost for each of the first six units. 3. In columns, compute total cost, MC (the difference), ATC and AVC with formulas. 4. Choose a price. Find the output where MC is at or below the price, then the profit. 5. Say in two sentences whether you would produce or shut down, and which cost you ignored. 6. Save the sheet.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'econ201-7',
    title: 'Market power, practised on new numbers',
    minutes: 14,
    goals: [
      'Solve a monopoly problem in the right order and run three checks on it',
      'Use the n-firm Cournot formula to see price fall as sellers are added',
      'Name the slips that most often wreck a market-power answer',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you the monopolist and two Cournot firms. Today you do both on fresh numbers, in a fixed order, with checks that catch mistakes.',
        board: {
          title: 'ECON 201 · Lesson 7: Market power, practised',
          lines: [
            'Monopoly: invert demand, MR = MC, price from demand',
            'Three checks on the answer',
            'Cournot with n firms, and a price formula',
            'The slips to watch for',
          ],
        },
      },
      {
        say: 'Worked case: demand is Q = 120 − 2P and marginal cost is a constant $12. First, turn demand around so that price is a function of quantity.',
        board: {
          title: 'Monopoly, worked: Q = 120 − 2P, MC = $12',
          lines: [
            'Invert demand: P = 60 − Q/2',
            'TR = 60Q − Q²/2,  so  MR = 60 − Q',
            'MR = MC:  60 − Q = 12,  Q = 48',
            'Price from DEMAND: P = 60 − 24 = $36',
            'Profit = (36 − 12) × 48 = $1,152',
          ],
        },
      },
      { say: 'The step students skip is inverting. Marginal revenue only works with price written as a function of quantity. From Q = 120 − 2P, solve for P first.' },
      {
        say: 'Now check the answer three ways. A good analyst never hands over a number without testing it, and these tests take less than a minute.',
        board: {
          title: 'Three checks on a monopoly answer',
          lines: [
            'MR = MC at your Q?   60 − 48 = 12 ✓',
            'Price above MC?   36 > 12 ✓',
            'Elasticity at P = 36:  −2 × 36 ÷ 48 = −1.5',
            'Lerner: (36 − 12) ÷ 36 = 2/3 = 1 ÷ 1.5 ✓',
            'Elastic (above 1 in size): the monopolist is on the right part',
          ],
        },
      },
      { say: 'Fixed cost plays no part in output. Add $1,200 of it: profit is 1,152 − 1,200, a loss of $48. Revenue beats variable cost, so she stays open.' },
      { say: 'Before the lab: elasticity drives the markup. Where demand is elastic, a monopolist’s markup is small. Where it is inelastic, the markup is large.' },
      {
        lab: {
          title: 'How many sellers?',
          at: 1,
          intro: 'Come to the board. Lena has one market, P = 100 − Q with marginal cost $20, and a row for each number of Cournot firms. Read down the rows.',
          steps: [
            { do: 'Read the one-firm row', see: 'One firm is a monopoly. Each firm makes q = (a − c) ÷ (n + 1), with a = 100 and c = 20, so 80 ÷ 2 = 40. Price is 100 − 40 = $60.' },
            {
              do: 'Read the two-firm row',
              ask: 'With n = 2, each firm makes 80 ÷ 3 = 26.7. What is the market price?',
              replies: ['$46.67', '$60', '$53.33'],
              right: 0,
              why: 'Total output is 2 × 26.67 = 53.33. Price = 100 − 53.33 = $46.67. A second seller cuts the price by more than thirteen dollars.',
            },
            {
              do: 'Read the four-firm row',
              ask: 'With n = 4, each makes 80 ÷ 5 = 16. What is the price?',
              replies: ['$36', '$64', '$28'],
              right: 0,
              why: 'Total is 4 × 16 = 64. Price = 100 − 64 = $36. The price is still well above the $20 cost.',
            },
            { do: 'See where it is heading', see: 'With nine firms each makes 8, total is 72 and price is $28. With 99 firms the price is $20.80. As sellers multiply, price falls toward marginal cost, $20.' },
            {
              do: 'Compare the profits',
              ask: 'The monopolist earns (60 − 20) × 40 = $1,600. What do four Cournot firms earn in all?',
              replies: ['$1,024', '$1,600', '$256'],
              right: 0,
              why: 'Each earns (36 − 20) × 16 = $256, and four of them earn $1,024. More sellers means a lower price and less profit for the industry.',
            },
          ],
          record: 'In your own words: why do more sellers lower both the price and the industry’s total profit?',
          after: 'Each new firm steals sales from the others, so each holds back less. The buyers gain what the sellers lose, and then some.',
        },
      },
      { say: 'Notice the pattern: price is (a + n·c) ÷ (n + 1). With n = 1 it gives the monopoly price, as it must. Use it to check any Cournot answer.' },
      { say: 'Discrimination uses the same markup rule, group by group. With MC of $10, elasticity −5 pays 10 ÷ 0.8 = $12.50, and elasticity −2 pays $20.' },
      { say: 'Cournot assumes each firm treats the others’ quantities as fixed while it picks its own. Real rivals react, so it is a first model.' },
      {
        say: 'These slips cost the most points. Each is a missing step, not a hard idea. Run down this list before you hand in a market-power answer.',
        board: {
          title: 'Where people slip',
          lines: [
            'Reading the price off the MR curve, not demand',
            'Forgetting that MR is twice as steep as demand',
            'Cournot: leaving the rival’s output out of the price',
            'Deadweight loss: using the wrong height',
            'Height = the markup at the monopoly’s own quantity',
          ],
        },
      },
      {
        check: {
          ask: 'Demand is Q = 60 − P and marginal cost is $12. What price does a monopolist charge?',
          replies: ['$12', '$24', '$36', '$48'],
          right: 2,
          why: 'Invert: P = 60 − Q. MR = 60 − 2Q = 12, so Q = 24. Price from demand: P = 60 − 24 = $36. At $24 you would be reading the quantity, not the price.',
        },
      },
      {
        check: {
          ask: 'A monopolist’s demand elasticity at her chosen price is −2.5. What is her Lerner index, (P − MC) ÷ P?',
          replies: ['0.25', '2.5', '0.4', '0.6'],
          right: 2,
          why: 'The Lerner index is 1 ÷ |ε| = 1 ÷ 2.5 = 0.4. A price of $10 would then sit $4 above marginal cost.',
        },
      },
      {
        check: {
          ask: 'A seller splits buyers into two groups with elasticities −1.2 and −4. Which group pays the higher price?',
          replies: ['The −4 group, since it is more sensitive', 'Both pay the same', 'The −1.2 group, since it is less sensitive to price', 'Whichever group is larger'],
          right: 2,
          why: 'The markup is larger where demand is less elastic: P = MC ÷ (1 − 1/|ε|). At −1.2 the factor is 6, at −4 it is 1.33.',
        },
      },
      { say: 'One more habit: write the units. Quantity is in units, price and profit in dollars. A number with no unit is half a number, and slips hide there.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'A monopolist on your own',
          prompt: 'Demand is Q = 80 − 2P and marginal cost is a constant $10. Invert demand, set MR = MC, and price from demand. What is her profit, in dollars?',
          answer: 450,
          unit: 'dollars',
          hints: [
            'P = 40 − Q/2, so MR = 40 − Q. Set it equal to 10.',
            'Q = 30 and P = 40 − 15 = 25. Profit = (25 − 10) × 30.',
          ],
          solution: 'P = 40 − Q/2, MR = 40 − Q = 10, so Q = 30. P = 40 − 15 = $25. Profit = (25 − 10) × 30 = $450. Check: elasticity = −2 × 25 ÷ 30 = −1.67 and (25 − 10) ÷ 25 = 0.6 = 1 ÷ 1.67 ✓.',
          after: 'Four hundred fifty, and the Lerner check closed.',
        },
      },
      {
        solve: {
          title: 'Three Cournot firms',
          prompt: 'Market price is P = 80 − Q. Three identical firms each have marginal cost $8 and pick quantities at the same time. Use P = (a + n·c) ÷ (n + 1). What is the price?',
          answer: 26,
          unit: 'dollars',
          hints: [
            'Here a = 80, c = 8 and n = 3.',
            'P = (80 + 24) ÷ 4.',
          ],
          solution: 'P = (80 + 3 × 8) ÷ (3 + 1) = 104 ÷ 4 = $26. Check: each firm makes (80 − 8) ÷ 4 = 18, total 54, and 80 − 54 = 26 ✓.',
          after: 'Twenty-six. Two firms would have given $32, a monopoly $44.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the steps of a monopoly problem in order, and name the one check you will always run.',
          example: 'Invert demand, find MR, set MR = MC, read the price from demand, then check the Lerner index against 1 over the elasticity.',
        },
      },
      { say: 'Next we leave the problem sets and sit with people who do this work for a living, starting with someone who has to name a price.' },
    ],
    recap: [
      'Monopoly in order: invert demand, find MR, set MR = MC, read the price from demand, then check.',
      'The Lerner index (P − MC) ÷ P equals 1 ÷ |ε|. If your numbers disagree, something is wrong.',
      'With n Cournot firms price is (a + n·c) ÷ (n + 1): it falls toward marginal cost as n grows.',
      'The less elastic group pays the higher price under third-degree discrimination.',
    ],
    words: [
      { term: 'inverse demand', means: 'demand written with price as a function of quantity, P = a − bQ' },
      { term: 'Lerner check', means: 'confirming that (P − MC) ÷ P equals 1 over the elasticity at your answer' },
      { term: 'markup', means: 'how far price sits above marginal cost' },
      { term: 'best reply', means: 'the output that maximizes profit given what the rival makes' },
      { term: 'choke price', means: 'the price at which demand falls to zero, the intercept of inverse demand' },
    ],
    homework: {
      deed: 'Find three real price discriminations in your own life',
      how: '1. List three real cases of different prices for the same thing: a student discount, a matinee, a coupon, happy hour, senior pricing. 2. For each, name the two groups, say which has the more elastic demand, and say what stops the cheaper group from reselling. 3. Using P = MC ÷ (1 − 1/|ε|), make up plausible elasticities and compute the two prices for one case. 4. Write one sentence on whether you think the discrimination helps or hurts you. 5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'econ201-8',
    title: 'Taxes, subsidies and who really pays',
    minutes: 14,
    goals: [
      'Work out the prices buyers pay and sellers keep after a tax or a subsidy',
      'Say who bears a tax from the slopes of demand and supply',
      'Find deadweight loss, and check that the price gap equals the tax',
    ],
    steps: [
      {
        say: 'In lesson 4 you found a tax’s deadweight loss. Today demand and supply have different slopes, which raises the old question: who really pays?',
        board: {
          title: 'ECON 201 · Lesson 8: Taxes and subsidies',
          lines: [
            'Prices after a tax: what buyers pay, what sellers keep',
            'Incidence: who bears it',
            'A subsidy is a tax with a minus sign',
            'Checks: the price gap must equal the tax',
          ],
        },
      },
      {
        say: 'Worked case: demand is Qd = 100 − 2P and supply is Qs = 3P. A $10 tax is put on sellers. Buyers pay Pb and sellers keep Pb − 10.',
        board: {
          title: 'Worked: Qd = 100 − 2P, Qs = 3P',
          lines: [
            'No tax: 100 − 2P = 3P,  P = 20,  Q = 60',
            '$10 tax: 100 − 2Pb = 3(Pb − 10)',
            '130 = 5Pb,  so Pb = 26,  Ps = 16,  Q = 48',
            'Buyers pay $6 more. Sellers keep $4 less.',
            'Revenue = 10 × 48 = $480.   DWL = ½ × 10 × 12 = $60',
          ],
        },
      },
      { say: 'Check before you go on. Buyers pay 26 and sellers keep 16, so the gap is 10, exactly the tax. If your gap is not the tax, you have an error.' },
      {
        say: 'Who bears the tax depends on how each side can respond. The side that moves less when price changes pays more. The slopes tell you how much.',
        board: {
          title: 'Who bears it: the less flexible side',
          lines: [
            'Buyers bear s ÷ (s + d) of the tax',
            'Slopes in quantity per dollar: supply s = 3, demand d = 2',
            'Buyers: 3 ÷ 5 = 60%.   Sellers: 40%',
            'Check: buyers paid $6 of the $10 = 60% ✓',
            'The law says who writes the check. The market says who pays.',
          ],
        },
      },
      { say: 'Why does the less flexible side pay more? The side that can walk away escapes. If buyers can switch to a substitute, sellers cannot pass the tax on.' },
      { say: 'Tax revenue is the rectangle: the tax times the quantity that still trades, here 10 × 48 = 480. Revenue and deadweight loss are different shapes.' },
      { say: 'Put the tax on buyers instead and nothing changes. Buyers pay P + 10 where sellers get P: 100 − 2(P + 10) = 3P gives P = 16, so buyers still pay 26.' },
      { say: 'A subsidy is a tax with a minus sign. Pay sellers $5 a unit: demand at P equals supply at P + 5, so 100 − 2P = 3P + 15, giving P = 17 and Q = 66.' },
      {
        say: 'Sellers receive 17 + 5 = 22. Both sides gain, but trades beyond the efficient 60 units cost more than they are worth. Count the books.',
        board: {
          title: 'The subsidy’s books',
          lines: [
            'Cost to the government: 5 × 66 = $330',
            'Buyers gain $189 (price 20 to 17)',
            'Sellers gain $126 (price 20 to 22)',
            'Net: 189 + 126 − 330 = −$15',
            'Same as ½ × 5 × (66 − 60) = $15 of deadweight loss',
          ],
        },
      },
      { say: 'So both taxes and subsidies distort. A tax destroys trades that were worth making. A subsidy makes trades that cost more than they are worth.' },
      {
        say: 'Four slips show up in nearly every incidence problem. Each one comes from skipping a step, so the checks you just saw are your protection.',
        board: {
          title: 'Where people slip',
          lines: [
            'Raising the buyers’ price by the whole tax',
            'Using the tax as the drop in quantity',
            'Skipping the check: price gap = tax',
            'Forgetting a subsidy raises quantity above Q*',
            'Fix: solve for both prices, then compare',
          ],
        },
      },
      {
        check: {
          ask: 'Qd = 90 − P and Qs = 2P. A $6 tax is put on sellers. Using s ÷ (s + d), how much does the price buyers pay rise?',
          replies: ['$2', '$3', '$4', '$6'],
          right: 2,
          why: 'Supply slope is 2 and demand slope is 1, so buyers bear 2 ÷ 3 of the tax: 4 of the 6 dollars. Sellers bear $2.',
        },
      },
      {
        check: {
          ask: 'A law makes sellers write the check for a tax. A friend says buyers therefore pay none of it. What is right?',
          replies: ['Your friend is right: sellers pay it', 'Buyers pay part through a higher price, by relative slopes', 'Buyers pay the whole tax', 'Neither pays: the government does'],
          right: 1,
          why: 'Who writes the check is a legal fact. Who bears the cost depends on how buyers and sellers respond. Sellers pass part of the tax into the price.',
        },
      },
      {
        check: {
          ask: 'A tax falls on a good where demand is inelastic and supply is elastic. Who bears most of it?',
          replies: ['Sellers', 'The government', 'Buyers', 'Both the same'],
          right: 2,
          why: 'The less flexible side bears more. Buyers who need the good cannot leave, while sellers can cut back, so the price rises and buyers pay most.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The buyers’ share',
          prompt: 'Demand is Qd = 90 − P and supply is Qs = 2P. A $12 tax is put on sellers. By how many dollars does the price buyers pay rise?',
          answer: 8,
          unit: 'dollars',
          hints: [
            'No tax: 90 − P = 2P, so P = 30. With the tax: 90 − Pb = 2(Pb − 12).',
            'Pb = 38. Compare with 30.',
          ],
          solution: '90 − Pb = 2Pb − 24 gives 114 = 3Pb, so Pb = 38. Buyers pay 38 − 30 = $8 more. Sellers keep 26, which is $4 less. Gap: 38 − 26 = 12 ✓. And s ÷ (s + d) = 2/3 of 12 = 8 ✓.',
          after: 'Eight. Two thirds of the tax, as the slopes said.',
        },
      },
      {
        solve: {
          title: 'The cost of the same tax',
          prompt: 'Same market, same $12 tax: no-tax quantity is 60 and quantity after the tax is 52. What is the deadweight loss, in dollars? Use ½ × tax × drop in quantity.',
          answer: 48,
          unit: 'dollars',
          hints: [
            'The drop in quantity is 60 − 52.',
            'DWL = ½ × 12 × 8.',
          ],
          solution: 'Drop in quantity = 60 − 52 = 8. DWL = ½ × 12 × 8 = $48. The tax raised 12 × 52 = $624 and destroyed $48 more.',
          after: 'Forty-eight dollars of trades that no one gets.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why it does not matter, for who pays, whether the law taxes buyers or sellers.',
          look: ['price', 'buyers', 'sellers', 'elastic', 'flexible'],
          model: 'Either way the same wedge opens between the price buyers pay and the price sellers keep. The market settles on the same two prices, and how the tax is split depends on how easily each side can respond, not on who the law names.',
        },
      },
      { say: 'Now we turn from practice to the job. You will meet analysts who use exactly these tools, starting with someone asked to put a price on a new product.' },
    ],
    recap: [
      'With a tax, solve for both prices. The gap between what buyers pay and what sellers keep must equal the tax.',
      'Buyers bear s ÷ (s + d) of a tax: the less flexible side pays more. Who the law names does not matter.',
      'DWL = ½ × tax × the drop in quantity. A subsidy has the same triangle, from the other side.',
      'Check every answer: price gap equals the tax, and each price is used consistently.',
    ],
    words: [
      { term: 'tax incidence', means: 'who actually bears the cost of a tax, whatever the law says' },
      { term: 'price wedge', means: 'the gap between what buyers pay and what sellers keep' },
      { term: 'subsidy', means: 'a payment per unit that works like a negative tax' },
      { term: 'statutory incidence', means: 'who the law names as paying the tax' },
      { term: 'pass-through', means: 'the share of a cost or tax that shows up in the price' },
    ],
    homework: {
      deed: 'Estimate who bears a real tax in your own state or city',
      how: '1. Pick a real tax or fee on a good: your sales tax, a gas tax, a tax on sodas or cigarettes. Find its rate on your state or city website. 2. Decide which side you think is more flexible, buyers or sellers, and why (substitutes? ease of leaving the market?). 3. Using the rule s ÷ (s + d) with slopes you guess and label as guesses, estimate the share buyers bear. 4. Draw the market on paper and shade the revenue and the deadweight loss. 5. Write four sentences ending with how sure you are. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'econ201-9',
    title: 'Case: pricing a new product from test data',
    minutes: 14,
    goals: [
      'Fit a demand line to price-test data with spreadsheet functions',
      'Turn the line into a recommended price, and test it against the data',
      'Write the recommendation as an email with its limits stated',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Each lesson is one real case. Today you are a pricing analyst, and a manager wants a number she can act on by Friday.',
        board: {
          title: 'ECON 201 · Lesson 9: The pricing analyst',
          lines: [
            'The case: a manager wants a price for a new product',
            'The tool: a spreadsheet and a price test',
            'The method: fit demand, then MR = MC',
            'The product: an email with a number and its limits',
          ],
        },
      },
      { say: 'A small company sells a desk lamp. The manager asks: what should we charge? You have four weeks of test data and one cost number.' },
      {
        say: 'The lamp sold at a different price each week, same store, same shelf. Accounting says it costs $6 to make and ship. Fixed costs ignore price.',
        board: {
          title: 'The test: one price a week',
          lines: [
            'Price:       $8    $10    $12    $14',
            'Units a week: 120   100     80     60',
            'Unit cost, from accounting: $6 (this is MC)',
            'Fixed costs do not change with the price.',
          ],
        },
      },
      { say: 'Type the table into Google Sheets or Excel: price in column A, units in B. Then =SLOPE(B2:B5, A2:A5) gives units lost per extra dollar.' },
      { say: 'The slope is −10: each extra dollar loses ten units a week. =INTERCEPT(B2:B5, A2:A5) gives 200. So Q = 200 − 10P, a demand line you estimated.' },
      {
        say: 'Same method as practice: invert the line, find MR, set it equal to the $6 cost. A shortcut checks you: price is halfway between choke price and MC.',
        board: {
          title: 'From the line to the price',
          lines: [
            'Invert:  P = 20 − Q/10',
            'MR = 20 − Q/5.   MR = 6  gives  Q = 70',
            'P = 20 − 7 = $13',
            'Shortcut: P* = (20 + 6) ÷ 2 = $13 ✓',
            'Profit = (13 − 6) × 70 = $490 a week',
          ],
        },
      },
      { say: 'Now the job part: check the answer against the data. $13 was never tested, but it sits between the $12 and $14 weeks, inside the range.' },
      { say: 'Compare neighbors. At $12, profit is 6 × 80 = $480. At $14 it is 8 × 60 = $480. At $13 it is $490. The top is flat: $12 to $14 are all near the best.' },
      { say: 'Tell the manager about that flat top: being a little wrong about the line costs little. A price far outside the tested range is the worry.' },
      {
        say: 'Every pricing analyst learns a short list of things not to do. Some are about statistics. Some are about the law. All of them are about trust.',
        board: {
          title: 'What a good analyst never does',
          lines: [
            'Never price far outside the tested range',
            'Never hide that it was one store and four weeks',
            'Never ignore season, ads or stock-outs in the data',
            'Never agree prices with competitors: it is illegal',
            'Ask legal before pricing different people differently',
          ],
        },
      },
      { say: 'On the law: in the U.S., agreeing prices with a rival breaks the Sherman Act. Many states also ban price gouging after disasters. Ask a lawyer.' },
      { say: 'Watch for a shifted line. If the test ran in a holiday week, the lamp sold more at every price. The whole line moved, so price alone did not do it.' },
      { say: 'The result goes in an email. Answer first, then evidence, then limits, then what you need from the reader. A manager reads the first two lines.' },
      {
        check: {
          ask: 'In the lamp data, the price rises $2 and weekly units fall by 20. What is the slope of the demand line, in units per dollar?',
          replies: ['−10', '−20', '−2', '+10'],
          right: 0,
          why: 'Slope = change in units ÷ change in price = −20 ÷ 2 = −10. Demand slopes down, so the sign is negative, and it is per dollar, not per $2.',
        },
      },
      {
        check: {
          ask: 'A supplier raises the lamp’s unit cost from $6 to $8. With Q = 200 − 10P, what should the price do?',
          replies: ['Fall to $12', 'Stay at $13', 'Rise to $20', 'Rise to $14'],
          right: 3,
          why: 'P* = (20 + 8) ÷ 2 = $14. Half of the $2 cost increase is passed on to buyers. Raising the price by the whole $2 would give up too many sales.',
        },
      },
      {
        check: {
          ask: 'The test ran from $8 to $14, and a model says the best price for a new lamp is $22. What do you tell the manager?',
          replies: ['Use $22 at once, because the model says so', 'The model reaches beyond what was tested, so run a test nearer $22 first', 'Ignore the test and keep the old price', 'Demand must be perfectly elastic'],
          right: 1,
          why: 'A line fitted on $8 to $14 says nothing reliable about $22. Real demand may curve or break. Test closer before betting on it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The demand line',
          prompt: 'A second product was tested: $20 sold 300 units, $25 sold 250, $30 sold 200 and $35 sold 150. The line is Q = a − 10P. What is a, the intercept?',
          answer: 500,
          unit: 'units',
          hints: [
            'Use any point. At $20, 300 = a − 10 × 20.',
            'a = 300 + 200.',
          ],
          solution: 'At $20: 300 = a − 200, so a = 500. Check at $35: 500 − 350 = 150 ✓. Every point lies on Q = 500 − 10P, which is what =INTERCEPT would report.',
          after: 'Five hundred. Now price it.',
        },
      },
      {
        solve: {
          title: 'The recommended price',
          prompt: 'Use Q = 500 − 10P and a unit cost of $15. Invert demand, set MR = MC, and read the price from demand. What price do you recommend, in dollars?',
          answer: 32.5,
          unit: 'dollars',
          hints: [
            'P = 50 − Q/10, so MR = 50 − Q/5. Set it equal to 15.',
            'Q = 175. Then P = 50 − 17.5. Or use (50 + 15) ÷ 2.',
          ],
          solution: 'P = 50 − Q/10, MR = 50 − Q/5 = 15, so Q = 175. P = 50 − 17.5 = $32.50. Shortcut: (50 + 15) ÷ 2 = 32.50 ✓. It is inside the tested $20 to $35, and profit is 17.50 × 175 = $3,062.50 a week.',
          after: 'Thirty-two fifty, inside the tested range. Now tell the manager.',
        },
      },
      {
        code: {
          title: 'The email to the manager',
          kind: 'write',
          prompt: 'Write a short email to the manager about the lamp: lead with the price you recommend ($13), give the evidence from the test, and state one limit.',
          starter: 'Hi, I think we should consider changing the price at some point.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'States the recommended price, $13', uses: '\\$13' },
            { name: 'Gives evidence from the test', uses: 'test' },
            { name: 'States a limit', uses: 'limit|only|range|one store|caveat' },
            { name: 'Does not promise certainty', lacks: 'guarantee|certain|definitely|for sure', flags: 'i' },
          ],
          hints: [
            'Open with the price: I recommend pricing the lamp at $13.',
            'Add the evidence: what the four-week test showed, and the weekly profit it points to.',
            'Close with one limit, such as one store or the prices tested.',
          ],
          solution: 'Hi Dana,\n\nI recommend pricing the lamp at $13. In our four-week test, every $2 added to the price cost about 20 units a week, and with a unit cost of $6 the best weekly profit comes at $13, about $490.\n\nOne limit: the test ran in one store and covered only $8 to $14, so I would not go outside that range. If you agree, I can run a $13 week to confirm.\n\nThanks,\nSam',
          review: 'Look for the answer first, the evidence second, and a limit named plainly. Overclaiming is the common weakness.',
          after: 'The answer is first, the evidence is next and the limit is honest. A manager can use that email.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a price test becomes a recommended price, and what limits how far you can trust it.',
          look: ['slope', 'demand', 'marginal', 'cost', 'range'],
          model: 'Fit a line to price and quantity from the test, then find the quantity where marginal revenue equals marginal cost and read the price from demand. It is only reliable within the prices tested, and for the store and weeks tested.',
        },
      },
      { say: 'Next case: not what to charge, but whether two firms may become one.' },
    ],
    recap: [
      'Put price-test data in a spreadsheet; =SLOPE and =INTERCEPT give the demand line. Then MR = MC and read the price from demand.',
      'With linear demand and constant cost, the best price sits halfway between the choke price and marginal cost.',
      'Check against the data: stay inside the tested prices, and compare profit at the neighboring prices.',
      'Report the answer first, then the evidence, then the limits. Never fix prices with rivals.',
    ],
    words: [
      { term: 'price test', means: 'selling at different prices to see how quantity responds' },
      { term: 'SLOPE', means: 'a spreadsheet function giving the change in one column per unit of another' },
      { term: 'extrapolation', means: 'using a fitted line outside the range of the data behind it' },
      { term: 'price gouging', means: 'raising prices sharply in an emergency, banned in many states' },
      { term: 'Sherman Act', means: 'the U.S. law against agreements among rivals to fix prices' },
    ],
    homework: {
      deed: 'Fit a demand line to made-up price data in a spreadsheet',
      how: '1. Open Google Sheets (free). 2. Pick a product you know, such as a coffee, a haircut or a used book. Invent four prices and plausible weekly quantities, plus a unit cost. 3. Type them in two columns. Use =SLOPE and =INTERCEPT to get the line. 4. Insert a scatter chart with a trendline. 5. Find the best price by MR = MC, and confirm it with (intercept price + cost) ÷ 2. 6. Raise the cost by $2 and note how the price moves. 7. Save the sheet.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'econ201-10',
    title: 'Case: reading a merger with the HHI',
    minutes: 14,
    goals: [
      'Compute the HHI and the change a merger would cause',
      'Apply the U.S. agencies’ screens, and say what they do not prove',
      'Write a careful note to a supervisor on a proposed merger',
    ],
    steps: [
      {
        say: 'Today you are an economist on a merger review. Two firms want to join, and someone must say whether that is a worry for the people who buy from them.',
        board: {
          title: 'ECON 201 · Lesson 10: Reading a merger',
          lines: [
            'The case: two firms want to merge',
            'The tool: market shares and the HHI',
            'The question: would it raise prices?',
            'The product: a short note to a supervisor',
          ],
        },
      },
      { say: 'Economists do this at the Justice Department’s Antitrust Division, at the FTC, and at consulting firms. Our case: two regional gym chains.' },
      { say: 'First, the market: who competes for the same buyers. A common test asks whether an owner of all of them could profitably raise price five percent.' },
      {
        say: 'Then you need shares. Add up the squares of each firm’s market share in percent. That total is the Herfindahl-Hirschman Index, the HHI.',
        board: {
          title: 'The HHI: add up squared shares',
          lines: [
            'Shares in percent:   30   25   20   15   10',
            'HHI = 30² + 25² + 20² + 15² + 10²',
            '    = 900 + 625 + 400 + 225 + 100 = 2,250',
            'One firm with 100%: 10,000.   Ten equal firms: 1,000.',
            'More firms and more equal shares mean a lower HHI.',
          ],
        },
      },
      { say: 'Merge the 15 and the 10. The HHI change is 2 × 15 × 10 = 300. Check: shares 30, 25, 20, 25 give 900 + 625 + 400 + 625 = 2,550, which is 300 more.' },
      {
        say: 'U.S. agencies use screens as a first filter. These come from the 2023 merger guidelines, which get revised, so a real analyst reads the current ones.',
        board: {
          title: 'The screens (2023 U.S. guidelines)',
          lines: [
            'Highly concentrated market: HHI above 1,800',
            'A rise of more than 100 points there raises concern',
            'Also a worry: merged share over 30% and a rise of 100+',
            'Past a line, concern is presumed, but may be rebutted.',
            'Rules get revised: read the current guidelines.',
          ],
        },
      },
      { say: 'Our case: HHI 2,250 is above 1,800 and the rise of 300 is above 100, so it trips the screen. The merged firm would hold 25 percent, under the 30 line.' },
      { say: 'How big might the harm be? In Cournot, the average markup equals the HHI, as a fraction, over the elasticity of demand. Take an elasticity of −1.5.' },
      {
        say: 'This is a rough guide only, with equal costs assumed. It gives the order of magnitude, and a reviewer would never rest a decision on it alone.',
        board: {
          title: 'A rough guide, using Cournot',
          lines: [
            'Markup = HHI ÷ |elasticity|  (HHI as a fraction)',
            'Before: 0.225 ÷ 1.5 = 0.15, a 15% markup',
            'After: 0.255 ÷ 1.5 = 0.17, a 17% markup',
            'About two points more of markup, costs unchanged',
            'Real reviews test it with data, not just a formula.',
          ],
        },
      },
      { say: 'That is a model’s answer, not a prediction. Real reviews weigh documents, customer complaints, how close the products are, entry and cost savings.' },
      { say: 'Large mergers must be reported to U.S. agencies before they close, under the Hart-Scott-Rodino Act. Economists work from the data that gathers.' },
      { say: 'Your ethics matter. State every assumption. Never pick a market definition to give a client the answer he wants. Say what your result cannot show.' },
      { say: 'Remember the division of labor: economists estimate effects, attorneys decide what the law requires. Your note is evidence, not a legal opinion.' },
      { say: 'A note to a supervisor holds four things: the screen result, the key number, two reasons it may be off, and the data you would want next.' },
      {
        check: {
          ask: 'Three firms hold 50, 30 and 20 percent of a market. What is the HHI?',
          replies: ['100', '1,000', '5,000', '3,800'],
          right: 3,
          why: 'Square each share and add: 2,500 + 900 + 400 = 3,800. Adding the shares gives 100, which is just the market’s whole.',
        },
      },
      {
        check: {
          ask: 'Firms with 10% and 20% shares merge. By how much does the HHI rise?',
          replies: ['300', '400', '200', '900'],
          right: 1,
          why: 'The rise is 2 × 10 × 20 = 400. Squaring their combined share gives 900, but that counts their old squares too.',
        },
      },
      {
        check: {
          ask: 'A merger raises the HHI by 500 in a market already at 3,000. What do the 2023 screens say?',
          replies: ['Nothing to see: HHI is far below 10,000', 'The market is competitive', 'A closer look is called for: the market is highly concentrated and the rise is large', 'The merger is automatically blocked'],
          right: 2,
          why: 'Above 1,800 with a rise over 100 is the screen’s concern zone. But a screen starts a closer review and the presumption can be rebutted. It does not decide the case.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'HHI after the merger',
          prompt: 'Four firms hold 40, 30, 20 and 10 percent. The 20 and 10 firms merge. What is the HHI after the merger?',
          answer: 3400,
          hints: [
            'After the merger the shares are 40, 30 and 30.',
            '1,600 + 900 + 900.',
          ],
          solution: 'New shares: 40, 30 and 30. HHI = 1,600 + 900 + 900 = 3,400. Before it was 1,600 + 900 + 400 + 100 = 3,000, so the rise is 400 = 2 × 20 × 10 ✓.',
          after: 'Thirty-four hundred, up 400 from 3,000.',
        },
      },
      {
        solve: {
          title: 'The rise from a merger',
          prompt: 'Five firms each hold 20 percent. Two of them merge. By how many points does the HHI rise?',
          answer: 800,
          unit: 'points',
          hints: [
            'The rise is twice the product of the two shares.',
            '2 × 20 × 20.',
          ],
          solution: 'Rise = 2 × 20 × 20 = 800. Check: before 5 × 400 = 2,000. After 40, 20, 20, 20: 1,600 + 1,200 = 2,800 ✓.',
          after: 'Eight hundred, a big jump, from 2,000 to 2,800.',
        },
      },
      {
        code: {
          title: 'The note to your supervisor',
          kind: 'write',
          prompt: 'Write a short note on the gym merger: give the HHI before and after (2,250 and 2,550), say what the screen shows, and name one reason the result could be wrong.',
          starter: 'The merger seems fine to me.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the HHI before, 2,250', uses: '2,?250' },
            { name: 'Gives the HHI after, 2,550', uses: '2,?550' },
            { name: 'Says what the screen shows', uses: 'screen|guideline|concern' },
            { name: 'Names a limit of the analysis', uses: 'entry|products|efficienc|market definition|assumption|data' },
            { name: 'Does not overclaim', lacks: 'illegal|should be blocked|will raise|proves', flags: 'i' },
          ],
          hints: [
            'Open with the numbers: the HHI rises from 2,250 to 2,550, a change of 300.',
            'Say the screen result: highly concentrated, above 100 points of change, so it merits a closer look.',
            'End with a limit, such as how the market was defined or whether new gyms could enter.',
          ],
          solution: 'Dana,\n\nThe HHI in our market rises from 2,250 to 2,550, a change of 300 points. Under the 2023 guidelines, that trips the screen for a closer look, since the market is above 1,800 and the change is above 100.\n\nThis is a screen, not a finding. It rests on how I defined the market and the shares I used, and it ignores how easily new gyms could enter. Next I would look for customer data on which gyms they switch between.\n\nSam',
          review: 'Look for both numbers, a correct reading of the screen, and a limit stated without overclaiming.',
          after: 'Good. The numbers, the screen and an honest limit. That is what a reviewer needs.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does the HHI measure, and why is it only a screen and not a verdict?',
          example: 'It adds up squared market shares to show concentration. A high number only says to look closer, because it ignores entry, product closeness and cost savings.',
        },
      },
      { say: 'Next case: a city wants to cap rents, and you must show the council both sides.' },
    ],
    recap: [
      'HHI = the sum of squared market shares, in percent. 10,000 is a monopoly. A merger raises it by 2 × s1 × s2.',
      'The 2023 U.S. guidelines screen: HHI above 1,800 with a rise over 100, or a merged share over 30% with a rise of 100+. Check the current ones.',
      'In Cournot, average markup ≈ HHI ÷ |elasticity|: a rough guide, never the whole case.',
      'Report numbers, the screen result and honest limits. Economists give evidence; attorneys give the law.',
    ],
    words: [
      { term: 'HHI', means: 'Herfindahl-Hirschman Index: the sum of squared market shares in percent' },
      { term: 'market definition', means: 'deciding which products and places compete for the same customers' },
      { term: 'concentration', means: 'how much of a market a few firms hold' },
      { term: 'antitrust', means: 'the law and agencies that protect competition' },
      { term: 'efficiencies', means: 'cost savings a merger might bring that could offset higher prices' },
    ],
    homework: {
      deed: 'Compute the HHI of a real market from published shares',
      how: '1. Pick a U.S. market whose shares are published in a news or trade article, such as wireless carriers or airlines on a busy route. Note the source and the date. 2. List the top firms’ market shares in percent. 3. Square each share and add them to get the HHI. Firms left out add little, so say so. 4. Pick two firms and compute the HHI change if they merged: 2 × s1 × s2. 5. Compare with the 1,800 and 100 screens (check the current guidelines on the Justice Department’s site). 6. Write five sentences, ending with one limit. Keep the page.',
      link: 'https://www.justice.gov/atr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'econ201-11',
    title: 'Case: a rent cap and the council briefing',
    minutes: 14,
    goals: [
      'Work out the shortage and the efficiency loss from a binding price cap',
      'Say who gains and who loses, and what depends on supply',
      'Write a briefing that shows both sides and what you do not know',
    ],
    steps: [
      {
        say: 'You are a policy analyst on a city staff. A council member wants to cap apartment rents, and she needs one page by Friday. Today you build it.',
        board: {
          title: 'ECON 201 · Lesson 11: The rent cap',
          lines: [
            'The case: a council member proposes a rent cap',
            'The tool: supply and demand in a spreadsheet',
            'The data: public rent and housing counts',
            'The product: a briefing that shows both sides',
          ],
        },
      },
      { say: 'The proposal: no apartment may rent above $800 a month. Market rent is about $1,000. Your job is not to take a side but to show what the numbers say.' },
      { say: 'Start with facts: how many apartments, their rents, how fast supply moves. Sources: the Census Bureau’s American Community Survey and HUD rent data.' },
      {
        say: 'Put a simple market in a spreadsheet, with quantity in thousands of apartments. Demand and supply are straight lines through the market point.',
        board: {
          title: 'The market in a spreadsheet (thousands)',
          lines: [
            'Demand: Q = 100 − 0.05P     Supply: Q = 0.05P',
            'Market: P = $1,000 and Q = 50 thousand apartments',
            'Cap at $800: demanded 60, supplied 40',
            'Shortage = 60 − 40 = 20 thousand',
            'Rented: 40 thousand, the short side',
          ],
        },
      },
      { say: 'Only 40 thousand units are rented, not 60. When a price ceiling binds, the short side of the market decides how many trades happen. Here, supply.' },
      {
        say: 'Who gains? Tenants who keep a unit at $800 instead of $1,000 save $200 a month. Who loses? Renters who find no unit, and owners, who get less.',
        board: {
          title: 'Who gains, who loses',
          lines: [
            'Tenants who keep a unit: $200 a month each',
            'Renters who find none: they lose the apartment',
            'Owners: lower rent and, later, less supply',
            'Future renters: fewer new units may be built',
            'The cap helps some people and costs others.',
          ],
        },
      },
      {
        say: 'There is also an efficiency loss. At 40 thousand units, buyers would pay $1,200 for the last one, which costs $800 to supply. Good trades are lost.',
        board: {
          title: 'The efficiency loss',
          lines: [
            'At Q = 40 thousand, buyers would pay up to $1,200',
            'The 40,000th unit’s cost to supply: $800',
            'Trades lost: 10 thousand units, each worth more than it costs',
            'DWL = ½ × 10,000 × $400 = $2,000,000 a month',
            'Assumes units go to those who value them most.',
          ],
        },
      },
      { say: 'That last line matters. Under a cap, units may go to whoever is first in line or has connections, not to those who value them most. The loss may grow.' },
      { say: 'Supply matters too. If landlords cannot adjust quickly, the early loss is smaller. With supply fixed at 50 thousand, a cap just moves money.' },
      { say: 'Over the years, studies of U.S. rent rules tend to find they help current tenants stay but may reduce rental supply. It depends on the design.' },
      { say: 'Your tools are modest: a spreadsheet of demand and supply, a chart, a table trying different supply responses, and a source for every number.' },
      { say: 'Your ethics are plain. Show both sides: who gains, who loses and what you do not know. The council decides. Never hide a cost to please anyone.' },
      { say: 'Write for a busy council member: the finding in the first line, the numbers next, the unknowns last, where she will not miss them.' },
      {
        check: {
          ask: 'With a cap, 60 thousand apartments are demanded and 40 thousand are supplied. How many are rented?',
          replies: ['60 thousand', '50 thousand', '20 thousand', '40 thousand'],
          right: 3,
          why: 'Under a binding ceiling the short side sets the quantity. Landlords will supply only 40 thousand at the cap, so only 40 thousand units are rented.',
        },
      },
      {
        check: {
          ask: 'The council member proposes a cap of $1,200 where the market rent is $1,000. What happens?',
          replies: ['A shortage of 10 thousand units', 'Rents fall to $1,200', 'A surplus of apartments appears', 'Nothing: the cap does not bind'],
          right: 3,
          why: 'A ceiling above the market price is not binding, because the market settles at $1,000, under the cap. A cap matters only below the market price.',
        },
      },
      {
        check: {
          ask: 'Suppose supply cannot change at all in the short run. What does an $800 cap do then?',
          replies: ['It moves money from owners to tenants without losing apartments at first', 'It creates the same shortage as before', 'It raises rents', 'It doubles supply'],
          right: 0,
          why: 'With fixed supply, every apartment is still rented, only at a lower rent. The loss comes later, when owners adjust.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The shortage',
          prompt: 'Another city: demand is Q = 80 − 0.04P and supply is Q = 0.04P, in thousands of apartments. A cap is set at $750. By how many thousand apartments does the quantity demanded exceed the quantity supplied?',
          answer: 20,
          unit: 'thousand apartments',
          hints: [
            'At $750: demand = 80 − 0.04 × 750, supply = 0.04 × 750.',
            'Demand is 50 and supply is 30.',
          ],
          solution: 'Demand at $750: 80 − 30 = 50. Supply: 0.04 × 750 = 30. Shortage = 50 − 30 = 20 thousand apartments. (Without a cap the market clears at $1,000 and 40 thousand.)',
          after: 'Twenty thousand short. Now what does it cost?',
        },
      },
      {
        solve: {
          title: 'The monthly loss',
          prompt: 'Same market and cap. Without a cap, 40 thousand rent at $1,000. With the cap, 30,000 rent, and buyers would pay up to $1,250 for the 30,000th. What is the deadweight loss per month, in dollars? Use ½ × lost units × gap.',
          answer: 2500000,
          unit: 'dollars',
          accept: ['$2.5 million', '2.5 million'],
          hints: [
            'Lost units: 40,000 − 30,000. The gap is 1,250 − 750.',
            'DWL = ½ × 10,000 × 500.',
          ],
          solution: 'Lost units = 40,000 − 30,000 = 10,000. Gap = $1,250 − $750 = $500. DWL = ½ × 10,000 × 500 = $2,500,000 a month, if the apartments go to those who value them most.',
          after: 'Two and a half million a month, at best. It would be more if apartments are rationed by luck.',
        },
      },
      {
        code: {
          title: 'The briefing',
          kind: 'write',
          prompt: 'Write a short briefing for the council member on the $800 cap: state the shortage, say who gains and who loses, and name one thing you do not know.',
          starter: 'A rent cap is a good idea because rents are too high.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'States the shortage, 20,000 units', uses: '20,?000|20 thousand' },
            { name: 'Says who gains: tenants', uses: 'tenant', flags: 'i' },
            { name: 'Says who loses: landlords or owners', uses: 'landlord|owner', flags: 'i' },
            { name: 'Names something unknown', uses: 'not know|unknown|uncertain|unsure|depends' },
            { name: 'Avoids overclaiming', lacks: 'obviously|everyone knows|proves', flags: 'i' },
          ],
          hints: [
            'Begin with the finding: at $800, about 20,000 more apartments would be wanted than offered.',
            'Then say who gains (tenants who keep a unit) and who loses (renters who find none, and landlords).',
            'End with one unknown, such as how fast landlords would respond.',
          ],
          solution: 'Councilmember,\n\nAt an $800 cap, our model shows about 20,000 more apartments wanted than offered, so only about 40,000 would be rented. Tenants who keep a unit save $200 a month. Renters who find no unit, and landlords, lose.\n\nI do not know how fast landlords would respond in our city. If supply is slow to change, the early loss is smaller. If it falls, the shortage grows. I can test both cases with local data.\n\nSam',
          review: 'Look for the shortage first, both gains and losses, and a real unknown stated without hedging everything.',
          after: 'Both sides, a number and an honest unknown. The council can use that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does the short side of the market decide how many apartments are rented under a cap?',
          example: 'Landlords cannot be forced to offer more than they want to at the cap, and tenants cannot rent units that are not there. So trades equal the smaller number, the supply.',
        },
      },
      { say: 'Next case: a café owner who loses money on paper and asks whether to close.' },
    ],
    recap: [
      'A price ceiling binds only below the market price. Then quantity demanded exceeds quantity supplied, and the short side sets the trades.',
      'Tenants who keep a unit gain. Owners lose, and so do renters who find none. A deadweight loss comes from lost trades.',
      'Rationing by luck or connections can make the true loss larger. Supply that cannot adjust makes the early loss smaller.',
      'A good briefing shows both sides, gives the numbers, and says what is unknown.',
    ],
    words: [
      { term: 'price ceiling', means: 'a legal maximum price' },
      { term: 'binding', means: 'a limit that is tighter than the market would choose on its own' },
      { term: 'shortage', means: 'quantity demanded exceeds quantity supplied at the going price' },
      { term: 'short side', means: 'the smaller of the two quantities, which sets the amount actually traded' },
      { term: 'briefing', means: 'a short document that gives a decision-maker facts, choices and unknowns' },
    ],
    homework: {
      deed: 'List the data you would need before backing a rent cap in your city',
      how: '1. Find your city’s or county’s median rent on the Census Bureau’s American Community Survey tables or HUD’s Fair Market Rent page. Write it down with the source. 2. Find one fact about your area’s housing supply, such as the vacancy rate or building permits. 3. Write the three data points you would want before backing or opposing a cap, and where you would look for each. 4. Write two sentences on how fast you think supply would respond, and why. 5. Keep the page.',
      link: 'https://www.census.gov/programs-surveys/acs',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'econ201-12',
    title: 'Case: should the café stay open this month?',
    minutes: 14,
    goals: [
      'Read an income statement and sort costs into avoidable and not',
      'Use contribution margin and break-even sales to advise an owner',
      'Write a clear decision note that says what could change the answer',
    ],
    steps: [
      {
        say: 'A café owner shows you her monthly numbers. She loses money on paper and asks: should I close? You are a consultant or a bank analyst.',
        board: {
          title: 'ECON 201 · Lesson 12: Stay open or close?',
          lines: [
            'The case: a café loses money on paper',
            'The tools: income statement, contribution margin',
            'The ideas: avoidable and unavoidable costs',
            'The product: a decision note to the owner',
          ],
        },
      },
      {
        say: 'Here is her month. Her income statement, also called a profit and loss statement, lists sales, then costs, then the bottom line.',
        board: {
          title: 'Her month, an income statement',
          lines: [
            'Sales: $9,000',
            'Ingredients $3,000 · hourly staff $3,600 · power $400',
            'Rent $2,000 · loan payment $800',
            'Total costs: $9,800',
            'Profit: 9,000 − 9,800 = −$800',
          ],
        },
      },
      { say: 'It is the same document a lender or a tax preparer will ask for. It tells you what happened, but not what she should do. That takes sorting the costs.' },
      { say: 'Variable costs move with how much she sells or how long she opens: ingredients, hourly staff, power. Fixed costs stay put: rent and the loan.' },
      { say: 'For each cost ask: could she avoid it this month by closing? She can send hourly staff home and buy no ingredients. Rent and the loan are owed anyway.' },
      {
        say: 'Now subtract only the avoidable costs from sales. What is left is the contribution margin: what sales add toward the costs she cannot avoid.',
        board: {
          title: 'Contribution margin',
          lines: [
            'Contribution = sales − variable costs',
            '9,000 − 7,000 = $2,000',
            'Costs she cannot avoid: 2,000 + 800 = $2,800',
            'Open: lose 2,800 − 2,000 = $800.  Closed: lose $2,800.',
            'So she stays open this month.',
          ],
        },
      },
      { say: 'This is lesson 6’s shutdown rule in an accountant’s words: stay open while sales cover the costs you can avoid. Closing would make her loss larger.' },
      { say: 'Change one fact: her lease ends in ten months and she can leave then. After that rent is avoidable too, and a lasting loss is a reason to exit.' },
      {
        say: 'Now break-even sales: what she must sell to cover everything. Divide the fixed costs by the share of each sales dollar that contributes.',
        board: {
          title: 'Break-even sales',
          lines: [
            'Variable cost ratio: 7,000 ÷ 9,000 = 77.8%',
            'Contribution margin ratio: 22.2%',
            'Break-even sales = fixed costs ÷ the ratio',
            '2,800 ÷ 0.2222 = $12,600 a month',
            'She needs 40% more sales, or lower costs.',
          ],
        },
      },
      { say: 'Is 40 percent more sales realistic? That is her real question. If not, something must change: cut costs, raise prices, or plan an exit at lease end.' },
      { say: 'Now the economist’s twist. Her own time is a cost too. If she could earn $2,500 a month elsewhere, her economic loss is $800 plus $2,500, or $3,300.' },
      { say: 'That does not mean close today. Can she raise the contribution before the lease ends? It is a decision to review, not a verdict.' },
      { say: 'Care matters. She is a person, not a case. Say what the numbers show and omit, and point her to an accountant or a Small Business Development Center.' },
      { say: 'A decision note is short: the recommendation first, the numbers behind it, what would change your answer, and a next step she can take this week.' },
      {
        check: {
          ask: 'A stand has sales of $5,000, variable costs of $3,000 and unavoidable fixed costs of $2,500, so it loses $500. Should it stay open this month?',
          replies: ['Yes: contribution of $2,000 covers part of the fixed costs', 'No: any loss means close', 'No: fixed costs are bigger than profit', 'Yes: because profit is positive'],
          right: 0,
          why: 'Closed, it loses the $2,500. Open, it loses only $500, because sales cover variable costs with $2,000 to spare. Profit is not positive, so the last answer is wrong.',
        },
      },
      {
        check: {
          ask: 'A café has these costs this month. Which one is unavoidable even if it closes for the month?',
          replies: ['Ingredients', 'Hourly shifts', 'Electricity used for cooking', 'The lease payment'],
          right: 3,
          why: 'The lease payment is owed under a contract whether she opens or not. The others shrink or vanish if she stays closed.',
        },
      },
      {
        check: {
          ask: 'What happens to break-even sales if variable costs fall and fixed costs stay the same?',
          replies: ['They rise', 'They fall, because each sale contributes more', 'They stay the same', 'They equal the fixed costs'],
          right: 1,
          why: 'Break-even sales = fixed costs ÷ the contribution ratio. If variable costs fall, the ratio rises, so fewer sales are needed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'A stand’s contribution',
          prompt: 'A food stand has sales of $6,000, variable costs of $4,200 and fixed costs of $2,100, all unavoidable this month. What is its contribution, in dollars?',
          answer: 1800,
          unit: 'dollars',
          hints: [
            'Contribution = sales − variable costs.',
            '6,000 − 4,200.',
          ],
          solution: 'Contribution = 6,000 − 4,200 = $1,800. Fixed costs are 2,100, so the month’s loss is $300. Closed it would lose $2,100, so the stand stays open.',
          after: 'Eighteen hundred. It covers most of the fixed cost, so it stays open.',
        },
      },
      {
        solve: {
          title: 'Break-even sales',
          prompt: 'Same stand: contribution is $1,800 on $6,000 of sales, so the ratio is 30%. Fixed costs are $2,100. What sales cover them?',
          answer: 7000,
          unit: 'dollars',
          hints: [
            'Break-even sales = fixed costs ÷ the contribution ratio.',
            '2,100 ÷ 0.30.',
          ],
          solution: '2,100 ÷ 0.30 = $7,000. Check: 30% of 7,000 is 2,100, which exactly covers the fixed costs. The stand needs about 17% more sales.',
          after: 'Seven thousand. It needs about a sixth more sales to break even.',
        },
      },
      {
        code: {
          title: 'The decision note',
          kind: 'write',
          prompt: 'Write a note to the café owner: say she should stay open this month and why (contribution $2,000 against $2,800 of fixed costs), and name what would change the answer.',
          starter: 'You are losing money so closing may be best.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Says to stay open', uses: '(stay|keep|remain) open' },
            { name: 'Gives the $2,000 contribution', uses: '2,?000' },
            { name: 'Mentions the lease', uses: 'lease|rent' },
            { name: 'Points to professional help', uses: 'accountant|Small Business' },
            { name: 'Does not blame her', lacks: 'your fault|you failed|mistake', flags: 'i' },
          ],
          hints: [
            'Lead with the recommendation: stay open this month.',
            'Give the reason in numbers: sales cover variable costs with $2,000 left over toward $2,800 of rent and loan.',
            'End with what would change it, such as the lease ending, and suggest an accountant.',
          ],
          solution: 'Dear Maria,\n\nI recommend you stay open this month. After ingredients, staff and power, your sales leave $2,000 toward the $2,800 of rent and loan you owe either way. Open, you lose $800. Closed, you would lose $2,800.\n\nThat could change once your lease ends, because rent then becomes avoidable. If the loss lasts, closing may be right. Before then, an accountant or your local Small Business Development Center can help you find ways to raise sales or cut costs.\n\nSam',
          review: 'Look for the recommendation first, the contribution number, the lease as the thing that changes the answer, and a kind tone.',
          after: 'A clear recommendation, the numbers, and what could change it. She can act on that.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a café can lose money on paper and still be right to stay open this month.',
          look: ['fixed', 'variable', 'contribution', 'owed', 'loss'],
          model: 'Some costs, like rent and a loan, are owed whether she opens or not. If sales cover her variable costs, they also pay part of those fixed costs, so staying open loses less than closing.',
        },
      },
      { say: 'Now you have seen the work. The last unit is yours: a real project, in four lessons, that you carry out on your own.' },
    ],
    recap: [
      'An income statement lists sales, costs and profit. It says what happened, not what to do.',
      'Sort costs into avoidable and unavoidable this period. Contribution = sales − variable costs.',
      'Stay open while contribution is positive. Break-even sales = fixed costs ÷ contribution ratio.',
      'The owner’s own time is an economic cost. Write the recommendation first, with what would change it.',
    ],
    words: [
      { term: 'income statement', means: 'a list of sales, costs and profit for a period; also a profit and loss statement' },
      { term: 'contribution margin', means: 'sales minus variable costs: what is left toward fixed costs and profit' },
      { term: 'break-even', means: 'the sales level at which profit is exactly zero' },
      { term: 'avoidable cost', means: 'a cost that would not be paid if she closed this period' },
      { term: 'economic profit', means: 'profit after counting the owner’s own time and money as costs' },
    ],
    homework: {
      deed: 'Build a contribution and break-even sheet for a small business',
      how: '1. Pick a small business you know, or imagine one from real price lists: a coffee cart, a lawn service, a tutoring side job. 2. In Google Sheets, list a month’s sales, variable costs and fixed costs. Label each cost avoidable this month or not. 3. Compute contribution, the contribution ratio, and break-even sales with formulas. 4. Decide whether it should stay open this month, and write three sentences on why. 5. Add one sentence on what would change your answer. Save the sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'econ201-13',
    title: 'Project: plan a price study for something you could sell',
    minutes: 14,
    goals: [
      'Choose a product, work out what one more unit costs, and pick four test prices',
      'Write a fair survey question that shows each person one price',
      'Set up a data sheet and plan the analysis before you collect anything',
    ],
    steps: [
      {
        say: 'This is your project unit. For four lessons you carry one project: find a good price for something you could sell, using a survey of real people.',
        board: {
          title: 'ECON 201 · Lesson 13: Plan your price study',
          lines: [
            'The project: a good price for something you could sell',
            'Four sittings: plan, run, check, show',
            'Today: choose, cost it, design the question',
            'You keep it: a sheet, a chart and a one-page memo',
          ],
        },
      },
      { say: 'Choose something small and real: a dozen cookies, an hour of tutoring, a club T-shirt, a dog walk. You are only asking what people would pay.' },
      { say: 'You need not sell anything. You are doing what a pricing analyst does before a launch: finding what buyers say they would pay, and what it means.' },
      {
        say: 'Costs come first: the whole analysis depends on marginal cost. Write what one more unit really costs, and leave out money spent on equipment.',
        board: {
          title: 'Step 1: your unit and its cost',
          lines: [
            'Unit: one dozen cookies, one hour, one shirt',
            'MC = the extra cost of one more unit',
            'Count ingredients, packaging, delivery',
            'Price your own time as a separate line',
            'Example: ingredients $3.00 + box $1.00 = MC $4',
          ],
        },
      },
      {
        say: 'Next, four test prices. Guess your best price, then test from about two thirds of it to a third more. Space them evenly, in whole dollars.',
        board: {
          title: 'Step 2: pick four prices',
          lines: [
            'Guess your best price: say $9',
            'Test from about 2/3 of it to 1⅓ of it',
            'Example: $6, $8, $10, $12',
            'All above your MC, evenly spaced',
            'Each person sees ONE price only',
          ],
        },
      },
      { say: 'Why one price per person? If she sees $6 and then $12, the first number anchors her answer to the second. One price each keeps the answers honest.' },
      {
        say: 'Now the question. It is one yes or no question in plain words, with one price in it. Anything that nudges the answer ruins the measurement.',
        board: {
          title: 'Step 3: the question',
          lines: [
            'One yes or no question, plain words, one price',
            '“Would you buy one dozen of my cookies for $8?”',
            'No hints, no “great deal”, no pressure',
            'Anonymous: log a number, never a name',
            'Ask people who might truly buy, not only close friends',
          ],
        },
      },
      { say: 'Compare “Would you buy my cookies for $8?” with “Wouldn’t you love my amazing cookies at this low $8?” Only the first one is a measurement.' },
      { say: 'Sample size: aim for six or more people at each price, so 24 at least. With ten at a price, one answer moves the share ten points.' },
      {
        say: 'Last, the data sheet. Set it up now, before any data arrives, and decide how you will analyze it. That keeps you from fitting the plan to the result.',
        board: {
          title: 'Step 4: the data sheet',
          lines: [
            'Columns: ID · Price shown · Yes or No · Date · Source',
            'One row per person. ID is a number, not a name.',
            'Keep the raw sheet. Clean a copy.',
            'Second tab: the yes share at each price',
            'Plan: yes share against price, then MR = MC',
          ],
        },
      },
      { say: 'The summary turns answers into demand. If 60 of every 100 people say yes at $8, you would sell to about 60 per 100 shown. That is the quantity.' },
      {
        check: {
          ask: 'Which wording makes a fair survey question?',
          replies: ['Wouldn’t you pay a fair $8 for the best cookies in town?', 'Our cookies are a bargain at $8, right?', 'How much do you love my cookies?', 'Would you buy one dozen of my cookies for $8? Yes or no.'],
          right: 3,
          why: 'It names one product and one price and asks for a plain yes or no. The others lead the answer or do not measure willingness to pay.',
        },
      },
      {
        check: {
          ask: 'Why should each person see only one of your four prices?',
          replies: ['It saves paper', 'So an earlier price does not anchor the later answers', 'It makes people say yes more often', 'The law requires it'],
          right: 1,
          why: 'A person who has seen $6 judges $12 against it. With one price each, every answer is a clean measurement of that price.',
        },
      },
      {
        check: {
          ask: 'Your product costs $4 to make. Which set of test prices makes sense?',
          replies: ['$6, $8, $10, $12', '$2, $3, $4, $5', '$4, $4, $4, $4', '$50, $100, $150, $200'],
          right: 0,
          why: 'The prices should bracket a sensible guess and sit above marginal cost, so every price could make a profit. The others lose money or are far from any sensible price.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Profit per 100 people',
          prompt: 'A product costs $3 to make. At $8, 4 of 10 people shown the price said yes. Expected profit per 100 people shown that price, in dollars?',
          answer: 200,
          unit: 'dollars',
          hints: [
            '4 of 10 is 40 of every 100 people. That is the number who buy.',
            'Each sale earns 8 − 3 dollars.',
          ],
          solution: 'Buyers per 100 shown = 40. Profit per sale = 8 − 3 = $5. Profit per 100 shown = 40 × 5 = $200. This is the number the whole project aims to make as large as possible.',
          after: 'Two hundred per hundred people shown. Remember that measure: you will use it again.',
        },
      },
      {
        code: {
          title: 'Your plan in a paragraph',
          kind: 'write',
          prompt: 'Write your plan in one short paragraph: what you would sell, what one unit costs you, your four test prices, and your survey question.',
          starter: 'I want to sell something and ask people what they think.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Names the cost and four prices in dollars', count: '\\$\\d', min: 5 },
            { name: 'Includes the survey question', uses: '\\?' },
            { name: 'Says each person sees one price', uses: 'one price|only one|each person|each price' },
            { name: 'The question is not leading', lacks: 'amazing|best ever|bargain|wouldn.t you', flags: 'i' },
          ],
          hints: [
            'Name the product, then its cost per unit with a dollar sign.',
            'List the four prices, then say each person sees only one.',
            'Finish with the exact question you would ask.',
          ],
          solution: 'I will sell one dozen oatmeal cookies. Each dozen costs me $4 in ingredients and a box. I will test four prices, $6, $8, $10 and $12, and show each person only one. My question: Would you buy one dozen of my cookies for $8? I will ask at least six adults at each price and log answers by number, never by name.',
          review: 'Look for a real cost, four prices above it, one price per person and a question with no push in it.',
          after: 'That is a plan someone else could carry out. Now the work is to follow it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your product, what one more unit costs you, and the four prices you will test.',
          example: 'One hour of tutoring in algebra. It costs me about $2 in materials and travel. I will test $10, $15, $20 and $25.',
        },
      },
      { say: 'Do this plan well and the next three lessons go smoothly. Next time, you run the survey.' },
    ],
    recap: [
      'A price study starts with marginal cost: what one more unit costs, leaving out sunk money.',
      'Test four evenly spaced prices above cost, and show each person only one, so answers do not anchor on each other.',
      'Ask one plain yes or no question, anonymously, of at least six people at each price.',
      'Plan the data sheet and the analysis before collecting: the yes share at each price becomes demand per 100 people.',
    ],
    words: [
      { term: 'willingness to pay', means: 'the most a person says she would pay for something' },
      { term: 'anchoring', means: 'letting an earlier number pull a later judgment toward it' },
      { term: 'sample', means: 'the people you actually ask' },
      { term: 'leading question', means: 'a question worded to push the answer one way' },
      { term: 'raw data', means: 'the answers exactly as recorded, before any cleaning' },
    ],
    homework: {
      deed: 'Write your price-study plan on one page',
      how: '1. Choose a product or service you could sell. 2. List what one more unit costs, line by line, and add them. 3. Pick four test prices above that cost, evenly spaced. 4. Write your one yes or no survey question. 5. Make a Google Sheet with the columns ID, Price shown, Yes or No, Date, Source, and a second tab for the summary. 6. Decide how you will rotate the four prices among the people you ask. Keep the page and the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'econ201-14',
    title: 'Project: run the survey and keep a clean log',
    minutes: 14,
    goals: [
      'Ask the same question the same way, rotating the prices fairly',
      'Record every answer as it comes and clean only a copy',
      'Check the data for balance and errors before analyzing it',
    ],
    steps: [
      {
        say: 'You have a plan. Now comes the least glamorous and most important part: collecting honest data. Bad data cannot be rescued by good math.',
        board: {
          title: 'ECON 201 · Lesson 14: Run the survey',
          lines: [
            'Ask fairly, record carefully',
            'Rotate the four prices, one per person',
            'Log every answer as it comes',
            'Clean a copy, never the raw log',
          ],
        },
      },
      { say: 'How you ask: in person or by message, use the same words every time. Say the product and price, ask for yes or no, and thank them.' },
      {
        say: 'Rotate the prices so the groups are alike. A simple rotation is a kind of random assignment, and it keeps your own hopes out of who gets which price.',
        board: {
          title: 'The rotation',
          lines: [
            'Prices: A $6, B $8, C $10, D $12',
            'Person 1 gets A, 2 gets B, 3 gets C, 4 gets D, repeat',
            'Or shuffle four slips of paper and draw one',
            'Never choose a person’s price by guessing his budget',
            'Aim for equal numbers at each price',
          ],
        },
      },
      { say: 'If you picked who gets which price, you might give low prices to friends. Then price and enthusiasm tangle, and the data cannot tell them apart.' },
      { say: 'Who to ask: adults you can reach, such as classmates, neighbors or coworkers. Keep it short and private. No names, no strangers online.' },
      {
        say: 'Now the log. Record each answer right after you ask, not from memory later. Odd answers get a note, never a deletion.',
        board: {
          title: 'The log',
          lines: [
            'ID | Price | Yes or No | Date | Source',
            '1  |  $6   |    Y      | May 3 | class',
            'Record right after asking, not from memory',
            'Odd answers: add a note, do not delete the row',
            'Raw tab untouched. The cleaned tab is a copy.',
          ],
        },
      },
      { say: 'Cleaning means fixing clear errors: a price typo, a duplicate person, a row with no answer. Write each fix in a notes column.' },
      { say: 'Never drop an answer you dislike. If people say no at your favorite price, that is the finding. Dropping unwelcome data is how people fool themselves.' },
      { say: 'Another trap is stopping early. If the first ten answers look great, you may want to quit. Decide the sample size in advance and keep it.' },
      {
        say: 'Before you analyze anything, run a few checks on the data itself. They take five minutes and catch most of the mistakes that spoil a study.',
        board: {
          title: 'Checks on the data',
          lines: [
            'Counts: about equal numbers at each price',
            'Every price is one of your four',
            'Every answer is Yes or No',
            'Sources: not all from one friend group',
            'Rows in the sheet = people you asked',
          ],
        },
      },
      { say: 'Ask only what you said you would ask. Do not add a second question because someone said something interesting. A new one needs its own plan.' },
      { say: 'After today’s work you will have the start of a log and the yes share at each price so far. It will look rough. That is normal.' },
      {
        check: {
          ask: 'At $8 you asked 12 people and 7 said yes. What share said yes?',
          replies: ['7%', '84%', '58%', '70%'],
          right: 2,
          why: '7 ÷ 12 = 0.583, about 58%. A share is the yes answers divided by the people asked at that price.',
        },
      },
      {
        check: {
          ask: 'Row 14 shows a price of $9, but you only used $6, $8, $10 and $12. What do you do?',
          replies: ['Delete the row quietly', 'Change it to $8 without checking', 'Keep it as a fifth price', 'Check your notes, fix a clear typo, and write the fix down'],
          right: 3,
          why: 'Fix only what you can show was an error, and record the fix so anyone can see what you did. Deleting or guessing hides it.',
        },
      },
      {
        check: {
          ask: 'Your first 10 answers favor $12. You are tempted to stop. What should you do?',
          replies: ['Stop: the pattern is clear', 'Keep going to the planned sample size', 'Ask only people likely to say yes', 'Drop the $6 price'],
          right: 1,
          why: 'Stopping when the data look good is a trap. Ten answers are noisy, so keep to the sample size you decided in advance.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The yes share',
          prompt: 'Your log has 6 people at each price. Yes counts: $6 got 5, $8 got 4, $10 got 3 and $12 got 1. What percent said yes at $10?',
          answer: 50,
          unit: 'percent',
          hints: [
            'The share is the yes answers divided by the people asked at $10.',
            '3 ÷ 6.',
          ],
          solution: '3 yes out of 6 asked at $10 = 3 ÷ 6 = 0.5, or 50%. Small samples jump around: one more no would make it 33%.',
          after: 'Fifty percent. And you can see how one answer moves it by a sixth.',
        },
      },
      {
        code: {
          title: 'The words you will say',
          kind: 'write',
          prompt: 'Write the short script you will read to each person: your product, the one price, the yes or no question, and a line that answers are anonymous.',
          starter: 'Hey, what do you think about my stuff?',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Includes a price', uses: '\\$\\d' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Says answers are anonymous', uses: 'anonymous|no names|private' },
            { name: 'Offers a yes or no choice', uses: 'yes' },
            { name: 'Not leading', lacks: 'amazing|best ever|bargain|great deal|wouldn.t you|don.t you', flags: 'i' },
          ],
          hints: [
            'Start by saying you are checking a price for something you might sell.',
            'Ask the one question with the price in it, and ask for yes or no.',
            'End with a line that no names are recorded.',
          ],
          solution: 'Hi, I am checking what to charge for something I might sell: one dozen homemade cookies. Would you buy one dozen for $8? Yes or no is fine. Your answer is anonymous. I only write down a number, a price and your yes or no. Thanks for your help.',
          review: 'Look for one price, a plain yes or no question and a promise of privacy, with no pushing.',
          after: 'Fair, short and private. If you read that to everyone, your answers are comparable.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you rotate the prices among people instead of choosing who gets which.',
          look: ['random', 'bias', 'friends', 'price', 'fair'],
          model: 'If I chose, I might give the low prices to my friends, and then price would be mixed up with who likes me. A rotation gives each price a similar group, so differences in yes answers come from the price.',
        },
      },
      { say: 'Your homework is the real thing: ask at least 24 people and log every answer. Next time we turn the yes shares into a demand line.' },
    ],
    recap: [
      'Ask every person the same words, with one price each, rotated so the groups are alike.',
      'Record each answer right away. Keep the raw log, and clean a copy with every fix written down.',
      'Never drop an unwelcome answer, and never stop early because the pattern looks good.',
      'Check the data first: balanced counts, valid prices and answers, mixed sources.',
    ],
    words: [
      { term: 'random assignment', means: 'giving each person a price by chance or fixed rotation, not by choice' },
      { term: 'bias', means: 'a way the data lean from the truth' },
      { term: 'yes share', means: 'the yes answers divided by the people asked at one price' },
      { term: 'data cleaning', means: 'fixing clear errors in a copy of the data, with each fix noted' },
      { term: 'stopping rule', means: 'the sample size you decide on in advance' },
    ],
    homework: {
      deed: 'Ask at least 24 people your price question and log every answer',
      how: '1. Open your sheet from last time. 2. Use your script and your rotation, so each person sees one price. 3. Ask at least 24 adults, six at each price, in person or by a message you write yourself. It can take a few days. 4. Log each answer right after you ask, with a number for an ID and never a name. 5. On the summary tab, count the people and the yes answers at each price and work out each yes share. 6. Save a screenshot of the log with only IDs showing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'econ201-15',
    title: 'Project: fit the demand line, find the price, test it',
    minutes: 14,
    goals: [
      'Turn yes shares into a demand line and find the best price',
      'Stress-test the answer against cost, noise and range',
      'Say honestly what the survey cannot tell you',
    ],
    steps: [
      {
        say: 'You have data. Today you turn it into a recommendation, then try to break your own answer. That second part separates analysis from wishful thinking.',
        board: {
          title: 'ECON 201 · Lesson 15: Find the price, test it',
          lines: [
            'Turn yes shares into a demand line',
            'Find the price where MR = MC',
            'Stress-test the answer',
            'Improve the study',
          ],
        },
      },
      {
        say: 'Here is a sample from a made-up study of a cookie dozen with a cost of $4. Ten people at each price. The yes share per hundred is the quantity.',
        board: {
          title: 'Step 1: the yes share is demand',
          lines: [
            'Price:                  $6    $8    $10   $12',
            'Yes out of 10:           8     6      4     2',
            'Per 100 people shown:   80    60     40    20',
            'Q = buyers per 100 people shown',
            'Fit a line: =SLOPE and =INTERCEPT in Sheets',
          ],
        },
      },
      { say: 'The slope is −10 per dollar and the intercept is 140, so Q = 140 − 10P. At $6 that is 80 and at $12 it is 20. Real data will be messier than this one.' },
      {
        say: 'Now it is lesson 9 again. Invert the line, set MR equal to MC, and read the price from demand. Use the shortcut to check yourself.',
        board: {
          title: 'Step 2: the best price',
          lines: [
            'Q = 140 − 10P   gives   P = 14 − Q/10',
            'MR = 14 − Q/5.   MC = $4:   Q = 50',
            'P = 14 − 5 = $9',
            'Shortcut: (14 + 4) ÷ 2 = $9 ✓',
            'Profit per 100 shown: (9 − 4) × 50 = $250',
          ],
        },
      },
      { say: 'Check where $9 sits. It is between the tested $8 and $10, so in range. Profit at $8 is 4 × 60 = $240 and at $10 it is 6 × 40 = $240. $9 beats both.' },
      {
        say: 'Now try to break it. A recommendation that survives your own attack is worth more than one you never tested. Work through this list.',
        board: {
          title: 'Step 3: try to break it',
          lines: [
            'Does the line fit? Look at the chart. Try =RSQ',
            'Is the best price inside the tested range?',
            'What if MC is $1 higher? Recompute.',
            'What if one more person said no? Recompute.',
            'Would people really buy, or only say they would?',
          ],
        },
      },
      { say: 'Cost: if MC were $5, the best price would be (14 + 5) ÷ 2 = $9.50. A dollar more of cost moves the price fifty cents. Cost errors pass on in half.' },
      { say: 'Noise: with ten per price, one answer moves a share ten points. Flip one yes to a no at $10 and re-fit. If the best price jumps a lot, say so.' },
      { say: 'The big caveat: stated answers are not real buying. People say yes more often than they pay. The ranking of prices is safer than the exact number.' },
      { say: 'To improve it, narrow the range around your best price and ask more people. Or ask five people to sign up on a pre-order list. Say what you did.' },
      { say: 'Write your limits as you go. A clean chart, one best price, a range of reasonable prices and three honest limits make a result an employer can trust.' },
      {
        check: {
          ask: 'Demand per 100 shown is Q = 130 − 10P and MC is $3. What is the best price?',
          replies: ['$6', '$10', '$13', '$8'],
          right: 3,
          why: 'The price is halfway between the choke price, 130 ÷ 10 = $13, and MC: (13 + 3) ÷ 2 = $8. Check: Q = 50, margin $5, profit per 100 = $250.',
        },
      },
      {
        check: {
          ask: 'Your line says the best price is $15, but you only tested $6 to $12. What now?',
          replies: ['Test prices near $15 before trusting it', 'Report $15 as the answer', 'Drop the project', 'Pick $12 and say nothing'],
          right: 0,
          why: 'A line fitted on $6 to $12 says little about $15. Ask a new group at prices around $15 before you rely on it.',
        },
      },
      {
        check: {
          ask: 'Under linear demand, MC rises by $2. By how much does the best price move?',
          replies: ['$0', '$4', '$1', '$2'],
          right: 2,
          why: 'The best price is half the sum of the choke price and MC, so a $2 rise in MC moves it $1. Half the cost change is passed on.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The best price from fresh data',
          prompt: 'Prices of $4, $6, $8 and $10 had yes shares of 90, 70, 50 and 30 per 100. The line is Q = 130 − 10P and MC is $3. What is the best price, in dollars?',
          answer: 8,
          unit: 'dollars',
          hints: [
            'The choke price is where Q = 0: 130 ÷ 10.',
            'Halfway between that and MC: (13 + 3) ÷ 2.',
          ],
          solution: 'Choke price = 130 ÷ 10 = $13. Best price = (13 + 3) ÷ 2 = $8. Q = 130 − 80 = 50 and profit per 100 shown = (8 − 3) × 50 = $250. $8 was tested, so it is in range.',
          after: 'Eight dollars, and it was one of the prices tested.',
        },
      },
      {
        solve: {
          title: 'If the cost was wrong',
          prompt: 'Same line, Q = 130 − 10P. You charge $8, but the true cost is $5, not $3. What is the profit per 100 people shown, in dollars?',
          answer: 150,
          unit: 'dollars',
          hints: [
            'At $8, Q = 130 − 80 = 50 buyers per 100.',
            'The margin is now 8 − 5.',
          ],
          solution: 'Q = 50 buyers. Margin = 8 − 5 = $3. Profit per 100 = 50 × 3 = $150. The best price at cost $5 would be (13 + 5) ÷ 2 = $9, with profit (9 − 5) × 40 = $160. A $10 gap in profit for a wrong cost: the top is flat.',
          after: 'A hundred fifty, against 160 at the best price. A flat top forgives small errors.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the three biggest limits of your own survey and what each might do to your answer.',
          example: 'Small sample, so the price could be off by a dollar. People say yes more than they buy, so demand is overstated. I asked friends, who may be kinder than strangers.',
        },
      },
      { say: 'Next time you finish: the memo, the chart, and how to put it on a résumé and say it in an interview.' },
    ],
    recap: [
      'The yes share at each price, per 100 people shown, is demand. Fit it with =SLOPE and =INTERCEPT.',
      'With linear demand and constant cost, the best price is halfway between the choke price and MC. Profit per 100 = margin × buyers.',
      'Stress-test: range, cost, noise and the gap between stated and real behavior. A flat top forgives small errors.',
      'Improve it by narrowing the range, asking more people, or asking for a pre-order sign-up. Say what you did.',
    ],
    words: [
      { term: 'choke price', means: 'the price at which demand falls to zero, the price intercept of the line' },
      { term: 'sensitivity check', means: 'recomputing the answer with a changed input to see how much it moves' },
      { term: 'R-squared', means: 'a number from 0 to 1 for how closely a line fits the points; =RSQ in Sheets' },
      { term: 'stated demand', means: 'what people say they would buy, which tends to overstate what they do buy' },
      { term: 'pre-order list', means: 'a sign-up of people who say they will buy, a firmer signal than a survey yes' },
    ],
    homework: {
      deed: 'Fit your demand line, find your best price and stress-test it',
      how: '1. In your sheet, compute the yes share per 100 at each price. 2. Use =SLOPE and =INTERCEPT to fit Q = a − bP, and make a scatter chart with a trendline. 3. Find the best price with MR = MC and check it with (a ÷ b + MC) ÷ 2, where a ÷ b is the choke price. 4. Check it three ways: is it inside your tested prices, what if MC is $1 higher, and what if one answer flipped? 5. Write three honest limits. 6. If the best price is at the edge of your range, note the follow-up survey you would run. Save the sheet.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'econ201-16',
    title: 'Project: write it up, show it, put it on a résumé',
    minutes: 14,
    goals: [
      'Write a one-page memo and a clear, honest chart of your study',
      'Describe the project on a résumé without claiming more than you did',
      'Tell it in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'A project nobody can see is hard to use. Today you finish yours: a one-page memo, a clean chart, a line for your résumé, and a way to say it out loud.',
        board: {
          title: 'ECON 201 · Lesson 16: Finish and show it',
          lines: [
            'The one-page memo',
            'A clear, honest chart',
            'A résumé line you can defend',
            'The interview answer, and what to learn next',
          ],
        },
      },
      {
        say: 'Start with the memo. Lead with the answer. A reader should know your price and the main reason after one glance.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Question: what price for my product?',
            'Method: survey of N people, four prices, one each',
            'Result: best price $9, about $250 profit per 100 shown',
            'Limits: small sample, stated answers, not real sales',
            'Next step: a small real test',
          ],
        },
      },
      { say: 'Then the method in two sentences, the main number, the limits and a next step. Keep it to one page. Short and checked beats long and impressive.' },
      {
        say: 'The chart: price along the bottom, yes share up the side, both axes labeled, your points, your fitted line and your best price marked.',
        board: {
          title: 'A fair chart',
          lines: [
            'Price along the bottom, yes share up the side',
            'Both axes labeled, with units',
            'Every point shown, with the number of people',
            'The fitted line, and the best price marked',
            'Axis from zero. No 3D, no decoration.',
          ],
        },
      },
      { say: 'Show the data honestly. Say how many people stand behind each point. If a point sits far off the line, leave it. Never trim an axis to steepen it.' },
      {
        say: 'Next, your résumé. A good line has an action verb, what you did, a number, and a result. It must also be true to the letter.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb + what you did + numbers + result',
            'Surveyed 24 people at four prices to estimate demand;',
            'fit a linear model in Google Sheets; projected that a',
            '$9 price beats my $12 guess by 56% in profit per 100',
            'Only claim what you did. Say “stated demand”, not “sales”.',
          ],
        },
      },
      { say: 'Numbers make it real, but they must be yours. If you asked 24 people, say 24. A profit figure projected from stated answers needs the word projected.' },
      { say: 'A portfolio is simply a place to show it: a shared folder or a personal page with the memo, the chart and the anonymized sheet. Remove names.' },
      {
        say: 'In an interview, answer in four beats: the problem, what you did, the result, what you learned. I asked how to price cookies, so I surveyed 24 people.',
        board: {
          title: 'The interview answer in four beats',
          lines: [
            'Problem: I wanted to price something I could sell',
            'Action: I surveyed 24 people at four prices',
            'Result: a demand line and a best price near $9',
            'Learned: stated answers overstate; I would test it',
            'Say it in about 30 seconds.',
          ],
        },
      },
      { say: 'Expect the hard question: how do you know people would really buy? Be honest: stated answers overstate demand, so I treat my price as a hypothesis.' },
      { say: 'What to learn next: ECON 301, Econometrics, teaches proper regression and how sure you can be. Spreadsheets, SQL and statistics help every economist.' },
      { say: 'The same skill appears at work as price testing and A/B testing. Giving people prices by chance, as you did, is how many company experiments work.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Raised a company’s profit 56%', 'Expert in pricing with real sales data', 'Helped with a survey', 'Surveyed 24 people at four prices; projected $9 would earn 56% more than my $12 guess'],
          right: 3,
          why: 'It names the method, the sample size and the projection, and claims nothing beyond it. The others invent an employer, invent sales or say nothing.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “How do you know people would really pay $9?” What is the best answer?',
          replies: ['The survey proves it', 'Stated answers overstate demand, so $9 is a hypothesis I would test with a few real sales', 'No one can ever know', 'Surveys are useless'],
          right: 1,
          why: 'It is honest about the limit and shows the next step. Overclaiming and giving up both sound weaker.',
        },
      },
      {
        check: {
          ask: 'Which chart choice is the most honest?',
          replies: ['Start the vertical axis at 50 so the slope looks steeper', 'Hide the points and show only the line', 'Label both axes, show every point and the line, and start the axis at zero', 'Use 3D bars'],
          right: 2,
          why: 'Labeled axes, all the points and an axis from zero let a reader judge for herself. The others make the slope look bigger or hide the data.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The number for your résumé',
          prompt: 'Profit per 100 people at your best price, $9, is $250. At your first guess of $12 it is $160. By what percent is the $9 profit higher? (Use the percent to two places.)',
          answer: 56.25,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The gain is 250 − 160.',
            'Divide the gain by the starting figure, 160.',
          ],
          solution: 'Gain = 250 − 160 = 90. 90 ÷ 160 = 0.5625, or 56.25% higher. It is a projection from stated answers, so the résumé line must say projected.',
          after: 'Fifty-six percent, and the word projected goes with it.',
        },
      },
      {
        code: {
          title: 'Two résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines about your project. Start each with an action verb, use real numbers, and make one of them say what the result rests on (a small sample or stated answers).',
          starter: 'Did a survey about prices.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two paragraphs, one per line', paragraphs: [2, 4] },
            { name: 'Each line starts with an action verb', count: '^[-•*]?\\s*(Surveyed|Designed|Ran|Built|Estimated|Analyzed|Conducted|Created|Projected|Fit)', min: 2, flags: 'im' },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Names the basis of the result', uses: 'stated|small sample|survey' },
            { name: 'Avoids vague filler', lacks: 'responsible for|helped|assisted|worked on', flags: 'i' },
          ],
          hints: [
            'Start each line with a verb such as Surveyed, Estimated or Projected.',
            'Put in a number from your own study: how many people, how many prices, the best price.',
            'Say what the claim rests on: stated answers or a small sample.',
          ],
          solution: 'Surveyed 24 adults at four prices to estimate demand for homemade cookies, fitting a linear model in Google Sheets.\n\nProjected a $9 price would earn about 56% more per 100 people than my first guess of $12, based on stated answers from a small sample.',
          review: 'Look for strong verbs, real numbers and a clear statement of what the claim rests on.',
          after: 'Strong verbs, real numbers and an honest basis. An employer can trust that.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would describe your price study in a 30-second interview answer.',
          look: ['problem', 'survey', 'price', 'result', 'learned'],
          model: 'I wanted to price something I could sell, so I surveyed 24 people at four prices, fit a demand line and found a price near $9. The survey overstates demand, so I would test it with real sales next.',
        },
      },
      { say: 'That is your project, done and yours to keep. You used choice, cost, market power and welfare to answer a real question about a real price. Well done.' },
    ],
    recap: [
      'A one-page memo leads with the answer, then the method, the main number, the limits and a next step.',
      'A fair chart has labeled axes, every point, the fitted line and an axis from zero. Say how many people stand behind each point.',
      'A résumé line has a verb, what you did, a number and a result, and claims only what is true. Say projected and stated where they apply.',
      'In an interview: the problem, what you did, the result, what you learned. Be honest about the limits.',
    ],
    words: [
      { term: 'memo', means: 'a short document giving a reader a decision, the reason and the limits' },
      { term: 'portfolio', means: 'a place to show your work, such as a shared folder or personal page' },
      { term: 'projection', means: 'an estimate of what would happen, based on the data you have' },
      { term: 'A/B test', means: 'an experiment that shows two groups different versions to see which does better' },
      { term: 'hypothesis', means: 'a claim you have reason to believe but still need to test' },
    ],
    homework: {
      deed: 'Finish your memo, chart and résumé line, and share them with one person',
      how: '1. Write a one-page memo: question, method, result, limits, next step. Lead with your best price. 2. Make a clean chart: labeled axes, your points, your line, your best price marked. 3. Write two résumé lines using real numbers from your study, with the word projected or stated where it applies. 4. Remove names from anything you show. 5. Send the memo and chart to one person you trust and ask for one comment. 6. Save everything in a folder with your sheet.',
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
  {
    ask: 'A consumer has U = x^0.4 · y^0.6, income $100, px = $2 and py = $5. Using y = (1 − a)·m ÷ py, how many units of y does she buy?',
    replies: ['20', '12', '60', '8'],
    right: 1,
    why: 'She spends 0.6 of her income on y: 0.6 × 100 = $60, and 60 ÷ 5 = 12 units. Twenty is her x, and the budget check closes: 40 + 60 = 100.',
  },
  {
    ask: 'In a price survey you show each person only one of the four prices. Why?',
    replies: ['It makes the survey shorter', 'It lets you ask fewer people', 'It makes people say yes more often', 'So an earlier price does not anchor the answer to a later one'],
    right: 3,
    why: 'A person who has seen $6 judges $12 against it. Showing one price each makes every answer a clean measure of that price.',
  },
  {
    ask: 'The price is $15. At her output, average variable cost is $17, and she owes $40 of fixed cost either way. What should she do this month?',
    replies: ['Shut down: price is under AVC, so producing loses more than the $40', 'Produce: any positive price is worth it', 'Produce: price covers the fixed cost', 'Shut down only if she has a profit'],
    right: 0,
    why: 'Revenue falls short of variable cost, so each unit made loses money on top of the fixed cost. Closed, she loses just the $40.',
  },
  {
    ask: 'Demand is P = 100 − Q and three identical firms each have marginal cost $10 and choose quantities together (Cournot). What is the price?',
    replies: ['$55', '$40', '$32.50', '$28'],
    right: 2,
    why: 'P = (a + n·c) ÷ (n + 1) = (100 + 30) ÷ 4 = $32.50. One firm would charge 55, two 40, four 28.',
  },
  {
    ask: 'Demand is Qd = 80 − 2P and supply is Qs = 2P. A $8 tax is put on sellers. By how much does the price buyers pay rise?',
    replies: ['$8', '$6', '$4', '$2'],
    right: 2,
    why: 'No tax: P = 20. With the tax: 80 − 2Pb = 2(Pb − 8) gives Pb = 24, which is $4 more. The slopes are equal, so each side bears half.',
  },
  {
    ask: 'A price test ran from $20 to $35. The fitted line says the best price is $48. What is the sound next step?',
    replies: ['Test prices nearer $48 before relying on it', 'Use $48 at once', 'Ignore the data and keep the old price', 'Say that demand is perfectly inelastic'],
    right: 0,
    why: 'The line was fitted on $20 to $35 and says little about $48. Test closer to it first.',
  },
  {
    ask: 'A 30% firm and a 20% firm in a market merge. By how much does the HHI rise?',
    replies: ['600', '1,200', '500', '2,500'],
    right: 1,
    why: 'The rise is 2 × 30 × 20 = 1,200. Adding the shares gives 50, and squaring that, 2,500, counts the old squares too.',
  },
  {
    ask: 'A city caps rents at $900 where the market rent is $1,200. At the cap, 70,000 apartments are demanded and 50,000 are supplied. How many are rented?',
    replies: ['70,000', '60,000', '50,000', '20,000'],
    right: 2,
    why: 'Under a binding cap the short side sets the trades. Owners offer only 50,000, so 50,000 are rented. Twenty thousand is the shortage.',
  },
  {
    ask: 'A shop has sales of $8,000, variable costs of $5,000 and unavoidable fixed costs of $3,400. It shows a $400 loss. What is the best advice for this month?',
    replies: ['Close: it shows a $400 loss', 'Close: fixed costs exceed profit', 'Stay open: it is not losing money', 'Stay open: sales cover variable costs and give $3,000 toward fixed costs'],
    right: 3,
    why: 'Closed, it would lose all $3,400 of fixed costs. Open, it loses only $400, since contribution is $3,000.',
  },
  {
    ask: 'Your survey gives demand per 100 people shown of Q = 120 − 10P, and one unit costs $2. What price maximizes profit?',
    replies: ['$6', '$7', '$10', '$12'],
    right: 1,
    why: 'The choke price is 120 ÷ 10 = $12. The best price is halfway between it and MC: (12 + 2) ÷ 2 = $7.',
  },
];
