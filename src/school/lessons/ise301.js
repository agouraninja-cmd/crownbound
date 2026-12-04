// ISE 301 — Operations Research. Professor Yusuf Tarhan, the Wing & Wave Room,
// in the Survey Hall. Four lessons and the final test; the shape is written at
// the top of ./index.js. One running case — a boatyard that builds kayaks and
// canoes — is modeled, graphed, pivoted and probed across the four lessons.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ise301-1',
    title: 'Modeling a decision as a linear program',
    minutes: 12,
    goals: [
      'Name the decision variables, the objective and the constraints of a problem',
      'Write a plain-words decision as a linear program',
      'Test a plan for feasibility and compute its profit',
    ],
    steps: [
      {
        say: "Welcome to Operations Research. Every factory, airline and hospital has more things it wants than it can afford. This class is how you choose well.",
        board: {
          title: 'A decision, written as math',
          lines: [
            'Decision variables: what you get to choose',
            'Objective: the one number to make big (or small)',
            'Constraints: the limits you cannot break',
            'Non-negativity: you cannot build −3 boats',
          ],
        },
      },
      { say: "Look at the planning board. Where the colored strings bunch up, orders are stuck. Often the best plan is a simple change, but you have to find it." },
      { say: "We will use one case all week. A boatyard builds kayaks and canoes. Its labor and plywood are limited. How many of each should it build?" },
      {
        say: "Here are the facts. Copy them down. Every model starts as a table like this.",
        board: {
          title: 'The boatyard, one week',
          lines: [
            'Kayak: profit $50, 3 labor hours, 1 sheet of plywood',
            'Canoe: profit $40, 2 labor hours, 1 sheet of plywood',
            'Available: 120 labor hours and 50 sheets of plywood',
            'Goal: the most profit this week',
          ],
        },
      },
      { say: "Step one: decide what you control. Let x be the number of kayaks built and y the number of canoes. Those are the decision variables." },
      { say: "Step two: the objective. A kayak earns $50 and a canoe $40, so total profit is 50x + 40y. We want that number as big as possible." },
      { say: "Step three: the limits. A kayak takes 3 labor hours, a canoe 2, and we have 120. So 3x + 2y must stay at or below 120. Plywood works the same way." },
      {
        say: "Put it together. This is a linear program, or LP. Learn to write this on a blank page; it is the skill the whole class rests on.",
        board: {
          title: 'The model',
          lines: [
            'maximize  Z = 50x + 40y',
            'labor:    3x + 2y ≤ 120',
            'plywood:  x + y ≤ 50',
            'x ≥ 0,  y ≥ 0',
          ],
        },
      },
      {
        check: {
          ask: 'A bakery uses 20 oven-minutes per loaf (L) and 30 per cake (C). The oven runs 600 minutes a day. Which constraint is right?',
          replies: ['20L + 30C ≥ 600', '20C + 30L ≤ 600', '20L + 30C ≤ 600', '50(L + C) ≤ 600'],
          right: 2,
          why: 'Oven time used is 20 per loaf plus 30 per cake, and it cannot pass what you have: ≤ 600. A swapped coefficient or a ≥ sign states a different problem.',
        },
      },
      {
        say: "Why linear? Each variable stands alone, to the first power, times a number. No x squared, no x times y. That carries four honest assumptions.",
        board: {
          title: 'What linear really assumes',
          lines: [
            'Proportional: twice the boats, twice the hours',
            'Additive: totals are plain sums, no interaction',
            'Divisible: 2.5 kayaks is allowed (for now)',
            'Certain: the numbers are treated as known',
          ],
        },
      },
      {
        check: {
          ask: 'A supplier charges $10 per unit for the first 100 units but $8 per unit after that. Is total cost, as a function of units, a linear term?',
          replies: ['Yes, it is just price times units', 'No, the price per unit changes, so it is not proportional', 'Yes, because the price only goes down', 'No, because it has a dollar sign'],
          right: 1,
          why: 'A discount that starts after 100 units breaks proportionality: the cost per unit is not constant. Models like this need extra tools, such as the yes-or-no variables of lesson 4.',
        },
      },
      { say: "A plan is a pair of numbers, x and y. It is feasible if it meets every constraint. It is optimal if it is feasible and no feasible plan earns more." },
      {
        lab: {
          title: 'Test plans on the planning board',
          at: 0,
          intro: "Come over to the demonstration table. We have laid the boatyard on the planning board: a string for labor, a string for plywood, and a profit tag.",
          steps: [
            { do: 'Hang the plan: 15 kayaks, 25 canoes', see: 'Labor string reads 95 of 120 hours. Plywood reads 40 of 50 sheets. Both are slack, so the plan is feasible. The profit tag reads $1,750.' },
            { do: 'Try 30 kayaks, 25 canoes', see: 'Both strings pull past their pegs and the board lights red: labor needs 140 hours and plywood 55 sheets. The plan is not feasible.' },
            { do: 'Read which limit is broken', ask: 'Which of the two limits does 30 kayaks and 25 canoes break?', replies: ['Labor only', 'Plywood only', 'Both', 'Neither'], right: 2, why: 'Labor: 3(30) + 2(25) = 140, over 120. Plywood: 30 + 25 = 55, over 50. Check every constraint, not just the first one you try.' },
            { do: 'Try 20 kayaks, 30 canoes', see: 'Labor reads exactly 120 and plywood exactly 50. Both strings are tight and the profit tag shows $2,200, more than the first plan. Remember this one.' },
          ],
          record: 'Pick your own plan. Write its labor use, plywood use and profit, and say whether it is feasible.',
          after: "Notice what the board did: it checked limits and added profit. That is all a model does. The cleverness is in finding the best plan, next lesson.",
        },
      },
      {
        solve: {
          title: 'Check a plan',
          prompt: "A plan builds 18 kayaks and 22 canoes. How many labor hours does it use? (It is feasible for labor only if the answer is 120 or less.)",
          answer: 98,
          unit: 'hours',
          hints: [
            'Kayaks use 3 hours each, so 18 kayaks use 54 hours.',
            'Canoes use 2 hours each: 22 × 2 = 44. Add the two.',
          ],
          solution: 'Labor = 3x + 2y = 3(18) + 2(22) = 54 + 44 = 98 hours, which is under 120. Plywood: 18 + 22 = 40, under 50. So the plan is feasible, with profit 50(18) + 40(22) = $1,780.',
          after: "Feasible, but $1,780 is below the $2,200 plan. Feasible is not the same as best.",
        },
      },
      {
        say: "Not every model maximizes. Often you minimize cost and meet a need. The needs become 'at least' constraints, so the sign flips to ≥.",
        board: {
          title: 'A minimizing model',
          lines: [
            'Food bank mixes cans A and B, wants cheapest mix',
            'minimize  C = 2a + 3b      (dollars)',
            'protein:  10a + 20b ≥ 60     (grams needed)',
            'a ≥ 0,  b ≥ 0',
          ],
        },
      },
      { pause: "Any questions so far? The hard part is not the solving. It is turning a messy situation into variables, a goal and limits." },
      {
        note: {
          prompt: "Think of a decision in your own week with a limit on it. Write the variables, the goal and one constraint.",
          example: 'Hours: study x, work y. Goal: maximize money. Constraint: x + y ≤ 14 hours.',
        },
      },
      { say: "Writing the model is half the job. Next time we solve it three ways: by graph, by simplex, and by spreadsheet." },
    ],
    recap: [
      'A linear program has decision variables, one linear objective, and linear constraints with x and y at least zero.',
      'Write each constraint as (use per unit × units) ≤ (supply) for limits, or ≥ for needs.',
      'A plan is feasible if it meets every constraint; it is optimal if no feasible plan scores better.',
      'Linear means proportional and additive. A price break or an interaction term is not linear.',
    ],
    words: [
      { term: 'decision variable', means: 'A number you get to choose, like how many kayaks to build.' },
      { term: 'objective function', means: 'The quantity to maximize or minimize, written in the variables.' },
      { term: 'constraint', means: 'A limit or requirement the plan must satisfy.' },
      { term: 'feasible', means: 'Meeting every constraint.' },
      { term: 'optimal', means: 'Feasible and best by the objective.' },
      { term: 'linear program', means: 'An optimization with a linear objective and linear constraints.' },
    ],
    homework: {
      deed: 'Write a linear program for a real choice in your week',
      how: 'Pick a choice with two options and a limit, such as hours between study and work or money between two goals. On paper, write the variables with units, the objective, and at least two constraints. Pick one plan and check that it is feasible.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ise301-2',
    title: 'Solving by graph, simplex and spreadsheet',
    minutes: 13,
    goals: [
      'Find the optimal plan of a two-variable LP by graphing its corners',
      'Follow simplex pivots, including the ratio test, on a small tableau',
      'Set up the same LP in a spreadsheet solver',
    ],
    steps: [
      {
        say: "Last time we wrote the model. Now we solve it three ways: a graph for two variables, simplex for any size, a spreadsheet when you want it fast.",
        board: {
          title: 'Three ways to the same plan',
          lines: [
            'Graph: draw the region, check the corners',
            'Simplex: walk from corner to better corner',
            'Spreadsheet: let a solver do the walking',
            'Model: max 50x + 40y, 3x + 2y ≤ 120, x + y ≤ 50',
          ],
        },
      },
      { say: "Start with the graph. Draw labor, 3x + 2y = 120. It crosses the axes at (40, 0) and (0, 60). Everything on the origin's side is allowed." },
      { say: "Plywood, x + y = 50, crosses at (50, 0) and (0, 50). The feasible region is where every allowed side overlaps. It is a polygon." },
      {
        say: "The labor and plywood lines cross at (20, 30). Now list the polygon's corners and the profit at each. Copy this table.",
        board: {
          title: 'Corner points',
          lines: [
            '(0, 0)    Z = 0',
            '(40, 0)   Z = 2000',
            '(20, 30)  Z = 1000 + 1200 = 2200   ← best',
            '(0, 50)   Z = 2000',
          ],
        },
      },
      { say: "Why corners? Profit 50x + 40y = Z is a straight line. Slide it outward and Z grows. It last touches the region at a corner, or an edge on a tie." },
      {
        lab: {
          title: 'Slide the profit line',
          at: 0,
          intro: "Back to the table. The graph board has a steel ruler for the profit line, and pegs at the feasible region's corners.",
          steps: [
            { do: 'Lay the ruler on Z = 1,000', see: 'The ruler runs from (20, 0) to (0, 25), well inside the region. There is room to push it outward and make more.' },
            { do: 'Slide it out to Z = 2,000', see: 'The ruler now passes through the corners (40, 0) and (0, 50), but the corner (20, 30) is still beyond it, so the ruler can go farther.' },
            { do: 'Push to where it last touches', ask: 'Where does the ruler last touch the region before it leaves?', replies: ['(40, 0)', '(20, 30)', '(0, 50)'], right: 1, why: 'At (20, 30) profit is 2,200, higher than the other corners. Slide any farther and no point on the ruler is inside the region.' },
            { do: 'Try Z = 2,400', see: 'The ruler lies wholly outside the region. That profit cannot be made with these limits. The best is exactly 2,200.' },
          ],
          record: 'In your words: why does the best plan always sit at a corner, and when might an entire edge be best?',
          after: "That is the geometry. Optimal plans live at corners, which is why simplex only ever visits corners.",
        },
      },
      {
        check: {
          ask: 'A feasible region has corners (0, 0), (6, 0), (4, 4) and (0, 5). Maximize x + 2y. Which corner is best?',
          replies: ['(0, 0)', '(6, 0)', '(4, 4)', '(0, 5)'],
          right: 2,
          why: 'Values: 0, 6, 12 and 10. The corner (4, 4) gives 4 + 8 = 12. Always evaluate every corner; do not trust the biggest single coordinate.',
        },
      },
      { say: "The graph stops at two variables, and real models have hundreds. Simplex does the ruler's job with algebra, walking from corner to better corner." },
      {
        say: "First turn limits into equalities by adding slack, the unused part. Then the starting corner, where you build nothing, is written as a tableau.",
        board: {
          title: 'Slack form and the first tableau',
          lines: [
            '3x + 2y + s1 = 120      x + y + s2 = 50',
            'Basis |  x     y    s1   s2 | right',
            's1    |  3     2     1    0 |  120',
            's2    |  1     1     0    1 |   50',
            'Z      | −50   −40    0    0 |    0',
          ],
        },
      },
      { say: "Rule one: pick the column with the most negative number in the Z row. That is x, at −50. It means each kayak adds $50 right now. Bring x in." },
      { say: "Rule two, the ratio test: divide each right side by its entry in the x column. Labor: 120 ÷ 3 = 40. Plywood: 50 ÷ 1 = 50. The smaller, 40, leaves." },
      {
        check: {
          ask: 'An entering column has entries 4 and 2 in two rows, with right sides 40 and 30. Which row leaves the basis?',
          replies: ['The first row, ratio 10', 'The second row, ratio 15', 'The row with the bigger right side', 'Either, they tie'],
          right: 0,
          why: 'Ratios are 40 ÷ 4 = 10 and 30 ÷ 2 = 15. The smallest ratio leaves, because going any further would push that row negative.',
        },
      },
      {
        say: "Pivot on the 3 in the labor row: divide that row by 3 and clear x from the others. Now x = 40 and Z = 2000. That is the corner (40, 0).",
        board: {
          title: 'After pivot 1: corner (40, 0)',
          lines: [
            'Basis |  x     y     s1    s2 | right',
            'x     |  1    2/3   1/3     0 |   40',
            's2    |  0    1/3  −1/3     1 |   10',
            'Z      |  0   −20/3  50/3    0 | 2000',
          ],
        },
      },
      {
        say: "Z still has a negative: −20/3 under y. Ratios: 40 ÷ (2/3) = 60 and 10 ÷ (1/3) = 30. Plywood leaves. Pivot again, and look at the bottom row.",
        board: {
          title: 'After pivot 2: optimal',
          lines: [
            'Basis | x   y    s1    s2 | right',
            'x     | 1   0     1    −2 |   20',
            'y     | 0   1    −1     3 |   30',
            'Z     | 0   0    10    20 | 2200',
            'No negatives in Z: stop. x = 20, y = 30, Z = 2200',
          ],
        },
      },
      { say: "No negatives in the Z row means no move can improve the plan. We are at (20, 30) and $2,200, as the graph said. Keep the 10 and 20 for lesson 4." },
      {
        say: "Now the shortcut. In Excel or Google Sheets, put x and y in two cells, write profit and labor use as formulas, and let Solver do the walking.",
        board: {
          title: 'Spreadsheet Solver setup',
          lines: [
            'B1, B2: kayaks and canoes (the changing cells)',
            'B4: =50*B1+40*B2        (objective: maximize)',
            'B5: =3*B1+2*B2 ≤ 120     B6: =B1+B2 ≤ 50',
            'Method: Simplex LP; make variables non-negative',
            'Solve: B1 = 20, B2 = 30, B4 = 2200',
          ],
        },
      },
      {
        solve: {
          title: 'Graph it yourself',
          prompt: 'Maximize Z = 2x + 3y subject to x + y ≤ 4, x + 3y ≤ 6, x ≥ 0, y ≥ 0. The two lines cross at (3, 1). Find the other corners and report the largest Z.',
          answer: 9,
          hints: [
            'Corners: (0, 0), (4, 0), the crossing point (3, 1), and (0, 2).',
            'Evaluate 2x + 3y at each: 0, 8, 9 and 6.',
          ],
          solution: 'The corners are (0,0), (4,0), (3,1) and (0,2). Z = 0, 8, 2(3)+3(1) = 9, and 6. The largest is 9 at (3, 1).',
          after: "Nine, at the corner (3, 1). Same method as the boats, just smaller numbers.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is checking the corners enough to solve a linear program?",
          look: ['corner', 'line', 'objective', 'slide', 'edge'],
          model: "The profit is a straight line moved outward over a flat-sided region. The last point it touches is a corner, or a whole edge when it is parallel to one, so some corner is always best.",
        },
      },
      { pause: "Any questions? The tableau looks scary the first time. Redo it from the first board; it is only arithmetic on three rows." },
    ],
    recap: [
      'The best plan of an LP is at a corner of the feasible region, so on a graph you evaluate the objective at each corner.',
      'Simplex adds slack variables and moves corner to corner, entering the most negative Z-row column.',
      'The ratio test picks the leaving row: the smallest right side divided by a positive entry.',
      'Stop when the Z row has no negatives. A spreadsheet solver does the same work with Simplex LP.',
    ],
    words: [
      { term: 'feasible region', means: 'The set of all plans that meet every constraint.' },
      { term: 'corner point', means: 'A vertex of the region, where two constraints meet.' },
      { term: 'slack variable', means: 'The unused part of a limit, added to turn ≤ into =.' },
      { term: 'tableau', means: 'The table of numbers simplex works on.' },
      { term: 'pivot', means: 'One simplex step: bring a variable in, send one out.' },
      { term: 'ratio test', means: 'Dividing right sides by entries to decide who leaves.' },
    ],
    homework: {
      deed: 'Solve an LP in a spreadsheet with Solver',
      how: 'In Excel (add the Solver add-in) or Google Sheets (Solver add-on), enter the boatyard model: changing cells, a profit formula, and two limit formulas. Run Simplex LP with non-negative variables. Confirm 20 kayaks, 30 canoes and $2,200. Then change plywood to 60 and rerun.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ise301-3',
    title: 'Transportation, assignment and networks',
    minutes: 13,
    goals: [
      'Set up and improve a transportation plan with the loop method',
      'Solve a small assignment problem by row and column reduction',
      'Find a shortest route through a network',
    ],
    steps: [
      {
        say: "Some problems have so much structure that LP has quicker cousins. Today: shipping goods, matching people to jobs, and finding the shortest route.",
        board: {
          title: 'Three structured problems',
          lines: [
            'Transportation: ship from sources to destinations',
            'Assignment: match people to jobs, one each',
            'Network: find the cheapest or shortest route',
            'All three are LPs; each has a faster way',
          ],
        },
      },
      { say: "Transportation first. Two warehouses supply three stores. Each route has a cost per unit. We want to meet every demand at the lowest total cost." },
      {
        say: "Copy this table. Costs are dollars per unit; supply and demand are units. Total supply 70 equals total demand 70, so it is balanced.",
        board: {
          title: 'Shipping costs per unit',
          lines: [
            '        S1   S2   S3 | supply',
            'A        4    6    8 |   35',
            'B        5    3    7 |   35',
            'demand  20   30   20 |   70',
          ],
        },
      },
      { say: "If supply exceeded demand, add a dummy store that absorbs the extra at zero cost. If demand exceeded supply, add a dummy warehouse." },
      {
        say: "To start, use the northwest-corner rule: fill the top-left cell as full as you can, then move right or down. It is quick, not smart.",
        board: {
          title: 'Starting plan, northwest corner',
          lines: [
            'A→S1 20,  A→S2 15      (A is used up)',
            'B→S2 15,  B→S3 20      (B ships the rest)',
            'Cost = 20(4) + 15(6) + 15(3) + 20(7)',
            '     = 80 + 90 + 45 + 140 = $355',
          ],
        },
      },
      { say: "Can we do better? Try an empty route, A→S3, which costs 8. To keep the supplies and demands right, we shift units around a loop." },
      {
        check: {
          ask: 'Loop: add 1 unit on A→S3, drop 1 on A→S2, add 1 on B→S2, drop 1 on B→S3. Costs are 8, 6, 3 and 7. What is the cost change per unit moved?',
          replies: ['+2', '−2', '−4', '+10'],
          right: 1,
          why: 'The two added routes cost 8 + 3 = 11. The two dropped ones save 6 + 7 = 13. Net change is 11 − 13 = −2 dollars per unit, so the loop saves money.',
        },
      },
      { say: "Each unit moved saves $2. The most we can move is the smallest amount on a route we are reducing: A→S2 has 15, B→S3 has 20, so 15. Savings: 30." },
      {
        say: "The new plan costs $325. To prove it is best, test the other empty cells the same way. A positive result means opening that route would cost more.",
        board: {
          title: 'The improved plan',
          lines: [
            'A→S1 20, A→S3 15, B→S2 30, B→S3 5   Cost $325',
            'Empty A→S2: 6 − 8 + 7 − 3 = +2',
            'Empty B→S1: 5 − 7 + 8 − 4 = +2',
            'All changes ≥ 0, so $325 is optimal',
          ],
        },
      },
      { say: "Networks are everywhere: pipes, data links, flights, supply chains. Each arc carries a cost, a time or a capacity, and we route through them." },
      {
        lab: {
          title: 'Shortest route by string',
          at: 0,
          intro: "At the table we built the road network from string: pegs for towns, each string cut to its road's length. Let's find the shortest way from S to T.",
          steps: [
            { do: 'Tie the strings to the town pegs', see: 'Nine strings join S, A, B, C, D and T, cut to scale: S–B 2, S–A 4, B–A 1, A–C 5, A–D 9, B–C 9, C–D 2, C–T 6, D–T 3. Each string is one road.' },
            { do: 'Hold S and T and pull them apart', see: 'Slack strings drop away. One chain stays tight and straight, pulling S to T through B, A, C and D. The tight chain is the shortest route.' },
            { do: 'Measure the tight chain', ask: 'Lengths are S–B 2, B–A 1, A–C 5, C–D 2, D–T 3. How long is the route?', replies: ['11', '13', '15'], right: 1, why: 'Add the segments: 2 + 1 + 5 + 2 + 3 = 13. The direct-looking route S–A–C–T is 4 + 5 + 6 = 15, longer.' },
            { do: 'Lengthen the B–A string by 5', see: 'The old chain goes slack, because B–A is now 6. A new tight chain forms through A directly from S: S–A–C–D–T, 4 + 5 + 2 + 3 = 14.' },
          ],
          record: 'Write the shortest-path rule in your words: how does the tight string pick the best route?',
          after: "A string finds a shortest path without arithmetic. Dijkstra's algorithm does the same thing with a list of best-known distances.",
        },
      },
      {
        say: "Now assignment. Three workers, three jobs, each worker gets exactly one job. Cost is minutes. Greedy fails here, so we use row and column reduction.",
        board: {
          title: 'Minutes for each worker on each job',
          lines: [
            '       J1   J2   J3',
            'Ana     5   11    6',
            'Ben     7    8   10',
            'Cy      4   12    9',
          ],
        },
      },
      { say: "Greedy, in order: Ana takes her cheapest job J1, Ben takes J2, Cy is left with J3 at 9. Total 5 + 8 + 9 = 22. We can beat that." },
      { say: "Greedy fails because the cheapest job for Ana may be the only good one for Cy. A global plan beats local choices; that is the point of this field." },
      { say: "Subtract each row's smallest number from that row, then each column's smallest from that column. Then look for one zero in every row and column." },
      {
        check: {
          ask: 'After reducing, the zeros are: Ana in J1 and J3, Ben in J1 and J2, Cy only in J1. Which assignment uses one zero per row and column?',
          replies: ['Ana J1, Ben J2, Cy J3', 'Ana J3, Ben J2, Cy J1', 'Ana J1, Ben J3, Cy J2', 'Ana J2, Ben J1, Cy J3'],
          right: 1,
          why: 'Cy has only the J1 zero, so Cy takes J1. Ben then takes J2, and Ana takes J3. Original costs: 6 + 8 + 4 = 18, better than greedy 22.',
        },
      },
      {
        solve: {
          title: 'Shortest route',
          prompt: 'Roads (minutes): Depot–X 3, Depot–Y 5, X–Y 1, X–Z 6, Y–Z 2, Y–Store 7, Z–Store 3. What is the shortest time from the Depot to the Store?',
          answer: 9,
          unit: 'minutes',
          hints: [
            'Try Depot–X–Y first: 3 + 1 = 4 minutes to reach Y.',
            'From Y go to Z (2) then the Store (3): 4 + 2 + 3.',
          ],
          solution: 'Depot–X–Y–Z–Store costs 3 + 1 + 2 + 3 = 9. Others: Depot–Y–Z–Store 10, Depot–X–Y–Store 11, Depot–X–Z–Store 12. The shortest is 9.',
          after: "Nine minutes, by the route with the most stops. Always check every route.",
        },
      },
      { pause: "Any questions? Spreadsheet solvers can run all three. Many logistics tools hide exactly these models under a map." },
      {
        note: {
          prompt: "Name something in daily life that is a transportation, assignment or shortest-route problem, and say which.",
          example: 'Choosing classes for four time slots is assignment; the best walk across campus is shortest path.',
        },
      },
    ],
    recap: [
      'A balanced transportation problem has total supply equal to total demand; add a dummy source or destination if it does not.',
      'Improve a shipping plan by moving units around a loop; a negative net cost means the move saves money.',
      'An assignment problem is solved by subtracting row and column minima, then choosing one zero per row and column.',
      'The shortest path in a network can be found by checking each route or with Dijkstra, which grows the best distances from the start.',
    ],
    words: [
      { term: 'transportation problem', means: 'Shipping from sources to destinations at the lowest total cost.' },
      { term: 'balanced', means: 'Total supply equals total demand.' },
      { term: 'dummy node', means: 'A made-up source or destination that balances a problem.' },
      { term: 'assignment problem', means: 'Matching people to jobs one for one at the lowest total cost.' },
      { term: 'network', means: 'Nodes joined by arcs that carry cost, distance or flow.' },
      { term: 'shortest path', means: 'The least costly route between two nodes.' },
    ],
    homework: {
      deed: 'Find the cheapest route or match for something real',
      how: 'Choose one: list four errands with times between stops and find the shortest tour by checking routes, or write a 3-by-3 table of how long three people would take for three chores and find the best match. Show your work on paper.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ise301-4',
    title: 'Integer choices and sensitivity analysis',
    minutes: 13,
    goals: [
      'Explain why rounding an LP answer can be wrong, and use branch and bound',
      'Model yes-or-no choices with binary variables',
      'Read shadow prices and ranges from a solved LP',
    ],
    steps: [
      {
        say: "Two jobs left. First, what to do when you cannot build half a boat. Second, what a solved model says beyond its answer.",
        board: {
          title: 'After the solution',
          lines: [
            'Integer choices: whole boats, yes/no decisions',
            'Rounding the LP answer can break or miss the best',
            'Shadow price: what one more unit of a limit is worth',
            'Range: how far the numbers can move first',
          ],
        },
      },
      { say: "A shipyard builds sailboats (x, profit 5 in thousands) and skiffs (y, profit 4). Steel: 6x + 4y ≤ 24. Crew weeks: x + 2y ≤ 6. Maximize 5x + 4y." },
      { say: "Solve it as an LP and you get x = 3, y = 1.5 and profit 21. Half a skiff is not something you can sell. The obvious fix is to round." },
      {
        say: "Test rounding. Round y down: (3, 1) earns 19. Round y up: (3, 2) needs 26 steel, over the 24 limit. Neither is the best whole-number plan.",
        board: {
          title: 'Rounding is a trap',
          lines: [
            'LP optimum: (3, 1.5) profit 21',
            '(3, 1): profit 19, feasible',
            '(3, 2): steel 6(3)+4(2) = 26 > 24, not feasible',
            '(4, 0): profit 20, feasible  ← best whole plan',
          ],
        },
      },
      { say: "Good news first: transportation and assignment models with whole-number data always give whole-number answers, so no rounding trouble there." },
      { say: "Rounding gave 19 when 20 was there. In other models it can give plans that are not even feasible. For whole numbers, use integer programming." },
      { say: "The usual method is branch and bound. Take the fractional variable, y = 1.5, and split in two: y ≤ 1 or y ≥ 2. No whole number lies between." },
      {
        say: "Solve each branch as an LP. y ≥ 2 gives (2, 2), profit 18, already whole. y ≤ 1 gives (3.33, 1), profit 20.67, so we split x the same way.",
        board: {
          title: 'Branch and bound',
          lines: [
            'Root: (3, 1.5)  Z = 21',
            'y ≥ 2: (2, 2)  Z = 18   whole',
            'y ≤ 1: (3.33, 1)  Z = 20.67   split x',
            'x ≤ 3: (3, 1)  Z = 19      x ≥ 4: (4, 0)  Z = 20',
            'Best whole plan: (4, 0), Z = 20',
          ],
        },
      },
      {
        check: {
          ask: 'A maximize model has LP profit 21. You hold a whole-number plan with profit 20. What is the best the integer answer could be?',
          replies: ['Exactly 21, always', 'Between 20 and 21', 'More than 21, since integers are extra', 'Exactly 20, always'],
          right: 1,
          why: 'Requiring whole numbers only removes plans, so integer profit cannot beat the LP value of 21. Having a plan at 20 sets the floor. That gap lets branch and bound stop early.',
        },
      },
      {
        say: "Binary variables are yes-or-no decisions, 1 for yes, 0 for no. They make logical rules into constraints.",
        board: {
          title: 'Yes/no choices as constraints',
          lines: [
            'z = 1 if we build the warehouse, 0 if not',
            'At most 2 of 4 projects:  z1 + z2 + z3 + z4 ≤ 2',
            'B only if A is chosen:  zB ≤ zA',
            'Shipping x only if open:  x ≤ 500 z',
          ],
        },
      },
      {
        check: {
          ask: 'Project C needs project D to be built first. With z = 1 meaning chosen, which constraint says so?',
          replies: ['zD ≤ zC', 'zC + zD ≤ 1', 'zC ≤ zD', 'zC + zD ≥ 1'],
          right: 2,
          why: 'If C is chosen (zC = 1), then zD must be at least 1. If C is not chosen, D is free. zC ≤ zD says exactly that. zD ≤ zC would be the reverse rule.',
        },
      },
      { say: "Now the second skill. In the boatyard's last tableau, the Z row held 10 and 20 under the slack columns. Those are shadow prices." },
      { say: "Managers rarely ask only for the best plan. They ask what if labor drops or a price moves. Sensitivity analysis answers without a new model." },
      {
        say: "A shadow price is how much profit rises for one more unit of a limit, as long as the same limits keep binding. Labor 10 means each hour is worth $10.",
        board: {
          title: 'Reading the solved boatyard',
          lines: [
            'Shadow price of labor: $10 per hour (valid 100 to 150)',
            'Shadow price of plywood: $20 per sheet (valid 40 to 60)',
            'Kayak profit $50 stays optimal from $40 to $60',
            'Outside a range the best plan changes',
          ],
        },
      },
      {
        lab: {
          title: 'Tilt the profit line',
          at: 0,
          intro: "Back at the graph board. The profit ruler is on a pivot so we can tilt it, which changes the kayak's profit while the canoe stays at $40.",
          steps: [
            { do: 'Set the kayak profit to $50', see: 'The ruler touches only the corner (20, 30). Its slope is between the plywood line and the labor line, so that corner holds.' },
            { do: 'Raise it to $60', see: 'The ruler lies flat against the labor edge. Both (20, 30) and (40, 0) earn $2,400, a tie. This is the edge of the range.' },
            { do: 'Raise it to $65', ask: 'Which corner now earns the most?', replies: ['(20, 30)', '(40, 0)', '(0, 50)'], right: 1, why: 'At $65: (40, 0) earns 2,600, and (20, 30) earns 1,300 + 1,200 = 2,500. Kayaks are so profitable the yard builds only kayaks.' },
            { do: 'Drop it to $35', see: 'The optimum swings to (0, 50): $2,000 of canoes beats (20, 30) at $1,900. Below $40 the plan changes.' },
          ],
          record: 'Write the range of the kayak profit that keeps 20 kayaks and 30 canoes best, and say what happens outside it.',
          after: "So the answer is stable for a kayak profit from $40 to $60, which is why managers like ranges. A plan inside its range needs no rework.",
        },
      },
      {
        solve: {
          title: 'What is more plywood worth?',
          prompt: 'A supplier offers 5 extra sheets of plywood, raising the limit from 50 to 55. The shadow price of plywood is $20 per sheet, valid from 40 to 60 sheets. How much does weekly profit rise, in dollars?',
          answer: 100,
          unit: 'dollars',
          hints: [
            'Check first that 55 is inside the valid range 40 to 60.',
            'Increase = shadow price × change = 20 × 5.',
          ],
          solution: '55 is inside 40 to 60, so the shadow price holds. Profit rises 20 × 5 = $100. Check: the new corner is (10, 45), since 3x + 2y = 120 and x + y = 55 give x = 10. Profit 50(10) + 40(45) = $2,300, up from $2,200.',
          after: "A hundred dollars, so pay the supplier less than $100 for the five sheets. Past 60 sheets the price would change.",
        },
      },
      { pause: "Any questions? Shadow prices are one of the most used ideas in the class, because they answer 'what would more of this be worth?'" },
      {
        explain: {
          ask: "In your own words: what does a shadow price tell a manager, and why does it have a valid range?",
          look: ['shadow', 'price', 'one more', 'range', 'binding', 'worth'],
          model: "A shadow price is how much the objective improves for one more unit of a limit. It holds only while the same limits stay binding; beyond the range a different corner becomes best and the price changes.",
        },
      },
    ],
    recap: [
      'Rounding an LP solution can lose the best whole-number plan or break feasibility. Use branch and bound on the fractional variable.',
      'For a maximize problem the LP value is an upper bound on the integer value; a whole plan you already hold is a lower bound.',
      'Binary variables turn yes-or-no choices into constraints: at most k, if-then, and open-before-ship.',
      'A shadow price is the profit from one more unit of a limit, good only within its range; objective ranges say when the plan changes.',
    ],
    words: [
      { term: 'integer program', means: 'An LP in which some variables must be whole numbers.' },
      { term: 'branch and bound', means: 'Splitting on a fractional variable and bounding each branch.' },
      { term: 'binary variable', means: 'A variable that is 0 or 1, for a yes-or-no choice.' },
      { term: 'shadow price', means: 'The objective gain from one more unit of a limit.' },
      { term: 'sensitivity analysis', means: 'Studying how the answer moves when the numbers change.' },
      { term: 'binding constraint', means: 'A limit that is fully used at the optimum.' },
    ],
    homework: {
      deed: 'Run sensitivity on your spreadsheet LP',
      how: 'Open the boatyard Solver sheet from lesson 2. Change plywood from 50 to 55 and note how the profit moves. Then change the kayak profit to 55, then 70. Record which plans changed and compare with the ranges you learned.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bakery makes loaves (profit $2) and cakes (profit $5). An oven allows at most 600 minutes; a loaf uses 20 minutes and a cake 30. Which is the objective function?',
    replies: ['maximize 2L + 5C', 'maximize 20L + 30C', 'minimize 2L + 5C', 'maximize 600L + 600C'],
    right: 0,
    why: 'The goal is profit, $2 per loaf and $5 per cake, to be maximized. Oven minutes are a constraint, not the objective.',
  },
  {
    ask: 'Maximize 3x + 2y subject to x + y ≤ 6, x ≤ 4, x, y ≥ 0. The corners are (0,0), (4,0), (4,2) and (0,6). Which corner is optimal?',
    replies: ['(0, 0)', '(4, 0)', '(0, 6)', '(4, 2)'],
    right: 3,
    why: 'Profits: 0, 12, 12 and 16. The corner (4, 2) gives 3(4) + 2(2) = 16. Evaluate every corner of the region.',
  },
  {
    ask: 'In a simplex tableau the entering column has entries 2 and 5 and the right sides are 18 and 20. Which row leaves?',
    replies: ['The first row, ratio 9', 'The second row, ratio 4', 'The row with the larger entry', 'Neither: they tie'],
    right: 1,
    why: 'Ratios are 18 ÷ 2 = 9 and 20 ÷ 5 = 4. The smallest ratio is 4, so the second row leaves. Always take the smallest ratio, not the biggest entry.',
  },
  {
    ask: 'At a solved LP, the slack on a labor constraint is 0. What does that mean?',
    replies: ['Labor was never needed', 'The model has no solution', 'Labor is fully used, so the constraint is binding', 'Labor is the objective'],
    right: 2,
    why: 'Zero slack means every hour is used; the limit is binding. A binding constraint is the kind that can have a positive shadow price.',
  },
  {
    ask: 'A transportation problem has total supply of 90 units and total demand of 80 units. How do you balance it?',
    replies: ['Delete 10 units of supply at random', 'Add a dummy destination with demand 10 at zero cost', 'Add a dummy source with supply 10', 'Double all the costs'],
    right: 1,
    why: 'The extra 10 units of supply are simply not shipped. A dummy destination absorbing them at zero cost makes supply equal demand without changing the real plan.',
  },
  {
    ask: 'Three workers and three jobs, minutes: worker 1 [4, 9, 7], worker 2 [6, 5, 8], worker 3 [7, 8, 6]. The assignment 1→J1, 2→J2, 3→J3 costs how much?',
    replies: ['19', '17', '15', '21'],
    right: 2,
    why: 'Take the diagonal entries: worker 1 on J1 is 4, worker 2 on J2 is 5, worker 3 on J3 is 6. The total is 4 + 5 + 6 = 15.',
  },
  {
    ask: 'Roads from A: A–B 4, A–C 2, C–B 1, B–D 3, C–D 6. What is the shortest distance from A to D?',
    replies: ['6', '8', '7', '9'],
    right: 0,
    why: 'A–C–B–D is 2 + 1 + 3 = 6. Going A–B–D is 7 and A–C–D is 8. The route through the shortcut C–B wins.',
  },
  {
    ask: 'An LP gives x = 2.5 machines. You need a whole number. What is the safe statement?',
    replies: ['Round to 3; it is always feasible', 'Round to 2; it is always optimal', 'Any whole number between 2 and 3 works', 'Rounding can be infeasible or not best, so use integer programming'],
    right: 3,
    why: 'Rounding may break a constraint or miss a better whole plan. Branch and bound solves the integer version directly.',
  },
  {
    ask: 'A binary z means open warehouse W. You may open W only if you have opened X (zX). Which constraint says it?',
    replies: ['zX ≤ zW', 'zW + zX ≥ 1', 'zW ≤ zX', 'zW + zX ≤ 1'],
    right: 2,
    why: 'If W is opened (zW = 1), X must be opened too: zW ≤ zX. The reverse inequality would force W whenever X is opened.',
  },
  {
    ask: 'The shadow price of machine hours is $30 and is valid from 80 to 120 hours. You have 100 hours and can rent 10 more. What is the profit change?',
    replies: ['−$300', '$0', '$3,300', '+$300'],
    right: 3,
    why: '110 hours is inside the range 80 to 120, so each hour adds $30: 10 × 30 = $300. Outside the range the price would not apply.',
  },
];
